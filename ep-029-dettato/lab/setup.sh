# 在沙盒裡跑：抓原始碼、列出版本與統計
grep -q nameserver /etc/resolv.conf || echo nameserver 1.1.1.1 > /etc/resolv.conf
set -e
cd /work
[ -d src/dettato ] || git clone -q --filter=blob:none https://github.com/kobimusic/dettato src/dettato
cd src/dettato
git log -3 --format='%h %ad %s' --date=short
echo "commits: $(git log --oneline | wc -l)  authors: $(git log --format=%an | sort -u | wc -l)"
git tag
cat pyproject.toml NOTICE
find src -name '*.py' | xargs wc -l
