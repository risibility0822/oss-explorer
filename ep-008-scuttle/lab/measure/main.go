// 開源探索誌 #008 本機量測：scuttle（commit 44b5d16）封套大小、壓縮、速度，
// 並用 Go 1.26 標準庫 crypto/hpke 做「只有 X25519」的傳統對照組。
package main

import (
	"context"
	"crypto/ecdh"
	"crypto/hpke"
	"encoding/json"
	"fmt"
	"math/rand/v2"
	"os"
	"runtime"
	"sort"
	"strings"
	"time"

	"github.com/Continuum-AI-Corp/scuttle"
)

func med(x []float64) float64 { sort.Float64s(x); return x[len(x)/2] }

// 固定亂數產生「像 AI 閘道 log 的 JSON」，可重現
func fakeLog(r *rand.Rand, turns int) string {
	words := strings.Fields("請 幫我 整理 這份 合約 的 重點 客戶 名單 報價 單價 交期 付款 條件 違約 金 summarize the following contract clauses and list payment terms deadline penalty customer invoice")
	var msgs []map[string]string
	for i := 0; i < turns; i++ {
		var sb strings.Builder
		for j := 0; j < 40; j++ {
			sb.WriteString(words[r.IntN(len(words))])
			sb.WriteByte(' ')
		}
		role := "user"
		if i%2 == 1 {
			role = "assistant"
		}
		msgs = append(msgs, map[string]string{"role": role, "content": sb.String()})
	}
	b, _ := json.Marshal(map[string]any{"model": "some-model", "temperature": 0.2, "messages": msgs})
	return string(b)
}

