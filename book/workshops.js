/* Optional practice. Each example is followed by a choice, an oral attempt and a later challenge. */
const WORKSHOPS = (() => {
  const lessons = {
    8: {
      title: "Go one step too far", goal: "Turn a late friend into a running joke.",
      idea: "Keep <b>one habit</b>. Change the scale. What would have to happen for a whole family to measure how late your friend is?",
      choose: "Which line makes the same problem bigger?",
      tryIt: "Take a friend who <b>packs for every emergency</b>. Say what they brought. Now make the whole trip depend on it.",
      later: "Tomorrow, pick a different habit. Say it in <b>three sizes</b>. If the middle line is the biggest, move it to the end.",
      en: {
        demo: ["We invited Dev to the wedding. He arrived at the baby's first birthday.", "He leaned in and told the baby, “Sorry. Traffic.”", "The apology goes to someone who didn't exist when the journey began."],
        q: "Dad kept the receipt for my first school uniform.",
        o: [["He keeps them all in a biscuit tin.", "A detail about storage. The habit stays the same size."],["He’s returning it. My son’s outgrown it.", "Dad expects a refund a whole generation later.",1],["He also keeps every school photograph.", "That changes the subject from receipts to photographs."]],
        task: ["For a weekend trip, Neha packed a spare tyre.", "Good thing too. The pilot needed it.", "An ordinary precaution grows to the size of a plane."]
      },
      mr: {
        demo: ["सम्याला लग्नाला बोलावलं होतं. तो बारशाला आला.", "बाळाला म्हणाला, “सॉरी रे, ट्रॅफिक होता.”", "सम्या निघाला तेव्हा ज्याचा जन्मही झाला नव्हता, त्यालाच तो उशीर झाल्याचं कारण सांगतोय."],
        q: "बाबा प्रत्येक पावती जपून ठेवतात. माझ्या पहिल्या गणवेशाचीसुद्धा आहे.",
        o: [["सगळ्या पावत्या तारखेनुसार डब्यात ठेवतात.", "कुठे ठेवल्यात ते कळलं. सवय आणखी पुढे गेली नाही."],["माझ्या मुलाला घट्ट होतोय. बदलायला गेलेत.", "दुसरी पिढी आली तरी पावतीचा उपयोग होईल असं बाबांना वाटतंय.",1],["माझे पहिलीपासूनचे सगळे फोटोही जपून ठेवलेत.", "विषय पावत्यांवरून फोटोंवर गेला."]],
        task: ["सहलीला जाताना नेहाने जादा टायर घेतला होता.", "बरं झालं. एसटीच पंक्चर झाली.", "स्वतःची तयारी अख्ख्या बसला कामी आली."]
      }
    },
    10: {
      title: "Bring back an old line", goal: "Use a friend's own words when the tables turn.",
      idea: "A <b>callback</b> gives an old line a new job. Leave a gap. When the situation changes, bring back just enough words for your friend to recognise it.",
      choose: "Which reply uses the earlier words in a new situation?",
      tryIt: "A friend calls the first attempt <b>a practice round</b>. Later, use those words to get out of something else. Say your reply before you look.",
      later: "Next time you're with friends, listen for <b>one unusual phrase</b>. If a second meaning comes up, try it once. Let it go if the moment passes.",
      en: {
        demo: ["At dinner Dad said, “Phones away. Family time.” Later he asked for the Wi-Fi password.", "I said, “All one word. FamilyTime.”", "The rule comes back as the password. Dad has to type his own advice."],
        q: "At the gym, Mira says, “One more won’t hurt.” At lunch she asks if she should order another dessert.",
        o: [["I thought you were full.", "This could work without the gym scene."],["You said that at the gym.", "You point out the link but leave the reply to her."],["One more won’t hurt, coach.", "Her own advice now orders dessert.",1]],
        task: ["After cards, my friend handed me the bill. “You said you’d pay.”", "“That was a practice round.”", "The excuse moves from a game to a promise."]
      },
      mr: {
        demo: ["आई म्हणाली, “जेवताना फोन बाजूला. घरच्यांना वेळ दे.” नंतर तिने वायफायचा पासवर्ड विचारला.", "“घरच्यांनावेळदे. मध्ये स्पेस नाही.”", "आता आईलाच स्वतःचा सल्ला टाइप करावा लागेल."],
        q: "जिममध्ये मीराचं एकच वाक्य, “आणखी एक सहज जमेल.” दुपारी तिने विचारलं, “आणखी एक गुलाबजाम घेऊ?”",
        o: [["तुझं पोट भरलं होतं ना?", "जिमचा प्रसंग नसला तरी हे उत्तर चालेल."],["जिममध्ये काय म्हणाली होतीस?", "आठवण करून दिली, पण उत्तर तिच्यावर सोडलं."],["आणखी एक सहज जमेल, मॅडम.", "जिममधला सल्ला आता गुलाबजामसाठी वापरला.",1]],
        task: ["पत्ते खेळून झाले. मित्र म्हणाला, “बिल तू भरणार होतास ना?”", "“ती प्रॅक्टिस राउंड होती.”", "खेळातली सबब आता बिल भरताना वापरली."]
      }
    },
    11: {
      title: "Turn the joke on yourself", goal: "Answer a tease without making a new target.",
      idea: "With friends who enjoy teasing, <b>accept the description</b> and invent a ridiculous benefit. If a remark hurts, you can simply ask them to stop.",
      choose: "Which answer accepts the tease and gives it an upside?",
      tryIt: "Someone says you take forever to choose food. Give yourself <b>a very important job</b> that explains the delay.",
      later: "Try the line in two voices, warm and annoyed. Ask a friend <b>which one sounded playful</b>. Drop the line if either of you feels uncomfortable.",
      en: {
        demo: ["“You’re still using that ancient phone?”", "“Yes. The museum lets me take it home on weekends.”", "The phone really is old. Now you're its curator."],
        q: "“You always wear the same shirt.”",
        o: [["“Makes it easy for the paparazzi.”", "One shirt becomes a favour to the press.",1],["“I own three just like this.”", "That explains the shirt without changing the picture."],["“Have you seen your shoes?”", "You’ve put the other person on defence."]],
        task: ["“Still reading the menu?”", "“I’m proofreading it. One more page.”", "A slow diner becomes an editor."]
      },
      mr: {
        demo: ["“अजून तोच खटारा फोन?”", "“हो. वस्तुसंग्रहालयवाले रविवारी घरी नेऊ देतात.”", "फोन जुना आहे हे मान्य केलं. आता तो थेट संग्रहालयात पोहोचला."],
        q: "“तुझा फोटो काढावा तेव्हा हाच शर्ट!”",
        o: [["“फॅन्सना ओळखायला सोपं जातं.”", "एकच शर्ट घालणं ही आता फॅन्सची सोय झाली.",1],["“असे तीन शर्ट आहेत माझ्याकडे.”", "कारण दिलं, पण चित्र बदललं नाही."],["“तुझे बूट बघितलेस का?”", "आता समोरच्याला स्वतःची बाजू मांडावी लागेल."]],
        task: ["“अजून मेनू वाचणं चालूच आहे?”", "“शुद्धलेखन तपासतोय. एक पान राहिलंय.”", "ऑर्डर द्यायच्या आत संपादकाचं काम सुरू झालं."]
      }
    },
    12: {
      title: "Give the story something to lose", goal: "Make a small mistake matter to the listener.",
      idea: "Before the mistake, tell us <b>what you desperately want</b>. Then put the one person who could ruin it in the room.",
      choose: "Which detail gives the listener a reason to worry?",
      tryIt: "You want to impress someone with your cooking. Let <b>one sound at the door</b> expose you. Tell it in two breaths.",
      later: "Tomorrow, tell a true story about a small mistake. Ask your listener <b>what you were hoping for</b>. If they hesitate, move that detail earlier.",
      en: {
        demo: ["I was interviewing for a job teaching children to be independent. Halfway through, Mum walked in.", "“Have you told them how independent you are?”", "The job makes an ordinary interruption dangerous."],
        q: "Your alarm rings in the middle of a meeting. What should we know first?",
        o: [["I’d set the alarm last Tuesday.", "The date doesn't give you anything to lose."],["I was pitching a course on staying focused.", "Now a distraction could cost you the sale.",1],["I’d picked a very loud ringtone.", "That tells us how it sounds, not why it matters."]],
        task: ["I told my date I’d spent all afternoon making dinner. The doorbell rang.", "“Sir, you forgot your free garlic bread.”", "The extra food gives away the order. Stop before the explanation."]
      },
      mr: {
        demo: ["मुलांना स्वावलंबी कसं बनवायचं यावर माझं ऑनलाइन भाषण होतं. मध्येच आई आली.", "“स्वतःची कामं स्वतः करतोस हे सांगितलंस का?”", "आईची मदत नेमकी स्वावलंबनाच्या भाषणात आली."],
        q: "मीटिंगमध्ये माझ्या फोनचा गजर वाजला. त्याआधी काय सांगशील?",
        o: [["गजर मंगळवारी लावला होता.", "दिवस कळला, पण बिघडणार काय ते कळलं नाही."],["लक्ष विचलित होऊ नये यावर माझी कार्यशाळा होती.", "आता माझ्याच कार्यशाळेवरचा विश्वास धोक्यात आला.",1],["गजराचा आवाज फार मोठा होता.", "आवाज कळला. तो का नको होता ते अजून कळलं नाही."]],
        task: ["सासूबाईंना सांगितलं, “पुरणपोळ्या घरीच केल्या.” तेवढ्यात बेल वाजली.", "“ताई, पोळ्यांबरोबरचं तूप दुकानातच राहिलं!”", "तुपामुळे पोळ्या कुठून आल्या ते कळलं. इथेच थांब."]
      }
    }
  };
  function screens(n, l) {
    const lesson = lessons[n], { demo, q, o, task } = lesson[l];
    const reveal = ([a, b, note]) => ({ l, a, b, n: note, label: "Show one ending" });
    return [
      { id: "demo", h: lesson.title, words: lesson.idea, show: reveal(demo) },
      { id: "decide", h: lesson.choose, quiz: { l, q, o, tip: 1 } },
      { id: "speak", h: "Say yours first", words: lesson.tryIt, show: reveal(task) },
      { id: "later", h: "Try it away from the screen", words: lesson.later }
    ];
  }
  return { lessons, screens };
})();
