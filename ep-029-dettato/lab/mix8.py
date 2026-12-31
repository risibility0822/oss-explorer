"""dyn8 裡還沒壓的大權重（GRU、卷積）也存成 8 位元 → out/mix8.onnx（矩陣相乘用 8 位元算，其他用浮點算）"""
import numpy as np, onnx, os
from onnx import numpy_helper as nh, helper as oh
m = onnx.load("out/dyn8.onnx"); g = m.graph; keep, dq = [], []
gru = {i for n in g.node if n.op_type == "GRU" for i in n.input}
for init in g.initializer:
    v = nh.to_array(init)
    if v.dtype != np.float32 or v.size < 4000 or v.size == 14 * 7744: keep.append(init); continue
    ax = 1 if init.name in gru and v.ndim == 3 else 0
    s = np.maximum(np.abs(v).max(tuple(i for i in range(v.ndim) if i != ax)), 1e-9) / 127
    q = np.clip(np.round(v / s.reshape([-1 if i == ax else 1 for i in range(v.ndim)])), -127, 127).astype(np.int8)
    keep += [nh.from_array(q, init.name + "_q"), nh.from_array(s.astype(np.float32), init.name + "_s"), nh.from_array(np.zeros(len(s), np.int8), init.name + "_z")]
    dq.append(oh.make_node("DequantizeLinear", [init.name + "_q", init.name + "_s", init.name + "_z"], [init.name], axis=ax))
nodes = dq + list(g.node); del g.initializer[:]; g.initializer.extend(keep); del g.node[:]; g.node.extend(nodes)
onnx.save(m, "out/mix8.onnx"); print("mix8", os.path.getsize("out/mix8.onnx") / 1e6, "MB")
