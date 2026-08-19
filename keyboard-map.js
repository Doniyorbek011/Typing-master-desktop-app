/**
 * KEYBOARD MAP & DYNAMIC VIRTUAL HAND ENGINE
 * Complete QWERTY Key Mapping, Coordinate Offsets & Kinematic Hand Animation
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.KeyboardMap = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Complete QWERTY Mapping for every key (Uzbek Localized)
  const KEY_MAPPINGS = {
    // Row 1 (Numbers & Symbols)
    '`': { code: 'lp', hand: 'left', name: 'Chap jimjiloq', homeKey: 'a', row: -2, col: -1, shift: false },
    '~': { code: 'lp', hand: 'left', name: 'Chap jimjiloq', homeKey: 'a', row: -2, col: -1, shift: true, shiftCode: 'rp' },
    '1': { code: 'lp', hand: 'left', name: 'Chap jimjiloq', homeKey: 'a', row: -2, col: 0, shift: false },
    '!': { code: 'lp', hand: 'left', name: 'Chap jimjiloq', homeKey: 'a', row: -2, col: 0, shift: true, shiftCode: 'rp' },
    '2': { code: 'lr', hand: 'left', name: 'Chap nomda bo\'lmagan barmoq', homeKey: 's', row: -2, col: 0, shift: false },
    '@': { code: 'lr', hand: 'left', name: 'Chap nomda bo\'lmagan barmoq', homeKey: 's', row: -2, col: 0, shift: true, shiftCode: 'rp' },
    '3': { code: 'lm', hand: 'left', name: 'Chap o\'rta barmoq', homeKey: 'd', row: -2, col: 0, shift: false },
    '#': { code: 'lm', hand: 'left', name: 'Chap o\'rta barmoq', homeKey: 'd', row: -2, col: 0, shift: true, shiftCode: 'rp' },
    '4': { code: 'li', hand: 'left', name: 'Chap ko\'rsatkich barmoq', homeKey: 'f', row: -2, col: 0, shift: false },
    '$': { code: 'li', hand: 'left', name: 'Chap ko\'rsatkich barmoq', homeKey: 'f', row: -2, col: 0, shift: true, shiftCode: 'rp' },
    '5': { code: 'li', hand: 'left', name: 'Chap ko\'rsatkich barmoq', homeKey: 'f', row: -2, col: 1, shift: false },
    '%': { code: 'li', hand: 'left', name: 'Chap ko\'rsatkich barmoq', homeKey: 'f', row: -2, col: 1, shift: true, shiftCode: 'rp' },
    '6': { code: 'ri', hand: 'right', name: 'O\'ng ko\'rsatkich barmoq', homeKey: 'j', row: -2, col: -1, shift: false },
    '^': { code: 'ri', hand: 'right', name: 'O\'ng ko\'rsatkich barmoq', homeKey: 'j', row: -2, col: -1, shift: true, shiftCode: 'lp' },
    '7': { code: 'ri', hand: 'right', name: 'O\'ng ko\'rsatkich barmoq', homeKey: 'j', row: -2, col: 0, shift: false },
    '&': { code: 'ri', hand: 'right', name: 'O\'ng ko\'rsatkich barmoq', homeKey: 'j', row: -2, col: 0, shift: true, shiftCode: 'lp' },
    '8': { code: 'rm', hand: 'right', name: 'O\'ng o\'rta barmoq', homeKey: 'k', row: -2, col: 0, shift: false },
    '*': { code: 'rm', hand: 'right', name: 'O\'ng o\'rta barmoq', homeKey: 'k', row: -2, col: 0, shift: true, shiftCode: 'lp' },
    '9': { code: 'rr', hand: 'right', name: 'O\'ng nomda bo\'lmagan barmoq', homeKey: 'l', row: -2, col: 0, shift: false },
    '(': { code: 'rr', hand: 'right', name: 'O\'ng nomda bo\'lmagan barmoq', homeKey: 'l', row: -2, col: 0, shift: true, shiftCode: 'lp' },
    '0': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: -2, col: 0, shift: false },
    ')': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: -2, col: 0, shift: true, shiftCode: 'lp' },
    '-': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: -2, col: 1, shift: false },
    '_': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: -2, col: 1, shift: true, shiftCode: 'lp' },
    '=': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: -2, col: 2, shift: false },
    '+': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: -2, col: 2, shift: true, shiftCode: 'lp' },
    'Backspace': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: -2, col: 3, shift: false },

    // Row 2 (Top Row)
    'Tab': { code: 'lp', hand: 'left', name: 'Chap jimjiloq', homeKey: 'a', row: -1, col: -1, shift: false },
    'q': { code: 'lp', hand: 'left', name: 'Chap jimjiloq', homeKey: 'a', row: -1, col: 0, shift: false },
    'Q': { code: 'lp', hand: 'left', name: 'Chap jimjiloq', homeKey: 'a', row: -1, col: 0, shift: true, shiftCode: 'rp' },
    'w': { code: 'lr', hand: 'left', name: 'Chap nomda bo\'lmagan barmoq', homeKey: 's', row: -1, col: 0, shift: false },
    'W': { code: 'lr', hand: 'left', name: 'Chap nomda bo\'lmagan barmoq', homeKey: 's', row: -1, col: 0, shift: true, shiftCode: 'rp' },
    'e': { code: 'lm', hand: 'left', name: 'Chap o\'rta barmoq', homeKey: 'd', row: -1, col: 0, shift: false },
    'E': { code: 'lm', hand: 'left', name: 'Chap o\'rta barmoq', homeKey: 'd', row: -1, col: 0, shift: true, shiftCode: 'rp' },
    'r': { code: 'li', hand: 'left', name: 'Chap ko\'rsatkich barmoq', homeKey: 'f', row: -1, col: 0, shift: false },
    'R': { code: 'li', hand: 'left', name: 'Chap ko\'rsatkich barmoq', homeKey: 'f', row: -1, col: 0, shift: true, shiftCode: 'rp' },
    't': { code: 'li', hand: 'left', name: 'Chap ko\'rsatkich barmoq', homeKey: 'f', row: -1, col: 1, shift: false },
    'T': { code: 'li', hand: 'left', name: 'Chap ko\'rsatkich barmoq', homeKey: 'f', row: -1, col: 1, shift: true, shiftCode: 'rp' },
    'y': { code: 'ri', hand: 'right', name: 'O\'ng ko\'rsatkich barmoq', homeKey: 'j', row: -1, col: -1, shift: false },
    'Y': { code: 'ri', hand: 'right', name: 'O\'ng ko\'rsatkich barmoq', homeKey: 'j', row: -1, col: -1, shift: true, shiftCode: 'lp' },
    'u': { code: 'ri', hand: 'right', name: 'O\'ng ko\'rsatkich barmoq', homeKey: 'j', row: -1, col: 0, shift: false },
    'U': { code: 'ri', hand: 'right', name: 'O\'ng ko\'rsatkich barmoq', homeKey: 'j', row: -1, col: 0, shift: true, shiftCode: 'lp' },
    'i': { code: 'rm', hand: 'right', name: 'O\'ng o\'rta barmoq', homeKey: 'k', row: -1, col: 0, shift: false },
    'I': { code: 'rm', hand: 'right', name: 'O\'ng o\'rta barmoq', homeKey: 'k', row: -1, col: 0, shift: true, shiftCode: 'lp' },
    'o': { code: 'rr', hand: 'right', name: 'O\'ng nomda bo\'lmagan barmoq', homeKey: 'l', row: -1, col: 0, shift: false },
    'O': { code: 'rr', hand: 'right', name: 'O\'ng nomda bo\'lmagan barmoq', homeKey: 'l', row: -1, col: 0, shift: true, shiftCode: 'lp' },
    'p': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: -1, col: 0, shift: false },
    'P': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: -1, col: 0, shift: true, shiftCode: 'lp' },
    '[': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: -1, col: 1, shift: false },
    '{': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: -1, col: 1, shift: true, shiftCode: 'lp' },
    ']': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: -1, col: 2, shift: false },
    '}': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: -1, col: 2, shift: true, shiftCode: 'lp' },
    '\\': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: -1, col: 3, shift: false },
    '|': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: -1, col: 3, shift: true, shiftCode: 'lp' },

    // Row 3 (Home Row)
    'CapsLock': { code: 'lp', hand: 'left', name: 'Chap jimjiloq', homeKey: 'a', row: 0, col: -1, shift: false },
    'a': { code: 'lp', hand: 'left', name: 'Chap jimjiloq', homeKey: 'a', row: 0, col: 0, shift: false },
    'A': { code: 'lp', hand: 'left', name: 'Chap jimjiloq', homeKey: 'a', row: 0, col: 0, shift: true, shiftCode: 'rp' },
    's': { code: 'lr', hand: 'left', name: 'Chap nomda bo\'lmagan barmoq', homeKey: 's', row: 0, col: 0, shift: false },
    'S': { code: 'lr', hand: 'left', name: 'Chap nomda bo\'lmagan barmoq', homeKey: 's', row: 0, col: 0, shift: true, shiftCode: 'rp' },
    'd': { code: 'lm', hand: 'left', name: 'Chap o\'rta barmoq', homeKey: 'd', row: 0, col: 0, shift: false },
    'D': { code: 'lm', hand: 'left', name: 'Chap o\'rta barmoq', homeKey: 'd', row: 0, col: 0, shift: true, shiftCode: 'rp' },
    'f': { code: 'li', hand: 'left', name: 'Chap ko\'rsatkich barmoq', homeKey: 'f', row: 0, col: 0, shift: false },
    'F': { code: 'li', hand: 'left', name: 'Chap ko\'rsatkich barmoq', homeKey: 'f', row: 0, col: 0, shift: true, shiftCode: 'rp' },
    'g': { code: 'li', hand: 'left', name: 'Chap ko\'rsatkich barmoq', homeKey: 'f', row: 0, col: 1, shift: false },
    'G': { code: 'li', hand: 'left', name: 'Chap ko\'rsatkich barmoq', homeKey: 'f', row: 0, col: 1, shift: true, shiftCode: 'rp' },
    'h': { code: 'ri', hand: 'right', name: 'O\'ng ko\'rsatkich barmoq', homeKey: 'j', row: 0, col: -1, shift: false },
    'H': { code: 'ri', hand: 'right', name: 'O\'ng ko\'rsatkich barmoq', homeKey: 'j', row: 0, col: -1, shift: true, shiftCode: 'lp' },
    'j': { code: 'ri', hand: 'right', name: 'O\'ng ko\'rsatkich barmoq', homeKey: 'j', row: 0, col: 0, shift: false },
    'J': { code: 'ri', hand: 'right', name: 'O\'ng ko\'rsatkich barmoq', homeKey: 'j', row: 0, col: 0, shift: true, shiftCode: 'lp' },
    'k': { code: 'rm', hand: 'right', name: 'O\'ng o\'rta barmoq', homeKey: 'k', row: 0, col: 0, shift: false },
    'K': { code: 'rm', hand: 'right', name: 'O\'ng o\'rta barmoq', homeKey: 'k', row: 0, col: 0, shift: true, shiftCode: 'lp' },
    'l': { code: 'rr', hand: 'right', name: 'O\'ng nomda bo\'lmagan barmoq', homeKey: 'l', row: 0, col: 0, shift: false },
    'L': { code: 'rr', hand: 'right', name: 'O\'ng nomda bo\'lmagan barmoq', homeKey: 'l', row: 0, col: 0, shift: true, shiftCode: 'lp' },
    ';': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: 0, col: 0, shift: false },
    ':': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: 0, col: 0, shift: true, shiftCode: 'lp' },
    '\'': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: 0, col: 1, shift: false },
    '"': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: 0, col: 1, shift: true, shiftCode: 'lp' },
    'Enter': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: 0, col: 2, shift: false },

    // Row 4 (Bottom Row)
    'ShiftLeft': { code: 'lp', hand: 'left', name: 'Chap jimjiloq', homeKey: 'a', row: 1, col: -1, shift: false },
    'z': { code: 'lp', hand: 'left', name: 'Chap jimjiloq', homeKey: 'a', row: 1, col: 0, shift: false },
    'Z': { code: 'lp', hand: 'left', name: 'Chap jimjiloq', homeKey: 'a', row: 1, col: 0, shift: true, shiftCode: 'rp' },
    'x': { code: 'lr', hand: 'left', name: 'Chap nomda bo\'lmagan barmoq', homeKey: 's', row: 1, col: 0, shift: false },
    'X': { code: 'lr', hand: 'left', name: 'Chap nomda bo\'lmagan barmoq', homeKey: 's', row: 1, col: 0, shift: true, shiftCode: 'rp' },
    'c': { code: 'lm', hand: 'left', name: 'Chap o\'rta barmoq', homeKey: 'd', row: 1, col: 0, shift: false },
    'C': { code: 'lm', hand: 'left', name: 'Chap o\'rta barmoq', homeKey: 'd', row: 1, col: 0, shift: true, shiftCode: 'rp' },
    'v': { code: 'li', hand: 'left', name: 'Chap ko\'rsatkich barmoq', homeKey: 'f', row: 1, col: 0, shift: false },
    'V': { code: 'li', hand: 'left', name: 'Chap ko\'rsatkich barmoq', homeKey: 'f', row: 1, col: 0, shift: true, shiftCode: 'rp' },
    'b': { code: 'li', hand: 'left', name: 'Chap ko\'rsatkich barmoq', homeKey: 'f', row: 1, col: 1, shift: false },
    'B': { code: 'li', hand: 'left', name: 'Chap ko\'rsatkich barmoq', homeKey: 'f', row: 1, col: 1, shift: true, shiftCode: 'rp' },
    'n': { code: 'ri', hand: 'right', name: 'O\'ng ko\'rsatkich barmoq', homeKey: 'j', row: 1, col: -1, shift: false },
    'N': { code: 'ri', hand: 'right', name: 'O\'ng ko\'rsatkich barmoq', homeKey: 'j', row: 1, col: -1, shift: true, shiftCode: 'lp' },
    'm': { code: 'ri', hand: 'right', name: 'O\'ng ko\'rsatkich barmoq', homeKey: 'j', row: 1, col: 0, shift: false },
    'M': { code: 'ri', hand: 'right', name: 'O\'ng ko\'rsatkich barmoq', homeKey: 'j', row: 1, col: 0, shift: true, shiftCode: 'lp' },
    ',': { code: 'rm', hand: 'right', name: 'O\'ng o\'rta barmoq', homeKey: 'k', row: 1, col: 0, shift: false },
    '<': { code: 'rm', hand: 'right', name: 'O\'ng o\'rta barmoq', homeKey: 'k', row: 1, col: 0, shift: true, shiftCode: 'lp' },
    '.': { code: 'rr', hand: 'right', name: 'O\'ng nomda bo\'lmagan barmoq', homeKey: 'l', row: 1, col: 0, shift: false },
    '>': { code: 'rr', hand: 'right', name: 'O\'ng nomda bo\'lmagan barmoq', homeKey: 'l', row: 1, col: 0, shift: true, shiftCode: 'lp' },
    '/': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: 1, col: 0, shift: false },
    '?': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: 1, col: 0, shift: true, shiftCode: 'lp' },
    'ShiftRight': { code: 'rp', hand: 'right', name: 'O\'ng jimjiloq', homeKey: ';', row: 1, col: 1, shift: false },

    // Row 5 (Space / Thumbs)
    ' ': { code: 'th', hand: 'thumb', name: 'Bosh barmoq', homeKey: ' ', row: 2, col: 0, shift: false }
  };

  // Home key definitions
  const HOME_KEYS = {
    'lp': 'a',
    'lr': 's',
    'lm': 'd',
    'li': 'f',
    'th': ' ',
    'ri': 'j',
    'rm': 'k',
    'rr': 'l',
    'rp': ';'
  };

  // Kinematic Knuckle Anchor Points in SVG Coordinate Space (280x220)
  const KNUCKLE_ANCHORS = {
    'lp': { x: 45, y: 142, tipX: 45, tipY: 88, length: 54 },
    'lr': { x: 95, y: 136, tipX: 95, tipY: 82, length: 54 },
    'lm': { x: 145, y: 132, tipX: 145, tipY: 76, length: 56 },
    'li': { x: 195, y: 136, tipX: 195, tipY: 86, length: 50 },
    'th-l': { x: 215, y: 155, tipX: 240, tipY: 168, length: 30 },

    'th-r': { x: 65, y: 155, tipX: 40, tipY: 168, length: 30 },
    'ri': { x: 85, y: 136, tipX: 85, tipY: 86, length: 50 },
    'rm': { x: 135, y: 132, tipX: 135, tipY: 76, length: 56 },
    'rr': { x: 185, y: 136, tipX: 185, tipY: 82, length: 54 },
    'rp': { x: 235, y: 142, tipX: 235, tipY: 88, length: 54 }
  };

  return {
    KEY_MAPPINGS,
    HOME_KEYS,
    KNUCKLE_ANCHORS,
    getKeyMapping: function (char) {
      if (!char) return null;
      return KEY_MAPPINGS[char] || KEY_MAPPINGS[char.toLowerCase()] || null;
    }
  };
});
