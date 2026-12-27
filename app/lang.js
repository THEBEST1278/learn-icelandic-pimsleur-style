// The language this app teaches: Icelandic. Everything the engine (app.js) needs to know about it is here.
//
// The pronunciation guide is made here from the spelling, in English letters, the strong syllable (always the
// first) in capitals: Góðan daginn GOH-dhahn DIGH-yin, Hvað kostar þetta? kvahdh KOS-tahr THEʰ-tah.
//   a ah, á ow, e e or eh, é yeh, i and y i, í and ý ee, o o, ó oh, u ü (i with rounded lips), ú oo,
//   æ igh, ö ö, au öy, ei and ey ay; þ th of think, ð dh (th of this), hv kv, ll tl, nn after an accent tn,
//   rn rtn, rl rtl, fn pn, f between vowels v; ʰ is the puff of breath before kk, pp and tt.
(function () {
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase().replace(/ʰ/g, 'ʰ');
  // Words that are not read by the rules, and long words whose pieces are read one by one.
  const SAID = {
    'ég': 'yeh', og: 'o', 'halló': 'HAL-loh', 'bsí': 'byeh-ess-EE', london: 'LON-don', te: 'teh', 'bæ': 'bigh', mig: 'mig', 'þig': 'thig', sig: 'sig',
    'ókei': 'OH-kay', 'mjög': 'myög', 'reiðufé': 'RAY-dhü-fyeh', 'norðurljós': 'NOR-dhür-lyohs', 'norðurljósin': 'NOR-dhür-lyoh-sin', innifalinn: 'IN-ni-fah-lin',
    augnablik: 'ÖYG-nah-blik', 'lágvaxinn': 'LOWG-vahk-sin', 'huldufólk': 'HÜL-dü-fohlk', gullfoss: 'GÜTL-foss', 'klettagjá': 'KLEʰ-tah-gyow', vinkona: 'VIN-ko-nah', 'umferðarmiðstöðin': 'ÜM-fer-dhahr-midh-stö-dhin',
    'planið': 'PLAH-nidh', 'skógafoss': 'SKOH-ah-foss', 'goðafoss': 'GO-dhah-foss', 'lögreglustöðin': 'LÖG-reg-lü-stö-dhin', 'lögregluna': 'LÖG-reg-lü-nah', 'aðeins': 'AH-dhayns', 'alveg': 'AL-veg',
    'grænmetisæta': 'GRIGHN-meh-tis-igh-tah', 'vetrarnóttu': 'VEH-trahr-nohʰ-tü', 'vetrarnótt': 'VEH-trahr-nohʰt', 'völuskrín': 'VÖ-lü-skreen', 'orðabók': 'OR-dhah-bohk', 'jökulhlaup': 'YÖ-kül-hlöyp', 'jökulsá': 'YÖ-kül-sow',
    'uppáhaldsbærinn': 'ÜʰP-ow-hahlds-bigh-rin', 'uppáhald': 'ÜʰP-ow-hahld', 'yfirmaður': 'I-vir-mah-dhür', 'ferðamaður': 'FEHR-dhah-mah-dhür', 'peningum': 'PEH-neeng-güm', 'pening': 'PEH-neeng',
  };
  const V = { a: 'ah', 'á': 'ow', e: 'e', 'é': 'yeh', i: 'i', y: 'i', 'í': 'ee', 'ý': 'ee', o: 'o', 'ó': 'oh', u: 'ü', 'ú': 'oo', 'æ': 'igh', 'ö': 'ö', au: 'öy', ei: 'ay', ey: 'ay' };
  const ISV = /[aáeéiíoóuúyýæö]/, LONG = /^(á|é|í|ó|ú|ý|æ|au|ei|ey)$/;
  const NG = { a: 'ow', e: 'ay', i: 'ee', y: 'ee', u: 'oo', 'ö': 'öy' };                  // before ng and nk
  const GI = { a: 'igh', e: 'ay', i: 'ee', y: 'ee', o: 'oy', u: 'üy', 'ö': 'öy' };       // before gi and gj
  // The sounds of a word: [text, is it a vowel?]
  function sounds(w) {
    const out = [], n = w.length;
    let prev = '';                                                                        // the last vowel, as written
    for (let i = 0; i < n;) {
      const r = w.slice(i), at = re => (r.match(re) || [''])[0];
      const last = out[out.length - 1], afterV = !!last && last[1];
      let m;
      if (ISV.test(w[i])) {
        prev = at(/^(au|ei|ey|.)/);
        const next = r.slice(prev.length);
        const s = NG[prev] && /^n[gk]/.test(next) ? NG[prev] : GI[prev] && /^g[ij]/.test(next) ? GI[prev] : V[prev];
        out.push([s, true]); i += prev.length; continue;
      }
      const add = (len, ...t) => { for (const x of t) out.push([x, false]); i += len; };
      if (at(/^hv/)) add(2, 'kv');
      else if (at(/^hj/)) add(2, 'hy');
      else if ((m = at(/^(kk|pp|tt)/))) add(2, 'ʰ', m[0]);
      else if (at(/^ll(?=[tds])/)) add(2, 'l');
      else if (at(/^ll/)) add(2, 'tl');
      else if (at(/^nn/)) add(2, LONG.test(prev) ? 'tn' : 'n');
      else if (at(/^rn/)) add(2, 'r', 'tn');
      else if (at(/^rl/)) add(2, 'r', 'tl');
      else if (afterV && at(/^fn/)) add(2, 'pn');
      else if (at(/^ff/)) add(2, 'f');
      else if (at(/^f/)) add(1, i && /[aáeéiíoóuúyýæörlv]/.test(w[i - 1]) && !/^f[stk]/.test(r) ? 'v' : 'f');
      else if (afterV && at(/^kt/)) add(1, 'kh');
      else if (afterV && at(/^pt/)) add(1, 'f');
      else if (afterV && (m = at(/^[kpt](?=[nl])/)) && out.filter(x => x[1]).length === 1) add(1, 'ʰ', m);
      else if (at(/^gj/)) add(2, afterV ? 'y' : 'gy');
      else if (afterV && at(/^gi/)) add(1, 'y');
      else if (!i && at(/^g(?=[eiyíýæ])/)) add(1, 'gy');
      else if (at(/^kj/)) add(2, 'ky');
      else if ((!i || (i === 1 && w[0] === 's')) && at(/^k(?=[eiyíýæ])/)) add(1, 'ky');
      else if (afterV && at(/^gt/)) add(1, 'kh');
      else if (afterV && /[áóú]/.test(prev) && at(/^g[aáuú]/)) i++;
      else if ((m = at(/^(mm|ss|rr|gg|bb|dd)/))) add(2, m === 'ss' && i + 2 === n ? 'ss' : m[0]);
      else if (w[i] === 'x') add(1, 'k', 's');
      else add(1, { 'þ': 'th', 'ð': 'dh', j: 'y', z: 's' }[w[i]] || w[i]);
    }
    return out;
  }
  function word(wd) {
    if (!/\p{L}/u.test(wd)) return wd;
    const w = lower(wd);
    if (SAID[w]) return SAID[w];
    if (w.includes('-')) return w.split('-').filter(Boolean).map(word).join('-');
    const t = sounds(w), at = t.map((x, i) => (x[1] ? i : -1)).filter(i => i >= 0);
    // Between two vowels the last consonant opens the next syllable, and so does p, t, k, s… with r, v or y.
    const cut = at.slice(1).map((v, k) => {
      const c = v - at[k] - 1;
      if (c < 2) return v - c;
      if (c > 2 && (/^[tkp]$/.test(t[v - 1][0]) && t[v - 2][0] === 's' || t[v - 1][0] === 'l' && /^[kpbg]$/.test(t[v - 2][0]))) return v - 2;
      return /^[rvy]$/.test(t[v - 1][0]) && /^(p|t|k|s|b|d|g)$/.test(t[v - 2][0]) ? v - 2 : v - 1;
    });
    const syl = [0, ...cut].map((c, i) => {
      const p = t.slice(c, cut[i]);
      return p.map((x, k) => (x[0] === 'e' && k === p.length - 1 ? 'eh' : x[0])).join('');
    });
    return syl.map((x, i) => (syl.length > 1 && !i ? upper(x) : x)).join('-');
  }
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/isl.py reads this list too.
  const NAMES = ['jón', 'katrín', 'gunnar', 'helga', 'anna', 'önnu', 'jónsson', 'jónsdóttir', 'gunnarsson', 'helgudóttir', 'ísland', 'íslands', 'íslandi', 'reykjavík', 'akureyri', 'akureyrar', 'vestmannaeyjar', 'vestmannaeyja', 'laugavegi', 'laugavegur', 'hallgrímskirkju', 'hallgrímskirkja', 'bandaríkjunum', 'bandaríkin', 'london', 'guð', 'guði', 'guðs', 'jesús', 'kristur', 'biblían', 'jakob', 'drottinn', 'krummi', 'gullfoss', 'skógafoss', 'goðafoss', 'vatnajökull', 'bsí'];
  const LET = 'A-Za-zÁÐÉÍÓÚÝÞÆÖáðéíóúýþæö';
  const WORD = new RegExp(`[${LET}]+(?:['’][${LET}]+)?(?:-[${LET}]+)*`, 'g');

  const api = {
    code: 'is',
    bcp47: 'is-IS',
    name: 'Icelandic',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Gunnar and Guðrún, until native
    // recordings replace them).
    speakers: { male: 'Jón', female: 'Katrín' },
    testPhrase: 'Góðan daginn! Hvað segirðu gott?',
    notLetters: new RegExp(`[^${LET}'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-icelandic-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it, e.g. ['hv']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: what the letters say, and how words are built.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letters spell this sound? Picture them.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Icelandic sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      return String(text || '').replace(WORD, w => word(w)).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-'’]+|[-'’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      const bare = lower(w).replace(/['’].*$/, '');
      return starts && /^[A-ZÁÐÉÍÓÚÝÞÆÖ]/.test(w) && !NAMES.includes(bare) && !/^[A-ZÁÐÉÍÓÚÝÞÆÖ]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word: [{ ch, text, stressed }] (text in the guide).
    syllables(w) { return word(w).split('-').map((s, i, a) => ({ ch: a.length === 1 ? w : '', text: lower(s), stressed: a.length < 2 || s !== lower(s) })); },
    word,

    // Icelandic changes for who is speaking and who is spoken to: Ég er {svangur|svöng} (a man | a woman says
    // "I'm hungry"), Hvað ertu {>gamall|gömul}? (to a man | to a woman).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
