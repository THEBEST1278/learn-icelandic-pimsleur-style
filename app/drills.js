// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Icelandic, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["Góðan daginn! Hvað heitir þú?", "Good morning! What's your name?"], ["Ég heiti Gunnar.", "My name is Gunnar."], ["Ég hef það fínt, takk.", "I'm fine, thank you."], ["Góða nótt, mamma!", "Good night, mum!"]),
  S("getting-by", ["Ég tala ensku.", "I speak English."], ["Ég tala ekki íslensku.", "I don't speak Icelandic."], ["Einu sinni enn, hægar, takk.", "Once more, slower, please."], ["Skilurðu þetta?", "Do you understand this?"]),
  S("numbers", ["Ég er tuttugu ára.", "I'm twenty."], ["Hvað margir? Fimm?", "How many? Five?"], ["Þrír og fjórir eru sjö.", "Three and four are seven."], ["Hundrað og einn.", "A hundred and one."]),
  S("money", ["Þetta er mjög ódýrt.", "This is very cheap."], ["Ég er ekki með kort.", "I don't have a card."], ["Fimmtíu krónur.", "Fifty kronur."], ["Hvað kostar þessi?", "How much is this one?"]),
  S("want-have-can", ["Ég vil ekki kaffi.", "I don't want coffee."], ["Hefurðu tíma?", "Do you have time?"], ["Ég þarf að fara heim núna.", "I have to go home now."], ["Mér finnst te gott.", "I like tea."]),
  S("question-words", ["Hvar er hann?", "Where is he?"], ["Hvað er þetta þarna?", "What is that there?"], ["Af hverju ertu að fara?", "Why are you leaving?"], ["Hvenær ertu að fara?", "When are you leaving?"]),
  S("cafe", ["Tvo kaffi, takk.", "Two coffees, please."], ["Kaffið er kalt.", "The coffee is cold."], ["Engan sykur, takk.", "No sugar, please."], ["Teið er gott.", "The tea is good."]),
  S("food", ["Ég borða ekki fisk.", "I don't eat fish."], ["Fiskurinn er mjög góður.", "The fish is very good."], ["Aðeins meira brauð, takk.", "A little more bread, please."], ["Mér finnst nammi gott.", "I like sweets."]),
  S("market", ["Hvað kosta tómatarnir?", "How much are the tomatoes?"], ["Er þetta til í rauðu?", "Do you have this in red?"], ["Ég ætla að taka þessa.", "I'll take this one."], ["Er opið á morgun?", "Is it open tomorrow?"]),
  S("directions", ["Kirkjan er nálægt.", "The church is nearby."], ["Beygðu til hægri, og svo beint áfram.", "Turn right, and then straight ahead."], ["Bankinn er langt í burtu.", "The bank is far away."], ["Ekki þarna, hér.", "Not there, here."]),
  S("transport", ["Fer rútan til Akureyrar?", "Does the coach go to Akureyri?"], ["Hvenær kemur strætó?", "When does the bus come?"], ["Tíu mínútur með strætó.", "Ten minutes by bus."], ["Stoppaðu þarna, takk.", "Stop there, please."]),
  S("airport", ["Flugið mitt er á morgun.", "My flight is tomorrow."], ["Ég verð hér í viku.", "I'll be here a week."], ["Hvar er taskan mín?", "Where is my suitcase?"], ["Ég er ekki hér í vinnunni.", "I'm not here for work."]),
  S("hotel", ["Herbergið er mjög lítið.", "The room is very small."], ["Hvar er lykillinn?", "Where is the key?"], ["Er heitt vatn?", "Is there hot water?"], ["Herbergi í tvær nætur, takk.", "A room for two nights, please."]),
  S("about-you", ["Ég bý í Reykjavík.", "I live in Reykjavík."], ["Ertu í námi?", "Are you a student?"], ["Ég elska íslensku.", "I love Icelandic."], ["Ertu {>giftur|gift}?", "Are you married?"]),
  S("family", ["Pabbi minn er læknir.", "My dad is a doctor."], ["Ég á enga systur.", "I don't have a sister."], ["Þetta er bróðir minn.", "This is my brother."], ["Hvar er amma?", "Where is grandma?"]),
  S("free-time", ["Ég fer í sund á hverjum degi.", "I go to the pool every day."], ["Kanntu að synda?", "Do you know how to swim?"], ["Mér finnst fótbolti ekki skemmtilegur.", "I don't like football."], ["Eigum við að hlusta á tónlist?", "Shall we listen to music?"]),
  S("days", ["Það er föstudagur í dag.", "It's Friday today."], ["Ég er ekki í fríi á morgun.", "I'm not off tomorrow."], ["Ég vinn á morgnana.", "I work in the mornings."], ["Sjáumst á mánudaginn.", "See you on Monday."]),
  S("telling-time", ["Klukkan er tvö núna.", "It's two o'clock now."], ["Rútan fer hálf fimm.", "The coach leaves at half past four."], ["Ég kem eftir tíu mínútur.", "I'm coming in ten minutes."], ["Klukkan er margt. Förum!", "It's late. Let's go!"]),
  S("weather", ["Það var mjög kalt í gær.", "It was very cold yesterday."], ["Það verður rigning á morgun.", "It will rain tomorrow."], ["Sólin skín ekki núna.", "The sun isn't shining now."], ["Það snjóar mikið.", "It's snowing a lot."]),
  S("feelings", ["Ertu {>þreyttur|þreytt}?", "Are you tired?"], ["Ég er ekki {reiður|reið}.", "I'm not angry."], ["Ég er mjög {hræddur|hrædd}.", "I'm very scared."], ["Mamma er þreytt.", "Mum is tired."]),
  S("health", ["Mér er ekki illt í maganum.", "My stomach doesn't hurt."], ["Hvar er læknirinn?", "Where is the doctor?"], ["Ég þarf að fara á spítala.", "I have to go to the hospital."], ["Ertu með hita?", "Do you have a fever?"]),
  S("phone", ["Skrifaðu símanúmerið mitt.", "Write my phone number."], ["Ég sendi skilaboð seinna.", "I'll send a message later."], ["Ég heyri ekki hvað þú segir.", "I can't hear what you're saying."], ["Hver er þetta? Helga?", "Who is this? Helga?"]),
  S("city", ["Hvar er kirkjan?", "Where is the church?"], ["Reykjavík er falleg borg.", "Reykjavík is a beautiful city."], ["Höfnin er nálægt.", "The harbour is nearby."], ["Það má ekki taka myndir hér.", "You can't take photos here."]),
  S("faith", ["Mamma trúir á Guð.", "Mum believes in God."], ["Það eru jól á morgun.", "Tomorrow is Christmas."], ["Kirkjan er mjög falleg.", "The church is very beautiful."], ["Við förum í kirkju.", "We're going to church."]),
  S("reactions", ["Í alvöru? Frábært!", "Really? Great!"], ["Það er ekki þannig.", "It's not like that."], ["Æ, nei, hvað gerðist?", "Oh no, what happened?"], ["Kannski á morgun.", "Maybe tomorrow."]),
  S("home", ["Hvar er eldhúsið?", "Where is the kitchen?"], ["Maturinn er mjög góður.", "The food is very good."], ["Húsið mitt er lítið.", "My house is small."], ["Kaffið er tilbúið!", "The coffee is ready!"]),
  S("problems", ["Taskan mín er týnd.", "My bag is lost."], ["Hringdu á lögregluna!", "Call the police!"], ["Síminn virkar ekki.", "The phone isn't working."], ["Bíllinn minn er fastur í snjó.", "My car is stuck in snow."]),
  S("opinions", ["Mér fannst þetta ekki gott.", "I didn't like this."], ["Íslenska er ekki erfið.", "Icelandic isn't difficult."], ["Það er ekki rétt hjá þér.", "You're not right."], ["Þetta er mjög mikilvægt.", "This is very important."]),
  S("work", ["Vinnan byrjar klukkan átta.", "Work starts at eight."], ["Ég er ekki að vinna í dag.", "I'm not working today."], ["Það er fundur klukkan tvö.", "There's a meeting at two."], ["Yfirmaður minn er mjög góður.", "My boss is very nice."]),
  S("describing", ["Herbergið er mjög stórt.", "The room is very big."], ["Bíllinn minn er gamall.", "My car is old."], ["Vatnið er kalt.", "The water is cold."], ["Húsið er hreint.", "The house is clean."]),
  S("past", ["Í gær var ég í Reykjavík.", "Yesterday I was in Reykjavík."], ["Við borðuðum fisk.", "We ate fish."], ["Hvar varstu?", "Where were you?"], ["Ég las bók.", "I read a book."]),
  S("future", ["Ég hringi á morgun.", "I'll call tomorrow."], ["Við förum á laugardaginn.", "We're leaving on Saturday."], ["Ætlarðu ekki að koma?", "Won't you come?"], ["Á næsta ári bý ég í Reykjavík.", "Next year I'll be living in Reykjavík."]),
  S("doing-now", ["Hvað er mamma að gera?", "What is mum doing?"], ["Ég er að hlusta á tónlist.", "I'm listening to music."], ["Börnin eru að leika sér.", "The children are playing."], ["Hann sefur.", "He's sleeping."]),
  S("comparing", ["Þetta hér er ódýrara.", "This one here is cheaper."], ["Reykjavík er stærst.", "Reykjavík is the biggest."], ["Bróðir minn er hærri en ég.", "My brother is taller than me."], ["Þetta er alveg eins.", "This is exactly the same."]),
  S("connectors", ["Ég er {þreyttur|þreytt}, en {glaður|glöð}.", "I'm tired, but happy."], ["Það rignir, þess vegna er ég heima.", "It's raining, so I'm at home."], ["Ef við höfum tíma förum við í bíó.", "If we have time, we'll go to the cinema."], ["Þau koma líka.", "They're coming too."]),
  S("story", ["Einn daginn fór strákur í búð.", "One day a boy went to a shop."], ["Allt í einu kom stormur.", "Suddenly a storm came."], ["Að lokum var allt gott.", "In the end everything was good."], ["Svo kom hann heim.", "Then he came home."]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
