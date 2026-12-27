// Icelandic's part of the engine's tone tools (from the Thai course), which stay switched off: check() never
// finds a tone. What is used here:
//   CHANGES – Sounds › Word building: how Icelandic builds its words, one card for each pattern.
//   SOUNDS  – the pairs for Listen › Tricky sounds: words one sound apart; KINDS, their labels.
//   { key, title, note, words: [[Icelandic, pronunciation, meaning], ...] }   (pronunciation from app/lang.js)
// Every word should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const CHANGES = [
    { key: 'the', title: 'The is an ending', note: 'A stands nowhere, and the goes on the end: bíll, a car; bíllinn, the car.',
      words: [W('bíll', 'a car'), W('bíllinn', 'the car'), W('búð', 'a shop'), W('búðin', 'the shop'), W('hús', 'a house'), W('húsið', 'the house')] },
    { key: 'gender', title: 'He, she and it', note: 'Every thing is a he, a she or an it, and the describing word follows.',
      words: [W('stór bíll', 'a big car'), W('stór búð', 'a big shop'), W('stórt hús', 'a big house'), W('gamall maður', 'an old man'), W('gömul kona', 'an old woman'), W('gamalt hús', 'an old house')] },
    { key: 'many', title: 'More than one', note: 'He-words often take ar, she-words ir or ur. It-words may only change inside.',
      words: [W('hestur', 'a horse'), W('hestar', 'horses'), W('mynd', 'a picture'), W('myndir', 'pictures'), W('barn', 'a child'), W('börn', 'children')] },
    { key: 'u', title: 'A turns into ö', note: 'When an ending has a u, or once had one, a turns into ö. You will meet it everywhere.',
      words: [W('tala', 'to speak'), W('við tölum', 'we speak'), W('land', 'a country'), W('lönd', 'countries'), W('svangur', 'hungry (a man)'), W('svöng', 'hungry (a woman)')] },
    { key: 'verb', title: 'Who is doing it', note: 'The end of the verb changes a little with the person.',
      words: [W('ég tala', 'I speak'), W('þú talar', 'you speak'), W('hún talar', 'she speaks'), W('við tölum', 'we speak'), W('þið talið', 'you all speak'), W('þau tala', 'they speak')] },
    { key: 'melt', title: 'You melts into the verb', note: 'In a question, þú joins the verb: talar þú is talarðu.',
      words: [W('talar þú', 'do you speak'), W('talarðu?', 'do you speak?'), W('áttu?', 'do you have?'), W('ertu?', 'are you?'), W('viltu?', 'do you want?'), W('ætlarðu?', 'are you going to?')] },
    { key: 'now', title: 'Doing it now', note: 'Ég er að, and the plain verb: I am in the middle of it.',
      words: [W('ég les', 'I read'), W('ég er að lesa', 'I’m reading'), W('ég borða', 'I eat'), W('ég er að borða', 'I’m eating'), W('hún syngur', 'she sings'), W('hún er að syngja', 'she’s singing')] },
    { key: 'past', title: 'Yesterday', note: 'Many verbs add ði, di or ti. The most common ones change inside, as in English.',
      words: [W('ég borða', 'I eat'), W('ég borðaði', 'I ate'), W('ég hringi', 'I call'), W('ég hringdi', 'I called'), W('ég kem', 'I come'), W('ég kom', 'I came'), W('ég fer', 'I go'), W('ég fór', 'I went')] },
    { key: 'cases', title: 'After a small word', note: 'After to, from, on and the like, the word itself changes its end. Learn it with the small word in front.',
      words: [W('Akureyri', 'Akureyri'), W('til Akureyrar', 'to Akureyri'), W('bíll', 'a car'), W('með bíl', 'by car'), W('kirkjan', 'the church'), W('í kirkjunni', 'in the church')] },
    { key: 'tome', title: 'To me it is', note: 'What you feel happens to you: mér, to me.',
      words: [W('mér er kalt', 'I’m cold'), W('mér leiðist', 'I’m bored'), W('mér finnst þetta gott', 'I like this'), W('þér er kalt', 'you’re cold'), W('honum er kalt', 'he’s cold'), W('henni er kalt', 'she’s cold')] },
    { key: 'my', title: 'My comes after', note: 'My follows the word, and matches it: minn, mín, mitt.',
      words: [W('bíllinn minn', 'my car'), W('taskan mín', 'my bag'), W('húsið mitt', 'my house'), W('bíllinn þinn', 'your car'), W('taskan þín', 'your bag'), W('húsið þitt', 'your house')] },
    { key: 'build', title: 'Words in a row', note: 'Short words join into long ones. The last piece is the thing itself.',
      words: [W('eldhús', 'a kitchen: a fire house'), W('sjúkrahús', 'a hospital: a sick house'), W('bókabúð', 'a bookshop'), W('sundlaug', 'a swimming pool'), W('flugvöllur', 'an airport: a flying field')] },
  ];
  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'acc-1', kind: 'acc', title: 'skal or skál', words: [W('skal', 'shall'), W('skál', 'cheers; a bowl')] },
    { key: 'acc-2', kind: 'acc', title: 'bil or bíl', words: [W('bil', 'a gap'), W('bíl', 'a car (after a small word)')] },
    { key: 'acc-3', kind: 'acc', title: 'lita or líta', words: [W('lita', 'to colour'), W('líta', 'to look')] },
    { key: 'acc-4', kind: 'acc', title: 'vina or vína', words: [W('vina', 'of friends'), W('vína', 'of wines')] },
    { key: 'round-1', kind: 'round', title: 'mynd or mund', words: [W('mynd', 'a picture'), W('mund', 'a hand (in old poems)')] },
    { key: 'round-2', kind: 'round', title: 'gil or gul', words: [W('gil', 'a ravine'), W('gul', 'yellow (a she-word)')] },
    { key: 'round-3', kind: 'round', title: 'synd or sund', words: [W('synd', 'a sin'), W('sund', 'swimming')] },
    { key: 'oe-1', kind: 'oe', title: 'rok or rök', words: [W('rok', 'a gale'), W('rök', 'reasons')] },
    { key: 'oe-2', kind: 'oe', title: 'hof or höf', words: [W('hof', 'a temple'), W('höf', 'seas')] },
    { key: 'len-1', kind: 'len', title: 'vinur or vinnur', words: [W('vinur', 'a friend'), W('vinnur', 'works')] },
    { key: 'len-2', kind: 'len', title: 'man or mann', words: [W('man', 'remember'), W('mann', 'a man (after a small word)')] },
    { key: 'len-3', kind: 'len', title: 'masa or massa', words: [W('masa', 'to chatter'), W('massa', 'mass')] },
    { key: 'breath-1', kind: 'breath', title: 'taka or takka', words: [W('taka', 'to take'), W('takka', 'a button')] },
    { key: 'breath-2', kind: 'breath', title: 'kok or kokk', words: [W('kok', 'a throat'), W('kokk', 'a cook')] },
    { key: 'breath-3', kind: 'breath', title: 'lok or lokk', words: [W('lok', 'a lid'), W('lokk', 'a lock of hair')] },
    { key: 'll-1', kind: 'll', title: 'sæl or sæll', words: [W('sæl', 'hello! (to a woman)'), W('sæll', 'hello! (to a man)')] },
    { key: 'll-2', kind: 'll', title: 'bola or bolla', words: [W('bola', 'a bull'), W('bolla', 'a cup')] },
    { key: 'll-3', kind: 'll', title: 'kala or kalla', words: [W('kala', 'to get frostbite'), W('kalla', 'to call')] },
  ];
  const KINDS = { acc: 'with an accent or without', round: 'i or u', oe: 'o or ö', len: 'one n or s, or two', breath: 'with the puff of breath or without', ll: 'one l or two' };

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
