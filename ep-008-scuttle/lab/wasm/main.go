//go:build js && wasm

// 開源探索誌 #008：把 scuttle（commit 44b5d16）的公開 API 包成瀏覽器可呼叫的函式。
// 只呼叫 scuttle 自己的函式，不重寫任何密碼學。
package main

import (
	"context"
	"encoding/hex"
	"errors"
	"syscall/js"
	"time"

	"github.com/Continuum-AI-Corp/scuttle"
)

func obj(m map[string]any) js.Value { return js.ValueOf(m) }

func fail(err error) js.Value {
	kind := "other"
	switch {
	case errors.Is(err, scuttle.ErrUndecryptable):
		kind = "ErrUndecryptable"
	case errors.Is(err, scuttle.ErrKeyUnavailable):
		kind = "ErrKeyUnavailable"
	case errors.Is(err, scuttle.ErrInvalidConfig):
		kind = "ErrInvalidConfig"
	}
	return obj(map[string]any{"ok": false, "kind": kind, "error": err.Error()})
}

func binding(a []js.Value, i int) scuttle.Binding {
	return scuttle.Binding{SchemaVersion: 1, LeafID: a[i].String(), WorkspaceID: a[i+1].Int(), UserID: a[i+2].Int(), RequestID: a[i+3].String()}
}

// keygen() → {seed, pub, kemKeyID}
func keygen(this js.Value, a []js.Value) any {
	seed, err := scuttle.GenerateCaptureSeed()
	if err != nil {
		return fail(err)
	}
	kr, err := scuttle.NewLocalKeyring(seed)
	if err != nil {
		return fail(err)
	}
	pub := kr.CapturePublicKey()
	return obj(map[string]any{"ok": true, "seed": hex.EncodeToString(seed), "pub": hex.EncodeToString(pub), "pubLen": len(pub), "seedLen": len(seed), "kemKeyID": kr.KemKeyID()})
}

// seal(pubHex, leafID, ws, user, reqID, text) → 只用公開金鑰封存
func seal(this js.Value, a []js.Value) any {
	pub, err := scuttle.ParsePublicKey(a[0].String())
	if err != nil {
		return fail(err)
	}
	t0 := time.Now()
	s, err := scuttle.NewLeafSealer(pub)
	if err != nil {
		return fail(err)
	}
	leafKey, sealed, err := s.NewLeaf(a[1].String())
	if err != nil {
		return fail(err)
	}
	b := binding(a, 1)
	text := []byte(a[5].String())
	ct, err := scuttle.Envelope{}.Seal(leafKey, b, scuttle.FieldRequestBody, text)
	if err != nil {
		return fail(err)
	}
	ms := float64(time.Since(t0).Microseconds()) / 1000
	return obj(map[string]any{"ok": true, "leaf": hex.EncodeToString(sealed.Blob), "leafLen": len(sealed.Blob), "kemKeyID": sealed.KemKeyID, "ct": hex.EncodeToString(ct), "ctLen": len(ct), "ptLen": len(text), "ms": ms})
}

// open(seedHex, leafHex, kemKeyID, leafID, ws, user, reqID, ctHex) → 用私密種子打開
func open(this js.Value, a []js.Value) any {
	seed, err := scuttle.ParseCaptureSeed(a[0].String())
	if err != nil {
		return fail(err)
	}
	kr, err := scuttle.NewLocalKeyring(seed)
	if err != nil {
		return fail(err)
	}
	blob, _ := hex.DecodeString(a[1].String())
	key, err := kr.OpenLeaf(context.Background(), scuttle.SealedLeaf{LeafID: a[3].String(), KemKeyID: a[2].String(), Blob: blob})
	if err != nil {
		return fail(err)
	}
	ct, _ := hex.DecodeString(a[7].String())
	pt, err := scuttle.Envelope{}.Open(key, binding(a, 3), scuttle.FieldRequestBody, ct)
	if err != nil {
		return fail(err)
	}
	return obj(map[string]any{"ok": true, "text": string(pt)})
}

// bench(pubHex, seedHex, n) → 每次 NewLeaf（封裝）與 OpenLeaf（解封）的毫秒中位數
func bench(this js.Value, a []js.Value) any {
	pub, _ := scuttle.ParsePublicKey(a[0].String())
	seed, _ := scuttle.ParseCaptureSeed(a[1].String())
	n := a[2].Int()
	s, err := scuttle.NewLeafSealer(pub)
	if err != nil {
		return fail(err)
	}
	seal := make([]float64, n)
	open := make([]float64, n)
	for i := 0; i < n; i++ {
		kr, _ := scuttle.NewLocalKeyring(seed) // 每次新的 keyring，避免快取
		t0 := time.Now()
		_, sl, err := s.NewLeaf("bench")
		seal[i] = float64(time.Since(t0).Nanoseconds()) / 1e6
		if err != nil {
			return fail(err)
		}
		t1 := time.Now()
		if _, err := kr.OpenLeaf(context.Background(), sl); err != nil {
			return fail(err)
		}
		open[i] = float64(time.Since(t1).Nanoseconds()) / 1e6
	}
	return obj(map[string]any{"ok": true, "seal": median(seal), "open": median(open), "n": n})
}

func median(x []float64) float64 {
	c := append([]float64(nil), x...)
	for i := 1; i < len(c); i++ {
		for j := i; j > 0 && c[j] < c[j-1]; j-- {
			c[j], c[j-1] = c[j-1], c[j]
		}
	}
	return c[len(c)/2]
}

func main() {
	g := js.Global().Get("Object").New()
	g.Set("keygen", js.FuncOf(keygen))
	g.Set("seal", js.FuncOf(seal))
	g.Set("open", js.FuncOf(open))
	g.Set("bench", js.FuncOf(bench))
	js.Global().Set("scuttle", g)
	if cb := js.Global().Get("__scuttleReady"); cb.Type() == js.TypeFunction {
		cb.Invoke()
	}
	select {}
}
