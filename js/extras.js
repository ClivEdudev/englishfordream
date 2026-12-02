/* Inkwell — Tense Atlas, public-domain lines, opening animations */

/* Timeline marks: x = single event, bar = ongoing, dots = repeated, ref = reference moment, arc = connection */
LIB.tenses = [
  { name: "Present Simple", group: "Present", form: "V / V+s", use: "Facts, habits, timetables", ex: "She reads every night.", ch: 1, marks: [{ t: "dots", from: -0.9, to: 0.9 }] },
  { name: "Present Continuous", group: "Present", form: "am/is/are + V-ing", use: "Now, temporary, changing", ex: "She is reading right now.", ch: 1, marks: [{ t: "bar", from: -0.2, to: 0.2 }] },
  { name: "Present Perfect", group: "Present", form: "have/has + V3", use: "Experience, result now, unfinished time", ex: "She has read every Brontë novel.", ch: 3, marks: [{ t: "x", at: -0.55 }, { t: "arc", from: -0.55, to: 0 }] },
  { name: "Present Perfect Continuous", group: "Present", form: "have/has been + V-ing", use: "Duration up to now", ex: "She has been reading for hours.", ch: 3, marks: [{ t: "bar", from: -0.7, to: 0 }] },
  { name: "Past Simple", group: "Past", form: "V2 / did + V", use: "Finished action, finished time", ex: "She read it last summer.", ch: 2, marks: [{ t: "x", at: -0.55 }] },
  { name: "Past Continuous", group: "Past", form: "was/were + V-ing", use: "In progress at a past moment; background", ex: "She was reading when I called.", ch: 2, marks: [{ t: "bar", from: -0.8, to: -0.3 }, { t: "x", at: -0.5 }] },
  { name: "Past Perfect", group: "Past", form: "had + V3", use: "Before another past action", ex: "She had read it before the film came out.", ch: 4, marks: [{ t: "x", at: -0.8 }, { t: "ref", at: -0.4 }] },
  { name: "Past Perfect Continuous", group: "Past", form: "had been + V-ing", use: "Duration up to a past moment", ex: "She had been reading for hours when I arrived.", ch: 4, marks: [{ t: "bar", from: -0.9, to: -0.4 }, { t: "ref", at: -0.4 }] },
  { name: "Future Simple", group: "Future", form: "will + V", use: "Decisions, promises, predictions", ex: "She will love this book.", ch: 5, marks: [{ t: "x", at: 0.55 }] },
  { name: "Future Continuous", group: "Future", form: "will be + V-ing", use: "In progress at a future time", ex: "This time tomorrow, she'll be reading.", ch: 5, marks: [{ t: "bar", from: 0.3, to: 0.8 }, { t: "ref", at: 0.55 }] },
  { name: "Future Perfect", group: "Future", form: "will have + V3", use: "Completed before a future time", ex: "By June, she will have read 30 books.", ch: 5, marks: [{ t: "x", at: 0.4 }, { t: "ref", at: 0.75 }] },
  { name: "Future Perfect Continuous", group: "Future", form: "will have been + V-ing", use: "Duration up to a future time", ex: "By May, she'll have been studying for a year.", ch: 5, marks: [{ t: "bar", from: -0.5, to: 0.75 }, { t: "ref", at: 0.75 }] }
];

/* Public-domain lines (all published before 1929), each with a grammar note */
LIB.lines = [
  { q: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.", a: "Jane Austen, Pride and Prejudice (1813)", g: "<b>It is + adjective/noun + that</b> puts the big idea at the end. And <b>must be</b> here is a modal of <i>deduction</i> (Chapter 9) — used ironically!" },
  { q: "It was the best of times, it was the worst of times.", a: "Charles Dickens, A Tale of Two Cities (1859)", g: "Two <b>superlatives</b> (best / worst — irregular forms of good / bad) in perfect parallel. Chapter 15." },
  { q: "I declare after all there is no enjoyment like reading!", a: "Jane Austen, Pride and Prejudice (1813)", g: "<b>There is no + noun + like + -ing</b> — the gerund <i>reading</i> acts as a noun. Chapter 13." },
  { q: "Happy families are all alike; every unhappy family is unhappy in its own way.", a: "Leo Tolstoy, Anna Karenina (tr. Constance Garnett, 1901)", g: "<b>all</b> + plural verb vs <b>every</b> + singular noun and verb. Chapter 14." },
  { q: "Why, sometimes I've believed as many as six impossible things before breakfast.", a: "Lewis Carroll, Through the Looking-Glass (1871)", g: "<b>Present perfect</b> (I've believed) for repeated life experience, plus <b>as many as</b> for emphasis on a number." },
  { q: "Reader, I married him.", a: "Charlotte Brontë, Jane Eyre (1847)", g: "<b>Past simple</b> at its most powerful: one finished, life-changing event. Chapter 2." },
  { q: "If music be the food of love, play on.", a: "William Shakespeare, Twelfth Night (c. 1601)", g: "An old <b>subjunctive</b> (<i>be</i> instead of <i>is</i>) in a conditional, then an <b>imperative</b>. Modern: <i>If music is…</i> Chapter 18." },
  { q: "So we beat on, boats against the current, borne back ceaselessly into the past.", a: "F. Scott Fitzgerald, The Great Gatsby (1925)", g: "<b>borne</b> is a past participle used in a <b>participle clause</b> (passive meaning: we are carried back). Chapter 18." },
  { q: "There is no such thing as a moral or an immoral book. Books are well written, or badly written.", a: "Oscar Wilde, The Picture of Dorian Gray (1891)", g: "<b>Passive-style</b> adjectives (<i>well written</i>) and the article <b>an</b> before a vowel sound. Chapters 10 & 14." },
  { q: "The truth is rarely pure and never simple.", a: "Oscar Wilde, The Importance of Being Earnest (1895)", g: "<b>Adverbs of frequency</b> (rarely, never) go <i>after</i> the verb <i>be</i>. Try inverting it: <i>Rarely is the truth pure.</i> Chapter 18." },
  { q: "It's no use going back to yesterday, because I was a different person then.", a: "Lewis Carroll, Alice's Adventures in Wonderland (1865)", g: "<b>It's no use + -ing</b> is a fixed gerund pattern. Chapter 13." },
  { q: "Call me Ishmael.", a: "Herman Melville, Moby-Dick (1851)", g: "An <b>imperative</b> + object + noun: the shortest, most famous opening line in English." }
];

/* Opening animation: a sentence with a mistake that corrects itself */
LIB.fixes = [
  ["She", "have", "has", "read three hundred books."],
  ["I", "am knowing", "know", "every word of this poem."],
  ["If I", "will finish", "finish", "early, I'll start the sequel."],
  ["She", "enjoys to read", "enjoys reading", "by candlelight."],
  ["I've", "read", "been reading", "since breakfast."],
  ["It was", "so a", "such a", "beautiful ending."],
  ["Never", "I have seen", "have I seen", "so many books."],
  ["Could you tell me where", "is the library", "the library is", "?"]
];
