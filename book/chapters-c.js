/* "Go further": chapters 14 to 17, a second level for readers who have told somebody a joke of their own. Each one adds a skill that the
   seven steps don't teach: comparing, acting the people, repairing a joke that failed, and joining jokes together. Same format as chapters-b.js. */
BOOK[14] = {
  steps: ["See it", "Look far away", "Stop after one", "Say it"],
  paged: 1,
  first: { en: "What is a slow lift like?", mr: "हळू चालणारी लिफ्ट कशासारखी असते?", o: [
    [{ en: "Slow stairs.", mr: "हळू जिना." }, "That's very close to a lift. Would something further away be funnier?", "जिना लिफ्टच्या फार जवळचा. लांबचं काही जास्त मजेशीर असेल का?"],
    [{ en: "My grandfather, getting up.", mr: "खुर्चीतून उठणारे आजोबा." }, "We can almost hear him. Why does that work?", "आवाजही ऐकू आला! हे का जमतं?"],
    [{ en: "A box with a door.", mr: "दार असलेला डबा." }, "That's how it looks. But what does it do?", "लिफ्ट दिसते अशी. पण ती वागते कशी?"]] },
  back: { ask: "Which ending is true of both?",
    en: { q: "\"My old laptop is like a new baby.\"", laugh: 1, o: [["It has a very wide keyboard.", "This is only about the laptop."], ["It has to be fed every two hours.", "It's true of both, and it's exactly what's tiring.", 1], ["Its screen is slightly broken.", "No baby has a screen."]] },
    mr: { q: "'माझा जुना लॅपटॉप म्हणजे तान्हं बाळ.'", laugh: 1, o: [["दर दोन तासांनी भूक लागते.", "दोघांबद्दल खरं आहे, आणि त्रासही हाच आहे.", 1], ["त्याची स्क्रीन थोडी तुटली आहे.", "बाळाला स्क्रीन नसते."], ["त्याचा कीबोर्ड फारच मोठा आहे.", "हे फक्त लॅपटॉपबद्दल आहे."]] } },
  t: "Say what it's like", about: "comparing one thing to something very different", s: "One comparison that people can picture at once", say: "Let's turn one small complaint into a comparison.",
  hero: { k: "pick", pic: "alike", alt: "A phone with an empty battery beside a man who has fallen asleep on a chair", c: [
    { b: "The complaint", en: "My phone dies when the battery says 20%.", mr: "बॅटरी वीस टक्के असते, आणि माझा फोन बंद पडतो.", w: "It's true, but so far it's <b>only a complaint</b>." },
    { b: "How does it behave?", en: "It says it's fine, and then it stops.", mr: "'मी ठीक आहे' म्हणतो, आणि झोपतो.", w: "Forget what it is. <b>Say what it does</b>, as if it were alive." },
    { b: "Who else does that?", en: "My uncle, at every wedding.", mr: "मामा, प्रत्येक लग्नात.", w: "Look far away: a relative, an animal, a teacher, a guest. <b>Who behaves in the same way?</b>" },
    { b: "Put them together", en: "My phone is like my uncle at a wedding. <span class=end>It says it's fine, and a minute later it's asleep.</span>", mr: "माझा फोन म्हणजे लग्नातले मामा. <span class=end>'मी ठीक आहे' म्हणायचं, आणि लगेच झोपायचं.</span>", w: "Name the two things first. Then <b>end on what they share</b>." }] },
  parts: [
    { k: "text", at: 1, aim: "Learn to look far away for a comparison.", h: "Look far away", p: ["If the two things are nearly the same, nobody laughs. <b>The further apart they are, the better</b>, as long as one thing is true of both."], cards: [[{ en: "Our lift is like our stairs. Both are slow.", mr: "आमची लिफ्ट जिन्यासारखी आहे. दोन्ही हळू." }, "<b>Too close.</b> We knew that already."], [{ en: "Our lift is like my grandfather. <span class=end>It groans before it moves.</span>", mr: "आमची लिफ्ट आजोबांसारखी आहे. <span class=end>निघायच्या आधी कण्हते.</span>" }, "<b>Far apart</b>, and true of both.", 1]] },
    { k: "text", at: 2, aim: "Learn to stop after one likeness.", h: "One likeness is enough", p: ["Choose <b>one thing that they share</b>, say it, and stop. If you add a second, people begin to check whether it's true."], cards: [[{ en: "My scooter is like a teenager. It gets up late, it's expensive, and it's noisy.", mr: "माझी स्कूटर कॉलेजच्या मुलासारखी आहे. उशिरा उठते, पैसे खाते, आणि आवाज करते." }, "Three likenesses. It sounds like a list."], [{ en: "My scooter is like a teenager. <span class=end>Nothing happens before eleven.</span>", mr: "माझी स्कूटर कॉलेजच्या मुलासारखी आहे. <span class=end>अकराच्या आधी काही होत नाही.</span>" }, "One likeness, and we can see both.", 1]] },
    { k: "guess", at: 1, aim: "Practise finding what two things share.", h: "True of both", moreh: "Try one more comparison", laugh: 1, q: "Which ending is <b>true of both things</b>?", x: [
      { l: "en", s: "\"Our office printer is like a cat.\"", o: [["It's grey, and it stands in a corner.", "It's true, but nobody is annoyed by that."], ["It works for Meena, and for nobody else.", "A cat chooses one person as well. And it's exactly what annoys the office.", 1], ["It prints forty pages in a minute.", "No cat has ever done this."]] },
      { l: "mr", s: "'माझा अलार्म माझ्या आईसारखा आहे.'", o: [["त्याचा आवाज मी स्वतः निवडलाय.", "आईचा आवाज कोणी निवडत नाही."], ["त्याचा रंग गडद निळा आहे.", "हे फक्त अलार्मबद्दल आहे."], ["दर पाच मिनिटांनी आवाज वाढतो.", "दोघांबद्दल खरं आहे, आणि त्रासही हाच आहे.", 1]] },
      { more: 1, l: "en", s: "\"My gym membership is like a library book.\"", o: [["I was excited for a day. Now I only pay the fine.", "It's true of both, and we know the feeling.", 1], ["Each of them came with a card that has my name on it.", "It's true of both, but nobody is annoyed by a card."], ["The gym has some very heavy weights.", "This is only about the gym."]] },
      { more: 1, l: "mr", s: "'ऑफिसची मीटिंग म्हणजे टीव्ही मालिका.'", o: [["महिनाभर पाहिली नाही, तरी काही चुकत नाही.", "दोन्हींबद्दल खरं आहे, आणि तक्रारही हीच.", 1], ["दोन्हींमध्ये बरीच माणसं असतात.", "खरं आहे, पण यात त्रास कसला?"], ["मीटिंग दर मंगळवारी सकाळी असते.", "हे फक्त मीटिंगबद्दल आहे."]] }] },
    { k: "set", at: 2, aim: "Practise finishing a comparison.", h: "What do they share?", moreh: "Finish one more comparison", p: "<b>What do these two things share?</b> Say an ending aloud, then look at ours.", show: "Show our ending", x: [
      { l: "en", a: "My to-do list is like our family's WhatsApp group.", b: "Every day there's more of it, and nobody has done anything." },
      { l: "mr", a: "माझा पगार म्हणजे पावसातलं ऊन.", b: "आलं म्हणेपर्यंत गेलं." },
      { l: "en", a: "Online sales are like my neighbour's advice.", b: "There's something new every week, and I never asked." },
      { l: "mr", a: "भाजीचे भाव माझ्या भाच्यासारखे आहेत.", b: "दर महिन्याला बघावं, तर आणखी उंच." },
      { more: 1, l: "en", a: "My diet is like a holiday abroad.", b: "I talk about it all year, and it lasts four days." },
      { more: 1, l: "mr", a: "आमच्या सोसायटीचं पार्किंग म्हणजे लग्नातलं जेवण.", b: "उशीर झाला, की उभं राहायचं." }] },
    { k: "turn", at: 3, ask: "Finish one comparison.", say: "Finish this comparison. <b>Say one thing that they share, aloud.</b>", x: [
      { l: "en", s: "Monday morning is like…", stuck: "I know it's coming, and…", a: ["It's like my dentist. <span class=end>I know it's coming, and I still act surprised.</span>", "It's like a cold bath. <span class=end>Everybody says it's good for you, from a distance.</span>", "It's like a school reunion. <span class=end>The same faces, and nobody slept.</span>"] },
      { l: "mr", s: "सोमवार सकाळ म्हणजे…", stuck: "येणार माहीत असतं, तरी…", a: ["सोमवार सकाळ म्हणजे वीजबिल. <span class=end>येणार माहीत असतं, तरी धक्का बसतो.</span>", "सोमवार सकाळ म्हणजे थंड पाण्याची आंघोळ. <span class=end>चांगली असते म्हणतात, स्वतः करत नाहीत.</span>", "सोमवार सकाळ म्हणजे शाळेची घंटा. <span class=end>ऐकली, की पोट दुखतं.</span>"] }] },
  ],
  sum: ["Say <b>how the annoying thing behaves</b>, not what it is.", "Look <b>far away</b> for something that behaves in the same way.", "End on the <b>one thing they share</b>, and stop."],
};

