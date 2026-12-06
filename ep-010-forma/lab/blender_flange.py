# 同一個法蘭（4x2x0.4 板＋中央 r0.5 孔＋四角 r0.25 孔），用 Blender bpy 做布林運算再匯出 GLB
import sys, time, bpy
t0 = time.perf_counter()
out = sys.argv[-1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.mesh.primitive_cube_add(size=1)
plate = bpy.context.active_object
plate.scale = (4, 2, 0.4)
bpy.ops.object.transform_apply(scale=True)
holes = [(0, 0, 0.5)] + [(x, y, 0.25) for x in (-1.4, 1.4) for y in (-0.5, 0.5)]
for (x, y, r) in holes:
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=1, vertices=32, location=(x, y, 0))
    c = bpy.context.active_object
    m = plate.modifiers.new("b", "BOOLEAN"); m.operation = "DIFFERENCE"; m.object = c; m.solver = "EXACT"
    bpy.context.view_layer.objects.active = plate
    bpy.ops.object.modifier_apply(modifier=m.name)
    bpy.data.objects.remove(c, do_unlink=True)
bpy.ops.export_scene.gltf(filepath=out, export_format="GLB")
me = plate.data
print(f"verts={len(me.vertices)} faces={len(me.polygons)} inner_ms={(time.perf_counter()-t0)*1000:.1f}")
