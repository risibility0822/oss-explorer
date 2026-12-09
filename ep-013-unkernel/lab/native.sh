#!/bin/sh
# 本機原生對照：用 Ubuntu 的 busybox-static（1.36.1）跑同一份 workloads.sh，所有指令都走 busybox。
D=$(mktemp -d); /usr/bin/busybox --install -s $D
for r in 1 2 3 4 5; do K=20 PATH=$D /usr/bin/busybox sh "$(dirname "$0")/workloads.sh"; done
rm -r $D
