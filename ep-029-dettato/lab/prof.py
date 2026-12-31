import onnxruntime as ort,numpy as np,json,collections
so=ort.SessionOptions();so.intra_op_num_threads=1;so.enable_profiling=True;so.profile_file_prefix='/tmp/p'
s=ort.InferenceSession('out/w8.onnx',so);f=np.random.randn(1,9,800,288).astype('f')
for _ in range(2): s.run(None,{'feat':f,'one':np.ones(1,'f')})
d=json.load(open(s.end_profiling()));c=collections.Counter();n=0
for e in d:
    if e.get('cat')=='Node' and e['name'].endswith('kernel_time'): c[e['args']['op_name']]+=e['dur']/2e6
print(round(sum(c.values()),2),[(k,round(v,2)) for k,v in c.most_common(14)])
b=collections.Counter()
for e in d:
    if e.get('cat')=='Node' and e['name'].endswith('kernel_time') and e['args']['op_name'] in('MatMul','FusedMatMul','Gemm'): b[str([list(x.values())[0] for x in e['args'].get('input_type_shape',[])])]+=e['dur']/2e6
print([(k,round(v,2)) for k,v in b.most_common(8)])