BOOK[15] = {
  steps: ["See it", "Let them speak", "Choose one thing", "Be both people"],
  paged: 1,
  first: { en: "Your uncle shouts on the phone. How would you tell it?", mr: "काका फोनवर ओरडतात. तू हे कसं सांगशील?", o: [
    [{ en: "\"My uncle talks loudly on the phone.\"", mr: "'काका फोनवर मोठ्याने बोलतात.'" }, "It's true. But can we hear him yet?", "खरं आहे. पण काका ऐकू आले का?"],
    [{ en: "\"HELLO! I'M IN THE LIBRARY!\"", mr: "'हॅलो! मी लायब्ररीत आहे!'" }, "Now he's in the room with us.", "काका इथेच आले! असं का वाटलं?"],
    [{ en: "\"My uncle is so annoying.\"", mr: "'काका फार त्रास देतात.'" }, "That's your opinion. What does he do?", "हे तुझं मत झालं. काका करतात काय?"]] },
  back: { ask: "Which one lets us hear the person?",
    en: { q: "The barber talks too much.", laugh: 1, o: [["He told me a lot about his family.", "This is a report. We can't hear him."], ["He's a very talkative kind of person.", "This is your opinion of him."], ["\"Short? Sit. My brother was short.\"", "His own words, and we can see him holding the scissors.", 1]] },
    mr: { q: "केस कापणारा दादा फार बोलतो.", laugh: 1, o: [["'बारीक? बसा. माझा भाऊ बारीक होता.'", "त्याचेच शब्द. कात्रीसकट दादा दिसला.", 1], ["त्याने घरच्यांबद्दल बरंच काही सांगितलं.", "ही नुसती बातमी झाली. दादा ऐकू येत नाही."], ["तो स्वभावाने फारच बोलका माणूस आहे.", "हे तुझं मत झालं."]] } },
  t: "Play the people", about: "playing the people in your joke", s: "Don't report what they said. Say it as they would", say: "Let's take a joke that only reports, and let the people speak.",
  hero: { k: "pick", pic: "act", alt: "One person telling a joke, first as the father and then as the son", c: [
    { b: "Only a report", en: "My father can't use video calls. He holds the phone against his ear.", mr: "बाबांना व्हिडिओ कॉल जमत नाही. ते फोन कानाला लावतात.", w: "Everything is there, but <b>nobody is speaking</b>. We only hear you." },
    { b: "Let him speak", en: "My father, on a video call: \"Can you see me?\"", mr: "बाबा व्हिडिओ कॉलवर: 'दिसतोय का मी?'", w: "Give him <b>one line that he'd really say</b>, and say it in his voice." },
    { b: "Do one small thing", en: "(Hold your hand against your ear.)<br>\"Can you see me?\"", mr: "(हात कानाला लाव.)<br>'दिसतोय का मी?'", w: "One movement shows us the phone. <b>Now you don't have to explain it.</b>" },
    { b: "Then answer him", en: "My father, on a video call: \"Can you see me?\"<br>\"Yes, Papa. <span class=end>Your ear looks well.\"</span>", mr: "बाबा व्हिडिओ कॉलवर: 'दिसतोय का मी?'<br>'हो बाबा. <span class=end>कान छान दिसतोय.'</span>", w: "Turn your head a little, and be yourself again. <b>The answer is the surprise.</b>" }] },
  parts: [
    { k: "text", at: 1, aim: "Learn to let people speak in your joke.", h: "Say it, don't report it", p: ["\"She asked me whether…\" is a report. <b>Say the words themselves</b>, and the person walks into the room."], cards: [[{ en: "My aunt asked whether I'd eaten. I said yes, but she gave me more.", mr: "आत्याने जेवणाबद्दल विचारलं. हो म्हटलं, तरी तिने परत वाढलं." }, "A report. We can't hear her."], [{ en: "\"Have you eaten?\" \"Yes.\" <span class=end>\"Good. Sit, you'll eat again.\"</span>", mr: "'जेवण झालं?' 'हो.' <span class=end>'छान. बस, परत होईल.'</span>" }, "Two voices. We know this aunt.", 1]] },
    { k: "text", at: 3, aim: "Learn to keep two people apart.", h: "Two people are enough", p: ["<b>Look a little to the left for one person, and a little to the right for the other.</b> Then nobody asks who is speaking."], cards: [[{ en: "(left) \"Is the report ready?\"", mr: "(डावीकडे) 'रिपोर्ट झाला?'" }, "Your manager: slow and serious."], [{ en: "(right) <span class=end>\"Which report?\"</span>", mr: "(उजवीकडे) <span class=end>'कुठला रिपोर्ट?'</span>" }, "You: quick, and a little scared."]] },
    { k: "text", at: 2, aim: "Learn to imitate somebody kindly.", h: "Choose one thing", p: ["Don't copy everything. <b>Choose one thing they do</b>, such as a slow voice or a raised finger, and make it a little bigger."], cards: [[{ en: "A raised finger before every sentence.", mr: "प्रत्येक वाक्याआधी एक बोट वर." }, "It's their habit, and they'd laugh too.", 1], [{ en: "An accent, or the way a body works.", mr: "बोलीची किंवा शरीराची नक्कल." }, "<b>Leave these out.</b> Nobody chose them."]] },
    { k: "guess", at: 2, aim: "Practise choosing the line that shows the person.", h: "Who can you see?", laugh: 1, q: "Which one lets us <b>see the person</b>?", x: [
      { l: "en", s: "My grandmother doesn't trust the washing machine.", o: [["She thinks that it doesn't clean things properly.", "A report. We can't see her."], ["She sits in front of it. <span class=end>\"I'm watching you.\"</span>", "One action and one line. There she is.", 1], ["She has always been rather old-fashioned.", "This is your opinion of her."]] },
      { l: "mr", s: "आजीचा वॉशिंग मशीनवर विश्वास नाही.", o: [["ती मशीनसमोर खुर्ची टाकून बसते. <span class=end>'बघतेच मी.'</span>", "एक कृती, एक वाक्य. आजी समोर दिसली.", 1], ["तिला वाटतं, की कपडे नीट निघत नाहीत.", "ही नुसती बातमी झाली. आजी दिसत नाही."], ["ती पहिल्यापासूनच जुन्या विचारांची आहे.", "हे तुझं मत झालं."]] }] },
    { k: "set", at: 1, aim: "Practise turning a report into a voice.", h: "Give them a voice", moreh: "Give one more person a voice", p: "This is a report. <b>What would the person really say or do?</b>", show: "Show our version", nl: 1, x: [
      { l: "en", a: "The plumber said it would take a long time.", b: "The plumber looked at the tap, and then at me. <span class=end>\"Do you have relatives nearby?\"</span>", n: "He never says how long. His question does." },
      { l: "mr", a: "मेकॅनिक म्हणाला, की खर्च बराच येईल.", b: "मेकॅनिकने गाडीकडे बघितलं, मग माझ्याकडे. <span class=end>'आधी चहा घ्या.'</span>", n: "आकडा सांगितलाच नाही. चहाने सांगितला." },
      { l: "en", a: "My mother always finds something wrong with my photos.", b: "\"Lovely photo! <span class=end>Who's the tired one in the middle?\"</span>", n: "She says something nice first, so we don't see it coming." },
      { l: "mr", a: "शेजारच्या काकूंचं सगळ्यांवर लक्ष असतं.", b: "'काल साडेअकराला लिफ्ट वाजली. <span class=end>मी झोपले होते, म्हणून नीट ऐकू आली नाही.'</span>", n: "काकू स्वतःच सगळं सांगून टाकतात." },
      { more: 1, l: "en", a: "The shopkeeper didn't have any change.", b: "\"No change, sir. <span class=end>Please take eleven toffees.\"</span>", n: "An exact number, in his own voice." },
      { more: 1, l: "mr", a: "दुकानदाराकडे सुटे पैसे नव्हते.", b: "'सुटे नाहीत. <span class=end>अकरा चॉकलेटं घ्या.'</span>", n: "नेमका आकडा, आणि त्याचाच आवाज." }] },
    { k: "turn", at: 3, ask: "Be both people.", say: "Be both people, <b>in two voices</b>. What do you answer?", x: [
      { l: "en", s: "Your friend, on the phone: \"I'm nearly there!\"", stuck: "\"Then why can I hear…\"", a: ["\"I'm nearly there!\" <span class=end>\"Then why can I hear your shower?\"</span>", "\"Five minutes!\" <span class=end>\"That's what you said yesterday.\"</span>", "\"I'm in the taxi!\" <span class=end>\"Then give your mother the phone.\"</span>"] },
      { l: "mr", s: "मित्र फोनवर: 'पोचतोय, पाच मिनिटं!'", stuck: "'मग आवाज कसला…'", a: ["'पोचतोय!' <span class=end>'मग शॉवरचा आवाज कसला?'</span>", "'पाच मिनिटं!' <span class=end>'कालची, की आजची?'</span>", "'रिक्षात बसलोय!' <span class=end>'मग आईला फोन दे.'</span>"] }] },
  ],
  sum: ["<b>Say their words</b> as they'd say them. Don't report.", "<b>Look left</b> for one person, and <b>right</b> for the other.", "Make <b>one habit</b> bigger. Leave accents and bodies alone."],
};

