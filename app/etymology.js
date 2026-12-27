// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Icelandic, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "sími": { en: "a phone", parts: [["sími", null, "a thread (an old word)"]], note: "When the telephone came, a forgotten word for a thread was woken up." },
  "símanúmerið": { en: "the phone number", parts: [["síma", null, "of the phone"], ["númer", null, "a number"], ["ið", null, "the"]] },
  "tölvan": { en: "the computer", parts: [["tala", null, "a number"], ["völva", null, "a prophetess"], ["n", null, "the"]], note: "A number-prophetess." },
  "bíll": { en: "a car", parts: [["bíl", null, "the end of automobile"], ["l", null, "(a man-word ending)"]] },
  "hraðbanki": { en: "a cash machine", parts: [["hraður", null, "fast"], ["banki", null, "a bank"]] },
  "reiðufé": { en: "cash", parts: [["reiðu", null, "ready"], ["fé", null, "money, sheep"]], note: "Sheep were money once. English fee is the same word." },
  "matseðilinn": { en: "the menu", parts: [["matur", null, "food"], ["seðill", null, "a slip of paper"], ["inn", null, "the"]] },
  "grænmeti": { en: "vegetables", parts: [["grænn", null, "green"], ["meti", null, "food (as in English meat)"]] },
  "grænmetisæta": { en: "a vegetarian", parts: [["grænmeti", null, "vegetables"], ["æta", null, "an eater"]] },
  "kjötsúpa": { en: "lamb soup", parts: [["kjöt", null, "meat"], ["súpa", null, "soup"]] },
  "harðfiskur": { en: "dried fish", parts: [["harður", null, "hard"], ["fiskur", null, "fish"]] },
  "lopapeysu": { en: "an Icelandic wool sweater", parts: [["lopi", null, "unspun wool"], ["peysa", null, "a sweater"]] },
  "útsala": { en: "a sale", parts: [["út", null, "out"], ["sala", null, "a sale"]] },
  "umferðarmiðstöðin": { en: "the bus terminal", parts: [["umferð", null, "traffic"], ["miðja", null, "the middle"], ["stöð", null, "a station"], ["in", null, "the"]] },
  "strætóstoppistöðin": { en: "the bus stop", parts: [["strætó", null, "a bus"], ["stoppa", null, "to stop"], ["stöð", null, "a station"], ["in", null, "the"]] },
  "leigubíl": { en: "a taxi", parts: [["leiga", null, "hire"], ["bíll", null, "a car"]] },
  "heimilisfang": { en: "an address", parts: [["heimili", null, "a home"], ["fang", null, "a grasp, a hold"]], note: "Where your home can be got hold of." },
  "vegabréfið": { en: "the passport", parts: [["vegur", null, "a road"], ["bréf", null, "a letter"], ["ið", null, "the"]] },
  "ferðamaður": { en: "a tourist", parts: [["ferð", null, "a journey"], ["maður", null, "a man, a person"]] },
  "útgangurinn": { en: "the exit", parts: [["út", null, "out"], ["gangur", null, "a going"], ["inn", null, "the"]] },
  "inngangurinn": { en: "the entrance", parts: [["inn", null, "in"], ["gangur", null, "a going"], ["inn", null, "the"]] },
  "Ísland": { en: "Iceland", parts: [["ís", null, "ice"], ["land", null, "land"]] },
  "Bandaríkjunum": { en: "the United States", parts: [["band", null, "a bond"], ["ríki", null, "a kingdom, a state"]] },
  "Reykjavík": { en: "Reykjavík", parts: [["reykur", null, "smoke, steam"], ["vík", null, "a bay"]], note: "Smoky bay, from the steam of the hot springs." },
  "Akureyri": { en: "Akureyri", parts: [["akur", null, "a field"], ["eyri", null, "a gravel spit"]] },
  "Vestmannaeyja": { en: "the Westman Islands", parts: [["vestur", null, "west"], ["menn", null, "men"], ["eyja", null, "an island"]], note: "The west men were Irish." },
  "lykilorðið": { en: "the password", parts: [["lykill", null, "a key"], ["orð", null, "a word"], ["ið", null, "the"]] },
  "morgunmatur": { en: "breakfast", parts: [["morgunn", null, "morning"], ["matur", null, "food"]] },
  "handklæði": { en: "a towel", parts: [["hönd", null, "a hand"], ["klæði", null, "a cloth"]] },
  "fjölskyldan": { en: "the family", parts: [["fjöl", null, "many"], ["skyldur", null, "related"], ["n", null, "the"]] },
  "systkini": { en: "brothers and sisters", parts: [["systir", null, "a sister"], ["kini", null, "kin"]], note: "One word for them all." },
  "mánudagur": { en: "Monday", parts: [["máni", null, "the moon"], ["dagur", null, "a day"]] },
  "þriðjudagur": { en: "Tuesday", parts: [["þriðji", null, "third"], ["dagur", null, "a day"]] },
  "miðvikudagur": { en: "Wednesday", parts: [["mið", null, "mid"], ["vika", null, "a week"], ["dagur", null, "a day"]] },
  "fimmtudagur": { en: "Thursday", parts: [["fimmti", null, "fifth"], ["dagur", null, "a day"]] },
  "föstudagur": { en: "Friday", parts: [["fasta", null, "a fast"], ["dagur", null, "a day"]] },
  "laugardagur": { en: "Saturday", parts: [["laug", null, "a warm pool, a bath"], ["dagur", null, "a day"]] },
  "augnablik": { en: "a moment", parts: [["auga", null, "an eye"], ["blik", null, "a blink"]], note: "The blink of an eye, as in English." },
  "norðurljósin": { en: "the northern lights", parts: [["norður", null, "north"], ["ljós", null, "a light"], ["in", null, "the"]] },
  "sjúkrabíl": { en: "an ambulance", parts: [["sjúkur", null, "sick"], ["bíll", null, "a car"]] },
  "skilaboð": { en: "a message", parts: [["skil", null, "delivery"], ["boð", null, "a word sent"]] },
  "bókabúð": { en: "a bookshop", parts: [["bók", null, "a book"], ["búð", null, "a shop"]] },
  "Laugavegi": { en: "Laugavegur, the main street", parts: [["laug", null, "a hot spring"], ["vegur", null, "a road"]] },
  "velkominn": { en: "welcome", parts: [["vel", null, "well"], ["kominn", null, "come"]] },
  "eldhúsinu": { en: "the kitchen", parts: [["eldur", null, "fire"], ["hús", null, "a house"], ["inu", null, "the"]] },
  "lögreglustöðin": { en: "the police station", parts: [["lög", null, "law"], ["regla", null, "a rule"], ["stöð", null, "a station"], ["in", null, "the"]] },
  "samband": { en: "a connection", parts: [["saman", null, "together"], ["band", null, "a bond"]] },
  "vandamál": { en: "a problem", parts: [["vandi", null, "difficulty"], ["mál", null, "a matter"]] },
  "skrifstofu": { en: "an office", parts: [["skrifa", null, "to write"], ["stofa", null, "a room"]] },
  "yfirmaður": { en: "a boss", parts: [["yfir", null, "over"], ["maður", null, "a man, a person"]] },
  "uppáhaldsbærinn": { en: "my favourite town", parts: [["uppáhald", null, "a favourite"], ["bær", null, "a town"], ["inn", null, "the"]] },
  "huldufólk": { en: "the hidden people", parts: [["hulinn", null, "hidden"], ["fólk", null, "people"]] },
  "ævintýri": { en: "a fairy tale, an adventure", parts: [["ævintýri", null, "from Latin adventura"]] },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "hv = wh", en: "English wh", words: [["hvað", null, "what"], ["hver", null, "who"], ["hvar", null, "where"], ["hvenær", null, "when"], ["hvítur", null, "white"], ["hvalur", null, "a whale"]] },
  { root: "þ = th", en: "English th", words: [["þrír", null, "three"], ["þú", null, "you (thou)"], ["þetta", null, "this"], ["þykkur", null, "thick"], ["þruma", null, "thunder"], ["þing", null, "a thing; a parliament"]] },
  { root: "k = ch", en: "English ch", words: [["kirkja", null, "a church"], ["kista", null, "a chest"], ["kjúklingur", null, "a chicken"]] },
  { root: "sk = sh", en: "English sh", words: [["skip", null, "a ship"], ["skór", null, "shoes"], ["skyrta", null, "a shirt"], ["fiskur", null, "a fish"], ["skína", null, "to shine"]] },
  { root: "bók", en: "a book", words: [["bók", null, "a book"], ["bókabúð", null, "a bookshop"], ["bókasafn", null, "a library: a book collection"], ["orðabók", null, "a dictionary: a word book"]] },
  { root: "hús", en: "a house", words: [["hús", null, "a house"], ["eldhús", null, "a kitchen: a fire house"], ["kaffihús", null, "a café"], ["sjúkrahús", null, "a hospital: a sick house"], ["bíóhús", null, "a cinema"]] },
  { root: "foss", en: "a waterfall", words: [["foss", null, "a waterfall"], ["Gullfoss", null, "the golden waterfall"], ["Skógafoss", null, "the waterfall of the woods"], ["Goðafoss", null, "the waterfall of the gods"]] },
  { root: "jökull", en: "a glacier", words: [["jökull", null, "a glacier"], ["Vatnajökull", null, "the water glacier, the biggest in Europe"], ["jökulsá", null, "a glacier river"], ["jökulhlaup", null, "a flood from under a glacier (geologists everywhere use the word)"]] },
  { root: "heim", en: "home", words: [["heim", null, "home, to home"], ["heima", null, "at home"], ["heimili", null, "a home"], ["heimur", null, "the world"], ["heimilisfang", null, "an address"]] },
  { root: "-lega", en: "English -ly", words: [["örugglega", null, "definitely"], ["venjulega", null, "usually"], ["líklega", null, "probably, likely"], ["nýlega", null, "recently, newly"]] },
  { root: "ó-", en: "English un-", words: [["ódýrt", null, "cheap: un-dear"], ["óvænt", null, "unexpected"], ["óhreint", null, "dirty: unclean"], ["ómögulegt", null, "impossible"]] },
  { root: "-son, -dóttir", en: "whose child", words: [["Jónsson", null, "Jón’s son"], ["Jónsdóttir", null, "Jón’s daughter"], ["Gunnarsson", null, "Gunnar’s son"], ["Helgudóttir", null, "Helga’s daughter"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
