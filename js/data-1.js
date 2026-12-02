/* Inkwell — Chapters 1–6: Time & Tenses, Conditionals */
window.LIB = window.LIB || { chapters: [] };
LIB.chapters.push(
{
  n: 1, title: "The Present", sub: "What is true, what is happening", lv: "B1", color: "#7a2e2e",
  lessons: [
  {
    id: "present-simple", t: "Present Simple", lv: "B1",
    sum: "Facts, habits, routines and timetables.",
    body: `<p>Use the present simple for things that are <b>generally true</b>, for <b>habits</b>, and for <b>fixed timetables</b>.</p>
    <p>Remember the <b>-s</b> for he / she / it. In questions and negatives, the -s moves to <i>does</i>, and the main verb goes back to its base form.</p>`,
    form: [["+","I read / She reads"],["−","I don't read / She doesn't read"],["?","Do you read? / Does she read?"]],
    ex: ["She <u>reads</u> at least two novels a month.","The library <u>opens</u> at nine on Saturdays.","Water <u>boils</u> at 100°C.","<u>Does</u> she ever <u>re-read</u> books? — Yes, every winter."],
    slip: [["She don't like e-books.","She <b>doesn't</b> like e-books."],["Does he reads poetry?","Does he <b>read</b> poetry?"]],
    uz: "Doimiy holatlar, odatlar va jadvallar uchun. He/she/it bilan fe'lga -s qo'shiladi; so'roq va inkorda -s 'does'ga o'tadi.",
    q: [
      ["My sister ___ crime novels before bed.",["read","reads","is reading","reading"],1,"Habit + 'my sister' (she) → reads."],
      ["The bookshop ___ on Sundays.",["doesn't open","don't open","isn't open to","not opens"],0,"She/he/it negative → doesn't + base verb."],
      ["___ your brother like fantasy?",["Do","Is","Does","Has"],2,"Third person singular question → Does."],
      ["Which sentence is a timetable use?",["The train leaves at 7:40.","I'm leaving now.","I left at 7:40.","I've just left."],0,"Fixed schedules use the present simple."]
    ]
  },
  {
    id: "present-continuous", t: "Present Continuous", lv: "B1",
    sum: "Now, around now, temporary situations and changes.",
    body: `<p>Use <b>am / is / are + -ing</b> for actions in progress <b>now</b> or <b>around now</b>, for <b>temporary</b> situations, and for <b>changing</b> or developing situations.</p>
    <p>It also describes annoying habits with <i>always</i>: <i>He's always borrowing my books and never giving them back!</i></p>`,
    form: [["+","I'm reading / She's reading"],["−","She isn't reading"],["?","Is she reading?"]],
    ex: ["Shh — I'm <u>reading</u> the last chapter!","She's <u>staying</u> with her aunt this month (temporary).","More and more people <u>are listening</u> to audiobooks.","You're <u>always</u> <u>interrupting</u> me when I read!"],
    slip: [["I am read now.","I <b>am reading</b> now."],["Look! It rains.","Look! It<b>'s raining</b>."]],
    uz: "Hozir yoki shu kunlarda davom etayotgan, vaqtinchalik ish-harakatlar uchun: am/is/are + fe'l-ing.",
    q: [
      ["Be quiet, please. I ___ to finish this chapter.",["try","am trying","tried","have tried"],1,"Action in progress now."],
      ["Which shows a temporary situation?",["She works in a library.","She's working in a library this summer.","She worked in a library.","She work in a library."],1,"'This summer' → temporary → continuous."],
      ["Prices of books ___ every year.",["are rising","rises","is rise","rising"],0,"A changing situation → present continuous."],
      ["He's always ___ the ending! (annoying habit)",["spoil","spoils","spoiling","spoiled"],2,"always + continuous for annoying habits."]
    ]
  },
  {
    id: "stative-verbs", t: "State vs Action Verbs", lv: "B1",
    sum: "Why we say 'I know', never 'I'm knowing'.",
    body: `<p><b>State verbs</b> describe thoughts, feelings, possession and senses. They are not normally used in continuous forms.</p>
    <p>Common ones: <i>know, believe, understand, mean, like, love, hate, prefer, want, need, own, belong, seem, contain</i>.</p>
    <p>Some verbs have <b>two meanings</b>: <i>I <u>think</u> it's brilliant</i> (opinion = state) vs <i>I'm <u>thinking</u> about the plot</i> (mental activity). Also <i>have</i> (own vs eat/experience), <i>see</i> (understand vs meet), <i>taste/smell</i>.</p>`,
    form: [["State","I know / I love / It belongs to me"],["Action meaning","I'm having lunch / I'm seeing a friend tonight"]],
    ex: ["I <u>understand</u> the poem now.","This anthology <u>contains</u> forty short stories.","I'm <u>having</u> a reading party on Friday.","I <u>have</u> over three hundred books."],
    slip: [["I'm knowing the answer.","I <b>know</b> the answer."],["This book is belonging to me.","This book <b>belongs</b> to me."]],
    uz: "Holat fe'llari (know, love, want, belong...) odatda -ing shaklida ishlatilmaydi. 'Think', 'have', 'see' esa ma'nosiga qarab ikkala shaklda ham keladi.",
    q: [
      ["I ___ what you mean.",["am understanding","understand","understands","am understand"],1,"understand is a state verb."],
      ["We ___ dinner at the moment — can I call you back?",["have","are having","has","had"],1,"have = eat → action meaning → continuous OK."],
      ["Which sentence is correct?",["I'm wanting a new bookshelf.","I want a new bookshelf.","I wanting a new bookshelf.","I am want a new bookshelf."],1,"want is a state verb."],
      ["I ___ about joining a book club. (considering)",["think","am thinking","thinks","thought of"],1,"think = consider (mental activity) → continuous."]
    ]
  }]
},
{
  n: 2, title: "The Past", sub: "Stories, scenes and old habits", lv: "B1", color: "#2e4a7a",
  lessons: [
  {
    id: "past-simple", t: "Past Simple", lv: "B1",
    sum: "Finished actions at a finished time.",
    body: `<p>Use the past simple for <b>completed actions</b> at a <b>specific finished time</b> (yesterday, in 2019, when I was ten, last week).</p>
    <p>Regular verbs add <b>-ed</b>. Irregular verbs must be learned: <i>read → read (/red/), write → wrote, begin → began, buy → bought, find → found</i>.</p>
    <p>Questions and negatives use <i>did</i> + base verb.</p>`,
    form: [["+","She finished / She wrote"],["−","She didn't finish / She didn't write"],["?","Did she finish? / Did she write?"]],
    ex: ["Charlotte Brontë <u>published</u> <i>Jane Eyre</i> in 1847.","I <u>found</u> this edition in a second-hand shop last year.","<u>Did</u> you <u>finish</u> the book? — No, I <u>didn't</u>.","When I was twelve, I <u>read</u> my first long novel."],
    slip: [["Did you finished it?","Did you <b>finish</b> it?"],["I buyed a book.","I <b>bought</b> a book."]],
    uz: "O'tgan, tugagan vaqtdagi tugallangan ish-harakatlar uchun. So'roq/inkorda 'did' + fe'lning asosiy shakli.",
    q: [
      ["She ___ the whole series in one week last summer.",["reads","has read","read","was read"],2,"Finished time (last summer) → past simple."],
      ["We ___ to the book fair yesterday.",["didn't went","didn't go","not went","don't went"],1,"didn't + base verb."],
      ["When ___ Tolstoy write War and Peace?",["did","has","was","does"],0,"Finished past time question → did."],
      ["Past simple of 'begin':",["begun","beginned","began","begins"],2,"begin – began – begun."]
    ]
  },
  {
    id: "past-continuous", t: "Past Continuous", lv: "B1",
    sum: "Background scenes and interrupted actions.",
    body: `<p>Use <b>was / were + -ing</b> for an action <b>in progress</b> at a past moment, to set the <b>background</b> of a story, and for an action <b>interrupted</b> by another (past simple).</p>
    <p>Pattern: <i>I <u>was reading</u> when the lights <u>went</u> out.</i> Use <i>while</i> for two long actions at the same time.</p>`,
    form: [["+","I was reading / They were reading"],["−","He wasn't reading"],["?","Were you reading?"]],
    ex: ["At midnight I <u>was</u> still <u>reading</u>.","It <u>was raining</u>, and the old library <u>was</u> almost empty.","She <u>was reading</u> on the bus when she <u>missed</u> her stop.","<u>While</u> I <u>was reading</u>, my brother <u>was playing</u> games."],
    slip: [["When she called, I read. (meaning: in the middle of)","When she called, I <b>was reading</b>."],["They was waiting.","They <b>were</b> waiting."]],
    uz: "O'tmishdagi ma'lum paytda davom etayotgan ish (was/were + -ing). Ko'pincha boshqa qisqa ish (past simple) uni bo'lib qo'yadi.",
    q: [
      ["I ___ a novel when the phone rang.",["read","was reading","were reading","have read"],1,"Longer action interrupted → past continuous."],
      ["While she ___, her cat slept on her lap.",["was reading","read","is reading","reads"],0,"While + long action in progress."],
      ["What ___ you doing at 10 p.m. last night?",["was","did","were","are"],2,"you → were."],
      ["She ___ her keys while she was walking home.",["was losing","lost","were losing","loses"],1,"The short, completed action → past simple."]
    ]
  },
  {
    id: "used-to-would", t: "Used to & Would", lv: "B1–B2",
    sum: "Past habits and states that are no longer true.",
    body: `<p><b>used to + base verb</b> = past habits <b>and</b> past states that are not true now.</p>
    <p><b>would + base verb</b> = past <b>repeated actions</b> only (not states). It is common in nostalgic storytelling.</p>
    <p>✔ <i>I <u>used to have</u> a library card.</i> ✘ <i>I <u>would have</u> a library card</i> (state → not possible with would).</p>
    <p>Don't confuse with <b>be / get used to + -ing</b> (= be accustomed) — see Chapter 13.</p>`,
    form: [["+","I used to read comics."],["−","I didn't use to read poetry."],["?","Did you use to read a lot?"],["would","Every summer, Grandma would read to us."]],
    ex: ["I <u>used to</u> hide books under my pillow.","There <u>used to</u> be a bookshop on this corner.","On rainy evenings, my father <u>would</u> read us ghost stories.","I <u>didn't use to</u> like poetry, but now I love it."],
    slip: [["I didn't used to read.","I didn't <b>use</b> to read."],["I would live in Samarkand.","I <b>used to</b> live in Samarkand. (state)"]],
    uz: "'Used to' — o'tmishdagi, hozir mavjud bo'lmagan odat yoki holat. 'Would' faqat takrorlangan harakat uchun, holat uchun emas.",
    q: [
      ["I ___ be afraid of long books, but not anymore.",["would","used to","use to","was used to"],1,"Past state → used to (not would)."],
      ["___ you use to read fairy tales?",["Did","Do","Were","Would"],0,"Question: Did you use to...?"],
      ["Every night, my mother ___ tell us a story.",["would","was","use to","is used to"],0,"Repeated past action → would is possible."],
      ["Which is WRONG?",["I used to own a Kindle.","I would own a Kindle.","I didn't use to own a Kindle.","Did you use to own a Kindle?"],1,"'own' is a state → would is not possible."]
    ]
  }]
},
{
  n: 3, title: "Past Meets Present", sub: "The perfect tenses of now", lv: "B1", color: "#2e6b4f",
  lessons: [
  {
    id: "present-perfect", t: "Present Perfect Simple", lv: "B1",
    sum: "Past actions connected to now; life experience; results.",
    body: `<p><b>have / has + past participle</b>. Use it when the time is <b>not stated</b> or <b>not finished</b>, and the past connects to the present.</p>
    <ul><li><b>Experience:</b> <i>I've read all of Austen's novels.</i></li>
    <li><b>Result now:</b> <i>I've lost my bookmark</i> (I don't have it now).</li>
    <li><b>Unfinished time:</b> <i>I've read three books this month.</i></li>
    <li><b>Since/for</b> with states: <i>I've known her for years.</i></li></ul>
    <p>Signal words: <i>ever, never, just, already, yet, so far, recently, this week</i>. Never use it with a finished time like <i>yesterday</i> or <i>in 2020</i>.</p>`,
    form: [["+","She has read / They have finished"],["−","She hasn't read it yet."],["?","Have you ever read Dostoevsky?"]],
    ex: ["Have you <u>ever read</u> <i>Crime and Punishment</i>?","She's <u>just finished</u> her 100th book of the year!","I <u>haven't started</u> the new novel <u>yet</u>.","We've <u>been</u> friends <u>since</u> school."],
    slip: [["I have read it yesterday.","I <b>read</b> it yesterday."],["I know her since 2020.","I<b>'ve known</b> her since 2020."]],
    uz: "O'tmishdagi ish hozir bilan bog'liq bo'lsa yoki vaqt aniq aytilmasa: have/has + V3. 'Yesterday', 'last year' bilan ishlatilmaydi!",
    q: [
      ["I ___ this book three times.",["read","have read","am reading","had read"],1,"Life experience, no time given."],
      ["She ___ her library card yesterday.",["has lost","lost","have lost","loses"],1,"'Yesterday' = finished time → past simple."],
      ["Have you finished the essay ___?",["already","yet","just","since"],1,"yet in questions/negatives."],
      ["We ___ each other for ten years.",["know","knew","have known","are knowing"],2,"Unfinished period with a state verb → present perfect."]
    ]
  },
  {
    id: "present-perfect-continuous", t: "Present Perfect Continuous", lv: "B1–B2",
    sum: "Long activities up to now — and their visible effects.",
    body: `<p><b>have / has been + -ing</b>. Focus on the <b>activity and its duration</b>, often still continuing, or just stopped with a visible result.</p>
    <p><i>I've <u>been reading</u> for three hours</i> (duration). <i>Your eyes are red — have you <u>been crying</u> over that novel?</i> (visible result).</p>
    <p><b>Simple vs continuous:</b> simple = completed result / how many; continuous = activity / how long.<br><i>I've read 50 pages</i> vs <i>I've been reading all afternoon.</i></p>`,
    form: [["+","I've been reading for hours."],["−","She hasn't been sleeping well."],["?","How long have you been learning English?"]],
    ex: ["I've <u>been waiting</u> for this sequel for two years!","She's <u>been studying</u> for the CEFR exam since September.","How long have you <u>been reading</u> that book?","I've <u>read</u> four chapters. (result) / I've <u>been reading</u> all day. (activity)"],
    slip: [["I'm studying English for five years.","I<b>'ve been studying</b> English for five years."],["I've been knowing him for ages.","I<b>'ve known</b> him for ages. (state verb)"]],
    uz: "Hozirgacha davom etib kelayotgan uzoq ish-harakat va uning davomiyligi: have/has been + -ing. Nechta? → simple; Qancha vaqt? → continuous.",
    q: [
      ["I ___ for my exam all morning — I need a break.",["study","have studied","have been studying","studied"],2,"Duration of activity up to now."],
      ["She ___ three novels this week.",["has been reading","has read","is reading","reads"],1,"How many (completed result) → simple."],
      ["How long ___ English?",["are you learning","have you been learning","do you learn","did you learning"],1,"How long + up to now → PPC."],
      ["Your hands are dusty! ___ the old bookshelves?",["Have you been cleaning","Did you clean","Have you cleaned","Are you cleaning"],0,"Visible result of a recent activity."]
    ]
  },
  {
    id: "for-since-yet", t: "For, Since, Just, Already, Yet, Still", lv: "B1",
    sum: "The little words that come with perfect tenses.",
    body: `<ul><li><b>for</b> + a period: for two hours, for ages</li>
    <li><b>since</b> + a starting point: since Monday, since 2019, since I was a child</li>
    <li><b>just</b> = very recently (between have and V3)</li>
    <li><b>already</b> = sooner than expected (usually mid position)</li>
    <li><b>yet</b> = questions & negatives, end of sentence</li>
    <li><b>still</b> = continuing longer than expected: <i>I <u>still</u> haven't returned that book.</i></li></ul>`,
    form: [["for","for three weeks"],["since","since last spring"],["just/already","I've just / already finished."],["yet/still","I haven't finished yet. / I still haven't finished."]],
    ex: ["I've had this copy <u>for</u> six years.","She's lived in Tashkent <u>since</u> 2015.","I've <u>already</u> read the ending — sorry!","Has the new translation come out <u>yet</u>?"],
    slip: [["I've been here since two hours.","I've been here <b>for</b> two hours."],["I've yet finished.","I've <b>already</b> finished. / I haven't finished <b>yet</b>."]],
    uz: "for — davomiylik (2 soat davomida), since — boshlanish nuqtasi (dushanbadan beri). yet — so'roq/inkor oxirida.",
    q: [
      ["I've been a member of the book club ___ March.",["for","since","from","during"],1,"Starting point → since."],
      ["She has worked there ___ a long time.",["since","for","yet","ago"],1,"A period → for."],
      ["I haven't read the reviews ___.",["already","just","yet","still"],2,"Negative, end position → yet."],
      ["It's been a year and I ___ haven't returned his book!",["yet","still","already","just"],1,"still + negative = continuing longer than expected."]
    ]
  }]
},
{
  n: 4, title: "Further Back", sub: "The past before the past", lv: "B1–B2", color: "#6b4a2e",
  lessons: [
  {
    id: "past-perfect", t: "Past Perfect Simple", lv: "B1–B2",
    sum: "An earlier past action before another past moment.",
    body: `<p><b>had + past participle</b>. Use it to show that one past action happened <b>before</b> another past action or time.</p>
    <p><i>When I got to the shop, the last copy <u>had</u> already <u>sold</u>.</i> → First: sold. Then: I got there.</p>
    <p>Common with <i>after, before, when, by the time, already, never ... before</i>.</p>`,
    form: [["+","She had read it."],["−","I hadn't read it."],["?","Had you read it before?"]],
    ex: ["By the time the film came out, I <u>had</u> already <u>read</u> the book twice.","She realised she <u>had left</u> her novel on the train.","I <u>had never seen</u> such an old library before I visited Bukhara.","After she <u>had finished</u> the last page, she sat in silence."],
    slip: [["When I arrived, the lecture already started.","When I arrived, the lecture <b>had</b> already <b>started</b>."],["I had read it yesterday.","I <b>read</b> it yesterday. (no other past point)"]],
    uz: "O'tmishdagi boshqa ishdan OLDIN bo'lgan ish: had + V3. 'By the time', 'already', 'before' bilan ko'p ishlatiladi.",
    q: [
      ["When we arrived, the reading ___.",["already started","had already started","has already started","was already start"],1,"Earlier past action → past perfect."],
      ["She was upset because she ___ the ending online.",["had seen","has seen","sees","was seeing"],0,"Seeing the ending happened before being upset."],
      ["By 2020, he ___ ten novels.",["has written","had written","wrote","writes"],1,"By + past time → past perfect."],
      ["I ___ such a beautiful edition before.",["never saw","had never seen","have never see","never had seen"],1,"had + never + V3."]
    ]
  },
  {
    id: "past-perfect-continuous", t: "Past Perfect Continuous", lv: "B2",
    sum: "Duration up to a moment in the past.",
    body: `<p><b>had been + -ing</b>. Use it for a longer activity that continued <b>up to</b> a point in the past, often explaining a past situation.</p>
    <p><i>Her eyes were tired because she <u>had been reading</u> all night.</i></p>
    <p>It is the past version of the present perfect continuous.</p>`,
    form: [["+","I had been reading for hours."],["−","She hadn't been sleeping well."],["?","How long had you been waiting?"]],
    ex: ["I <u>had been waiting</u> for an hour when the author finally arrived.","She was exhausted — she <u>had been studying</u> since dawn.","They <u>had been writing</u> to each other for years before they met.","How long <u>had</u> you <u>been learning</u> English before you moved?"],
    slip: [["I was waiting for two hours when she came.","I <b>had been waiting</b> for two hours when she came."]],
    uz: "O'tmishdagi ma'lum paytgacha davom etgan uzoq ish: had been + -ing.",
    q: [
      ["I ___ for ages when the bus finally came.",["was waiting","had been waiting","have been waiting","waited"],1,"Duration up to a past moment."],
      ["Her voice was hoarse because she ___ aloud for hours.",["had been reading","has been reading","was read","reads"],0,"Explains a past situation."],
      ["How long ___ there before you got promoted?",["have you worked","had you been working","did you working","are you working"],1,"Duration before a past point."],
      ["Which tense is 'had been + -ing'?",["Past continuous","Past perfect continuous","Present perfect continuous","Past perfect simple"],1,"had been + -ing = past perfect continuous."]
    ]
  },
  {
    id: "narrative-tenses", t: "Narrative Tenses Together", lv: "B2",
    sum: "How storytellers mix all four past tenses.",
    body: `<p>Good stories combine four tenses:</p>
    <ul><li><b>Past simple</b> — the main events, in order.</li>
    <li><b>Past continuous</b> — the background scene.</li>
    <li><b>Past perfect</b> — earlier events (flashbacks).</li>
    <li><b>Past perfect continuous</b> — earlier long activities.</li></ul>
    <p><i>It <u>was snowing</u>. Mira <u>had been walking</u> for an hour and <u>had</u> almost <u>given up</u> when she <u>saw</u> a tiny bookshop. She <u>opened</u> the door...</i></p>
    <p>This is very useful for the CEFR writing and speaking parts — telling a story about yourself.</p>`,
    form: [["Main events","She opened the door."],["Background","Rain was falling."],["Flashback","She had dreamed of this place."],["Earlier duration","She had been searching for years."]],
    ex: ["The candles <u>were burning</u> low. Nobody <u>had noticed</u> the time.","When I <u>woke up</u>, the book <u>was</u> still lying open on my chest.","I <u>had been looking</u> for that edition for months, so I <u>bought</u> it at once."],
    slip: [["When I arrived, everyone left. (they left before)","When I arrived, everyone <b>had left</b>."]],
    uz: "Hikoyada: asosiy voqealar — past simple, fon — past continuous, avvalgi voqealar — past perfect.",
    q: [
      ["The sun ___ when we reached the old library. (background)",["set","was setting","had set","sets"],1,"Background scene → past continuous."],
      ["She ___ the letter, then she burst into tears.",["was reading","read","had been reading","reads"],1,"Sequence of main events → past simple."],
      ["I recognised him because I ___ his photo on the book cover.",["saw","had seen","was seeing","have seen"],1,"Earlier event → past perfect."],
      ["Which sentence shows background + main event?",["I read and I slept.","I was reading when I fell asleep.","I had read when I slept.","I read when I was falling asleep."],1,"Background (was reading) + event (fell asleep)."]
    ]
  }]
},
{
  n: 5, title: "The Future", sub: "Plans, predictions and promises", lv: "B1–B2", color: "#4a2e6b",
  lessons: [
  {
    id: "future-forms", t: "Will, Going To, Present for Future", lv: "B1",
    sum: "Choosing the right future form.",
    body: `<ul><li><b>will</b> — instant decisions, promises, offers, predictions based on opinion: <i>I'<u>ll</u> lend you my copy. I think you'<u>ll</u> love it.</i></li>
    <li><b>going to</b> — intentions/plans already decided, and predictions based on <b>evidence</b>: <i>Look at those clouds — it'<u>s going to</u> rain.</i></li>
    <li><b>Present continuous</b> — fixed arrangements (with people, times): <i>I'<u>m meeting</u> my tutor at 4.</i></li>
    <li><b>Present simple</b> — timetables: <i>The exam <u>starts</u> at 9.</i></li></ul>`,
    form: [["will","I'll help you."],["going to","I'm going to read more classics."],["Pres. cont.","We're visiting the book fair on Saturday."],["Pres. simple","The train leaves at 6."]],
    ex: ["This year I'<u>m going to</u> read fifty books. (plan)","Wait — I'<u>ll</u> get you a pen. (instant decision)","She'<u>s taking</u> the CEFR exam in spring. (arrangement)","Careful! That pile of books <u>is going to</u> fall!"],
    slip: [["I will meet Aziza tomorrow at 5 — we arranged it.","I<b>'m meeting</b> Aziza tomorrow at 5."],["The phone is ringing. I'm going to answer it.","The phone's ringing. I<b>'ll</b> answer it. (instant decision)"]],
    uz: "will — shu zahoti qaror, va'da; going to — oldindan reja yoki dalilga asoslangan taxmin; present continuous — kelishilgan uchrashuvlar.",
    q: [
      ["'I've got no pen.' — 'Don't worry, I ___ you mine.'",["lend","'ll lend","'m going to lend","'m lending"],1,"Instant decision/offer → will."],
      ["I ___ study literature at university. I decided last year.",["will","'m going to","'ll be","shall"],1,"Prior intention → going to."],
      ["We ___ our teacher at 3 p.m. tomorrow — it's arranged.",["'re meeting","meet","will meet maybe","are meet"],0,"Arrangement → present continuous."],
      ["Look at the sky! It ___ snow.",["will","is going to","snows","is snowing to"],1,"Evidence-based prediction → going to."]
    ]
  },
  {
    id: "future-continuous-perfect", t: "Future Continuous & Future Perfect", lv: "B2",
    sum: "In progress at a future time / completed by a future time.",
    body: `<p><b>Future continuous: will be + -ing</b> — an action <b>in progress</b> at a time in the future. <i>This time tomorrow I'<u>ll be sitting</u> my exam.</i></p>
    <p><b>Future perfect: will have + V3</b> — an action <b>completed before</b> a future time. Often with <i>by</i>. <i>By June, I'<u>ll have read</u> 30 books.</i></p>
    <p><b>Future perfect continuous: will have been + -ing</b> — duration up to a future point. <i>By May, I'<u>ll have been studying</u> English for six years.</i></p>`,
    form: [["Fut. cont.","At 8 tonight I'll be reading."],["Fut. perfect","By Friday I'll have finished."],["Fut. perf. cont.","By 2027 she'll have been writing for ten years."]],
    ex: ["Don't call at nine — I'<u>ll be reading</u> to my little cousin.","By the end of spring, she'<u>ll have covered</u> every chapter in this library.","Will you <u>be using</u> your copy this weekend? Could I borrow it? (polite question)","Next month, I'<u>ll have been learning</u> English for ten years."],
    slip: [["By Friday I will finish the book.","By Friday I <b>will have finished</b> the book."]],
    uz: "will be + -ing — kelajakda ma'lum paytda davom etayotgan ish. will have + V3 — kelajakdagi paytgacha tugagan ish ('by' bilan).",
    q: [
      ["This time next week, I ___ on a beach with a book.",["'ll lie","'ll be lying","'ll have lain","lie"],1,"In progress at a future time."],
      ["By the time you arrive, I ___ the cake.",["'ll be baking","'ll have baked","bake","'m baking"],1,"Completed before a future point."],
      ["By March, she ___ for the exam for six months.",["will have been preparing","will prepare","is preparing","prepares"],0,"Duration up to a future point."],
      ["___ you be using the laptop tonight? (polite)",["Will","Are","Do","Have"],0,"Will you be + -ing = polite question about plans."]
    ]
  },
  {
    id: "future-in-past", t: "Future in the Past & Time Clauses", lv: "B2",
    sum: "was going to / would — and no 'will' after when, until, as soon as.",
    body: `<p><b>Future in the past</b> — talking about what was in the future from a past viewpoint:</p>
    <ul><li><i>I <u>was going to</u> read it, but I didn't have time.</i> (plan that didn't happen)</li>
    <li><i>She knew she <u>would</u> love the book.</i></li></ul>
    <p><b>Future time clauses:</b> after <i>when, as soon as, until, before, after, once, if</i>, use a <b>present</b> tense for the future, not <i>will</i>.</p>
    <p><i>I'll call you <u>when I finish</u></i> (✘ when I will finish). <i>I'll lend it to you <u>once I've read</u> it.</i></p>`,
    form: [["Fut. in past","I was going to... / She said she would..."],["Time clause","as soon as + present simple / present perfect"]],
    ex: ["I <u>was going to</u> start the novel last night, but I fell asleep.","He promised he <u>would</u> return the book by Friday.","<u>As soon as</u> I <u>get</u> my results, I'll tell you.","Don't open it <u>until</u> you'<u>ve finished</u> the first one."],
    slip: [["When I will see her, I'll tell her.","When I <b>see</b> her, I'll tell her."],["I'll wait until he will come.","I'll wait until he <b>comes</b>."]],
    uz: "when, until, as soon as, before, after dan keyin kelajak uchun 'will' emas, hozirgi zamon ishlatiladi.",
    q: [
      ["I'll text you as soon as I ___ home.",["will get","get","got","am going to get"],1,"Time clause → present simple."],
      ["I ___ call you, but my phone died.",["was going to","am going to","will","going to"],0,"Plan in the past that didn't happen."],
      ["She said she ___ help me with the essay.",["will","would","is going","shall"],1,"Reported future from the past → would."],
      ["You can borrow it after I ___ it.",["will finish","'ll have finished","'ve finished","finishing"],2,"Time clause → present perfect for completion."]
    ]
  }]
},
{
  n: 6, title: "Conditionals", sub: "Real worlds and imagined ones", lv: "B1–B2", color: "#2e6b6b",
  lessons: [
  {
    id: "zero-first", t: "Zero & First Conditional", lv: "B1",
    sum: "General truths and real future possibilities.",
    body: `<p><b>Zero:</b> <i>If + present, present</i> — always true. <i>If you <u>heat</u> ice, it <u>melts</u>.</i></p>
    <p><b>First:</b> <i>If + present, will + verb</i> — real, possible future. <i>If I <u>pass</u> the exam, I'<u>ll buy</u> myself ten new books.</i></p>
    <p>The if-clause can come second (no comma): <i>I'll buy ten new books if I pass.</i></p>
    <p>You can use modals and imperatives too: <i>If you see her, <u>tell</u> her. If you're free, you <u>can</u> come.</i></p>`,
    form: [["Zero","If + present simple, present simple"],["First","If + present simple, will / can / imperative"]],
    ex: ["If I <u>read</u> before bed, I <u>sleep</u> better.","If it <u>rains</u> tomorrow, we'<u>ll stay</u> in and read.","If you <u>finish</u> this chapter, you'<u>ll understand</u> the twist.","If you <u>see</u> a copy, <u>buy</u> it for me!"],
    slip: [["If it will rain, I'll stay home.","If it <b>rains</b>, I'll stay home."]],
    uz: "Zero — doim to'g'ri bo'lgan holatlar. First — kelajakda real ehtimol: If + present, will + fe'l. If qismida 'will' ishlatilmaydi!",
    q: [
      ["If you ___ water to 100°C, it boils.",["heat","will heat","heated","would heat"],0,"Zero conditional: present + present."],
      ["If she ___ early, she'll catch the train.",["will leave","leaves","left","would leave"],1,"First conditional if-clause → present."],
      ["If I find the book, I ___ it to you.",["give","would give","'ll give","gave"],2,"Result in first conditional → will."],
      ["Which is correct?",["If you will need help, call me.","If you need help, call me.","If you needed help, call me tomorrow.","If you need help, you called me."],1,"If + present, imperative."]
    ]
  },
  {
    id: "second-conditional", t: "Second Conditional", lv: "B1–B2",
    sum: "Imaginary or unlikely present / future situations.",
    body: `<p><i>If + past simple, would + verb</i>. The past form shows the situation is <b>unreal</b> or <b>unlikely</b>, not that it's in the past.</p>
    <p><i>If I <u>had</u> a bigger room, I <u>would build</u> a wall of bookshelves.</i> (I don't have a bigger room.)</p>
    <p>With <i>be</i>, <b>were</b> is preferred for all persons in formal English: <i>If I <u>were</u> you, I'd start with the classics.</i></p>
    <p>You can use <i>could / might</i> instead of would.</p>`,
    form: [["Pattern","If + past simple, would / could / might + verb"],["Advice","If I were you, I'd..."]],
    ex: ["If I <u>lived</u> in London, I'<u>d spend</u> every weekend in bookshops.","If I <u>were</u> you, I'<u>d read</u> the book before the film.","What <u>would</u> you <u>do</u> if you <u>found</u> a secret door in a library?","If she <u>had</u> more time, she <u>could</u> read even more."],
    slip: [["If I would have money, I would buy it.","If I <b>had</b> money, I would buy it."],["If I was you... (informal)","If I <b>were</b> you... (preferred)"]],
    uz: "Hozirgi/kelajakdagi xayoliy holat: If + past simple, would + fe'l. 'If I were you' — maslahat berish uchun.",
    q: [
      ["If I ___ a million dollars, I'd open a library.",["have","had","would have","will have"],1,"Unreal present → past simple."],
      ["If I were you, I ___ that book first.",["will read","would read","read","am reading"],1,"Advice: If I were you, I'd..."],
      ["What would you do if you ___ your favourite author?",["meet","met","will meet","would meet"],1,"Imaginary situation → past simple."],
      ["Which is the most formal/correct?",["If he was here...","If he were here...","If he is here, he would...","If he would be here..."],1,"were for all persons in unreal conditionals."]
    ]
  },
  {
    id: "third-mixed", t: "Third & Mixed Conditionals", lv: "B2",
    sum: "Imagining a different past — and its present results.",
    body: `<p><b>Third:</b> <i>If + past perfect, would have + V3</i> — imagining a <b>different past</b>, often regret. <i>If I <u>had started</u> earlier, I <u>would have finished</u> the book.</i></p>
    <p><b>Mixed (past → present):</b> <i>If + past perfect, would + verb</i>. <i>If I <u>hadn't stayed</u> up reading, I <u>wouldn't be</u> so tired now.</i></p>
    <p><b>Mixed (present → past):</b> <i>If + past simple, would have + V3</i>. <i>If I <u>were</u> braver, I <u>would have spoken</u> to the author.</i></p>`,
    form: [["Third","If + had + V3, would have + V3"],["Mixed A","If + had + V3, would + verb (now)"],["Mixed B","If + past simple (always), would have + V3"]],
    ex: ["If she <u>hadn't missed</u> the bus, she <u>would have met</u> the author.","If I'<u>d known</u> it was so sad, I <u>wouldn't have read</u> it on the bus!","If I <u>had learned</u> French as a child, I <u>could read</u> Hugo in the original now.","If I <u>weren't</u> so shy, I <u>would have asked</u> for her autograph."],
    slip: [["If I would have known, I would have come.","If I <b>had known</b>, I would have come."],["If I had studied, I would pass. (yesterday's exam)","If I had studied, I <b>would have passed</b>."]],
    uz: "Third — o'tmishni boshqacha tasavvur qilish (afsus): If + had V3, would have V3. Mixed — o'tmish sababi, hozirgi natija.",
    q: [
      ["If I ___ harder, I would have passed.",["studied","had studied","would study","have studied"],1,"Third conditional if-clause → past perfect."],
      ["If she had taken the job, she ___ in Paris now.",["would live","would have lived","lives","had lived"],0,"Past condition, present result → mixed."],
      ["We ___ lost if we had taken a map.",["wouldn't get","wouldn't have got","didn't get","won't get"],1,"Third conditional result."],
      ["If I ___ so afraid of heights (I still am!), I would have climbed the tower with you.",["am not","weren't","won't be","wouldn't be"],1,"Permanent present state → past result (mixed)."]
    ]
  },
  {
    id: "conditional-alternatives", t: "Unless, Provided, In Case…", lv: "B2",
    sum: "Other words that work like 'if'.",
    body: `<ul><li><b>unless</b> = if not: <i>You won't pass <u>unless</u> you practise.</i></li>
    <li><b>provided / providing (that), as long as</b> = only if: <i>You can borrow it <u>as long as</u> you return it.</i></li>
    <li><b>in case</b> = as a precaution (NOT = if): <i>Take a book <u>in case</u> the train is late.</i></li>
    <li><b>otherwise</b> = if not: <i>Hurry, <u>otherwise</u> we'll miss the start.</i></li>
    <li><b>Suppose / Imagine</b>: <i><u>Suppose</u> you could meet any writer — who would it be?</i></li></ul>`,
    form: [["unless","= if ... not"],["as long as","= only on condition that"],["in case","= because it might happen"]],
    ex: ["I won't lend it <u>unless</u> you promise to be careful.","You can stay up late <u>provided</u> you finish your homework.","I always carry a paperback <u>in case</u> I have to wait somewhere.","<u>Suppose</u> you lost all your books — what would you do?"],
    slip: [["Unless you don't study, you'll fail.","<b>Unless</b> you study, you'll fail."],["Take an umbrella if it rains. (precaution)","Take an umbrella <b>in case</b> it rains."]],
    uz: "unless = if not; as long as / provided = faqat ... sharti bilan; in case = ehtiyot uchun.",
    q: [
      ["You won't improve ___ you read every day.",["if","unless","in case","provided"],1,"unless = if not."],
      ["Take some snacks ___ we get hungry on the way.",["if","unless","in case","as long as"],2,"Precaution → in case."],
      ["You can borrow my notes ___ you give them back tomorrow.",["unless","in case","as long as","otherwise"],2,"Condition → as long as."],
      ["Leave now, ___ you'll be late.",["unless","otherwise","provided","in case"],1,"otherwise = if not."]
    ]
  }]
}
);
