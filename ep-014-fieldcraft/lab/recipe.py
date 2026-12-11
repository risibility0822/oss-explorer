"""產生 FieldCraft 指令（JSON）：一根懸臂梁 L×1×1，根部固定、尖端往下 1 的力。
頁面 Demo 用 wrap/src/lib.rs 在 Rust 裡建同一根梁；這裡的指令跟 FieldCraft 自己的
tests/oracle/cantilever-hex8-incompatible/recipe.json 同格式。"""
import json, sys

E, NU, P = 1000.0, 0.0, 1.0


def recipe(kind="hex8", incompatible=False, nx=20, nz=2, length=10.0, probes=None):
    L = float(length)
    cmds = [
        {"command": "mesh.block", "params": {"body": "Beam", "kind": kind,
            "corners": [[0, 0, 0], [L, 0, 0], [L, 1.0, 0], [0, 1.0, 0],
                        [0, 0, 1.0], [L, 0, 1.0], [L, 1.0, 1.0], [0, 1.0, 1.0]],
            "divisions": [nx, nz, nz], "faces": {"6": "root", "4": "tip"}}},
        {"command": "model.set.create", "params": {"name": "all", "geometry": [{"body": "Beam"}]}},
        {"command": "model.set.create", "params": {"name": "root", "geometry": [{"body": "Beam", "face": "root"}]}},
        {"command": "model.set.create", "params": {"name": "tip", "geometry": [{"body": "Beam", "face": "tip"}]}},
        {"command": "model.material.create", "params": {"name": "Mat", "elastic": {"type": "isotropic", "young": E, "poisson": NU}}},
        {"command": "model.section.create", "params": {"name": "beam", "set": "all", "material": "Mat",
            "kind": {"type": "solid"}, "formulation": {"incompatible_modes": bool(incompatible)}}},
        {"command": "model.boundary_condition.create", "params": {"name": "clamp", "type": "fixed", "target": {"set": "root"}}},
        {"command": "model.load.create", "params": {"name": "P", "type": "force", "target": {"set": "tip"}, "vector": [0, 0, -P]}},
        {"command": "model.step.create", "params": {"name": "Bend", "procedure": {"type": "static"}, "boundary_conditions": ["clamp"], "loads": ["P"]}},
        {"command": "solve.static", "params": {}, "keep": True},
        {"command": "solve.probe", "params": {"step": "Bend", "at": probes or [[L, 0.5, 0.5]]}, "keep": True},
    ]
    return cmds


def timoshenko(L=10.0, b=1.0, h=1.0):
    I = b * h ** 3 / 12
    G = E / (2 * (1 + NU))
    return P * L ** 3 / (3 * E * I) + P * L / (5 / 6 * G * b * h)


if __name__ == "__main__":
    print(json.dumps(recipe(*sys.argv[1:2])))
