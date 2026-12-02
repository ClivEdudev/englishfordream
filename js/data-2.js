/* Inkwell — Chapters 7–12 */
LIB.chapters.push(
{
  n: 7, title: "Wishes & Regrets", sub: "The grammar of longing", lv: "B2", color: "#6b2e5a",
  lessons: [
  {
    id: "wish-if-only", t: "Wish & If Only", lv: "B2",
    sum: "Wanting the present, the past or other people to be different.",
    body: `<ul><li><b>wish + past simple</b> — present wishes: <i>I wish I <u>had</u> more time to read.</i> (I don't.)</li>
    <li><b>wish + past perfect</b> — past regrets: <i>I wish I <u>hadn't lent</u> him that book.</i></li>
    <li><b>wish + would</b> — annoyance; wanting <b>someone else</b> to change: <i>I wish you <u>would stop</u> spoiling endings!</i></li>
    <li><b>wish + could</b> — ability: <i>I wish I <u>could</u> read faster.</i></li></ul>
    <p><b>If only</b> = a stronger <i>wish</i>: <i>If only I'<u>d brought</u> my book!</i></p>`,
    form: [["Present","wish + past simple / could"],["Past","wish + past perfect"],["Annoyance","wish + someone + would"]],
    ex: ["I wish I <u>lived</u> next door to a library.","She wishes she <u>had started</u> preparing earlier.","I wish my brother <u>would</u> knock before coming in!","If only I <u>could</u> read in my sleep!"],
    slip: [["I wish I would have more time.","I wish I <b>had</b> more time."],["I wish I didn't say that yesterday.","I wish I <b>hadn't said</b> that yesterday."]],
    uz: "wish + past simple — hozirgi holatdan norozilik; wish + past perfect — o'tmishdagi afsus; wish + would — boshqaning xatti-harakatidan norozilik.",
    q: [
      ["I wish I ___ French — I'd read Dumas in the original.",["speak","spoke","would speak","have spoken"],1,"Present wish → past simple."],
      ["She wishes she ___ that expensive edition. It was a waste.",["didn't buy","hadn't bought","wouldn't buy","doesn't buy"],1,"Past regret → past perfect."],
      ["I wish you ___ making so much noise!",["stop","stopped","would stop","had stopped"],2,"Annoyance at someone else → would."],
      ["If only I ___ to the party last night!",["went","had gone","would go","go"],1,"Past regret → past perfect."]
    ]
  },
  {
    id: "unreal-past", t: "It's Time, Would Rather, Had Better", lv: "B2",
    sum: "Past forms with present meaning.",
    body: `<ul><li><b>It's (high) time + past simple</b> — something should happen now: <i>It's time you <u>went</u> to bed.</i> Also <i>It's time <u>to go</u>.</i></li>
    <li><b>would rather + base verb</b> — your own preference: <i>I'd rather <u>stay</u> in and read.</i></li>
    <li><b>would rather + someone + past simple</b> — preference about another person: <i>I'd rather you <u>didn't</u> fold the pages.</i></li>
    <li><b>had better + base verb</b> — strong advice / warning: <i>You'<u>d better</u> return it, or you'll pay a fine.</i></li></ul>`,
    form: [["It's time","It's time + subject + past simple"],["would rather","I'd rather + verb / I'd rather you + past"],["had better","You'd better (not) + verb"]],
    ex: ["It's high time I <u>started</u> revising for the exam.","I'd rather <u>read</u> the book than <u>watch</u> the film.","I'd rather you <u>didn't tell</u> me the ending.","We'<u>d better</u> leave now — the library closes at six."],
    slip: [["You had better to go.","You <b>had better go</b>."],["I'd rather you don't come.","I'd rather you <b>didn't</b> come."]],
    uz: "It's time + past simple — 'allaqachon vaqti keldi'. would rather — afzal ko'rish. had better — kuchli maslahat/ogohlantirish.",
    q: [
      ["It's time we ___ home.",["go","went","will go","going"],1,"It's time + subject + past simple."],
      ["I'd rather ___ at home tonight.",["stay","to stay","stayed","staying"],0,"Own preference → base verb."],
      ["I'd rather you ___ my books without asking.",["don't take","didn't take","not take","won't take"],1,"Preference about someone else → past simple."],
      ["You ___ hurry, or you'll miss the exam.",["would better","had better","have better","better to"],1,"had better + base verb."]
    ]
  }]
},
{
  n: 8, title: "Modals I", sub: "Ability, permission, obligation, advice", lv: "B1", color: "#3d5a2e",
  lessons: [
  {
    id: "ability-permission", t: "Ability & Permission", lv: "B1",
    sum: "can, could, be able to, may, be allowed to.",
    body: `<p><b>Ability:</b> <i>can</i> (present), <i>could</i> (general past ability), <i>be able to</i> (all other tenses and for a <b>specific past success</b>).</p>
    <p><i>I <u>could</u> read when I was four.</i> (general) vs <i>The shop was busy, but I <u>was able to</u> find the last copy.</i> (one success — ✘ could)</p>
    <p><b>Permission:</b> <i>can / could / may</i> (asking), <i>be allowed to</i> (rules): <i>We <u>aren't allowed to</u> eat in the reading room.</i></p>`,
    form: [["Ability","can / could / will be able to / have been able to"],["Permission","Can I...? Could I...? May I...? / be allowed to"]],
    ex: ["She <u>can</u> read in three languages.","I'<u>ll be able to</u> read Chekhov in Russian one day.","<u>May</u> I borrow this book until Monday?","Students <u>aren't allowed to</u> take reference books home."],
    slip: [["I will can read it.","I <b>will be able to</b> read it."],["Yesterday I could find the answer after an hour.","Yesterday I <b>was able to / managed to</b> find the answer."]],
    uz: "can/could — qobiliyat; boshqa zamonlarda 'be able to'. Ruxsat: can/could/may, qoidalar uchun 'be allowed to'.",
    q: [
      ["I'd love to ___ speak five languages.",["can","be able to","could","may"],1,"After 'to' → be able to."],
      ["When she was six, she ___ already read long books.",["could","was able","can","may"],0,"General past ability → could."],
      ["After hours of searching, we ___ find the old manuscript.",["could","were able to","can","might"],1,"Specific past success → was/were able to."],
      ["You ___ use phones in the exam room. It's a rule.",["aren't allowed to","mustn't to","can't to","don't allowed to"],0,"Rules → (not) be allowed to."]
    ]
  },
  {
    id: "obligation", t: "Obligation & Necessity", lv: "B1–B2",
    sum: "must, have to, mustn't, don't have to, needn't.",
    body: `<ul><li><b>must</b> — obligation from the speaker / strong personal feeling: <i>I <u>must</u> finish this book tonight!</i></li>
    <li><b>have to</b> — external obligation (rules, other people): <i>We <u>have to</u> wear uniforms.</i> Past: <i>had to</i>.</li>
    <li><b>mustn't</b> — prohibition: <i>You <u>mustn't</u> write in library books.</i></li>
    <li><b>don't have to / needn't</b> — no obligation (it's not necessary): <i>You <u>don't have to</u> read every word.</i></li></ul>
    <p>⚠ <i>mustn't</i> ≠ <i>don't have to</i>. One means "it's forbidden", the other means "it's your choice".</p>`,
    form: [["Obligation","must / have to / need to"],["Prohibition","mustn't / can't"],["No obligation","don't have to / needn't / don't need to"]],
    ex: ["Candidates <u>have to</u> arrive 30 minutes early.","You <u>mustn't</u> use a dictionary in the exam.","You <u>don't have to</u> buy the book — you can borrow mine.","I <u>had to</u> read <i>Hamlet</i> at school."],
    slip: [["I must to go.","I <b>must go</b>."],["Yesterday I must study.","Yesterday I <b>had to</b> study."]],
    uz: "mustn't — taqiqlangan! don't have to — shart emas (ixtiyoriy). O'tmishda must o'rniga 'had to'.",
    q: [
      ["You ___ bring a pencil — they'll give you one.",["mustn't","don't have to","must","have to"],1,"Not necessary → don't have to."],
      ["You ___ talk during the exam. It's forbidden.",["don't have to","needn't","mustn't","haven't to"],2,"Prohibition → mustn't."],
      ["Last year I ___ wear a uniform at school.",["must","had to","have to","must have"],1,"Past obligation → had to."],
      ["She ___ get up early tomorrow — it's Sunday!",["mustn't","doesn't have to","must","has to"],1,"No obligation."]
    ]
  },
  {
    id: "advice", t: "Advice & Criticism", lv: "B1–B2",
    sum: "should, ought to, should have, needn't have.",
    body: `<p><b>should / ought to + verb</b> — advice: <i>You <u>should</u> read more English fiction.</i></p>
    <p><b>should have / ought to have + V3</b> — criticism or regret about the past: <i>I <u>should have revised</u> more.</i> (I didn't.)</p>
    <p><b>needn't have + V3</b> — you did something, but it wasn't necessary: <i>You <u>needn't have bought</u> me a book — but thank you!</i></p>
    <p><b>didn't need to + verb</b> — it wasn't necessary (and usually you didn't do it): <i>I <u>didn't need to</u> buy it; the library had it.</i></p>`,
    form: [["Advice","should / ought to + verb"],["Past criticism","should(n't) have + V3"],["Unnecessary (done)","needn't have + V3"]],
    ex: ["You <u>ought to</u> try reading aloud — it helps pronunciation.","I <u>shouldn't have stayed</u> up so late reading.","We <u>needn't have hurried</u> — the shop was open until ten.","She <u>didn't need to</u> study grammar books; she learned from novels."],
    slip: [["You should to read it.","You <b>should read</b> it."],["I should studied more.","I <b>should have studied</b> more."]],
    uz: "should — maslahat. should have + V3 — o'tmishdagi xato/afsus. needn't have + V3 — qilindi, lekin keragi yo'q edi.",
    q: [
      ["You look tired. You ___ go to bed earlier.",["should","must to","ought","should to"],0,"Advice → should + verb."],
      ["I failed. I ___ more.",["should study","should have studied","must study","should studied"],1,"Past regret → should have + V3."],
      ["You ___ cooked — I've already eaten! (but you did)",["needn't have","didn't need to","mustn't have","shouldn't"],0,"Done, but unnecessary → needn't have."],
      ["You ___ to check your answers before you hand in the test.",["ought","should","must","had better"],0,"Only 'ought' is followed by 'to'."]
    ]
  }]
},
{
  n: 9, title: "Modals II", sub: "Detective grammar: certainty & deduction", lv: "B2", color: "#5a3d1e",
  lessons: [
  {
    id: "deduction-present", t: "Deduction about the Present", lv: "B2",
    sum: "must, might, could, can't — how sure are you?",
    body: `<p>Use modals to say <b>how certain</b> you are, like a detective:</p>
    <ul><li><b>must</b> — I'm almost sure it's true: <i>She <u>must</u> love reading — her room is full of books.</i></li>
    <li><b>might / may / could</b> — it's possible: <i>The book <u>might</u> be in my bag.</i></li>
    <li><b>can't</b> — I'm almost sure it's NOT true: <i>That <u>can't</u> be the author — she's in Paris.</i></li></ul>
    <p>⚠ The opposite of deductive <i>must</i> is <b>can't</b>, not <i>mustn't</i>.</p>
    <p>Continuous: <i>She <u>must be reading</u> — her light is still on.</i></p>`,
    form: [["Certain (yes)","must + verb"],["Possible","might / may / could + verb"],["Certain (no)","can't / couldn't + verb"]],
    ex: ["You've read 50 books this year? You <u>must</u> be tired!","It <u>might</u> be a first edition — look at the date.","He <u>can't</u> be serious about burning books!","She's not answering. She <u>could be</u> in the library."],
    slip: [["He mustn't be at home — the lights are off.","He <b>can't</b> be at home."]],
    uz: "must — deyarli aniq 'ha'; might/may/could — ehtimol; can't — deyarli aniq 'yo'q'.",
    q: [
      ["He's read every Agatha Christie novel. He ___ be a big fan.",["can't","must","might not","mustn't"],1,"Strong logical conclusion → must."],
      ["That ___ be Aziza — she's in Samarkand this week.",["must","mustn't","can't","may"],2,"Certain it's not true → can't."],
      ["I'm not sure where it is. It ___ be in the car.",["must","can't","might","has to"],2,"Possibility → might."],
      ["Her lamp is on at 2 a.m. She ___ still be reading.",["must","can't","mustn't","shouldn't"],0,"Logical conclusion → must."]
    ]
  },
  {
    id: "deduction-past", t: "Deduction about the Past", lv: "B2",
    sum: "must have, might have, can't have + V3.",
    body: `<p>Same certainty scale, for the past: <b>modal + have + past participle</b>.</p>
    <ul><li><i>The book is gone — someone <u>must have borrowed</u> it.</i></li>
    <li><i>She <u>might have left</u> it on the bus.</i></li>
    <li><i>He <u>can't / couldn't have read</u> it all — it's 900 pages and he only got it yesterday!</i></li></ul>
    <p>⚠ <i>could have + V3</i> also means a possibility that didn't happen: <i>You <u>could have told</u> me!</i></p>`,
    form: [["Sure (yes)","must have + V3"],["Possible","might / may / could have + V3"],["Sure (no)","can't / couldn't have + V3"]],
    ex: ["You <u>must have been</u> so happy when you got the scholarship!","The letter <u>may have been</u> lost in the post.","She <u>can't have finished</u> already — she started an hour ago.","Where's my bookmark? I <u>might have dropped</u> it."],
    slip: [["He must went home.","He <b>must have gone</b> home."],["She can't have saw it.","She can't have <b>seen</b> it."]],
    uz: "O'tmish haqida taxmin: must have + V3 (aniq), might have + V3 (ehtimol), can't have + V3 (bo'lishi mumkin emas).",
    q: [
      ["The ground is wet. It ___ in the night.",["must rain","must have rained","can't have rained","should rain"],1,"Certain about the past → must have + V3."],
      ["She ___ the email — she replied to it!",["can't have read","must have read","might not read","mustn't have read"],1,"Evidence → must have."],
      ["He ___ written this essay himself; it's far too advanced.",["must have","can't have","should have","might"],1,"Certain it's not true → can't have."],
      ["I'm not sure why she's late. She ___ missed the bus.",["must","might have","can't have","should"],1,"Possibility in the past → might have."]
    ]
  }]
},
{
  n: 10, title: "The Passive", sub: "When the book matters more than the writer", lv: "B1–C1", color: "#1e4a5a",
  lessons: [
  {
    id: "passive-tenses", t: "The Passive in All Tenses", lv: "B1–B2",
    sum: "be + past participle — focus on the action, not the doer.",
    body: `<p>Use the passive when the <b>doer is unknown, unimportant or obvious</b>, or to sound more formal. Form: <b>be (in the right tense) + past participle</b>. Add <i>by</i> only if the doer is important.</p>
    <table class="mini"><tr><td>Present simple</td><td>Books <b>are sold</b> online.</td></tr>
    <tr><td>Present continuous</td><td>The library <b>is being renovated</b>.</td></tr>
    <tr><td>Past simple</td><td><i>Hamlet</i> <b>was written</b> by Shakespeare.</td></tr>
    <tr><td>Past continuous</td><td>The books <b>were being moved</b>.</td></tr>
    <tr><td>Present perfect</td><td>The novel <b>has been translated</b> into 40 languages.</td></tr>
    <tr><td>Past perfect</td><td>The manuscript <b>had been lost</b>.</td></tr>
    <tr><td>Future</td><td>The winner <b>will be announced</b> tomorrow.</td></tr>
    <tr><td>Modal</td><td>Books <b>must be returned</b> by Friday.</td></tr></table>`,
    form: [["Rule","subject + be (any tense) + V3 (+ by ...)"]],
    ex: ["<i>Pride and Prejudice</i> <u>was published</u> in 1813.","Over a million copies <u>have been sold</u>.","Your results <u>will be sent</u> by email.","The old reading room <u>is being restored</u> at the moment."],
    slip: [["The book was wrote in 1900.","The book was <b>written</b> in 1900."],["The museum is building now.","The museum <b>is being built</b> now."]],
    uz: "Majhul nisbat: be (kerakli zamonda) + V3. Ish bajaruvchi muhim bo'lmaganda ishlatiladi.",
    q: [
      ["This poem ___ by a 15-year-old girl.",["wrote","was written","has written","is writing"],1,"Past simple passive."],
      ["The new library ___ at the moment.",["is built","is being built","builds","has built"],1,"Present continuous passive."],
      ["The novel ___ into 30 languages so far.",["has translated","has been translated","was translating","translated"],1,"Present perfect passive."],
      ["All books must ___ by Friday.",["return","be returned","returned","be return"],1,"Modal passive: must be + V3."]
    ]
  },
  {
    id: "passive-reporting", t: "Impersonal Passive: It is said that…", lv: "B2–C1",
    sum: "Formal reporting: is said to, is believed to, it is thought that.",
    body: `<p>With verbs like <i>say, believe, think, know, report, expect, consider</i> there are <b>two patterns</b>:</p>
    <p><b>1.</b> <i><u>It is said that</u> the author lived in this house.</i></p>
    <p><b>2.</b> <i>The author <u>is said to have lived</u> in this house.</i></p>
    <p>Use <b>to + verb</b> for the same time, <b>to have + V3</b> for an earlier time:<br>
    <i>She <u>is believed to be</u> the best student.</i> / <i>The book <u>is thought to have been written</u> in 1600.</i></p>
    <p>Excellent for CEFR writing (essays and reports).</p>`,
    form: [["Pattern 1","It + is said / believed + that + clause"],["Pattern 2a","Subject + is said + to + verb (now)"],["Pattern 2b","Subject + is said + to have + V3 (earlier)"]],
    ex: ["<u>It is believed that</u> reading reduces stress.","Reading <u>is believed to reduce</u> stress.","Shakespeare <u>is thought to have written</u> 39 plays.","The library <u>was reported to be</u> the oldest in Central Asia."],
    slip: [["She is said that she is clever.","<b>It</b> is said that she is clever. / She is said <b>to be</b> clever."]],
    uz: "Rasmiy uslub: 'It is said that...' yoki 'He is said to + fe'l'. O'tmish uchun 'to have + V3'.",
    q: [
      ["It ___ that the painting is a fake.",["says","is said","is saying","said to"],1,"It is said that..."],
      ["The author is believed ___ in poverty.",["to have died","that he died","dying","to die had"],0,"Earlier time → to have + V3."],
      ["Reading every day ___ improve vocabulary.",["is thought to","is thought that","thinks to","thought"],0,"Subject + is thought + to + verb."],
      ["Choose the correct one:",["The book is said being rare.","The book is said to be rare.","It is said the book to be rare.","The book says to be rare."],1,"Subject + is said + to be."]
    ]
  },
  {
    id: "causative", t: "Causative: Have / Get Something Done", lv: "B2",
    sum: "When someone else does the job for you.",
    body: `<p><b>have / get + object + past participle</b> — you arrange for someone else to do something:</p>
    <p><i>I <u>had</u> my old books <u>rebound</u>.</i> (A bookbinder did it, not me.)</p>
    <p>It also describes bad experiences: <i>She <u>had</u> her bag <u>stolen</u> at the station.</i></p>
    <p><i>get</i> is a little more informal. Active versions: <i>have someone do</i> / <i>get someone to do</i>: <i>I <u>got</u> my brother <u>to carry</u> the boxes.</i></p>`,
    form: [["Passive causative","have / get + object + V3"],["Active","have + person + verb / get + person + to + verb"]],
    ex: ["I'm going to <u>have</u> my eyes <u>tested</u> — too much reading!","She <u>got</u> her essay <u>checked</u> by a teacher.","We <u>had</u> new shelves <u>built</u> in the living room.","I <u>got</u> my friend <u>to sign</u> the book for me."],
    slip: [["I cut my hair at the hairdresser's.","I <b>had my hair cut</b> at the hairdresser's."],["I had repaired my laptop. (someone else did)","I <b>had my laptop repaired</b>."]],
    uz: "Kimgadir biror ishni qildirmoq: have/get + narsa + V3. 'I had my hair cut' — sochimni oldirdim.",
    q: [
      ["I ___ my books delivered yesterday.",["had","made","did","let"],0,"have + object + V3."],
      ["She's getting her portrait ___.",["paint","painted","to paint","painting"],1,"get + object + V3."],
      ["He had his phone ___ on the metro. (bad experience)",["stole","stolen","steal","stealing"],1,"have + object + V3."],
      ["I got my sister ___ my hair.",["cut","to cut","cutting","cuts"],1,"get + person + to + verb."]
    ]
  }]
},
{
  n: 11, title: "Reported Speech", sub: "Retelling what others said", lv: "B1–B2", color: "#7a5a2e",
  lessons: [
  {
    id: "reported-statements", t: "Reported Statements & Backshift", lv: "B1",
    sum: "Moving tenses one step back.",
    body: `<p>When the reporting verb is in the past (<i>said, told</i>), tenses usually move <b>one step back</b>:</p>
    <table class="mini"><tr><td>"I <b>love</b> this book."</td><td>She said she <b>loved</b> that book.</td></tr>
    <tr><td>"I'<b>m reading</b>."</td><td>She said she <b>was reading</b>.</td></tr>
    <tr><td>"I'<b>ve finished</b>."</td><td>She said she <b>had finished</b>.</td></tr>
    <tr><td>"I <b>read</b> it."</td><td>She said she <b>had read</b> it.</td></tr>
    <tr><td>"I'<b>ll lend</b> it."</td><td>She said she <b>would lend</b> it.</td></tr>
    <tr><td>"I <b>can</b> help."</td><td>She said she <b>could</b> help.</td></tr></table>
    <p>Also change: <i>today → that day, tomorrow → the next day, yesterday → the day before, here → there, this → that</i>.</p>
    <p><b>say</b> vs <b>tell</b>: <i>She <u>said</u> (that)…</i> / <i>She <u>told me</u> (that)…</i> — tell needs a person.</p>`,
    form: [["say","said (to me) that..."],["tell","told + person + that..."]],
    ex: ["\"I'm tired.\" → She said she <u>was</u> tired.","\"We'll start tomorrow.\" → They said they <u>would</u> start <u>the next day</u>.","He <u>told me</u> he <u>had</u> never <u>read</u> Dickens.","She said the library <u>opens</u> at nine. (still true → no backshift needed)"],
    slip: [["She said me that she was busy.","She <b>told</b> me she was busy."],["He told that he was hungry.","He <b>said</b> that he was hungry."]],
    uz: "O'zlashtirma gapda zamon bir pog'ona orqaga suriladi: present → past, past → past perfect, will → would.",
    q: [
      ["\"I am reading.\" → She said she ___.",["is reading","was reading","has been reading","reads"],1,"Present continuous → past continuous."],
      ["\"I have lost my key.\" → He said he ___ his key.",["has lost","lost","had lost","was lost"],2,"Present perfect → past perfect."],
      ["She ___ me she would come.",["said","told","spoke","talked"],1,"tell + person."],
      ["\"I'll see you tomorrow.\" → He said he would see me ___.",["tomorrow","the next day","yesterday","the day before"],1,"tomorrow → the next day."]
    ]
  },
  {
    id: "reported-questions", t: "Reported Questions & Commands", lv: "B1–B2",
    sum: "asked if / whether, asked + to + verb.",
    body: `<p><b>Yes/No questions</b> → <i>asked if / whether</i> + statement word order:<br>"Do you like poetry?" → <i>She asked <u>if I liked</u> poetry.</i></p>
    <p><b>Wh- questions</b> → keep the question word, use <b>statement order</b> (no do/does/did):<br>"Where do you live?" → <i>He asked <u>where I lived</u>.</i> (✘ where did I live)</p>
    <p><b>Commands / requests</b> → <i>told / asked + person + (not) to + verb</i>:<br>"Don't touch the old books." → <i>The librarian <u>told us not to touch</u> the old books.</i></p>`,
    form: [["Yes/No","asked + if/whether + subject + verb"],["Wh-","asked + wh-word + subject + verb"],["Commands","told/asked + person + (not) to + verb"]],
    ex: ["She asked me <u>what I was reading</u>.","He wanted to know <u>whether I had finished</u> the essay.","The teacher <u>told us to read</u> chapter five.","Mum <u>asked me not to stay up</u> too late."],
    slip: [["She asked me where did I live.","She asked me where <b>I lived</b>."],["He told me don't be late.","He told me <b>not to be</b> late."]],
    uz: "O'zlashtirma so'roqda so'z tartibi darak gapdagidek bo'ladi (do/did ishlatilmaydi). Buyruq: told + kishi + (not) to + fe'l.",
    q: [
      ["\"Where is the library?\" → He asked me where ___.",["was the library","the library was","is the library","did the library be"],1,"Statement word order."],
      ["\"Do you read e-books?\" → She asked ___ I read e-books.",["that","if","what","do"],1,"Yes/No → if/whether."],
      ["\"Close the door.\" → She told me ___ the door.",["close","to close","closing","that close"],1,"told + person + to + verb."],
      ["\"Don't spoil the ending!\" → He asked me ___ the ending.",["don't spoil","not spoil","not to spoil","to not spoiling"],2,"asked + person + not to + verb."]
    ]
  },
  {
    id: "reporting-verbs", t: "Reporting Verbs", lv: "B2",
    sum: "suggest, admit, refuse, warn, accuse… and their patterns.",
    body: `<p>Instead of always using <i>said</i>, use precise reporting verbs. Each has its own pattern:</p>
    <table class="mini"><tr><td><b>+ to + verb</b></td><td>agree, refuse, offer, promise, threaten, decide</td></tr>
    <tr><td><b>+ person + to + verb</b></td><td>advise, warn, remind, encourage, persuade, invite, beg</td></tr>
    <tr><td><b>+ -ing</b></td><td>suggest, admit, deny, recommend</td></tr>
    <tr><td><b>+ preposition + -ing</b></td><td>apologise for, insist on, accuse sb of, blame sb for, congratulate sb on</td></tr>
    <tr><td><b>+ that</b></td><td>explain, claim, complain, suggest (that sb should)</td></tr></table>`,
    form: [["Example","She refused to lend me the book."]],
    ex: ["He <u>admitted reading</u> my diary.","She <u>reminded me to return</u> the books.","They <u>suggested meeting</u> at the café near the bookshop.","He <u>apologised for losing</u> my favourite novel.","She <u>accused</u> him <u>of copying</u> her essay."],
    slip: [["She suggested me to read it.","She suggested <b>(that) I read</b> it. / She suggested <b>reading</b> it."],["He denied to take it.","He denied <b>taking</b> it."]],
    uz: "Har bir fe'lning o'z qolipi bor: refuse to do, suggest doing, advise sb to do, apologise for doing.",
    q: [
      ["She refused ___ me her notes.",["giving","to give","give","that she give"],1,"refuse + to + verb."],
      ["He suggested ___ to the library.",["to go","going","go","us to go"],1,"suggest + -ing."],
      ["The teacher warned us ___ late.",["not being","not to be","don't be","to not being"],1,"warn + person + not to + verb."],
      ["She apologised ___ late.",["to be","for being","being","of being"],1,"apologise for + -ing."]
    ]
  }]
},
{
  n: 12, title: "Relative Clauses", sub: "Adding detail elegantly", lv: "B1–C1", color: "#2e3d6b",
  lessons: [
  {
    id: "defining-relative", t: "Defining Relative Clauses", lv: "B1",
    sum: "who, which, that, whose, where, when — essential information.",
    body: `<p>A <b>defining</b> relative clause tells us <b>which</b> person or thing we mean. No commas.</p>
    <ul><li><b>who / that</b> — people</li><li><b>which / that</b> — things</li><li><b>whose</b> — possession</li><li><b>where</b> — places, <b>when</b> — times</li></ul>
    <p>You can <b>omit</b> the pronoun when it is the <b>object</b>: <i>The book (that) I'm reading is brilliant.</i> But not when it's the subject: <i>The girl <u>who</u> won the prize…</i></p>`,
    form: [["Subject","The writer who wrote it..."],["Object (omit OK)","The book (that) I bought..."],["whose","The author whose book I love..."]],
    ex: ["She's the girl <u>who</u> reads a book a day.","This is the shop <u>where</u> I bought my first novel.","I know a writer <u>whose</u> books are banned in some countries.","The poem (<u>that</u>) we studied yesterday was by Navoi."],
    slip: [["The book who I read...","The book <b>which/that</b> I read..."],["The man which lives there...","The man <b>who</b> lives there..."]],
    uz: "Aniqlovchi ergash gap — kim yoki nima haqida gap ketayotganini aniqlaydi, vergulsiz. who — odamlar, which — narsalar, whose — egalik.",
    q: [
      ["The woman ___ wrote this novel is only 25.",["which","who","whose","where"],1,"Person, subject → who."],
      ["That's the café ___ we first met.",["which","where","when","who"],1,"Place → where."],
      ["He's the author ___ novels I collect.",["who","whose","which","that's"],1,"Possession → whose."],
      ["In which sentence can you omit the relative pronoun?",["The girl who sings is my sister.","The book that I read was long.","The man who called was rude.","The dog which bit me ran away."],1,"'that' is the object here → can be omitted."]
    ]
  },
  {
    id: "non-defining-relative", t: "Non-defining Relative Clauses", lv: "B2",
    sum: "Extra information, between commas — never 'that'.",
    body: `<p>A <b>non-defining</b> clause adds <b>extra</b> information. The sentence still makes sense without it. Use <b>commas</b>, and <b>never use <i>that</i></b>. You can't omit the pronoun.</p>
    <p><i>Jane Austen, <u>who</u> was born in 1775, wrote six novels.</i></p>
    <p><b>which</b> can refer to a <b>whole clause</b>: <i>She finished 100 books this year, <u>which</u> is amazing.</i></p>
    <p>With quantities: <i>I have five dictionaries, <u>two of which</u> are bilingual.</i> / <i>…friends, <u>most of whom</u>…</i></p>`,
    form: [["Pattern","Noun, who/which/whose..., rest of sentence."],["Whole clause","..., which is great."],["Quantity","some of which / all of whom"]],
    ex: ["Tashkent, <u>where</u> I grew up, has wonderful bookshops.","My best friend, <u>whose</u> mother is a librarian, lends me rare books.","She read the whole series in a week, <u>which</u> surprised everyone.","I bought ten books, <u>none of which</u> I've read yet!"],
    slip: [["My sister, that lives in Andijan, ...","My sister, <b>who</b> lives in Andijan, ..."],["He passed, what was great.","He passed, <b>which</b> was great."]],
    uz: "Qo'shimcha ma'lumot beruvchi ergash gap vergul bilan ajratiladi va unda 'that' ishlatilmaydi. 'which' butun gapga ham ishora qilishi mumkin.",
    q: [
      ["My laptop, ___ I bought last year, has stopped working.",["that","which","what","who"],1,"Non-defining → which (not that)."],
      ["She passed C1, ___ made her parents proud.",["that","what","which","who"],2,"which refers to the whole clause."],
      ["I have many cousins, most of ___ live abroad.",["who","whom","which","them"],1,"After a preposition/quantifier → whom."],
      ["Which needs commas?",["The book that I lost was rare.","My mother who is a doctor works nights.","The student who wins gets a prize.","Books that are old smell nice."],1,"You have only one mother → extra info → commas."]
    ]
  },
  {
    id: "reduced-relative", t: "Reduced Relative & Participle Clauses", lv: "C1",
    sum: "Shorter, more elegant sentences with -ing and -ed.",
    body: `<p>You can shorten relative clauses with participles:</p>
    <ul><li><b>Active → -ing:</b> <i>The girl <u>who is sitting</u> by the window</i> → <i>The girl <u>sitting</u> by the window</i></li>
    <li><b>Passive → V3:</b> <i>A novel <u>which was written</u> in 1890</i> → <i>A novel <u>written</u> in 1890</i></li>
    <li><b>to + verb</b> after <i>the first, the last, the only</i>: <i>She was the first <u>to finish</u> the test.</i></li></ul>
    <p>This style is excellent for C1 writing.</p>`,
    form: [["Active","noun + -ing"],["Passive","noun + V3"],["first/only","the first/only + to + verb"]],
    ex: ["Students <u>taking</u> the exam must bring ID.","The books <u>donated</u> by the school are in room 3.","Anyone <u>wishing</u> to join the club should email me.","She was the only one <u>to notice</u> the hidden clue."],
    slip: [["The book writing by Dickens...","The book <b>written</b> by Dickens..."]],
    uz: "Ergash gapni qisqartirish: faol ma'noda -ing, majhul ma'noda V3 ishlatiladi.",
    q: [
      ["The man ___ next to me was reading Kafka.",["sat","sitting","sits","was sitting"],1,"who was sitting → sitting."],
      ["Most of the books ___ in this shop are second-hand.",["selling","sold","sell","are sold"],1,"which are sold → sold (passive)."],
      ["She was the last person ___ the building.",["leaving","to leave","left","leaves"],1,"the last + to + verb."],
      ["A letter ___ in 1920 was found inside the book.",["writing","written","wrote","was written"],1,"which was written → written."]
    ]
  }]
}
);
