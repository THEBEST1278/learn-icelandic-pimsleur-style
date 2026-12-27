// Icelandic sounds and spelling, for the Sounds tab: the extra letters (þ ð æ ö), the vowels with an accent,
// the plain vowels, consonants that surprise (hv, ll, nn, rn, fn), and the puff of breath before kk, pp, tt.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Icelandic voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'end' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "new", title: "Sounds 1 · The extra letters",
        items: [
          S("thorn", "cons", "þ", "þetta", "th", "Thorn is the th of think. English had this letter too, until printers dropped it", ex("Hvað er þetta?", "What is this?")),
          S("eth", "cons", "ð", "það", "dh", "Eth is the th of this. It never starts a word", ex("Ég veit það ekki.", "I don't know.")),
          S("ae", "vowel", "æ", "æ", "igh", "Æ is the word eye", ex("Hæ!", "Hi!")),
          S("oe", "vowel", "ö", "öl", "ö", "O with dots: say the e of bed, and round your lips", ex("Tvö hundruð.", "Two hundred.")),
        ],
      },
      {
        key: "accents", title: "Sounds 2 · Letters with an accent",
        items: [
          S("aa", "vowel", "á", "já", "ow", "An accent makes a different vowel, not a stronger one. Á is ow, as in now", ex("Já, takk.", "Yes, please.")),
          S("ea", "vowel", "é", "ég", "yeh", "É is yeh, as in yes", ex("Ég skil.", "I understand.")),
          S("ia", "vowel", "í, ý", "bíll", "ee", "Í and ý are both ee, as in see", ex("Get ég leigt bíl?", "Can I rent a car?"), ["í", "ý"]),
          S("oa", "vowel", "ó", "góða", "oh", "Ó is oh, gliding a little towards oo", ex("Góða nótt!", "Good night!")),
          S("ua", "vowel", "ú", "núna", "oo", "Ú is oo, as in moon", ex("Þú!", "You!")),
        ],
      },
      {
        key: "plain", title: "Sounds 3 · Vowels without an accent",
        items: [
          S("i", "vowel", "i, y", "inn", "i", "Plain i and y are the short i of bit", ex("Komdu inn!", "Come in!"), ["i", "y"]),
          S("u", "vowel", "u", "sund", "ü", "Plain u is not oo: say the i of bit with rounded lips", ex("Förum í sund!", "Let's go to the pool!")),
          S("o", "vowel", "o", "opið", "o", "Plain o is the o of or", ex("Er opið?", "Is it open?")),
          S("au", "vowel", "au", "auðvitað", "öy", "Au is not ow. Say ö and slide to ee", ex("Auðvitað.", "Of course.")),
          S("ei", "vowel", "ei, ey", "nei", "ay", "Ei and ey are both ay, as in day", ex("Nei, takk.", "No, thank you."), ["ei", "ey"]),
        ],
      },
      {
        key: "cons", title: "Sounds 4 · Consonants that surprise",
        items: [
          S("hv", "spell", "hv", "hvað", "kv", "H v is said kv, in all the question words", ex("Hvar?", "Where?")),
          S("ll", "spell", "ll", "allt", "tl", "A double l is tl: touch the tongue as for t, and let the air burst out at the side. Between vowels and at the end: bíll is beetl. In allt you hear only the breathy l", ex("Bíllinn er fastur.", "The car is stuck.")),
          S("nn", "spell", "nn", "einn", "tn", "After an accented vowel, or after ei and au, a double n is tn: einn is aytn. After a plain vowel it is only n", ex("Einn bjór, takk.", "One beer, please.")),
          S("rn", "spell", "rn, rl", "barn", "rtn", "R n is rtn and r l is rtl: barn, a child, is bartn", ex("Áttu börn?", "Do you have children?"), ["rn", "rl"]),
          S("fn", "spell", "fn", "safn", "pn", "F n is pn: safn, a museum, is sapn", ex("Hvað er nafnið þitt?", "What is your name?")),
          S("f", "cons", "f", "hafa", "v", "Between two vowels f is v", ex("Ég hef tíma.", "I have time."), ["f"]),
        ],
      },
      {
        key: "breath", title: "Sounds 5 · The puff of breath, and the g that melts",
        items: [
          S("pre", "spell", "kk, pp, tt", "takk", "hk", "Before a double k, p or t there is a little puff of breath: takk is tahk, nótt is noht", ex("Góða nótt!", "Good night!"), ["kk", "pp", "tt"]),
          S("g", "spell", "g", "ég", "(gh)", "After a vowel g is hardly there. Before i it is a y: daginn is dighyin", ex("Góðan daginn!", "Good morning!"), ["g"]),
          S("r", "cons", "r", "rok", "r", "Roll the r with the tip of the tongue", ex("Það er mikið rok.", "It's very windy.")),
          S("stress", "spell", "´", "íslenska", "1", "The strong syllable is always the first one. The accent is not a stress mark", ex("Ég tala smá íslensku.", "I speak a little Icelandic."), ["íslensku"]),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