BOOK[16] = {
  steps: ["See it", "Find the fault", "Repair it", "Say it"],
  paged: 1,
  first: { en: "You told a joke, and nobody laughed. What now?", mr: "विनोद सांगितला, आणि कोणीच हसलं नाही. आता?", o: [
    [{ en: "I'd explain it.", mr: "समजावून सांगेन." }, "Most of us do. Does it help?", "बरेच जण असंच करतात. त्याने फायदा होतो का?"],
    [{ en: "I'd never tell it again.", mr: "तो परत कधीच सांगणार नाही." }, "Perhaps only one part was wrong.", "कदाचित एकच भाग चुकला असेल."],
    [{ en: "I'd change something and try again.", mr: "काहीतरी बदलून परत सांगेन." }, "Good. But what would you change?", "छान. पण काय बदलशील?"]] },
  back: { ask: "This got silence. What went wrong?",
    en: { q: "\"My uncle is very mean with money. He never spends any.\"", o: [["It isn't clear what happened.", "It's perfectly clear. That's part of the trouble."], ["We could see the ending coming.", "The first sentence tells us everything.", 1], ["It goes on for much too long.", "It's only two short sentences."]] },
    mr: { q: "'काका फार कंजूष आहेत. कधीच पैसे खर्च करत नाहीत.'", o: [["काय झालं, ते नीट कळलंच नाही.", "सगळं कळलं. तीच तर अडचण आहे."], ["हे फारच लांबलं, कंटाळा आला.", "दोनच छोटी वाक्यं आहेत."], ["पुढे काय येणार, ते आधीच कळलं.", "पहिल्या वाक्यातच सगळं सांगून झालं.", 1]] } },
  t: "Fix a joke that failed", about: "repairing a joke that got silence", s: "Keep the idea, and change one thing", say: "Let's follow one, from silence to a laugh.",
  hero: { k: "pick", pic: "fix", alt: "A sheet of paper with two lines crossed out and a third one ticked", c: [
    { b: "It got silence", en: "My neighbour plays the drums every night, and it's very annoying because he's so bad.", mr: "शेजारचा दादा रोज रात्री तबला वाजवतो, आणि फार त्रास होतो, कारण त्याला वाजवता येत नाही.", w: "The idea is good, and we all know a neighbour like this. But it's <b>still only a complaint</b>." },
    { b: "Hide the complaint", en: "My neighbour is very serious about his drums.", mr: "शेजारचा दादा तबल्याबद्दल फार गंभीर आहे.", w: "This is step 2 from the lesson. Now we expect <b>somebody good</b>." },
    { b: "Find more endings", en: "He practises every night.<br>He wants to be famous.<br>He wears earplugs.", mr: "रोज सराव करतो.<br>त्याला प्रसिद्ध व्हायचंय.<br>वाजवताना कानात कापूस घालतो.", w: "The first ending is <b>the one everybody expects</b>. Keep going until one surprises you." },
    { b: "Tell it again", en: "My neighbour is very serious about his drums. <span class=end>He wears earplugs.</span>", mr: "शेजारचा दादा तबल्याबद्दल फार गंभीर आहे. <span class=end>वाजवताना कानात कापूस घालतो.</span>", w: "It's the same neighbour and the same complaint. <b>Only the words changed.</b>" }] },
  parts: [
    { k: "text", at: 1, aim: "Learn to find the part that didn't work.", h: "What went wrong?", p: ["Silence doesn't mean that you aren't funny. <b>One part didn't work</b>, and it's nearly always one of these three."], cards: [[{ en: "They didn't understand it.", mr: "त्यांना कळलंच नाही." }, "The opening leaves out something they needed. <b>Add one fact.</b>"], [{ en: "They saw it coming.", mr: "त्यांना आधीच कळलं." }, "<b>Hide the complaint</b>, or find another ending."], [{ en: "They stopped listening.", mr: "त्यांचं लक्ष उडालं." }, "It was too long. <b>Cut it by half.</b>"]] },
    { k: "text", at: 2, aim: "Learn to test a joke fairly.", h: "Change one thing", p: ["<b>Change one thing, and tell it to somebody new.</b> If you change everything, you won't know what helped. And one silence proves nothing."], cards: [[{ en: "One person didn't laugh.", mr: "एक जण हसला नाही." }, "They may be tired, or thinking about dinner."], [{ en: "Three people didn't laugh.", mr: "तिघं हसले नाहीत." }, "Now it's the joke. <b>Repair it.</b>"]] },
    { k: "sort", at: 1, aim: "Practise finding what went wrong.", h: "Find the fault", moreh: "Find one more fault", plain: 1, p: "This joke got silence. <b>What went wrong?</b>", cats: ["Not clear", "Easy to guess", "Too long"], catsMr: ["नीट कळलं नाही", "आधीच कळलं", "फार लांबलं"], x: [
      { l: "en", t: "\"Raju did it again. This time he wore the green one!\"", c: 0, why: "Who is Raju, and the green what? One fact is missing." },
      { l: "mr", t: "'पप्प्याने परत तेच केलं. या वेळी हिरवा घातला!'", c: 0, why: "पप्प्या कोण, आणि हिरवा काय? एक गोष्ट सांगायची राहिली." },
      { l: "en", t: "\"My brother is very lazy. He never does any work.\"", c: 1, why: "The first sentence tells us everything. The second only repeats it." },
      { l: "mr", t: "'माझा भाऊ फार आळशी आहे. काहीच काम करत नाही.'", c: 1, why: "पहिल्या वाक्यातच सगळं कळलं. दुसरं तेच परत सांगतं." },
      { more: 1, l: "en", t: "\"So on Tuesday, no, Wednesday, I took the bus, the red one, and I'd left my bag, the one from Goa, at home.\"", c: 2, why: "The bag is what matters, and it's hidden behind a red bus." },
      { more: 1, l: "mr", t: "'तर मंगळवारी, नाही, बुधवारी, बसमध्ये, लाल बस होती, तर कळलं, की पिशवी घरी राहिली, ती गोव्याची.'", c: 2, why: "महत्त्वाची आहे ती पिशवी. ती लाल बसच्या मागे लपली." }] },
    { k: "guess", at: 2, aim: "Practise choosing the best repair.", h: "Choose the repair", laugh: 1, q: "This got silence. <b>Which repair works best?</b>", x: [
      { l: "en", s: "\"My manager is always late for meetings, which is bad.\"", o: [["\"My manager never wastes time in meetings. <span class=end>He comes when they're over.\"</span>", "Praise first. Then the complaint is a surprise.", 1], ["\"My manager is late. It's annoying.\"", "It's still the complaint."], ["\"My manager is late. He's always late.\"", "It's longer, but there's no surprise."]] },
      { l: "mr", s: "'माझा मॅनेजर स्वतःच्याच मीटिंगला उशिरा येतो, हे वाईट आहे.'", o: [["'माझा मॅनेजर उशिरा येतो. नेहमीच. फारच उशिरा.'", "वाक्य वाढलं, पण आश्चर्य कुठेच नाही."], ["'मॅनेजर मीटिंगमध्ये वेळ घालवत नाही. <span class=end>संपल्यावरच येतो.'</span>", "आधी कौतुक, मग तीच तक्रार, पण अचानक.", 1], ["'माझा मॅनेजर उशिरा येतो, आणि सगळ्यांना त्रास होतो.'", "ही अजून तक्रारच आहे."]] },
      { l: "en", s: "\"My wifi is slow, like a tortoise.\"", o: [["\"My wifi is slow, like a snail.\"", "Everybody expects a snail or a tortoise."], ["\"My wifi is slow because the router is old.\"", "Now it's an explanation."], ["\"My wifi is like my brother. <span class=end>It's at home all day, and it never works.\"</span>", "Further away, as in chapter 14, and true of both.", 1]] },
      { l: "mr", s: "'आमचं वायफाय कासवासारखं हळू आहे.'", o: [["'आमचं वायफाय माझ्या भावासारखं आहे. <span class=end>दिवसभर घरात, काम शून्य.'</span>", "तुलना लांबची आहे, आणि दोघांबद्दल खरी आहे.", 1], ["'आमचं वायफाय गोगलगायीसारखं हळू आहे.'", "कासव काय, गोगलगाय काय. सगळ्यांना हेच वाटलं होतं."], ["'राउटर जुना आहे, म्हणून वायफाय हळू आहे.'", "हे तर स्पष्टीकरण झालं."]] }] },
    { k: "cut", at: 2, aim: "Practise cutting a joke that's too long.", h: "Cut it down", p: "This one is too long. Tap every word <b>that it can live without</b>.", x: [
      { l: "en", t: "My doctor very kindly told me to walk more, every single day, so now I always park further away.", drop: [2, 3, 9, 10, 11, 15], why: "The same joke, six words lighter. \"Further away\" is still last, where it belongs." },
      { l: "mr", t: "डॉक्टरांनी मला अगदी प्रेमाने जास्त चालायला सांगितलं, म्हणून मग गाडी थोडी लांब लावली.", drop: [1, 2, 3, 8, 10], why: "तोच विनोद, पाच शब्द कमी. 'लांब लावली' अजूनही शेवटीच आहे." }] },
    { k: "set", at: 2, more: 1, aim: "Practise going past the first ending.", h: "Go past the first ending", p: "You'll think of the usual ending first. <b>Find two more</b>, and then look at ours.", show: "Show our ending", x: [
      { l: "en", a: "My sister has started saving for a new car.", b: "She won't say what she's done to mine.", n: "The usual endings are about money. This one is about you." },
      { l: "mr", a: "ताईने नवीन गाडीसाठी पैसे साठवायला सुरुवात केली.", b: "माझ्या गाडीचं काय झालं, ते सांगत नाहीये.", n: "नेहमीचे शेवट पैशांबद्दल असतात. हा तुझ्याबद्दल आहे." },
      { l: "en", a: "My grandfather has learnt to send emojis.", b: "Yesterday a sad family received a thumbs-up.", n: "Don't say that he uses the wrong ones. Show one." },
      { l: "mr", a: "आजोबा इमोजी पाठवायला शिकले.", b: "काल एका शोकसंदेशाला अंगठा गेला.", n: "'चुकीचे पाठवतात' असं सांगू नकोस. एक दाखव." }] },
    { k: "turn", at: 3, ask: "Repair one joke.", say: "This joke got silence. <b>Say it in a better way, aloud.</b>", x: [
      { l: "en", s: "\"My flat is very small, so there isn't much space.\"", stuck: "\"I showed a friend my flat…\"", a: ["\"I showed a friend my flat. <span class=end>He turned around once.\"</span>", "\"My flat has one rule. <span class=end>If a guest comes in, I go out.\"</span>", "\"The kitchen is very close. <span class=end>I can make tea without getting out of bed.\"</span>"] },
      { l: "mr", s: "'माझं घर फार लहान आहे, त्यामुळे जागा नाही.'", stuck: "'मित्राला घर दाखवलं…'", a: ["'मित्राला घर दाखवलं. <span class=end>तो एकदा गोल फिरला.'</span>", "'घरात एकच नियम आहे. <span class=end>पाहुणे आत, आम्ही बाहेर.'</span>", "'स्वयंपाकघर अगदी जवळ आहे. <span class=end>पलंगावरून फोडणी देता येते.'</span>"] }] },
  ],
  sum: ["One part didn't work: it <b>wasn't clear</b>, it was <b>easy to guess</b>, or it was <b>too long</b>.", "<b>Change one thing</b>, and tell it to somebody new.", "The first ending is the one everybody expects. <b>Find more, and keep the one that surprises you.</b>"],
};

