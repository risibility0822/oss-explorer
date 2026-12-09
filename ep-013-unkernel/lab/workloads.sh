# 同一份工作清單：瀏覽器裡的 unkernel（Alpine busybox 1.37）與本機原生（Ubuntu busybox-static 1.36.1）都跑這份。
# 計時用 /proc/uptime（10 ms 解析度）。原生太快，用 K=20 重複 20 次再除，瀏覽器端 K=1。
K=${K:-1}
t(){ a=$(cut -d' ' -f1 /proc/uptime); k=0; while [ $k -lt $K ]; do eval "$2" >/dev/null 2>&1; k=$((k+1)); done; b=$(cut -d' ' -f1 /proc/uptime); echo "__R $1 $a $b $K"; }
t fork    'i=0; while [ $i -lt 1000 ]; do busybox true; i=$((i+1)); done'
t syscall 'dd if=/dev/zero of=/dev/null bs=64 count=1000000'
t pipe    'dd if=/dev/zero bs=4096 count=100000 | cat > /dev/null'
t files   'mkdir -p /tmp/b && i=0; while [ $i -lt 2000 ]; do echo x > /tmp/b/f$i; i=$((i+1)); done; rm -r /tmp/b'
t loop    'i=0; while [ $i -lt 100000 ]; do i=$((i+1)); done'
t sort    'seq 100000 | sort -r'
t gzip    'seq 200000 | gzip | gunzip'
t sha256  'head -c 20000000 /dev/zero | sha256sum'
