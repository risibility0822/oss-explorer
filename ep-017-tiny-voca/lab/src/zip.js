// 打包 ZIP（fflate，MIT）與 WAV 標頭（照原專案 js/text.js 的 wav()：單聲道 16-bit PCM）。
import { zipSync } from "fflate";
import { wav } from "./tv/text.js";
window.VoPack = { zipSync, wav };