func main() {
	r := rand.New(rand.NewPCG(8, 2026))
	out := map[string]any{"go": runtime.Version(), "goos": runtime.GOOS + "/" + runtime.GOARCH, "cpus": runtime.NumCPU(), "date": time.Now().UTC().Format(time.RFC3339), "scuttleCommit": "44b5d16"}

	seed, _ := scuttle.GenerateCaptureSeed()
	kr, _ := scuttle.NewLocalKeyring(seed)
	pub := kr.CapturePublicKey()
	s, _ := scuttle.NewLeafSealer(pub)
	out["sizes_keys"] = map[string]int{"captureSeed": len(seed), "capturePublicKey": len(pub)}

	// 傳統對照：同樣用 HPKE 封 32 bytes 的 leaf key，但 KEM 換成只有 X25519
	xk, _ := ecdh.X25519().GenerateKey(nil)
	xkem := hpke.DHKEM(ecdh.X25519())
	_ = xkem
	xpub, _ := hpke.NewDHKEMPublicKey(xk.PublicKey())
	leaf32 := make([]byte, 32)
	xblob, err := hpke.Seal(xpub, hpke.HKDFSHA256(), hpke.AES256GCM(), []byte("info"), leaf32)
	if err != nil {
		panic(err)
	}
	_, sl, _ := s.NewLeaf("t")
	out["sizes_wrap"] = map[string]int{"scuttle_MLKEM768_X25519": len(sl.Blob), "classic_X25519_only": len(xblob), "x25519PublicKey": len(xk.PublicKey().Bytes())}

	// 各種 log 大小：存進資料庫的位元組（含 1168 sealed leaf）
	type row struct {
		Name                        string
		Plain, CtZstd, CtRaw, Leaf  int
	}
	var rows []row
	samples := []struct {
		name string
		text string
	}{
		{"短句 prompt", `{"prompt":"幫我把這段英文翻成中文"}`},
		{"2 輪對話", fakeLog(r, 2)},
		{"10 輪對話", fakeLog(r, 10)},
		{"60 輪對話", fakeLog(r, 60)},
	}
	for _, sm := range samples {
		lk, sl, _ := s.NewLeaf("t")
		b := scuttle.Binding{SchemaVersion: 1, LeafID: "t", WorkspaceID: 1, UserID: 1, RequestID: "r"}
		c1, err := scuttle.Envelope{}.Seal(lk, b, scuttle.FieldRequestBody, []byte(sm.text))
		if err != nil {
			panic(err)
		}
		c2, _ := scuttle.Envelope{DisableCompression: true}.Seal(lk, b, scuttle.FieldRequestBody, []byte(sm.text))
		rows = append(rows, row{sm.name, len(sm.text), len(c1), len(c2), len(sl.Blob)})
	}
	out["sizes_rows"] = rows

	// 速度：中位數，各 300 次
	N := 300
	var tLeaf, tOpen, tXSeal, tSealBody, tOpenBody []float64
	body := []byte(samples[2].text)
	for i := 0; i < N; i++ {
		k2, _ := scuttle.NewLocalKeyring(seed) // 新 keyring：避免 leaf 快取
		t0 := time.Now()
		lk, sl, _ := s.NewLeaf("bench")
		tLeaf = append(tLeaf, float64(time.Since(t0).Nanoseconds())/1e6)
		t1 := time.Now()
		if _, err := k2.OpenLeaf(context.Background(), sl); err != nil {
			panic(err)
		}
		tOpen = append(tOpen, float64(time.Since(t1).Nanoseconds())/1e6)
		t2 := time.Now()
		hpke.Seal(xpub, hpke.HKDFSHA256(), hpke.AES256GCM(), []byte("info"), leaf32)
		tXSeal = append(tXSeal, float64(time.Since(t2).Nanoseconds())/1e6)
		b := scuttle.Binding{SchemaVersion: 1, LeafID: "bench", WorkspaceID: 1, UserID: 1, RequestID: fmt.Sprint(i)}
		t3 := time.Now()
		ct, _ := scuttle.Envelope{}.Seal(lk, b, scuttle.FieldRequestBody, body)
		tSealBody = append(tSealBody, float64(time.Since(t3).Nanoseconds())/1e6)
		t4 := time.Now()
		scuttle.Envelope{}.Open(lk, b, scuttle.FieldRequestBody, ct)
		tOpenBody = append(tOpenBody, float64(time.Since(t4).Nanoseconds())/1e6)
	}
	out["timing_ms_median"] = map[string]any{"n": N, "newLeaf_MLKEM768X25519": med(tLeaf), "openLeaf": med(tOpen), "classic_X25519_seal": med(tXSeal), "envelopeSeal_10turn": med(tSealBody), "envelopeOpen_10turn": med(tOpenBody), "bodyBytes": len(body)}

	// 綁定：同一筆密文，換個 WorkspaceID／RequestID 會怎樣
	lk, sl2, _ := s.NewLeaf("leaf-A")
	b := scuttle.Binding{SchemaVersion: 1, LeafID: "leaf-A", WorkspaceID: 42, UserID: 7, RequestID: "req_1"}
	ct, _ := scuttle.Envelope{}.Seal(lk, b, scuttle.FieldRequestBody, []byte("secret"))
	key, _ := kr.OpenLeaf(context.Background(), sl2)
	res := map[string]string{}
	try := func(name string, bb scuttle.Binding, k []byte) {
		pt, err := scuttle.Envelope{}.Open(k, bb, scuttle.FieldRequestBody, ct)
		if err != nil {
			res[name] = "error: " + err.Error()
		} else {
			res[name] = "ok: " + string(pt)
		}
	}
	try("原樣", b, key)
	b2 := b
	b2.WorkspaceID = 43
	try("WorkspaceID 42→43", b2, key)
	b3 := b
	b3.RequestID = "req_2"
	try("RequestID 換掉", b3, key)
	otherSeed, _ := scuttle.GenerateCaptureSeed()
	okr, _ := scuttle.NewLocalKeyring(otherSeed)
	_, err = okr.OpenLeaf(context.Background(), sl2)
	res["用別把私鑰開 sealed leaf"] = fmt.Sprint(err)
	_, err = scuttle.NewLocalKeyring(pub)
	res["把公開金鑰當種子"] = fmt.Sprint(err)
	out["binding"] = res

	enc := json.NewEncoder(os.Stdout)
	enc.SetIndent("", "  ")
	enc.SetEscapeHTML(false)
	enc.Encode(out)
}
