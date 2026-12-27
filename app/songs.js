// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Icelandic), en (meaning), gloss: [English, Icelandic] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "jakob",
    title: "Meistari Jakob",
    titleEn: "Master Jacob",
    artist: "Traditional · a children’s round",
    source: yt("Meistari Jakob barnalag"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "You already know the tune: Frère Jacques, Are you sleeping, Brother John? The easiest place to start.",
    sections: [
      { name: "Song", lines: [
        { th: "meistari Jakob, meistari Jakob", en: "Master Jacob, Master Jacob", gloss: [["Master", "meistari"], ["Jacob", "Jakob"]] },
        { th: "sefur þú? sefur þú?", en: "are you sleeping? are you sleeping?", gloss: [["you", "þú"], ["sleeping", "sefur"]] },
        { th: "hvað slær klukkan? hvað slær klukkan?", en: "what does the clock strike? what does the clock strike?", gloss: [["what", "hvað"], ["the clock", "klukkan"], ["strike", "slær"]] },
        { th: "hún slær þrjú", en: "it strikes three", gloss: [["it", "hún"], ["strikes", "slær"], ["three", "þrjú"]] },
      ] },
    ],
    words: [
      { id: "song-sleeping", en: "are you sleeping?", th: "Sefur þú?" },
      { id: "song-clock", en: "the clock strikes", th: "Klukkan slær." },
    ],
  },
  {
    id: "krummi",
    title: "Krummi svaf í klettagjá",
    titleEn: "The raven slept in a rock cleft",
    artist: "Jón Thoroddsen · 1800s",
    source: yt("Krummi svaf í klettagjá"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Krummi is the pet name of the raven. On a cold winter night he wakes up hungry and goes looking for food. Every Icelander knows it by heart.",
    sections: [
      { name: "First verse", lines: [
        { th: "krummi svaf í klettagjá", en: "the raven slept in a rock cleft", gloss: [["the raven", "krummi"], ["slept", "svaf"], ["in", "í"], ["a rock cleft", "klettagjá"]] },
        { th: "kaldri vetrarnóttu á", en: "on a cold winter’s night", gloss: [["on", "á"], ["cold", "kaldri"], ["winter’s night", "vetrarnóttu"]] },
        { th: "verður margt að meini", en: "many things can do harm", gloss: [["many things", "margt"], ["can", "verður"], ["harm", "að meini"]] },
        { th: "fyrr en dagur fagur rann", en: "before the fair day dawned", gloss: [["before", "fyrr en"], ["fair", "fagur"], ["day", "dagur"], ["dawned", "rann"]] },
        { th: "freðið nefið dregur hann", en: "he pulls out his frozen beak", gloss: [["he", "hann"], ["pulls", "dregur"], ["frozen", "freðið"], ["beak", "nefið"]] },
        { th: "undan stórum steini", en: "from under a big stone", gloss: [["from under", "undan"], ["big", "stórum"], ["stone", "steini"]] },
      ] },
    ],
    words: [
      { id: "song-raven", en: "a raven (its pet name)", th: "Krummi." },
      { id: "song-winter-night", en: "a winter’s night", th: "Vetrarnótt." },
      { id: "song-beak", en: "a nose; a beak", th: "Nef." },
      { id: "song-stone", en: "a big stone", th: "Stór steinn." },
    ],
  },
  {
    id: "sofdu",
    title: "Sofðu unga ástin mín",
    titleEn: "Sleep, my young love",
    artist: "Jóhann Sigurjónsson · 1911 · a folk tune",
    source: yt("Sofðu unga ástin mín"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The most famous Icelandic lullaby. It is beautiful, and very dark: in the play it comes from, an outlaw mother sings it by a waterfall. Parents sing it every night all the same.",
    sections: [
      { name: "First verse", lines: [
        { th: "sofðu, unga ástin mín", en: "sleep, my young love", gloss: [["sleep", "sofðu"], ["my", "mín"], ["young", "unga"], ["love", "ástin"]] },
        { th: "úti regnið grætur", en: "outside the rain is weeping", gloss: [["outside", "úti"], ["the rain", "regnið"], ["is weeping", "grætur"]] },
        { th: "mamma geymir gullin þín", en: "mama keeps your treasures", gloss: [["mama", "mamma"], ["keeps", "geymir"], ["your", "þín"], ["treasures", "gullin"]] },
        { th: "gamla leggi og völuskrín", en: "old bones and a box of pebbles", gloss: [["old", "gamla"], ["bones", "leggi"], ["and", "og"], ["a box of pebbles", "völuskrín"]] },
        { th: "við skulum ekki vaka um dimmar nætur", en: "let us not stay awake through dark nights", gloss: [["let us", "við skulum"], ["not", "ekki"], ["stay awake", "vaka"], ["through", "um"], ["dark", "dimmar"], ["nights", "nætur"]] },
      ] },
    ],
    words: [
      { id: "song-sleep", en: "sleep! (to one person)", th: "Sofðu." },
      { id: "song-love", en: "my love", th: "Ástin mín." },
      { id: "song-rain", en: "the rain", th: "Regnið." },
      { id: "song-dark-nights", en: "dark nights", th: "Dimmar nætur." },
    ],
  },
  {
    id: "heims",
    title: "Heims um ból",
    titleEn: "Silent Night",
    artist: "Franz Gruber · words by Sveinbjörn Egilsson, 1800s",
    source: yt("Heims um ból"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Silent Night, sung in every Icelandic church on Christmas Eve. The words are new ones, not a translation: around the world, holy are the feasts of Christmas.",
    sections: [
      { name: "First lines", lines: [
        { th: "heims um ból, helg eru jól", en: "around the world, Christmas is holy", gloss: [["around", "um"], ["the world", "heims"], ["Christmas", "jól"], ["is", "eru"], ["holy", "helg"]] },
        { th: "signuð mær son Guðs ól", en: "a blessed maid bore the son of God", gloss: [["blessed", "signuð"], ["maid", "mær"], ["bore", "ól"], ["son", "son"], ["of God", "Guðs"]] },
      ] },
    ],
    words: [
      { id: "song-christmas", en: "Christmas", th: "Jól." },
      { id: "song-holy", en: "Christmas is holy", th: "Jólin eru heilög." },
      { id: "song-son", en: "the son of God", th: "Sonur Guðs." },
    ],
  },
  {
    id: "salmur",
    title: "Drottinn er minn hirðir",
    titleEn: "The Lord is my shepherd",
    artist: "Psalm 23 · from the old Icelandic Bible",
    source: yt("Drottinn er minn hirðir"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The first verses of Psalm 23, as generations of Icelanders have learned them.",
    sections: [
      { name: "Verses 1 and 2", lines: [
        { th: "Drottinn er minn hirðir", en: "the Lord is my shepherd", gloss: [["the Lord", "Drottinn"], ["is", "er"], ["my", "minn"], ["shepherd", "hirðir"]] },
        { th: "mig mun ekkert bresta", en: "I shall lack nothing", gloss: [["I", "mig"], ["shall", "mun"], ["lack", "bresta"], ["nothing", "ekkert"]] },
        { th: "á grænum grundum lætur hann mig hvílast", en: "he lets me rest in green meadows", gloss: [["he", "hann"], ["lets", "lætur"], ["me", "mig"], ["rest", "hvílast"], ["in", "á"], ["green", "grænum"], ["meadows", "grundum"]] },
        { th: "leiðir mig að vötnum", en: "he leads me to waters", gloss: [["leads", "leiðir"], ["me", "mig"], ["to", "að"], ["waters", "vötnum"]] },
      ] },
    ],
    words: [
      { id: "song-lord", en: "the Lord", th: "Drottinn." },
      { id: "song-shepherd", en: "a shepherd", th: "Hirðir." },
      { id: "song-nothing", en: "nothing", th: "Ekkert." },
      { id: "song-green-meadows", en: "green meadows", th: "Grænar grundir." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
