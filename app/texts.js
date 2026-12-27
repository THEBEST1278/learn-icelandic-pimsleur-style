// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Icelandic, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["opið", null, "Open"],
    ["lokað í dag", null, "Closed today"],
    ["útgangur", null, "Exit"],
    ["klósett", null, "Toilet"],
    ["apótek", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Katrín introduces herself", kind: "An introduction", lines: [
    ["halló! ég heiti Katrín.", null, "Hello! My name is Katrín."],
    ["ég bý í Reykjavík.", null, "I live in Reykjavik."],
    ["ég er þrjátíu ára og ég er kennari.", null, "I'm thirty, and I'm a teacher."],
    ["ég er gift og ég á tvö börn.", null, "I'm married and I have two children."],
    ["mér finnst tónlist skemmtileg.", null, "I like music."],
  ], questions: [
    ["How old is Katrín?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["hæ! fyrirgefðu, ég er seinn.", null, "Hi! Sorry, I'm late."],
    ["það er mikil rigning.", null, "It's raining a lot."],
    ["ég er í strætó.", null, "I'm on the bus."],
    ["ég kem á kaffihúsið eftir tíu mínútur.", null, "I'll be at the café in ten minutes."],
    ["ég er mjög svangur! sjáumst!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["farðu á markaðinn, takk.", null, "Please go to the market."],
    ["okkur vantar brauð, mjólk og egg.", null, "We need bread, milk and eggs."],
    ["og eitt kíló af tómötum.", null, "And a kilo of tomatoes."],
    ["ekki kaupa fisk: hann er of dýr.", null, "Don't buy fish: it's too expensive."],
    ["takk! sjáumst í kvöld.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Akureyri", kind: "A message", lines: [
    ["hæ! ég er á Akureyri núna.", null, "Hi! I'm in Akureyri now."],
    ["ég er hér í fyrsta sinn og það er mjög fallegt.", null, "This is my first time here, and it's very beautiful."],
    ["í gær fór ég á safn.", null, "Yesterday I went to the museum."],
    ["maturinn er mjög góður og hann er ódýr.", null, "The food is very good, and it's cheap."],
    ["það verður rigning á morgun, þess vegna verð ég á hótelinu.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["ég sakna þín!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["hæ, elskan! hvernig hefurðu það í dag?", null, "Hello, my dear! How are you today?"],
    ["mamma segir að þú sért með hita.", null, "Your mum says you have a fever."],
    ["drekktu te og sofðu mikið.", null, "Drink tea and sleep a lot."],
    ["ekki fara í vinnuna á morgun.", null, "Don't go to work tomorrow."],
    ["ég bið fyrir þér.", null, "I'm praying for you."],
    ["láttu þér batna! Guð blessi þig!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["einn daginn fór Anna á markaðinn.", null, "One day Anna went to the market."],
    ["allt í einu sagði hún: \"hvar er veskið mitt?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["hún hafði miklar áhyggjur.", null, "She was very worried."],
    ["maður sagði: \"er þetta veskið þitt?\"", null, "A man said: “Is this your wallet?”"],
    ["\"já! takk!\" sagði Anna.", null, "“Yes! Thank you!” said Anna."],
    ["að lokum var hún glöð. \"Guði sé lof!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Anna go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
