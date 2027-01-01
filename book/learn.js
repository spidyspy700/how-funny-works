/* The lesson: how to build a joke. One joke explains all seven steps, and nothing else gets in its way.
   Then the reader goes through the same steps with a second joke, choosing each line. Nobody has to write.
   Parts: 0 how a joke works, 1-7 the steps on our joke, 8-14 the same steps on the reader's joke, 15 all of it on one page.
   Both jokes are in the language the reader chose. Loads after build.js and uses its example jokes. Tests: tests/learn.test.js */
const LEARN = (() => {
  const { la, EX, CH, hit } = BUILD, Q = BUILD.STEPS;
  const STEPS = [
    { why: ["A joke needs <b>something that's wrong</b>. When everything is fine, there's nothing to laugh at.", "So start with <b>one person and one habit</b> that annoys you. <b>Keep it small</b>, so that everybody can picture it."],
      keep: "One person, one habit, and something wrong with it.", mr: "एक माणूस, एक सवय, आणि त्यात काहीतरी चुकतंय.",
      try: {
        en: { q: "Which one is the best start for a joke?", o: [["People are so lazy these days.", "This is too wide. Nobody can picture \"people\"."], ["My flatmate never washes the dishes.", "One person and one habit. We can picture the sink already.", 1], ["My flatmate and I get on very well.", "Nothing is wrong here, so there's nothing to joke about."]] },
        mr: { q: "यातली विनोदाची सर्वांत चांगली सुरुवात कोणती?", o: [["आजकाल कोणी व्यायामच करत नाही.", "विषय फार मोठा आहे. कोणीच डोळ्यांसमोर येत नाही."], ["दाद्याची तब्येत छान आहे.", "यात काही चुकतच नाही, मग हसायचं कशाला?"], ["दाद्या जिमच्या नुसत्या गप्पा मारतो.", "एक माणूस, एक सवय. दाद्या लगेच डोळ्यांसमोर येतो.", 1]] } } },
    { why: ["If you begin with your complaint, people know what's coming. So hide it. Say something that <b>sounds like the opposite</b>.", "But don't lie. The sentence must <b>still be true at the end</b>, in another way. This sentence is called <b>the opening</b>."],
      keep: "Hide your complaint, but don't say anything false.", mr: "तक्रार लपव, पण खोटं बोलू नकोस.",
      try: {
        en: { q: "My flatmate never washes the dishes. Which opening hides that, and could still be true?", o: [["My flatmate is very careful with the dishes.", "It sounds like praise, and it can still turn out to be true in another way.", 1], ["My flatmate is so lazy about the dishes.", "This is the complaint itself. There's nothing left to surprise us with."], ["My flatmate washes the dishes every night.", "This is the opposite, but it's simply false. No ending can make it true."]] },
        mr: { q: "दाद्या नुसत्या गप्पा मारतो. हे लपवणारं, तरीही खरं असणारं वाक्य कोणतं?", o: [["दाद्या जिमला जाऊन काहीच करत नाही.", "ही तर तक्रारच झाली. पुढे काय येणार ते सगळ्यांना कळलं."], ["दाद्याने जिममध्ये दहा किलो कमी केले.", "हे कौतुक वाटतं. आणि दुसऱ्या अर्थाने ते खरंही ठरू शकतं.", 1], ["दाद्या जिमचा चॅम्पियन झाला.", "हे उलट आहे, पण साफ खोटं आहे. कुठलाच शेवट ते खरं करू शकत नाही."]] } } },
    { why: ["When people hear your opening, they <b>add things that you never said</b>. They don't notice that they're doing it.", "You have to notice. Ask yourself: <b>what does nearly everybody picture first?</b>"],
      keep: "Know the first thing that people will picture.", mr: "लोकांच्या डोळ्यांसमोर पहिल्यांदा काय येईल, ते ओळख.",
      try: {
        en: { q: "\"My flatmate is very careful with the dishes.\" What does nearly everybody picture?", o: [["He never goes near them.", "Almost nobody thinks of this first. That's why it will make a good ending."], ["He bought expensive dishes.", "It's possible, but it isn't the first thing people think of."], ["He washes them very gently.", "Yes. But the sentence never says that he washes them. We added that ourselves.", 1]] },
        mr: { q: "'दाद्याने जिममध्ये दहा किलो कमी केले.' हे ऐकून जवळजवळ सगळ्यांना काय वाटेल?", o: [["त्याचं वजन कमी झालं.", "हो. पण 'त्याचं वजन' असं वाक्यात कुठेच नाही. ते आपणच जोडलं.", 1], ["त्याने जिमची फी कमी करून घेतली.", "असं कोणाच्या मनात लगेच येत नाही."], ["त्याने हलका डंबेल घेतला.", "हे पहिल्यांदा सुचत नाही. म्हणूनच ते शेवटासाठी चांगलं आहे."]] } } },
    { why: ["Now find <b>what made them picture that</b>. This is the hardest step.", "Look for one of two things. It may be <b>a word with two meanings</b>. Or it may be <b>something that you left out</b>, such as who, when, why or how."],
      keep: "Find the word, or the missing detail, that made them picture it.", mr: "कुठल्या शब्दामुळे, किंवा काय न सांगितल्यामुळे तसं वाटलं, ते शोध.",
      try: {
        en: { q: "\"My flatmate is very careful with the dishes.\" What made us picture him washing them?", o: [["The word \"flatmate\".", "A flatmate is just a flatmate. This word has no second meaning."], ["The opening doesn't say how he is careful.", "Yes. You can be careful with a plate by washing it gently, or by never touching it.", 1], ["The opening doesn't say how many dishes there are.", "That's true, but the number doesn't change the picture."]] },
        mr: { q: "'दाद्याने जिममध्ये दहा किलो कमी केले.' त्याचं वजन कमी झालं, असं आपल्याला का वाटलं?", o: [["'जिम' या शब्दामुळे.", "जिम म्हणजे जिमच. या शब्दाला दुसरा अर्थ नाही."], ["कधी कमी केले, ते सांगितलं नाही म्हणून.", "खरं आहे, पण त्याने चित्र बदलत नाही."], ["दहा किलो कशाचे, ते सांगितलं नाही म्हणून.", "बरोबर. दाद्याचे दहा किलो, की डंबेलचे? विनोद इथेच वळतो.", 1]] } } },
    { why: ["Take that word or missing detail, and <b>look for another meaning</b>. Think of several, because the first one is rarely the best.", "The right one does two jobs. It <b>fits your opening</b>, and it <b>brings back what annoyed you</b> in step 1."],
      keep: "The other meaning must fit your opening.", mr: "दुसरा अर्थ सुरुवातीच्या वाक्यात बसला पाहिजे.",
      try: {
        en: { q: "\"My flatmate is very careful with the dishes.\" Which other meaning fits this, and also brings back our complaint?", o: [["He's careful never to touch them.", "It fits \"very careful\", and it's exactly what annoys us about him.", 1], ["He wears gloves when he washes them.", "This is still the first picture. He's washing them."], ["He's afraid of the dark.", "It's a surprise, but it has nothing to do with the dishes."]] },
        mr: { q: "'दाद्याने जिममध्ये दहा किलो कमी केले.' कुठला दुसरा अर्थ इथे बसतो, आणि आपली तक्रारही परत आणतो?", o: [["त्याने भात आणि गोड खाणं सोडलं.", "हे अजून पहिलंच चित्र आहे. त्याचं वजन कमी झालं."], ["तो आता दहा किलोने हलका डंबेल उचलतो.", "'दहा किलो कमी केले' हे खरं राहतं, आणि तो नुसत्या गप्पा मारतो हेही कळतं.", 1], ["जिमची वीज तीन दिवस गेली होती.", "धक्का बसतो, पण दहा किलोशी याचा काही संबंध नाही."]] } } },
    { why: ["Don't explain the other meaning. <b>Show one small thing that proves it</b>, and let people work out the rest.", "Keep it short. Put the surprise at <b>the very end</b>, and then stop talking."],
      keep: "Show it, keep it short, and stop.", mr: "समजावू नकोस. छोटं बोल आणि थांब.",
      try: {
        en: { q: "\"My flatmate is very careful with the dishes.\" Which ending is best?", o: [["What I mean is that he never washes them.", "This explains the joke. We wanted to work that out ourselves."], ["He hasn't touched one in two years, but that's how he is, so what can I do?", "The surprise comes early, and then the sentence keeps going."], ["In two years he hasn't touched one.", "It's short, it shows us one fact, and the surprise comes last.", 1]] },
        mr: { q: "'दाद्याने जिममध्ये दहा किलो कमी केले.' यातला सर्वांत चांगला शेवट कोणता?", o: [["आधी वीसचा डंबेल उचलायचा, आता दहाचा.", "छोटं आहे, आणि खरी गोष्ट अगदी शेवटच्या शब्दात कळते.", 1], ["म्हणजे त्याचं नाही, डंबेलचं वजन कमी केलं.", "हे समजावणं झालं. ते आपल्याला स्वतः ओळखायचं होतं."], ["आता दहाचा डंबेल उचलतो, आधी वीसचा उचलायचा, पण जाऊ दे, तो तसाच आहे.", "गंमत आधीच येऊन गेली, आणि वाक्य चालूच राहिलं."]] } } },
    { why: ["People already know the person and the habit, so you don't need a new opening. Add one line that <b>goes a little further</b>.", "You can stop without it, but this line often gets the bigger laugh."],
      keep: "Same person, same habit, one step further.", mr: "तोच माणूस, तीच सवय, एक पाऊल पुढे.",
      try: {
        en: { q: "\"In two years he hasn't touched one.\" Which line goes one step further?", o: [["My other flatmate plays the guitar.", "This is a new person and a new subject. We'd have to start again."], ["He says that's how they break.", "Same man, same dishes, and now he has an excuse for it.", 1], ["He really never washes them.", "We know that already. It doesn't go any further."]] },
        mr: { q: "'आधी वीसचा डंबेल उचलायचा, आता दहाचा.' यानंतर एक पाऊल पुढे जाणारं वाक्य कोणतं?", o: [["त्याचा भाऊ क्रिकेट खेळतो.", "हा नवा माणूस आणि नवा विषय. पुन्हा पहिल्यापासून सुरुवात करावी लागेल."], ["म्हणजे तो व्यायाम करत नाही.", "हे आपल्याला आधीच कळलंय. वाक्य पुढे जात नाही."], ["पुढच्या महिन्यात नुसता टॉवेल.", "तोच माणूस, तीच सवय, एक पाऊल पुढे. आता तो फक्त टॉवेल उचलणार.", 1]] } } },
  ];
  /* The same steps on a third joke, for chapters 2 to 8. AGAIN[step][language]; every wrong answer is a mistake that beginners make. */
  const say2 = "\"My cousin is a wonderful listener.\" ", say3 = "'पिंट्या पार्टीला बरोबर आठ वाजता आला.' ";
  const AGAIN = [
    { en: { q: "Which one is the best start for a joke?", o: [["Everybody at home talks too much.", "This is too wide. Nobody can picture \"everybody\"."], ["My cousin only talks about himself.", "One person, one habit, and something wrong with it.", 1], ["My cousin often talks at dinner.", "We can picture him, but nothing is wrong yet."]] },
      mr: { q: "यातली विनोदाची सर्वांत चांगली सुरुवात कोणती?", o: [["पिंट्या नेहमी उशिरा येतो.", "एक माणूस, एक सवय, आणि त्यात काहीतरी चुकतंय.", 1], ["लोकांना वेळेची किंमतच नाही.", "विषय फार मोठा आहे. कोणीच डोळ्यांसमोर येत नाही."], ["पिंट्या ऑफिसला बसने जातो.", "पिंट्या दिसतो, पण यात काही चुकत नाही."]] } },
    { en: { q: "My cousin only talks about himself. Which opening hides that, and could still be true?", o: [["My cousin is a terrible listener.", "This is the complaint in other words. There's nothing left to surprise us with."], ["My cousin never talks about himself.", "This is the opposite, but it's simply false. No ending can make it true."], ["My cousin is a wonderful listener.", "It sounds like praise, and it can still turn out to be true in another way.", 1]] },
      mr: { q: "पिंट्या नेहमी उशिरा येतो. हे लपवणारं, तरीही खरं असणारं वाक्य कोणतं?", o: [["पिंट्या आयुष्यात कधीच उशिरा आला नाही.", "हे उलट आहे, पण साफ खोटं आहे. कुठलाच शेवट ते खरं करू शकत नाही."], ["पिंट्या पार्टीला बरोबर आठ वाजता आला.", "हे कौतुक वाटतं. आणि दुसऱ्या अर्थाने ते खरंही ठरू शकतं.", 1], ["पिंट्या पार्टीला परत एकदा उशिरा आला.", "ही तर तक्रारच झाली. पुढे काय येणार, ते सगळ्यांना कळलं."]] } },
    { en: { q: say2 + "What does nearly everybody picture?", o: [["He listens to other people.", "Yes. But the sentence never says who he listens to. We added that ourselves.", 1], ["He listens to good music.", "It's possible, but it isn't the first thing people think of."], ["He listens only to himself.", "Almost nobody thinks of this first. That's why it will make a good ending."]] },
      mr: { q: say3 + "हे ऐकून जवळजवळ सगळ्यांना काय वाटेल?", o: [["पार्टी काल संपली होती.", "हे पहिल्यांदा सुचत नाही. म्हणूनच ते शेवटासाठी चांगलं आहे."], ["पार्टी त्याच्याच घरी होती.", "असं असू शकतं, पण ते कोणाच्या मनात लगेच येत नाही."], ["पिंट्या अगदी वेळेवर आला.", "हो. पण 'वेळेवर' असं वाक्यात कुठेच नाही. ते आपणच जोडलं.", 1]] } },
    { en: { q: say2 + "What made us picture him listening to other people?", o: [["The opening never says how old he is.", "That's true, but his age doesn't change the picture."], ["The word \"cousin\" has two different meanings.", "A cousin is just a cousin. This word has no second meaning."], ["The opening never says who he listens to.", "Yes. We guessed who, and we guessed the usual answer.", 1]] },
      mr: { q: say3 + "तो वेळेवर आला, असं आपल्याला का वाटलं?", o: [["पार्टी कुठे होती, ते सांगितलं नाही म्हणून.", "खरं आहे, पण जागा बदलली तरी चित्र बदलत नाही."], ["पार्टी कोणत्या दिवशी होती, ते सांगितलं नाही म्हणून.", "बरोबर. पार्टी आजच असेल, असं आपणच ठरवलं.", 1], ["'पार्टी' या शब्दाला दोन अर्थ आहेत म्हणून.", "इथे पार्टी म्हणजे पार्टीच. या शब्दामुळे चित्र बदलत नाही."]] } },
    { en: { q: say2 + "Which other meaning fits this, and also brings back our complaint?", o: [["He's listening to his friends.", "This is still the first picture. He's listening to other people."], ["He's listening to himself.", "It fits \"a wonderful listener\", and it's exactly what annoys us about him.", 1], ["He's learning to drive.", "It's a surprise, but it has nothing to do with listening."]] },
      mr: { q: say3 + "कुठला दुसरा अर्थ इथे बसतो, आणि आपली तक्रारही परत आणतो?", o: [["पार्टी त्या दिवशी नव्हतीच.", "'बरोबर आठ वाजता' हे खरं राहतं, आणि तो उशिरा आला हेही कळतं.", 1], ["पिंट्या ठरल्या वेळी पोचला.", "हे अजून पहिलंच चित्र आहे. तो वेळेवर आला."], ["पिंट्याने नवा शर्ट घातला.", "यात धक्का नाही, आणि उशिराशी याचा काही संबंध नाही."]] } },
    { en: { q: say2 + "Which ending is best?", o: [["He can spend three hours listening to himself.", "It shows us one fact, and the surprise is the very last word.", 1], ["What I mean is, he only hears himself.", "This explains the joke. We wanted to work that out ourselves."], ["He listens to himself, sometimes for three hours.", "The surprise comes early, and then the sentence keeps going."]] },
      mr: { q: say3 + "यातला सर्वांत चांगला शेवट कोणता?", o: [["म्हणजे तो उशिराच आला.", "हे समजावणं झालं. ते आपल्याला स्वतः ओळखायचं होतं."], ["पार्टी काल होती.", "तीनच शब्द, आणि सगळं चित्र बदललं.", 1], ["काल पार्टी होती, असं ऐकलं मी.", "गंमत आधीच येऊन गेली, आणि वाक्य चालूच राहिलं."]] } },
    { en: { q: "\"He can spend three hours listening to himself.\" Which line goes one step further?", o: [["He really does like his own voice.", "We know that already. It doesn't go any further."], ["At the end he thanked himself for coming.", "Same man, same habit, one step further. Now he's his own guest.", 1], ["His sister is a very good singer.", "This is a new person and a new subject. We'd have to start again."]] },
      mr: { q: "'पार्टी काल होती.' यानंतर एक पाऊल पुढे जाणारं वाक्य कोणतं?", o: [["तो नेहमीच असा उशिरा येतो.", "हे आपल्याला आधीच कळलंय. वाक्य पुढे जात नाही."], ["त्याची बहीण मात्र छान नाचते.", "हा नवा माणूस आणि नवा विषय. पुन्हा पहिल्यापासून सुरुवात करावी लागेल."], ["तरी विचारतो, 'मीच पहिला का?'", "तोच पिंट्या, तीच सवय, एक पाऊल पुढे. त्याला अजून कळलेलंच नाही.", 1]] } },
  ];
  /* Why each line of our joke works, step by step. */
  const m = (t) => `<span lang="mr">${t}</span>`;
  const HOW = {
    en: ["One person, one habit. <b>Many people have a boss like this.</b>",
      "It sounds like a kind boss. <b>It's still true</b>, as you'll soon see.",
      "<b>The opening never says this.</b> We all add it.",
      "<b>\"Early\" could be any time.</b> We left the time out, so people filled it in.",
      "It fits the opening, and <b>the complaint is back</b>: the boss kept me all night.",
      "We don't say that the boss is cruel. <b>The time shows it</b>, and then we stop.",
      "Same boss, same night, one step further. <b>For the watchman, a new day has begun.</b>"],
    mr: [`This is <b>one person with one habit</b>. Most groups of friends have somebody like ${m("सम्या")}.`,
      `It <b>sounds generous</b>. It isn't a lie either, because ${m("सम्या")} really will look at the bill.`,
      `${m("सम्या")} <b>never says this</b>. Nearly everybody adds it.`,
      `${m("बघतो")} <b>has two meanings</b>: "I'll take care of it" and "I'll have a look". Everybody thinks of the first one.`,
      "This is <b>the second meaning</b>. It fits what he said, and it brings back the habit from the first answer.",
      "We don't explain the two meanings. We <b>show what he did</b> with the bill, and then we stop.",
      `It's still ${m("सम्या")}, and it's still the same bill. He says the total is correct, <b>as if he had helped</b>.`],
  };
  /* One short hint for each question. The reasons come after the answer, when there is something to look at. */
  const HINT = ["Start with <b>one person and one habit</b>. If everything is fine, there's nothing to laugh at.",
    "Say something that <b>sounds like praise</b>, so that nobody sees the complaint coming. It must still turn out to be true.",
    "People add things that you never said. <b>What does nearly everybody picture?</b>",
    "Look for <b>a word with two meanings</b>, or for <b>something that you left out</b>.",
    "Find <b>another meaning</b> that fits your opening and brings back the complaint.",
    "Show <b>one small fact</b>, and let people work out the rest. Put the surprise last, then stop.",
    "Keep the same person and the same habit, and <b>go a little further</b>."];
  /* The three jobs that the seven questions do: name, how many questions. */
  const JOBS = [["Set it up", 2], ["Find the second meaning", 3], ["Finish it", 2]];
  /* Part 0: one whole joke, taken apart. */
  const FIRST = {
    mr: { one: "सम्या बिल भरतोय.", two: "सम्या बिल बघतो, आणि माझ्याकडे देतो.", why: "<span lang=\"mr\">बघतो</span> can mean \"I'll take care of it\". It can also mean \"I'll have a look\". You thought of the first meaning. <b>The ending uses the second.</b>" },
    en: { one: "I go home in the afternoon.", two: "I go home after working all night.", why: "\"Early\" made you picture the afternoon. The opening never said what time. <b>The ending does.</b>" },
  };
  const LAST = 15, AGAIN_AT = 8; /* the part where the reader's joke begins */
  const at = (l) => (l === "mr" ? ' lang="mr"' : ""), halfOf = (l) => BUILD.HALF[l === "mr" ? "mr1" : "en1"];
  /* One short name for each question, the same on the path and in the box. */
  /* Which picture of our joke (PIC.duo) goes with each answer. */
  const DUO = { en: [2, 0, 0, 0, 1, 1, 3], mr: [1, 0, 0, 0, 1, 1, 1] };
  /* The name of each answer in our joke, on its button ("Show ...") and above it. "Our answer" told readers nothing. */
  const NAMES = ["What bothers us", "Our opening", "What people assume", "Why they assume it", "What else it could be", "Our ending", "Our extra line"];
  const SHORT = ["What bothers you", "Say the opposite", "What people assume", "Why they assume it", "What else it could be", "The ending", "One more line"];
  const clean = (x) => (Number.isInteger(x) && x >= 0 && x <= LAST ? x : 0);
  /* Only three of the seven answers are said aloud. The other four stay in your head, so the page writes them differently. */
  const ALOUD = [1, 5, 6];
  /* The joke so far, as a list of questions and answers. i: the question we're on. The rows after it have no answer yet. */
  const rows = (A, i, mr) => Q.map((q, k) => ({ n: SHORT[k], q: mr ? q.m : q.q, a: k <= i ? A[k] : "", say: ALOUD.includes(k), at: k - i }));
  const bare = (q) => q.replace(/^"[^"]+"\s+|^'.+?'\s+/, ""); /* the list already shows the line that the question quotes */
  /* The lesson as short screens, in the same form as a chapter's (pages.js), so book.js draws both. p: which of the 16 parts it belongs to. */
  function list(l) {
    const F = FIRST[l], A = EX[l].a, h = halfOf(l), mr = l === "mr", L = [], add = (p, st, id, o) => L.push({ p, st, id: "l-" + id, ...o });
    add(0, 0, "how", { h: "How does a joke work?", top: 1, words: "Read this line.", show: { label: "Show the ending", l, a: A[1], b: A[5], was: F.one, is: F.two, duo: l, why: F.why } });
    add(0, 0, "why", { h: "Two pictures, one line", words: `The first line puts <b>one picture</b> in your head. The ending <b>changes it</b>, and both fit the first line.</p><p>The words that get the laugh are called the <b>punchline</b>. In this book, <span class="end">every punchline has this colour</span>.</p><p>To build a joke like this, you answer <b>seven small questions</b>. Let's do it together.`, pic: ["crowd", 4, "Five people laughing hard"] });
    STEPS.forEach((s, i) => add(i + 1, 0, "ask" + i, { h: Q[i].q, l, show: { label: `Show ${NAMES[i][0].toLowerCase()}${NAMES[i].slice(1)}` }, words: HINT[i], fig: ["duo", [l, (mr ? [1, 0, 0, 0, 0, 0, 1] : [2, 0, 0, 0, 0, 0, 1])[i]]], fig2: ["duo", [l, DUO[l][i]]], ask: { l, title: "Our joke so far", i, how: HOW[l][i], rows: rows(A, i, mr) } }));
    const mine = STEPS.map((s) => s.try[l].o.find((o) => o[2])[0]);
    STEPS.forEach((s, i) => { const t = s.try[l];
      add(i + AGAIN_AT, 1, "you" + i, { h: Q[i].q, l, words: i ? "" : "Now a new joke. <b>You choose every answer.</b>", hint: mr ? s.mr : s.keep, ask: { l, title: "Your joke so far", i, rows: rows(mine, i, mr) }, quiz: { tip: !i, l, q: i ? bare(t.q) : t.q, o: t.o, laugh: i > 4 } }); });
    add(LAST, 2, "pair", { h: "You've built a joke", words: "We made the first one together. <b>You chose every line of the second.</b>", cards: [[A[1], A[5], A[6], "Our joke"], [h.opening, h.ours[0], h.ours[1], "Your joke"]].map(([x, y, z, w], i) => ({ l, t: BUILD.tell(x, y, z), w, ok: i, own: -2 })) });
    add(LAST, 2, "seven", { h: "Seven questions", words: "Ask yourself these about <b>anything that annoys you</b>. Your answers build the joke.", ol: Q.map((q) => (mr ? `<span lang="mr">${q.m}</span>` : q.q)), fin: 1 });
    return L;
  }
  return { STEPS, CH, AGAIN, FIRST, HOW, HINT, JOBS, NAMES, DUO, SHORT, LAST, AGAIN_AT, ALOUD, clean, list, rows };
})();
