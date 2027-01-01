# Checking the Icelandic: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches everyday spoken Icelandic, *þú* to everyone. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*Góðan daginn* → *GOH-dhahn DIGH-yin*). It is made by the rules in [app/lang.js](../app/lang.js): a word that comes out wrong goes in the list `SAID` there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Sounds tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| *BSÍ* | The guide says byeh-ess-EE, letter by letter: is that how people say it? |
| the endings | Every case ending in the course. Which are wrong? |
| the guide | It is made by rule. Which words would a learner get wrong? |
| `how-are-you`, `all-good` | *Hvað segirðu gott?*, *Allt gott*: what you would really say and answer? |
| ordering | *Ég ætla að fá …* and *Get ég fengið …?*: the natural ways? |
| `card` | *Get ég borgað með korti?* |
| `it-will-work-out` | *Þetta reddast*: explained rightly? |
| `lost` | *Ég er {villtur|villt}* |
| feelings | *Mér leiðist*, *mér er kalt*, *mér líður …* |
| the faith unit | *Ef Guð lofar*, *Guð blessi þig*, *Guði sé lof*: what believers say today? |
| `story-over` | *Köttur úti í mýri, setti upp á sér stýri, úti er ævintýri* |
| Tricky sounds | Can you hear the difference in every pair in the two computer voices? |
| The songs | The words as they are usually sung? |
| Psalm 23 | It was written from memory: please check it against a printed Icelandic Bible. |