BOOK[17] = {
  steps: ["See it", "Put them in order", "Bring one back", "Say it"],
  paged: 1,
  first: { en: "You have three jokes to tell. Which one goes last?", mr: "तीन विनोद सांगायचे आहेत. शेवटी कोणता सांगशील?", o: [
    [{ en: "The shortest one.", mr: "सगळ्यांत छोटा." }, "Short is good, but perhaps not at the end.", "छोटा चांगला, पण शेवटी?"],
    [{ en: "The best one.", mr: "सगळ्यांत चांगला." }, "Yes, and it can do one more thing.", "हो, आणि तो आणखी एक काम करू शकतो."],
    [{ en: "It doesn't matter.", mr: "कोणताही चालेल." }, "Try them in two different orders.", "क्रम बदलून बघ."]] },
  back: { ask: "Which last line brings something back?",
    en: { q: "\"My fridge hums all night. I've named it Kishore. It has a lovely voice.\"", laugh: 1, o: [["\"I also have a washing machine.\"", "This is something new. Nothing comes back."], ["\"Last night it took requests.\"", "The singer comes back, and he's doing better than ever.", 1], ["\"It's a big white fridge.\"", "This is about the fridge, but not about the singing."]] },
    mr: { q: "'आमचा फ्रिज रात्रभर गुणगुणतो. त्याचं नाव किशोर ठेवलंय. आवाज छान आहे.'", laugh: 1, o: [["'काल त्याने फर्माइश घेतली.'", "गाणारा फ्रिज परत आला, आणि आता कार्यक्रम करतोय.", 1], ["'वॉशिंग मशीनही घेतलं.'", "हे नवीन आहे. आधीचं काहीच परत आलं नाही."], ["'फ्रिज पांढरा आणि मोठा आहे.'", "फ्रिजबद्दल आहे, पण गाण्याबद्दल नाही."]] } },
  t: "Your first minute", about: "joining three jokes into one minute", s: "One subject, three jokes, and a detail that comes back", say: "Let's join three small jokes about one father and his phone.",
  hero: { k: "pick", pic: "minute", alt: "Three cards in a row, with an arrow that joins the last one to the middle one", c: [
    { b: "Begin with a short one", en: "My father has a new phone. <span class=end>He holds it like a hot samosa.</span>", mr: "बाबांनी नवा फोन घेतला. <span class=end>गरम समोशासारखा धरतात.</span>", w: "It tells people the subject, and <b>they laugh early</b>." },
    { b: "Give them a detail", en: "On a video call he says, \"Can you see me?\"<br>\"Yes, Papa. <span class=end>Your ear looks well.\"</span>", mr: "व्हिडिओ कॉलवर विचारतात, 'दिसतोय का मी?'<br>'हो बाबा. <span class=end>कान छान दिसतोय.'</span>", w: "It's the same father and the same phone. Now everybody has <b>one thing in their heads: the ear</b>." },
    { b: "Bring it back", en: "This morning he sent me his first photo of himself. <span class=end>The ear has never looked better.</span>", mr: "आज सकाळी बाबांनी स्वतःचा पहिला फोटो पाठवला. <span class=end>कान आणखी छान आलाय.</span>", w: "They remember the ear, so <b>you don't explain anything</b>. This is a callback, as in chapter 10. Now stop." }] },
  parts: [
    { k: "text", at: 1, aim: "Learn which order works best.", h: "Put the best one last", p: ["Stay on <b>one subject</b>, and choose an order. If one joke is weaker, put it in the middle."], cards: [[{ en: "First: a short one.", mr: "पहिला: छोटा." }, "They laugh early, and they relax. So do you."], [{ en: "Middle: the one with a good detail.", mr: "मधला: छान तपशील असलेला." }, "Something they'll remember."], [{ en: "Last: your best one.", mr: "शेवटचा: सर्वांत चांगला." }, "It <b>brings the detail back</b>.", 1]] },
    { k: "text", at: 3, aim: "Learn to join jokes simply.", h: "Join them simply", p: ["You don't need clever links. If all three jokes have <b>the same subject</b>, a few ordinary words are enough."], cards: [[{ en: "\"And yesterday…\"", mr: "'आणि काल…'" }, "It moves us to the next one."], [{ en: "\"That reminds me of another joke.\"", mr: "'यावरून अजून एक विनोद आठवला.'" }, "Now people know that it's a joke, and they wait to judge it."]] },
    { k: "text", at: 3, aim: "Learn to remember a minute without reading it.", h: "Remember three words", p: ["Don't learn whole sentences. Remember <b>one word for each joke</b>, and it will sound like talking."], cards: [[{ en: "samosa, ear, photo", mr: "समोसा, कान, फोटो" }, "That's our whole minute.", 1]] },
    { k: "sort", at: 1, aim: "Practise putting jokes in order.", h: "Where would you put it?", plain: 1, p: "You have three lines about a scooter. <b>Where does this one go?</b>", cats: ["First", "In the middle", "Last"], catsMr: ["सुरुवातीला", "मध्ये", "शेवटी"], x: [
      { l: "en", t: "\"I've sold it now. The buyer rang me today. I told him to have some tea.\"", c: 2, why: "It brings back some tea. So the tea has to come before it." },
      { l: "mr", t: "'आता स्कूटर विकली. घेणाऱ्याचा आज फोन आला. म्हटलं, आधी चहा घ्या.'", c: 2, why: "यात चहा परत येतो. म्हणजे चहा आधी यायला हवा." },
      { l: "en", t: "\"My scooter is like a teenager. Nothing happens before eleven.\"", c: 0, why: "It's short, and it tells us the subject." },
      { l: "mr", t: "'माझी स्कूटर कॉलेजच्या मुलासारखी आहे. अकराच्या आधी काही होत नाही.'", c: 0, why: "छोटं आहे, आणि विषय लगेच कळतो." },
      { l: "en", t: "\"The mechanic looked at the scooter, and then at me. 'Have some tea first.'\"", c: 1, why: "It puts the tea in our heads, and the last joke needs it." },
      { l: "mr", t: "'मेकॅनिकने स्कूटरकडे बघितलं, मग माझ्याकडे. म्हणाला, आधी चहा घ्या.'", c: 1, why: "चहा आपल्या लक्षात राहतो, आणि शेवटी तोच लागतो." }] },
    { k: "guess", at: 2, aim: "Practise bringing a detail back.", h: "Bring something back", laugh: 1, q: "Which last line <b>brings something back</b>?", x: [
      { l: "en", s: "\"My aunt gives everybody advice. She told her doctor to drink more water.\"", o: [["\"My uncle never says anything.\"", "This is a new person. Nothing comes back."], ["\"Last week he rang her. <span class=end>He feels much better.\"</span>", "The doctor comes back, and he took her advice.", 1], ["\"She advises all the neighbours too.\"", "It's the same subject, but nothing comes back."]] },
      { l: "mr", s: "'मावशी सगळ्यांना सल्ला देते. डॉक्टरांनाही म्हणाली, जास्त पाणी प्या.'", o: [["'परवा डॉक्टरांचा फोन आला. <span class=end>म्हणाले, आता बरं वाटतंय.'</span>", "डॉक्टर परत आले, आणि त्यांनी सल्ला ऐकला!", 1], ["'काका मात्र कोणालाच काही सांगत नाहीत.'", "हा नवा माणूस. आधीचं काहीच परत आलं नाही."], ["'ती शेजारच्या सगळ्यांनाही सल्ला देते.'", "विषय तोच आहे, पण काही परत आलं नाही."]] }] },
    { k: "set", at: 2, more: 1, aim: "Practise saying a whole minute.", h: "Say a whole minute", p: "Say these lines aloud, as one piece. <b>What would you bring back at the end?</b>", show: "Show our ending", x: [
      { l: "en", a: "Our building has a new lift. It groans before it moves, like my grandfather. The watchman says, \"It isn't slow, madam. It's shy.\"", b: "Yesterday it stopped between two floors. <span class=end>We all looked away, to help.</span>", n: "The lift is shy, so nobody stares at it." },
      { l: "mr", a: "इमारतीत नवी लिफ्ट आली. निघायच्या आधी आजोबांसारखी कण्हते. वॉचमन म्हणतो, 'हळू नाही, जरा लाजाळू आहे.'", b: "काल ती दोन मजल्यांच्या मध्ये थांबली. <span class=end>आम्ही सगळ्यांनी दुसरीकडे बघितलं.</span>", n: "लिफ्ट लाजाळू आहे, म्हणून कोणी टक लावून बघत नाही." }] },
    { k: "turn", at: 3, ask: "End a minute.", say: "Here are two jokes. <b>Say a last line that brings something back.</b>", x: [
      { l: "en", s: "\"My neighbour is very serious about his drums. He wears earplugs. He gave a concert yesterday.\"", stuck: "\"At the door he gave us…\"", a: ["\"At the door he gave us <span class=end>earplugs.\"</span>", "\"It was wonderful. <span class=end>I couldn't hear a thing.\"</span>", "\"He played till midnight. <span class=end>Nobody could tell him the time.\"</span>"] },
      { l: "mr", s: "'शेजारचा दादा तबल्याबद्दल फार गंभीर आहे. वाजवताना कानात कापूस घालतो. काल त्याने आम्हाला मैफलीला बोलावलं.'", stuck: "'दारातच त्याने…'", a: ["'दारातच त्याने <span class=end>कापूस वाटला.'</span>", "'मैफल फार छान झाली. <span class=end>काहीच ऐकू आलं नाही.'</span>", "'रात्री बारापर्यंत वाजवत होता. <span class=end>थांब म्हटलेलं ऐकू येईना.'</span>"] }] },
  ],
  sum: ["Choose <b>one subject</b> for three jokes.", "Begin <b>short</b>, and finish with your <b>best</b>.", "Put one detail in the middle, and <b>bring it back at the end</b>."],
};

