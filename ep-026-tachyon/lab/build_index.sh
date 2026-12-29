#!/bin/sh
# GeoNames 原始檔 → world.idx.gz。用法：sh build_index.sh <放 GeoNames 檔案的資料夾> <tachyon 執行檔>
# 原始檔：https://huggingface.co/datasets/yuiseki/geonames 的 raw/20261001/（allCountries.zip、alternateNamesV2.zip、countryInfo.txt、admin1CodesASCII.txt）
set -e; L=$(cd "$(dirname "$0")" && pwd); cd "$1"
python3 "$L/data_select.py" allCountries.zip sel.tsv
python3 "$L/data_names.py" alternateNamesV2.zip sel.tsv alt.json
python3 "$L/data_extra.py" alternateNamesV2.zip sel.tsv countryInfo.txt extra.tsv alt.json
python3 "$L/make_dump.py" sel.tsv alt.json countryInfo.txt admin1CodesASCII.txt dump.jsonl 1000   # 要 pip install opencc-python-reimplemented
"$2" build --dump dump.jsonl --world --skip $(cut -f1 countryInfo.txt | grep -v '#' | tr 'A-Z' 'a-z' | paste -sd,) --name-langs zh,ja,ko,es,ru --extra-names extra.tsv --no-sounds --no-word-pairs --no-geom --out idx
gzip -9kc idx/world.idx > world.idx.gz
node "$L/src/names_build.mjs" dump.jsonl extra.tsv names.bin
