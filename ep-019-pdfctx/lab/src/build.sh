#!/bin/sh
# 重建本集的瀏覽器檔案（在 lab/src 執行）：需要 Node 20+、Python 3、zip
set -e
EP=../..
cd .. && npm install --ignore-scripts && cd src
NODE_PATH=../node_modules npx esbuild app.js --bundle --minify --format=iife --banner:js="var __u=document.currentScript.src;" --define:import.meta.url=__u --outfile=$EP/app.bundle.js
mkdir -p $EP/../vendor/embedpdf-pdfium-2.15.1 && cp ../node_modules/@embedpdf/pdfium/dist/pdfium.wasm $EP/../vendor/embedpdf-pdfium-2.15.1/
# pdfctx 原始碼（commit ec3e6fa）＋三個本集的 Python 檔，打包成 Pyodide 解開的 zip；cloud/ 沒用到所以不放
rm -rf pyzip && mkdir pyzip && git clone -q https://github.com/StanislavV01/pdfctx pdfctx-src && (cd pdfctx-src && git checkout -q ec3e6fa6ab5c39874a1a60e5fb0469d00e228226)
cp -r pdfctx-src/src/pdfctx pyzip/ && rm -rf pyzip/pdfctx/cloud && cp pdfctx-src/LICENSE pyzip/pdfctx/LICENSE
cp shim_pypdfium2.py pyboot.py pdfctx_app.py pyzip/
(cd pyzip && zip -qr ../pdfctx-0.4.1.zip .) && mkdir -p $EP/py && mv pdfctx-0.4.1.zip $EP/py/
