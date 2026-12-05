// 三个三维演示件打成一个包（three.js 只装一份）：老虎机 SlotBundle.open、ESP32 板子 BoardBundle.mount、Moji 爆炸拆解 MojiBundle.mount
import * as Slot from './slot.js';
import * as Board from './board.js';
import * as Moji from './moji.js';
window.SlotBundle = Slot; window.BoardBundle = Board; window.MojiBundle = Moji;
