# unkernel 0.3.0-261208-e33fa0c（瀏覽器用）

- 來源：npm 套件 `unkernel@0.3.0-261208-e33fa0c`（`dist/web.mjs`、`dist/_chunks/` 中瀏覽器需要的部分、`dist/unkernel.wasm`），2026-12-10 下載。
- `alpine.erofs`、`distros.json`：GitHub release `v0.3.0-261208-e33fa0c` 的 Alpine 3.24.4 映像（SHA-256 dc82c43f…046a，跟 distros.json 比對一致）。
- 沒有放 GPU 相關的 `virgl.*`、`kwvk-naga.wasm`（本站 Demo 不開畫面輸出）。
- 授權：核心與基礎系統 GPL-2.0（`LICENSE`），JS SDK MIT（`LICENSE-MIT`），第三方清單見 `THIRD-PARTY.md`；Alpine 映像內的套件各自保有原授權。
- 對應原始碼（GPL-2.0 要求）：https://github.com/pithings/unkernel/tree/e33fa0c ，核心是 Linux 7.3.8 加上 repo 裡 `kernel/patches/linux` 的修補。
- 第 013 集 `ep-013-unkernel/` 使用。
- Alpine 映像裡的 GPL 套件（busybox 等）對應原始碼：Alpine aports 3.24-stable，https://gitlab.alpinelinux.org/alpine/aports/-/tree/3.24-stable ，原始碼封存檔在 https://dl-cdn.alpinelinux.org/alpine/v3.24/ 的各套件 APKBUILD 所列來源。
