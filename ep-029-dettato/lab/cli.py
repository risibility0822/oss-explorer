"""照頁面寫的指令跑一次 dettato 命令列 → out/cli.json"""
import json, subprocess, time
t = time.time(); r = subprocess.run("cp clips/satie-guitar.wav song.wav && venv/bin/dettato song.wav -o cliout/ && ls -l cliout | awk 'NR>1{print $5, $9}'", shell=True, capture_output=True, text=True)
o = "\n".join(l for l in (r.stdout + r.stderr).splitlines() if "HF_TOKEN" not in l and "Warning" not in l).strip()
json.dump(dict(seconds=time.time() - t, out=o, code=r.returncode), open("out/cli.json", "w"), ensure_ascii=False); print(o, r.returncode)