MORE[14] = [
  ["en", "My umbrella is like a bad friend.", "When life gets difficult, it turns inside out."],
  ["mr", "आमचा कुकर माझ्या मॅनेजरसारखा आहे.", "काम कमी, शिट्ट्या जास्त."],
  ["en", "My cousin's wedding album is like a long flight.", "You can't leave, and somebody keeps bringing tea."],
  ["mr", "रिक्षाचा मीटर म्हणजे माझा रक्तदाब.", "ट्रॅफिक लागलं, की वाढतो."],
  ["en", "My phone's spelling checker is like my mother.", "It never listens, but it knows what I meant."],
  ["mr", "माझे नवीन वर्षाचे संकल्प म्हणजे दूध.", "चार दिवसांत नासतात."],
  ["en", "Building this cupboard was like a school exam.", "I finished early, and that worried me."],
  ["mr", "कस्टमर केअर म्हणजे कॉलेजमधलं प्रेम.", "नुसती वाट बघायची, आणि गाणी ऐकायची."],
  ["en", "Our water supply is like my salary.", "It comes for a short time, and everybody's waiting with a bucket."],
  ["mr", "आमचं वायफाय मांजरासारखं आहे.", "एकाच कोपऱ्यात सापडतं, आणि बोलावलं, की येत नाही."],
  ["mr", "शेजाऱ्यांचं ड्रिल मशीन म्हणजे न सांगता येणारा पाहुणा.", "हमखास रविवारी दुपारी."],
];

