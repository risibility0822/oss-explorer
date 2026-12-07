#!/bin/sh
# 用 git 數 RustGIS 的提交、作者、版本日期。用法：sh repo_stats.sh <clone 下來的 RustGIS 資料夾>
R=$1
echo "HEAD: $(git -C $R log -1 --format='%H %ci')"
echo "第一個 commit: $(git -C $R log --reverse --format='%ci %an %s' | head -1)"
echo "總 commit 數: $(git -C $R rev-list --count HEAD)"
echo "作者數（含 bot）: $(git -C $R shortlog -sne HEAD | wc -l)"
echo "Rust 檔案數: $(git -C $R ls-files '*.rs' | wc -l)"
for t in v0.1.0 v0.5.0 v0.9.0 v0.10.0; do echo "$t $(git -C $R log -1 --format=%ci $t)"; done
echo "每週 commit 數（從 2026-10-10 起算，最後一週只到 HEAD）:"
git -C $R log --format='%cs' | python3 -c "
import sys,datetime,collections
s=datetime.date(2026,10,10);c=collections.Counter((datetime.date.fromisoformat(l.strip())-s).days//7 for l in sys.stdin)
[print(k,(s+datetime.timedelta(7*k)).isoformat(),c[k]) for k in sorted(c)]"
