# Learn Icelandic by Ear

*Lærðu íslensku með eyrunum*

A free, audio-first course in **spoken Icelandic**, learned **by listening and speaking, with no reading required
at the start**. **Every phrase comes with a pronunciation guide in English letters**, the strong syllable in capitals:
*Góðan daginn* is *GOH-dhahn DIGH-yin*.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw: the same method and
the same engine, made for Icelandic.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Sounds.** What the letters say, and how words change, a few minutes a day.
4. **A few minutes, when you can: Listen › Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is made from the spelling by the rules in `app/lang.js`: the first syllable is strong, *þ* is
  *th*, *ð* is *dh*, *hv* is *kv*, *ll* is *tl*, and a small *ʰ* is the puff of breath before *kk*, *pp* and *tt*. A list,
  `SAID`, has the words that do not follow the rules.
- **Sounds** ([app/letters.js](app/letters.js)): *þ ð æ ö*, the vowels with an accent, and the pairs that surprise.
  **Read** shows phrases you know by ear in Icelandic spelling.
- **Sounds › Word building** ([app/tones.js](app/tones.js)): 12 cards on how words change (*bíll*, *bíllinn*, *með bíl*).
- **Listen › Tricky sounds:** 17 pairs one sound apart: with an accent or without (*skal* / *skál*), *i* or *u* (*mynd* /
  *mund*), with the puff of breath or without (*taka* / *takka*), one *l* or two (*sæl* / *sæll*).

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Icelandic → English) and *How do you say…?* (English → Icelandic).
- **He or she.** A man says *ég er svangur* and a woman *ég er svöng*: you hear both, and learn the one for you.
- **One you, and first names.** Icelanders say *þú* to everyone, the president too.
- **No please.** Icelandic has no everyday word for it. *Takk* and *Get ég fengið …?* do the work.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word stories and families** (Words › Families): words that Icelandic and English share (*hús*, *skip*, *þú*), and
  words built from words, such as *hús*, a house, in *eldhús*, a kitchen.
- **Songs:** *Meistari Jakob* (Frère Jacques), *Krummi svaf í klettagjá*, the lullaby *Sofðu unga ástin mín*, *Heims um
  ból* (Silent Night), and Psalm 23.

### The voices

Microsoft's Icelandic neural voices, Gunnar (called Jón here) and Guðrún (Katrín), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 30** and **A2, Units 31 to 36**: 547 phrases, 36 conversations, 144 new sentences for
  listening, 5 songs, 24 sound cards, 12 word-building cards, 17 sound pairs, and word stories and families.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Icelandic the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the Sounds tab
app/tones.js            word building, and the pairs for Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/is.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('i-want-coffee', "I'd like a coffee", 'Ég ætla að fá kaffi.', 'Literally: I intend to get coffee.'),
I('hungry', "I'm hungry", 'Ég er {svangur|svöng}.'),   // a man says | a woman says
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
