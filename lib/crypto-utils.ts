const ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// 1. VIGENERE CIPHER standard (26 huruf alfabet)
export const vigenere = (text: string, key: string, decrypt = false): string => {
  text = text.toUpperCase().replace(/[^A-Z]/g, "");
  key = key.toUpperCase().replace(/[^A-Z]/g, "");
  if (!key) return text;
  return text.split("").map((char, i) => {
    const p = ALPHA.indexOf(char);
    const k = ALPHA.indexOf(key[i % key.length]);
    const resIdx = decrypt ? (p - k + 26) % 26 : (p + k) % 26;
    return ALPHA[resIdx];
  }).join("");
};

// 2. AFFINE CIPHER
export const affine = (text: string, a: number, b: number, decrypt = false): string => {
  text = text.toUpperCase().replace(/[^A-Z]/g, "");
  const modInverse = (n: number) => {
    for (let x = 1; x < 26; x++) if ((n * x) % 26 === 1) return x;
    return 1;
  };
  return text.split("").map(char => {
    const x = ALPHA.indexOf(char);
    if (!decrypt) return ALPHA[(a * x + b) % 26];
    const aInv = modInverse(a);
    return ALPHA[(aInv * (x - b + 26)) % 26];
  }).join("");
};

// 3. PLAYFAIR CIPHER (26 huruf alfabet)
export const playfair = (text: string, key: string, decrypt = false): string => {
  text = text.toUpperCase().replace(/J/g, "I").replace(/[^A-Z]/g, "");
  const table = Array.from(new Set((key.toUpperCase().replace(/J/g, "I") + ALPHA.replace("J", "")).split(""))).join("");
  const findPos = (c: string) => { const i = table.indexOf(c); return [Math.floor(i / 5), i % 5]; };
  let prepared = "";
  for (let i = 0; i < text.length; i++) {
    prepared += text[i];
    if (i + 1 < text.length && text[i] === text[i+1]) prepared += "X";
  }
  if (prepared.length % 2 !== 0) prepared += "X";
  let res = "";
  for (let i = 0; i < prepared.length; i += 2) {
    let [r1, c1] = findPos(prepared[i]); let [r2, c2] = findPos(prepared[i+1]);
    if (r1 === r2) {
      res += table[r1 * 5 + (c1 + (decrypt ? 4 : 1)) % 5] + table[r2 * 5 + (c2 + (decrypt ? 4 : 1)) % 5];
    } else if (c1 === c2) {
      res += table[((r1 + (decrypt ? 4 : 1)) % 5) * 5 + c1] + table[((r2 + (decrypt ? 4 : 1)) % 5) * 5 + c2];
    } else {
      res += table[r1 * 5 + c2] + table[r2 * 5 + c1];
    }
  }
  return res;
};

// 4. HILL CIPHER
export const hill = (text: string, keyStr: string, decrypt = false): string => {
  text = text.toUpperCase().replace(/[^A-Z]/g, "");
  if (text.length % 2 !== 0) text += "X";
  const k = keyStr.split(" ").map(Number);
  let m = [[k[0], k[1]], [k[2], k[3]]];
  if (decrypt) {
    let det = (m[0][0] * m[1][1] - m[0][1] * m[1][0]) % 26;
    det = (det + 26) % 26;
    let invDet = 0;
    for (let x = 1; x < 26; x++) if ((det * x) % 26 === 1) invDet = x;
    m = [[(m[1][1] * invDet) % 26, ((-m[0][1] + 26) * invDet) % 26], [((-m[1][0] + 26) * invDet) % 26, (m[0][0] * invDet) % 26]];
  }
  let res = "";
  for (let i = 0; i < text.length; i += 2) {
    const v = [ALPHA.indexOf(text[i]), ALPHA.indexOf(text[i+1])];
    res += ALPHA[(m[0][0] * v[0] + m[0][1] * v[1]) % 26] + ALPHA[(m[1][0] * v[0] + m[1][1] * v[1]) % 26];
  }
  return res;
};

// 5. ENIGMA CIPHER
export const enigma = (text: string): string => {
  const rotor = "EKMFLGDQVZNTOWYHXUSPAIBRCJ";
  const reflector = "YRUHQSLDPXNGOKMIEBFZCWVJAT";
  return text.toUpperCase().replace(/[^A-Z]/g, "").split("").map(char => {
    let idx = ALPHA.indexOf(char);
    idx = ALPHA.indexOf(rotor[idx]);
    idx = ALPHA.indexOf(reflector[idx]);
    idx = rotor.indexOf(ALPHA[idx]);
    return ALPHA[idx];
  }).join("");
};