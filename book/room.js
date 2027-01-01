/* Each scene is rehearsed aloud. Nothing spoken is captured or sent. */
const ROOM = (() => {
  const styles = ["Playful", "Sarcastic", "About yourself", "Unexpected", "Polite way out"];
  const scenes = {
    wedding: ["Wedding", "An aunty spots you by the buffet.", "A little warmth keeps the conversation friendly. A direct boundary works too.",
      ["So, when’s your turn?", "मग तुझं लग्न कधी?"],
      ["You’re on the guest list. We’re still casting the lead.", "तुमचं आमंत्रण पक्कं. मुख्य भूमिकेसाठी ऑडिशन चालू आहे.", "Treat the wedding like a film. Give her a part in it."],
      ["Hang on, I’ll check the family group. They usually know first.", "फॅमिली ग्रुपवर बघू का? तिथे मला सगळं आधी कळतं.", "Give the family grapevine official powers."],
      ["I’m still working up to a shared Netflix account.", "सध्या तरी माझा डबा कुणाला द्यायला जीवावर येतं.", "Shrink the commitment to one tiny thing you struggle to share."],
      ["The photographer’s ready. He’s asked me to find one more person.", "फोटोग्राफर तयार आहे. जोडप्याच्या फोटोत एक माणूस कमी पडतोय.", "Describe the missing partner as a technical problem."],
      ["I’ll tell you first. Now, who made this shrikhand?", "तुम्हाला पहिलं सांगीन. पण हे श्रीखंड कुणी केलंय?", "Give a warm promise, then switch to something you both enjoy."]],
    friends: ["Friends", "The last friend arrives as everyone’s paying.", "Tease a habit only when your friend enjoys the joke.",
      ["Did I miss anything?", "काय मिस केलं मी?"],
      ["Just dinner. Perfect timing for the bill.", "फक्त जेवण. बिलासाठी अगदी वेळेत!", "Turn bad timing into very good timing."],
      ["No, we brought these empty plates from home.", "नाही रे, रिकामी ताटं घरूनच आणली होती.", "Pretend the obvious evidence has another explanation."],
      ["My whole story. People are calling you lucky.", "माझी अख्खी गोष्ट. बाकीचे तुझा हेवा करतायत.", "Make your own storytelling the real problem."],
      ["We elected you treasurer. Unanimously.", "तुझी खजिनदार म्हणून निवड झाली. एकमताने.", "Turn an ordinary dinner into an election."],
      ["Only the menu. What can we order for you?", "मेनू बघायचा राहिला तुझा. काय मागवू?", "Offer a way back into the group."]],
    office: ["Office", "A teammate ends a long meeting.", "With a client or manager, prefer a helpful answer over a sharp one.",
      ["Can we have a quick follow-up?", "एक छोटासा फॉलोअप कॉल घेऊ या?"],
      ["Only if we use a chess clock.", "घेऊ या. बुद्धिबळातलं घड्याळ लावू या.", "Make the time limit visible."],
      ["Absolutely. I kept the rest of the year free.", "नक्की. बाकीचं वर्ष मोकळंच ठेवलंय.", "Stretch ‘quick’ to a ridiculous length."],
      ["Give me a second to remember what I do here.", "माझं मूळ काम काय तेवढं आठवू दे आधी.", "Describe what too many meetings have done to you."],
      ["Can we send our calendars and let them fight it out?", "आपली कॅलेंडरं पाठवू या? त्यांना आपसात ठरवू दे.", "Give a boring object a mind of its own."],
      ["Could we try three lines in the chat first?", "आधी चॅटमध्ये तीन ओळींत जमेल का बघू या?", "Offer a smaller version of the same task."]],
    date: ["First date", "You’re both studying the dessert menu.", "Keep the teasing about yourself until you know each other better.",
      ["Are you always this decisive?", "नेहमी इतका वेळ लागतो का ठरवायला?"],
      ["I’ve ruled out the menu cover.", "मेनूचं कव्हर नको, एवढं नक्की.", "Claim a tiny, useless victory."],
      ["Yes. This is my lightning round.", "हो. ही माझी रॅपिड फायर राउंड आहे.", "Call the slowest moment your speed round."],
      ["I once missed a train choosing a window seat.", "खिडकीची सीट निवडेपर्यंत एकदा ट्रेन गेली.", "Offer a worse example from your own life."],
      ["I’m waiting for the cake to make the first move.", "केकनेच पहिलं पाऊल उचलावं असं वाटतंय.", "Give the dessert a role in the date."],
      ["Let’s each pick one and share. Deal?", "एकेक घेऊ आणि दोन्ही वाटून खाऊ. चालेल?", "Turn the decision into something to do together."]],
    silence: ["Awkward silence", "Your story ends. The entire table goes quiet.", "One line is enough. Give someone else the floor.",
      ["Well…", "मग…"],
      ["Wow. Even the cutlery stopped to listen.", "बसल्या बसल्या एवढी शांत दाद पहिल्यांदाच मिळाली.", "Treat the quiet as attention, right down to the spoons."],
      ["Please, one laugh at a time.", "जरा एकेक करून हसा, प्लीज.", "Pretend you have the opposite problem."],
      ["I liked it better in my head.", "डोक्यात जास्त भारी वाटलं होतं.", "Admit the gap between rehearsal and reality."],
      ["Did we just observe a minute’s silence for that joke?", "विनोदाला श्रद्धांजली म्हणून एक मिनिट मौन का?", "Turn the pause into a ceremony."],
      ["Anyway, how was your trip?", "बरं, तुझी ट्रिप कशी झाली?", "Let the moment end without demanding a laugh."]],
    tease: ["Friendly teasing", "A close friend sees your overstuffed backpack.", "If it feels mean, skip the joke and say you don’t like that comment.",
      ["Moving house?", "घर बदलायचा बेत आहे का?"],
      ["Just the kitchen. Can you take the fridge?", "फक्त स्वयंपाकघर. फ्रिज जरा धरशील?", "Accept the premise and give your friend a job."],
      ["No, this is the travel size.", "नाही रे, ही तर छोटी बॅग आहे.", "Present the obvious excess as restraint."],
      ["I packed light. Then I packed for the person I really am.", "आधी गरजेपुरतं भरलं. मग माझ्या सगळ्या शंकांसाठी भरलं.", "Let your own worries explain the extra weight."],
      ["Someone’s already renting the front pocket.", "पुढचा कप्पा भाड्याने दिलाय.", "Treat the bag as actual real estate."],
      ["You’ll be glad I brought snacks. Want some?", "खाऊ आणलाय म्हणून बरं वाटेल तुला. घेणार?", "Offer a benefit instead of defending the bag."]]
  };
  const keys = Object.keys(scenes);
  function render(key,lang,choice=-1,said=false) {
    const i = keys.indexOf(key), j = lang === "mr" ? 1 : 0;
    if (i < 0) return `<main class="wrap room"><h1 tabindex="-1">Real-life comedy practice</h1>
      <p class="lead">Pick a moment. Say the first reply that comes to mind, then try a different tone. <b>No microphone or typing needed.</b></p>
      <ul class="workshop-list">${keys.map((k,x)=>`<li class="k${x*2}"><a href="#room-${k}"><small>${scenes[k][0]}</small><b lang="${lang}">“${scenes[k][3][j]}”</b>${scenes[k][1]}</a></li>`).join("")}</ul>
      <div class="practice-links"><a href="#workshops">Advanced workshops</a><a href="#contents">All lessons</a></div></main>`;
    const scene=scenes[key], answer=scene[choice+4];
    return `<main class="wrap room"><a href="#room">All situations</a>
      <div class="room-grid"><section><h1 tabindex="-1">${scene[0]}</h1><p>${scene[1]}</p>
      <blockquote class="joke" lang="${lang}">“${scene[3][j]}”</blockquote>
      <p>What would you say? <b>Try it aloud.</b></p>
      ${said ? "" : '<button data-tones class="go">Compare five replies</button>'}</section>
      ${said ? `<section class="tone"><h2 tabindex="-1">Try a different tone</h2>
        <div class="row">${styles.map((s,k)=>`<button data-tone="${k}" aria-pressed="${k===choice}">${s}</button>`).join("")}</div>
        <div aria-live="polite"><p class="joke" lang="${lang}">${BUILD.whole(answer[j])}</p><p><b>How it works</b> · ${answer[2]}</p></div>
        <p class="note2">${scene[2]}</p><p>Now change one detail and say it in your own words.</p>
        <div class="practice-links"><a class="btn go" href="#room-${keys[(i+1)%keys.length]}">Next situation</a><button data-feedback>Give feedback</button></div></section>` : ""}
      </div></main>`;
  }
  return {scenes,keys,styles,render};
})();