MORE[15] = [
  ["en", "My mother, on the phone to her sister: \"I can't talk now, I'm in a hurry.\"", "That was at four. It's now seven."],
  ["mr", "आई, फोनवर मावशीशी: 'नंतर बोलते, घाईत आहे.'", "हे चार वाजता. आता सात वाजलेत."],
  ["en", "My father, teaching me to drive: \"Relax. Relax. RELAX!\"", "Until then, one of us was relaxed."],
  ["mr", "बाबा, गाडी शिकवताना: 'घाबरू नकोस! घाबरू नकोस!'", "तोवर कोणीच घाबरलं नव्हतं."],
  ["en", "The waiter asked, \"Is everything all right?\"", "\"Wonderful,\" <span class=end>we all said, hiding the soup.</span>"],
  ["mr", "वेटरने विचारलं, 'जेवण कसं झालंय?'", "'छान!' <span class=end>आम्ही सगळे एका सुरात खोटं बोललो.</span>"],
  ["en", "My boss looked in and said, \"Do you have a minute?\"", "An hour later he asked for another one."],
  ["mr", "बॉस म्हणाले, 'एक मिनिट आहे का?'", "तासाभराने म्हणाले, 'अजून एक?'"],
];

MORE[16] = [
  ["en", "My flatmate writes her name on all her food in the fridge.", "On my box she's written, \"Also mine.\""],
  ["mr", "रूममेट फ्रिजमधल्या त्याच्या डब्यांवर नाव लिहितो.", "माझ्या डब्यावर त्याने लिहिलंय, 'हाही माझाच'."],
  ["en", "My father has finally learnt to shop online.", "He rang them to bargain."],
  ["mr", "बाबा ऑनलाइन खरेदी शिकले.", "आता कस्टमर केअरशी घासाघीस करतात."],
  ["en", "I asked the tailor if my suit would be ready for the wedding.", "He asked if we'd be having another one."],
  ["mr", "शिंप्याला विचारलं, 'लग्नाचे कपडे कधी मिळतील?'", "तो म्हणाला, 'लग्न झाल्यावर निवांत या.'"],
  ["en", "My neighbour says that she never gossips.", "She just keeps us informed, floor by floor."],
  ["mr", "शेजारचे काका म्हणतात, 'मी कधी तक्रार करत नाही.'", "सोसायटीच्या वहीत लिहितात. तिसरी वही चालू आहे."],
];

MORE[17] = [
  ["en", "My uncle is allowed one sweet a day.", "It's June, and he's already eaten September."],
  ["mr", "काकांना रोज एकच गोड खायची परवानगी आहे.", "आता जून आहे. काकांचा सप्टेंबर खाऊन झालाय."],
  ["en", "I've named my plants after my relatives.", "Uncle Suresh takes the most water, and nothing ever comes of it."],
  ["mr", "कुंडीतल्या रोपांना नातेवाइकांची नावं दिली.", "सुरेशकाका सर्वांत जास्त पाणी पितात. फळ मात्र काहीच नाही."],
  ["en", "My gym has mirrors on every wall.", "From every side, I look like somebody who's leaving."],
  ["mr", "जिममध्ये चारही भिंतींवर आरसे आहेत.", "कुठूनही बघितलं, तरी मी निघायच्याच तयारीत."],
  ["en", "My brother cooks once a year.", "We keep the fire brigade's number beside the salt."],
  ["mr", "भाऊ वर्षातून एकदाच स्वयंपाक करतो.", "मिठाच्या डब्यावर अग्निशमन दलाचा नंबर आहे."],
];
