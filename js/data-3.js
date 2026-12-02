/* Inkwell — Chapters 13–18 */
LIB.chapters.push(
{
  n: 13, title: "Verb Patterns", sub: "-ing or to? The eternal question", lv: "B1–B2", color: "#5a2e2e",
  lessons: [
  {
    id: "gerund-infinitive", t: "Gerunds vs Infinitives", lv: "B1",
    sum: "Which verbs take -ing and which take to + verb.",
    body: `<p><b>Verb + -ing:</b> enjoy, avoid, mind, finish, suggest, consider, can't stand, keep, miss, practise, imagine, deny, give up, look forward to.</p>
    <p><b>Verb + to + verb:</b> want, decide, hope, plan, agree, refuse, learn, manage, afford, seem, promise, expect, would like.</p>
    <p><b>-ing</b> is also used after <b>prepositions</b> (<i>interested in reading, good at writing, before leaving</i>) and as a <b>subject</b> (<i><u>Reading</u> is my escape.</i>).</p>
    <p><b>to + verb</b> is used for <b>purpose</b> (<i>I came <u>to borrow</u> a book</i>) and after adjectives (<i>easy <u>to read</u></i>).</p>`,
    form: [["-ing","enjoy, avoid, finish, mind, keep, can't stand"],["to","want, decide, hope, refuse, manage, afford"]],
    ex: ["She <u>enjoys reading</u> in cafés.","I've <u>decided to read</u> one classic a month.","I'm really <u>looking forward to meeting</u> the author.","<u>Reading</u> before bed helps me relax."],
    slip: [["I enjoy to read.","I enjoy <b>reading</b>."],["I look forward to see you.","I look forward to <b>seeing</b> you."]],
    uz: "enjoy, avoid, finish, mind + -ing; want, decide, hope, refuse + to. Predlogdan keyin har doim -ing!",
    q: [
      ["Would you mind ___ the window?",["to open","opening","open","opened"],1,"mind + -ing."],
      ["She can't afford ___ all the books she wants.",["buying","to buy","buy","bought"],1,"afford + to."],
      ["I'm interested in ___ a book club.",["start","to start","starting","started"],2,"After a preposition → -ing."],
      ["We're looking forward to ___ from you.",["hear","hearing","heard","be heard"],1,"look forward to + -ing ('to' is a preposition)."]
    ]
  },
  {
    id: "change-meaning", t: "Verbs That Change Meaning", lv: "B2",
    sum: "remember, forget, stop, try, regret, go on.",
    body: `<table class="mini">
    <tr><td><b>remember / forget + -ing</b></td><td>memory of the past: <i>I remember <u>reading</u> it as a child.</i></td></tr>
    <tr><td><b>remember / forget + to</b></td><td>a duty: <i>Remember <u>to return</u> the book!</i></td></tr>
    <tr><td><b>stop + -ing</b></td><td>quit an activity: <i>I stopped <u>reading</u> comics.</i></td></tr>
    <tr><td><b>stop + to</b></td><td>stop in order to do: <i>I stopped <u>to read</u> the sign.</i></td></tr>
    <tr><td><b>try + -ing</b></td><td>experiment: <i>Try <u>reading</u> aloud — it might help.</i></td></tr>
    <tr><td><b>try + to</b></td><td>make an effort: <i>I tried <u>to read</u> it, but it was too hard.</i></td></tr>
    <tr><td><b>regret + -ing</b></td><td>sorry about the past: <i>I regret <u>lending</u> him my book.</i></td></tr>
    <tr><td><b>regret + to</b></td><td>formal bad news: <i>We regret <u>to inform</u> you…</i></td></tr>
    <tr><td><b>go on + -ing / to</b></td><td>continue the same / move to something new</td></tr></table>`,
    form: [["Tip","-ing ≈ looking back; to ≈ looking forward"]],
    ex: ["I'll never forget <u>meeting</u> my favourite poet.","Don't forget <u>to bring</u> your passport to the exam!","She stopped <u>to buy</u> a coffee on her way to the library.","After the introduction, he went on <u>to explain</u> the plot."],
    slip: [["I stopped to smoke. (meaning: I quit)","I stopped <b>smoking</b>."]],
    uz: "-ing — o'tmishga qarash; to — kelajakka qarash. remember doing (eslayman) / remember to do (unutmay qilish).",
    q: [
      ["Did you remember ___ the library books? They're due today!",["returning","to return","return","returned"],1,"A duty → remember to."],
      ["I'll never forget ___ the sea for the first time.",["to see","seeing","see","saw"],1,"Memory → forget + -ing."],
      ["If you can't sleep, try ___ a boring book.",["to read","reading","read","reads"],1,"Experiment → try + -ing."],
      ["We regret ___ you that the event is cancelled.",["informing","to inform","inform","informed"],1,"Formal bad news → regret to."]
    ]
  },
  {
    id: "used-to-be-used-to", t: "Be / Get Used To", lv: "B2",
    sum: "Being accustomed vs past habit.",
    body: `<p><b>used to + verb</b> = past habit (Chapter 2). <br><b>be used to + noun / -ing</b> = be accustomed to something, it's normal for you. <br><b>get used to + noun / -ing</b> = become accustomed (a process).</p>
    <p><i>I <u>used to read</u> on paper. Now I'<u>m used to reading</u> on a tablet. At first it was hard, but I <u>got used to</u> it.</i></p>
    <p>⚠ In <i>be/get used to</i>, <b>to</b> is a preposition → <b>-ing</b>.</p>`,
    form: [["Past habit","used to + verb"],["Accustomed","be used to + -ing / noun"],["Becoming","get used to + -ing / noun"]],
    ex: ["She's <u>used to studying</u> late at night.","It took me months to <u>get used to</u> British humour.","I'm not <u>used to reading</u> such long sentences.","You'll soon <u>get used to</u> the exam format."],
    slip: [["I'm used to read a lot.","I'm used to <b>reading</b> a lot."]],
    uz: "used to do — o'tmishdagi odat; be used to doing — ko'nikkan bo'lmoq; get used to doing — ko'nikmoq (jarayon).",
    q: [
      ["I'm not used to ___ up so early.",["get","getting","got","be getting"],1,"be used to + -ing."],
      ["When I was a child, I ___ read under the blanket.",["was used to","used to","got used to","am used to"],1,"Past habit → used to + verb."],
      ["Don't worry, you'll soon ___ to the new teacher.",["use","get used","be use","used"],1,"Process → get used to."],
      ["She ___ working with deadlines; she's done it for years.",["used to","is used to","use to","gets use to"],1,"Accustomed → is used to + -ing."]
    ]
  }]
},
{
  n: 14, title: "Nouns & Articles", sub: "a, an, the — and the art of 'nothing'", lv: "B1", color: "#2e5a3d",
  lessons: [
  {
    id: "articles", t: "Articles: a / an / the / zero", lv: "B1–B2",
    sum: "The hardest small words for Uzbek speakers.",
    body: `<p>Uzbek has no articles, so this needs special attention!</p>
    <ul><li><b>a / an</b> — one of many, first mention, jobs: <i>I bought <u>a</u> book. She's <u>an</u> editor.</i></li>
    <li><b>the</b> — both people know which one; second mention; unique things; superlatives: <i>I bought a book. <u>The</u> book is about Samarkand. <u>The</u> moon. <u>The</u> best novel.</i></li>
    <li><b>zero (no article)</b> — general plural & uncountable nouns: <i><u>Books</u> are expensive. I love <u>poetry</u>.</i></li></ul>
    <p>Fixed: <i>go to <u>school</u> / <u>bed</u> / <u>work</u></i> (purpose), <i>play <u>the</u> piano</i>, <i><u>the</u> UK</i>, but <i>Uzbekistan</i>.</p>`,
    form: [["a/an","non-specific, first mention, jobs"],["the","specific, known, unique"],["zero","general plurals & uncountables"]],
    ex: ["I'm reading <u>a</u> novel about <u>a</u> girl who lives in <u>a</u> lighthouse.","<u>The</u> girl in <u>the</u> novel loves maps.","<u>Literature</u> can change <u>people's</u> lives.","It's <u>the</u> most beautiful library in <u>the</u> world."],
    slip: [["I love the books. (in general)","I love <b>books</b>."],["She is teacher.","She is <b>a</b> teacher."]],
    uz: "O'zbek tilida artikl yo'q — shuning uchun diqqat! a/an — birinchi marta, noaniq; the — aniq, ma'lum; umumiy ma'noda artiklsiz.",
    q: [
      ["___ reading is good for your brain. (in general)",["The","A","—","An"],2,"General uncountable → zero article."],
      ["I saw a film yesterday. ___ film was about a poet.",["A","The","—","An"],1,"Second mention → the."],
      ["She wants to be ___ engineer.",["a","an","the","—"],1,"Job, vowel sound → an."],
      ["It's ___ longest book I've ever read.",["a","the","—","an"],1,"Superlative → the."]
    ]
  },
  {
    id: "countable-quantifiers", t: "Countable, Uncountable & Quantifiers", lv: "B1",
    sum: "much/many, few/little, a few/a little, some/any, plenty of.",
    body: `<p><b>Countable</b> (book, idea, page) vs <b>uncountable</b> (information, advice, news, knowledge, homework, furniture, luggage, research).</p>
    <table class="mini"><tr><td>many / (a) few / fewer</td><td>countable</td></tr>
    <tr><td>much / (a) little / less</td><td>uncountable</td></tr>
    <tr><td>a lot of / lots of / plenty of / some / any</td><td>both</td></tr></table>
    <p><b>a few / a little</b> = some (positive). <b>few / little</b> = not enough (negative): <i>She has <u>a few</u> friends</i> (good) vs <i>She has <u>few</u> friends</i> (sad).</p>`,
    form: [["Count.","How many books? / a few pages"],["Uncount.","How much advice? / a little time"]],
    ex: ["Can you give me some <u>advice</u> about the exam? (✘ advices)","I have <u>a few</u> questions about chapter 3.","There's <u>little</u> hope of finding that edition now.","We've got <u>plenty of</u> time — the exam is in spring."],
    slip: [["I need some informations.","I need some <b>information</b>."],["How much books do you have?","How <b>many</b> books do you have?"]],
    uz: "information, advice, news, homework — sanalmaydi (ko'plik -s qo'shilmaydi). a few/a little — ozgina (ijobiy); few/little — juda kam (salbiy).",
    q: [
      ["How ___ homework do you have?",["many","much","few","lot"],1,"homework is uncountable."],
      ["Which is correct?",["She gave me a good advice.","She gave me some good advice.","She gave me good advices.","She gave me an advice."],1,"advice is uncountable."],
      ["I have ___ money left, so I can buy one more book.",["little","a little","few","a few"],1,"Positive amount of uncountable → a little."],
      ["Very ___ people have read all of Proust.",["little","few","much","less"],1,"Countable, negative meaning → few."]
    ]
  },
  {
    id: "determiners", t: "All, Both, Either, Neither, Each, Every", lv: "B2",
    sum: "Talking about groups precisely.",
    body: `<ul><li><b>both</b> — two things together: <i><u>Both</u> books are great.</i></li>
    <li><b>either</b> — one or the other of two: <i>You can take <u>either</u> book.</i></li>
    <li><b>neither</b> — not one and not the other: <i><u>Neither</u> book is cheap.</i> (+ singular verb)</li>
    <li><b>each</b> — individually (2+); <b>every</b> — all of a group (3+): <i><u>Every</u> student has a copy. <u>Each</u> chapter ends with a test.</i></li>
    <li><b>all / none</b> — 3+: <i><u>None of</u> my friends has read it.</i></li></ul>
    <p>Also: <i>both … and, either … or, neither … nor</i>: <i>She reads <u>both</u> fiction <u>and</u> poetry.</i></p>`,
    form: [["Two","both / either / neither"],["Group","all / every / each / none"]],
    ex: ["<u>Neither</u> of my parents likes science fiction.","You can borrow <u>either</u> the novel <u>or</u> the poems.","<u>Every</u> book on that shelf is signed.","<u>Each</u> of the candidates gets a different topic."],
    slip: [["Every students has a book.","Every <b>student</b> has a book."],["Neither of them don't like it.","Neither of them <b>likes</b> it."]],
    uz: "both — ikkalasi ham; either — biri yoki boshqasi; neither — hech biri (ikkitadan). every + birlik ot.",
    q: [
      ["___ of my sisters are students. (2 sisters)",["Both","Either","Neither","Every"],0,"Two, positive, plural verb → both."],
      ["I don't mind — ___ day is fine for me. (2 options)",["both","either","neither","all"],1,"One of two, any → either."],
      ["___ answer was correct. (0 of 2)",["Either","Neither","Both","None"],1,"Not one of two → neither + singular."],
      ["___ student must bring a pen.",["All","Every","Both","Few"],1,"every + singular noun."]
    ]
  }]
},
{
  n: 15, title: "Describing", sub: "Adjectives, comparison, degree", lv: "B1–B2", color: "#6b5a1e",
  lessons: [
  {
    id: "comparatives", t: "Comparatives & Superlatives", lv: "B1",
    sum: "-er / more, -est / most — and advanced patterns.",
    body: `<p><b>Short adjectives:</b> long → long<b>er</b> → the long<b>est</b>. <b>Long adjectives:</b> interesting → <b>more</b> interesting → <b>the most</b> interesting. Irregular: good → better → best; bad → worse → worst; far → further → furthest.</p>
    <p><b>Advanced patterns (B2):</b></p>
    <ul><li><b>The more…, the more…:</b> <i><u>The more</u> you read, <u>the better</u> your English gets.</i></li>
    <li><b>Comparative + and + comparative:</b> <i>It's getting <u>harder and harder</u>.</i></li>
    <li><b>Modifiers:</b> <i>much / far / a bit / slightly / a lot</i> + comparative. <i>This book is <u>far better</u> than the film.</i></li>
    <li><b>as … as / not as … as:</b> <i>The sequel isn't <u>as good as</u> the first book.</i></li></ul>`,
    form: [["Short","-er than / the -est"],["Long","more ... than / the most"],["Double","The + comparative..., the + comparative..."]],
    ex: ["<i>War and Peace</i> is much <u>longer than</u> <i>The Little Prince</i>.","This is <u>the most beautiful</u> poem I've ever read.","<u>The earlier</u> you start revising, <u>the less</u> stressed you'll be.","The book was <u>nowhere near as</u> scary as I expected."],
    slip: [["more better","<b>better</b> / much better"],["She is more tall than me.","She is <b>taller</b> than me."]],
    uz: "Qisqa sifatlar -er/-est, uzun sifatlar more/most. 'The more you read, the better you write' — qancha ko'p o'qisang, shuncha yaxshi yozasan.",
    q: [
      ["This is the ___ book I've ever read.",["more exciting","most exciting","excitinger","exciting"],1,"Long adjective superlative → the most."],
      ["The more you practise, ___ you get.",["better","the better","the best","more better"],1,"The + comparative, the + comparative."],
      ["The film wasn't ___ the book.",["as good as","as better as","so good than","good as"],0,"not as + adjective + as."],
      ["My essay is ___ better than last time.",["very","much","most","more"],1,"much + comparative (not very)."]
    ]
  },
  {
    id: "so-such-too-enough", t: "So, Such, Too, Enough", lv: "B1–B2",
    sum: "Expressing degree and result.",
    body: `<ul><li><b>so + adjective / adverb</b>: <i>The book was <u>so</u> good (that) I read it twice.</i></li>
    <li><b>such (a/an) + (adjective) + noun</b>: <i>It was <u>such a</u> good book (that)…</i> / <i><u>such</u> lovely people</i></li>
    <li><b>too + adjective</b> (+ for sb) + to + verb — more than enough, negative: <i>This book is <u>too</u> difficult <u>for me to</u> understand.</i></li>
    <li><b>adjective + enough</b> / <b>enough + noun</b>: <i>She's old <u>enough</u> to vote. I don't have <u>enough</u> time.</i></li></ul>`,
    form: [["so","so + adj"],["such","such + a + adj + noun"],["too","too + adj + to"],["enough","adj + enough / enough + noun"]],
    ex: ["She's <u>such a</u> fast reader that she finished it in a day.","The story was <u>so</u> moving that I cried.","The print is <u>too</u> small <u>to</u> read without glasses.","Are you confident <u>enough</u> to speak in front of the class?"],
    slip: [["It was so a good book.","It was <b>such a</b> good book."],["She's enough old.","She's <b>old enough</b>."]],
    uz: "so + sifat; such + (a) + sifat + ot; too — haddan tashqari (salbiy); enough — yetarli (sifatdan keyin, otdan oldin).",
    q: [
      ["It was ___ interesting lecture that nobody left.",["so","such an","such","so an"],1,"such + an + adj + noun."],
      ["The bag was ___ heavy to carry.",["so","too","enough","such"],1,"too + adj + to."],
      ["Is she ___ for the B2 exam?",["enough ready","ready enough","too ready","such ready"],1,"adjective + enough."],
      ["The ending was ___ sad that I couldn't sleep.",["such","so","too","enough"],1,"so + adjective + that."]
    ]
  },
  {
    id: "adjectives-order", t: "Adjective Order & -ed / -ing", lv: "B1–B2",
    sum: "a beautiful old leather-bound book; bored vs boring.",
    body: `<p><b>Order:</b> opinion → size → age → shape → colour → origin → material → purpose + noun.</p>
    <p><i>a <u>beautiful</u> <u>small</u> <u>old</u> <u>red</u> <u>French</u> <u>leather</u> <u>reading</u> journal</i> (we rarely use more than three!).</p>
    <p><b>-ed / -ing adjectives:</b> <b>-ed</b> = how a person feels; <b>-ing</b> = what causes the feeling.<br><i>I was <u>bored</u> because the lecture was <u>boring</u>.</i> Also: interested/interesting, confused/confusing, exhausted/exhausting, fascinated/fascinating.</p>`,
    form: [["Order","OSASCOMP: Opinion, Size, Age, Shape, Colour, Origin, Material, Purpose"],["Feelings","-ed (person) / -ing (cause)"]],
    ex: ["She found a <u>lovely old Persian</u> manuscript.","I bought a <u>small blue cotton</u> book bag.","The plot was <u>confusing</u>, so I was <u>confused</u>.","She's <u>fascinated</u> by Victorian literature."],
    slip: [["I'm boring in this lesson.","I'm <b>bored</b> in this lesson."],["a leather old brown bag","an <b>old brown leather</b> bag"]],
    uz: "Sifatlar tartibi: fikr → o'lcham → yosh → shakl → rang → kelib chiqish → material → maqsad. -ed — his-tuyg'u, -ing — sabab.",
    q: [
      ["Choose the correct order:",["a wooden old big shelf","a big old wooden shelf","an old big wooden shelf","a wooden big old shelf"],1,"size → age → material."],
      ["The documentary was really ___.",["interested","interesting","interest","interestingly"],1,"Cause → -ing."],
      ["I'm ___ — I've been reading for nine hours.",["exhausting","exhausted","exhaust","exhaustion"],1,"How a person feels → -ed."],
      ["Which is natural?",["a Japanese beautiful vase","a beautiful Japanese vase","a vase beautiful Japanese","Japanese a beautiful vase"],1,"Opinion before origin."]
    ]
  }]
},
{
  n: 16, title: "Questions & Tags", sub: "Asking with style", lv: "B1–B2", color: "#1e5a5a",
  lessons: [
  {
    id: "subject-object-questions", t: "Subject & Object Questions", lv: "B1",
    sum: "Who wrote it? vs Who did you see?",
    body: `<p>When <b>who / what / which</b> is the <b>subject</b>, don't use <i>do/does/did</i>:</p>
    <p><i><u>Who wrote</u> this poem?</i> (✘ Who did write) — <i><u>What happened</u> at the end?</i></p>
    <p>When it's the <b>object</b>, use normal question order with an auxiliary:</p>
    <p><i><u>Who did you meet</u> at the book fair?</i> — <i><u>What are you reading</u>?</i></p>
    <p>Prepositions usually go at the end: <i>What is the book <u>about</u>? Who are you waiting <u>for</u>?</i></p>`,
    form: [["Subject","Who / What + verb ...?"],["Object","Who / What + aux + subject + verb ...?"]],
    ex: ["<u>Who</u> told you the ending?","<u>Who</u> did you tell?","<u>What</u> made you cry in that book?","<u>What</u> is this novel <u>about</u>?"],
    slip: [["Who did write Hamlet?","Who <b>wrote</b> Hamlet?"],["What did happen next?","What <b>happened</b> next?"]],
    uz: "Agar 'who/what' ega bo'lsa — do/does/did ishlatilmaydi: Who wrote it? Agar to'ldiruvchi bo'lsa — yordamchi fe'l kerak: Who did you see?",
    q: [
      ["Who ___ the Mona Lisa?",["did paint","painted","paint","was painted"],1,"Subject question → no did."],
      ["What ___ you buy at the shop?",["did","—","was","have"],0,"Object question → did."],
      ["Which question is correct?",["What did happen?","What happened?","What was happen?","What happen?"],1,"Subject question."],
      ["Who are you talking ___?",["—","to","at","with to"],1,"Preposition at the end."]
    ]
  },
  {
    id: "indirect-questions", t: "Indirect Questions", lv: "B1–B2",
    sum: "Polite questions: Could you tell me where…?",
    body: `<p>Polite openings: <i>Could you tell me…? Do you know…? I was wondering… I'd like to know… Do you have any idea…?</i></p>
    <p>After them, use <b>statement word order</b> (no do/does/did):</p>
    <p>Direct: <i>Where <u>is</u> the library?</i> → Indirect: <i>Could you tell me where <u>the library is</u>?</i></p>
    <p>Direct: <i>When <u>does</u> it <u>open</u>?</i> → <i>Do you know when <u>it opens</u>?</i></p>
    <p>Yes/No questions → <i>if / whether</i>: <i>I was wondering <u>if</u> you could help me.</i> Very useful for CEFR speaking!</p>`,
    form: [["Pattern","Polite opening + wh-word / if + subject + verb"]],
    ex: ["Could you tell me <u>what time the exam starts</u>?","Do you know <u>who wrote this</u>?","I was wondering <u>whether you had read</u> it.","Do you have any idea <u>how much it costs</u>?"],
    slip: [["Do you know where is the station?","Do you know where <b>the station is</b>?"],["Can you tell me what time does it start?","Can you tell me what time <b>it starts</b>?"]],
    uz: "Muloyim so'roq: 'Could you tell me...', 'Do you know...' dan keyin so'z tartibi darak gapdagidek bo'ladi.",
    q: [
      ["Could you tell me where ___?",["is the bookshop","the bookshop is","does the bookshop","the bookshop"],1,"Statement word order."],
      ["Do you know what time ___?",["does the film start","the film starts","starts the film","did the film start"],1,"No 'does' in indirect questions."],
      ["I was wondering ___ you could help me.",["that","if","what","do"],1,"Yes/No → if / whether."],
      ["Do you have any idea ___ he lives?",["where","where does","that","if where"],0,"Do you have any idea where he lives?"]
    ]
  },
  {
    id: "question-tags", t: "Question Tags", lv: "B1–B2",
    sum: "…isn't it? …didn't you? …won't she?",
    body: `<p>Positive sentence → negative tag; negative sentence → positive tag. Use the <b>same auxiliary</b>; if there isn't one, use <i>do / does / did</i>.</p>
    <ul><li><i>You've read it, <u>haven't you</u>?</i></li>
    <li><i>She loves poetry, <u>doesn't she</u>?</i></li>
    <li><i>They didn't come, <u>did they</u>?</i></li></ul>
    <p><b>Special cases:</b> <i>I'm right, <u>aren't I</u>? · Let's read, <u>shall we</u>? · Open it, <u>will you</u>? · Nobody called, <u>did they</u>? · Never…, <u>did/does…</u>?</i></p>
    <p>Falling intonation = you expect agreement. Rising = a real question.</p>`,
    form: [["+ → −","It's lovely, isn't it?"],["− → +","It isn't easy, is it?"]],
    ex: ["You're coming to the book club, <u>aren't you</u>?","She's never read Tolstoy, <u>has she</u>?","Let's start with chapter one, <u>shall we</u>?","Nobody finished the test, <u>did they</u>?"],
    slip: [["I'm late, amn't I?","I'm late, <b>aren't I</b>?"],["She likes it, isn't she?","She likes it, <b>doesn't she</b>?"]],
    uz: "Tasdiq gapga inkor so'roq, inkor gapga tasdiq so'roq qo'shiladi. I'm → aren't I; Let's → shall we.",
    q: [
      ["You've finished the book, ___?",["didn't you","haven't you","have you","don't you"],1,"have → haven't."],
      ["She writes poems, ___?",["isn't she","doesn't she","does she","won't she"],1,"Present simple → doesn't."],
      ["I'm in the right room, ___?",["amn't I","aren't I","am I","isn't it"],1,"I'm → aren't I."],
      ["Let's go to the library, ___?",["shall we","will we","don't we","let we"],0,"Let's → shall we."]
    ]
  }]
},
{
  n: 17, title: "Linking Ideas", sub: "Connecting sentences like a writer", lv: "B1–B2", color: "#4a1e5a",
  lessons: [
  {
    id: "contrast", t: "Contrast: Although, Despite, However", lv: "B1–B2",
    sum: "Showing two opposite ideas — and the grammar after each.",
    body: `<table class="mini"><tr><td><b>although / even though / though</b></td><td>+ clause (subject + verb)</td></tr>
    <tr><td><b>despite / in spite of</b></td><td>+ noun / -ing / the fact that + clause</td></tr>
    <tr><td><b>however / nevertheless</b></td><td>new sentence, followed by a comma</td></tr>
    <tr><td><b>but / yet</b></td><td>join two clauses</td></tr>
    <tr><td><b>whereas / while</b></td><td>compare two different things</td></tr></table>
    <p><i><u>Although</u> the book was long, I loved it.</i> = <i><u>Despite</u> its length, I loved it.</i> = <i><u>Despite being</u> long, it was…</i> = <i>The book was long. <u>However</u>, I loved it.</i></p>`,
    form: [["Clause","although + S + V"],["Noun/-ing","despite + noun / -ing"],["Sentence","However, ..."]],
    ex: ["<u>Even though</u> she was tired, she kept reading.","<u>In spite of</u> the rain, the book fair was crowded.","<u>Despite</u> <u>studying</u> hard, he felt nervous.","My sister loves thrillers, <u>whereas</u> I prefer poetry."],
    slip: [["Despite it was raining, we went.","<b>Although</b> it was raining, we went. / Despite <b>the rain</b>..."],["Despite of the rain...","<b>Despite</b> the rain... / <b>In spite of</b> the rain..."]],
    uz: "although + to'liq gap; despite/in spite of + ot yoki -ing; however — yangi gap boshida, vergul bilan.",
    q: [
      ["___ the noise, she managed to concentrate.",["Although","Despite","However","Even though"],1,"+ noun → despite."],
      ["___ he had read the book, he couldn't remember the plot.",["Despite","In spite of","Although","However"],2,"+ clause → although."],
      ["The exam was hard. ___, she passed with a B2.",["Although","Despite","However","Whereas"],2,"New sentence → However,"],
      ["In spite ___ ill, she took the test.",["being","of being","to be","of be"],1,"in spite of + -ing."]
    ]
  },
  {
    id: "purpose-cause-result", t: "Purpose, Reason & Result", lv: "B1–B2",
    sum: "to, so that, in order to, because of, due to, therefore.",
    body: `<p><b>Purpose:</b> <i>to / in order to / so as to + verb</i>; <i>so that + subject + can/could/will/would</i>.<br><i>I read aloud <u>so that</u> I <u>can</u> improve my pronunciation.</i> Negative: <i>in order not to / so as not to</i>.</p>
    <p><b>Reason:</b> <i>because / as / since + clause</i>; <i>because of / due to / owing to + noun</i>.<br><i>The event was cancelled <u>due to</u> the storm.</i></p>
    <p><b>Result:</b> <i>so</i> (informal), <i>therefore / as a result / consequently</i> (formal, new sentence or after a semicolon).</p>`,
    form: [["Purpose","to / in order to / so that + can"],["Reason","because + clause / because of + noun"],["Result","so / therefore / as a result"]],
    ex: ["She writes new words in a notebook <u>in order to</u> remember them.","I left early <u>so as not to</u> miss the start.","<u>As</u> it was late, the library was empty.","She read every day. <u>As a result</u>, her vocabulary grew enormously."],
    slip: [["I study for pass the exam.","I study <b>to pass</b> the exam."],["Because of it was late...","<b>Because</b> it was late... / Because of <b>the time</b>..."]],
    uz: "Maqsad: to / in order to / so that. Sabab: because + gap, because of / due to + ot. Natija: so, therefore, as a result.",
    q: [
      ["I'm saving money ___ buy a Kindle.",["for","to","so that","because"],1,"Purpose + verb → to."],
      ["She whispered ___ the baby wouldn't wake up.",["in order to","so that","because of","to"],1,"so that + clause."],
      ["The flight was delayed ___ the fog.",["because","due to","so","since"],1,"+ noun → due to."],
      ["He didn't study. ___, he failed.",["Because","Therefore","Although","Despite"],1,"Result → therefore."]
    ]
  },
  {
    id: "addition-time", t: "Addition, Sequence & Time Links", lv: "B1–B2",
    sum: "Moreover, in addition, as soon as, once, by the time.",
    body: `<p><b>Addition:</b> <i>and, also, too, as well as, in addition (to), moreover, furthermore, besides, what's more</i>.<br><i>In addition to + noun / -ing:</i> <i><u>In addition to reading</u>, she writes poetry.</i></p>
    <p><b>Sequence (essays):</b> <i>Firstly, Secondly, Finally, To begin with, Lastly, In conclusion</i>.</p>
    <p><b>Time:</b> <i>when, while, as soon as, once, until, by the time, after, before, during + noun, meanwhile</i>.<br>⚠ <i><u>during</u> the lesson</i> (noun) vs <i><u>while</u> I was reading</i> (clause).</p>`,
    form: [["Addition","Moreover, ... / In addition to + -ing"],["Time","during + noun / while + clause"]],
    ex: ["Reading improves vocabulary. <u>Moreover</u>, it reduces stress.","<u>As well as</u> novels, she collects old maps.","I fell asleep <u>during</u> the film.","<u>Once</u> you've finished the quiz, check your answers."],
    slip: [["During I was reading...","<b>While</b> I was reading..."],["In addition to read...","In addition to <b>reading</b>..."]],
    uz: "Moreover, in addition, furthermore — qo'shimcha fikr (rasmiy). during + ot, while + gap.",
    q: [
      ["___ the summer, she read 40 books.",["While","During","When","Meanwhile"],1,"+ noun → during."],
      ["Reading is relaxing. ___, it is educational.",["However","Moreover","Although","Despite"],1,"Addition → Moreover."],
      ["As well as ___ English, she studies German.",["learn","learning","to learn","learned"],1,"as well as + -ing."],
      ["I'll call you ___ I arrive.",["as soon as","during","by","meanwhile"],0,"+ clause → as soon as."]
    ]
  }]
},
{
  n: 18, title: "Style & Emphasis", sub: "C1 elegance — writing like an author", lv: "C1", color: "#8a6a1e",
  lessons: [
  {
    id: "inversion", t: "Inversion", lv: "C1",
    sum: "Never have I read such a book.",
    body: `<p>After certain <b>negative or limiting</b> expressions at the start of a sentence, use <b>question word order</b> for dramatic, formal emphasis.</p>
    <ul><li><i><u>Never have I</u> read such a moving story.</i></li>
    <li><i><u>Rarely / Seldom do</u> we find such talent.</i></li>
    <li><i><u>Not only did</u> she pass, <u>but</u> she (also) got the highest score.</i></li>
    <li><i><u>Hardly had</u> I opened the book <u>when</u> the phone rang.</i> / <i><u>No sooner had</u> I… <u>than</u>…</i></li>
    <li><i><u>Only after</u> finishing it <u>did I</u> understand the title.</i></li>
    <li><i><u>Under no circumstances should</u> you write in this book.</i></li></ul>
    <p><b>Conditional inversion:</b> <i><u>Had I known</u>… (= If I had known) · <u>Were I</u> you… · <u>Should you</u> need help…</i></p>`,
    form: [["Pattern","Negative adverbial + auxiliary + subject + verb"],["Conditional","Had I..., Were I..., Should you..."]],
    ex: ["<u>Never before had</u> she seen so many books in one place.","<u>Not only does</u> she read in English, she also writes in it.","<u>No sooner had</u> the bell rung <u>than</u> everyone ran to the library.","<u>Had</u> I <u>known</u> about the sale, I would have bought ten books."],
    slip: [["Never I have seen...","Never <b>have I</b> seen..."],["No sooner had I arrived when...","No sooner had I arrived <b>than</b>..."]],
    uz: "Inkor/cheklovchi so'z gap boshiga chiqsa, so'roq gap tartibi ishlatiladi: Never have I seen... Rasmiy va ta'sirli uslub.",
    q: [
      ["Never ___ such a beautiful library.",["I have seen","have I seen","I saw","seen I have"],1,"Inversion: have I seen."],
      ["Not only ___ late, but he also forgot his book.",["he was","was he","he is","did he was"],1,"Not only + auxiliary + subject."],
      ["No sooner had I sat down ___ the lights went out.",["when","than","that","then"],1,"No sooner ... than."],
      ["___ I known, I would have helped.",["If","Had","Should","Were"],1,"Had I known = If I had known."]
    ]
  },
  {
    id: "cleft-sentences", t: "Cleft Sentences", lv: "C1",
    sum: "What I love is… / It was she who…",
    body: `<p>Cleft sentences split one idea into two parts to <b>focus</b> on one element.</p>
    <p><b>It-cleft:</b> <i><u>It was</u> my grandmother <u>who</u> taught me to read.</i> (not my father) · <i><u>It was</u> in Bukhara <u>that</u> I found this book.</i></p>
    <p><b>What-cleft:</b> <i><u>What I love about</u> this novel <u>is</u> its ending.</i> · <i><u>What she needs is</u> more practice.</i></p>
    <p><b>All / The thing / The reason:</b> <i><u>All I want is</u> a quiet room and a good book. · <u>The reason</u> (why) I read <u>is that</u> it lets me live a thousand lives.</i></p>
    <p><b>What … do is …:</b> <i><u>What I did was</u> (to) read every day for a year.</i></p>`,
    form: [["It-cleft","It is/was + focus + who/that ..."],["What-cleft","What + clause + is/was + focus"],["All","All (that) I need is..."]],
    ex: ["<u>It was</u> a single sentence <u>that</u> changed my mind about poetry.","<u>What</u> surprised me <u>was</u> how short the final chapter was.","<u>All</u> you have to do <u>is</u> read one lesson a day.","<u>The thing</u> I love most <u>is</u> the smell of old books."],
    slip: [["What I need it is time.","What I need <b>is</b> time."]],
    uz: "Urg'u berish uchun: It was ... who/that ... yoki What I love is ... C1 yozuvida juda foydali.",
    q: [
      ["___ was my sister who recommended this book.",["She","It","What","That"],1,"It-cleft."],
      ["___ I need is a long holiday.",["That","What","Which","It"],1,"What-cleft."],
      ["It was in 2019 ___ I first visited Samarkand.",["when that","that","what","which"],1,"It was + time + that."],
      ["All you need ___ patience.",["are","is","it is","what is"],1,"All you need is..."]
    ]
  },
  {
    id: "participle-clauses", t: "Participle Clauses", lv: "C1",
    sum: "Having finished the book, she… — compact, advanced sentences.",
    body: `<p>Participle clauses replace <i>when, because, after, as, if</i> clauses. The subject must be the same in both parts!</p>
    <ul><li><b>-ing</b> (active, same time): <i><u>Walking</u> into the library, I felt at home.</i></li>
    <li><b>Having + V3</b> (active, earlier): <i><u>Having finished</u> the book, she started the sequel.</i></li>
    <li><b>V3</b> (passive): <i><u>Written</u> in 1813, the novel is still loved today.</i></li>
    <li><b>Not + participle</b>: <i><u>Not knowing</u> the word, she looked it up.</i></li></ul>
    <p>⚠ Dangling participle: ✘ <i>Reading the book, the phone rang.</i> (The phone wasn't reading!)</p>`,
    form: [["Same time","-ing, ..."],["Earlier","Having + V3, ..."],["Passive","V3, ..."]],
    ex: ["<u>Feeling</u> nervous, she opened the exam paper.","<u>Having read</u> the reviews, I decided to buy the book.","<u>Translated</u> into Uzbek, the novel reached new readers.","<u>Not wanting</u> to disturb anyone, he read silently."],
    slip: [["Reading the book, the phone rang.","<b>While I was reading</b> the book, the phone rang."],["Having finish my work, I left.","Having <b>finished</b> my work, I left."]],
    uz: "Sifatdosh oborotlar: -ing (bir vaqtda), having + V3 (oldin), V3 (majhul). Ikkala qismda ega bir xil bo'lishi shart!",
    q: [
      ["___ the letter, she burst into tears.",["Reading","Read","Having been read","To read"],0,"Same time, active → -ing."],
      ["___ all her homework, she went out.",["Finishing","Having finished","Finished","To have finish"],1,"Earlier action → having + V3."],
      ["___ in 1890, the house is now a museum.",["Building","Built","Having built","To build"],1,"Passive → V3."],
      ["Which sentence is correct?",["Opening the door, the cat ran out.","Opening the door, I saw a cat.","Opened the door, I saw a cat.","Having open the door, I saw a cat."],1,"Subject is the same (I opened, I saw)."]
    ]
  },
  {
    id: "emphasis-subjunctive", t: "Emphatic Do & the Subjunctive", lv: "C1",
    sum: "I do love reading! / I suggest that she be informed.",
    body: `<p><b>Emphatic do / does / did</b> — adds emphasis or contrast in positive sentences:<br><i>I <u>do</u> love this book! · She <u>did</u> finish it — I saw her! · <u>Do</u> sit down.</i></p>
    <p><b>The subjunctive</b> — after <i>suggest, recommend, insist, demand, propose, request, it is essential / vital / important that</i>, formal English uses the <b>base form</b> for all persons (no -s, no past):</p>
    <p><i>The teacher recommended that she <u>read</u> more classics.</i> (✘ reads)<br><i>It is essential that every candidate <u>be</u> on time.</i></p>
    <p>British English often uses <i>should</i>: <i>…that she <u>should</u> read more.</i></p>`,
    form: [["Emphatic","do/does/did + base verb"],["Subjunctive","suggest / insist that + subject + base verb"]],
    ex: ["You think I don't read? I <u>do</u> read — just not on my phone!","She <u>did</u> warn us that the ending was sad.","The examiner insisted that each student <u>speak</u> for two minutes.","It is vital that she <u>practise</u> writing every week."],
    slip: [["I suggest that he goes to the doctor. (formal)","I suggest that he <b>go</b> to the doctor."]],
    uz: "do/does/did + fe'l — urg'u uchun. suggest/insist/recommend that + ega + fe'lning asosiy shakli (rasmiy uslub).",
    q: [
      ["I ___ like your essay — it's brilliant!",["do","am","does","did liked"],0,"Emphatic do."],
      ["The teacher insisted that he ___ the test again.",["takes","take","took","taking"],1,"Subjunctive → base form."],
      ["It is essential that everyone ___ silent.",["is","be","was","being"],1,"It is essential that + be."],
      ["She ___ call you — check your phone!",["did","does","do","was"],0,"Emphatic past → did + base verb."]
    ]
  }]
}
);
