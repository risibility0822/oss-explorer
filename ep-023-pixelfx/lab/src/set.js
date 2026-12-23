import * as burning from "pixelfx/fx/status/burning";
import * as freeze from "pixelfx/fx/ice/freeze";
import * as electrified from "pixelfx/fx/lightning/electrified";
import * as charmed from "pixelfx/fx/status/charmed";
import * as confused from "pixelfx/fx/status/confused";
import * as rage from "pixelfx/fx/status/rage";
import * as sleep from "pixelfx/fx/status/sleep";
import * as stunned from "pixelfx/fx/status/stunned";
import * as poisoned from "pixelfx/fx/status/poisoned";
import * as halo from "pixelfx/fx/holy/halo";
import * as disintegrate from "pixelfx/fx/spawn/disintegrate";
import * as petrified from "pixelfx/fx/status/petrified";
import * as soul from "pixelfx/fx/spawn/soul-rise";
import * as resurrection from "pixelfx/fx/holy/resurrection";
import * as glitch from "pixelfx/fx/scifi/glitch";
import * as warp from "pixelfx/fx/scifi/warp-out";
// key 會變成檔名；seconds 是只取前幾秒（後面是空畫面或散煙）
export const SET = [
  { key: "burning", zh: "燒起來", mod: burning }, { key: "disintegrate", zh: "化成灰", mod: disintegrate, seconds: 2.8 },
  { key: "electrified", zh: "被電到", mod: electrified }, { key: "charmed", zh: "戀愛了", mod: charmed },
  { key: "freeze", zh: "凍住", mod: freeze }, { key: "rage", zh: "火大", mod: rage },
  { key: "confused", zh: "滿頭問號", mod: confused }, { key: "resurrection", zh: "復活", mod: resurrection, seconds: 4 },
  { key: "stunned", zh: "暈了", mod: stunned }, { key: "petrified", zh: "石化", mod: petrified, seconds: 3.4 },
  { key: "sleep", zh: "想睡", mod: sleep }, { key: "glitch", zh: "當機", mod: glitch },
  { key: "poisoned", zh: "中毒", mod: poisoned }, { key: "soul", zh: "靈魂出竅", mod: soul },
  { key: "halo", zh: "天使", mod: halo }, { key: "warp", zh: "閃人", mod: warp, seconds: 2.1 },
];
export const RAMPS = {
  own: null,
  blue: ["#0a1040", "#1c2f8f", "#2f6be0", "#5fc0ff", "#c8f0ff", "#ffffff"],
  pink: ["#3a0830", "#8a1a6a", "#d8409a", "#ff86c0", "#ffd0e6", "#ffffff"],
  green: ["#0c2a14", "#1f6b30", "#3fae48", "#8fe060", "#dcffa8", "#ffffff"],
  gold: ["#3a1c04", "#8a4a08", "#d88a18", "#ffc840", "#fff0a0", "#ffffff"],
};
