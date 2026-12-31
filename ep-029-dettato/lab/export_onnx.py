"""把 dettato 的第一段（transcriber，1,530 萬參數）匯出成瀏覽器跑得動的 ONNX。

改寫的地方（數學上相同）：
- PitchMix：矩陣改在執行時算（不然常數摺疊後每層多 11 MB 記憶體）
- 1x1 卷積改成矩陣相乘，int8 才有快的算法
輸出：out/f32.onnx、out/w8.onnx（權重存 8 位元、用浮點算）、out/dyn8.onnx（計算也用 8 位元）
"""
import sys, time
import numpy as np, torch, torch.nn as nn, torch.nn.functional as F
import onnx
from dettato.transcriber import Transcriber
from dettato.transcriber import model as M, frontend as FE

torch.set_num_threads(4)
t = Transcriber.from_pretrained("cpu")
net = t.model
print("thresholds", t.th, "params", sum(p.numel() for p in net.parameters()))


class PW(nn.Module):                                   # (B,T,P,C) 的 1x1 卷積 = 線性層
    def __init__(s, conv):
        super().__init__()
        s.l = nn.Linear(conv.in_channels, conv.out_channels)
        s.l.weight.data = conv.weight.data[:, :, 0, 0].clone(); s.l.bias.data = conv.bias.data.clone()

    def forward(s, x): return s.l(x)


class Block(nn.Module):
    def __init__(s, b, S):
        super().__init__()
        s.dw, s.norm, s.gamma = b.dw_t, b.norm, b.gamma
        s.p1, s.p2 = PW(b.pw1), PW(b.pw2)
        s.taps, s.S = b.pmix.taps, S

    def forward(s, x, one):
        y = s.dw(x)
        W = torch.matmul(s.taps * one, s.S).view(-1, 88, 88)            # (C,88,88)：one 讓它不會被摺疊成常數
        y = y + torch.matmul(y, W.transpose(1, 2)[None])
        y = s.norm(y).permute(0, 2, 3, 1)
        y = s.p2(F.gelu(s.p1(y))).permute(0, 3, 1, 2)
        return x + y * s.gamma[:, None, None]


class Net(nn.Module):
    def __init__(s, n):
        super().__init__()
        S = n.layers[0].pmix.S.reshape(n.layers[0].pmix.S.shape[0], -1)
        s.register_buffer("S", S)
        s.n = n
        s.layers = nn.ModuleList([Block(l, s.S) if isinstance(l, M.LaneBlock) else l for l in n.layers])
        s.ref = nn.ModuleList([Block(l, s.S) for l in n.refine])

    def forward(s, feat, one):
        n = s.n
        h = n.stem(feat)[:, :, :, :88]
        skip = h
        h = n.down(h)
        for l in s.layers:
            h = l(h, one) if isinstance(l, Block) else l(h)
        h = n.up_norm(h.repeat_interleave(2, dim=2) + skip)
        for l in s.ref: h = l(h, one)
        return torch.sigmoid(n.head(h))


x = torch.randn(1, 128000) * 0.05
one = torch.ones(1)
w = Net(net).eval()
with torch.no_grad():
    feat = net.front(x)
    a = net(x); a = torch.sigmoid(torch.stack([a[k] for k in net.head_names], 1))
    t0 = time.time(); b = w(feat, one); print("torch s/window", time.time() - t0)
    print("rewrite max diff", float((a - b).abs().max()), "feat", tuple(feat.shape), "out", tuple(b.shape))
    torch.onnx.export(w, (feat, one), "out/f32.onnx", input_names=["feat", "one"], output_names=["maps"], opset_version=17,
                      dynamo=False, do_constant_folding=True)
# 前端的濾波器組與參數，給 JavaScript 重算用（只存非零區段）
fr = net.front
import json
def pack(fb):
    fb = fb.numpy(); rows = []
    for r in fb:
        nz = np.nonzero(r)[0]
        rows.append([int(nz[0]), [round(float(v), 7) for v in r[nz[0]:nz[-1] + 1]]] if len(nz) else [0, []])
    return rows
json.dump(dict(shifts=fr.shifts, lo=fr.lo, n_bins=fr.n_bins, eps=fr.log_eps, n_fft=fr.n_fft, extra=list(fr.extra), fb=pack(fr.fb),
               fbx=pack(fr.fb_x0), th=t.th), open("out/front.json", "w"), separators=(",", ":"))

m = onnx.load("out/f32.onnx")
from collections import Counter
print(Counter(n.op_type for n in m.graph.node))
from onnxruntime.quantization import quantize_dynamic, QuantType
quantize_dynamic("out/f32.onnx", "out/dyn8.onnx", weight_type=QuantType.QInt8, per_channel=True, op_types_to_quantize=["MatMul"])

# w8：每個大權重存成 int8 + DequantizeLinear，載入時還原成浮點
from onnx import numpy_helper as nh, helper as oh, TensorProto as TP
g = m.graph; news, keep, dq = [], [], []
gru_w = {i for n in g.node if n.op_type == "GRU" for i in n.input}
for init in g.initializer:
    v = nh.to_array(init)
    if v.dtype != np.float32 or v.size < 4000 or init.name.endswith("S") and v.size == 14 * 7744:
        keep.append(init); continue
    ax = 1 if init.name in {n.input[1] for n in g.node if n.op_type == "MatMul"} and v.ndim == 2 else (1 if init.name in gru_w and v.ndim == 3 else 0)
    red = tuple(i for i in range(v.ndim) if i != ax)
    s = np.maximum(np.abs(v).max(red), 1e-9) / 127
    q = np.clip(np.round(v / s.reshape([-1 if i == ax else 1 for i in range(v.ndim)])), -127, 127).astype(np.int8)
    keep += [nh.from_array(q, init.name + "_q"), nh.from_array(s.astype(np.float32), init.name + "_s"), nh.from_array(np.zeros(len(s), np.int8), init.name + "_z")]
    dq.append(oh.make_node("DequantizeLinear", [init.name + "_q", init.name + "_s", init.name + "_z"], [init.name], axis=ax))
nodes = dq + list(g.node)
del g.initializer[:]; g.initializer.extend(keep); del g.node[:]; g.node.extend(nodes)
onnx.save(m, "out/w8.onnx")
import os
for f in ("f32", "dyn8", "w8"): print(f, round(os.path.getsize(f"out/{f}.onnx") / 1e6, 2), "MB")

import onnxruntime as ort
for f in ("f32", "dyn8", "w8"):
    so = ort.SessionOptions(); so.intra_op_num_threads = 1
    s = ort.InferenceSession(f"out/{f}.onnx", so, providers=["CPUExecutionProvider"])
    t0 = time.time(); o = s.run(None, {"feat": feat.numpy(), "one": one.numpy()})[0]
    print(f, "native 1 thread s/window", round(time.time() - t0, 2), "max diff", float(np.abs(o - a.numpy()).max()), "mean", float(np.abs(o - a.numpy()).mean()))
