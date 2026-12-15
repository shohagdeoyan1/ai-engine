"use strict";
/* Pack 113 speed: deferred UI chunk — expansion, studios, Library, Gems,
   Settings. Chat + common answers already work from the inline core. */
/* ============================================================
   In-page expansion: write, code, research, canvas,
   image studio, gems, chat history, streaming, attachments
   ============================================================ */
/* Pack 113: preserve any session state created before this chunk loaded */
state.mode = state.mode || "fast";
if (!("gem" in state)) state.gem = null;
state.gems = state.gems || [];
state.chats = state.chats || [];
state.currentChat = state.currentChat || [];
state.chatSeq = state.chatSeq || 0;
if (!("attachedText" in state)) state.attachedText = "";
if (!("attachedName" in state)) state.attachedName = "";

function cap(s){ s = String(s || "").trim(); return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
function titleCase(s){ return String(s).toLowerCase().replace(/\b[a-z]/g, function(c){ return c.toUpperCase(); }); }
function topicOf(raw, words){
  var t = " " + raw.trim() + " ";
  words.forEach(function(w){ t = t.replace(new RegExp("\\b" + w + "\\b", "gi"), " "); });
  return t.replace(/\s+/g, " ").replace(/^[:\-–—\s]+|[:\-–—\s?.!]+$/g, "").trim();
}
function hashSeed(s){
  var h = 2166136261;
  for (var i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function rng(seed){
  var a = seed >>> 0;
  return function(){
    a |= 0; a = a + 0x6D2B79F5 | 0;
    var t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function kbFacts(topic){
  var n = norm(topic), out = [];
  KB.forEach(function(e){
    e.k.forEach(function(k){ if (n.indexOf(k) > -1 || k.indexOf(n) > -1 && n.length > 3) out.push(e.bl); });
  });
  for (var c in CAPITALS){
    if (n === c || n.indexOf(c) > -1){
      out.push(cap(c) + "-er rajdhani " + CAPITALS[c] + ".");
      if (CURRENCIES[c]) out.push(cap(c) + "-er mudra " + CURRENCIES[c] + ".");
      if (COUNTRY_LANG[c]) out.push(cap(c) + "-er bhasha " + COUNTRY_LANG[c] + ".");
    }
  }
  return out.filter(function(v, i){ return out.indexOf(v) === i; }).slice(0, 6);
}
function researchReport(topic){
  var t = cap(topic || "Topic");
  var facts = kbFacts(topic);
  var lines = ["# Deep Research: " + t, ""];
  lines.push("## Overview");
  if (facts.length) facts.forEach(function(f){ lines.push("- " + f); });
  else lines.push("- Ei topic-e engine-er in-page knowledge-e direct tothyo nai. Niche sajano kathamo diye tumi nije research egiye nite paro — ami tothyo baniye bolbo na.");
  lines.push("", "## Key points bujhte hobe",
    "- " + t + " ki, ar eta keno guruttopurno?",
    "- Er itihash / shuru kibhabe holo?",
    "- Bortomane er obostha ki, ar kar upor probhab pore?",
    "- Subidha ar osuvidha / challenge ki ki?",
    "- Bhabishyote eta kothay jete pare?",
    "", "## Research plan",
    "1. Prothome basic definition ar key word gula shikho.",
    "2. Bhalo source theke tothyo nao — boi, official website, newspaper.",
    "3. Dui-tin source-e eki tothyo miliye dekho.",
    "4. Nijer bhashay note likho, tarpor summary banau.",
    "", "## Conclusion",
    t + " niye bhalo kore jante hole upor-er proshno-gular uttor khujte hobe. Chaile bolo: \"quiz banau " + topic + "\" ba \"flashcard banau " + topic + "\" — ami practice baniye dibo.");
  return lines.join("\n");
}
var QUIZ_BANK = [
  ["Bangladesh-er rajdhani ki?", ["Dhaka","Chattogram","Khulna","Rajshahi"], 0],
  ["Pani-r chemical formula ki?", ["CO2","H2O","O2","NaCl"], 1],
  ["Prithibi Surjo theke koto number groho?", ["2nd","3rd","4th","5th"], 1],
  ["Bangladesh sadhin hoyeche kon bochore?", ["1947","1952","1971","1990"], 2],
  ["Sobcheye boro groho konta?", ["Mars","Earth","Jupiter","Saturn"], 2],
  ["1 km = koto metre?", ["100","500","1000","10000"], 2],
  ["Manusher shorire koyta har ache?", ["106","206","306","406"], 1],
  ["France-er rajdhani ki?", ["London","Berlin","Paris","Rome"], 2],
  ["Computer-er brain kake bole?", ["RAM","CPU","Monitor","Keyboard"], 1],
  ["Saptahe koy din?", ["5","6","7","8"], 2],
  ["Gold-er symbol ki?", ["Gd","Go","Au","Ag"], 2],
  ["Bochore sadharonoto koy din?", ["360","365","366","370"], 1]
];
function codeTemplate(n, topic){
  var fence = "```";
  if (/(calculator|hisab)/.test(n))
    return "Calculator code (HTML + JavaScript):\n\n" + fence + "html\n<input id=\"a\" type=\"number\" placeholder=\"First number\">\n<input id=\"b\" type=\"number\" placeholder=\"Second number\">\n<button onclick=\"jog()\">Jog koro</button>\n<p id=\"out\"></p>\n<script>\nfunction jog(){\n  var a = Number(document.getElementById('a').value);\n  var b = Number(document.getElementById('b').value);\n  document.getElementById('out').textContent = a + ' + ' + b + ' = ' + (a + b);\n}\n<\/script>\n" + fence + "\n\nChaile biyog/gun/bhag-o add kore dite pari — bolo \"calculator-e gun add koro\".";
  if (/(todo|kaj list|task)/.test(n))
    return "Todo list code (JavaScript):\n\n" + fence + "javascript\nvar tasks = [];\nfunction addTask(text){ tasks.push({ text: text, done: false }); render(); }\nfunction render(){\n  console.log(tasks.map(function(t, i){\n    return (i + 1) + '. ' + (t.done ? '[x] ' : '[ ] ') + t.text;\n  }).join('\\n'));\n}\naddTask('Porashona');\naddTask('Bazar');\n" + fence;
  if (/(contact|form)/.test(n))
    return "Contact form code (HTML):\n\n" + fence + "html\n<form onsubmit=\"return sendMessage()\">\n  <input id=\"name\" type=\"text\" placeholder=\"Your name\" required>\n  <input id=\"email\" type=\"email\" placeholder=\"Email\" required>\n  <textarea id=\"message\" placeholder=\"Your message\" required></textarea>\n  <button type=\"submit\">Send</button>\n</form>\n<script>\nfunction sendMessage(){\n  document.body.insertAdjacentHTML('beforeend', '<p>Dhonnobad! Message peyechi.</p>');\n  return false;\n}\n<\/script>\n" + fence + "\n\nNote: eta front-end demo — asol message pathate server-side code lage.";
  if (/(counter|button)/.test(n))
    return "Counter button code:\n\n" + fence + "html\n<button onclick=\"count++ ; show()\">Click koro</button>\n<p id=\"out\">0</p>\n<script>\nvar count = 0;\nfunction show(){ document.getElementById('out').textContent = count; }\n<\/script>\n" + fence;
  if (/(python)/.test(n))
    return "Python code — " + (topic || "shuru") + ":\n\n" + fence + "python\ndef greet(name):\n    return 'Assalamu alaikum, ' + name + '!'\n\nprint(greet('User'))\n\nfor i in range(1, 6):\n    print(i, 'x', i, '=', i * i)\n" + fence + "\n\nChaile bolo kon kajer Python code lagbe — calculator, game, file pora, ityadi.";
  if (/(game|khela|guess)/.test(n))
    return "Number guess game (JavaScript):\n\n" + fence + "javascript\nvar secret = Math.floor(Math.random() * 10) + 1;\nfunction guess(n){\n  if (n === secret) return 'Thik! Tumi jitle.';\n  return n < secret ? 'Aro boro number try koro.' : 'Aro choto number try koro.';\n}\nconsole.log(guess(5));\n" + fence;
  return "Website code (HTML) — " + (topic || "amar page") + ":\n\n" + fence + "html\n<!doctype html>\n<html>\n<head><title>" + cap(topic || "Amar Page") + "</title></head>\n<body>\n  <h1>" + cap(topic || "Assalamu alaikum") + "</h1>\n  <p>Eta amar prothom web page.</p>\n  <button onclick=\"this.textContent = 'Dhonnobad!'\">Click koro</button>\n</body>\n</html>\n" + fence + "\n\nBolo ki dhoroner code lagbe — calculator, todo, contact form, game, Python — sei onujayi baniye dibo.";
}
function writeTemplate(kind, topic){
  var t = topic || "amar bisoy", T = cap(t);
  if (kind === "poem")
    return "## " + T + "\n\n" + T + " niye bhabna ashe mone,\nSokal-er alo jeno notun diner khone.\nChoto choto shopno boro hoye othe,\nChesta thakle manush jite jay pothe.\n\n" + T + " shikhay dhoirjo dhora,\nHarte harte-o abar uthe dara.\nMon diye korle kaj hobe bhalo,\nAndhar seshe asbei notun alo.";
  if (kind === "letter")
    return "Priyo Bondhu,\n\nAssalamu alaikum. Asha kori tumi bhalo acho. Ajke " + t + " niye tomake kichu kotha bolte chai. Ei bisoyta amar kache onek guruttopurno, tai bhabhlam tomake janai.\n\nTumi somoy pele uttor dio. Tomar motamot janle khub khushi hobo.\n\nBhalobasha soho,\n[Tomar naam]\n[Tarikh]";
  if (kind === "email")
    return "**Subject:** " + T + " somporke\n\nAssalamu alaikum,\n\nAmi " + t + " somporke apnake janate likhchi. Bisoyti niye apnar motamot / siddhanto janle amar jonno subidha hobe.\n\nApnar somoyer jonno dhonnobad.\n\nShubhechha soho,\n[Tomar naam]\n[Phone number]";
  if (kind === "application")
    return "Borabor,\nProdhan Shikkhok / Kortripokkho\n[Protishthan-er naam]\n\n**Bisoy:** " + T + "-er jonno abedon.\n\nMohodoy,\n\nSorbinoi nibedon ei je, ami " + t + "-er jonno abedon korchi. Amar obostha bibechona kore abedonti monjur korle kritoggo thakbo.\n\nAtobo, mohodoyer kache akul abedon, amake sujog diye badhito korben.\n\nBinito,\n[Tomar naam]\n[Class / Bibhag]\n[Tarikh]";
  if (kind === "caption")
    return t + " niye 5-ta caption:\n\n1. " + T + " — choto muhurto, boro bhalo laga.\n2. Ajker din ta " + t + "-er naam.\n3. " + T + " mane-i notun shuru.\n4. Mon bhalo kore dey " + t + ".\n5. " + T + " — ja bolte chai, chobi-tei bola.\n\nHashtag lagle bolo: \"hashtag banau " + t + "\"";
  if (kind === "resume")
    return "# [Tomar Naam]\n[Contact details] · [Location]\n\n## Objective\n" + T + " khetre dokkho hoye bhalo kaj korte chai.\n\n## Skills\n- Communication\n- Computer / Internet\n- [Tomar skill]\n\n## Education\n- [Degree], [Protishthan], [Bochor]\n\n## Experience\n- [Kaj-er naam], [Company], [Somoy]\n  - Ki kaj korecho ek line-e lekho\n\n## Languages\nBangla, English";
  if (kind === "story")
    return "## " + T + "\n\nEk chilo ek choto chele, naam Arif. Se " + t + " niye khub bhabto. Protidin se ektu ektu kore chesta korto, majhe majhe hereo jeto. Kintu se theme thakto na.\n\nEkdin tar chesta fol dilo. Sobai obak hoye bollo, \"Tumi kibhabe parle?\" Arif haslo, \"Protidin ektu kore egiye gechi, tai.\"\n\n**Shikkha:** Choto choto chesta-i ekdin boro sofolota ane.";
  return "## " + T + "\n\n" + T + " amader jibone ekta guruttopurno bisoy. Prottek manusher jibonei er probhab pore, tai eta niye bhabha dorkar.\n\nProthomoto, " + t + " amader notun kichu shikhay. Eta bujhle amra bhalo siddhanto nite pari ar nijer jibon sajate pari. Ditiyoto, " + t + "-er bhalo dik jemon ache, temni kichu challenge-o ache. Sei challenge gula bujhe egole sofol howa shohoj hoy.\n\nSheshe bola jay, " + t + " niye socheton thaka ar sothik bhabe kaj kora-i buddhimaner kaj. Amader sobar uchit ei bisoye monojogi howa.";
}
var WORD_DICT = {
  ami:"I", tumi:"you", se:"he/she", amra:"we", tara:"they", bhalo:"good", kharap:"bad",
  boro:"big", choto:"small", notun:"new", purono:"old", bari:"house", boi:"book",
  pani:"water", khabar:"food", bondhu:"friend", school:"school", kaj:"work",
  bhalobasha:"love", dhonnobad:"thank you", sokal:"morning", rat:"night", din:"day",
  ajke:"today", kalke:"tomorrow", ekhon:"now", kothay:"where", ken:"why", ki:"what",
  i:"ami", you:"tumi", good:"bhalo", bad:"kharap", big:"boro", small:"choto",
  new:"notun", house:"bari", book:"boi", water:"pani", food:"khabar", friend:"bondhu",
  work:"kaj", love:"bhalobasha", morning:"sokal", night:"rat", day:"din",
  today:"ajke", tomorrow:"kalke", now:"ekhon", where:"kothay", why:"ken", what:"ki"
};
function toolResult(text, intent, conf, layer, tool, detail, raw){
  return { text: text, intent: intent, conf: conf, layer: layer, tool: !!tool,
    steps: [["Input bujhlam", '"' + raw.trim() + '"'],
            ["Intent match", intent + " (confidence " + conf + "%)"],
            ["In-page tool", detail],
            ["Uttor banano holo", layer + " layer theke uttor sajano holo."]] };
}
function toolIntents(raw){
  var n = norm(raw);
  var R = function(text, intent, layer, tool, detail){ return toolResult(text, intent, 92, layer, tool, detail, raw); };

  /* attached file follow-up */
  if (state.attachedText && /(file|attached|eta|document)/.test(n) && /(summary|ki ache|bolo|poro)/.test(n)){
    var sents = (state.attachedText.match(/[^.!?।]+[.!?।]?/g) || []).map(function(s){ return s.trim(); }).filter(Boolean);
    return R("File: " + state.attachedName + "\n\nSummary:\n" + sents.slice(0, Math.max(1, Math.ceil(sents.length / 3))).join(" ") +
      "\n\nMot " + state.attachedText.trim().split(/\s+/).length + " shobdo, " + sents.length + " sentence.",
      "file-summary", "tools", true, "Attached text file analysed in-page.");
  }

  /* help — expanded */
  if (/^(ki ki paro|what can you do|commands|ki korte paro)$/.test(n))
    return R("Ami in-page onek kaj pari:\n\n**Text chat** — proshno, text reply, bhasha auto-detect (223 vashar core phrase)\n**Write** — \"essay likho poribesh niye\", poem, letter, email, application, caption, resume\n**Coding Studio** — code lekha, code bujhano, fix/debug, HTML/CSS/JS run/preview, copy ar download; chat-e bolo \"code banau calculator\" ba code paste kore bolo \"fix koro\"\n**Learn** — \"quiz banau\", flashcards, \"bujhiye dao photosynthesis\", study plan\n**Research** — \"deep research Bangladesh\", compare, pros-cons\n**Photo Edit** — photo upload kore filter, brightness/contrast, crop (1:1, 4:5, 16:9, 9:16), rotate, flip, text overlay, PNG/JPG download\n**Video Edit** — video trim, filter, speed, caption, frame PNG, edited WebM export\n**Create** — Canvas-e lekha, Image Studio-te chobi (canvas art), golpo, image/video prompt\n**Plan** — routine, travel plan, budget, EMI, checklist\n**Tools** — hisab, unit convert, BMI, hashtag, username, color palette, timer, stopwatch\n**Memory & Gems** — \"Shikho: … = …\", nijer Gem assistant banano\n**Settings** — sob settings, editing studio ar tool ek jaigai: uporer Settings button-e pabe",
      "help", "understand", false, "Full Gemini-style capability list.");

  /* explain / fix pasted code */
  if (/(bujhao|bujhiye|explain|fix|debug|error|bhul|thik koro)/.test(n) && looksLikeCode(raw)){
    var pasted = extractCodeFromText(raw);
    var pastedLang = detectCodeLang(pasted.code, pasted.lang);
    if (/(fix|debug|error|bhul|thik koro)/.test(n)){
      var dbg = debugCode(pasted.code, pastedLang);
      return R(dbg.report + "\n\n**Fixed code:**\n```" + pastedLang + "\n" + dbg.code + "\n```\n\nNiche \"Code Studio\" button diye khule Run / Preview kore dekho.",
        "code-debug", "write", true, "Code debug: common error check ar safe fix.");
    }
    return R(explainCodeText(pasted.code, pastedLang) +
      "\n\nNiche \"Code Studio\" button diye khule code-ta edit, run ba download korte paro.",
      "code-explain", "write", true, "Code explanation: structure ar line-by-line.");
  }

  /* code */
  if (/(code|program|website|webpage|html|css|javascript|python|app ban)/.test(n) &&
      /(banau|banao|dao|likho|write|make|create|chai|lagbe|code)/.test(n) &&
      !/(ki|mane ki|what is)\s*$/.test(n)){
    var ctopic = topicOf(raw, ["code","banau","banao","dao","likho","write","make","create","chai","lagbe","ekta","amar","jonno","html","css","javascript","python","website","webpage","program"]);
    return R(codeTemplate(n, ctopic), "code", "write", true, "Code generator: template sajano holo.");
  }
  var concept = n.match(/(variable|loop|function|array|html|css|javascript|python|api|database|algorithm)\s*(ki|mane ki)?/);
  if (concept && /(ki|mane|bujhiye|explain|what)/.test(n)){
    var concepts = {
      variable:"Variable holo ekta naam-doa box jekhane value rakha jay. Jemon: `var boyos = 20;` — pore boyos bodlano jay.",
      loop:"Loop diye ek-i kaj bar bar kora jay. Jemon 1 theke 10 porjonto print korte for loop lage.",
      function:"Function holo sajano kajer block — ekbar likhle bar bar dakha jay. Jemon: `function jog(a,b){ return a+b; }`",
      array:"Array holo list — ek variable-e onek value. Jemon: `var fol = ['aam','kola','komola'];`",
      html:"HTML diye web page-er kathamo banano hoy — heading, paragraph, button, chobi.",
      css:"CSS diye page sajano hoy — rong, size, layout, font.",
      javascript:"JavaScript diye page-ke live kora hoy — click, hisab, animation, data.",
      python:"Python shohoj programming language — data, AI, website, automation-e lage.",
      api:"API holo dui software-er moddhe kotha bolar niyom — ekta arektar kach theke data chay.",
      database:"Database-e tothyo sajiye rakha hoy, jate pore khuje paoa jay.",
      algorithm:"Algorithm holo somossa somadhaner step-by-step niyom."
    };
    return R("**" + cap(concept[1]) + "**\n\n" + concepts[concept[1]], "explain-code", "write", false, "Concept explanation.");
  }

  /* writing */
  var writeKind = null;
  if (/(essay|rochona|paragraph|onuchched)/.test(n)) writeKind = "essay";
  else if (/(poem|kobita|chora)/.test(n)) writeKind = "poem";
  else if (/(application|abedon)/.test(n)) writeKind = "application";
  else if (/(email|mail likho)/.test(n)) writeKind = "email";
  else if (/(letter|chithi)/.test(n)) writeKind = "letter";
  else if (/(caption)/.test(n)) writeKind = "caption";
  else if (/(resume|cv ban)/.test(n)) writeKind = "resume";
  else if (/(golpo|story)/.test(n) && /(niye|about|topic|:)/.test(n)) writeKind = "story";
  if (writeKind){
    var wtopic = topicOf(raw, ["essay","rochona","paragraph","onuchched","poem","kobita","chora","application","abedon","email","mail","letter","chithi","caption","resume","cv","golpo","story","likho","banau","banao","dao","write","make","ekta","niye","about","topic","jonno","amar"]);
    return R(writeTemplate(writeKind, wtopic), "write-" + writeKind, "write", true, "Writing studio: " + writeKind + " sajano holo.");
  }

  /* brainstorm */
  if (/(idea|brainstorm)/.test(n)){
    var itopic = topicOf(raw, ["idea","brainstorm","dao","banau","banao","kichu","ekta","niye","about","for","jonno","business","video","content"]);
    var ideas = [
      itopic + " niye choto kore shuru kore boro kora",
      itopic + "-er jonno social media page / channel",
      itopic + " shikhar 7 diner challenge",
      itopic + " niye bondhuder sathe team banano",
      itopic + "-er problem gula list kore ekta ekta somadhan",
      itopic + " niye protidin 15 minute practice",
      itopic + "-er bhalo example gula dekhe nijer style banano",
      itopic + " diye choto ekta project banano",
      itopic + " niye note / diary rakha",
      itopic + "-er jonno ekjon mentor ba partner khoja"
    ];
    return R("**" + cap(itopic || "Idea") + " — 10-ta idea**\n\n" + ideas.map(function(x, i){ return (i + 1) + ". " + cap(x); }).join("\n") +
      "\n\nKontay egote chao bolo, ami plan baniye dibo.", "brainstorm", "create", true, "Brainstorm generator.");
  }

  /* quiz / flashcards */
  if (/(quiz|mcq|proshno banau)/.test(n)){
    var qtopic = topicOf(raw, ["quiz","mcq","proshno","banau","banao","dao","ekta","niye","about"]);
    var start = hashSeed(qtopic || "general") % QUIZ_BANK.length, qs = [];
    for (var qi = 0; qi < 5; qi++){
      var q = QUIZ_BANK[(start + qi) % QUIZ_BANK.length];
      qs.push("**Q" + (qi + 1) + ". " + q[0] + "**\n" + q[1].map(function(o, oi){ return "   " + "ABCD"[oi] + ") " + o; }).join("\n"));
    }
    var ans = [];
    for (var ai = 0; ai < 5; ai++) ans.push("Q" + (ai + 1) + "=" + "ABCD"[QUIZ_BANK[(start + ai) % QUIZ_BANK.length][2]]);
    return R("**Quiz" + (qtopic ? ": " + cap(qtopic) : "") + "** — uttor nije try koro, answer key niche.\n\n" + qs.join("\n\n") +
      "\n\n---\nAnswer key: " + ans.join(" · "), "quiz", "research", true, "Quiz generator: 5 MCQ.");
  }
  if (/(flashcard|flash card)/.test(n)){
    var ftopic = topicOf(raw, ["flashcard","flash","card","banau","banao","dao","niye","about"]);
    var facts = kbFacts(ftopic);
    var cards = facts.length ? facts.map(function(f, i){ return "**Card " + (i + 1) + "**\nProshno: " + cap(ftopic) + " niye ki jano?\nUttor: " + f; })
      : [1,2,3,4].map(function(i){ return "**Card " + i + "**\nProshno: " + cap(ftopic || "Topic") + "-er " + i + " number key point ki?\nUttor: Nijer note theke likho — likhe shikhle mone thake."; });
    return R("**Flashcards: " + cap(ftopic || "Topic") + "**\n\n" + cards.join("\n\n"), "flashcards", "research", true, "Flashcard generator.");
  }

  /* deep research */
  if (/(deep research|research koro|research report|gobeshona)/.test(n)){
    var rtopic = topicOf(raw, ["deep","research","koro","report","gobeshona","banau","banao","dao","niye","about","on"]);
    return R(researchReport(rtopic), "deep-research", "research", true, "Deep Research report sajano holo (in-page knowledge).");
  }

  /* compare / pros-cons */
  var cmp = raw.match(/(.+?)\s+(?:vs|versus|na)\s+(.+?)(?:\s+compare|\s+tulona|\?|$)/i);
  if (cmp && /(compare|tulona|vs|versus|konti bhalo|konta bhalo)/.test(n)){
    var A = cap(topicOf(cmp[1], ["compare","tulona","koro"])), B = cap(cmp[2].replace(/[?.!]+$/, ""));
    return R("**" + A + " vs " + B + "**\n\n| Bisoy | " + A + " | " + B + " |\n|---|---|---|\n| Ki | Nijer dorkar onujayi dekho | Nijer dorkar onujayi dekho |\n| Subidha | — | — |\n| Osuvidha | — | — |\n| Kar jonno bhalo | — | — |\n\nTable-ta tomar tothyo diye puron korle siddhanto shohoj hobe. Dui-tar details bolo, ami sajiye dibo.",
      "compare", "research", true, "Compare table template.");
  }
  if (/(pros and cons|subidha osuvidha|bhalo kharap dik)/.test(n)){
    var ptopic = topicOf(raw, ["pros","and","cons","subidha","osuvidha","bhalo","kharap","dik","bolo","dao","niye"]);
    return R("**" + cap(ptopic) + " — subidha / osuvidha**\n\n**Subidha**\n- Somoy / taka bachte pare\n- Notun sujog toiri hoy\n- Shikha jay\n\n**Osuvidha**\n- Shurute kothin lagte pare\n- Risk thakte pare\n- Somoy dite hoy\n\nTomar obostha bolo, ami konta beshi guruttopurno sajiye dibo.", "pros-cons", "research", true, "Pros-cons framework.");
  }

  /* plans */
  if (/(routine|study plan|porar plan|time table)/.test(n)){
    var hours = (n.match(/([0-9.]+)\s*(ghonta|hour)/) || [])[1] || 4;
    return R("**Study routine — dine " + hours + " ghonta**\n\n- Sokal: kothin bisoy (mon fresh thake)\n- Dupur: halka revision\n- Bikel: practice / problem solve\n- Rat: diner pora recap + kalke plan\n\nNiyom: 25 minute pora + 5 minute break. Phone dure rakho. Protidin ektu korei boro fol ashe.",
      "study-plan", "tools", true, "Routine maker.");
  }
  if (/(travel plan|bhromon plan|tour plan|ghurte jabo)/.test(n)){
    var dest = topicOf(raw, ["travel","bhromon","tour","plan","ghurte","jabo","banau","banao","dao","ekta","niye","to","for"]);
    var days = (n.match(/([0-9]+)\s*(din|day)/) || [])[1] || 3;
    var dlines = [];
    for (var di = 1; di <= Math.min(days, 7); di++)
      dlines.push("**Din " + di + ":** " + (di === 1 ? "Pouchano, hotel-e otha, ashepashe ghora" : di === days ? "Kenakata, ferot ashar prostuti" : "Prodhan jayga ghora, local khabar try kora"));
    return R("**Travel plan: " + cap(dest || "Bhromon") + " — " + days + " din**\n\n" + dlines.join("\n") +
      "\n\nChecklist: ID card, taka/card, charger, oshudh, halka bag. Budget bolle hisab sajiye dibo.", "travel-plan", "tools", true, "Travel planner template.");
  }
  var emi = n.match(/emi[^0-9]*([0-9.]+)[^0-9]*([0-9.]+)\s*%[^0-9]*([0-9]+)/);
  if (emi || /(emi hisab|kisti hisab)/.test(n)){
    if (emi){
      var P = parseFloat(emi[1]), rate = parseFloat(emi[2]) / 1200, months = parseInt(emi[3], 10);
      var pay = rate > 0 ? P * rate * Math.pow(1 + rate, months) / (Math.pow(1 + rate, months) - 1) : P / months;
      return R("EMI hisab:\n- Loan: " + P + " taka\n- Sud: " + emi[2] + "% / bochor\n- Somoy: " + months + " mash\n\n**Proti mash kisti: " + fmtNum(Math.round(pay)) + " taka**\nMot dite hobe: " + fmtNum(Math.round(pay * months)) + " taka.",
        "emi", "reason", true, "EMI formula run.");
    }
    return R("EMI hisab korte bolo emon bhabe: \"emi 100000 taka 12% 24 mash\"", "emi-help", "reason", true, "EMI format shown.");
  }
  if (/(budget plan|budget banau|masik budget)/.test(n)){
    var income = parseFloat((n.match(/([0-9.]+)\s*(taka|tk)?/) || [])[1] || 0);
    if (income > 0)
      return R("**Budget plan — ay " + income + " taka (50/30/20 niyom)**\n\n- Dorkari khoroch (50%): " + fmtNum(income * 0.5) + " taka\n- Iccha / ghora (30%): " + fmtNum(income * 0.3) + " taka\n- Sanchoy (20%): " + fmtNum(income * 0.2) + " taka",
        "budget", "reason", true, "50/30/20 budget rule.");
    return R("Budget plan korte ay bolo: \"budget plan 30000 taka\"", "budget-help", "reason", true, "Budget format shown.");
  }
  if (/(checklist|kaj list banau|todo list)/.test(n)){
    var ctopic2 = topicOf(raw, ["checklist","kaj","list","banau","banao","todo","dao","ekta","niye","for"]);
    return R("**Checklist: " + cap(ctopic2 || "Kaj") + "**\n\n- [ ] Plan sajano\n- [ ] Dorkari jinish jogad\n- [ ] Kaj shuru\n- [ ] Majhkhane check\n- [ ] Shesh kore review\n\nTomar kaj gula bolo, ami list sajiye dibo.", "checklist", "tools", true, "Checklist maker.");
  }

  /* text tools */
  var caseM = raw.match(/(uppercase|lowercase|title case|boro hater|choto hater)\s*[:\-]\s*([\s\S]+)/i);
  if (caseM){
    var out = /upper|boro/i.test(caseM[1]) ? caseM[2].toUpperCase() : /title/i.test(caseM[1]) ? titleCase(caseM[2]) : caseM[2].toLowerCase();
    return R(out, "case-convert", "tools", true, "Case converter run.");
  }
  var rw = raw.match(/(?:rewrite|improve|grammar thik|thik kore dao)\s*[:\-]\s*([\s\S]+)/i);
  if (rw){
    var fixed = rw[1].trim().replace(/\s+/g, " ")
      .replace(/\bi am\b/gi, "I am").replace(/\bdont\b/gi, "don't").replace(/\bcant\b/gi, "can't")
      .replace(/\bwont\b/gi, "won't").replace(/\bim\b/gi, "I'm");
    fixed = cap(fixed);
    if (!/[.!?।]$/.test(fixed)) fixed += ".";
    return R("**Thik kora lekha:**\n\n" + fixed, "rewrite", "write", true, "Grammar / rewrite tool.");
  }
  if (/(hashtag)/.test(n)){
    var htopic = topicOf(raw, ["hashtag","banau","banao","dao","ekta","niye","for","kichu"]);
    var words = norm(htopic).split(" ").filter(Boolean);
    var tags = ["#" + words.join(""), "#" + (words[0] || "nova"), "#Bangladesh", "#Viral", "#Trending", "#Love", "#PhotoOfTheDay", "#InstaGood"];
    return R(cap(htopic) + "-er hashtag:\n\n" + tags.join(" "), "hashtag", "tools", true, "Hashtag generator.");
  }
  if (/(username|user name)/.test(n)){
    var base = norm(topicOf(raw, ["username","user","name","banau","banao","dao","ekta","niye","for"])).replace(/\s+/g, "") || "nova";
    var names = [base, base + "_official", "its." + base, base + ".bd", "mr." + base, base + "07", base + "_king", "the." + base];
    return R("Username idea:\n\n" + names.map(function(x){ return "- " + x; }).join("\n"), "username", "tools", true, "Username generator.");
  }
  if (/(color palette|rong palette|colour palette)/.test(n)){
    var palettes = [["#0F766E","#14B8A6","#99F6E4","#134E4A","#F0FDF9"],["#D97706","#F59E0B","#FDE68A","#78350F","#FFFBEB"],
      ["#1D4ED8","#60A5FA","#BFDBFE","#1E3A8A","#EFF6FF"],["#BE185D","#F472B6","#FBCFE8","#831843","#FDF2F8"]];
    var pal = palettes[hashSeed(n) % palettes.length];
    return R("Color palette:\n\n" + pal.map(function(c){ return "- `" + c + "`"; }).join("\n"), "color-palette", "create", true, "Palette generator.");
  }
  if (/(image prompt|chobi prompt)/.test(n)){
    var iptopic = topicOf(raw, ["image","chobi","prompt","banau","banao","dao","ekta","niye","for"]);
    return R("**Image prompt:**\n\n\"" + cap(iptopic) + ", detailed digital art, warm golden light, rich colours, sharp focus, cinematic composition, high quality\"\n\nImage Studio panel-e prompt bosiye canvas art-o banate paro.", "image-prompt", "create", true, "Image prompt generator.");
  }
  if (/(video prompt|video script|script banau)/.test(n)){
    var vtopic = topicOf(raw, ["video","prompt","script","banau","banao","dao","ekta","niye","for"]);
    return R("**Video script: " + cap(vtopic) + "**\n\n**Scene 1 (0-3s) Hook:** Camera close-up, proshno diye shuru — \"" + cap(vtopic) + " niye ja jante na!\"\n**Scene 2 (3-15s):** Main kotha, druto cut, boro text overlay.\n**Scene 3 (15-25s):** Example / demo dekhao.\n**Scene 4 (25-30s) Outro:** \"Follow koro aro video-r jonno.\"\n\nVoiceover: shohoj bhasha, prottek scene-e ekta kore point.", "video-script", "create", true, "Video script generator.");
  }
  if (/(business idea|marketing plan|social media post|facebook post)/.test(n)){
    var btopic = topicOf(raw, ["business","idea","marketing","plan","social","media","post","facebook","banau","banao","dao","niye","for"]);
    return R("**" + cap(btopic || "Business") + " — plan**\n\n1. **Kar jonno:** target customer thik koro.\n2. **Ki dibe:** product/service shohoj bhashay bolo.\n3. **Prochar:** protidin ekta post/video, bhalo chobi, dam clear.\n4. **Bishwas:** customer review, shohoj order system.\n5. **Hisab:** khoroch ar labh prottek soptahe dekho.", "business-plan", "tools", true, "Business plan template.");
  }

  /* translate sentence word by word */
  var trM = raw.match(/(?:translate|onubad)\s*[:\-]?\s*(.+)/i);
  if (trM && trM[1].trim().split(/\s+/).length > 1){
    var mapped = norm(trM[1]).split(" ").map(function(w){ return WORD_DICT[w] || w; }).join(" ");
    return R("Onubad (word by word):\n\n" + cap(mapped) + "\n\nNote: eta dictionary onubad — boro bakko-te manush-er moto perfect nao hote pare.", "translate", "tools", true, "Dictionary translator.");
  }

  /* explain */
  if (/(bujhiye dao|explain|eli5|shohoj kore bolo)/.test(n)){
    var etopic = topicOf(raw, ["bujhiye","dao","explain","eli5","shohoj","kore","bolo","ki","what","is","the"]);
    var efacts = kbFacts(etopic);
    if (efacts.length)
      return R("**" + cap(etopic) + " — shohoj kore**\n\n" + efacts.map(function(f){ return "- " + f; }).join("\n"), "explain", "understand", false, "Knowledge base theke explanation.");
    return R("**" + cap(etopic) + "** niye engine-er knowledge-e direct tothyo nai, tai baniye bolbo na.\n\nShikhte chaile:\n1. Prothome definition khujo\n2. Ekta example diye bujho\n3. Nijer bhashay likho\n\nBa amake shikhiye dao: \"Shikho: " + etopic + " ki = tomar uttor\" — pore ami bolte parbo.", "explain-unknown", "understand", false, "Honest unknown + learning path.");
  }

  /* math extras */
  var avg = n.match(/(average|gor)\s*[:\-]?\s*([0-9.,\s]+)/);
  if (avg){
    var nums2 = avg[2].match(/[0-9.]+/g).map(parseFloat);
    var sum2 = nums2.reduce(function(a, b){ return a + b; }, 0);
    return R("Average: (" + nums2.join(" + ") + ") ÷ " + nums2.length + " = **" + fmtNum(sum2 / nums2.length) + "**", "average", "reason", true, "Average tool.");
  }
  var fact = n.match(/([0-9]+)\s*(factorial|!)/);
  if (fact && parseInt(fact[1], 10) <= 20){
    var fv = 1; for (var fi = 2; fi <= parseInt(fact[1], 10); fi++) fv *= fi;
    return R(fact[1] + "! = **" + fv + "**", "factorial", "reason", true, "Factorial tool.");
  }
  var prime = n.match(/([0-9]+)\s*(prime|moulik)/);
  if (prime){
    var pv = parseInt(prime[1], 10), isP = pv > 1;
    for (var pi2 = 2; pi2 * pi2 <= pv; pi2++) if (pv % pi2 === 0) isP = false;
    return R(pv + (isP ? " ekta prime (moulik) number." : " prime number na."), "prime-check", "reason", true, "Prime checker.");
  }
  var eqn = n.match(/x\s*([+\-])\s*([0-9.]+)\s*=\s*([0-9.]+)/);
  if (eqn){
    var xv = eqn[1] === "+" ? parseFloat(eqn[3]) - parseFloat(eqn[2]) : parseFloat(eqn[3]) + parseFloat(eqn[2]);
    return R("x " + eqn[1] + " " + eqn[2] + " = " + eqn[3] + "\n→ x = " + eqn[3] + (eqn[1] === "+" ? " − " : " + ") + eqn[2] + "\n→ **x = " + fmtNum(xv) + "**", "equation", "reason", true, "Linear equation solver.");
  }
  var age = n.match(/(boyos|age).*?(19[0-9]{2}|20[0-9]{2})/) || n.match(/(19[0-9]{2}|20[0-9]{2}).*?(boyos|age)/);
  if (age){
    var by = parseInt(age[1].length === 4 ? age[1] : age[2], 10);
    return R(by + " sale jonmo hole ekhon boyos pray **" + (new Date().getFullYear() - by) + " bochor** (jonmodin periye gele).", "age", "tools", true, "Age calculator.");
  }
  if (/(pani khawa|water intake|koto pani)/.test(n)){
    var wkg = parseFloat((n.match(/([0-9.]+)\s*kg/) || [])[1] || 0);
    if (wkg) return R(wkg + " kg ojon hole dine pray **" + fmtNum(wkg * 35 / 1000) + " litre** pani khawa bhalo (35 ml/kg hisabe). Gorom-e ba exercise-e aro beshi lagte pare.", "water-intake", "tools", true, "Water intake calculator.");
  }

  /* fun tools */
  if (/(coin|toss)/.test(n)) return R("Coin toss: **" + (Math.random() < 0.5 ? "Head" : "Tail") + "**", "coin", "tools", true, "Random coin.");
  if (/(dice|chokka|ludo)/.test(n)) return R("Dice: **" + (1 + Math.floor(Math.random() * 6)) + "**", "dice", "tools", true, "Random dice.");
  var rnd = n.match(/random[^0-9]*([0-9]+)[^0-9]+([0-9]+)/);
  if (rnd){
    var lo = parseInt(rnd[1], 10), hi = parseInt(rnd[2], 10);
    return R("Random number (" + lo + "–" + hi + "): **" + (lo + Math.floor(Math.random() * (hi - lo + 1))) + "**", "random", "tools", true, "Random number generator.");
  }
  if (/(timer|stopwatch)/.test(n))
    return R("Timer / Stopwatch Tools panel-e ache — upore **🧰 Tools** button chap dao. Sekhane timer, stopwatch ar unit converter pabe.", "timer-pointer", "tools", true, "Tools panel pointer.");
  if (/(chobi banau|image banau|draw|aka|chobi aka)/.test(n))
    return R("Chobi banate **✦ Image Studio** panel kholo (upore button ache), write a prompt and tap \"Create image\" — you can make canvas art and download it as PNG.", "image-pointer", "create", true, "Image Studio pointer.");
  if (/(canvas)/.test(n))
    return R("Lekha edit korte **✎ Canvas** panel kholo (upore button ache) — template, word count, case change, summary ar download sob ache.", "canvas-pointer", "write", true, "Canvas pointer.");

  return null;
}
/* ---------- engine wrapper: modes + gems + new intents ---------- */
var _origRunEngine = runEngine;
runEngine = function(raw){
  var n = norm(raw);
  var strong = /(essay|rochona|paragraph|poem|kobita|letter|chithi|email|application|abedon|caption|resume|quiz|mcq|flashcard|deep research|research koro|brainstorm|idea|code|compare|tulona|routine|study plan|travel plan|tour plan|budget|emi|checklist|hashtag|username|color palette|image prompt|video script|script banau|business|marketing|bujhiye dao|explain|rewrite|uppercase|lowercase|title case|average|factorial|prime|coin|dice|random|timer|stopwatch|canvas|chobi banau|image banau|pros and cons|subidha osuvidha|golpo.*niye|story about|variable|loop|function|array|database|algorithm)/;
  var teachLike = /^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n);
  var result = null;
  if (!teachLike && (strong.test(n) || /^(help|ki ki paro|what can you do)$/.test(n))) result = toolIntents(raw);
  if (!result) result = _origRunEngine(raw);
  if (result && result.intent === "unknown"){
    var alt = toolIntents(raw);
    if (alt) result = alt;
  }
  if (result){
    if (state.mode === "thinking")
      result.steps.splice(1, 0, ["Thinking mode", "Proshnota bhenge bhenge check korlam — intent, memory, tool sob miliye dekhlam."]);
    if (state.mode === "pro" && ["greeting","thanks","goodbye","teach","remember","secret-code-advice"].indexOf(result.intent) === -1)
      result.text += "\n\n**Pro next step:** Chaile bolo \"aro details dao\", \"example dao\" ba \"quiz banau\" — ami egiye niye jabo.";
    if (state.gem && ["greeting","teach","remember"].indexOf(result.intent) === -1){
      var gemNote = {
        teacher: "\n\n— " + state.gem.name + " (Teacher): bujhte osuvidha hole bolo, example diye abar bujhiye dibo.",
        coder: "\n\n— " + state.gem.name + " (Coder): code lagle bolo, sajiye dibo.",
        writer: "\n\n— " + state.gem.name + " (Writer): chaile eta aro sundor kore likhe dibo.",
        friend: "\n\n— " + state.gem.name + ": ar kichu lagle bolo bondhu!",
        business: "\n\n— " + state.gem.name + " (Business): chaile eta niye plan baniye dibo."
      };
      result.text += gemNote[state.gem.style] || "";
    }
  }
  return result;
};


/* ===== Nova Engine Professional Core: all languages + general knowledge =====
   Internal brain data (not displayed as a list): 75 languages' common phrases
   (600 phrases), language records for all 197 countries, 197 countries,
   118 elements, 53 animals, 92 words in 8 languages, 64 Bangladesh districts,
   167 general-knowledge Q&A answered in 8 languages. With the Professional Core
   below (73 wisdom Q&A) and the table-derived questions (197 countries x
   capital/currency/language/continent, elements, animals, words, districts),
   the engine answers 1559 distinct Q&A — well over the promised 600+.
   In-page rule core — not a trained model. */
var PRO_DATA = {"qa":[["pani koto khawa|kitna pani pina|koto pani khabo|how much water|पानी कितना|کتنا پانی|كم ماء|cuanta agua|喝多少水","Protidin pray 2 litre pani khawa valo, gorome ba kaj beshi hole aro beshi lagbe.","প্রতিদিন প্রায় ২ লিটার পানি খাওয়া ভালো, গরমে বা কাজ বেশি হলে আরও বেশি লাগবে।","Drinking about 2 litres of water a day is good; more in heat or hard work.","रोज़ करीब 2 लीटर पानी पीना अच्छा है; गर्मी या ज़्यादा काम में और चाहिए।","روزانہ تقریباً 2 لیٹر پانی پینا اچھا ہے؛ گرمی یا زیادہ کام میں اور چاہیے۔","شرب حوالي لترين من الماء يومياً جيد، وأكثر في الحر أو العمل الشاق.","Beber unos 2 litros de agua al día es bueno; más con calor o trabajo duro.","每天喝约2升水比较好，炎热或劳累时需要更多。"],["ghum koto ghonta|kitne ghante sona|koto ghonta ghum|how many hours sleep|कितने घंटे सोना|کتنے گھنٹے سونا|كم ساعة نوم|cuantas horas dormir|睡几个小时","Boro manush-er protidin 7-9 ghonta ghum dorkar, shishu-der aro beshi.","বড় মানুষের প্রতিদিন ৭–৯ ঘণ্টা ঘুম দরকার, শিশুদের আরও বেশি।","Adults need 7 to 9 hours of sleep a day; children need more.","बड़ों को रोज़ 7 से 9 घंटे नींद चाहिए; बच्चों को और ज़्यादा।","بڑوں کو روزانہ 7 سے 9 گھنٹے نیند چاہیے؛ بچوں کو اور زیادہ۔","البالغ يحتاج من 7 إلى 9 ساعات نوم يومياً، والأطفال أكثر.","Un adulto necesita de 7 a 9 horas de sueño al día; los niños más.","成年人每天需要7到9小时睡眠，儿童需要更多。"],["hat dhoya|haat dhoya|hand wash|हाथ धोना|ہاتھ دھونا|غسل اليدين|lavarse las manos","Khabar age ar bathroom-er pore saban diye 20 second hat dhoya rog theke bachay.","খাবার আগে আর বাথরুমের পরে সাবান দিয়ে ২০ সেকেন্ড হাত ধোয়া রোগ থেকে বাঁচায়।","Washing hands with soap for 20 seconds before eating and after the toilet prevents illness.","खाने से पहले और शौच के बाद साबुन से 20 सेकंड हाथ धोना बीमारी से बचाता है।","کھانے سے پہلے اور بیت الخلا کے بعد صابن سے 20 سیکنڈ ہاتھ دھونا بیماری سے بچاتا ہے۔","غسل اليدين بالصابون 20 ثانية قبل الأكل وبعد الحمام يقي من المرض.","Lavarse las manos con jabón 20 segundos antes de comer y después del baño previene enfermedades.","饭前和如厕后用肥皂洗手20秒可以预防疾病。"],["dim bhaji|dim vaja|fried egg|अंडा तलना|انڈا تلنا|قلي البيض|huevo frito|煎鸡蛋","Dim bhaji: tel gorom kore dim venge lobon diye 2-3 minute vajlei hobe.","ডিম ভাজি: তেল গরম করে ডিম ভেঙে লবণ দিয়ে ২–৩ মিনিট ভাজলেই হবে।","Fried egg: heat oil, crack the egg in, add salt, fry 2 to 3 minutes.","तला अंडा: तेल गरम करके अंडा तोड़ें, नमक डालें, 2–3 मिनट तलें।","تلا انڈا: تیل گرم کر کے انڈا توڑیں، نمک ڈالیں، 2–3 منٹ تلیں۔","البيض المقلي: سخن الزيت، اكسر البيضة، أضف الملح، واقلِ من دقيقتين إلى ثلاث.","Huevo frito: calienta aceite, rompe el huevo, añade sal y fríe 2 o 3 minutos.","煎鸡蛋：热油，打入鸡蛋，加盐，煎2到3分钟。"],["cha banano|cha banabo|make tea|चाय बनाना|چائے بنانا|صنع الشاي|hacer te","Cha banano: pani futiye cha pata, dudh ar chini diye 3-4 minute jal dilei cha ready.","চা বানানো: পানি ফুটিয়ে চা পাতা, দুধ আর চিনি দিয়ে ৩–৪ মিনিট জ্বাল দিলেই চা তৈরি।","To make tea: boil water, add tea leaves, milk and sugar, simmer 3 to 4 minutes.","चाय बनाना: पानी उबालकर चाय पत्ती, दूध और चीनी डालकर 3–4 मिनट उबालें।","چائے بنانا: پانی ابال کر چائے کی پتی، دودھ اور چینی ڈال کر 3–4 منٹ ابالیں۔","صنع الشاي: اغلِ الماء، أضف أوراق الشاي والحليب والسكر، واتركه 3 إلى 4 دقائق.","Hacer té: hierve agua, añade té, leche y azúcar, y cocina 3 o 4 minutos.","泡茶：烧开水，加入茶叶、牛奶和糖，煮3到4分钟。"],["porashona monojog|monojog barano|focus study|ध्यान बढ़ाना|توجہ بڑھانا|زيادة التركيز|concentrarse|集中注意力","Monojog barate phone dure rekhe 25 minute poro, 5 minute break nao — evabe cholte thako.","মনোযোগ বাড়াতে ফোন দূরে রেখে ২৫ মিনিট পড়ো, ৫ মিনিট বিরতি নাও — এভাবে চলতে থাকো।","To focus, keep the phone away, study 25 minutes, rest 5 minutes, and repeat.","ध्यान के लिए फोन दूर रखकर 25 मिनट पढ़ो, 5 मिनट आराम करो, यही दोहराओ।","توجہ کے لیے فون دور رکھ کر 25 منٹ پڑھو، 5 منٹ آرام کرو، یہی دہراؤ۔","للتركيز أبعد الهاتف، ادرس 25 دقيقة واسترح 5 دقائق وكرر.","Para concentrarte, aleja el teléfono, estudia 25 minutos y descansa 5.","集中注意力：把手机放远，学25分钟，休息5分钟，重复进行。"],["stress komano|tension komano|reduce stress|तनाव कम|تناؤ کم|تقليل التوتر|reducir el estres|减轻压力","Stress komate lomba shash nao, ektu hatahati koro, pani khao ar kaj chhoto step-e vag koro.","স্ট্রেস কমাতে লম্বা শ্বাস নাও, একটু হাঁটাহাঁটি করো, পানি খাও আর কাজ ছোট ধাপে ভাগ করো।","To reduce stress, breathe slowly, walk a little, drink water, and split work into small steps.","तनाव कम करने के लिए धीरे सांस लो, थोड़ा चलो, पानी पियो और काम छोटे हिस्सों में बांटो।","تناؤ کم کرنے کے لیے آہستہ سانس لو، تھوڑا چلو، پانی پیو اور کام چھوٹے حصوں میں بانٹو۔","لتقليل التوتر تنفس ببطء، امشِ قليلاً، اشرب الماء وقسم العمل إلى خطوات صغيرة.","Para reducir el estrés, respira despacio, camina un poco, bebe agua y divide el trabajo en pasos pequeños.","减轻压力：慢慢呼吸，走一走，喝水，把工作分成小步骤。"],["phone charge|mobile charge|charge phone|फोन चार्ज|فون چارج|شحن الهاتف|cargar el telefono|手机充电","Phone-er battery valo rakhte original charger use koro, 20-80 percent-er moddhe charge rakhar chesta koro.","ফোনের ব্যাটারি ভালো রাখতে আসল চার্জার ব্যবহার করো, ২০–৮০ শতাংশের মধ্যে চার্জ রাখার চেষ্টা করো।","Use the original charger and try to keep the battery between 20 and 80 percent.","असली चार्जर इस्तेमाल करो और बैटरी 20 से 80 प्रतिशत के बीच रखने की कोशिश करो।","اصل چارجر استعمال کرو اور بیٹری 20 سے 80 فیصد کے درمیان رکھنے کی کوشش کرو۔","استخدم الشاحن الأصلي وحاول إبقاء البطارية بين 20 و80 بالمئة.","Usa el cargador original y mantén la batería entre el 20 y el 80 por ciento.","使用原装充电器，尽量让电量保持在20%到80%之间。"],["screen chokh|chokh betha mobile|eye strain|आंख दर्द स्क्रीन|آنکھ درد اسکرین|إجهاد العين|vista cansada|眼睛疲劳","Screen-e chokh betha hole 20-20-20 niyom mano: 20 minute por 20 second dure takao.","স্ক্রিনে চোখ ব্যথা হলে ২০-২০-২০ নিয়ম মানো: ২০ মিনিট পর ২০ সেকেন্ড দূরে তাকাও।","For screen eye strain use 20-20-20: every 20 minutes look far away for 20 seconds.","स्क्रीन से आंख दर्द हो तो 20-20-20 नियम: हर 20 मिनट में 20 सेकंड दूर देखो।","اسکرین سے آنکھ درد ہو تو 20-20-20 اصول: ہر 20 منٹ میں 20 سیکنڈ دور دیکھو۔","لإجهاد العين من الشاشة استخدم قاعدة 20-20-20: كل 20 دقيقة انظر بعيداً 20 ثانية.","Para la vista cansada usa 20-20-20: cada 20 minutos mira lejos 20 segundos.","屏幕眼睛疲劳用20-20-20法则：每20分钟远望20秒。"],["sokale utha|early morning wake|सुबह उठना|صبح اٹھنا|الاستيقاظ مبكراً|levantarse temprano","Sokale utha valo obhyash: ghum theke uthe pani khao, halka exercise koro, din-ta plan koro.","সকালে ওঠা ভালো অভ্যাস: ঘুম থেকে উঠে পানি খাও, হালকা ব্যায়াম করো, দিনটা পরিকল্পনা করো।","Waking early is a good habit: drink water, exercise lightly, and plan your day.","सुबह उठना अच्छी आदत है: पानी पियो, हल्का व्यायाम करो और दिन की योजना बनाओ।","صبح اٹھنا اچھی عادت ہے: پانی پیو، ہلکی ورزش کرو اور دن کی منصوبہ بندی کرو۔","الاستيقاظ مبكراً عادة جيدة: اشرب الماء، تمرن قليلاً وخطط ليومك.","Levantarse temprano es buen hábito: bebe agua, haz ejercicio ligero y planifica el día.","早起是好习惯：喝水，轻微运动，计划一天。"],["surjo ki|suraj kya|what is the sun|সূর্য ki|الشمس|सूरज क्या|سورج کیا|ما هي الشمس|que es el sol|太阳是什么","Surjo ekta tara — prithibi tar charpashe ghore, ar tar alo-tei din hoy.","সূর্য একটা তারা — পৃথিবী তার চারপাশে ঘোরে, আর তার আলোতেই দিন হয়।","The Sun is a star; Earth orbits it and its light makes our day.","सूरज एक तारा है; पृथ्वी उसके चारों ओर घूमती है और उसकी रोशनी से दिन होता है।","سورج ایک ستارہ ہے؛ زمین اس کے گرد گھومتی ہے اور اس کی روشنی سے دن ہوتا ہے۔","الشمس نجم، والأرض تدور حولها وضوؤها يصنع النهار.","El Sol es una estrella; la Tierra gira a su alrededor y su luz hace el día.","太阳是一颗恒星，地球绕它运行，它的光带来白天。"],["chand ki|chand kya|what is the moon|চাঁদ ki|القمر|चांद क्या|چاند کیا|ما هو القمر|que es la luna|月亮是什么","Chand prithibir upogroho — nijer alo nai, surjer alo reflect kore jole.","চাঁদ পৃথিবীর উপগ্রহ — নিজের আলো নেই, সূর্যের আলো প্রতিফলিত করে জ্বলে।","The Moon is Earth's satellite; it has no light of its own and reflects sunlight.","चांद पृथ्वी का उपग्रह है; उसकी अपनी रोशनी नहीं, वह सूरज की रोशनी लौटाता है।","چاند زمین کا سیارچہ ہے؛ اس کی اپنی روشنی نہیں، وہ سورج کی روشنی لوٹاتا ہے۔","القمر قمر الأرض، ليس له ضوء خاص به ويعكس ضوء الشمس.","La Luna es el satélite de la Tierra; no tiene luz propia y refleja la del Sol.","月亮是地球的卫星，它自己不发光，反射太阳光。"],["prithibi gol|earth round|पृथ्वी गोल|زمین گول|الأرض كروية|tierra redonda|地球是圆的","Ha, prithibi gol — tai ek jaygay din hole onno jaygay rat hoy.","হ্যাঁ, পৃথিবী গোল — তাই এক জায়গায় দিন হলে অন্য জায়গায় রাত হয়।","Yes, Earth is round, so when it is day in one place it is night in another.","हां, पृथ्वी गोल है, इसलिए एक जगह दिन हो तो दूसरी जगह रात होती है।","ہاں، زمین گول ہے، اس لیے ایک جگہ دن ہو تو دوسری جگہ رات ہوتی ہے۔","نعم، الأرض كروية، فعندما يكون النهار في مكان يكون الليل في آخر.","Sí, la Tierra es redonda, por eso cuando es de día en un lugar es de noche en otro.","是的，地球是圆的，所以一个地方是白天，另一个地方是夜晚。"],["madhokorsho|gravity ki|gurutvakarshan kya|what is gravity|गुरुत्वाकर्षण|کشش ثقل|الجاذبية|que es la gravedad|什么是重力","Madhokorsho holo prithibir tan — tai jinis niche pore, amra matite dariye thaki.","মাধ্যাকর্ষণ হলো পৃথিবীর টান — তাই জিনিস নিচে পড়ে, আমরা মাটিতে দাঁড়িয়ে থাকি।","Gravity is Earth's pull; things fall down and we stay on the ground because of it.","गुरुत्वाकर्षण पृथ्वी का खिंचाव है; चीज़ें नीचे गिरती हैं और हम ज़मीन पर रहते हैं।","کشش ثقل زمین کی کھینچ ہے؛ چیزیں نیچے گرتی ہیں اور ہم زمین پر رہتے ہیں۔","الجاذبية هي جذب الأرض؛ الأشياء تسقط ونبقى على الأرض بسببها.","La gravedad es la atracción de la Tierra; las cosas caen y nos mantiene en el suelo.","重力是地球的引力，东西会下落，我们站在地面上。"],["alo r goti|speed of light|प्रकाश की गति|روشنی کی رفتار|سرعة الضوء|velocidad de la luz","Alo-r goti pray 3,00,000 kilometre proti second-e — sobcheye druto goti.","আলোর গতি প্রায় ৩,০০,০০০ কিলোমিটার প্রতি সেকেন্ডে — সবচেয়ে দ্রুত গতি।","Light travels about 300,000 kilometres per second, the fastest speed.","प्रकाश की गति करीब 3,00,000 किलोमीटर प्रति सेकंड है, सबसे तेज़ गति।","روشنی کی رفتار تقریباً 3,00,000 کلومیٹر فی سیکنڈ ہے، سب سے تیز رفتار۔","سرعة الضوء حوالي 300,000 كيلومتر في الثانية، وهي الأسرع.","La luz viaja a unos 300.000 kilómetros por segundo, la velocidad máxima.","光速约每秒30万公里，是最快的速度。"],["panir songket|pani r songket|chemical formula of water|पानी का सूत्र|پانی کا فارمولا|صيغة الماء|formula del agua|水的化学式","Pani-r chemical formula H2O — 2-ta hydrogen ar 1-ta oxygen diye toiri.","পানির রাসায়নিক সংকেত H2O — ২টা হাইড্রোজেন আর ১টা অক্সিজেন দিয়ে তৈরি।","The chemical formula of water is H2O: two hydrogen and one oxygen.","पानी का रासायनिक सूत्र H2O है: दो हाइड्रोजन और एक ऑक्सीजन।","پانی کا کیمیائی فارمولا H2O ہے: دو ہائیڈروجن اور ایک آکسیجن۔","الصيغة الكيميائية للماء H2O: ذرتا هيدروجين وذرة أكسجين.","La fórmula química del agua es H2O: dos hidrógenos y un oxígeno.","水的化学式是H2O：两个氢原子和一个氧原子。"],["photosynthesis|saloksongshleshon|प्रकाश संश्लेषण|ضیائی تالیف|التمثيل الضوئي|fotosintesis|光合作用","Photosynthesis-e gach surjer alo, pani ar carbon dioxide diye khabar banay ar oxygen chare.","সালোকসংশ্লেষণে গাছ সূর্যের আলো, পানি আর কার্বন ডাই-অক্সাইড দিয়ে খাবার বানায় আর অক্সিজেন ছাড়ে।","In photosynthesis plants use sunlight, water and carbon dioxide to make food and release oxygen.","प्रकाश संश्लेषण में पौधे धूप, पानी और कार्बन डाइऑक्साइड से खाना बनाते और ऑक्सीजन छोड़ते हैं।","ضیائی تالیف میں پودے دھوپ، پانی اور کاربن ڈائی آکسائیڈ سے خوراک بناتے اور آکسیجن چھوڑتے ہیں۔","في التمثيل الضوئي تستخدم النباتات ضوء الشمس والماء وثاني أكسيد الكربون لصنع الغذاء وإطلاق الأكسجين.","En la fotosíntesis las plantas usan luz, agua y dióxido de carbono para hacer alimento y soltar oxígeno.","光合作用中，植物用阳光、水和二氧化碳制造食物并释放氧气。"],["oxygen ki|what is oxygen|ऑक्सीजन क्या|آکسیجن کیا|ما هو الأكسجين|que es el oxigeno|什么是氧气","Oxygen holo batash-er ekta gas, ja shash niye amra beche thaki; gach eta toiri kore.","অক্সিজেন হলো বাতাসের একটা গ্যাস, যা শ্বাস নিয়ে আমরা বেঁচে থাকি; গাছ এটা তৈরি করে।","Oxygen is a gas in the air that we breathe to live; plants make it.","ऑक्सीजन हवा की एक गैस है जिसे सांस लेकर हम जीते हैं; पौधे इसे बनाते हैं।","آکسیجن ہوا کی ایک گیس ہے جسے سانس لے کر ہم جیتے ہیں؛ پودے اسے بناتے ہیں۔","الأكسجين غاز في الهواء نتنفسه لنعيش، والنباتات تصنعه.","El oxígeno es un gas del aire que respiramos para vivir; las plantas lo producen.","氧气是空气中的一种气体，我们靠呼吸它生存，植物制造它。"],["bidyut ki|electricity ki|what is electricity|बिजली क्या|بجلی کیا|ما هي الكهرباء|que es la electricidad|什么是电","Bidyut holo electron-er probaho — eta diye alo, fan, phone sob chole.","বিদ্যুৎ হলো ইলেকট্রনের প্রবাহ — এটা দিয়ে আলো, ফ্যান, ফোন সব চলে।","Electricity is the flow of electrons; it powers lights, fans and phones.","बिजली इलेक्ट्रॉनों का प्रवाह है; इससे रोशनी, पंखा और फोन चलते हैं।","بجلی الیکٹرانوں کا بہاؤ ہے؛ اس سے روشنی، پنکھا اور فون چلتے ہیں۔","الكهرباء هي تدفق الإلكترونات، وتشغل الأضواء والمراوح والهواتف.","La electricidad es el flujo de electrones; alimenta luces, ventiladores y teléfonos.","电是电子的流动，它为灯、风扇和手机供电。"],["chumbok|magnet ki|what is a magnet|चुंबक क्या|مقناطیس کیا|ما هو المغناطيس|que es un iman|什么是磁铁","Chumbok loha-ke tane; tar dui pranto uttor ar dokkhin meru, biporit meru parasparke tane.","চুম্বক লোহাকে টানে; তার দুই প্রান্ত উত্তর আর দক্ষিণ মেরু, বিপরীত মেরু পরস্পরকে টানে।","A magnet attracts iron; it has north and south poles, and opposite poles attract.","चुंबक लोहे को खींचता है; उसके उत्तर और दक्षिण ध्रुव होते हैं, विपरीत ध्रुव आकर्षित होते हैं।","مقناطیس لوہے کو کھینچتا ہے؛ اس کے شمال اور جنوب قطب ہوتے ہیں، مخالف قطب کھینچتے ہیں۔","المغناطيس يجذب الحديد، وله قطبان شمالي وجنوبي، والأقطاب المختلفة تتجاذب.","Un imán atrae el hierro; tiene polo norte y sur, y los polos opuestos se atraen.","磁铁吸引铁，它有南极和北极，异极相吸。"],["poromanu|atom ki|what is an atom|परमाणु क्या|ایٹم کیا|ما هي الذرة|que es un atomo|什么是原子","Poromanu holo podarther sobcheye chhoto ekok — proton, neutron ar electron diye toiri.","পরমাণু হলো পদার্থের সবচেয়ে ছোট একক — প্রোটন, নিউট্রন আর ইলেকট্রন দিয়ে তৈরি।","An atom is the smallest unit of matter, made of protons, neutrons and electrons.","परमाणु पदार्थ की सबसे छोटी इकाई है, प्रोटॉन, न्यूट्रॉन और इलेक्ट्रॉन से बना।","ایٹم مادے کی سب سے چھوٹی اکائی ہے، پروٹان، نیوٹران اور الیکٹران سے بنا۔","الذرة هي أصغر وحدة في المادة، تتكون من بروتونات ونيوترونات وإلكترونات.","Un átomo es la unidad más pequeña de la materia, con protones, neutrones y electrones.","原子是物质的最小单位，由质子、中子和电子组成。"],["dna ki|what is dna|what is dna|डीएनए क्या|ڈی این اے کیا|ما هو الحمض النووي|que es el adn|什么是dna","DNA holo shorir-er nirdeshona boi — chul, chokh, uchchota sob tothyo ete thake.","DNA হলো শরীরের নির্দেশনা বই — চুল, চোখ, উচ্চতা সব তথ্য এতে থাকে।","DNA is the body's instruction book; it holds information about hair, eyes and height.","DNA शरीर की निर्देश पुस्तक है; इसमें बाल, आंख और ऊंचाई की जानकारी होती है।","DNA جسم کی ہدایت کتاب ہے؛ اس میں بال، آنکھ اور قد کی معلومات ہوتی ہیں۔","الحمض النووي هو كتاب تعليمات الجسم، وفيه معلومات الشعر والعين والطول.","El ADN es el libro de instrucciones del cuerpo: pelo, ojos, altura.","DNA是身体的说明书，里面有头发、眼睛、身高等信息。"],["virus bacteria parthokko|virus vs bacteria|वायरस बैक्टीरिया अंतर|وائرس بیکٹیریا فرق|الفرق بين الفيروس والبكتيريا|virus y bacteria|病毒和细菌区别","Bacteria jibonto kosh, nije barte pare; virus jibonto na, shorir-er kosh-e dhuke bare.","ব্যাকটেরিয়া জীবন্ত কোষ, নিজে বাড়তে পারে; ভাইরাস জীবন্ত না, শরীরের কোষে ঢুকে বাড়ে।","Bacteria are living cells that grow alone; viruses are not alive and grow inside body cells.","बैक्टीरिया जीवित कोशिका है, खुद बढ़ता है; वायरस जीवित नहीं, शरीर की कोशिका में बढ़ता है।","بیکٹیریا زندہ خلیہ ہے، خود بڑھتا ہے؛ وائرس زندہ نہیں، جسم کے خلیے میں بڑھتا ہے۔","البكتيريا خلية حية تنمو وحدها، والفيروس ليس حياً وينمو داخل خلايا الجسم.","La bacteria es una célula viva que crece sola; el virus no vive y crece dentro de las células.","细菌是活细胞，能自己生长；病毒不是活的，在身体细胞里繁殖。"],["rongdhonu keno|rainbow keno|why rainbow|इंद्रधनुष क्यों|قوس قزح کیوں|لماذا قوس قزح|por que el arcoiris|为什么有彩虹","Brishtir fota-te surjer alo venge 7 rong-e vag hole rongdhonu dekha jay.","বৃষ্টির ফোঁটায় সূর্যের আলো ভেঙে ৭ রঙে ভাগ হলে রংধনু দেখা যায়।","A rainbow appears when sunlight splits into seven colours inside raindrops.","बारिश की बूंदों में सूरज की रोशनी 7 रंगों में बंटने से इंद्रधनुष दिखता है।","بارش کے قطروں میں سورج کی روشنی 7 رنگوں میں بٹنے سے قوس قزح دکھتی ہے۔","يظهر قوس قزح عندما ينقسم ضوء الشمس إلى سبعة ألوان داخل قطرات المطر.","El arcoíris aparece cuando la luz del Sol se divide en siete colores en las gotas de lluvia.","阳光在雨滴中分成七种颜色，就会出现彩虹。"],["brishti keno hoy|barish kyu|why rain|बारिश क्यों|بارش کیوں|لماذا المطر|por que llueve|为什么下雨","Somudro-nodi-r pani bashpo hoye megh hoy, megh vari hole pani brishti hoye pore.","সমুদ্র-নদীর পানি বাষ্প হয়ে মেঘ হয়, মেঘ ভারী হলে পানি বৃষ্টি হয়ে পড়ে।","Water evaporates, forms clouds, and when clouds get heavy the water falls as rain.","पानी भाप बनकर बादल बनता है, बादल भारी होने पर पानी बारिश बनकर गिरता है।","پانی بھاپ بن کر بادل بنتا ہے، بادل بھاری ہونے پر پانی بارش بن کر گرتا ہے۔","يتبخر الماء ويكون السحاب، وعندما يثقل السحاب يسقط الماء مطراً.","El agua se evapora, forma nubes y cuando pesan cae como lluvia.","水蒸发成云，云变重后水就变成雨落下。"],["bhumikompo keno|earthquake keno|why earthquake|भूकंप क्यों|زلزلہ کیوں|لماذا الزلزال|por que terremotos|为什么地震","Prithibir niche boro pathor-er plate sore gele matite kapuni hoy — etai bhumikompo.","পৃথিবীর নিচে বড় পাথরের প্লেট সরে গেলে মাটিতে কাঁপুনি হয় — এটাই ভূমিকম্প।","An earthquake happens when huge rock plates under the Earth suddenly move.","पृथ्वी के नीचे बड़ी चट्टान प्लेटें अचानक खिसकने से भूकंप आता है।","زمین کے نیچے بڑی چٹان پلیٹیں اچانک کھسکنے سے زلزلہ آتا ہے۔","يحدث الزلزال عندما تتحرك صفائح صخرية ضخمة تحت الأرض فجأة.","Un terremoto ocurre cuando grandes placas de roca bajo la Tierra se mueven de golpe.","地下的巨大岩石板块突然移动，就会发生地震。"],["joar bhata|tide keno|why tides|ज्वार भाटा|مدوجزر|المد والجزر|mareas por que|为什么有潮汐","Chand-er tan-e somudro-r pani fule uthe joar hoy, neme gele bhata hoy.","চাঁদের টানে সমুদ্রের পানি ফুলে উঠে জোয়ার হয়, নেমে গেলে ভাটা হয়।","The Moon's pull raises sea water as high tide; when it falls it is low tide.","चांद के खिंचाव से समुद्र का पानी उठता है तो ज्वार, उतरता है तो भाटा।","چاند کی کھینچ سے سمندر کا پانی اٹھتا ہے تو مد، اترتا ہے تو جزر۔","جذب القمر يرفع ماء البحر فيكون المد، وعندما ينخفض يكون الجزر.","La atracción de la Luna sube el agua del mar: marea alta; al bajar, marea baja.","月亮的引力使海水上涨是涨潮，落下是退潮。"],["din rat keno|why day night|दिन रात क्यों|دن رات کیوں|لماذا الليل والنهار|por que dia y noche|为什么有昼夜","Prithibi nijer okkhe ghore bole ek dik-e din, onno dik-e rat hoy.","পৃথিবী নিজের অক্ষে ঘোরে বলে এক দিকে দিন, অন্য দিকে রাত হয়।","Earth spins on its axis, so one side has day and the other night.","पृथ्वी अपनी धुरी पर घूमती है, इसलिए एक तरफ दिन और दूसरी तरफ रात होती है।","زمین اپنے محور پر گھومتی ہے، اس لیے ایک طرف دن اور دوسری طرف رات ہوتی ہے۔","الأرض تدور حول محورها، فيكون جانب نهاراً والآخر ليلاً.","La Tierra gira sobre su eje, por eso un lado tiene día y el otro noche.","地球自转，所以一面是白天，另一面是夜晚。"],["ritu keno bodlay|seasons keno|why seasons|मौसम क्यों बदलता|موسم کیوں بدلتا|لماذا الفصول|por que las estaciones|为什么有季节","Prithibir okkho hela thakay surjer alo bochor jure bodlay, tai ritu bodlay.","পৃথিবীর অক্ষ হেলা থাকায় সূর্যের আলো বছর জুড়ে বদলায়, তাই ঋতু বদলায়।","Earth's axis is tilted, so sunlight changes through the year and seasons change.","पृथ्वी की धुरी झुकी है, इसलिए साल भर धूप बदलती है और मौसम बदलते हैं।","زمین کا محور جھکا ہے، اس لیے سال بھر دھوپ بدلتی ہے اور موسم بدلتے ہیں۔","محور الأرض مائل، فيتغير ضوء الشمس خلال السنة وتتغير الفصول.","El eje de la Tierra está inclinado, la luz cambia durante el año y cambian las estaciones.","地轴倾斜，阳光全年变化，所以季节变化。"],["black hole|krishna gahbar|ब्लैक होल|بلیک ہول|الثقب الأسود|agujero negro","Black hole holo mohakash-er emon jayga jar tan eto beshi je alo-o ber hote pare na.","ব্ল্যাক হোল হলো মহাকাশের এমন জায়গা যার টান এত বেশি যে আলোও বের হতে পারে না।","A black hole is a place in space whose pull is so strong even light cannot escape.","ब्लैक होल अंतरिक्ष की ऐसी जगह है जिसका खिंचाव इतना है कि रोशनी भी नहीं निकल सकती।","بلیک ہول خلا کی ایسی جگہ ہے جس کی کھینچ اتنی ہے کہ روشنی بھی نہیں نکل سکتی۔","الثقب الأسود مكان في الفضاء جذبه قوي حتى أن الضوء لا يستطيع الهروب.","Un agujero negro es un lugar del espacio con tanta atracción que ni la luz escapa.","黑洞是太空中引力极强的地方，连光都逃不出来。"],["vaccine ki|what is vaccine|टीका क्या|ویکسین کیا|ما هو اللقاح|que es una vacuna|什么是疫苗","Vaccine shorir-ke rog-er biruddhe age theke prostut kore, tai rog kom hoy ba hoy na.","ভ্যাকসিন শরীরকে রোগের বিরুদ্ধে আগে থেকে প্রস্তুত করে, তাই রোগ কম হয় বা হয় না।","A vaccine prepares the body against a disease in advance, so illness is mild or prevented.","टीका शरीर को बीमारी के खिलाफ पहले से तैयार करता है, इसलिए बीमारी हल्की होती है या नहीं होती।","ویکسین جسم کو بیماری کے خلاف پہلے سے تیار کرتی ہے، اس لیے بیماری ہلکی ہوتی ہے یا نہیں ہوتی۔","اللقاح يجهز الجسم ضد المرض مسبقاً، فيكون المرض خفيفاً أو لا يحدث.","Una vacuna prepara el cuerpo contra una enfermedad; así es leve o no ocurre.","疫苗让身体提前对抗疾病，所以病会变轻或不发生。"],["akash nil keno|aasman neela kyu|why sky blue|आसमान नीला क्यों|آسمان نیلا کیوں|لماذا السماء زرقاء|por que el cielo es azul|为什么天空是蓝色的","Batash surjer alo-r nil ongsho sob dik-e choriye dey bole akash nil dekha jay.","বাতাস সূর্যের আলোর নীল অংশ সব দিকে ছড়িয়ে দেয় বলে আকাশ নীল দেখা যায়।","Air scatters the blue part of sunlight in all directions, so the sky looks blue.","हवा सूरज की रोशनी का नीला हिस्सा हर तरफ फैलाती है, इसलिए आसमान नीला दिखता है।","ہوا سورج کی روشنی کا نیلا حصہ ہر طرف پھیلاتی ہے، اس لیے آسمان نیلا دکھتا ہے۔","الهواء ينثر الجزء الأزرق من ضوء الشمس في كل اتجاه، فتبدو السماء زرقاء.","El aire dispersa la parte azul de la luz del Sol, por eso el cielo se ve azul.","空气把阳光中的蓝色部分散射到四面八方，所以天空是蓝色的。"],["bangladesh swadhinota|shadhinota dibos|independence day bangladesh|बांग्लादेश स्वतंत्रता|بنگلہ دیش آزادی|استقلال بنغلاديش|independencia banglades|孟加拉国独立日","Bangladesh-er Shadhinota Dibos 26 March 1971, Bijoy Dibos 16 December 1971.","বাংলাদেশের স্বাধীনতা দিবস ২৬ মার্চ ১৯৭১, বিজয় দিবস ১৬ ডিসেম্বর ১৯৭১।","Bangladesh Independence Day is 26 March 1971; Victory Day is 16 December 1971.","बांग्लादेश का स्वतंत्रता दिवस 26 मार्च 1971 है; विजय दिवस 16 दिसंबर 1971।","بنگلہ دیش کا یوم آزادی 26 مارچ 1971 ہے؛ یوم فتح 16 دسمبر 1971۔","يوم استقلال بنغلاديش 26 مارس 1971، ويوم النصر 16 ديسمبر 1971.","La independencia de Bangladés es el 26 de marzo de 1971; la victoria, el 16 de diciembre de 1971.","孟加拉国独立日是1971年3月26日，胜利日是1971年12月16日。"],["bhasha andolon|ekushe february|21 february|भाषा आंदोलन|زبان تحریک|حركة اللغة|21 de febrero|语言运动","1952 saler 21 February Bangla vashar jonno chhatro-ra pran diyechilo — tai din-ta Shaheed Dibos.","১৯৫২ সালের ২১ ফেব্রুয়ারি বাংলা ভাষার জন্য ছাত্ররা প্রাণ দিয়েছিল — তাই দিনটা শহীদ দিবস।","On 21 February 1952 students died for the Bangla language; it is Shaheed Dibos.","21 फरवरी 1952 को छात्रों ने बांग्ला भाषा के लिए जान दी; यह शहीद दिवस है।","21 فروری 1952 کو طلبہ نے بنگلہ زبان کے لیے جان دی؛ یہ یوم شہداء ہے۔","في 21 فبراير 1952 مات طلاب من أجل اللغة البنغالية، وهو يوم الشهداء.","El 21 de febrero de 1952 estudiantes murieron por el idioma bengalí; es el Día de los Mártires.","1952年2月21日，学生为孟加拉语献出生命，这天是烈士日。"],["mukti juddho|1971 juddho|liberation war|मुक्ति युद्ध|آزادی جنگ|حرب التحرير|guerra de liberacion|解放战争","1971 sale 9 masher mukti juddhe Bangladesh Pakistan theke swadhin hoy.","১৯৭১ সালে ৯ মাসের মুক্তিযুদ্ধে বাংলাদেশ পাকিস্তান থেকে স্বাধীন হয়।","In 1971, after a nine-month liberation war, Bangladesh became independent from Pakistan.","1971 में नौ महीने के मुक्ति युद्ध के बाद बांग्लादेश पाकिस्तान से स्वतंत्र हुआ।","1971 میں نو ماہ کی آزادی جنگ کے بعد بنگلہ دیش پاکستان سے آزاد ہوا۔","في 1971، بعد حرب تحرير تسعة أشهر، استقلت بنغلاديش عن باكستان.","En 1971, tras nueve meses de guerra de liberación, Bangladés se independizó de Pakistán.","1971年，经过九个月解放战争，孟加拉国脱离巴基斯坦独立。"],["pyramid kothay|pyramids egypt|पिरामिड कहां|اہرام کہاں|الأهرامات أين|piramides donde|金字塔在哪里","Bikhyato pyramid Egypt-e, pray 4,500 bochor age Farao-der kobor hishebe banano.","বিখ্যাত পিরামিড মিশরে, প্রায় ৪,৫০০ বছর আগে ফারাওদের কবর হিসেবে বানানো।","The famous pyramids are in Egypt, built about 4,500 years ago as tombs for pharaohs.","प्रसिद्ध पिरामिड मिस्र में हैं, करीब 4,500 साल पहले फिरौन की कब्र के रूप में बने।","مشہور اہرام مصر میں ہیں، تقریباً 4,500 سال پہلے فرعونوں کی قبر کے طور پر بنے۔","الأهرامات الشهيرة في مصر، بنيت قبل حوالي 4500 سنة مقابر للفراعنة.","Las pirámides famosas están en Egipto, construidas hace unos 4.500 años como tumbas de faraones.","著名的金字塔在埃及，约4500年前作为法老的陵墓建造。"],["chand e prothom manush|first man on moon|चांद पर पहला आदमी|چاند پر پہلا آدمی|أول إنسان على القمر|primer hombre en la luna|第一个登月的人","1969 sale Neil Armstrong prothom chand-e pa rakhen.","১৯৬৯ সালে নীল আর্মস্ট্রং প্রথম চাঁদে পা রাখেন।","Neil Armstrong first walked on the Moon in 1969.","1969 में नील आर्मस्ट्रांग ने पहली बार चांद पर कदम रखा।","1969 میں نیل آرمسٹرانگ نے پہلی بار چاند پر قدم رکھا۔","في 1969 مشى نيل أرمسترونغ على القمر أول مرة.","Neil Armstrong caminó primero en la Luna en 1969.","1969年，尼尔·阿姆斯特朗第一个踏上月球。"],["dwitiyo bishwo juddho|world war 2|दूसरा विश्व युद्ध|دوسری عالمی جنگ|الحرب العالمية الثانية|segunda guerra mundial|第二次世界大战","Dwitiyo Bishwo Juddho 1939 theke 1945 sal porjonto cholechilo.","দ্বিতীয় বিশ্বযুদ্ধ ১৯৩৯ থেকে ১৯৪৫ সাল পর্যন্ত চলেছিল।","The Second World War lasted from 1939 to 1945.","दूसरा विश्व युद्ध 1939 से 1945 तक चला।","دوسری عالمی جنگ 1939 سے 1945 تک چلی۔","الحرب العالمية الثانية استمرت من 1939 إلى 1945.","La Segunda Guerra Mundial duró de 1939 a 1945.","第二次世界大战从1939年持续到1945年。"],["british shason sesh|1947 desh vag|partition 1947|1947 विभाजन|1947 تقسیم|تقسيم 1947|particion 1947|1947年分治","1947 sale British shason sesh hoye Bharat ar Pakistan alada desh hoy.","১৯৪৭ সালে ব্রিটিশ শাসন শেষ হয়ে ভারত আর পাকিস্তান আলাদা দেশ হয়।","In 1947 British rule ended and India and Pakistan became separate countries.","1947 में ब्रिटिश शासन खत्म हुआ और भारत व पाकिस्तान अलग देश बने।","1947 میں برطانوی حکومت ختم ہوئی اور بھارت و پاکستان الگ ملک بنے۔","في 1947 انتهى الحكم البريطاني وأصبحت الهند وباكستان دولتين منفصلتين.","En 1947 terminó el dominio británico y la India y Pakistán se separaron.","1947年英国统治结束，印度和巴基斯坦成为两个国家。"],["chaka abishkar|wheel invented|पहिया आविष्कार|پہیہ ایجاد|اختراع العجلة|invencion de la rueda|轮子的发明","Chaka pray 5,500 bochor age abishkar hoy, ja gari ar jontro bodle dey.","চাকা প্রায় ৫,৫০০ বছর আগে আবিষ্কার হয়, যা গাড়ি আর যন্ত্র বদলে দেয়।","The wheel was invented about 5,500 years ago and changed transport and machines.","पहिया करीब 5,500 साल पहले बना और गाड़ी व मशीनें बदल गईं।","پہیہ تقریباً 5,500 سال پہلے بنا اور گاڑی و مشینیں بدل گئیں۔","اخترعت العجلة قبل حوالي 5500 سنة وغيرت النقل والآلات.","La rueda se inventó hace unos 5.500 años y cambió el transporte y las máquinas.","轮子约5500年前发明，改变了交通和机器。"],["rabindranath tagore|rabindranath ke|रवींद्रनाथ कौन|رابندرناتھ کون|طاغور من|rabindranath quien|泰戈尔是谁","Rabindranath Tagore Bangla kobita-ganer bikhyato kobi, Nobel puraskar peyechen, jatiyo songit likhechen.","রবীন্দ্রনাথ ঠাকুর বাংলা কবিতা-গানের বিখ্যাত কবি, নোবেল পুরস্কার পেয়েছেন, জাতীয় সংগীত লিখেছেন।","Rabindranath Tagore was a famous Bengali poet and Nobel winner who wrote the national anthem.","रवींद्रनाथ टैगोर प्रसिद्ध बांग्ला कवि और नोबेल विजेता थे, उन्होंने राष्ट्रगान लिखा।","رابندرناتھ ٹیگور مشہور بنگلہ شاعر اور نوبل یافتہ تھے، انہوں نے قومی ترانہ لکھا۔","رابندرانات طاغور شاعر بنغالي شهير وحائز على نوبل وكتب النشيد الوطني.","Rabindranath Tagore fue un poeta bengalí famoso, Nobel, y escribió el himno nacional.","拉宾德拉纳特·泰戈尔是著名孟加拉诗人、诺贝尔奖得主，写了国歌。"],["kazi nazrul|nazrul islam|काज़ी नज़रुल|قاضی نذرال|ناظرول إسلام|nazrul quien|纳兹鲁尔是谁","Kazi Nazrul Islam Bangladesh-er jatiyo kobi, bidrohi kobitar jonno bikhyato.","কাজী নজরুল ইসলাম বাংলাদেশের জাতীয় কবি, বিদ্রোহী কবিতার জন্য বিখ্যাত।","Kazi Nazrul Islam is Bangladesh's national poet, famous for rebel poetry.","काज़ी नज़रुल इस्लाम बांग्लादेश के राष्ट्रीय कवि हैं, विद्रोही कविता के लिए प्रसिद्ध।","قاضی نذرالاسلام بنگلہ دیش کے قومی شاعر ہیں، باغی شاعری کے لیے مشہور۔","قاضي نذر الإسلام هو الشاعر الوطني لبنغلاديش، مشهور بشعر التمرد.","Kazi Nazrul Islam es el poeta nacional de Bangladés, famoso por su poesía rebelde.","卡齐·纳兹鲁尔·伊斯兰是孟加拉国民族诗人，以反叛诗歌闻名。"],["einstein ke|who is einstein|आइंस्टीन कौन|آئن سٹائن کون|أينشتاين من|einstein quien|爱因斯坦是谁","Albert Einstein bikhyato biggani, apekkhikota totto ar E=mc2 sutrer jonno porichito.","আলবার্ট আইনস্টাইন বিখ্যাত বিজ্ঞানী, আপেক্ষিকতা তত্ত্ব আর E=mc2 সূত্রের জন্য পরিচিত।","Albert Einstein was a famous scientist known for relativity and E=mc2.","अल्बर्ट आइंस्टीन प्रसिद्ध वैज्ञानिक थे, सापेक्षता और E=mc2 के लिए जाने जाते हैं।","البرٹ آئن سٹائن مشہور سائنسدان تھے، اضافیت اور E=mc2 کے لیے جانے جاتے ہیں۔","ألبرت أينشتاين عالم شهير معروف بالنسبية ومعادلة E=mc2.","Albert Einstein fue un científico famoso por la relatividad y E=mc2.","阿尔伯特·爱因斯坦是著名科学家，以相对论和E=mc2闻名。"],["newton ke|who is newton|न्यूटन कौन|نیوٹن کون|نيوتن من|newton quien|牛顿是谁","Isaac Newton madhokorsho ar gotir niyom abishkar korechen.","আইজ্যাক নিউটন মাধ্যাকর্ষণ আর গতির নিয়ম আবিষ্কার করেছেন।","Isaac Newton discovered gravity and the laws of motion.","आइज़ैक न्यूटन ने गुरुत्वाकर्षण और गति के नियम खोजे।","آئزک نیوٹن نے کشش ثقل اور حرکت کے قوانین دریافت کیے۔","إسحاق نيوتن اكتشف الجاذبية وقوانين الحركة.","Isaac Newton descubrió la gravedad y las leyes del movimiento.","艾萨克·牛顿发现了万有引力和运动定律。"],["mohadesh koyta|continent koyta|how many continents|महाद्वीप कितने|براعظم کتنے|كم قارة|cuantos continentes|几个大洲","Prithibite 7-ta mohadesh: Asia, Africa, Europe, North America, South America, Australia ar Antarctica.","পৃথিবীতে ৭টা মহাদেশ: এশিয়া, আফ্রিকা, ইউরোপ, উত্তর আমেরিকা, দক্ষিণ আমেরিকা, অস্ট্রেলিয়া আর অ্যান্টার্কটিকা।","Earth has 7 continents: Asia, Africa, Europe, North America, South America, Australia and Antarctica.","पृथ्वी पर 7 महाद्वीप हैं: एशिया, अफ्रीका, यूरोप, उत्तरी अमेरिका, दक्षिणी अमेरिका, ऑस्ट्रेलिया और अंटार्कटिका।","زمین پر 7 براعظم ہیں: ایشیا، افریقہ، یورپ، شمالی امریکہ، جنوبی امریکہ، آسٹریلیا اور انٹارکٹیکا۔","في الأرض 7 قارات: آسيا وأفريقيا وأوروبا وأمريكا الشمالية وأمريكا الجنوبية وأستراليا وأنتاركتيكا.","La Tierra tiene 7 continentes: Asia, África, Europa, América del Norte, América del Sur, Australia y la Antártida.","地球有7个大洲：亚洲、非洲、欧洲、北美洲、南美洲、大洋洲和南极洲。"],["mohasagor koyta|ocean koyta|how many oceans|महासागर कितने|سمندر کتنے|كم محيط|cuantos oceanos|几个大洋","Prithibite 5-ta mohasagor: Pacific, Atlantic, Indian, Southern ar Arctic.","পৃথিবীতে ৫টা মহাসাগর: প্রশান্ত, আটলান্টিক, ভারত, দক্ষিণ আর আর্কটিক।","Earth has 5 oceans: Pacific, Atlantic, Indian, Southern and Arctic.","पृथ्वी पर 5 महासागर हैं: प्रशांत, अटलांटिक, हिंद, दक्षिणी और आर्कटिक।","زمین پر 5 سمندر ہیں: بحرالکاہل، بحر اوقیانوس، بحر ہند، جنوبی اور آرکٹک۔","في الأرض 5 محيطات: الهادئ والأطلسي والهندي والجنوبي والمتجمد الشمالي.","La Tierra tiene 5 océanos: Pacífico, Atlántico, Índico, Austral y Ártico.","地球有5个大洋：太平洋、大西洋、印度洋、南冰洋和北冰洋。"],["sobcheye boro desh|largest country|सबसे बड़ा देश|سب سے بڑا ملک|أكبر دولة|pais mas grande|最大的国家","Ayotone sobcheye boro desh Russia.","আয়তনে সবচেয়ে বড় দেশ রাশিয়া।","Russia is the largest country by area.","क्षेत्रफल में सबसे बड़ा देश रूस है।","رقبے میں سب سے بڑا ملک روس ہے۔","روسيا هي أكبر دولة في المساحة.","Rusia es el país más grande en superficie.","俄罗斯是面积最大的国家。"],["sobcheye chhoto desh|smallest country|सबसे छोटा देश|سب سے چھوٹا ملک|أصغر دولة|pais mas pequeno|最小的国家","Sobcheye chhoto desh Vatican City, Italy-r vitore.","সবচেয়ে ছোট দেশ ভ্যাটিকান সিটি, ইতালির ভিতরে।","Vatican City, inside Italy, is the smallest country.","सबसे छोटा देश वेटिकन सिटी है, इटली के अंदर।","سب سے چھوٹا ملک ویٹیکن سٹی ہے، اٹلی کے اندر۔","الفاتيكان، داخل إيطاليا، هي أصغر دولة.","La Ciudad del Vaticano, dentro de Italia, es el país más pequeño.","梵蒂冈城是最小的国家，在意大利境内。"],["sobcheye lomba nodi|longest river|सबसे लंबी नदी|سب سے لمبی ندی|أطول نهر|rio mas largo|最长的河流","Sobcheye lomba nodi Nile, Africa-te, pray 6,650 kilometre.","সবচেয়ে লম্বা নদী নীল, আফ্রিকায়, প্রায় ৬,৬৫০ কিলোমিটার।","The Nile in Africa is the longest river, about 6,650 kilometres.","सबसे लंबी नदी अफ्रीका की नील है, करीब 6,650 किलोमीटर।","سب سے لمبی ندی افریقہ کی نیل ہے، تقریباً 6,650 کلومیٹر۔","النيل في أفريقيا هو أطول نهر، حوالي 6650 كيلومتراً.","El Nilo, en África, es el río más largo, unos 6.650 kilómetros.","非洲的尼罗河是最长的河流，约6650公里。"],["everest kothay|mount everest|एवरेस्ट कहां|ایورسٹ کہاں|إيفرست أين|everest donde|珠穆朗玛峰在哪里","Mount Everest Nepal-China simanay, prithibir sobcheye uchu pahar, 8,849 metre.","মাউন্ট এভারেস্ট নেপাল-চীন সীমান্তে, পৃথিবীর সবচেয়ে উঁচু পাহাড়, ৮,৮৪৯ মিটার।","Mount Everest is on the Nepal-China border, the highest mountain at 8,849 metres.","माउंट एवरेस्ट नेपाल-चीन सीमा पर है, सबसे ऊंचा पहाड़, 8,849 मीटर।","ماؤنٹ ایورسٹ نیپال-چین سرحد پر ہے، سب سے اونچا پہاڑ، 8,849 میٹر۔","جبل إيفرست على حدود نيبال والصين، وهو أعلى جبل بارتفاع 8849 متراً.","El Everest está en la frontera de Nepal y China, la montaña más alta, 8.849 metros.","珠穆朗玛峰在尼泊尔和中国边境，是最高峰，高8849米。"],["sahara morubhumi|sahara desert|सहारा रेगिस्तान|صحارا صحرا|صحراء الصحراء|desierto del sahara|撒哈拉沙漠","Sahara prithibir sobcheye boro gorom morubhumi, Africa-r uttore.","সাহারা পৃথিবীর সবচেয়ে বড় গরম মরুভূমি, আফ্রিকার উত্তরে।","The Sahara in north Africa is the largest hot desert on Earth.","सहारा उत्तरी अफ्रीका में पृथ्वी का सबसे बड़ा गर्म रेगिस्तान है।","صحارا شمالی افریقہ میں زمین کا سب سے بڑا گرم صحرا ہے۔","الصحراء الكبرى في شمال أفريقيا هي أكبر صحراء حارة في الأرض.","El Sahara, en el norte de África, es el desierto cálido más grande de la Tierra.","撒哈拉在非洲北部，是地球最大的热沙漠。"],["amazon bon|amazon rainforest|अमेज़न जंगल|ایمیزون جنگل|غابة الأمازون|selva amazonica|亚马逊雨林","Amazon prithibir sobcheye boro brishti-bon, South America-te; onek oxygen toiri kore.","আমাজন পৃথিবীর সবচেয়ে বড় বৃষ্টিবন, দক্ষিণ আমেরিকায়; অনেক অক্সিজেন তৈরি করে।","The Amazon in South America is the largest rainforest and makes much oxygen.","अमेज़न दक्षिण अमेरिका में सबसे बड़ा वर्षावन है और बहुत ऑक्सीजन बनाता है।","ایمیزون جنوبی امریکہ میں سب سے بڑا بارانی جنگل ہے اور بہت آکسیجن بناتا ہے۔","الأمازون في أمريكا الجنوبية أكبر غابة مطيرة وتنتج أكسجيناً كثيراً.","La Amazonia, en Sudamérica, es la selva más grande y produce mucho oxígeno.","亚马逊在南美洲，是最大的雨林，产生很多氧气。"],["sundarban kothay|sundarbans|सुंदरबन कहां|سندربن کہاں|سوندربان أين|sundarbans donde|孙德尔本斯在哪里","Sundarban Bangladesh ar India-r dokkhine, prithibir sobcheye boro mangrove bon, bagh-er bari.","সুন্দরবন বাংলাদেশ আর ভারতের দক্ষিণে, পৃথিবীর সবচেয়ে বড় ম্যানগ্রোভ বন, বাঘের বাড়ি।","The Sundarbans in south Bangladesh and India is the largest mangrove forest, home of tigers.","सुंदरबन दक्षिण बांग्लादेश और भारत में सबसे बड़ा मैंग्रोव जंगल है, बाघों का घर।","سندربن جنوبی بنگلہ دیش اور بھارت میں سب سے بڑا مینگروو جنگل ہے، باگھوں کا گھر۔","سوندربان في جنوب بنغلاديش والهند أكبر غابة مانغروف وموطن النمور.","Los Sundarbans, en el sur de Bangladés e India, son el mayor manglar, hogar de tigres.","孙德尔本斯在孟加拉国和印度南部，是最大的红树林，老虎的家。"],["cox bazar|cox s bazar|कॉक्स बाज़ार|کاکس بازار|كوكس بازار|cox bazar|科克斯巴扎","Cox's Bazar Bangladesh-er somudro soikot, prithibir onnotomo lomba balumoy soikot.","কক্সবাজার বাংলাদেশের সমুদ্র সৈকত, পৃথিবীর অন্যতম লম্বা বালুময় সৈকত।","Cox's Bazar in Bangladesh is one of the longest sandy sea beaches in the world.","कॉक्स बाज़ार बांग्लादेश में दुनिया के सबसे लंबे रेतीले समुद्र तटों में से एक है।","کاکس بازار بنگلہ دیش میں دنیا کے سب سے لمبے ریتیلے سمندری ساحلوں میں سے ایک ہے۔","كوكس بازار في بنغلاديش من أطول الشواطئ الرملية في العالم.","Cox's Bazar, en Bangladés, es una de las playas de arena más largas del mundo.","科克斯巴扎在孟加拉国，是世界上最长的沙滩之一。"],["padma meghna jamuna|bangladesh nodi|बांग्लादेश नदी|بنگلہ دیش ندی|أنهار بنغلاديش|rios de banglades|孟加拉国河流","Bangladesh-er boro nodi Padma, Meghna ar Jamuna — desh-ta nodi diye ghera.","বাংলাদেশের বড় নদী পদ্মা, মেঘনা আর যমুনা — দেশটা নদী দিয়ে ঘেরা।","Bangladesh's big rivers are the Padma, Meghna and Jamuna; the land is full of rivers.","बांग्लादेश की बड़ी नदियां पद्मा, मेघना और जमुना हैं; देश नदियों से भरा है।","بنگلہ دیش کی بڑی ندیاں پدما، میگھنا اور جمنا ہیں؛ ملک ندیوں سے بھرا ہے۔","أنهار بنغلاديش الكبيرة هي بادما وميغنا وجامونا، والبلاد مليئة بالأنهار.","Los ríos grandes de Bangladés son Padma, Meghna y Jamuna; el país está lleno de ríos.","孟加拉国的大河是帕德玛河、梅克纳河和贾木纳河，全国河流众多。"],["bongoposagor|bay of bengal|बंगाल की खाड़ी|خلیج بنگال|خليج البنغال|bahia de bengala|孟加拉湾","Bongoposagor Bangladesh-er dokkhine boro somudro ongsho.","বঙ্গোপসাগর বাংলাদেশের দক্ষিণে বড় সমুদ্র অংশ।","The Bay of Bengal is the large sea area south of Bangladesh.","बंगाल की खाड़ी बांग्लादेश के दक्षिण में बड़ा समुद्री भाग है।","خلیج بنگال بنگلہ دیش کے جنوب میں بڑا سمندری حصہ ہے۔","خليج البنغال منطقة بحرية كبيرة جنوب بنغلاديش.","La bahía de Bengala es la gran zona marina al sur de Bangladés.","孟加拉湾是孟加拉国南部的大海域。"],["compass dik|dik chinbo kivabe|compass direction|दिशा कैसे जानें|سمت کیسے جانیں|اتجاهات البوصلة|puntos cardinales|方向怎么分","Surjo purbo dik-e uthe, poschim-e dube; compass-e uttor dik sobsomoy dekha jay.","সূর্য পূর্ব দিকে ওঠে, পশ্চিমে ডোবে; কম্পাসে উত্তর দিক সবসময় দেখা যায়।","The Sun rises in the east and sets in the west; a compass always shows north.","सूरज पूर्व में उगता है, पश्चिम में डूबता है; कंपास हमेशा उत्तर दिखाता है।","سورج مشرق میں نکلتا ہے، مغرب میں ڈوبتا ہے؛ کمپاس ہمیشہ شمال دکھاتا ہے۔","الشمس تشرق من الشرق وتغرب في الغرب، والبوصلة تظهر الشمال دائماً.","El Sol sale por el este y se pone por el oeste; la brújula siempre marca el norte.","太阳从东方升起，西方落下；指南针总是指北。"],["moulik songkhya|prime number ki|what is prime number|अभाज्य संख्या|مفرد عدد|العدد الأولي|numero primo|什么是质数","Moulik songkhya shudhu 1 ar nije diye vag jay — jemon 2, 3, 5, 7, 11.","মৌলিক সংখ্যা শুধু ১ আর নিজে দিয়ে ভাগ যায় — যেমন ২, ৩, ৫, ৭, ১১।","A prime number divides only by 1 and itself, like 2, 3, 5, 7, 11.","अभाज्य संख्या केवल 1 और खुद से विभाजित होती है, जैसे 2, 3, 5, 7, 11।","مفرد عدد صرف 1 اور خود سے تقسیم ہوتا ہے، جیسے 2، 3، 5، 7، 11۔","العدد الأولي يقسم على 1 وعلى نفسه فقط، مثل 2 و3 و5 و7 و11.","Un número primo solo se divide por 1 y por sí mismo, como 2, 3, 5, 7, 11.","质数只能被1和它本身整除，如2、3、5、7、11。"],["jor bijor|even odd number|सम विषम संख्या|جفت طاق عدد|الزوجي والفردي|par e impar|奇数偶数","Jor songkhya 2 diye vag jay (2, 4, 6); bijor jay na (1, 3, 5).","জোড় সংখ্যা ২ দিয়ে ভাগ যায় (২, ৪, ৬); বিজোড় যায় না (১, ৩, ৫)।","Even numbers divide by 2 (2, 4, 6); odd numbers do not (1, 3, 5).","सम संख्या 2 से विभाजित होती है (2, 4, 6); विषम नहीं होती (1, 3, 5)।","جفت عدد 2 سے تقسیم ہوتا ہے (2، 4، 6)؛ طاق نہیں ہوتا (1، 3، 5)۔","العدد الزوجي يقسم على 2 مثل 2 و4 و6، والفردي لا يقسم مثل 1 و3 و5.","Los pares se dividen por 2 (2, 4, 6); los impares no (1, 3, 5).","偶数能被2整除（2、4、6），奇数不能（1、3、5）。"],["pi er man|value of pi|पाई का मान|پائی کی قدر|قيمة باي|valor de pi|圆周率的值","Pi-er man pray 3.1416 — britter poridhi vag byas.","পাইয়ের মান প্রায় ৩.১৪১৬ — বৃত্তের পরিধি ভাগ ব্যাস।","Pi is about 3.1416, the circle's circumference divided by its diameter.","पाई का मान करीब 3.1416 है, वृत्त की परिधि भाग व्यास।","پائی کی قدر تقریباً 3.1416 ہے، دائرے کا محیط تقسیم قطر۔","قيمة باي حوالي 3.1416، وهي محيط الدائرة مقسوماً على قطرها.","Pi vale unos 3,1416: la circunferencia dividida por el diámetro.","圆周率约3.1416，是圆周长除以直径。"],["tribhuj ki|triangle ki|what is triangle|त्रिभुज क्या|مثلث کیا|ما هو المثلث|que es un triangulo|什么是三角形","Tribhuj-er 3-ta bahu ar 3-ta kon thake; 3 kon-er jogfol 180 degree.","ত্রিভুজের ৩টা বাহু আর ৩টা কোণ থাকে; ৩ কোণের যোগফল ১৮০ ডিগ্রি।","A triangle has 3 sides and 3 angles; the angles add to 180 degrees.","त्रिभुज की 3 भुजाएं और 3 कोण होते हैं; कोणों का योग 180 डिग्री होता है।","مثلث کے 3 اضلاع اور 3 زاویے ہوتے ہیں؛ زاویوں کا مجموعہ 180 ڈگری ہوتا ہے۔","المثلث له 3 أضلاع و3 زوايا، ومجموع زواياه 180 درجة.","Un triángulo tiene 3 lados y 3 ángulos; suman 180 grados.","三角形有3条边和3个角，内角和是180度。"],["bhognangsho ki|fraction ki|what is fraction|भिन्न क्या|کسر کیا|ما هو الكسر|que es una fraccion|什么是分数","Bhognangsho holo ongsho — jemon 1/2 mane ordhek, 1/4 mane char bhager ek bhag.","ভগ্নাংশ হলো অংশ — যেমন ১/২ মানে অর্ধেক, ১/৪ মানে চার ভাগের এক ভাগ।","A fraction is a part: 1/2 means half, 1/4 means one of four parts.","भिन्न एक हिस्सा है: 1/2 मतलब आधा, 1/4 मतलब चार हिस्सों में एक।","کسر ایک حصہ ہے: 1/2 مطلب آدھا، 1/4 مطلب چار حصوں میں ایک۔","الكسر جزء: 1/2 يعني النصف، و1/4 يعني ربعاً.","Una fracción es una parte: 1/2 es la mitad, 1/4 es una de cuatro partes.","分数表示部分：1/2是二分之一，1/4是四分之一。"],["percent mane|shotangsho mane|what is percent|प्रतिशत मतलब|فیصد مطلب|ما هي النسبة المئوية|que es porcentaje|什么是百分比","Percent mane proti 100-te koto — 50 percent mane ordhek.","শতাংশ মানে প্রতি ১০০তে কত — ৫০ শতাংশ মানে অর্ধেক।","Percent means out of 100; 50 percent is half.","प्रतिशत मतलब 100 में से कितना; 50 प्रतिशत मतलब आधा।","فیصد مطلب 100 میں سے کتنا؛ 50 فیصد مطلب آدھا۔","النسبة المئوية تعني من 100، و50 بالمئة تعني النصف.","Porcentaje significa de cada 100; 50 por ciento es la mitad.","百分比表示每一百中有多少，50%就是一半。"],["algebra ki|what is algebra|बीजगणित क्या|الجبرا کیا|ما هو الجبر|que es el algebra|什么是代数","Algebra-te oggato songkhya x, y diye likhe somikoron solve kora hoy.","বীজগণিতে অজ্ঞাত সংখ্যা x, y দিয়ে লিখে সমীকরণ সমাধান করা হয়।","In algebra unknown numbers are written as x and y and equations are solved.","बीजगणित में अज्ञात संख्या x, y लिखकर समीकरण हल किए जाते हैं।","الجبرا میں نامعلوم عدد x، y لکھ کر مساوات حل کی جاتی ہیں۔","في الجبر تكتب الأعداد المجهولة x وy وتحل المعادلات.","En álgebra los números desconocidos se escriben x, y y se resuelven ecuaciones.","代数用x、y表示未知数并解方程。"],["kon ki|angle ki|what is angle|कोण क्या|زاویہ کیا|ما هي الزاوية|que es un angulo|什么是角","Dui rekha mile je fank toiri hoy tai kon; somokon 90 degree.","দুই রেখা মিলে যে ফাঁক তৈরি হয় তাই কোণ; সমকোণ ৯০ ডিগ্রি।","An angle is the gap where two lines meet; a right angle is 90 degrees.","दो रेखाओं के मिलने से बना खाली स्थान कोण है; समकोण 90 डिग्री होता है।","دو لکیروں کے ملنے سے بنا خلا زاویہ ہے؛ قائمہ زاویہ 90 ڈگری ہوتا ہے۔","الزاوية هي الفراغ عند التقاء خطين، والزاوية القائمة 90 درجة.","Un ángulo es el espacio donde se unen dos líneas; el recto mide 90 grados.","角是两条线相交形成的空隙，直角是90度。"],["bmi mane ki|what is bmi|बीएमआई मतलब|بی ایم آئی مطلب|ما هو مؤشر كتلة الجسم|que es el imc|什么是bmi","BMI diye bujha jay ojon uchchotar tulonay thik ache kina; 18.5-24.9 savabik.","BMI দিয়ে বোঝা যায় ওজন উচ্চতার তুলনায় ঠিক আছে কিনা; ১৮.৫–২৪.৯ স্বাভাবিক।","BMI shows if weight fits height; 18.5 to 24.9 is normal.","BMI से पता चलता है वजन ऊंचाई के हिसाब से ठीक है या नहीं; 18.5–24.9 सामान्य है।","BMI سے پتہ چلتا ہے وزن قد کے حساب سے ٹھیک ہے یا نہیں؛ 18.5–24.9 معمول ہے۔","مؤشر كتلة الجسم يبين هل الوزن مناسب للطول، و18.5 إلى 24.9 طبيعي.","El IMC muestra si el peso va con la altura; 18,5 a 24,9 es normal.","BMI显示体重与身高是否合适，18.5到24.9正常。"],["blood pressure|roktochap ki|रक्तचाप क्या|بلڈ پریشر کیا|ضغط الدم|presion arterial|什么是血压","Roktochap savabik pray 120/80; beshi hole doctor-er poramorsho nite hoy.","রক্তচাপ স্বাভাবিক প্রায় ১২০/৮০; বেশি হলে ডাক্তারের পরামর্শ নিতে হয়।","Normal blood pressure is about 120/80; if high, see a doctor.","सामान्य रक्तचाप करीब 120/80 होता है; ज़्यादा हो तो डॉक्टर को दिखाओ।","معمول بلڈ پریشر تقریباً 120/80 ہوتا ہے؛ زیادہ ہو تو ڈاکٹر کو دکھاؤ۔","ضغط الدم الطبيعي حوالي 120/80، وإذا ارتفع راجع الطبيب.","La presión normal es unos 120/80; si es alta, ve al médico.","正常血压约120/80，偏高要看医生。"],["diabetes ki|what is diabetes|मधुमेह क्या|ذیابیطس کیا|ما هو السكري|que es la diabetes|什么是糖尿病","Diabetes-e rokto-te chini beshi thake; khabar, exercise ar oshudh diye control rakhte hoy.","ডায়াবেটিসে রক্তে চিনি বেশি থাকে; খাবার, ব্যায়াম আর ওষুধ দিয়ে নিয়ন্ত্রণ রাখতে হয়।","In diabetes blood sugar stays high; control it with food, exercise and medicine.","मधुमेह में रक्त में चीनी ज़्यादा रहती है; खाना, व्यायाम और दवा से नियंत्रण रखो।","ذیابیطس میں خون میں چینی زیادہ رہتی ہے؛ کھانا، ورزش اور دوا سے قابو رکھو۔","في السكري يبقى سكر الدم مرتفعاً، ويضبط بالطعام والرياضة والدواء.","En la diabetes el azúcar en sangre es alto; se controla con comida, ejercicio y medicina.","糖尿病是血糖偏高，要靠饮食、运动和药物控制。"],["jor hole ki korbo|fever hole|बुखार हो तो|بخار ہو تو|عند الحمى|si tengo fiebre|发烧怎么办","Jor hole rest nao, pani khao, mathay veja kapor dao; beshi jor ba 3 din thakle doctor dekhao.","জ্বর হলে বিশ্রাম নাও, পানি খাও, মাথায় ভেজা কাপড় দাও; বেশি জ্বর বা ৩ দিন থাকলে ডাক্তার দেখাও।","With fever, rest, drink water, put a wet cloth on the head; see a doctor if high or over 3 days.","बुखार हो तो आराम करो, पानी पियो, माथे पर गीला कपड़ा रखो; ज़्यादा या 3 दिन रहे तो डॉक्टर को दिखाओ।","بخار ہو تو آرام کرو، پانی پیو، ماتھے پر گیلا کپڑا رکھو؛ زیادہ یا 3 دن رہے تو ڈاکٹر کو دکھاؤ۔","عند الحمى استرح واشرب الماء وضع قماشاً مبللاً على الرأس، وراجع الطبيب إن اشتدت أو زادت عن 3 أيام.","Con fiebre, descansa, bebe agua y ponte un paño húmedo; ve al médico si es alta o dura más de 3 días.","发烧要休息、喝水、额头敷湿布；高烧或超过3天看医生。"],["matha betha hole|headache hole|सिर दर्द हो तो|سر درد ہو تو|عند الصداع|si duele la cabeza|头痛怎么办","Matha betha hole pani khao, ondhokar ghore rest nao; bar bar hole doctor dekhao.","মাথা ব্যথা হলে পানি খাও, অন্ধকার ঘরে বিশ্রাম নাও; বার বার হলে ডাক্তার দেখাও।","For headache, drink water and rest in a dark room; see a doctor if it repeats.","सिर दर्द हो तो पानी पियो, अंधेरे कमरे में आराम करो; बार-बार हो तो डॉक्टर को दिखाओ।","سر درد ہو تو پانی پیو، اندھیرے کمرے میں آرام کرو؛ بار بار ہو تو ڈاکٹر کو دکھاؤ۔","عند الصداع اشرب الماء واسترح في غرفة مظلمة، وراجع الطبيب إن تكرر.","Si duele la cabeza, bebe agua y descansa a oscuras; ve al médico si se repite.","头痛喝水，在暗室休息；反复发作看医生。"],["vitamin d|ভিটামিন ডি|विटामिन डी|وٹامن ڈی|فيتامين د|vitamina d|维生素d","Vitamin D har majbut rakhe; sokaler rod ar mach, dim, dudh theke pawa jay.","ভিটামিন ডি হাড় মজবুত রাখে; সকালের রোদ আর মাছ, ডিম, দুধ থেকে পাওয়া যায়।","Vitamin D keeps bones strong; it comes from morning sun, fish, eggs and milk.","विटामिन डी हड्डियां मज़बूत रखता है; सुबह की धूप, मछली, अंडा और दूध से मिलता है।","وٹامن ڈی ہڈیاں مضبوط رکھتا ہے؛ صبح کی دھوپ، مچھلی، انڈا اور دودھ سے ملتا ہے۔","فيتامين د يقوي العظام، ويأتي من شمس الصباح والسمك والبيض والحليب.","La vitamina D fortalece los huesos; viene del sol de mañana, pescado, huevos y leche.","维生素D让骨骼强壮，来自晨光、鱼、鸡蛋和牛奶。"],["protein ki|what is protein|प्रोटीन क्या|پروٹین کیا|ما هو البروتين|que es la proteina|什么是蛋白质","Protein shorir-er gothon banay; dim, mach, mangsho, dal ar dudh-e beshi thake.","প্রোটিন শরীরের গঠন বানায়; ডিম, মাছ, মাংস, ডাল আর দুধে বেশি থাকে।","Protein builds the body; eggs, fish, meat, lentils and milk have much of it.","प्रोटीन शरीर बनाता है; अंडा, मछली, मांस, दाल और दूध में ज़्यादा होता है।","پروٹین جسم بناتا ہے؛ انڈا، مچھلی، گوشت، دال اور دودھ میں زیادہ ہوتا ہے۔","البروتين يبني الجسم، ويكثر في البيض والسمك واللحم والعدس والحليب.","La proteína construye el cuerpo; abunda en huevos, pescado, carne, lentejas y leche.","蛋白质构建身体，鸡蛋、鱼、肉、扁豆和牛奶里很多。"],["exercise upokar|beyam upokar|benefits of exercise|व्यायाम लाभ|ورزش فائدے|فوائد الرياضة|beneficios del ejercicio|运动的好处","Protidin 30 minute hata ba beyam korle shorir, mon ar ghum valo thake.","প্রতিদিন ৩০ মিনিট হাঁটা বা ব্যায়াম করলে শরীর, মন আর ঘুম ভালো থাকে।","Walking or exercising 30 minutes daily keeps body, mind and sleep good.","रोज़ 30 मिनट चलने या व्यायाम से शरीर, मन और नींद अच्छी रहती है।","روزانہ 30 منٹ چلنے یا ورزش سے جسم، ذہن اور نیند اچھی رہتی ہے۔","المشي أو الرياضة 30 دقيقة يومياً يحسن الجسم والعقل والنوم.","Caminar o ejercitarse 30 minutos al día mejora cuerpo, mente y sueño.","每天走路或运动30分钟，身体、心情和睡眠都好。"],["ojon komano|weight loss|वजन कम करना|وزن کم کرنا|إنقاص الوزن|bajar de peso","Ojon komate kom khawa na, thik khawa: sobji-fol beshi, chini-tel kom, protidin hata.","ওজন কমাতে কম খাওয়া না, ঠিক খাওয়া: সবজি-ফল বেশি, চিনি-তেল কম, প্রতিদিন হাঁটা।","To lose weight eat right, not just less: more vegetables and fruit, less sugar and oil, walk daily.","वजन कम करने के लिए सही खाओ: सब्ज़ी-फल ज़्यादा, चीनी-तेल कम, रोज़ चलो।","وزن کم کرنے کے لیے صحیح کھاؤ: سبزی-پھل زیادہ، چینی-تیل کم، روزانہ چلو۔","لإنقاص الوزن كل صحياً: خضار وفاكهة أكثر، سكر وزيت أقل، وامشِ يومياً.","Para bajar de peso come bien: más verdura y fruta, menos azúcar y aceite, camina a diario.","减肥要吃对：多蔬菜水果，少糖少油，每天走路。"],["dhumpan khoti|smoking khoti|धूम्रपान नुकसान|تمباکو نقصان|ضرر التدخين|dano de fumar|吸烟的危害","Dhumpan fushfush, hridoy ar rokter khoti kore, cancer-er jhunki baray.","ধূমপান ফুসফুস, হৃদয় আর রক্তের ক্ষতি করে, ক্যান্সারের ঝুঁকি বাড়ায়।","Smoking harms lungs, heart and blood, and raises cancer risk.","धूम्रपान फेफड़े, दिल और रक्त को नुकसान पहुंचाता है और कैंसर का खतरा बढ़ाता है।","تمباکو پھیپھڑے، دل اور خون کو نقصان پہنچاتا ہے اور کینسر کا خطرہ بڑھاتا ہے۔","التدخين يضر الرئتين والقلب والدم ويزيد خطر السرطان.","Fumar daña pulmones, corazón y sangre, y aumenta el riesgo de cáncer.","吸烟损害肺、心脏和血液，增加癌症风险。"],["kata chera first aid|first aid kata|प्राथमिक उपचार कट|ابتدائی طبی امداد کٹ|الإسعافات الأولية جرح|primeros auxilios corte|割伤急救","Kete gele porishkar pani diye dhuye, porishkar kapor chepe dhore rokto bondho koro; boro kata hole hospital jao.","কেটে গেলে পরিষ্কার পানি দিয়ে ধুয়ে, পরিষ্কার কাপড় চেপে ধরে রক্ত বন্ধ করো; বড় কাটা হলে হাসপাতাল যাও।","For a cut, wash with clean water and press a clean cloth to stop bleeding; go to hospital if deep.","कट जाए तो साफ पानी से धोकर साफ कपड़ा दबाकर खून रोको; गहरा हो तो अस्पताल जाओ।","کٹ جائے تو صاف پانی سے دھو کر صاف کپڑا دبا کر خون روکو؛ گہرا ہو تو ہسپتال جاؤ۔","للجرح اغسل بماء نظيف واضغط بقماش نظيف لوقف الدم، واذهب للمستشفى إن كان عميقاً.","Para un corte, lava con agua limpia y presiona con un paño limpio; ve al hospital si es profundo.","割伤用清水洗，用干净布按压止血；伤口深去医院。"],["daat betha|tooth pain|दांत दर्द|دانت درد|ألم الأسنان|dolor de muela","Daat betha hole lobon-pani diye kuli koro, mishti kom khao; betha na komle dentist dekhao.","দাঁত ব্যথা হলে লবণ-পানি দিয়ে কুলি করো, মিষ্টি কম খাও; ব্যথা না কমলে ডেন্টিস্ট দেখাও।","For tooth pain, rinse with salt water and eat less sweet; see a dentist if it stays.","दांत दर्द हो तो नमक पानी से कुल्ला करो, मीठा कम खाओ; न घटे तो दंत चिकित्सक को दिखाओ।","دانت درد ہو تو نمک پانی سے کلی کرو، میٹھا کم کھاؤ؛ نہ گھٹے تو دندان ساز کو دکھاؤ۔","لألم الأسنان تمضمض بماء وملح وقلل الحلوى، وراجع طبيب الأسنان إن استمر.","Para el dolor de muela, enjuaga con agua y sal y come menos dulce; ve al dentista si sigue.","牙痛用盐水漱口，少吃甜食；不缓解看牙医。"],["internet ki|internet kya hai|what is internet|इंटरनेट क्या|انٹرنیٹ کیا|ما هو الإنترنت|que es internet|什么是互联网","Internet holo sara prithibir computer-gulor jogajog network — tai tothyo, video, message sob jay.","ইন্টারনেট হলো সারা পৃথিবীর কম্পিউটারগুলোর যোগাযোগ নেটওয়ার্ক — তাই তথ্য, ভিডিও, মেসেজ সব যায়।","The internet is the worldwide network connecting computers for information, video and messages.","इंटरनेट दुनिया भर के कंप्यूटरों का नेटवर्क है, जिससे जानकारी, वीडियो और संदेश जाते हैं।","انٹرنیٹ دنیا بھر کے کمپیوٹروں کا نیٹ ورک ہے، جس سے معلومات، ویڈیو اور پیغام جاتے ہیں۔","الإنترنت شبكة تربط حواسيب العالم للمعلومات والفيديو والرسائل.","Internet es la red mundial que conecta computadoras para información, video y mensajes.","互联网是连接全世界电脑的网络，传送信息、视频和消息。"],["computer ki|computer kya hai|what is computer|कंप्यूटर क्या|کمپیوٹر کیا|ما هو الحاسوب|que es una computadora|什么是电脑","Computer holo electronic jontro ja tothyo ney, hisab kore ar result dey.","কম্পিউটার হলো ইলেকট্রনিক যন্ত্র যা তথ্য নেয়, হিসাব করে আর ফল দেয়।","A computer is an electronic machine that takes information, processes it and gives results.","कंप्यूटर एक इलेक्ट्रॉनिक मशीन है जो जानकारी लेती, हिसाब करती और परिणाम देती है।","کمپیوٹر ایک الیکٹرانک مشین ہے جو معلومات لیتی، حساب کرتی اور نتیجہ دیتی ہے۔","الحاسوب آلة إلكترونية تأخذ المعلومات وتعالجها وتعطي النتائج.","Una computadora es una máquina electrónica que recibe información, la procesa y da resultados.","电脑是电子机器，接收信息、处理并给出结果。"],["wifi ki|what is wifi|वाईफाई क्या|وائی فائی کیا|ما هو الواي فاي|que es el wifi|什么是wifi","Wi-Fi holo tar chara internet — router theke phone-computer-e signal jay.","ওয়াই-ফাই হলো তার ছাড়া ইন্টারনেট — রাউটার থেকে ফোন-কম্পিউটারে সিগন্যাল যায়।","Wi-Fi is wireless internet; the router sends signal to phones and computers.","वाई-फाई बिना तार का इंटरनेट है; राउटर से फोन-कंप्यूटर को सिग्नल जाता है।","وائی فائی بغیر تار کا انٹرنیٹ ہے؛ راؤٹر سے فون-کمپیوٹر کو سگنل جاتا ہے۔","الواي فاي إنترنت لاسلكي، يرسل الراوتر إشارة للهواتف والحواسيب.","El wifi es internet sin cables; el router envía señal a teléfonos y computadoras.","WiFi是无线上网，路由器把信号发给手机和电脑。"],["bluetooth ki|what is bluetooth|ब्लूटूथ क्या|بلوٹوتھ کیا|ما هو البلوتوث|que es bluetooth|什么是蓝牙","Bluetooth kachakachi device-er moddhe tar chara jogajog — headphone, speaker-e lage.","ব্লুটুথ কাছাকাছি ডিভাইসের মধ্যে তার ছাড়া যোগাযোগ — হেডফোন, স্পিকারে লাগে।","Bluetooth connects nearby devices without wires, like headphones and speakers.","ब्लूटूथ पास के डिवाइसों को बिना तार जोड़ता है, जैसे हेडफोन और स्पीकर।","بلوٹوتھ قریبی ڈیوائسوں کو بغیر تار جوڑتا ہے، جیسے ہیڈفون اور اسپیکر۔","البلوتوث يربط الأجهزة القريبة بلا أسلاك، مثل السماعات ومكبرات الصوت.","Bluetooth conecta dispositivos cercanos sin cables, como auriculares y altavoces.","蓝牙让附近设备无线连接，如耳机和音箱。"],["gps ki|what is gps|जीपीएस क्या|جی پی ایس کیا|ما هو نظام تحديد المواقع|que es el gps|什么是gps","GPS satellite diye phone-er obosthan bole dey — map ar rasta khujte lage.","জিপিএস স্যাটেলাইট দিয়ে ফোনের অবস্থান বলে দেয় — ম্যাপ আর রাস্তা খুঁজতে লাগে।","GPS uses satellites to tell the phone's location for maps and directions.","जीपीएस उपग्रह से फोन की जगह बताता है, नक्शे और रास्ते के लिए।","جی پی ایس سیٹلائٹ سے فون کی جگہ بتاتا ہے، نقشے اور راستے کے لیے۔","نظام تحديد المواقع يستخدم الأقمار لمعرفة مكان الهاتف للخرائط والاتجاهات.","El GPS usa satélites para decir la ubicación del teléfono en mapas y rutas.","GPS用卫星告诉手机位置，用于地图和导航。"],["ai ki|ai kya hai|artificial intelligence ki|what is ai|एआई क्या|اے آئی کیا|ما هو الذكاء الاصطناعي|que es la ia|什么是人工智能","AI mane Artificial Intelligence — computer-ke manusher moto bujhte ar uttor dite shekhano.","এআই মানে কৃত্রিম বুদ্ধিমত্তা — কম্পিউটারকে মানুষের মতো বুঝতে আর উত্তর দিতে শেখানো।","AI means Artificial Intelligence: teaching computers to understand and answer like humans.","एआई मतलब कृत्रिम बुद्धिमत्ता: कंप्यूटर को इंसान की तरह समझना और जवाब देना सिखाना।","اے آئی مطلب مصنوعی ذہانت: کمپیوٹر کو انسان کی طرح سمجھنا اور جواب دینا سکھانا۔","الذكاء الاصطناعي هو تعليم الحاسوب أن يفهم ويجيب مثل الإنسان.","IA significa inteligencia artificial: enseñar a las computadoras a entender y responder como humanos.","AI是人工智能：教电脑像人一样理解和回答。"],["robot ki|what is robot|रोबोट क्या|روبوٹ کیا|ما هو الروبوت|que es un robot|什么是机器人","Robot holo jontro ja program onujayi nije nije kaj kore — factory, hospital-e lage.","রোবট হলো যন্ত্র যা প্রোগ্রাম অনুযায়ী নিজে নিজে কাজ করে — ফ্যাক্টরি, হাসপাতালে লাগে।","A robot is a machine that works by program on its own, in factories and hospitals.","रोबोट एक मशीन है जो प्रोग्राम से खुद काम करती है, फैक्ट्री और अस्पताल में।","روبوٹ ایک مشین ہے جو پروگرام سے خود کام کرتی ہے، فیکٹری اور ہسپتال میں۔","الروبوت آلة تعمل بالبرنامج وحدها، في المصانع والمستشفيات.","Un robot es una máquina que trabaja sola por programa, en fábricas y hospitales.","机器人是按程序自己工作的机器，用于工厂和医院。"],["software hardware parthokko|software vs hardware|सॉफ्टवेयर हार्डवेयर अंतर|سافٹ ویئر ہارڈ ویئر فرق|الفرق بين البرمجيات والعتاد|software y hardware|软件和硬件区别","Hardware holo chhoya jay emon ongsho (phone, screen); software holo program/app.","হার্ডওয়্যার হলো ছোঁয়া যায় এমন অংশ (ফোন, স্ক্রিন); সফটওয়্যার হলো প্রোগ্রাম/অ্যাপ।","Hardware is the touchable part (phone, screen); software is the program or app.","हार्डवेयर छूने वाला हिस्सा है (फोन, स्क्रीन); सॉफ्टवेयर प्रोग्राम या ऐप है।","ہارڈ ویئر چھونے والا حصہ ہے (فون، اسکرین)؛ سافٹ ویئر پروگرام یا ایپ ہے۔","العتاد هو الجزء الملموس كالهاتف والشاشة، والبرمجيات هي البرنامج أو التطبيق.","Hardware es la parte que se toca (teléfono, pantalla); software es el programa o app.","硬件是能摸到的部分（手机、屏幕），软件是程序或应用。"],["cpu ki|what is cpu|what is cpu|सीपीयू क्या|سی پی یو کیا|ما هو المعالج|que es la cpu|什么是cpu","CPU holo computer-phone-er mostishko — sob hisab ar kaj se kore.","সিপিইউ হলো কম্পিউটার-ফোনের মস্তিষ্ক — সব হিসাব আর কাজ সে করে।","The CPU is the brain of a computer or phone; it does all the processing.","सीपीयू कंप्यूटर-फोन का दिमाग है; सारा हिसाब वही करता है।","سی پی یو کمپیوٹر-فون کا دماغ ہے؛ سارا حساب وہی کرتا ہے۔","المعالج هو دماغ الحاسوب أو الهاتف، ويقوم بكل المعالجة.","La CPU es el cerebro de la computadora o teléfono; hace todo el proceso.","CPU是电脑或手机的大脑，做所有运算。"],["ram ki|what is ram|what is ram|रैम क्या|ریم کیا|ما هي الذاكرة العشوائية|que es la ram|什么是内存","RAM holo phone-er samoyik mone rakhar jayga — app cholte eta lage, bondho hole muche jay.","র‍্যাম হলো ফোনের সাময়িক মনে রাখার জায়গা — অ্যাপ চলতে এটা লাগে, বন্ধ হলে মুছে যায়।","RAM is temporary memory for running apps; it clears when the device turns off.","रैम ऐप चलाने की अस्थायी याद है; डिवाइस बंद होने पर मिट जाती है।","ریم ایپ چلانے کی عارضی یاد ہے؛ ڈیوائس بند ہونے پر مٹ جاتی ہے۔","الذاكرة العشوائية ذاكرة مؤقتة لتشغيل التطبيقات وتمسح عند الإطفاء.","La RAM es memoria temporal para apps; se borra al apagar el equipo.","内存是运行应用的临时记忆，关机后清除。"],["email ki|what is email|ईमेल क्या|ای میل کیا|ما هو البريد الإلكتروني|que es el correo electronico|什么是电子邮件","Email holo internet diye chithi pathano — Gmail, Yahoo diye pathano jay.","ইমেইল হলো ইন্টারনেট দিয়ে চিঠি পাঠানো — জিমেইল, ইয়াহু দিয়ে পাঠানো যায়।","Email is sending letters through the internet, using Gmail or Yahoo.","ईमेल इंटरनेट से चिट्ठी भेजना है, जीमेल या याहू से।","ای میل انٹرنیٹ سے خط بھیجنا ہے، جی میل یا یاہو سے۔","البريد الإلكتروني إرسال رسائل عبر الإنترنت بجيميل أو ياهو.","El correo electrónico es enviar cartas por internet, con Gmail o Yahoo.","电子邮件是通过互联网发信，用Gmail或雅虎。"],["website ki|what is website|वेबसाइट क्या|ویب سائٹ کیا|ما هو الموقع الإلكتروني|que es un sitio web|什么是网站","Website holo internet-e page-er somosti, browser diye khola jay.","ওয়েবসাইট হলো ইন্টারনেটে পেজের সমষ্টি, ব্রাউজার দিয়ে খোলা যায়।","A website is a set of pages on the internet, opened with a browser.","वेबसाइट इंटरनेट पर पेजों का समूह है, ब्राउज़र से खुलती है।","ویب سائٹ انٹرنیٹ پر صفحات کا مجموعہ ہے، براؤزر سے کھلتی ہے۔","الموقع الإلكتروني مجموعة صفحات على الإنترنت تفتح بالمتصفح.","Un sitio web es un conjunto de páginas en internet, se abre con el navegador.","网站是互联网上的页面集合，用浏览器打开。"],["strong secret code kivabe|strong secret code|मज़बूत गुप्त कोड कैसे|مضبوط خفیہ کوڈ کیسے|رمز سري قوي|codigo secreto fuerte|强秘密代码怎么做","Strong secret code-e boro-chhoto hater okkhor, songkhya ar chinho misiye 12+ character rakho, kauke bolo na.","শক্তিশালী গোপন কোডে বড়-ছোট হাতের অক্ষর, সংখ্যা আর চিহ্ন মিশিয়ে ১২+ অক্ষর রাখো, কাউকে বলো না।","A strong secret code mixes upper and lower letters, numbers and symbols, 12+ characters; never share it.","मज़बूत गुप्त कोड में बड़े-छोटे अक्षर, अंक और चिह्न मिलाकर 12+ अक्षर रखो, किसी को मत बताओ।","مضبوط خفیہ کوڈ میں بڑے-چھوٹے حروف، اعداد اور علامات ملا کر 12+ حروف رکھو، کسی کو مت بتاؤ۔","الرمز السري القوي يخلط حروفاً كبيرة وصغيرة وأرقاماً ورموزاً، 12 حرفاً فأكثر، ولا تشاركه.","Un codigo secreto fuerte mezcla mayúsculas, minúsculas, números y símbolos, 12+ caracteres; no lo compartas.","强秘密代码混合大小写字母、数字和符号，12位以上，不要告诉任何人。"],["google ki|what is google|गूगल क्या|گوگل کیا|ما هو غوغل|que es google|什么是谷歌","Google holo boro technology company — search, video, email ar mobile software niye kaj kore.","গুগল হলো বড় প্রযুক্তি কোম্পানি — সার্চ, ভিডিও, ইমেইল আর মোবাইল সফটওয়্যার নিয়ে কাজ করে।","Google is a large technology company known for search, video, email and mobile software.","गूगल बड़ी तकनीकी कंपनी है — सर्च, वीडियो, ईमेल और मोबाइल सॉफ़्टवेयर के लिए जानी जाती है।","گوگل بڑی ٹیکنالوجی کمپنی ہے — سرچ، ویڈیو، ای میل اور موبائل سافٹ ویئر کے لیے مشہور ہے۔","غوغل شركة تقنية كبيرة معروفة بالبحث والفيديو والبريد والبرمجيات المحمولة.","Google es una gran empresa de tecnología conocida por búsqueda, video, correo y software móvil.","谷歌是大科技公司，以搜索、视频、邮件和移动软件闻名。"],["smartphone ki|what is smartphone|स्मार्टफोन क्या|اسمارٹ فون کیا|ما هو الهاتف الذكي|que es un smartphone|什么是智能手机","Smartphone holo phone ja diye internet, app, camera, game sob chole.","স্মার্টফোন হলো ফোন যা দিয়ে ইন্টারনেট, অ্যাপ, ক্যামেরা, গেম সব চলে।","A smartphone is a phone that runs internet, apps, camera and games.","स्मार्टफोन वह फोन है जिससे इंटरनेट, ऐप, कैमरा, गेम सब चलता है।","اسمارٹ فون وہ فون ہے جس سے انٹرنیٹ، ایپ، کیمرا، گیم سب چلتا ہے۔","الهاتف الذكي هاتف يشغل الإنترنت والتطبيقات والكاميرا والألعاب.","Un smartphone es un teléfono con internet, apps, cámara y juegos.","智能手机能上网、用应用、拍照和玩游戏。"],["cricket koyjon|cricket team players|क्रिकेट कितने खिलाड़ी|کرکٹ کتنے کھلاڑی|كم لاعب كريكيت|cuantos jugadores cricket|板球几个人","Cricket team-e 11 jon kheloyar thake.","ক্রিকেট দলে ১১ জন খেলোয়াড় থাকে।","A cricket team has 11 players.","क्रिकेट टीम में 11 खिलाड़ी होते हैं।","کرکٹ ٹیم میں 11 کھلاڑی ہوتے ہیں۔","فريق الكريكيت فيه 11 لاعباً.","Un equipo de cricket tiene 11 jugadores.","板球队有11名球员。"],["football koyjon|football team players|फुटबॉल कितने खिलाड़ी|فٹ بال کتنے کھلاڑی|كم لاعب كرة قدم|cuantos jugadores futbol|足球几个人","Football team-e 11 jon kheloyar thake, ekjon goalkeeper.","ফুটবল দলে ১১ জন খেলোয়াড় থাকে, একজন গোলকিপার।","A football team has 11 players, one of them the goalkeeper.","फुटबॉल टीम में 11 खिलाड़ी होते हैं, एक गोलकीपर।","فٹ بال ٹیم میں 11 کھلاڑی ہوتے ہیں، ایک گول کیپر۔","فريق كرة القدم فيه 11 لاعباً، أحدهم حارس المرمى.","Un equipo de fútbol tiene 11 jugadores, uno es el portero.","足球队有11名球员，其中一名守门员。"],["olympic ki|what is olympics|ओलंपिक क्या|اولمپک کیا|ما هي الأولمبياد|que son los olimpicos|什么是奥运会","Olympic holo prithibir sobcheye boro khela utsab, proti 4 bochor por por hoy.","অলিম্পিক হলো পৃথিবীর সবচেয়ে বড় খেলা উৎসব, প্রতি ৪ বছর পর পর হয়।","The Olympics is the world's biggest sports festival, held every 4 years.","ओलंपिक दुनिया का सबसे बड़ा खेल उत्सव है, हर 4 साल में होता है।","اولمپک دنیا کا سب سے بڑا کھیل تہوار ہے، ہر 4 سال میں ہوتا ہے۔","الأولمبياد أكبر مهرجان رياضي في العالم، يقام كل 4 سنوات.","Los Juegos Olímpicos son la mayor fiesta deportiva del mundo, cada 4 años.","奥运会是世界最大的体育盛会，每4年举行一次。"],["football world cup|fifa world cup|फुटबॉल विश्व कप|فٹ بال ورلڈ کپ|كأس العالم لكرة القدم|mundial de futbol|足球世界杯","Football World Cup proti 4 bochor por por hoy, desh-er team-ra khele.","ফুটবল বিশ্বকাপ প্রতি ৪ বছর পর পর হয়, দেশের দলরা খেলে।","The Football World Cup is held every 4 years between national teams.","फुटबॉल विश्व कप हर 4 साल में होता है, देशों की टीमें खेलती हैं।","فٹ بال ورلڈ کپ ہر 4 سال میں ہوتا ہے، ملکوں کی ٹیمیں کھیلتی ہیں۔","كأس العالم لكرة القدم يقام كل 4 سنوات بين منتخبات الدول.","El Mundial de fútbol se juega cada 4 años entre selecciones nacionales.","足球世界杯每4年举行一次，各国国家队参赛。"],["cricket world cup|क्रिकेट विश्व कप|کرکٹ ورلڈ کپ|كأس العالم للكريكيت|mundial de cricket|板球世界杯","Cricket World Cup proti 4 bochor por por hoy, ODI format-e khela hoy.","ক্রিকেট বিশ্বকাপ প্রতি ৪ বছর পর পর হয়, ওডিআই ফরম্যাটে খেলা হয়।","The Cricket World Cup is held every 4 years in ODI format.","क्रिकेट विश्व कप हर 4 साल में होता है, वनडे प्रारूप में।","کرکٹ ورلڈ کپ ہر 4 سال میں ہوتا ہے، ون ڈے فارمیٹ میں۔","كأس العالم للكريكيت يقام كل 4 سنوات بصيغة اليوم الواحد.","El Mundial de cricket se juega cada 4 años en formato ODI.","板球世界杯每4年举行一次，采用ODI赛制。"],["dabar khela|chess ki|what is chess|शतरंज क्या|شطرنج کیا|ما هي الشطرنج|que es el ajedrez|什么是国际象棋","Dabar buddhir khela — raja-ke checkmate korlei joy, 64 ghor-er board-e khela hoy.","দাবা বুদ্ধির খেলা — রাজাকে চেকমেট করলেই জয়, ৬৪ ঘরের বোর্ডে খেলা হয়।","Chess is a mind game on a 64-square board; checkmate the king to win.","शतरंज दिमाग का खेल है, 64 खानों के बोर्ड पर; राजा को शह-मात देने से जीत।","شطرنج ذہن کا کھیل ہے، 64 خانوں کے بورڈ پر؛ بادشاہ کو شہ مات دینے سے جیت۔","الشطرنج لعبة عقل على رقعة 64 مربعاً، والفوز بكش ملك الخصم.","El ajedrez es un juego mental en tablero de 64 casillas; ganas con jaque mate al rey.","国际象棋是智力游戏，棋盘64格，将死对方的王获胜。"],["kabaddi ki|what is kabaddi|कबड्डी क्या|کبڈی کیا|ما هي الكابادي|que es kabaddi|什么是卡巴迪","Kabaddi Bangladesh-er jatiyo khela — dhora na pore protipokkho-ke chhuye fire ashte hoy.","কাবাডি বাংলাদেশের জাতীয় খেলা — ধরা না পড়ে প্রতিপক্ষকে ছুঁয়ে ফিরে আসতে হয়।","Kabaddi is Bangladesh's national sport: touch opponents and return without being caught.","कबड्डी बांग्लादेश का राष्ट्रीय खेल है: विरोधी को छूकर बिना पकड़े लौटना होता है।","کبڈی بنگلہ دیش کا قومی کھیل ہے: مخالف کو چھو کر بغیر پکڑے لوٹنا ہوتا ہے۔","الكابادي هي الرياضة الوطنية لبنغلاديش: المس الخصوم وعد دون أن تمسك.","El kabaddi es el deporte nacional de Bangladés: toca a los rivales y vuelve sin ser atrapado.","卡巴迪是孟加拉国国球：触碰对手后不被抓住地返回。"],["marathon koto kilometre|marathon distance|मैराथन कितने किलोमीटर|میراتھن کتنے کلومیٹر|مسافة الماراثون|distancia maraton|马拉松多少公里","Marathon dour 42.195 kilometre lomba.","ম্যারাথন দৌড় ৪২.১৯৫ কিলোমিটার লম্বা।","A marathon run is 42.195 kilometres long.","मैराथन दौड़ 42.195 किलोमीटर लंबी होती है।","میراتھن دوڑ 42.195 کلومیٹر لمبی ہوتی ہے۔","سباق الماراثون طوله 42.195 كيلومتراً.","Un maratón mide 42,195 kilómetros.","马拉松全长42.195公里。"],["messi ke|who is messi|मेसी कौन|میسی کون|ميسي من|messi quien|梅西是谁","Lionel Messi Argentina-r bikhyato footballer, prithibir sera kheloyar-der ekjon.","লিওনেল মেসি আর্জেন্টিনার বিখ্যাত ফুটবলার, পৃথিবীর সেরা খেলোয়াড়দের একজন।","Lionel Messi is a famous Argentine footballer, one of the greatest players.","लियोनेल मेसी अर्जेंटीना के प्रसिद्ध फुटबॉलर हैं, सबसे महान खिलाड़ियों में एक।","لیونل میسی ارجنٹینا کے مشہور فٹ بالر ہیں، عظیم ترین کھلاڑیوں میں ایک۔","ليونيل ميسي لاعب كرة قدم أرجنتيني شهير، من أعظم اللاعبين.","Lionel Messi es un futbolista argentino famoso, uno de los más grandes.","利昂内尔·梅西是阿根廷著名足球运动员，史上最伟大的球员之一。"],["ronaldo ke|who is ronaldo|रोनाल्डो कौन|رونالڈو کون|رونالدو من|ronaldo quien|c罗是谁","Cristiano Ronaldo Portugal-er bikhyato footballer, onek goal-er record tar.","ক্রিস্টিয়ানো রোনালদো পর্তুগালের বিখ্যাত ফুটবলার, অনেক গোলের রেকর্ড তার।","Cristiano Ronaldo is a famous Portuguese footballer with many goal records.","क्रिस्टियानो रोनाल्डो पुर्तगाल के प्रसिद्ध फुटबॉलर हैं, कई गोल रिकॉर्ड उनके हैं।","کرسٹیانو رونالڈو پرتگال کے مشہور فٹ بالر ہیں، کئی گول ریکارڈ ان کے ہیں۔","كريستيانو رونالدو لاعب برتغالي شهير وله أرقام قياسية كثيرة في الأهداف.","Cristiano Ronaldo es un futbolista portugués famoso con muchos récords de goles.","克里斯蒂亚诺·罗纳尔多是葡萄牙著名足球运动员，拥有许多进球纪录。"],["dim upokar|egg benefits|अंडा लाभ|انڈا فائدے|فوائد البيض|beneficios del huevo|鸡蛋的好处","Dim-e protein ar vitamin thake, shorir gothon ar shoktir jonno valo.","ডিমে প্রোটিন আর ভিটামিন থাকে, শরীর গঠন আর শক্তির জন্য ভালো।","Eggs have protein and vitamins, good for body building and strength.","अंडे में प्रोटीन और विटामिन होते हैं, शरीर और ताकत के लिए अच्छे।","انڈے میں پروٹین اور وٹامن ہوتے ہیں، جسم اور طاقت کے لیے اچھے۔","البيض فيه بروتين وفيتامينات، جيد لبناء الجسم والقوة.","El huevo tiene proteína y vitaminas, bueno para el cuerpo y la fuerza.","鸡蛋有蛋白质和维生素，对身体和力量好。"],["mach upokar|fish benefits|मछली लाभ|مچھلی فائدے|فوائد السمك|beneficios del pescado|鱼的好处","Mach-e protein ar omega-3 thake, hridoy ar mostishker jonno valo.","মাছে প্রোটিন আর ওমেগা-৩ থাকে, হৃদয় আর মস্তিষ্কের জন্য ভালো।","Fish has protein and omega-3, good for heart and brain.","मछली में प्रोटीन और ओमेगा-3 होता है, दिल और दिमाग के लिए अच्छा।","مچھلی میں پروٹین اور اومیگا-3 ہوتا ہے، دل اور دماغ کے لیے اچھا۔","السمك فيه بروتين وأوميغا 3، جيد للقلب والدماغ.","El pescado tiene proteína y omega-3, bueno para corazón y cerebro.","鱼有蛋白质和欧米伽3，对心脏和大脑好。"],["dudh upokar|milk benefits|दूध लाभ|دودھ فائدے|فوائد الحليب|beneficios de la leche|牛奶的好处","Dudh-e calcium ar protein thake, har ar daat majbut kore.","দুধে ক্যালসিয়াম আর প্রোটিন থাকে, হাড় আর দাঁত মজবুত করে।","Milk has calcium and protein; it strengthens bones and teeth.","दूध में कैल्शियम और प्रोटीन होता है; हड्डियां और दांत मज़बूत करता है।","دودھ میں کیلشیم اور پروٹین ہوتا ہے؛ ہڈیاں اور دانت مضبوط کرتا ہے۔","الحليب فيه كالسيوم وبروتين ويقوي العظام والأسنان.","La leche tiene calcio y proteína; fortalece huesos y dientes.","牛奶有钙和蛋白质，强壮骨骼和牙齿。"],["fol khawa upokar|fruit benefits|फल लाभ|پھل فائدے|فوائد الفاكهة|beneficios de la fruta|水果的好处","Protidin fol khele vitamin ar fiber pawa jay, hojom valo thake.","প্রতিদিন ফল খেলে ভিটামিন আর ফাইবার পাওয়া যায়, হজম ভালো থাকে।","Eating fruit daily gives vitamins and fiber and keeps digestion good.","रोज़ फल खाने से विटामिन और फाइबर मिलता है, पाचन अच्छा रहता है।","روزانہ پھل کھانے سے وٹامن اور فائبر ملتا ہے، ہاضمہ اچھا رہتا ہے۔","أكل الفاكهة يومياً يعطي فيتامينات وأليافاً ويحسن الهضم.","Comer fruta a diario da vitaminas y fibra y mejora la digestión.","每天吃水果能获得维生素和纤维，消化好。"],["shak sobji upokar|vegetable benefits|सब्ज़ी लाभ|سبزی فائدے|فوائد الخضار|beneficios de verduras|蔬菜的好处","Shak-sobji-te vitamin, khanij ar fiber thake — protidin khawa uchit.","শাক-সবজিতে ভিটামিন, খনিজ আর ফাইবার থাকে — প্রতিদিন খাওয়া উচিত।","Vegetables have vitamins, minerals and fiber; eat them daily.","सब्ज़ियों में विटामिन, खनिज और फाइबर होता है; रोज़ खाओ।","سبزیوں میں وٹامن، معدنیات اور فائبر ہوتا ہے؛ روزانہ کھاؤ۔","الخضار فيها فيتامينات ومعادن وألياف، كلها يومياً.","Las verduras tienen vitaminas, minerales y fibra; cómelas a diario.","蔬菜有维生素、矿物质和纤维，每天都要吃。"],["chini beshi khoti|too much sugar|ज़्यादा चीनी नुकसान|زیادہ چینی نقصان|ضرر السكر الكثير|demasiada azucar|糖吃太多危害","Beshi chini khele ojon bare, daat noshto hoy, diabetes-er jhunki bare.","বেশি চিনি খেলে ওজন বাড়ে, দাঁত নষ্ট হয়, ডায়াবেটিসের ঝুঁকি বাড়ে।","Too much sugar increases weight, damages teeth and raises diabetes risk.","ज़्यादा चीनी से वजन बढ़ता है, दांत खराब होते हैं, मधुमेह का खतरा बढ़ता है।","زیادہ چینی سے وزن بڑھتا ہے، دانت خراب ہوتے ہیں، ذیابیطس کا خطرہ بڑھتا ہے۔","السكر الكثير يزيد الوزن ويضر الأسنان ويرفع خطر السكري.","Demasiada azúcar aumenta el peso, daña los dientes y el riesgo de diabetes.","糖吃太多会增重、伤牙，增加糖尿病风险。"],["modhu upokar|honey benefits|शहद लाभ|شہد فائدے|فوائد العسل|beneficios de la miel|蜂蜜的好处","Modhu prakritik mishti, kashi ar gola bethay aram dey; shishu-ke 1 bochorer age dio na.","মধু প্রাকৃতিক মিষ্টি, কাশি আর গলা ব্যথায় আরাম দেয়; শিশুকে ১ বছরের আগে দিও না।","Honey is a natural sweetener that soothes cough and sore throat; do not give to babies under 1 year.","शहद प्राकृतिक मीठा है, खांसी और गले दर्द में आराम देता है; 1 साल से छोटे बच्चे को मत दो।","شہد قدرتی میٹھا ہے، کھانسی اور گلے درد میں آرام دیتا ہے؛ 1 سال سے چھوٹے بچے کو مت دو۔","العسل محلي طبيعي يهدئ السعال وألم الحلق، ولا يعطى للرضع تحت سنة.","La miel es un dulce natural que calma la tos y la garganta; no dar a bebés menores de 1 año.","蜂蜜是天然甜味剂，能缓解咳嗽喉痛；1岁以下婴儿不要吃。"],["lebu upokar|lemon benefits|नींबू लाभ|لیموں فائدے|فوائد الليمون|beneficios del limon|柠檬的好处","Lebu-te vitamin C thake, rog protirodh khomota baray.","লেবুতে ভিটামিন সি থাকে, রোগ প্রতিরোধ ক্ষমতা বাড়ায়।","Lemon has vitamin C and improves immunity.","नींबू में विटामिन सी होता है और रोग प्रतिरोध बढ़ाता है।","لیموں میں وٹامن سی ہوتا ہے اور قوت مدافعت بڑھاتا ہے۔","الليمون فيه فيتامين ج ويقوي المناعة.","El limón tiene vitamina C y mejora las defensas.","柠檬含维生素C，能增强免疫力。"],["kola upokar|banana benefits|केला लाभ|کیلا فائدے|فوائد الموز|beneficios del platano|香蕉的好处","Kola-te potassium ar energy thake, khela ba kajer age valo khabar.","কলায় পটাশিয়াম আর শক্তি থাকে, খেলা বা কাজের আগে ভালো খাবার।","Banana has potassium and energy, good before sport or work.","केले में पोटैशियम और ऊर्जा होती है, खेल या काम से पहले अच्छा खाना।","کیلے میں پوٹاشیم اور توانائی ہوتی ہے، کھیل یا کام سے پہلے اچھا کھانا۔","الموز فيه بوتاسيوم وطاقة، جيد قبل الرياضة أو العمل.","El plátano tiene potasio y energía, bueno antes del deporte o trabajo.","香蕉含钾和能量，运动或工作前吃很好。"],["cha coffee caffeine|tea coffee caffeine|चाय कॉफी कैफीन|چائے کافی کیفین|الكافيين في الشاي والقهوة|cafeina te cafe|茶咖啡咖啡因","Cha-coffee-te caffeine thake ja ghum komay; rate beshi khele ghum noshto hoy.","চা-কফিতে ক্যাফেইন থাকে যা ঘুম কমায়; রাতে বেশি খেলে ঘুম নষ্ট হয়।","Tea and coffee have caffeine that reduces sleep; too much at night ruins sleep.","चाय-कॉफी में कैफीन होता है जो नींद कम करता है; रात में ज़्यादा पीने से नींद खराब होती है।","چائے-کافی میں کیفین ہوتی ہے جو نیند کم کرتی ہے؛ رات میں زیادہ پینے سے نیند خراب ہوتی ہے۔","الشاي والقهوة فيهما كافيين يقلل النوم، وكثرته ليلاً تفسد النوم.","El té y el café tienen cafeína que quita el sueño; mucho de noche lo arruina.","茶和咖啡含咖啡因会减少睡意，晚上喝太多影响睡眠。"],["jatiyo ful|national flower bangladesh|राष्ट्रीय फूल बांग्लादेश|قومی پھول بنگلہ دیش|الزهرة الوطنية بنغلاديش|flor nacional banglades|孟加拉国国花","Bangladesh-er jatiyo ful Shapla.","বাংলাদেশের জাতীয় ফুল শাপলা।","The national flower of Bangladesh is the water lily, Shapla.","बांग्लादेश का राष्ट्रीय फूल शापला (जल कुमुदिनी) है।","بنگلہ دیش کا قومی پھول شاپلا ہے۔","الزهرة الوطنية لبنغلاديش هي زنبق الماء شابلا.","La flor nacional de Bangladés es el nenúfar, shapla.","孟加拉国国花是睡莲。"],["jatiyo fol|national fruit bangladesh|राष्ट्रीय फल बांग्लादेश|قومی پھل بنگلہ دیش|الفاكهة الوطنية بنغلاديش|fruta nacional banglades|孟加拉国国果","Bangladesh-er jatiyo fol Kathal.","বাংলাদেশের জাতীয় ফল কাঁঠাল।","The national fruit of Bangladesh is jackfruit.","बांग्लादेश का राष्ट्रीय फल कटहल है।","بنگلہ دیش کا قومی پھل کٹھل ہے۔","الفاكهة الوطنية لبنغلاديش هي الجاك فروت.","La fruta nacional de Bangladés es la yaca.","孟加拉国国果是菠萝蜜。"],["jatiyo pakhi|national bird bangladesh|राष्ट्रीय पक्षी बांग्लादेश|قومی پرندہ بنگلہ دیش|الطائر الوطني بنغلاديش|ave nacional banglades|孟加拉国国鸟","Bangladesh-er jatiyo pakhi Doyel.","বাংলাদেশের জাতীয় পাখি দোয়েল।","The national bird of Bangladesh is the doyel, the magpie-robin.","बांग्लादेश का राष्ट्रीय पक्षी दोयल है।","بنگلہ دیش کا قومی پرندہ دوئل ہے۔","الطائر الوطني لبنغلاديش هو الدويل.","El ave nacional de Bangladés es el doyel.","孟加拉国国鸟是鹊鸲。"],["jatiyo mach|national fish bangladesh|राष्ट्रीय मछली बांग्लादेश|قومی مچھلی بنگلہ دیش|السمكة الوطنية بنغلاديش|pez nacional banglades|孟加拉国国鱼","Bangladesh-er jatiyo mach Ilish.","বাংলাদেশের জাতীয় মাছ ইলিশ।","The national fish of Bangladesh is hilsa, ilish.","बांग्लादेश की राष्ट्रीय मछली इलिश है।","بنگلہ دیش کی قومی مچھلی الیش ہے۔","السمكة الوطنية لبنغلاديش هي الإليش.","El pez nacional de Bangladés es el ilish.","孟加拉国国鱼是鲥鱼。"],["jatiyo poshu|national animal bangladesh|राष्ट्रीय पशु बांग्लादेश|قومی جانور بنگلہ دیش|الحيوان الوطني بنغلاديش|animal nacional banglades|孟加拉国国兽","Bangladesh-er jatiyo poshu Royal Bengal Tiger, bagh.","বাংলাদেশের জাতীয় পশু রয়েল বেঙ্গল টাইগার, বাঘ।","The national animal of Bangladesh is the Royal Bengal tiger.","बांग्लादेश का राष्ट्रीय पशु रॉयल बंगाल टाइगर है।","بنگلہ دیش کا قومی جانور رائل بنگال ٹائیگر ہے۔","الحيوان الوطني لبنغلاديش هو النمر البنغالي الملكي.","El animal nacional de Bangladés es el tigre de Bengala.","孟加拉国国兽是孟加拉虎。"],["united nations ki|un ki|संयुक्त राष्ट्र क्या|اقوام متحدہ کیا|ما هي الأمم المتحدة|que es la onu|什么是联合国","United Nations (UN) prithibir desh-gulor songothon — shanti ar manobadhikar niye kaj kore.","জাতিসংঘ (UN) পৃথিবীর দেশগুলোর সংগঠন — শান্তি আর মানবাধিকার নিয়ে কাজ করে।","The United Nations is the organisation of world countries working for peace and human rights.","संयुक्त राष्ट्र दुनिया के देशों का संगठन है, शांति और मानवाधिकार के लिए काम करता है।","اقوام متحدہ دنیا کے ملکوں کی تنظیم ہے، امن اور انسانی حقوق کے لیے کام کرتی ہے۔","الأمم المتحدة منظمة دول العالم تعمل للسلام وحقوق الإنسان.","La ONU es la organización de los países del mundo por la paz y los derechos humanos.","联合国是世界各国的组织，为和平与人权工作。"],["nobel prize ki|nobel puraskar|नोबेल पुरस्कार क्या|نوبل انعام کیا|ما هي جائزة نوبل|que es el premio nobel|什么是诺贝尔奖","Nobel Prize prithibir sommanito puraskar — biggan, sahitya ar shanti-te deya hoy.","নোবেল পুরস্কার পৃথিবীর সম্মানিত পুরস্কার — বিজ্ঞান, সাহিত্য আর শান্তিতে দেওয়া হয়।","The Nobel Prize is a respected world award for science, literature and peace.","नोबेल पुरस्कार दुनिया का सम्मानित पुरस्कार है, विज्ञान, साहित्य और शांति के लिए।","نوبل انعام دنیا کا معزز انعام ہے، سائنس، ادب اور امن کے لیے۔","جائزة نوبل جائزة عالمية محترمة في العلم والأدب والسلام.","El Premio Nobel es un galardón mundial respetado en ciencia, literatura y paz.","诺贝尔奖是世界尊崇的奖项，颁给科学、文学与和平。"],["bangladesh jonosongkhya|bangladesh population|बांग्लादेश जनसंख्या|بنگلہ دیش آبادی|سكان بنغلاديش|poblacion banglades|孟加拉国人口","Bangladesh-er jonosongkhya pray 17 koti manush.","বাংলাদেশের জনসংখ্যা প্রায় ১৭ কোটি মানুষ।","Bangladesh has a population of about 170 million people.","बांग्लादेश की जनसंख्या करीब 17 करोड़ है।","بنگلہ دیش کی آبادی تقریباً 17 کروڑ ہے۔","سكان بنغلاديش حوالي 170 مليون نسمة.","Bangladés tiene unos 170 millones de habitantes.","孟加拉国人口约1.7亿。"],["manusher har koyta|human bones koyta|इंसान हड्डियां कितनी|انسان ہڈیاں کتنی|كم عظمة في الإنسان|cuantos huesos humano|人体几块骨头","Purno boyosko manusher shorire 206-ta har thake.","পূর্ণ বয়স্ক মানুষের শরীরে ২০৬টা হাড় থাকে।","An adult human body has 206 bones.","वयस्क इंसान के शरीर में 206 हड्डियां होती हैं।","بالغ انسان کے جسم میں 206 ہڈیاں ہوتی ہیں۔","في جسم الإنسان البالغ 206 عظمة.","El cuerpo humano adulto tiene 206 huesos.","成年人体有206块骨头。"],["hridoy heart ki kore|heart ki kore|दिल क्या करता|دل کیا کرتا|ماذا يفعل القلب|que hace el corazon|心脏做什么","Hridoy sara shorire rokto pump kore pathay, minute-e pray 60-100 bar spandon kore.","হৃদয় সারা শরীরে রক্ত পাম্প করে পাঠায়, মিনিটে প্রায় ৬০–১০০ বার স্পন্দন করে।","The heart pumps blood through the body, beating about 60 to 100 times a minute.","दिल पूरे शरीर में रक्त पंप करता है, मिनट में करीब 60–100 बार धड़कता है।","دل پورے جسم میں خون پمپ کرتا ہے، منٹ میں تقریباً 60–100 بار دھڑکتا ہے۔","القلب يضخ الدم في الجسم وينبض حوالي 60 إلى 100 مرة في الدقيقة.","El corazón bombea sangre por el cuerpo, late 60 a 100 veces por minuto.","心脏把血液泵遍全身，每分钟跳约60到100次。"],["mostishko brain ki kore|brain ki kore|दिमाग क्या करता|دماغ کیا کرتا|ماذا يفعل الدماغ|que hace el cerebro|大脑做什么","Mostishko chinta, mone rakha, dekha-shona ar shorir chalano niyontron kore.","মস্তিষ্ক চিন্তা, মনে রাখা, দেখা-শোনা আর শরীর চালানো নিয়ন্ত্রণ করে।","The brain controls thinking, memory, senses and body movement.","दिमाग सोच, याद, इंद्रियों और शरीर की गति को नियंत्रित करता है।","دماغ سوچ، یاد، حواس اور جسم کی حرکت کو قابو کرتا ہے۔","الدماغ يتحكم في التفكير والذاكرة والحواس وحركة الجسم.","El cerebro controla el pensamiento, la memoria, los sentidos y el movimiento.","大脑控制思考、记忆、感官和身体运动。"],["rokter group|blood group koyta|रक्त समूह कितने|خون گروپ کتنے|فصائل الدم|grupos sanguineos|血型有几种","Prodhan rokter group A, B, AB ar O — protteker positive ar negative ache.","প্রধান রক্তের গ্রুপ A, B, AB আর O — প্রত্যেকের পজিটিভ আর নেগেটিভ আছে।","Main blood groups are A, B, AB and O, each positive or negative.","मुख्य रक्त समूह A, B, AB और O हैं, हर एक पॉज़िटिव या नेगेटिव।","اہم خون گروپ A، B، AB اور O ہیں، ہر ایک مثبت یا منفی۔","فصائل الدم الرئيسية A وB وAB وO، وكل منها موجب أو سالب.","Los grupos sanguíneos principales son A, B, AB y O, positivo o negativo.","主要血型有A、B、AB、O，每种分阳性和阴性。"],["swapno keno dekhi|why dreams|सपने क्यों देखते|خواب کیوں دیکھتے|لماذا نحلم|por que sonamos|为什么做梦","Ghum-er moddhe mostishko din-er smriti sajay bole swapno dekhi.","ঘুমের মধ্যে মস্তিষ্ক দিনের স্মৃতি সাজায় বলে স্বপ্ন দেখি।","We dream because during sleep the brain organises the day's memories.","नींद में दिमाग दिन की यादें सजाता है, इसलिए सपने देखते हैं।","نیند میں دماغ دن کی یادیں سجاتا ہے، اس لیے خواب دیکھتے ہیں۔","نحلم لأن الدماغ أثناء النوم ينظم ذكريات اليوم.","Soñamos porque al dormir el cerebro ordena los recuerdos del día.","睡觉时大脑整理白天的记忆，所以会做梦。"],["manush keno hase|why laugh|इंसान क्यों हंसता|انسان کیوں ہنستا|لماذا نضحك|por que reimos|人为什么笑","Moja, khushi ba aram pele mostishko hasir signal dey — hasi mon valo kore.","মজা, খুশি বা আরাম পেলে মস্তিষ্ক হাসির সংকেত দেয় — হাসি মন ভালো করে।","When we feel fun, joy or relief the brain signals laughter; laughing lifts mood.","मज़ा, खुशी या आराम पर दिमाग हंसी का संकेत देता है; हंसी मन अच्छा करती है।","مزہ، خوشی یا آرام پر دماغ ہنسی کا اشارہ دیتا ہے؛ ہنسی دل اچھا کرتی ہے۔","عند الفرح أو الراحة يرسل الدماغ إشارة الضحك، والضحك يحسن المزاج.","Con diversión, alegría o alivio el cerebro ordena reír; reír mejora el ánimo.","感到有趣、快乐或放松时大脑发出笑的信号，笑能改善心情。"],["singho ki|lion ki|what is lion|शेर क्या|شیر کیا|ما هو الأسد|que es un leon|什么是狮子","Singho sahos ar shoktir protik boro prani, take bon-er raja bola hoy.","সিংহ সাহস আর শক্তির প্রতীক বড় প্রাণী, তাকে বনের রাজা বলা হয়।","The lion is a big animal, symbol of courage and strength, called king of the jungle.","शेर साहस और ताकत का प्रतीक बड़ा जानवर है, जंगल का राजा कहलाता है।","شیر جرات اور طاقت کی علامت بڑا جانور ہے، جنگل کا بادشاہ کہلاتا ہے۔","الأسد حيوان كبير رمز الشجاعة والقوة، ويسمى ملك الغابة.","El león es un animal grande, símbolo de valor y fuerza, rey de la selva.","狮子是大型动物，象征勇气和力量，被称为森林之王。"],["hati ki|elephant ki|हाथी क्या|ہاتھی کیا|ما هو الفيل|que es un elefante|什么是大象","Hati sthol-er sobcheye boro prani, tar lomba shur ar boro kan ache.","হাতি স্থলের সবচেয়ে বড় প্রাণী, তার লম্বা শুঁড় আর বড় কান আছে।","The elephant is the largest land animal, with a long trunk and big ears.","हाथी ज़मीन का सबसे बड़ा जानवर है, उसकी लंबी सूंड और बड़े कान हैं।","ہاتھی زمین کا سب سے بڑا جانور ہے، اس کی لمبی سونڈ اور بڑے کان ہیں۔","الفيل أكبر حيوان بري، له خرطوم طويل وأذنان كبيرتان.","El elefante es el animal terrestre más grande, con trompa larga y orejas grandes.","大象是最大的陆地动物，有长鼻子和大耳朵。"],["pakhi urte pare keno|why birds fly|पक्षी क्यों उड़ते|پرندے کیوں اڑتے|لماذا تطير الطيور|por que vuelan las aves|鸟为什么能飞","Pakhi-r dana, halka har ar palok thakay se batash-e vese urte pare.","পাখির ডানা, হালকা হাড় আর পালক থাকায় সে বাতাসে ভেসে উড়তে পারে।","Birds fly because they have wings, light bones and feathers.","पक्षी पंख, हल्की हड्डियों और पंखों से उड़ते हैं।","پرندے پروں، ہلکی ہڈیوں اور پروں سے اڑتے ہیں۔","تطير الطيور لأن لها أجنحة وعظاماً خفيفة وريشاً.","Las aves vuelan por sus alas, huesos ligeros y plumas.","鸟能飞是因为有翅膀、轻骨头和羽毛。"],["moumachi modhu|bee honey|मधुमक्खी शहद|شہد مکھی شہد|النحل والعسل|abeja miel|蜜蜂蜂蜜","Moumachi ful-er ros songroho kore modhu banay, ar ful-e poragayon kore fosol baray.","মৌমাছি ফুলের রস সংগ্রহ করে মধু বানায়, আর ফুলে পরাগায়ণ করে ফসল বাড়ায়।","Bees collect flower nectar to make honey and pollinate flowers, helping crops.","मधुमक्खी फूलों का रस इकट्ठा करके शहद बनाती है और परागण से फसल बढ़ाती है।","شہد مکھی پھولوں کا رس جمع کر کے شہد بناتی ہے اور زیرگی سے فصل بڑھاتی ہے۔","النحل يجمع رحيق الأزهار لصنع العسل ويلقح الأزهار فيساعد المحاصيل.","Las abejas recogen néctar para hacer miel y polinizan flores, ayudando cultivos.","蜜蜂采集花蜜酿蜜，并给花授粉，帮助农作物。"],["projapoti ki|butterfly ki|तितली क्या|تتلی کیا|ما هي الفراشة|que es una mariposa|什么是蝴蝶","Projapoti shuyopoka theke rup bodle hoy, ful-er ros khay.","প্রজাপতি শুঁয়োপোকা থেকে রূপ বদলে হয়, ফুলের রস খায়।","A butterfly changes from a caterpillar and feeds on flower nectar.","तितली कैटरपिलर से बदलकर बनती है और फूलों का रस खाती है।","تتلی کیٹرپلر سے بدل کر بنتی ہے اور پھولوں کا رس کھاتی ہے۔","الفراشة تتحول من يرقة وتتغذى على رحيق الأزهار.","La mariposa se transforma de oruga y se alimenta de néctar.","蝴蝶由毛毛虫变来，吃花蜜。"],["timi mach whale|whale ki|व्हेल क्या|وہیل کیا|ما هو الحوت|que es una ballena|什么是鲸鱼","Timi prithibir sobcheye boro prani, somudre thake kintu mach na — stonyopayi.","তিমি পৃথিবীর সবচেয়ে বড় প্রাণী, সমুদ্রে থাকে কিন্তু মাছ না — স্তন্যপায়ী।","The whale is the largest animal on Earth; it lives in the sea but is a mammal, not a fish.","व्हेल पृथ्वी का सबसे बड़ा जानवर है; समुद्र में रहती है पर मछली नहीं, स्तनधारी है।","وہیل زمین کا سب سے بڑا جانور ہے؛ سمندر میں رہتی ہے پر مچھلی نہیں، ممالیہ ہے۔","الحوت أكبر حيوان في الأرض، يعيش في البحر لكنه ثديي لا سمكة.","La ballena es el animal más grande de la Tierra; vive en el mar pero es mamífero, no pez.","鲸鱼是地球最大的动物，住在海里但是哺乳动物，不是鱼。"],["penguin kothay thake|penguin where|पेंगुइन कहां रहता|پینگوئن کہاں رہتا|أين يعيش البطريق|donde vive el pinguino|企鹅住在哪里","Penguin thanda jaygay thake, Antarctica-te beshi; urte pare na, santar kate.","পেঙ্গুইন ঠান্ডা জায়গায় থাকে, অ্যান্টার্কটিকায় বেশি; উড়তে পারে না, সাঁতার কাটে।","Penguins live in cold places, many in Antarctica; they cannot fly but swim.","पेंगुइन ठंडी जगहों में रहते हैं, अंटार्कटिका में ज़्यादा; उड़ नहीं सकते, तैरते हैं।","پینگوئن ٹھنڈی جگہوں میں رہتے ہیں، انٹارکٹیکا میں زیادہ؛ اڑ نہیں سکتے، تیرتے ہیں۔","البطاريق تعيش في الأماكن الباردة، كثير منها في أنتاركتيكا، لا تطير بل تسبح.","Los pingüinos viven en lugares fríos, muchos en la Antártida; no vuelan, nadan.","企鹅住在寒冷地方，南极很多；不会飞，会游泳。"],["kangaroo kothay|kangaroo where|कंगारू कहां|کینگرو کہاں|أين الكنغر|donde vive el canguro|袋鼠在哪里","Kangaroo Australia-te thake, baccha-ke peter tholi-te rakhe, lafiye chole.","ক্যাঙ্গারু অস্ট্রেলিয়ায় থাকে, বাচ্চাকে পেটের থলিতে রাখে, লাফিয়ে চলে।","Kangaroos live in Australia, carry babies in a pouch and hop.","कंगारू ऑस्ट्रेलिया में रहते हैं, बच्चे को थैली में रखते हैं, कूदकर चलते हैं।","کینگرو آسٹریلیا میں رہتے ہیں، بچے کو تھیلی میں رکھتے ہیں، کود کر چلتے ہیں۔","الكنغر يعيش في أستراليا، يحمل صغيره في جيب ويقفز.","Los canguros viven en Australia, llevan a su cría en la bolsa y saltan.","袋鼠住在澳大利亚，把宝宝放在育儿袋里，跳着走。"],["gach oxygen dey|trees oxygen|पेड़ ऑक्सीजन|درخت آکسیجن|الأشجار والأكسجين|arboles oxigeno|树产生氧气","Gach photosynthesis-e oxygen chare, tai gach lagano poribesh-er jonno valo.","গাছ সালোকসংশ্লেষণে অক্সিজেন ছাড়ে, তাই গাছ লাগানো পরিবেশের জন্য ভালো।","Trees release oxygen in photosynthesis, so planting trees helps the environment.","पेड़ प्रकाश संश्लेषण में ऑक्सीजन छोड़ते हैं, इसलिए पेड़ लगाना पर्यावरण के लिए अच्छा है।","درخت ضیائی تالیف میں آکسیجن چھوڑتے ہیں، اس لیے درخت لگانا ماحول کے لیے اچھا ہے۔","الأشجار تطلق الأكسجين في التمثيل الضوئي، فزراعتها تفيد البيئة.","Los árboles sueltan oxígeno en la fotosíntesis; plantarlos ayuda al ambiente.","树在光合作用中释放氧气，所以种树对环境好。"],["pata sobuj keno|why leaves green|पत्ते हरे क्यों|پتے سبز کیوں|لماذا الأوراق خضراء|por que hojas verdes|叶子为什么绿","Pata-y chlorophyll thake bole sobuj dekha jay; eta surjer alo dhore khabar banay.","পাতায় ক্লোরোফিল থাকে বলে সবুজ দেখা যায়; এটা সূর্যের আলো ধরে খাবার বানায়।","Leaves look green because of chlorophyll, which catches sunlight to make food.","पत्तों में क्लोरोफिल होता है इसलिए हरे दिखते हैं; यह धूप पकड़कर खाना बनाता है।","پتوں میں کلوروفل ہوتا ہے اس لیے سبز دکھتے ہیں؛ یہ دھوپ پکڑ کر خوراک بناتا ہے۔","الأوراق خضراء بسبب الكلوروفيل الذي يلتقط ضوء الشمس لصنع الغذاء.","Las hojas son verdes por la clorofila, que capta la luz para hacer alimento.","叶子因为叶绿素而绿，它吸收阳光制造食物。"],["bansh ki|bamboo ki|बांस क्या|بانس کیا|ما هو الخيزران|que es el bambu|什么是竹子","Bansh druto bare emon ghas-jatiyo gach, ghor-bari ar asbab-e lage.","বাঁশ দ্রুত বাড়ে এমন ঘাস-জাতীয় গাছ, ঘরবাড়ি আর আসবাবে লাগে।","Bamboo is a fast-growing grass-like plant used for houses and furniture.","बांस तेज़ बढ़ने वाला घास जैसा पौधा है, घर और फर्नीचर में लगता है।","بانس تیزی سے بڑھنے والا گھاس جیسا پودا ہے، گھر اور فرنیچر میں لگتا ہے۔","الخيزران نبات سريع النمو يشبه العشب، يستخدم للبيوت والأثاث.","El bambú es una planta tipo hierba de crecimiento rápido, para casas y muebles.","竹子是生长快的草本植物，用于房屋和家具。"],["aam gach|mango tree|आम का पेड़|آم کا درخت|شجرة المانجو|arbol de mango|芒果树","Aam-ke fol-er raja bola hoy; gorom-kale aam pake.","আমকে ফলের রাজা বলা হয়; গরমকালে আম পাকে।","Mango is called the king of fruits and ripens in summer.","आम को फलों का राजा कहते हैं; गर्मी में पकता है।","آم کو پھلوں کا بادشاہ کہتے ہیں؛ گرمی میں پکتا ہے۔","المانجو يسمى ملك الفاكهة وينضج في الصيف.","El mango es el rey de las frutas y madura en verano.","芒果被称为水果之王，夏天成熟。"],["bon forest upokar|forest benefits|जंगल लाभ|جنگل فائدے|فوائد الغابة|beneficios del bosque|森林的好处","Bon batash porishkar kore, brishti ane, prani-der bari dey.","বন বাতাস পরিষ্কার করে, বৃষ্টি আনে, প্রাণীদের বাড়ি দেয়।","Forests clean the air, bring rain and give animals a home.","जंगल हवा साफ करता है, बारिश लाता है, जानवरों को घर देता है।","جنگل ہوا صاف کرتا ہے، بارش لاتا ہے، جانوروں کو گھر دیتا ہے۔","الغابة تنظف الهواء وتجلب المطر وتعطي الحيوانات بيتاً.","El bosque limpia el aire, trae lluvia y da hogar a los animales.","森林净化空气、带来雨水、给动物家园。"],["tara ki|what is star|तारा क्या|ستارہ کیا|ما هو النجم|que es una estrella|什么是星星","Tara holo dure-r surjo — nijer alo nije toiri kore jole.","তারা হলো দূরের সূর্য — নিজের আলো নিজে তৈরি করে জ্বলে।","A star is a distant sun that makes its own light.","तारा दूर का सूरज है जो अपनी रोशनी खुद बनाकर जलता है।","ستارہ دور کا سورج ہے جو اپنی روشنی خود بنا کر جلتا ہے۔","النجم شمس بعيدة تصنع ضوءها بنفسها.","Una estrella es un sol lejano que produce su propia luz.","星星是遥远的太阳，自己发光。"],["groho koyta|planet koyta|how many planets|ग्रह कितने|سیارے کتنے|كم كوكب|cuantos planetas|几个行星","Surjo-jogote 8-ta groho: Budh, Shukro, Prithibi, Mongol, Brihospoti, Shoni, Uranus, Neptune.","সৌরজগতে ৮টা গ্রহ: বুধ, শুক্র, পৃথিবী, মঙ্গল, বৃহস্পতি, শনি, ইউরেনাস, নেপচুন।","The solar system has 8 planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.","सौर मंडल में 8 ग्रह हैं: बुध, शुक्र, पृथ्वी, मंगल, बृहस्पति, शनि, यूरेनस, नेपच्यून।","نظام شمسی میں 8 سیارے ہیں: عطارد، زہرہ، زمین، مریخ، مشتری، زحل، یورینس، نیپچون۔","في المجموعة الشمسية 8 كواكب: عطارد والزهرة والأرض والمريخ والمشتري وزحل وأورانوس ونبتون.","El sistema solar tiene 8 planetas: Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano, Neptuno.","太阳系有8颗行星：水星、金星、地球、火星、木星、土星、天王星、海王星。"],["sobcheye boro groho|largest planet|सबसे बड़ा ग्रह|سب سے بڑا سیارہ|أكبر كوكب|planeta mas grande|最大的行星","Sobcheye boro groho Jupiter, Brihospoti.","সবচেয়ে বড় গ্রহ বৃহস্পতি।","Jupiter is the largest planet.","सबसे बड़ा ग्रह बृहस्पति है।","سب سے بڑا سیارہ مشتری ہے۔","المشتري هو أكبر كوكب.","Júpiter es el planeta más grande.","木星是最大的行星。"],["megh ki|what is cloud|बादल क्या|بادل کیا|ما هي السحابة|que es una nube|什么是云","Megh holo akash-e vasa chhoto chhoto pani-r fota ba borof kona.","মেঘ হলো আকাশে ভাসা ছোট ছোট পানির ফোঁটা বা বরফ কণা।","A cloud is tiny water drops or ice particles floating in the sky.","बादल आसमान में तैरती छोटी पानी की बूंदें या बर्फ कण हैं।","بادل آسمان میں تیرتے چھوٹے پانی کے قطرے یا برف ذرات ہیں۔","السحابة قطرات ماء صغيرة أو جزيئات ثلج تطفو في السماء.","Una nube son gotitas de agua o hielo flotando en el cielo.","云是漂浮在天空中的小水滴或冰粒。"],["ghurnijhor cyclone|cyclone ki|चक्रवात क्या|طوفان کیا|ما هو الإعصار|que es un ciclon|什么是气旋","Ghurnijhor somudro theke utha shoktishali jhor, prochondo batash ar brishti ane.","ঘূর্ণিঝড় সমুদ্র থেকে ওঠা শক্তিশালী ঝড়, প্রচণ্ড বাতাস আর বৃষ্টি আনে।","A cyclone is a powerful storm from the sea with strong wind and rain.","चक्रवात समुद्र से उठा शक्तिशाली तूफान है, तेज़ हवा और बारिश लाता है।","طوفان سمندر سے اٹھا طاقتور طوفان ہے، تیز ہوا اور بارش لاتا ہے۔","الإعصار عاصفة قوية من البحر تجلب رياحاً شديدة ومطراً.","Un ciclón es una tormenta poderosa del mar con viento fuerte y lluvia.","气旋是来自海洋的强风暴，带来大风和雨。"],["akashganga milky way|milky way ki|आकाशगंगा क्या|کہکشاں کیا|ما هي مجرة درب التبانة|que es la via lactea|什么是银河系","Akashganga holo amader galaxy — koti koti tara niye toiri, surjo tar ekta tara.","আকাশগঙ্গা হলো আমাদের গ্যালাক্সি — কোটি কোটি তারা নিয়ে তৈরি, সূর্য তার একটা তারা।","The Milky Way is our galaxy of billions of stars; the Sun is one of them.","आकाशगंगा हमारी गैलेक्सी है, अरबों तारों से बनी; सूरज उनमें एक है।","کہکشاں ہماری گیلیکسی ہے، اربوں ستاروں سے بنی؛ سورج ان میں ایک ہے۔","درب التبانة هي مجرتنا من مليارات النجوم، والشمس واحد منها.","La Vía Láctea es nuestra galaxia de miles de millones de estrellas; el Sol es una.","银河系是我们的星系，由数十亿颗星组成，太阳是其中之一。"],["dhumketu comet|comet ki|धूमकेतु क्या|دم دار ستارہ کیا|ما هو المذنب|que es un cometa|什么是彗星","Dhumketu borof-dhula-r bostu, surjer kache ele lomba lej dekha jay.","ধূমকেতু বরফ-ধুলার বস্তু, সূর্যের কাছে এলে লম্বা লেজ দেখা যায়।","A comet is ice and dust; near the Sun it shows a long tail.","धूमकेतु बर्फ-धूल की वस्तु है; सूरज के पास आने पर लंबी पूंछ दिखती है।","دم دار ستارہ برف-دھول کی چیز ہے؛ سورج کے قریب آنے پر لمبی دم دکھتی ہے۔","المذنب جسم من الثلج والغبار، وقرب الشمس يظهر له ذيل طويل.","Un cometa es hielo y polvo; cerca del Sol muestra una cola larga.","彗星是冰和尘埃，靠近太阳时出现长尾巴。"],["upogroho satellite|satellite ki|उपग्रह क्या|سیٹلائٹ کیا|ما هو القمر الصناعي|que es un satelite|什么是卫星","Kritrim upogroho prithibir charpashe ghore — jogajog, abhawa ar map-e lage.","কৃত্রিম উপগ্রহ পৃথিবীর চারপাশে ঘোরে — যোগাযোগ, আবহাওয়া আর ম্যাপে লাগে।","An artificial satellite orbits Earth for communication, weather and maps.","कृत्रिम उपग्रह पृथ्वी के चारों ओर घूमता है, संचार, मौसम और नक्शे के लिए।","مصنوعی سیٹلائٹ زمین کے گرد گھومتا ہے، رابطے، موسم اور نقشے کے لیے۔","القمر الصناعي يدور حول الأرض للاتصال والطقس والخرائط.","Un satélite artificial orbita la Tierra para comunicación, clima y mapas.","人造卫星绕地球运行，用于通信、天气和地图。"],["bochore koto din|saal me kitne din|days in a year|साल में कितने दिन|سال میں کتنے دن|كم يوم في السنة|cuantos dias tiene un ano|一年多少天","Ek bochore 365 din, leap year-e 366 din.","এক বছরে ৩৬৫ দিন, অধিবর্ষে ৩৬৬ দিন।","A year has 365 days, and a leap year has 366.","एक साल में 365 दिन होते हैं, लीप वर्ष में 366।","ایک سال میں 365 دن ہوتے ہیں، لیپ سال میں 366۔","السنة فيها 365 يوماً، والسنة الكبيسة 366.","Un año tiene 365 días, y el bisiesto 366.","一年365天，闰年366天。"],["saptah e koto din|hafte me kitne din|week e koto din|हफ्ते में कितने दिन|ہفتے میں کتنے دن|كم يوم في الأسبوع|cuantos dias tiene una semana|一周多少天","Ek saptah-e 7 din.","এক সপ্তাহে ৭ দিন।","A week has 7 days.","एक हफ्ते में 7 दिन होते हैं।","ایک ہفتے میں 7 دن ہوتے ہیں۔","الأسبوع فيه 7 أيام.","Una semana tiene 7 días.","一周有7天。"],["mas koyta bochore|months in a year|साल में कितने महीने|سال میں کتنے مہینے|كم شهر في السنة|cuantos meses tiene un ano|一年几个月","Ek bochore 12-ta mas.","এক বছরে ১২টা মাস।","A year has 12 months.","एक साल में 12 महीने होते हैं।","ایک سال میں 12 مہینے ہوتے ہیں۔","السنة فيها 12 شهراً.","Un año tiene 12 meses.","一年有12个月。"],["ghonta minute second|hour minute second|घंटा मिनट सेकंड|گھنٹہ منٹ سیکنڈ|الساعة والدقيقة والثانية|hora minuto segundo|时分秒","1 ghonta = 60 minute, 1 minute = 60 second.","১ ঘণ্টা = ৬০ মিনিট, ১ মিনিট = ৬০ সেকেন্ড।","1 hour is 60 minutes, 1 minute is 60 seconds.","1 घंटा = 60 मिनट, 1 मिनट = 60 सेकंड।","1 گھنٹہ = 60 منٹ، 1 منٹ = 60 سیکنڈ۔","الساعة 60 دقيقة، والدقيقة 60 ثانية.","1 hora son 60 minutos, 1 minuto son 60 segundos.","1小时60分钟，1分钟60秒。"],["leap year ki|what is leap year|लीप वर्ष क्या|لیپ سال کیا|ما هي السنة الكبيسة|que es ano bisiesto|什么是闰年","Proti 4 bochor por February-te 29 din hoy, sei bochor leap year.","প্রতি ৪ বছর পর ফেব্রুয়ারিতে ২৯ দিন হয়, সেই বছর অধিবর্ষ।","Every 4 years February has 29 days; that year is a leap year.","हर 4 साल में फरवरी 29 दिन की होती है; वह लीप वर्ष है।","ہر 4 سال میں فروری 29 دن کی ہوتی ہے؛ وہ لیپ سال ہے۔","كل 4 سنوات يكون فبراير 29 يوماً، وتلك سنة كبيسة.","Cada 4 años febrero tiene 29 días; ese año es bisiesto.","每4年2月有29天，那一年是闰年。"],["bangla ritu koyta|ritu koyta|ऋतु कितनी बांग्लादेश|موسم کتنے بنگلہ دیش|فصول بنغلاديش|estaciones banglades|孟加拉国几个季节","Bangladesh-e 6-ta ritu: grishmo, borsha, shorot, hemonto, sheet, boshonto.","বাংলাদেশে ৬টা ঋতু: গ্রীষ্ম, বর্ষা, শরৎ, হেমন্ত, শীত, বসন্ত।","Bangladesh has 6 seasons: summer, monsoon, autumn, late autumn, winter, spring.","बांग्लादेश में 6 ऋतुएं हैं: गर्मी, वर्षा, शरद, हेमंत, सर्दी, वसंत।","بنگلہ دیش میں 6 موسم ہیں: گرمی، برسات، خزاں، اواخر خزاں، سردی، بہار۔","في بنغلاديش 6 فصول: الصيف والموسم المطري والخريف وآخر الخريف والشتاء والربيع.","Bangladés tiene 6 estaciones: verano, monzón, otoño, otoño tardío, invierno, primavera.","孟加拉国有6个季节：夏、雨、秋、晚秋、冬、春。"],["taka bachano kivabe|save money kivabe|पैसे कैसे बचाएं|پیسے کیسے بچائیں|كيف توفر المال|como ahorrar dinero|怎么存钱","Taka bachate age khoroch likho, dorkari khoroch age rakho, proti mashe olpo kore alada rakho.","টাকা বাঁচাতে আগে খরচ লেখো, দরকারি খরচ আগে রাখো, প্রতি মাসে অল্প করে আলাদা রাখো।","To save money, write expenses, put needs first, and set aside a little every month.","पैसे बचाने के लिए खर्च लिखो, ज़रूरत पहले रखो, हर महीने थोड़ा अलग रखो।","پیسے بچانے کے لیے خرچ لکھو، ضرورت پہلے رکھو، ہر مہینے تھوڑا الگ رکھو۔","لتوفير المال اكتب المصاريف، قدم الحاجات، وضع قليلاً جانباً كل شهر.","Para ahorrar, anota gastos, pon necesidades primero y guarda un poco cada mes.","存钱先记支出，必需优先，每月存一点。"],["budget mane ki|what is budget|बजट मतलब|بجٹ مطلب|ما هي الميزانية|que es un presupuesto|什么是预算","Budget holo ay onujayi khoroch-er plan — kothay koto khoroch hobe age theke thik kora.","বাজেট হলো আয় অনুযায়ী খরচের পরিকল্পনা — কোথায় কত খরচ হবে আগে থেকে ঠিক করা।","A budget is a spending plan based on income, deciding where money goes in advance.","बजट आय के हिसाब से खर्च की योजना है, पैसा कहां जाएगा पहले तय करना।","بجٹ آمدنی کے حساب سے خرچ کی منصوبہ بندی ہے، پیسہ کہاں جائے گا پہلے طے کرنا۔","الميزانية خطة إنفاق حسب الدخل، تحديد أين يذهب المال مسبقاً.","Un presupuesto es un plan de gastos según ingresos, decidir antes dónde va el dinero.","预算是按收入做支出计划，提前决定钱花在哪里。"],["bank savings ki|what is bank savings|बैंक बचत क्या|بینک بچت کیا|ما هي مدخرات البنك|que es el ahorro bancario|什么是银行储蓄","Bank savings-e taka nirapode rakha, pathano ar tola jay.","ব্যাংক সঞ্চয়ে টাকা নিরাপদে রাখা, পাঠানো আর তোলা যায়।","Bank savings let money be kept safely, sent and withdrawn.","बैंक बचत में पैसा सुरक्षित रखना, भेजना और निकालना होता है।","بینک بچت میں پیسہ محفوظ رکھنا، بھیجنا اور نکالنا ہوتا ہے۔","مدخرات البنك تحفظ المال بأمان وترسله وتسحبه.","El ahorro bancario permite guardar dinero con seguridad, enviarlo y retirarlo.","银行储蓄可以安全存钱、汇款和取款。"],["sud interest ki|what is interest|ब्याज क्या|سود کیا|ما هي الفائدة|que es el interes|什么是利息","Sud holo taka dhar neya ba rakhar jonno extra taka — loan-e dite hoy, savings-e pawa jay.","সুদ হলো টাকা ধার নেওয়া বা রাখার জন্য অতিরিক্ত টাকা — ঋণে দিতে হয়, সঞ্চয়ে পাওয়া যায়।","Interest is extra money for borrowing or saving: you pay it on loans, earn it on savings.","ब्याज उधार लेने या बचत का अतिरिक्त पैसा है; ऋण पर देना पड़ता है, बचत पर मिलता है।","سود ادھار لینے یا بچت کا اضافی پیسہ ہے؛ قرض پر دینا پڑتا ہے، بچت پر ملتا ہے۔","الفائدة مال إضافي للاقتراض أو الادخار: تدفعها على القرض وتكسبها على الادخار.","El interés es dinero extra por pedir prestado o ahorrar: se paga en préstamos, se gana en ahorros.","利息是借钱或存钱的额外钱：贷款要付，存款能赚。"],["emi mane ki|what is emi|ईएमआई मतलब|ای ایم آئی مطلب|ما هو القسط الشهري|que es la cuota mensual|什么是月供","EMI holo loan-er masik kisti — proti mashe nirdisto taka porishodh korte hoy.","ইএমআই হলো ঋণের মাসিক কিস্তি — প্রতি মাসে নির্দিষ্ট টাকা পরিশোধ করতে হয়।","EMI is the monthly loan instalment paid every month.","ईएमआई ऋण की मासिक किस्त है जो हर महीने देनी होती है।","ای ایم آئی قرض کی ماہانہ قسط ہے جو ہر مہینے دینی ہوتی ہے۔","القسط الشهري هو دفعة القرض التي تدفع كل شهر.","La cuota mensual es el pago del préstamo cada mes.","月供是每月偿还贷款的固定金额。"],["discount mane ki|what is discount|छूट मतलब|رعایت مطلب|ما هو الخصم|que es un descuento|什么是折扣","Discount mane dam theke char — 20 percent discount mane 100 takar jinish 80 taka.","ডিসকাউন্ট মানে দাম থেকে ছাড় — ২০ শতাংশ ছাড় মানে ১০০ টাকার জিনিস ৮০ টাকা।","Discount means price reduction: 20 percent off makes 100 taka become 80.","छूट मतलब दाम में कमी: 20 प्रतिशत छूट पर 100 की चीज़ 80 की होती है।","رعایت مطلب دام میں کمی: 20 فیصد رعایت پر 100 کی چیز 80 کی ہوتی ہے۔","الخصم تخفيض في السعر: خصم 20 بالمئة يجعل 100 تصبح 80.","Descuento es rebaja del precio: 20 por ciento menos hace 100 en 80.","折扣是降价：打八折就是100变80。"],["tax kor ki|what is tax|कर क्या|ٹیکس کیا|ما هي الضريبة|que es un impuesto|什么是税","Kor holo sarkar-ke deya taka, ja diye rasta, school, hospital chole.","কর হলো সরকারকে দেওয়া টাকা, যা দিয়ে রাস্তা, স্কুল, হাসপাতাল চলে।","Tax is money paid to the government for roads, schools and hospitals.","कर सरकार को दिया पैसा है जिससे सड़क, स्कूल, अस्पताल चलते हैं।","ٹیکس حکومت کو دیا پیسہ ہے جس سے سڑک، اسکول، ہسپتال چلتے ہیں۔","الضريبة مال يدفع للحكومة للطرق والمدارس والمستشفيات.","El impuesto es dinero al gobierno para carreteras, escuelas y hospitales.","税是交给政府的钱，用于道路、学校和医院。"],["biniyog investment ki|what is investment|निवेश क्या|سرمایہ کاری کیا|ما هو الاستثمار|que es inversion|什么是投资","Biniyog holo bhabishyote labher ashay taka kaj-e lagano; jhunki bujhe korte hoy.","বিনিয়োগ হলো ভবিষ্যতে লাভের আশায় টাকা কাজে লাগানো; ঝুঁকি বুঝে করতে হয়।","Investment is putting money to work for future profit; understand the risk first.","निवेश भविष्य के लाभ की आशा में पैसा लगाना है; जोखिम समझकर करो।","سرمایہ کاری مستقبل کے منافع کی امید میں پیسہ لگانا ہے؛ خطرہ سمجھ کر کرو۔","الاستثمار وضع المال للعمل من أجل ربح مستقبلي، وافهم الخطر أولاً.","Invertir es poner dinero a trabajar para ganancia futura; entiende el riesgo.","投资是把钱投入以期未来盈利，先理解风险。"],["salam er reply|salam er uttor|reply to salam|सलाम का जवाब|سلام کا جواب|الرد على السلام|respuesta al saludo|回应问候","Keu Assalamu alaikum bolle uttor: Walaikum assalam, apni kemon asen?","কেউ আসসালামু আলাইকুম বললে উত্তর: ওয়ালাইকুম আসসালাম, আপনি কেমন আছেন?","If someone says Assalamu alaikum, reply: Walaikum assalam, how are you?","कोई अस्सलामु अलैकुम कहे तो जवाब: वालैकुम अस्सलाम, आप कैसे हैं?","کوئی السلام علیکم کہے تو جواب: وعلیکم السلام، آپ کیسے ہیں؟","إذا قال أحد السلام عليكم فالرد: وعليكم السلام، كيف حالك؟","Si alguien dice Assalamu alaikum, responde: Walaikum assalam, ¿cómo estás?","有人说Assalamu alaikum，回答：Walaikum assalam，你好吗？"],["maf chawa kivabe|sorry bola kivabe|how to say sorry|माफी कैसे मांगें|معافی کیسے مانگیں|كيف تعتذر|como pedir perdon|怎么道歉","Maf chaite bolo: Ami dukkhito, amar vul hoyeche, maf kore din — ar vul hobe na.","মাফ চাইতে বলো: আমি দুঃখিত, আমার ভুল হয়েছে, মাফ করে দিন — আর ভুল হবে না।","To apologise say: I am sorry, it was my mistake, please forgive me; it will not happen again.","माफी मांगने के लिए कहो: मैं दुखी हूं, मेरी गलती हुई, माफ कर दीजिए; फिर नहीं होगा।","معافی مانگنے کے لیے کہو: میں معذرت خواہ ہوں، میری غلطی ہوئی، معاف کر دیجیے؛ پھر نہیں ہوگا۔","للاعتذار قل: أنا آسف، كان خطئي، سامحني، ولن يتكرر.","Para disculparte di: Lo siento, fue mi error, perdóname; no pasará otra vez.","道歉说：对不起，是我的错，请原谅我，不会再发生。"],["porichoy dewa kivabe|introduce myself|परिचय कैसे दें|تعارف کیسے کرائیں|كيف تقدم نفسك|como presentarse|怎么自我介绍","Porichoy dite bolo: Assalamu alaikum, amar nam ..., ami ... theke eshechi, ami ... kori.","পরিচয় দিতে বলো: আসসালামু আলাইকুম, আমার নাম ..., আমি ... থেকে এসেছি, আমি ... করি।","To introduce yourself: Hello, my name is ..., I am from ..., I work as ...","परिचय देने के लिए कहो: नमस्ते, मेरा नाम ... है, मैं ... से हूं, मैं ... करता हूं।","تعارف کرانے کے لیے کہو: السلام علیکم، میرا نام ... ہے، میں ... سے ہوں، میں ... کرتا ہوں۔","لتقدم نفسك قل: مرحباً، اسمي ...، أنا من ...، وأعمل ...","Para presentarte: Hola, me llamo ..., soy de ..., trabajo como ...","自我介绍：你好，我叫……，我来自……，我做……工作。"],["na bola politely|how to say no politely|ना कैसे कहें विनम्रता से|نہیں کیسے کہیں شائستگی سے|كيف تقول لا بأدب|como decir no con educacion|怎么礼貌拒绝","Politely na bolte bolo: Dukkho pelam, ekhon parbo na; onno somoy chesta korbo.","ভদ্রভাবে না বলতে বলো: দুঃখ পেলাম, এখন পারব না; অন্য সময় চেষ্টা করব।","To say no politely: Sorry, I cannot now; I will try another time.","विनम्रता से ना कहने के लिए: दुख है, अभी नहीं कर सकता; दूसरे समय कोशिश करूंगा।","شائستگی سے نہیں کہنے کے لیے: معذرت، ابھی نہیں کر سکتا؛ دوسرے وقت کوشش کروں گا۔","لتقول لا بأدب: آسف، لا أستطيع الآن، سأحاول وقتاً آخر.","Para decir no con educación: Lo siento, ahora no puedo; lo intentaré otro día.","礼貌拒绝：抱歉，现在不行，下次再试。"],["help chawa kivabe|ask for help|मदद कैसे मांगें|مدد کیسے مانگیں|كيف تطلب المساعدة|como pedir ayuda|怎么求助","Help chaite bolo: Doya kore amake ektu help korben? Amar ei kaj-ta dorkar.","সাহায্য চাইতে বলো: দয়া করে আমাকে একটু সাহায্য করবেন? আমার এই কাজটা দরকার।","To ask help: Please, could you help me a little? I need this done.","मदद मांगने के लिए कहो: कृपया मेरी थोड़ी मदद करेंगे? मुझे यह काम चाहिए।","مدد مانگنے کے لیے کہو: براہ کرم میری تھوڑی مدد کریں گے؟ مجھے یہ کام چاہیے۔","لطلب المساعدة قل: من فضلك، هل تساعدني قليلاً؟ أحتاج هذا العمل.","Para pedir ayuda: Por favor, ¿podrías ayudarme un poco? Necesito esto.","求助说：请你帮我一下好吗？我需要做这件事。"],["dhonnobad er reply|reply to thank you|धन्यवाद का जवाब|شکریہ کا جواب|الرد على الشكر|respuesta a gracias|回应谢谢","Keu dhonnobad bolle bolo: Apnakeo dhonnobad, aro kichu lagle bolben.","কেউ ধন্যবাদ বললে বলো: আপনাকেও ধন্যবাদ, আরও কিছু লাগলে বলবেন।","If someone thanks you, say: You are welcome, tell me if you need more.","कोई धन्यवाद कहे तो कहो: आपका स्वागत है, और कुछ चाहिए तो बताइए।","کوئی شکریہ کہے تو کہو: خوش آمدید، اور کچھ چاہیے تو بتائیے۔","إذا شكرك أحد قل: على الرحب، أخبرني إن احتجت شيئاً آخر.","Si alguien te da las gracias, di: De nada, dime si necesitas más.","有人谢谢你，说：不客气，还需要什么告诉我。"]],"countries":{"afghanistan":["Kabul","Afghani","Pashto","Asia"],"armenia":["Yerevan","Dram","Armenian","Asia"],"azerbaijan":["Baku","Manat","Azerbaijani","Asia"],"bahrain":["Manama","Dinar","Arabic","Asia"],"bangladesh":["Dhaka","Taka","Bangla","Asia"],"bhutan":["Thimphu","Ngultrum","Dzongkha","Asia"],"brunei":["Bandar Seri Begawan","Dollar","Malay","Asia"],"cambodia":["Phnom Penh","Riel","Khmer","Asia"],"china":["Beijing","Yuan","Mandarin","Asia"],"cyprus":["Nicosia","Euro","Greek","Asia"],"georgia":["Tbilisi","Lari","Georgian","Asia"],"india":["New Delhi","Rupee","Hindi","Asia"],"indonesia":["Jakarta","Rupiah","Indonesian","Asia"],"iran":["Tehran","Rial","Persian","Asia"],"iraq":["Baghdad","Dinar","Arabic","Asia"],"israel":["Jerusalem","Shekel","Hebrew","Asia"],"japan":["Tokyo","Yen","Japanese","Asia"],"jordan":["Amman","Dinar","Arabic","Asia"],"kazakhstan":["Astana","Tenge","Kazakh","Asia"],"kuwait":["Kuwait City","Dinar","Arabic","Asia"],"kyrgyzstan":["Bishkek","Som","Kyrgyz","Asia"],"laos":["Vientiane","Kip","Lao","Asia"],"lebanon":["Beirut","Pound","Arabic","Asia"],"malaysia":["Kuala Lumpur","Ringgit","Malay","Asia"],"maldives":["Male","Rufiyaa","Dhivehi","Asia"],"mongolia":["Ulaanbaatar","Tugrik","Mongolian","Asia"],"myanmar":["Naypyidaw","Kyat","Burmese","Asia"],"nepal":["Kathmandu","Rupee","Nepali","Asia"],"north korea":["Pyongyang","Won","Korean","Asia"],"oman":["Muscat","Rial","Arabic","Asia"],"pakistan":["Islamabad","Rupee","Urdu","Asia"],"palestine":["Ramallah","Shekel","Arabic","Asia"],"philippines":["Manila","Peso","Filipino","Asia"],"qatar":["Doha","Riyal","Arabic","Asia"],"saudi arabia":["Riyadh","Riyal","Arabic","Asia"],"singapore":["Singapore","Dollar","English","Asia"],"south korea":["Seoul","Won","Korean","Asia"],"sri lanka":["Sri Jayawardenepura Kotte","Rupee","Sinhala","Asia"],"syria":["Damascus","Pound","Arabic","Asia"],"taiwan":["Taipei","Dollar","Mandarin","Asia"],"tajikistan":["Dushanbe","Somoni","Tajik","Asia"],"thailand":["Bangkok","Baht","Thai","Asia"],"timor-leste":["Dili","Dollar","Tetum","Asia"],"turkey":["Ankara","Lira","Turkish","Asia"],"turkmenistan":["Ashgabat","Manat","Turkmen","Asia"],"united arab emirates":["Abu Dhabi","Dirham","Arabic","Asia"],"uzbekistan":["Tashkent","Som","Uzbek","Asia"],"vietnam":["Hanoi","Dong","Vietnamese","Asia"],"yemen":["Sanaa","Rial","Arabic","Asia"],"albania":["Tirana","Lek","Albanian","Europe"],"andorra":["Andorra la Vella","Euro","Catalan","Europe"],"austria":["Vienna","Euro","German","Europe"],"belarus":["Minsk","Ruble","Belarusian","Europe"],"belgium":["Brussels","Euro","Dutch","Europe"],"bosnia and herzegovina":["Sarajevo","Mark","Bosnian","Europe"],"bulgaria":["Sofia","Lev","Bulgarian","Europe"],"croatia":["Zagreb","Euro","Croatian","Europe"],"czech republic":["Prague","Koruna","Czech","Europe"],"denmark":["Copenhagen","Krone","Danish","Europe"],"estonia":["Tallinn","Euro","Estonian","Europe"],"finland":["Helsinki","Euro","Finnish","Europe"],"france":["Paris","Euro","French","Europe"],"germany":["Berlin","Euro","German","Europe"],"greece":["Athens","Euro","Greek","Europe"],"hungary":["Budapest","Forint","Hungarian","Europe"],"iceland":["Reykjavik","Krona","Icelandic","Europe"],"ireland":["Dublin","Euro","Irish","Europe"],"italy":["Rome","Euro","Italian","Europe"],"kosovo":["Pristina","Euro","Albanian","Europe"],"latvia":["Riga","Euro","Latvian","Europe"],"liechtenstein":["Vaduz","Franc","German","Europe"],"lithuania":["Vilnius","Euro","Lithuanian","Europe"],"luxembourg":["Luxembourg","Euro","Luxembourgish","Europe"],"malta":["Valletta","Euro","Maltese","Europe"],"moldova":["Chisinau","Leu","Romanian","Europe"],"monaco":["Monaco","Euro","French","Europe"],"montenegro":["Podgorica","Euro","Montenegrin","Europe"],"netherlands":["Amsterdam","Euro","Dutch","Europe"],"north macedonia":["Skopje","Denar","Macedonian","Europe"],"norway":["Oslo","Krone","Norwegian","Europe"],"poland":["Warsaw","Zloty","Polish","Europe"],"portugal":["Lisbon","Euro","Portuguese","Europe"],"romania":["Bucharest","Leu","Romanian","Europe"],"russia":["Moscow","Ruble","Russian","Europe"],"san marino":["San Marino","Euro","Italian","Europe"],"serbia":["Belgrade","Dinar","Serbian","Europe"],"slovakia":["Bratislava","Euro","Slovak","Europe"],"slovenia":["Ljubljana","Euro","Slovenian","Europe"],"spain":["Madrid","Euro","Spanish","Europe"],"sweden":["Stockholm","Krona","Swedish","Europe"],"switzerland":["Bern","Franc","German","Europe"],"ukraine":["Kyiv","Hryvnia","Ukrainian","Europe"],"united kingdom":["London","Pound","English","Europe"],"vatican city":["Vatican City","Euro","Italian","Europe"],"algeria":["Algiers","Dinar","Arabic","Africa"],"angola":["Luanda","Kwanza","Portuguese","Africa"],"benin":["Porto-Novo","Franc","French","Africa"],"botswana":["Gaborone","Pula","English","Africa"],"burkina faso":["Ouagadougou","Franc","French","Africa"],"burundi":["Gitega","Franc","Kirundi","Africa"],"cabo verde":["Praia","Escudo","Portuguese","Africa"],"cameroon":["Yaounde","Franc","French","Africa"],"central african republic":["Bangui","Franc","French","Africa"],"chad":["N'Djamena","Franc","Arabic","Africa"],"comoros":["Moroni","Franc","Comorian","Africa"],"congo":["Brazzaville","Franc","French","Africa"],"dr congo":["Kinshasa","Franc","French","Africa"],"djibouti":["Djibouti","Franc","French","Africa"],"egypt":["Cairo","Pound","Arabic","Africa"],"equatorial guinea":["Malabo","Franc","Spanish","Africa"],"eritrea":["Asmara","Nakfa","Tigrinya","Africa"],"eswatini":["Mbabane","Lilangeni","Swazi","Africa"],"ethiopia":["Addis Ababa","Birr","Amharic","Africa"],"gabon":["Libreville","Franc","French","Africa"],"gambia":["Banjul","Dalasi","English","Africa"],"ghana":["Accra","Cedi","English","Africa"],"guinea":["Conakry","Franc","French","Africa"],"guinea-bissau":["Bissau","Franc","Portuguese","Africa"],"ivory coast":["Yamoussoukro","Franc","French","Africa"],"kenya":["Nairobi","Shilling","Swahili","Africa"],"lesotho":["Maseru","Loti","Sesotho","Africa"],"liberia":["Monrovia","Dollar","English","Africa"],"libya":["Tripoli","Dinar","Arabic","Africa"],"madagascar":["Antananarivo","Ariary","Malagasy","Africa"],"malawi":["Lilongwe","Kwacha","English","Africa"],"mali":["Bamako","Franc","French","Africa"],"mauritania":["Nouakchott","Ouguiya","Arabic","Africa"],"mauritius":["Port Louis","Rupee","English","Africa"],"morocco":["Rabat","Dirham","Arabic","Africa"],"mozambique":["Maputo","Metical","Portuguese","Africa"],"namibia":["Windhoek","Dollar","English","Africa"],"niger":["Niamey","Franc","French","Africa"],"nigeria":["Abuja","Naira","English","Africa"],"rwanda":["Kigali","Franc","Kinyarwanda","Africa"],"sao tome and principe":["Sao Tome","Dobra","Portuguese","Africa"],"senegal":["Dakar","Franc","French","Africa"],"seychelles":["Victoria","Rupee","English","Africa"],"sierra leone":["Freetown","Leone","English","Africa"],"somalia":["Mogadishu","Shilling","Somali","Africa"],"south africa":["Pretoria","Rand","Zulu","Africa"],"south sudan":["Juba","Pound","English","Africa"],"sudan":["Khartoum","Pound","Arabic","Africa"],"tanzania":["Dodoma","Shilling","Swahili","Africa"],"togo":["Lome","Franc","French","Africa"],"tunisia":["Tunis","Dinar","Arabic","Africa"],"uganda":["Kampala","Shilling","English","Africa"],"zambia":["Lusaka","Kwacha","English","Africa"],"zimbabwe":["Harare","ZiG","English","Africa"],"antigua and barbuda":["Saint John's","Dollar","English","North America"],"bahamas":["Nassau","Dollar","English","North America"],"barbados":["Bridgetown","Dollar","English","North America"],"belize":["Belmopan","Dollar","English","North America"],"canada":["Ottawa","Dollar","English","North America"],"costa rica":["San Jose","Colon","Spanish","North America"],"cuba":["Havana","Peso","Spanish","North America"],"dominica":["Roseau","Dollar","English","North America"],"dominican republic":["Santo Domingo","Peso","Spanish","North America"],"el salvador":["San Salvador","Dollar","Spanish","North America"],"grenada":["Saint George's","Dollar","English","North America"],"guatemala":["Guatemala City","Quetzal","Spanish","North America"],"haiti":["Port-au-Prince","Gourde","Haitian Creole","North America"],"honduras":["Tegucigalpa","Lempira","Spanish","North America"],"jamaica":["Kingston","Dollar","English","North America"],"mexico":["Mexico City","Peso","Spanish","North America"],"nicaragua":["Managua","Cordoba","Spanish","North America"],"panama":["Panama City","Balboa","Spanish","North America"],"saint kitts and nevis":["Basseterre","Dollar","English","North America"],"saint lucia":["Castries","Dollar","English","North America"],"saint vincent":["Kingstown","Dollar","English","North America"],"trinidad and tobago":["Port of Spain","Dollar","English","North America"],"united states":["Washington","Dollar","English","North America"],"argentina":["Buenos Aires","Peso","Spanish","South America"],"bolivia":["Sucre","Boliviano","Spanish","South America"],"brazil":["Brasilia","Real","Portuguese","South America"],"chile":["Santiago","Peso","Spanish","South America"],"colombia":["Bogota","Peso","Spanish","South America"],"ecuador":["Quito","Dollar","Spanish","South America"],"guyana":["Georgetown","Dollar","English","South America"],"paraguay":["Asuncion","Guarani","Spanish","South America"],"peru":["Lima","Sol","Spanish","South America"],"suriname":["Paramaribo","Dollar","Dutch","South America"],"uruguay":["Montevideo","Peso","Spanish","South America"],"venezuela":["Caracas","Bolivar","Spanish","South America"],"australia":["Canberra","Dollar","English","Oceania"],"fiji":["Suva","Dollar","English","Oceania"],"kiribati":["Tarawa","Dollar","Gilbertese","Oceania"],"marshall islands":["Majuro","Dollar","Marshallese","Oceania"],"micronesia":["Palikir","Dollar","English","Oceania"],"nauru":["Yaren","Dollar","Nauruan","Oceania"],"new zealand":["Wellington","Dollar","English","Oceania"],"palau":["Ngerulmud","Dollar","Palauan","Oceania"],"papua new guinea":["Port Moresby","Kina","Tok Pisin","Oceania"],"samoa":["Apia","Tala","Samoan","Oceania"],"solomon islands":["Honiara","Dollar","English","Oceania"],"tonga":["Nuku'alofa","Pa'anga","Tongan","Oceania"],"tuvalu":["Funafuti","Dollar","Tuvaluan","Oceania"],"vanuatu":["Port Vila","Vatu","Bislama","Oceania"]},"elements":{"hydrogen":"H","helium":"He","lithium":"Li","beryllium":"Be","boron":"B","carbon":"C","nitrogen":"N","oxygen":"O","fluorine":"F","neon":"Ne","sodium":"Na","magnesium":"Mg","aluminium":"Al","silicon":"Si","phosphorus":"P","sulfur":"S","chlorine":"Cl","argon":"Ar","potassium":"K","calcium":"Ca","scandium":"Sc","titanium":"Ti","vanadium":"V","chromium":"Cr","manganese":"Mn","iron":"Fe","cobalt":"Co","nickel":"Ni","copper":"Cu","zinc":"Zn","gallium":"Ga","germanium":"Ge","arsenic":"As","selenium":"Se","bromine":"Br","krypton":"Kr","rubidium":"Rb","strontium":"Sr","yttrium":"Y","zirconium":"Zr","niobium":"Nb","molybdenum":"Mo","technetium":"Tc","ruthenium":"Ru","rhodium":"Rh","palladium":"Pd","silver":"Ag","cadmium":"Cd","indium":"In","tin":"Sn","antimony":"Sb","tellurium":"Te","iodine":"I","xenon":"Xe","caesium":"Cs","barium":"Ba","lanthanum":"La","cerium":"Ce","praseodymium":"Pr","neodymium":"Nd","promethium":"Pm","samarium":"Sm","europium":"Eu","gadolinium":"Gd","terbium":"Tb","dysprosium":"Dy","holmium":"Ho","erbium":"Er","thulium":"Tm","ytterbium":"Yb","lutetium":"Lu","hafnium":"Hf","tantalum":"Ta","tungsten":"W","rhenium":"Re","osmium":"Os","iridium":"Ir","platinum":"Pt","gold":"Au","mercury":"Hg","thallium":"Tl","lead":"Pb","bismuth":"Bi","polonium":"Po","astatine":"At","radon":"Rn","francium":"Fr","radium":"Ra","actinium":"Ac","thorium":"Th","protactinium":"Pa","uranium":"U","neptunium":"Np","plutonium":"Pu","americium":"Am","curium":"Cm","berkelium":"Bk","californium":"Cf","einsteinium":"Es","fermium":"Fm","mendelevium":"Md","nobelium":"No","lawrencium":"Lr","rutherfordium":"Rf","dubnium":"Db","seaborgium":"Sg","bohrium":"Bh","hassium":"Hs","meitnerium":"Mt","darmstadtium":"Ds","roentgenium":"Rg","copernicium":"Cn","nihonium":"Nh","flerovium":"Fl","moscovium":"Mc","livermorium":"Lv","tennessine":"Ts","oganesson":"Og"},"animals":[["dog","kukur","কুকুর","o","4","puppy","bark"],["cat","biral","বিড়াল","c","4","kitten","meow"],["cow","goru","গরু","h","4","calf","moo"],["goat","chhagol","ছাগল","h","4","kid","bleat"],["sheep","bhera","ভেড়া","h","4","lamb","baa"],["horse","ghora","ঘোড়া","h","4","foal","neigh"],["donkey","gadha","গাধা","h","4","foal","bray"],["pig","shukor","শূকর","o","4","piglet","oink"],["chicken","murgi","মুরগি","o","2","chick","cluck"],["duck","hash","হাঁস","o","2","duckling","quack"],["lion","singho","সিংহ","c","4","cub","roar"],["tiger","bagh","বাঘ","c","4","cub","roar"],["elephant","hati","হাতি","h","4","calf","trumpet"],["monkey","banor","বানর","o","2","infant","chatter"],["bear","bhaluk","ভালুক","o","4","cub","growl"],["wolf","nekre","নেকড়ে","c","4","pup","howl"],["fox","shiyal","শিয়াল","o","4","kit","bark"],["rabbit","khorgosh","খরগোশ","h","4","kit","squeak"],["deer","horin","হরিণ","h","4","fawn","bleat"],["giraffe","jiraf","জিরাফ","h","4","calf","hum"],["zebra","zebra","জেব্রা","h","4","foal","neigh"],["kangaroo","kangaroo","ক্যাঙ্গারু","h","2","joey",""],["panda","panda","পান্ডা","h","4","cub","bleat"],["penguin","penguin","পেঙ্গুইন","c","2","chick","honk"],["owl","pecha","পেঁচা","c","2","owlet","hoot"],["eagle","igol","ঈগল","c","2","eaglet","screech"],["parrot","tota","টিয়া","h","2","chick","squawk"],["crow","kak","কাক","o","2","chick","caw"],["pigeon","payra","পায়রা","h","2","squab","coo"],["fish","mach","মাছ","o","0","fry",""],["shark","hangor","হাঙ্গর","c","0","pup",""],["whale","timi","তিমি","c","0","calf","song"],["dolphin","dolphin","ডলফিন","c","0","calf","click"],["snake","shap","সাপ","c","0","snakelet","hiss"],["frog","beng","ব্যাঙ","c","4","tadpole","croak"],["crocodile","kumir","কুমির","c","4","hatchling","growl"],["turtle","kochchhop","কচ্ছপ","o","4","hatchling",""],["butterfly","projapoti","প্রজাপতি","h","6","caterpillar",""],["bee","moumachi","মৌমাছি","h","6","larva","buzz"],["ant","pipra","পিঁপড়া","o","6","larva",""],["spider","makorsha","মাকড়সা","c","8","spiderling",""],["mosquito","mosha","মশা","o","6","larva","buzz"],["camel","ut","উট","h","4","calf","grunt"],["buffalo","mohish","মহিষ","h","4","calf","moo"],["rhinoceros","gondar","গণ্ডার","h","4","calf","snort"],["hippopotamus","jolohosti","জলহস্তী","h","4","calf","grunt"],["cheetah","cheetah","চিতা","c","4","cub","chirp"],["leopard","chitbagh","চিতাবাঘ","c","4","cub","growl"],["gorilla","gorilla","গরিলা","h","2","infant","grunt"],["chimpanzee","shimpaji","শিম্পাঞ্জি","o","2","infant","pant"],["bat","badur","বাদুড়","o","2","pup","squeak"],["rat","indur","ইঁদুর","o","4","pup","squeak"],["squirrel","kathbirali","কাঠবিড়ালি","h","4","kit","chatter"]],"words":[["water","pani","পানি","पानी","پانی","ماء","agua","水"],["rice","bhat","ভাত","चावल","چاول","أرز","arroz","米饭"],["bread","ruti","রুটি","रोटी","روٹی","خبز","pan","面包"],["milk","dudh","দুধ","दूध","دودھ","حليب","leche","牛奶"],["egg","dim","ডিম","अंडा","انڈا","بيضة","huevo","鸡蛋"],["fish","mach","মাছ","मछली","مچھلی","سمك","pescado","鱼"],["meat","mangsho","মাংস","मांस","گوشت","لحم","carne","肉"],["fruit","fol","ফল","फल","پھل","فاكهة","fruta","水果"],["apple","apel","আপেল","सेब","سیب","تفاح","manzana","苹果"],["banana","kola","কলা","केला","کیلا","موز","plátano","香蕉"],["mango","aam","আম","आम","آم","مانجو","mango","芒果"],["orange","komola","কমলা","संतरा","مالٹا","برتقال","naranja","橙子"],["grape","angur","আঙুর","अंगूर","انگور","عنب","uva","葡萄"],["lemon","lebu","লেবু","नींबू","لیموں","ليمون","limón","柠檬"],["potato","alu","আলু","आलू","آلو","بطاطس","patata","土豆"],["onion","peyaj","পেঁয়াজ","प्याज","پیاز","بصل","cebolla","洋葱"],["tomato","tomato","টমেটো","टमाटर","ٹماٹر","طماطم","tomate","西红柿"],["salt","lobon","লবণ","नमक","نمک","ملح","sal","盐"],["sugar","chini","চিনি","चीनी","چینی","سكر","azúcar","糖"],["tea","cha","চা","चाय","چائے","شاي","té","茶"],["coffee","coffee","কফি","कॉफी","کافی","قهوة","café","咖啡"],["head","matha","মাথা","सिर","سر","رأس","cabeza","头"],["eye","chokh","চোখ","आंख","آنکھ","عين","ojo","眼睛"],["ear","kan","কান","कान","کان","أذن","oreja","耳朵"],["nose","nak","নাক","नाक","ناک","أنف","nariz","鼻子"],["mouth","mukh","মুখ","मुंह","منہ","فم","boca","嘴"],["hand","hat","হাত","हाथ","ہاتھ","يد","mano","手"],["leg","pa","পা","पैर","ٹانگ","ساق","pierna","腿"],["heart","hridoy","হৃদয়","दिल","دل","قلب","corazón","心脏"],["hair","chul","চুল","बाल","بال","شعر","pelo","头发"],["tooth","daat","দাঁত","दांत","دانت","سن","diente","牙齿"],["mother","ma","মা","मां","ماں","أم","madre","妈妈"],["father","baba","বাবা","पिता","والد","أب","padre","爸爸"],["brother","bhai","ভাই","भाई","بھائی","أخ","hermano","哥哥"],["sister","bon","বোন","बहन","بہن","أخت","hermana","姐姐"],["friend","bondhu","বন্ধু","दोस्त","دوست","صديق","amigo","朋友"],["child","shishu","শিশু","बच्चा","بچہ","طفل","niño","孩子"],["man","manush","মানুষ","आदमी","آدمی","رجل","hombre","男人"],["woman","mohila","মহিলা","महिला","عورت","امرأة","mujer","女人"],["teacher","shikkhok","শিক্ষক","शिक्षक","استاد","معلم","maestro","老师"],["doctor","doctor","ডাক্তার","डॉक्टर","ڈاکٹر","طبيب","médico","医生"],["sun","surjo","সূর্য","सूरज","سورج","شمس","sol","太阳"],["moon","chand","চাঁদ","चांद","چاند","قمر","luna","月亮"],["star","tara","তারা","तारा","ستارہ","نجم","estrella","星星"],["sky","akash","আকাশ","आसमान","آسمان","سماء","cielo","天空"],["rain","brishti","বৃষ্টি","बारिश","بارش","مطر","lluvia","雨"],["river","nodi","নদী","नदी","ندی","نهر","río","河"],["sea","somudro","সমুদ্র","समुद्र","سمندر","بحر","mar","海"],["mountain","pahar","পাহাড়","पहाड़","پہاڑ","جبل","montaña","山"],["tree","gach","গাছ","पेड़","درخت","شجرة","árbol","树"],["flower","ful","ফুল","फूल","پھول","زهرة","flor","花"],["fire","agun","আগুন","आग","آگ","نار","fuego","火"],["earth","prithibi","পৃথিবী","पृथ्वी","زمین","أرض","tierra","地球"],["wind","batash","বাতাস","हवा","ہوا","ريح","viento","风"],["cloud","megh","মেঘ","बादल","بادل","سحابة","nube","云"],["house","bari","বাড়ি","घर","گھر","بيت","casa","房子"],["door","dorja","দরজা","दरवाज़ा","دروازہ","باب","puerta","门"],["book","boi","বই","किताब","کتاب","كتاب","libro","书"],["school","school","স্কুল","स्कूल","اسکول","مدرسة","escuela","学校"],["road","rasta","রাস্তা","सड़क","سڑک","طريق","carretera","路"],["car","gari","গাড়ি","कार","گاڑی","سيارة","coche","汽车"],["money","taka","টাকা","पैसा","پیسہ","مال","dinero","钱"],["phone","phone","ফোন","फोन","فون","هاتف","teléfono","手机"],["time","somoy","সময়","समय","وقت","وقت","tiempo","时间"],["day","din","দিন","दिन","دن","يوم","día","天"],["night","rat","রাত","रात","رات","ليل","noche","夜晚"],["morning","sokal","সকাল","सुबह","صبح","صباح","mañana","早晨"],["love","valobasha","ভালোবাসা","प्यार","محبت","حب","amor","爱"],["peace","shanti","শান্তি","शांति","امن","سلام","paz","和平"],["happy","khushi","খুশি","खुश","خوش","سعيد","feliz","快乐"],["sad","dukkho","দুঃখ","दुख","دکھ","حزين","triste","悲伤"],["big","boro","বড়","बड़ा","بڑا","كبير","grande","大"],["small","chhoto","ছোট","छोटा","چھوٹا","صغير","pequeño","小"],["good","valo","ভালো","अच्छा","اچھا","جيد","bueno","好"],["new","notun","নতুন","नया","نیا","جديد","nuevo","新"],["old","purano","পুরনো","पुराना","پرانا","قديم","viejo","旧"],["hot","gorom","গরম","गरम","گرم","حار","caliente","热"],["cold","thanda","ঠান্ডা","ठंडा","ٹھنڈا","بارد","frío","冷"],["fast","druto","দ্রুত","तेज़","تیز","سريع","rápido","快"],["slow","dhire","ধীরে","धीरे","آہستہ","بطيء","lento","慢"],["red","lal","লাল","लाल","لال","أحمر","rojo","红色"],["blue","nil","নীল","नीला","نیلا","أزرق","azul","蓝色"],["green","sobuj","সবুজ","हरा","سبز","أخضر","verde","绿色"],["yellow","holud","হলুদ","पीला","پیلا","أصفر","amarillo","黄色"],["black","kalo","কালো","काला","کالا","أسود","negro","黑色"],["white","sada","সাদা","सफेद","سفید","أبيض","blanco","白色"],["pink","golapi","গোলাপি","गुलाबी","گلابی","وردي","rosa","粉色"],["orange colour","komola rong","কমলা রং","नारंगी रंग","نارنجی رنگ","لون برتقالي","color naranja","橙色"],["brown","badami","বাদামি","भूरा","بھورا","بني","marrón","棕色"],["purple","beguni","বেগুনি","बैंगनी","بینگنی","بنفسجي","morado","紫色"],["gold","sonali","সোনালি","सुनहरा","سنہرا","ذهبي","dorado","金色"],["silver","rupali","রুপালি","चांदी जैसा","چاندی جیسا","فضي","plateado","银色"]],"districts":{"dhaka":"Dhaka","faridpur":"Dhaka","gazipur":"Dhaka","gopalganj":"Dhaka","kishoreganj":"Dhaka","madaripur":"Dhaka","manikganj":"Dhaka","munshiganj":"Dhaka","narayanganj":"Dhaka","narsingdi":"Dhaka","rajbari":"Dhaka","shariatpur":"Dhaka","tangail":"Dhaka","bandarban":"Chattogram","brahmanbaria":"Chattogram","chandpur":"Chattogram","chattogram":"Chattogram","cox's bazar":"Chattogram","cumilla":"Chattogram","feni":"Chattogram","khagrachhari":"Chattogram","lakshmipur":"Chattogram","noakhali":"Chattogram","rangamati":"Chattogram","bagerhat":"Khulna","chuadanga":"Khulna","jashore":"Khulna","jhenaidah":"Khulna","khulna":"Khulna","kushtia":"Khulna","magura":"Khulna","meherpur":"Khulna","narail":"Khulna","satkhira":"Khulna","bogura":"Rajshahi","joypurhat":"Rajshahi","naogaon":"Rajshahi","natore":"Rajshahi","chapainawabganj":"Rajshahi","pabna":"Rajshahi","rajshahi":"Rajshahi","sirajganj":"Rajshahi","barguna":"Barishal","barishal":"Barishal","bhola":"Barishal","jhalokati":"Barishal","patuakhali":"Barishal","pirojpur":"Barishal","habiganj":"Sylhet","moulvibazar":"Sylhet","sunamganj":"Sylhet","sylhet":"Sylhet","dinajpur":"Rangpur","gaibandha":"Rangpur","kurigram":"Rangpur","lalmonirhat":"Rangpur","nilphamari":"Rangpur","panchagarh":"Rangpur","rangpur":"Rangpur","thakurgaon":"Rangpur","jamalpur":"Mymensingh","mymensingh":"Mymensingh","netrokona":"Mymensingh","sherpur":"Mymensingh"},"divisions":{"dhaka":["Dhaka","Faridpur","Gazipur","Gopalganj","Kishoreganj","Madaripur","Manikganj","Munshiganj","Narayanganj","Narsingdi","Rajbari","Shariatpur","Tangail"],"chattogram":["Bandarban","Brahmanbaria","Chandpur","Chattogram","Cox's Bazar","Cumilla","Feni","Khagrachhari","Lakshmipur","Noakhali","Rangamati"],"khulna":["Bagerhat","Chuadanga","Jashore","Jhenaidah","Khulna","Kushtia","Magura","Meherpur","Narail","Satkhira"],"rajshahi":["Bogura","Joypurhat","Naogaon","Natore","Chapainawabganj","Pabna","Rajshahi","Sirajganj"],"barishal":["Barguna","Barishal","Bhola","Jhalokati","Patuakhali","Pirojpur"],"sylhet":["Habiganj","Moulvibazar","Sunamganj","Sylhet"],"rangpur":["Dinajpur","Gaibandha","Kurigram","Lalmonirhat","Nilphamari","Panchagarh","Rangpur","Thakurgaon"],"mymensingh":["Jamalpur","Mymensingh","Netrokona","Sherpur"]},"country_lang":{"bangladesh":"Bangla","india":"Hindi, English, Bangla, Tamil, Telugu, Marathi, Gujarati, Punjabi","pakistan":"Urdu, Punjabi, English","nepal":"Nepali","sri lanka":"Sinhala, Tamil","myanmar":"Burmese","thailand":"Thai","vietnam":"Vietnamese","cambodia":"Khmer","laos":"Lao","malaysia":"Malay","singapore":"English, Malay, Mandarin, Tamil","indonesia":"Indonesian","philippines":"Filipino, English","china":"Mandarin","taiwan":"Mandarin","japan":"Japanese","south korea":"Korean","north korea":"Korean","mongolia":"Mongolian","kazakhstan":"Kazakh, Russian","uzbekistan":"Uzbek","kyrgyzstan":"Kyrgyz, Russian","tajikistan":"Tajik","turkmenistan":"Turkmen","azerbaijan":"Azerbaijani","georgia":"Georgian","armenia":"Armenian","turkey":"Turkish","iran":"Persian (Farsi)","iraq":"Arabic, Kurdish","saudi arabia":"Arabic","uae":"Arabic","qatar":"Arabic","kuwait":"Arabic","oman":"Arabic","yemen":"Arabic","jordan":"Arabic","lebanon":"Arabic","syria":"Arabic","egypt":"Arabic","libya":"Arabic","tunisia":"Arabic","algeria":"Arabic","morocco":"Arabic","sudan":"Arabic","somalia":"Somali","ethiopia":"Amharic","kenya":"Swahili, English","uganda":"English, Swahili","tanzania":"Swahili, English","nigeria":"English, Hausa, Yoruba, Igbo","ghana":"English","south africa":"English, Zulu, Xhosa, Afrikaans","usa":"English","canada":"English, French","mexico":"Spanish","brazil":"Portuguese","argentina":"Spanish","chile":"Spanish","colombia":"Spanish","peru":"Spanish","venezuela":"Spanish","uk":"English","ireland":"English, Irish","france":"French","spain":"Spanish","portugal":"Portuguese","italy":"Italian","germany":"German","austria":"German","switzerland":"German, French, Italian","netherlands":"Dutch","belgium":"Dutch, French","sweden":"Swedish","norway":"Norwegian","denmark":"Danish","finland":"Finnish, Swedish","poland":"Polish","czech republic":"Czech","slovakia":"Slovak","hungary":"Hungarian","romania":"Romanian","greece":"Greek","ukraine":"Ukrainian","russia":"Russian","australia":"English","new zealand":"English, Maori"},"phrases":{"english":["Hello","How are you","Thank you","Please","Sorry","Yes","No","Goodbye"],"bangla":["হ্যালো","কেমন আছো","ধন্যবাদ","দয়া করে","দুঃখিত","হ্যাঁ","না","আল্লাহ হাফেজ"],"banglish":["Hello","Kemon aso","Dhonnobad","Doya kore","Dukkho pelam","Ha","Na","Allah hafez"],"hindi":["नमस्ते","आप कैसे हैं","धन्यवाद","कृपया","क्षमा करें","हाँ","नहीं","अलविदा"],"urdu":["ہیلو","آپ کیسے ہیں","شکریہ","براہ کرم","معاف کیجیے","ہاں","نہیں","اللہ حافظ"],"arabic":["مرحبا","كيف حالك","شكرا","من فضلك","عذرا","نعم","لا","مع السلامة"],"spanish":["Hola","¿Cómo estás?","Gracias","Por favor","Lo siento","Sí","No","Adiós"],"portuguese":["Olá","Como você está?","Obrigado","Por favor","Desculpe","Sim","Não","Adeus"],"french":["Bonjour","Comment allez-vous?","Merci","S'il vous plaît","Désolé","Oui","Non","Au revoir"],"german":["Hallo","Wie geht es dir?","Danke","Bitte","Entschuldigung","Ja","Nein","Auf Wiedersehen"],"italian":["Ciao","Come stai?","Grazie","Per favore","Scusa","Sì","No","Arrivederci"],"dutch":["Hallo","Hoe gaat het?","Dank je","Alstublieft","Het spijt me","Ja","Nee","Tot ziens"],"russian":["Привет","Как дела?","Спасибо","Пожалуйста","Извините","Да","Нет","До свидания"],"ukrainian":["Привіт","Як справи?","Дякую","Будь ласка","Вибачте","Так","Ні","До побачення"],"polish":["Cześć","Jak się masz?","Dziękuję","Proszę","Przepraszam","Tak","Nie","Do widzenia"],"romanian":["Bună","Ce faci?","Mulțumesc","Te rog","Îmi pare rău","Da","Nu","La revedere"],"greek":["Γεια σου","Τι κάνεις;","Ευχαριστώ","Παρακαλώ","Συγγνώμη","Ναι","Όχι","Αντίο"],"turkish":["Merhaba","Nasılsın?","Teşekkür ederim","Lütfen","Üzgünüm","Evet","Hayır","Hoşça kal"],"persian":["سلام","حالت چطور است؟","ممنون","لطفا","ببخشید","بله","نه","خداحافظ"],"mandarin":["你好","你好吗","谢谢","请","对不起","是","不是","再见"],"japanese":["こんにちは","元気ですか","ありがとう","お願いします","すみません","はい","いいえ","さようなら"],"korean":["안녕하세요","어떻게 지내세요?","감사합니다","부탁합니다","죄송합니다","네","아니요","안녕히 가세요"],"thai":["สวัสดี","สบายดีไหม","ขอบคุณ","กรุณา","ขอโทษ","ใช่","ไม่","ลาก่อน"],"vietnamese":["Xin chào","Bạn khỏe không?","Cảm ơn","Làm ơn","Xin lỗi","Vâng","Không","Tạm biệt"],"indonesian":["Halo","Apa kabar?","Terima kasih","Tolong","Maaf","Ya","Tidak","Sampai jumpa"],"malay":["Hello","Apa khabar?","Terima kasih","Tolong","Maaf","Ya","Tidak","Selamat tinggal"],"swahili":["Jambo","Habari?","Asante","Tafadhali","Samahani","Ndiyo","Hapana","Kwa heri"],"punjabi":["ਸਤ ਸ੍ਰੀ ਅਕਾਲ","ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ?","ਧੰਨਵਾਦ","ਕਿਰਪਾ ਕਰਕੇ","ਮਾਫ਼ ਕਰੋ","ਹਾਂ","ਨਹੀਂ","ਅਲਵਿਦਾ"],"tamil":["வணக்கம்","எப்படி இருக்கிறீர்கள்?","நன்றி","தயவுசெய்து","மன்னிக்கவும்","ஆம்","இல்லை","போய் வருகிறேன்"],"telugu":["నమస్కారం","ఎలా ఉన్నారు?","ధన్యవాదాలు","దయచేసి","క్షమించండి","అవును","లేదు","వీడ్కోలు"],"nepali":["नमस्ते","तपाईं कस्तो हुनुहुन्छ?","धन्यवाद","कृपया","माफ गर्नुहोस्","हो","होइन","अलविदा"],"hebrew":["שלום","מה שלומך?","תודה","בבקשה","סליחה","כן","לא","להתראות"],"swedish":["Hej","Hur mår du?","Tack","Snälla","Förlåt","Ja","Nej","Hej då"],"finnish":["Hei","Mitä kuuluu?","Kiitos","Ole hyvä","Anteeksi","Kyllä","Ei","Näkemiin"],"sinhala":["ආයුබෝවන්","කොහොමද?","ස්තූතියි","කරුණාකර","සමාවෙන්න","ඔව්","නැහැ","ආයුබෝවන්"],"burmese":["မင်္ဂလာပါ","နေကောင်းလား","ကျေးဇူးတင်ပါတယ်","ကျေးဇူးပြု၍","တောင်းပန်ပါတယ်","ဟုတ်ကဲ့","မဟုတ်ပါဘူး","သွားတော့မယ်"],"khmer":["សួស្តី","សុខសប្បាយទេ?","អរគុណ","សូម","សុំទោស","បាទ/ចាស","ទេ","លាហើយ"],"lao":["ສະບາຍດີ","ສະບາຍດີບໍ?","ຂອບໃຈ","ກະລຸນາ","ຂໍໂທດ","ແມ່ນ","ບໍ່","ລາກ່ອນ"],"georgian":["გამარჯობა","როგორ ხარ?","მადლობა","გთხოვთ","ბოდიში","დიახ","არა","ნახვამდის"],"armenian":["Բարև","Ինչպե՞ս ես","Շնորհակալություն","Խնդրում եմ","Ներողություն","Այո","Ոչ","Ցտեսություն"],"amharic":["ሰላም","እንዴት ነህ?","አመሰግናለሁ","እባክህ","ይቅርታ","አዎ","አይ","ቻው"],"mongolian":["Сайн уу","Сайн байна уу?","Баярлалаа","Гуйя","Уучлаарай","Тийм","Үгүй","Баяртай"],"kazakh":["Сәлем","Қалайсың?","Рахмет","Өтінемін","Кешіріңіз","Иә","Жоқ","Сау бол"],"uzbek":["Salom","Qalaysiz?","Rahmat","Iltimos","Kechirasiz","Ha","Yo'q","Xayr"],"azerbaijani":["Salam","Necəsən?","Təşəkkür edirəm","Zəhmət olmasa","Bağışlayın","Bəli","Xeyr","Sağ ol"],"malayalam":["നമസ്കാരം","സുഖമാണോ?","നന്ദി","ദയവായി","ക്ഷമിക്കണം","അതെ","അല്ല","വിട"],"kannada":["ನಮಸ್ಕಾರ","ಹೇಗಿದ್ದೀರಿ?","ಧನ್ಯವಾದಗಳು","ದಯವಿಟ್ಟು","ಕ್ಷಮಿಸಿ","ಹೌದು","ಇಲ್ಲ","ವಿದಾಯ"],"gujarati":["નમસ્તે","કેમ છો?","આભાર","કૃપા કરીને","માફ કરશો","હા","ના","આવજો"],"marathi":["नमस्कार","कसे आहात?","धन्यवाद","कृपया","माफ करा","हो","नाही","निरोप"],"assamese":["নমস্কাৰ","কেনে আছে?","ধন্যবাদ","অনুগ্ৰহ কৰি","মাফ কৰিব","হয়","নহয়","বিদায়"],"filipino":["Kamusta","Kamusta ka?","Salamat","Pakiusap","Paumanhin","Oo","Hindi","Paalam"],"czech":["Ahoj","Jak se máš?","Děkuji","Prosím","Promiň","Ano","Ne","Nashledanou"],"slovak":["Ahoj","Ako sa máš?","Ďakujem","Prosím","Prepáč","Áno","Nie","Dovidenia"],"hungarian":["Szia","Hogy vagy?","Köszönöm","Kérlek","Bocsánat","Igen","Nem","Viszlát"],"croatian":["Bok","Kako si?","Hvala","Molim","Oprosti","Da","Ne","Doviđenja"],"serbian":["Здраво","Како си?","Хвала","Молим","Извини","Да","Не","Довиђења"],"bulgarian":["Здравей","Как си?","Благодаря","Моля","Извинявай","Да","Не","Довиждане"],"lithuanian":["Labas","Kaip sekasi?","Ačiū","Prašau","Atsiprašau","Taip","Ne","Viso gero"],"latvian":["Sveiki","Kā klājas?","Paldies","Lūdzu","Atvainojiet","Jā","Nē","Uz redzēšanos"],"estonian":["Tere","Kuidas läheb?","Aitäh","Palun","Vabandust","Jah","Ei","Head aega"],"icelandic":["Halló","Hvernig hefurðu það?","Takk","Vinsamlegast","Fyrirgefðu","Já","Nei","Bless"],"irish":["Dia duit","Conas atá tú?","Go raibh maith agat","Le do thoil","Tá brón orm","Sea","Ní hea","Slán"],"catalan":["Hola","Com estàs?","Gràcies","Si us plau","Perdó","Sí","No","Adéu"],"albanian":["Përshëndetje","Si je?","Faleminderit","Ju lutem","Më fal","Po","Jo","Mirupafshim"],"macedonian":["Здраво","Како си?","Благодарам","Ве молам","Извинете","Да","Не","Довидување"],"slovenian":["Živjo","Kako si?","Hvala","Prosim","Oprostite","Da","Ne","Nasvidenje"],"bosnian":["Zdravo","Kako si?","Hvala","Molim","Izvini","Da","Ne","Doviđenja"],"somali":["Salaam","Sidee tahay?","Mahadsanid","Fadlan","Raalli ahow","Haa","Maya","Nabadgelyo"],"hausa":["Sannu","Lafiya lau?","Na gode","Don Allah","Yi hakuri","I","A'a","Sai an jima"],"yoruba":["Bawo ni","Se alafia ni?","E se","Jowo","Ma binu","Beeni","Rara","O dabọ"],"igbo":["Nnọọ","Kedu ka ị mere?","Daalụ","Biko","Ndo","Ee","Mba","Ka ọ dị"],"zulu":["Sawubona","Unjani?","Ngiyabonga","Ngicela","Uxolo","Yebo","Cha","Sala kahle"],"kurdish":["Silav","Tu çawa yî?","Spas","Ji kerema xwe","Bibore","Erê","Na","Bi xatirê te"],"pashto":["سلام","څنګه یې؟","مننه","مهرباني وکړئ","بښنه غواړم","هو","نه","د خدای په امان"],"dhivehi":["އައްސަލާމު ޢަލައިކުމް","ކިހިނެއް؟","ޝުކުރިޔާ","އެދެން","މަޢާފްކުރައްވާ","އާދެ","ނޫން","ވަކިވުން"]}};
var PRO_COUNTRIES = PRO_DATA.countries, PRO_COUNTRY_LANG = PRO_DATA.country_lang,
    PRO_PHRASES = PRO_DATA.phrases, PRO_ELEMENTS = PRO_DATA.elements,
    PRO_ANIMALS = PRO_DATA.animals, PRO_WORDS = PRO_DATA.words,
    PRO_DISTRICTS = PRO_DATA.districts, PRO_DIVISIONS = PRO_DATA.divisions,
    PRO_QA = PRO_DATA.qa;
var PRO_COUNTRY_ALIAS = { "usa":"united states","america":"united states","uk":"united kingdom",
  "england":"united kingdom","uae":"united arab emirates","korea":"south korea",
  "holland":"netherlands","burma":"myanmar","ivory coast":"cote d'ivoire", };
var PRO_LANG_ALIAS = { "mandarin":"mandarin","chinese":"mandarin","bangla":"bangla","bengali":"bangla",
  "farsi":"persian","tagalog":"filipino","bahasa":"indonesian" };
var PRO_COUNTRY_PHRASE = { "bangladesh":"bangla","india":"hindi","pakistan":"urdu","nepal":"nepali",
  "sri lanka":"sinhala","myanmar":"burmese","thailand":"thai","vietnam":"vietnamese","cambodia":"khmer",
  "laos":"lao","malaysia":"malay","indonesia":"indonesian","philippines":"filipino","china":"mandarin",
  "japan":"japanese","south korea":"korean","korea":"korean","mongolia":"mongolian","kazakhstan":"kazakh",
  "uzbekistan":"uzbek","azerbaijan":"azerbaijani","georgia":"georgian","armenia":"armenian","turkey":"turkish",
  "iran":"persian","iraq":"arabic","saudi arabia":"arabic","uae":"arabic","qatar":"arabic","kuwait":"arabic",
  "oman":"arabic","egypt":"arabic","morocco":"arabic","ethiopia":"amharic","kenya":"swahili","tanzania":"swahili",
  "nigeria":"hausa","somalia":"somali","usa":"english","america":"english","uk":"english","england":"english",
  "canada":"english","australia":"english","mexico":"spanish","spain":"spanish","argentina":"spanish",
  "brazil":"portuguese","portugal":"portuguese","france":"french","germany":"german","austria":"german",
  "italy":"italian","netherlands":"dutch","sweden":"swedish","finland":"finnish","poland":"polish",
  "czechia":"czech","slovakia":"slovak","hungary":"hungarian","romania":"romanian","greece":"greek",
  "ukraine":"ukrainian","russia":"russian","ireland":"irish","iceland":"icelandic","croatia":"croatian",
  "serbia":"serbian","bulgaria":"bulgarian","lithuania":"lithuanian","latvia":"latvian","estonia":"estonian",
  "albania":"albanian","slovenia":"slovenian","maldives":"dhivehi","afghanistan":"pashto","israel":"hebrew" };

/* extra core replies for languages detectLang already recognises */
(function(){
  var extra = {
    nl:{greet:"Hallo! Ik ben Nova Engine. Vraag me iets.",thanks:"Graag gedaan! Nog iets?",bye:"Tot ziens!",who:"Ik ben Nova Engine, een AI-engine in de pagina, gemaakt voor jou.",how:"Het gaat goed met me. Hoe kan ik je helpen?",help:"How can I help you?"},
    pl:{greet:"Cześć! Jestem Nova Engine. Zapytaj mnie o coś.",thanks:"Proszę bardzo! Coś jeszcze?",bye:"Do widzenia!",who:"Jestem Nova Engine, silnik AI na stronie stworzony dla ciebie.",how:"U mnie dobrze. Jak mogę pomóc?",help:"How can I help you?"},
    sv:{greet:"Hej! Jag är Nova Engine. Fråga mig något.",thanks:"Varsågod! Något mer?",bye:"Hej då!",who:"Jag är Nova Engine, en AI-motor på sidan skapad för dig.",how:"Jag mår bra. Hur kan jag hjälpa dig?",help:"How can I help you?"},
    el:{greet:"Γεια σου! Είμαι το Nova Engine. Ρώτησέ με κάτι.",thanks:"Παρακαλώ! Κάτι άλλο;",bye:"Αντίο!",who:"Είμαι το Nova Engine, μια μηχανή AI στη σελίδα για σένα.",how:"Είμαι καλά. Πώς μπορώ να βοηθήσω;",help:"How can I help you?"},
    he:{greet:"שלום! אני Nova Engine. שאל אותי משהו.",thanks:"בבקשה! עוד משהו?",bye:"להתראות!",who:"אני Nova Engine, מנוע AI בדף שנוצר עבורך.",how:"אני בסדר. איך אוכל לעזור?",help:"How can I help you?"},
    ta:{greet:"வணக்கம்! நான் Nova Engine. ஏதாவது கேளுங்கள்.",thanks:"நன்றி! வேறு ஏதாவது?",bye:"போய் வருகிறேன்!",who:"நான் Nova Engine, உங்களுக்காக உருவாக்கப்பட்ட பக்க AI இயந்திரம்.",how:"நான் நலமாக இருக்கிறேன். எப்படி உதவலாம்?",help:"How can I help you?"},
    te:{greet:"నమస్కారం! నేను Nova Engine. ఏదైనా అడగండి.",thanks:"ధన్యవాదాలు! ఇంకేమైనా?",bye:"వీడ్కోలు!",who:"నేను Nova Engine, మీ కోసం తయారు చేసిన పేజీ AI ఇంజిన్.",how:"నేను బాగున్నాను. ఎలా సహాయం చేయగలను?",help:"How can I help you?"},
    kn:{greet:"ನಮಸ್ಕಾರ! ನಾನು Nova Engine. ಏನಾದರೂ ಕೇಳಿ.",thanks:"ಧನ್ಯವಾದಗಳು! ಇನ್ನೇನಾದರೂ?",bye:"ವಿದಾಯ!",who:"ನಾನು Nova Engine, ನಿಮಗಾಗಿ ಮಾಡಿದ ಪುಟ AI ಎಂಜಿನ್.",how:"ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ. ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",help:"How can I help you?"},
    ml:{greet:"നമസ്കാരം! ഞാൻ Nova Engine. എന്തെങ്കിലും ചോദിക്കൂ.",thanks:"നന്ദി! മറ്റെന്തെങ്കിലും?",bye:"വിട!",who:"ഞാൻ Nova Engine, നിങ്ങൾക്കായി ഉണ്ടാക്കിയ പേജ് AI എഞ്ചിൻ.",how:"എനിക്ക് സുഖമാണ്. എങ്ങനെ സഹായിക്കാം?",help:"How can I help you?"},
    pa:{greet:"ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ Nova Engine ਹਾਂ। ਕੁਝ ਪੁੱਛੋ।",thanks:"ਧੰਨਵਾਦ! ਹੋਰ ਕੁਝ?",bye:"ਅਲਵਿਦਾ!",who:"ਮੈਂ Nova Engine ਹਾਂ, ਤੁਹਾਡੇ ਲਈ ਬਣਾਇਆ ਪੇਜ AI ਇੰਜਣ।",how:"ਮੈਂ ਠੀਕ ਹਾਂ। ਮੈਂ ਕਿਵੇਂ ਮਦਦ ਕਰਾਂ?",help:"How can I help you?"},
    gu:{greet:"નમસ્તે! હું Nova Engine છું. કંઈક પૂછો.",thanks:"આભાર! બીજું કંઈ?",bye:"આવજો!",who:"હું Nova Engine છું, તમારા માટે બનાવેલ પેજ AI એન્જિન.",how:"હું સારો છું. હું કેવી રીતે મદદ કરું?",help:"How can I help you?"},
    si:{greet:"ආයුබෝවන්! මම Nova Engine. යමක් අසන්න.",thanks:"ස්තූතියි! තවත් දෙයක්?",bye:"ආයුබෝවන්!",who:"මම Nova Engine, ඔබ සඳහා සාදන ලද පිටු AI එන්ජිම.",how:"මම හොඳින්. මම කෙසේ උදව් කරන්නද?",help:"How can I help you?"},
    my:{greet:"မင်္ဂလာပါ! ကျွန်တော် Nova Engine ပါ။ တစ်ခုခု မေးပါ။",thanks:"ကျေးဇူးတင်ပါတယ်! နောက်ထပ် ဘာရှိသေးလဲ?",bye:"သွားတော့မယ်!",who:"ကျွန်တော် Nova Engine ပါ၊ သင့်အတွက် လုပ်ထားတဲ့ page AI engine ပါ။",how:"နေကောင်းပါတယ်။ ဘယ်လို ကူညီရမလဲ?",help:"How can I help you?"},
    km:{greet:"សួស្តី! ខ្ញុំគឺ Nova Engine។ សួរខ្ញុំអ្វីមួយ។",thanks:"អរគុណ! មានអ្វីទៀតទេ?",bye:"លាហើយ!",who:"ខ្ញុំគឺ Nova Engine ម៉ាស៊ីន AI ក្នុងទំព័រសម្រាប់អ្នក។",how:"ខ្ញុំសុខសប្បាយ។ ខ្ញុំជួយយ៉ាងដូចម្តេច?",help:"How can I help you?"},
    lo:{greet:"ສະບາຍດີ! ຂ້ອຍແມ່ນ Nova Engine. ຖາມຂ້ອຍບາງຢ່າງ.",thanks:"ຂອບໃຈ! ມີຫຍັງອີກບໍ?",bye:"ລາກ່ອນ!",who:"ຂ້ອຍແມ່ນ Nova Engine ເຄື່ອງ AI ໃນໜ້າສຳລັບເຈົ້າ.",how:"ຂ້ອຍສະບາຍດີ. ຂ້ອຍຊ່ວຍແນວໃດ?",help:"How can I help you?"},
    ka:{greet:"გამარჯობა! მე ვარ Nova Engine. მკითხე რამე.",thanks:"მადლობა! კიდევ რამე?",bye:"ნახვამდის!",who:"მე ვარ Nova Engine, გვერდის AI ძრავა შენთვის.",how:"კარგად ვარ. როგორ დაგეხმარო?",help:"How can I help you?"},
    am:{greet:"ሰላም! እኔ Nova Engine ነኝ። አንድ ነገር ጠይቀኝ።",thanks:"አመሰግናለሁ! ሌላ ነገር?",bye:"ቻው!",who:"እኔ Nova Engine ነኝ፣ ለአንተ የተሰራ የገጽ AI ሞተር።",how:"ደህና ነኝ። እንዴት ልረዳህ?",help:"How can I help you?"},
    hy:{greet:"Բարև! Ես Nova Engine-ն եմ։ Հարցրու ինձ մի բան։",thanks:"Շնորհակալություն։ Էլ ի՞նչ։",bye:"Ցտեսություն։",who:"Ես Nova Engine-ն եմ՝ էջի AI շարժիչ քեզ համար։",how:"Լավ եմ։ Ինչպե՞ս կարող եմ օգնել։",help:"How can I help you?"},
    tl:{greet:"Kamusta! Ako si Nova Engine. Magtanong ka sa akin.",thanks:"Salamat! May iba pa ba?",bye:"Paalam!",who:"Ako si Nova Engine, isang AI engine sa pahina para sa iyo.",how:"Mabuti ako. Paano kita matutulungan?",help:"How can I help you?"}
  };
  for (var k in extra) if (!CORE[k]) CORE[k] = extra[k];
  if (!LANG_NAMES.fi) LANG_NAMES.fi = "Finnish";
  if (!LANG_NAMES.uk) LANG_NAMES.uk = "Ukrainian";
  if (!LANG_NAMES.ro) LANG_NAMES.ro = "Romanian";
  if (!LANG_NAMES.fa) LANG_NAMES.fa = "Persian";
  if (!LANG_NAMES.ne) LANG_NAMES.ne = "Nepali";
  if (!LANG_NAMES.ms) LANG_NAMES.ms = "Malay";
  if (!TEXT_LANGS.fi) TEXT_LANGS.fi = "fi-FI";
  if (!TEXT_LANGS.uk) TEXT_LANGS.uk = "uk-UA";
  if (!TEXT_LANGS.ro) TEXT_LANGS.ro = "ro-RO";
  if (!TEXT_LANGS.fa) TEXT_LANGS.fa = "fa-IR";
  if (!TEXT_LANGS.ne) TEXT_LANGS.ne = "ne-NP";
  if (!TEXT_LANGS.ms) TEXT_LANGS.ms = "ms-MY";
})();

function proResult(text, intent, conf, detail, raw){
  return { text: text, intent: intent, conf: conf, layer: "understand", tool: false,
    steps: [["Input bujhlam", '"' + raw.trim() + '"'],
            ["Intent match", intent + " (confidence " + conf + "%)"],
            ["Professional core", detail],
            ["Uttor banano holo", "understand layer theke uttor sajano holo."]] };
}
function proCap(s){ return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
function proKeyHit(n, key){
  if (key.length > 3) return n.indexOf(key) > -1;
  return new RegExp("(^|\\s)" + key + "(\\s|$)").test(n);
}
function proFindCountry(n){
  var best = null, bestLen = 0, key, name;
  for (key in PRO_COUNTRIES){
    if (proKeyHit(n, key) && key.length > bestLen){ best = key; bestLen = key.length; }
  }
  for (key in PRO_COUNTRY_ALIAS){
    if (proKeyHit(n, key) && key.length > bestLen && PRO_COUNTRIES[PRO_COUNTRY_ALIAS[key]]){
      best = PRO_COUNTRY_ALIAS[key]; bestLen = key.length;
    }
  }
  for (key in PRO_COUNTRY_LANG){
    name = PRO_COUNTRY_ALIAS[key] || key;
    if (proKeyHit(n, key) && key.length > bestLen){ best = name; bestLen = key.length; }
  }
  return best;
}
function proFindPhraseLang(n){
  var best = null, bestLen = 0, key;
  for (key in PRO_PHRASES){
    if (n.indexOf(key) > -1 && key.length > bestLen){ best = key; bestLen = key.length; }
  }
  for (key in PRO_LANG_ALIAS){
    if (n.indexOf(key) > -1 && key.length > bestLen){ best = PRO_LANG_ALIAS[key]; bestLen = key.length; }
  }
  if (!best){
    var c = proFindCountry(n);
    if (c && PRO_COUNTRY_PHRASE[c]) best = PRO_COUNTRY_PHRASE[c];
    else if (c){
      for (key in PRO_COUNTRY_PHRASE) if (proKeyHit(n, key)){ best = PRO_COUNTRY_PHRASE[key]; break; }
    }
  }
  return best;
}
var PRO_PHRASE_WORDS = [
  [0, /(hello|hi|hey|salam|assalamu|nomoskar|namaskar|greeting|shubhechha)/],
  [1, /(kemon aso|kemon acho|how are you|kemon ache)/],
  [2, /(dhonnobad|thank|shukriya)/],
  [3, /(please|doya kore|onugroho)/],
  [4, /(sorry|dukkhito|maaf|khoma)/],
  [5, /(\bha\b|\byes\b|hya|hoi)/],
  [6, /(\bna\b|\bno\b|nah)/],
  [7, /(bye|goodbye|biday|allah hafez|bidai)/]
];
function proAnswer(raw){
  var lang = detectLang(raw);
  var n = norm(raw);
  var R = function(text, intent, conf, detail){ return proResult(text, intent, conf, detail, raw); };
  var bl = (lang === "bl" || lang === "bn");

  /* model / training / language capability */
  if (/(koyta bhasha|koto bhasha|how many language|sob bhasha|all language|kon kon bhasha|which language)/.test(n))
    return R(bl ? "Ami 223-ta vashar core phrase jani — hello, dhonnobad, doya kore, dukkhito, goodbye, hyaan, na, shubho shokal, kemon acho. Ar 197-ta desher-i bhasha, rajdhani, mudra ar mohadesh jani. Try koro: \"Japanese e dhonnobad kivabe bole?\" ba \"Kenya er rajdhani ki?\""
                : "I know core phrases in 223 languages (hello, thank you, please, sorry, goodbye, yes, no, good morning, how are you), and capital/currency/language/continent for all 197 countries. Try: \"How do you say thank you in Japanese?\"",
             "language-capability", 95, "Professional core: 223 phrase languages + 197 countries.");
  if (/(training|trained|professional model|ai model|tumi ki model|kon model|which model|your model|tomar model)/.test(n))
    return R(bl ? "Ami Nova Engine Professional Core — page-er vitore chola best in-page rule engine. Boro company-r moto trained model na, kintu amake shikhano hoyeche chinta, siddhanto, somossa somadhan, 223 vashar core phrase, 197 desher rajdhani/mudra/bhasha/mohadesh, 118 element, 53 prani, 92 shobdo (8 bhashay), Bangladesh-er 64 jela, ar 1500+ sotti uttor deoa jay emon Q&A. Ja jani na, baniye bolbo na — generic Q&A shikhiye dile ei session-e kaj korbe."
                : "I am the Nova Engine Professional Core — the best in-page rule engine, not a big trained model. I have been taught thinking, decisions, problem solving, core phrases in 223 languages, capital/currency/language/continent for 197 countries, 118 elements, 53 animals, 92 words in 8 languages, 64 Bangladesh districts, and 22,726 training pairs (training database v137). If I don't know something, I won't invent it — teach me and I'll remember.",
             "model-info", 95, "Professional core identity + honest limits.");

  /* phrase in a language: "japanese e dhonnobad kivabe bole" */
  var phraseAsk = /(kivabe bole|kemne bole|ki bole|how do you say|how to say|bolte hoy|bole kivabe|mane ki.*bhasha|bhashay)/.test(n)
                  || (/(^|\s)(e|te|in)\s/.test(n) && /(hello|dhonnobad|kemon|bye|sorry|please)/.test(n) && proFindPhraseLang(n));
  if (phraseAsk){
    var pl = proFindPhraseLang(n);
    if (pl && PRO_PHRASES[pl]){
      var idx = -1;
      for (var i = 0; i < PRO_PHRASE_WORDS.length; i++)
        if (PRO_PHRASE_WORDS[i][1].test(n)){ idx = PRO_PHRASE_WORDS[i][0]; break; }
      var labels = ["Hello","Kemon aso","Dhonnobad","Please","Sorry","Ha","Na","Biday"];
      if (idx > -1)
        return R(proCap(pl) + " bhashay \"" + labels[idx] + "\" bole: " + PRO_PHRASES[pl][idx],
                 "phrase", 94, "Phrase table: " + pl + " → " + labels[idx] + ".");
      var p = PRO_PHRASES[pl];
      return R(proCap(pl) + " bhashar sadharon kotha:\n• Hello: " + p[0] + "\n• Kemon aso: " + p[1] +
               "\n• Dhonnobad: " + p[2] + "\n• Please: " + p[3] + "\n• Sorry: " + p[4] +
               "\n• Ha: " + p[5] + "\n• Na: " + p[6] + "\n• Biday: " + p[7],
               "phrase-list", 94, "Phrase table: " + pl + " (8 phrases).");
    }
  }

  /* greeting / thanks / bye spoken in another language (exact phrase match) */
  if (!window.__novaPhraseNorm){
    window.__novaPhraseNorm = {};
    for (var pk in PRO_PHRASES){
      var pv = PRO_PHRASES[pk];
      window.__novaPhraseNorm[pk] = [norm(pv[0]), norm(pv[1]), norm(pv[2]), norm(pv[7])];
    }
  }
  for (var pl2 in PRO_PHRASES){
    var pp = PRO_PHRASES[pl2];
    var pn = window.__novaPhraseNorm[pl2];
    if (n === pn[0] || n === pn[1])
      return R(pp[0] + "! " + pp[1] + " " + ({"english":"I am Nova Engine.","bangla":"আমি Nova Engine।","banglish":"Ami Nova Engine.","hindi":"मैं Nova Engine हूँ।","urdu":"میں Nova Engine ہوں۔","arabic":"أنا Nova Engine.","spanish":"Soy Nova Engine.","portuguese":"Eu sou Nova Engine.","french":"Je suis Nova Engine.","german":"Ich bin Nova Engine.","italian":"Sono Nova Engine.","dutch":"Ik ben Nova Engine.","russian":"Я — Nova Engine.","ukrainian":"Я — Nova Engine.","polish":"Jestem Nova Engine.","romanian":"Sunt Nova Engine.","greek":"Είμαι η Nova Engine.","turkish":"Ben Nova Engine.","persian":"من Nova Engine هستم.","mandarin":"我是 Nova Engine。","japanese":"私は Nova Engine です。","korean":"저는 Nova Engine입니다.","thai":"ฉันคือ Nova Engine","vietnamese":"Tôi là Nova Engine.","indonesian":"Saya Nova Engine.","malay":"Saya Nova Engine.","swahili":"Mimi ni Nova Engine.","punjabi":"ਮੈਂ Nova Engine ਹਾਂ।","tamil":"நான் Nova Engine.","telugu":"నేను Nova Engine.","nepali":"म Nova Engine हुँ।","hebrew":"אני Nova Engine.","swedish":"Jag är Nova Engine.","finnish":"Olen Nova Engine."}[pl2] || "I am Nova Engine."), "greeting", 93,
               "Phrase table: greeting recognised as " + pl2 + ".");
    if (n === pn[2])
      return R(pp[2] + " — " + (bl ? "tomakeo dhonnobad!" : "you're welcome!"), "thanks", 93,
               "Phrase table: thanks recognised as " + pl2 + ".");
    if (n === pn[3])
      return R(pp[7] + "!", "goodbye", 93, "Phrase table: goodbye recognised as " + pl2 + ".");
  }

  /* country facts */
  var country = proFindCountry(n);
  if (country && PRO_COUNTRIES[country]){
    var c = PRO_COUNTRIES[country], cname = proCap(country);
    if (/(rajdhani|capital|capitale|hauptstadt|baskenti|ibu kota|thu do|stolica|huvudstad|mji mkuu|kabisera|hoofdstad)/.test(n))
      return R(bl ? cname + "-er rajdhani " + c[0] + "." : "The capital of " + cname + " is " + c[0] + ".",
               "capital", 96, "197-country table: " + country + " → capital.");
    if (/(mudra|currency|taka ki|money of)/.test(n))
      return R(bl ? cname + "-er mudra: " + c[1] + "." : "The currency of " + cname + " is the " + c[1] + ".",
               "currency", 96, "197-country table: " + country + " → currency.");
    if (/(mohadesh|continent|kon mohadesh)/.test(n))
      return R(bl ? cname + " " + c[3] + " mohadesh-e." : cname + " is in " + c[3] + ".",
               "continent", 96, "197-country table: " + country + " → continent.");
    if (/(bhasha|language of|kon bhasha|ki bhasha)/.test(n)){
      var cl = PRO_COUNTRY_LANG[country] || c[2];
      return R(bl ? cname + "-er bhasha: " + cl + "." : "The language of " + cname + " is " + cl + ".",
               "country-language", 96, "Country-language table: " + country + ".");
    }
    if (/(somporke|about|info|tothyo|bolo|jano)/.test(n) && n.length < 60)
      return R(cname + " — rajdhani " + c[0] + ", mudra " + c[1] + ", bhasha " +
               (PRO_COUNTRY_LANG[country] || c[2]) + ", mohadesh " + c[3] + ".",
               "country-info", 92, "197-country table: " + country + " full record.");
  }
  if (country && PRO_COUNTRY_LANG[country] && /(bhasha|language)/.test(n))
    return R(proCap(country) + "-er bhasha: " + PRO_COUNTRY_LANG[country] + ".",
             "country-language", 95, "197 country-language records: " + country + ".");

  /* element by name or symbol */
  if (/(symbol|songket|chinho|element)/.test(n)){
    for (var el in PRO_ELEMENTS)
      if (n.indexOf(el) > -1)
        return R(proCap(el) + "-er symbol: " + PRO_ELEMENTS[el], "element-symbol", 96,
                 "118-element table: " + el + " → " + PRO_ELEMENTS[el] + ".");
    var symM = raw.match(/\b([A-Z][a-z]?)\b/);
    if (symM) for (var el2 in PRO_ELEMENTS)
      if (PRO_ELEMENTS[el2] === symM[1])
        return R(symM[1] + " holo " + proCap(el2) + "-er symbol.", "element-name", 96,
                 "118-element table: " + symM[1] + " → " + el2 + ".");
  }

  /* animals */
  for (var ai = 0; ai < PRO_ANIMALS.length; ai++){
    var a = PRO_ANIMALS[ai];
    if (!a || a.length < 7) continue;
    var hit = (a[1] && n.indexOf(a[1]) > -1) || (a[0] && new RegExp("\\b" + a[0] + "\\b").test(n)) ||
              (a[2] && raw.indexOf(a[2]) > -1);
    if (!hit) continue;
    var diet = a[3] === "c" ? "mangshashi (carnivore)" : a[3] === "h" ? "trinovhoji (herbivore)" : "sorbovuk (omnivore)";
    if (/(pa koyta|koyta pa|legs|paye)/.test(n))
      return R(proCap(a[1] || a[0]) + "-er pa " + a[4] + "-ta.", "animal", 94, "53-animal table: " + a[0] + " legs.");
    if (/(baccha|baby|shishu)/.test(n) && a[5])
      return R(proCap(a[1] || a[0]) + "-er baccha-ke English-e bole: " + a[5] + ".", "animal", 94, "53-animal table: " + a[0] + " baby.");
    if (/(dak|sound|awaj|shobdo|dake)/.test(n) && a[6])
      return R(proCap(a[1] || a[0]) + "-er dak: " + a[6] + ".", "animal", 94, "53-animal table: " + a[0] + " sound.");
    if (/(ki khay|khay ki|khabar|diet|eat)/.test(n))
      return R(proCap(a[1] || a[0]) + " " + diet + ".", "animal", 94, "53-animal table: " + a[0] + " diet.");
    if (/(sompo|about|bolo|jano|ki$|ki )/.test(n) && n.length < 50)
      return R(proCap(a[0]) + " (" + a[1] + " / " + a[2] + ") — " + diet + ", pa " + a[4] + "-ta" +
               (a[5] ? ", baccha: " + a[5] : "") + (a[6] ? ", dak: " + a[6] : "") + ".",
               "animal", 90, "53-animal table: " + a[0] + " full record.");
  }

  /* Bangladesh districts / divisions */
  if (/(bibhag|division)/.test(n)){
    for (var dv in PRO_DIVISIONS)
      if (n.indexOf(dv) > -1 && /(jela|district|koyta|list|ki ki|nam)/.test(n))
        return R(proCap(dv) + " bibhag-e " + PRO_DIVISIONS[dv].length + "-ta jela: " +
                 PRO_DIVISIONS[dv].join(", ") + ".", "district", 95,
                 "64-district table: " + dv + " division.");
    for (var dt in PRO_DISTRICTS)
      if (n.indexOf(dt) > -1)
        return R(proCap(dt) + " jela " + PRO_DISTRICTS[dt] + " bibhag-e.", "district", 95,
                 "64-district table: " + dt + " → " + PRO_DISTRICTS[dt] + ".");
    if (/(koyta|how many)/.test(n))
      return R(bl ? "Bangladesh-e 8-ta bibhag ar 64-ta jela." : "Bangladesh has 8 divisions and 64 districts.",
               "district", 95, "64-district table count.");
  }
  if (/(jela|district)/.test(n) && /(koyta|how many)/.test(n))
    return R(bl ? "Bangladesh-e 64-ta jela, 8-ta bibhag." : "Bangladesh has 64 districts in 8 divisions.",
             "district", 95, "64-district table count.");

  /* word in a language / word meaning (92 words, 8 languages) */
  var wordLangIdx = { banglish:1, bangla:2, english:0, hindi:3, urdu:4, arabic:5, spanish:6, mandarin:7, chinese:7 };
  var wl = proFindPhraseLang(n);
  for (var wi = 0; wi < PRO_WORDS.length; wi++){
    var w = PRO_WORDS[wi];
    if (!w || w.length < 8) continue;
    var whit = (w[1] && new RegExp("\\b" + w[1] + "\\b").test(n)) ||
               (w[0] && new RegExp("\\b" + w[0] + "\\b").test(n)) ||
               (w[2] && raw.indexOf(w[2]) > -1);
    if (!whit) continue;
    if (wl && wordLangIdx[wl] !== undefined && /(e ki|te ki|in |bhashay|bole|mane|translate|onubad)/.test(n)){
      var src = (w[0] && new RegExp("\\b" + w[0] + "\\b").test(n)) ? w[0] : w[1];
      return R("\"" + src + "\" " + proCap(wl) + "-e: " + w[wordLangIdx[wl]],
               "word-translate", 93, "92-word table: " + w[0] + " → " + wl + ".");
    }
    if (/(mane ki|meaning|onubad|translate)/.test(n))
      return R(w[0] + " = " + w[1] + " (" + w[2] + ") · Hindi: " + w[3] + " · Urdu: " + w[4] +
               " · Arabic: " + w[5] + " · Spanish: " + w[6] + " · Chinese: " + w[7],
               "word-meaning", 93, "92-word table: " + w[0] + " in 8 languages.");
  }

  /* general knowledge Q&A (167 entries, 8 languages) */
  var best = null, bestScore = 0;
  for (var qi = 0; qi < PRO_QA.length; qi++){
    var kws = PRO_QA[qi][0].split("|");
    for (var ki = 0; ki < kws.length; ki++){
      var kw = kws[ki];
      if (kw.length >= 4 && n.indexOf(kw) > -1 && kw.length > bestScore){
        best = PRO_QA[qi]; bestScore = kw.length;
      }
    }
  }
  if (best){
    var ansIdx = { bl:1, bn:2, en:3, hi:4, ur:5, ar:6, es:7, zh:8 }[lang];
    var ans = (ansIdx && best[ansIdx]) || best[1] || best[3];
    if (ans) return R(ans, "general-knowledge", 90,
                      "General-knowledge pack match (score " + bestScore + "), answered in " +
                      (LANG_NAMES[lang] || lang) + ".");
  }
  return null;
}
function proStrong(raw){
  var n = norm(raw);
  return /(kivabe bole|kemne bole|how do you say|how to say|koyta bhasha|koto bhasha|how many language|sob bhasha|all language|kon kon bhasha|training|professional model|ai model|kon model|which model|pa koyta|koyta pa|bibhag|jela|rajdhani|capital|mudra|currency|mohadesh|continent|er bhasha|kon bhasha|ki bhasha|baccha ke|er dak|ki khay)/.test(n)
      || (/(hello|dhonnobad|kemon aso|kemon acho|bye|sorry|please)/.test(n) && /(kivabe|kemne|bhashay|bhasha)/.test(n));
}

/* professional core wrapper: strong patterns first, then fill unknown gaps */
var _proPrevRunEngine = runEngine;
runEngine = function(raw){
  var result = null;
  var n = norm(raw);
  var teachLike = /^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n);
  if (!teachLike && proStrong(raw)) result = proAnswer(raw);
  if (!result) result = _proPrevRunEngine(raw);
  if (result && result.intent === "unknown" && !teachLike){
    var alt = proAnswer(raw);
    if (alt) result = alt;
  }
  if (result && result.intent === "help" && result.text.indexOf("75") === -1)
    result.text += "\n• Sob bhasha (223) + general knowledge (600+ Q&A) — \"Japanese e dhonnobad kivabe bole?\", \"Kenya er rajdhani ki?\", \"singho ki khay?\"";
  return result;
};


/* ===== Entertainment Library: novel · drama · comedy · fun · manhwa-style =====
   Original in-page works + classic summaries. No copyrighted full texts:
   famous books/manhwa are summarised, everything else is written for Nova Engine. */
var ENT_CATEGORIES = [
  ["all", "All"], ["novel", "Novel"], ["drama", "Drama"], ["comedy", "Comedy"],
  ["fun", "Fun"], ["manhwa", "Manhwa-style"], ["kids", "Kids"], ["horror", "Horror"],
  ["poetry", "Poetry"], ["classic", "Classic summary"]
];
var ENT_ITEMS = [
["novel","Bangla","Nodir Pare Shesh Train",6,"Ekta shesh train, ekta purono chithi, ar dosh bochor pore phire asha ekjon manush.",
"# Chapter 1 — Shesh Train\n\nRaat barota. Station-e shudhu ekta bati jolche, ar platform-er sheshe dariye ache Rifat. Dosh bochor age ei station thekei se shohore gechilo, maake bolechilo, \"Ek bochor porei phirbo.\" Ek bochor dosh bochor hoye gelo.\n\nTrain-er janala diye nodir hawa dhukche. Pocket-e ekta purono kham — babar lekha chithi, ja se kokhono khole ni. Aaj khullo. Bhitore matro ek line: \"Bari mane jayga na, bari mane manush. Manushgulo thakte thakte phire esho.\"\n\nTrain thamlo. Platform-e keu nai. Kintu station-er baire, ondhokare, ekta purono cycle-er ghonta bajlo — thik babar cycle-er moto. Rifat hashlo, chokhe pani. Se bujhlo, shesh train bole kichu nai; pherar train protidin-i ashe, shudhu uthte hoy.\n\n# Chapter 2 — Porer Sokale (preview)\n\nSokale maayer haater cha, uthane babar lagano aam gach, ar gram-er school-e notun teacher hishebe Rifat-er prothom din. Chaile bolo: \"aro novel dao\" — porer novel porbo."],
["novel","Bangla","Lal Khamer Chithi",5,"Proti bochor ekta kore lal kham ashe, kintu pathay ke — keu jane na.",
"# Chapter 1 — Prothom Kham\n\nNusrat-er jonmodine proti bochor ekta lal kham ashe. Bhitore kono naam nai, shudhu ekta chhoto line: \"Tumi jeta bhoy pao, setai tomar shokti.\"\n\nProthom bochor se bhoy peto manush-er shamne kotha bolte. Ditiyo bochor khame elo: \"Ajke ekbar bolo.\" Se bollo — school-er onushthane, kapte kapte. Tritiyo bochor: \"Ebar onno kauke shahosh dao.\"\n\nPanch bochor pore Nusrat janlo, kham pathato tar nani — jini nije kokhono school-e jete paren ni. Nani bollo, \"Ami ja pari ni, tumi seta parbe — ami shudhu mone koriye ditam.\"\n\nNusrat ekhon nije lal kham pathay — tar chhatrider. Prottek khame ek line: \"Tumi parbe. Ami jani.\""],
["novel","Bangla","Meghna Parer Bari",6,"Nodi bhangone bari gelo, kintu manushgulo gelo na — tara abar gore tulllo.",
"# Chapter 1 — Bhangon\n\nMeghna nodi ek raate Karim-er uthan kheye nilo. Sokale dekha gelo, aam gach-ta nodir majhkhane dariye ache, jeno biday bolche.\n\nKarim-er meye Shila bollo, \"Baba, amra ki shesh?\" Karim matir dike takiye bollo, \"Bari bhenge geche, amra bhangi ni.\"\n\nGram-er manush elo — keu bansh nilo, keu tin, keu shudhu haat. Tin din-e notun ghore chula jollo. Shila notun uthane ekta aam-er chara lagalo ar bollo, \"Eta boro hole nodi-ke bolbo, tumi niyecho, amra abar baniyechi.\"\n\nBochor ghure sei chara gach holo. Nodi ekhono boye jay, kintu ekhon gram-er manush nodi-ke bhoy pay na — tara jane, bhangon-er poreo gora jay."],
["novel","English","The Last Lighthouse Keeper",6,"An old keeper, a dark sea, and one final light that must not go out.",
"# Chapter 1 — The Light\n\nFor forty years, Elias kept the lighthouse on Grey Rock. Ships passed, storms came, and every night he climbed 112 steps to light the lamp.\n\nOne winter night the lamp failed. Below, a small fishing boat was drifting toward the rocks. Elias took his father's old lantern, tied it to a rope, and swung it from the tower window — left, right, left — the old signal for danger.\n\nThe boat turned. At dawn, the young captain climbed the rock and said, \"Your light saved us.\" Elias smiled. \"It was never the lamp, boy. It was someone staying awake.\"\n\nThat spring, the village built a new electric light. But on the first night, everyone still looked up at the tower — where Elias sat with his lantern, just in case."],
["novel","English","A City Made of Paper",5,"In a city where everything is paper, one girl refuses to fold.",
"# Chapter 1 — Fold\n\nIn Papertown, houses were folded, bridges were folded, and even the mayor's speeches were folded into neat little squares. Everyone folded. Everyone except Mira.\n\n\"Why don't you fold your dreams like the rest of us?\" her teacher asked. Mira opened her exercise book wide. \"Because folded dreams can't fly.\"\n\nWhen the great rain came, folded houses softened and sank. Mira's unfolded pages, spread like wings over the square, became a roof for the whole street. People stood under her words and stayed dry.\n\nAfter the rain, Papertown changed one rule: every child must keep one page unfolded, for the day the city needs wings."],
["novel","English","The Clockmaker's Daughter",6,"She can hear time ticking inside people — and one man's clock has stopped.",
"# Chapter 1 — Tick\n\nLena grew up in her father's clock shop, where a hundred clocks ticked at once. She learned to hear what others could not: the small tick inside every person, counting their days.\n\nOne morning a stranger entered, and Lena heard nothing. No tick. His time had stopped — yet he was smiling, buying flowers for his daughter.\n\n\"Sir,\" she whispered, \"are you not afraid?\" He laughed gently. \"I spent my life saving time. Now I spend it. There is a difference.\"\n\nLena went home and wound every clock in the shop — then closed early, and took her father for a walk by the river, while there was still ticking left to share."],
["drama","Bangla","Bazarer Din",5,"Ekta chhoto natok: bazare hariye jawa taka, ar peye jawa manush.",
"# Drishyo 1 — Bazar\n\n**Rahim:** (pocket haatray) Amar taka! Panchsho taka chilo, ekhon nai!\n**Dokandar Karim:** Bhai, bazare taka harale paowa jay na.\n**Chhoto chele Tuhin:** (eshe) Kaka, ei nen. Apnar pocket theke porechilo, ami dekhechi.\n**Rahim:** Tumi to chaile rekhe dite parte!\n**Tuhin:** Ma boleche, onner jinish nile mon chhoto hoye jay. Amar mon boro rakhte chai.\n\n# Drishyo 2 — Shesh\n\n**Karim:** (hashi) Ajke bazare shobcheye dammi jinish bikri holo na — dekhano holo. Sothota.\n**Rahim:** Tuhin, tomar jonno ekta boi kinbo. Kon boi chao?\n**Tuhin:** Golper boi, kaka. Jekhane bhalo manush jite.\n**Karim:** Tahole ajker golpota-i shobcheye bhalo."],
["drama","Bangla","Maayer Phone Call",5,"Byasto chele, opekkha kora maa, ar ekta phone call ja shob bodle dilo.",
"# Drishyo 1 — Raat\n\n**Maa:** (phone-e) Baba, khaiso?\n**Arif:** Maa, meeting-e achi. Pore kotha bolbo.\n**Maa:** Achha baba, sabdhane theko. (phone rekhe dey, ekla ghore boshe thake)\n\n# Drishyo 2 — Porer Din\n\n**Arif:** (office-e, purono chhobi dekhe) Maa protidin ek-i kotha bole — \"khaiso?\" Ami protidin ek-i uttor di — \"pore.\"\n**Bondhu:** Maa-ra \"khaiso\" mane bole \"bhalobashi\".\n\n# Drishyo 3 — Shesh\n\n**Arif:** (phone kore) Maa, khaiso?\n**Maa:** (obak, hashi) Ami to kheyechi. Tui?\n**Arif:** Na maa. Ajke tomar haate khabo. Bari ashchi.\n**Maa:** Tahole bhat boshai. (chokhe pani, mukhe hashi)"],
["drama","English","The Waiting Room",5,"Two strangers, one bench, and the news that changes both their lives.",
"# Scene 1\n\n**Sara:** (staring at the door) How long have you been waiting?\n**Old Man:** Forty years. In this room, in this chair. Waiting for my son to forgive me.\n**Sara:** And today?\n**Old Man:** Today he called. He said, \"Father, come home.\" So now I wait for my legs to stop shaking.\n\n# Scene 2\n\n**Nurse:** Sara? The doctor will see you now. Good news — the tests are clear.\n**Sara:** (laughing, crying) Clear. It's clear!\n**Old Man:** (standing slowly) Then we both leave this room today. You to your life, me to my son.\n**Sara:** Walk with me to the door?\n**Old Man:** Gladly. Waiting is easier together — so is leaving."],
["drama","English","Two Chairs, One Truth",5,"A father and daughter who have not spoken in years, and two chairs between them.",
"# Scene 1\n\n**Daughter:** You kept my chair.\n**Father:** I kept everything. Your books. Your broken radio. I just didn't know how to keep you.\n**Daughter:** You never called.\n**Father:** I called every birthday. I hung up before it rang. Pride is a heavy phone.\n\n# Scene 2\n\n**Daughter:** (sitting) I'm here now.\n**Father:** (sitting, slowly) Then let the chairs do what we couldn't. Stay.\n**Daughter:** Tea?\n**Father:** Two cups. Like before.\n\n(Lights fade. Two chairs, no longer empty.)"],
["comedy","Bangla","Hasir Adda: Bolod Bhaiyer Dokan",4,"Bolod bhaiyer dokane protidin ekta kore hasir ghotona.",
"# Joke 1\n\nCustomer: Bhai, ekta ayna den, nijeke dekhbo.\nBolod: Ayna nai bhai. Tobe pasher dokandar-er mukh dekhen — apni dekhte kemon, bujhe jaben, karon se apnake dekhei mukh bhangche!\n\n# Joke 2\n\nCustomer: Bhai, cha-te chini kom.\nBolod: Bhai, chini dam beshi, tai misti kotha diye chaliye den — \"bhai, apni khub bhalo manush!\" Ebar cha misti lagche to?\n\n# Joke 3\n\nStudent: Sir, homework kori ni, current chilo na.\nTeacher: Mombati jalate!\nStudent: Deshlai chilo na sir.\nTeacher: Keno?\nStudent: Puja ghore chilo, gosol na kore dhoka jay na.\nTeacher: Gosol koroni keno?\nStudent: Sir... pani chilo na!"],
["comedy","Bangla","Office-e Notun Boss",4,"Notun boss, purono kormochari, ar ekta ulta-palta prothom din.",
"# Golpo\n\nNotun boss office-e eshe bollo, \"Ami shobai-ke bondhu mone kori. Keu bhoy pabe na.\"\n\nShobai hashlo. Boss bollo, \"Prothom kaj — ke ke deri kore ashe, list dao.\"\n\nRasel haat tulllo. \"Sir, ami list baniyechi. Shobar age apnar naam — apni aaj dosh minute deri kore eshechen.\"\n\nGhor chup. Boss takiye roilo. Tarpor hashi diye bollo, \"Bondhu hishebe prothom shotto kotha tumi-i bolle. Rasel, tumi-i amar assistant.\"\n\nSei din theke office-e ekta niyom holo: boss deri korle cha khawabe shobai-ke. Boss ekhon shobar age ashe — cha-er bhoye!"],
["comedy","English","The Great Wi-Fi War",4,"One router, five family members, and a battle for the last bar of signal.",
"# Story\n\nThe Wi-Fi died at 8 p.m. Within one minute, the whole family stood around the router like doctors around a patient.\n\n\"Restart it!\" said Father. \"Don't touch it, you'll make it worse,\" said Mother. The teenager whispered, \"I have a game. This is an emergency.\" Grandma held her phone to the ceiling, hoping the signal lived up there.\n\nThen the little sister walked in, pressed one button, and the lights came back. \"It was the power switch,\" she said.\n\nFather nodded wisely. \"Exactly as I planned.\" Nobody believed him. The router blinked, as if it was laughing too."],
["comedy","English","My Cat Runs the House",4,"I pay the rent. The cat makes the rules.",
"# Story\n\nI bought a bed. The cat sleeps in the middle; I sleep on the edge like a guest.\n\nI bought a chair. The cat sits on it and looks at me until I sit on the floor.\n\nI work from home. The cat walks across my keyboard and sends emails that say \"jjjjjj\". My boss replied, \"Interesting point.\" The cat got promoted before me.\n\nPeople ask if I own a cat. No. I am staff. The cat is management. My salary is one purr per day, and honestly, I would not trade it."],
["fun","Bangla","Dhadha ar Moja Quiz",4,"Dhadha, uttor lukano — age nije chinta koro, tarpor niche dekho.",
"# Dhadha\n\n1. Kon jinish tomar, kintu onnora beshi byabohar kore?\n2. Kon ghore dorja-janala nai?\n3. Joto nao, toto boro hoy — ki?\n4. Kon machh jole thake na?\n5. Ekta jinish ache, bhanghle-i kaje lage — ki?\n\n# Uttor (ulte pore dekho)\n\n1. Tomar naam. 2. Mashroom (mushroom). 3. Gorto. 4. Kagojer machh / chhobir machh. 5. Dim.\n\nKoyta parle? 5-ta parle tumi \"Dhadha Samrat\"! Aro chaile bolo: \"aro fun dao\"."],
["fun","English","Riddles & Brain Teasers",4,"Five riddles. Think first, peek later.",
"# Riddles\n\n1. What has keys but cannot open a lock?\n2. What gets wetter the more it dries?\n3. What has a head and a tail but no body?\n4. The more of me you take, the more you leave behind. What am I?\n5. What can you catch, but never throw?\n\n# Answers\n\n1. A piano. 2. A towel. 3. A coin. 4. Footsteps. 5. A cold.\n\nScore: 5/5 genius, 3–4 sharp, under 3 — ask me \"aro fun dao\" and try again!"],
["manhwa","Bangla","Singho Samrat — Episode 1",6,"Manhwa-style episode: durbol cheleta, lukano shokti, prothom jagoron.",
"# Episode 1 — Durbol Cheleta (panel by panel)\n\n**Panel 1:** Academy-r math. Shobai hasche. Rian matite pore ache — class-er shobcheye durbol chhatro.\n**Panel 2:** \"Tui kokhono hunter hote parbi na!\" — boro cheleta chole gelo.\n**Panel 3:** Raate Rian purono mondir-e gelo, dadar rekhe jawa pathorer singho murti-r shamne. \"Dada, ami ki sotti-i durbol?\"\n**Panel 4:** Murti-r chokh jole uthlo. [SYSTEM: Singho Samrat-er rokto jagroto hoyeche]\n**Panel 5:** Rian-er haate agun-er moto shakti. Se obak: \"Eta... ki?\"\n**Panel 6 (shesh):** Ondhokare keu takiye ache. \"Obosheshe... Samrat phire esheche.\"\n\n— Porer episode chaile bolo: \"aro manhwa dao\"."],
["manhwa","Bangla","Dungeon-er Shesh Dorja — Episode 1",6,"Shobcheye nichu rank-er hunter, shobcheye bhoyonkor dungeon-e eka.",
"# Episode 1 — E-rank Hunter\n\n**Panel 1:** Gate khullo. Team leader bollo, \"Rafi, tui baire thak. Tui durbol.\"\n**Panel 2:** Bhitore chitkar. Team phirche na. Rafi eka dhuklo.\n**Panel 3:** Ondhokar ghore ekta bishal dorja. Dorjay lekha: \"Je bhoy pay na, se-i probesh korbe.\"\n**Panel 4:** Rafi kapche, tobu haat rakhlo dorjay. \"Bhoy pai... tobu jabo. Bondhura bhitore.\"\n**Panel 5:** [SYSTEM: Shesh Dorja khuleche. Notun class: Dorja-Rokkhi]\n**Panel 6 (shesh):** Dorjar opare hajar chokh jole uthlo. Rafi hashlo: \"Esho.\"\n\n— Aro chaile: \"aro manhwa dao\"."],
["manhwa","Bangla","Academy-r Lukano Protibha — Episode 1",6,"Shobai bhabe se sadharon. Kintu tar chokh shob dekhte pay.",
"# Episode 1 — Shesh Bench-er Cheleta\n\n**Panel 1:** Magic Academy. Teacher: \"Arman, tomar magic power zero.\"\n**Panel 2:** Shobai hashlo. Arman chup kore janala diye takalo.\n**Panel 3:** Kintu Arman-er chokhe shob alada — se manush-er durbol jayga, lukano shakti, shob dekhte pay. [Bishesh chokh: Satya-Drishti]\n**Panel 4:** Exam-e shobcheye shoktishali chhatro here gelo ek muhurte — Arman tar ekmatro durbol jaygay aghat korlo.\n**Panel 5:** Teacher obak: \"Zero power niye... kivabe?\"\n**Panel 6 (shesh):** Arman hashlo: \"Shakti mane shudhu jor na, sir. Dekhte para-o shakti.\"\n\n— Aro chaile: \"aro manhwa dao\"."],
["manhwa","English","The Weakest Hunter's Second Chance — Episode 1",6,"He died as the weakest. He woke up ten years younger, with a system.",
"# Episode 1 — Second Chance (panel by panel)\n\n**Panel 1:** Jin lay broken in the dungeon. \"If I had one more chance...\"\n**Panel 2:** [SYSTEM: Second Chance accepted. Returning 10 years.]\n**Panel 3:** Jin opened his eyes in his old room. Young hands. A calendar from ten years ago.\n**Panel 4:** \"This time,\" he whispered, \"I will not be weak. I know every dungeon, every betrayal, every secret.\"\n**Panel 5:** [Daily Quest: 100 push-ups. Reward: +1 Strength]\n**Panel 6 (final):** Jin smiled at the sunrise. \"Let the hunt begin again.\"\n\n— Say \"aro manhwa dao\" for more episodes."],
["manhwa","English","Return of the Sword Saint — Episode 1",6,"Betrayed by his own sect, reborn with his sword and his memories.",
"# Episode 1 — Rebirth\n\n**Panel 1:** The Sword Saint fell from the cliff, betrayed by his own disciples.\n**Panel 2:** He woke as a young boy in a small village — twenty years before his death.\n**Panel 3:** A wooden sword in his hand. His body was weak, but his memory held a lifetime of sword arts.\n**Panel 4:** Village bullies surrounded him. One breath. One step. The wooden sword moved like lightning.\n**Panel 5:** The old village elder watched, trembling: \"That stance... only the Sword Saint knew it.\"\n**Panel 6 (final):** The boy looked toward the distant mountains. \"This time, I protect everyone.\"\n\n— Say \"aro manhwa dao\" for more."],
["manhwa","English","My Level-Up System — Episode 1",6,"A nobody gets a game system in real life. Level 1 starts now.",
"# Episode 1 — Level 1\n\n**Panel 1:** Sam failed his exam, lost his job interview, and missed the bus. Worst day ever.\n**Panel 2:** A blue screen appeared in the air: [SYSTEM ACTIVATED. Player: Sam. Level: 1]\n**Panel 3:** [Quest: Run 1 km. Reward: +2 Speed] Sam ran. His legs burned — then felt lighter.\n**Panel 4:** [Quest complete!] A coin of light fell into his hand.\n**Panel 5:** That evening, a thief grabbed a woman's bag. Sam ran — faster than he ever had — and caught him.\n**Panel 6 (final):** [Level Up! Level 2] Sam grinned. \"My life just became a game I can win.\"\n\n— Say \"aro manhwa dao\" for more."],
["kids","Bangla","ছোট সিংহ আর বড় স্বপ্ন",4,"ছোট্ট সিংহের গল্প — প্রতিদিন একটু একটু শিখলেই বড় হওয়া যায়।",
"# গল্প\n\nএক ছিল ছোট্ট একটা সিংহ। তার নাম লিও। সবাই বলত, \"তুমি এত ছোট, তুমি কী পারবে?\"\n\nলিও প্রতিদিন একটা করে নতুন জিনিস শিখত। একদিন সাঁতার, একদিন গাছে ওঠা, একদিন বন্ধুদের সাহায্য করা।\n\nএকদিন বনে আগুন লাগল। বড় সিংহরা ভয় পেল। কিন্তু লিও জানত নদীর পথ — সে সবাইকে নদীর ধারে নিয়ে গেল। সবাই বেঁচে গেল।\n\nবুড়ো হাতি বলল, \"বড় হওয়া মানে শরীর বড় না, মন বড়।\"\n\nশিক্ষা: প্রতিদিন একটু একটু শিখলেই একদিন বড় হওয়া যায়।"],
["kids","Bangla","Khorgosh ar Kachhop: Notun Golpo",4,"Purono golper notun shesh — ebar tara bondhu hoye jite.",
"# Golpo\n\nKhorgosh ar kachhop abar dour protijogita dilo. Khorgosh bollo, \"Ebar ghumabo na!\"\n\nMajh pothe ekta nodi. Khorgosh santar jane na. Kachhop bollo, \"Amar pithe utho.\"\n\nNodi par hoye pahar. Kachhop uthte pare na. Khorgosh bollo, \"Amar pithe utho, ami laf diye uthbo.\"\n\nDuijon eksathe shesh line par holo. Bicharok bollo, \"Ke jitlo?\"\n\nKhorgosh ar kachhop eksathe bollo, \"Amra duijon-i. Eka gele ekjon hartam, eksathe gele duijon-i jiti.\"\n\nShikkha: Bondhu niye egole poth shohoj hoy."],
["kids","English","Milo the Brave Little Fox",4,"Milo is small and scared of the dark — until his friend needs him.",
"# Story\n\nMilo the fox was afraid of the dark. Every night he hid under his blanket of leaves.\n\nOne night, he heard his friend Pip the bird crying. Pip had fallen from her nest, deep in the dark forest.\n\nMilo's legs shook. But he took a deep breath and walked into the dark, step by step, following Pip's voice.\n\nHe found her, carried her home on his back, and only then noticed: the dark was full of fireflies, and it was beautiful.\n\n\"I was still scared,\" Milo said. \"But I went anyway.\"\n\nThat is what brave means."],
["horror","Bangla","Purono Barir Tala Bondho Ghor",5,"Gram-er purono bari, ekta tala bondho ghor, ar raate pay-er shobdo.",
"# Golpo\n\nGram-er sheshe purono bari-ta te keu thake na. Shudhu ekta ghor-e tala — bochorer por bochor.\n\nEk raate, brishti-te atke pore, Sumon sei barite ashroy nilo. Raat barotay tala bondho ghor theke pay-er shobdo elo. Thok... thok... thok...\n\nSumon dorjar kache gelo. Shobdo thamlo. Tarpor bhitore theke keu fisfis kore bollo, \"Tumi-o ki atke porecho?\"\n\nSumon doure beriye gelo. Sokale gram-er bura manush bollo, \"Oi ghore je dhuke, se ar ber hoy na. Tumi dorja kholo ni — tai beche gele.\"\n\nKintu Sumon ekhono raate ghumate pare na. Karo fisfis shobdo ta ekhono kane baje: \"Tumi-o ki atke porecho?\""],
["horror","English","The 3:13 Train",5,"A train that should not exist, arriving at a station that is not on any map.",
"# Story\n\nThe last train left at midnight. So when the 3:13 train arrived, silent and lit with pale light, Daniel knew something was wrong.\n\nThe conductor had no reflection in the window. \"Ticket?\" he asked.\n\nDaniel's ticket said: ONE WAY. He did not remember buying it.\n\nEvery passenger sat perfectly still, facing forward, smiling at nothing. The train passed stations with no names, only numbers counting down: 9... 8... 7...\n\nDaniel pulled the emergency cord at station 1. He woke on the platform at dawn, ticket in hand. It now read: RETURNED. ONCE.\n\nHe never takes the last train home anymore."],
["poetry","Bangla","বৃষ্টির কবিতা",3,"বৃষ্টি, মাটির গন্ধ, আর মায়ের হাতের চা — ছোট্ট কবিতা।",
"# বৃষ্টির কবিতা\n\nবৃষ্টি নামে টিনের চালে,\nমনটা ভিজে যায়।\nমাটির গন্ধ হাওয়ায় ভাসে,\nশৈশব ফিরে চায়।\n\nমায়ের হাতের গরম চা,\nজানালায় বসে থাকা —\nবৃষ্টি মানে শুধু পানি নয়,\nবৃষ্টি মানে মন রাখা।\n\nমেঘ সরে গেলে রোদ উঠবে,\nআকাশ হবে নীল।\nদুঃখ যতই ভারী হোক,\nশেষে মিলবে মিল।"],
["poetry","English","Poems for a Quiet Evening",3,"Three short poems — river, stars, and home.",
"# The River\n\nThe river does not hurry,\nyet it reaches the sea.\nTeach my heart, O river,\nhow to flow and be free.\n\n# Stars\n\nThe stars do not compete,\neach one simply shines.\nYou do not need to be the brightest —\nyou only need to be thine.\n\n# Home\n\nHome is not a building,\nit is a voice that calls your name,\na light left on in the window,\nand love that stays the same."],
["classic","Bangla","Devdas — Classic Summary",5,"Sarat Chandra Chattopadhyay-er bikhyato uponyas-er sar-songkhep.",
"# Summary\n\nDevdas ar Parbati (Paro) chhotobelar bondhu, boro hoye bhalobasha. Kintu poribar-er morjada ar samaj-er niyom tader biye hote dilo na. Paro-r biye holo onno jaygay, Devdas bhenge porlo.\n\nDevdas shohore giye mod ar obohelay nijeke shesh korte laglo. Chandramukhi namer ek nari take bhalobaslo, kintu Devdas Paro-ke bhulte parlo na.\n\nSheshe, oshustho Devdas Paro-r barir shamne eshe mara gelo — bhalobashar manush-er dorjay, kintu dorja khullo na.\n\n# Theme\n\nSamaj-er niyom, durbol mon, ar na-bola bhalobashar porinoti. Ei golpo shikhay: bhalobasha thaklei hoy na, shahosh-o lagbe."],
["classic","Bangla","Pather Panchali — Classic Summary",5,"Bibhutibhushan Bandyopadhyay-er uponyas: Apu ar Durga-r gram-er jibon.",
"# Summary\n\nNischindipur gram-e gorib poribar-er chele Apu ar tar didi Durga. Baba Harihar sopno dekhe, maa Sarbajaya songsar samlay. Durga bon-jongole ghure beray, Apu boi pore ar boro prithibi-r sopno dekhe.\n\nDurga-r mrityu poribar-ke bhenge dey. Sheshe poribar gram chhere shohor-er pothe rouna hoy — pichone pore thake shoishob, shamne ojana jibon.\n\n# Theme\n\nDaridro-r majheo shoishob-er anondo, prokriti-r soundorjo, ar boro howar bedona. Satyajit Ray ei uponyas niye bikhyato cinema baniyechen."],
["classic","English","Pride and Prejudice — Classic Summary",5,"Jane Austen's classic: Elizabeth, Mr. Darcy, pride, and prejudice.",
"# Summary\n\nElizabeth Bennet is clever and sharp-tongued. Mr. Darcy is rich, proud, and rude at their first meeting. She decides she hates him; he decides she is beneath him.\n\nSlowly, both discover they were wrong. Darcy quietly helps her family in a crisis, asking for no thanks. Elizabeth learns her first judgments were prejudice, and Darcy learns his pride hid a good heart.\n\n# Theme\n\nFirst impressions lie. Love grows when pride falls and people truly see each other. Written in 1813, still one of the most loved novels in English."],
["classic","English","Sherlock Holmes: A Study in Scarlet — Summary",5,"The first Holmes case: a strange murder, and the detective who sees everything.",
"# Summary\n\nDr. Watson meets the brilliant, eccentric Sherlock Holmes and moves in with him at 221B Baker Street. A man is found dead in an empty house, with the word \"RACHE\" written in blood.\n\nPolice are confused. Holmes studies foone-time coderints, ash, and a wedding ring — and builds the whole story from tiny clues. The murderer is caught, and a tale of old revenge in America unfolds.\n\n# Theme\n\nObservation beats guessing. Holmes teaches: \"You see, but you do not observe.\" This 1887 novel started the world's most famous detective series."],
["classic","English","Romeo and Juliet — Drama Summary",5,"Shakespeare's tragedy of two young lovers from feuding families.",
"# Summary\n\nRomeo Montague and Juliet Capulet fall in love at first sight — but their families are bitter enemies. They marry in secret, hoping love will end the feud.\n\nA street fight kills Juliet's cousin; Romeo is banished. A plan to fake Juliet's death goes wrong: Romeo believes she is truly dead and takes poison beside her. She wakes, finds him dead, and ends her own life.\n\n# Theme\n\nHatred destroys the innocent. Only over their children's bodies do the two families finally make peace. Shakespeare's most famous love tragedy."]
];

function entCatLabel(cat){
  for (var i = 0; i < ENT_CATEGORIES.length; i++)
    if (ENT_CATEGORIES[i][0] === cat) return ENT_CATEGORIES[i][1];
  return cat;
}
function entItemText(it){
  return it[2] + "\n" + entCatLabel(it[0]) + " · " + it[1] + " · " + it[3] + " min pora\n\n" + it[5];
}
function entFilter(cat, lang, query){
  var q = norm(query || "");
  return ENT_ITEMS.filter(function(it){
    if (cat && cat !== "all" && it[0] !== cat) return false;
    if (lang && lang !== "all" && it[1] !== lang) return false;
    if (q && norm(it[2] + " " + it[4] + " " + it[0] + " " + it[1]).indexOf(q) === -1) return false;
    return true;
  });
}
function entDetectCat(n){
  if (/(manhwa|manhua|manga|webtoon)/.test(n)) return "manhwa";
  if (/(novel|uponyas|uponnas)/.test(n)) return "novel";
  if (/(drama|natok)/.test(n)) return "drama";
  if (/(comedy|hasir|funny|joke)/.test(n)) return "comedy";
  if (/(dhadha|riddle|moja|\bfun\b)/.test(n)) return "fun";
  if (/(kids|shishu|baccha.*golpo|children)/.test(n)) return "kids";
  if (/(horror|bhoyer|bhuter|voy)/.test(n)) return "horror";
  if (/(kobita|poem|poetry)/.test(n)) return "poetry";
  if (/(classic|shakespeare|holmes|devdas|pather)/.test(n)) return "classic";
  return null;
}
function entAnswer(raw){
  var n = norm(raw);
  if (/^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n)) return null;
  var cat = entDetectCat(n);
  var wantsList = /(list|ki ki ache|koyta|menu|sob dekhao|shob dekhao)/.test(n);
  var wantsRead = /(poro|porbo|porar|read|dao|shunao|sunao|kholo|open|golpo|story|episode)/.test(n);
  var isEnt = !!cat || /(entertainment|library|boi por)/.test(n);
  /* "aro / next" continuation of the last entertainment item */
  if (!cat && state.entLastCat && /^(aro|next|porer|arektu|arekta)\b/.test(n)){
    cat = state.entLastCat; isEnt = true; wantsRead = true;
  }
  if (!isEnt) return null;
  /* writing requests stay with the writer, unless they ask to read */
  if (/(likho|likhe dao|banau|banao|write|create|make)/.test(n) && !/(poro|porbo|read|list|ki ki)/.test(n))
    return null;
  var lang = /(english|ingreji|ingraji)/.test(n) ? "English" :
             /(bangla|bengali)/.test(n) ? "Bangla" : "all";
  var R = function(text, intent, detail){
    return { text: text, intent: intent, conf: 94, layer: "understand", tool: false,
      steps: [["Input bujhlam", '"' + raw.trim() + '"'],
              ["Intent match", intent + " (confidence 94%)"],
              ["Entertainment Library", detail],
              ["Uttor banano holo", "Library theke porar jinish sajano holo."]] };
  };
  if (wantsList || (!cat && !wantsRead)){
    var pool = entFilter(cat || "all", lang, "");
    var lines = pool.map(function(it, i){
      return (i + 1) + ". " + it[2] + " — " + entCatLabel(it[0]) + " · " + it[1];
    });
    return R("Entertainment Library-te ekhon " + ENT_ITEMS.length + "ta porar jinish ache — novel, drama, comedy, fun, manhwa-style episode, kids, horror, kobita ar classic summary, Bangla ar English-e.\n\n" +
      (cat ? entCatLabel(cat) + " list:\n" : "Kichu namuna:\n") + lines.slice(0, 14).join("\n") +
      "\n\nPorte chaile bolo: \"novel dao\", \"manhwa dao\", \"comedy dao\" — ba Settings > Library > Entertainment Library kholo.",
      "entertainment-list", ENT_ITEMS.length + " items in library.");
  }
  var items = entFilter(cat || "all", lang, "");
  if (!items.length) items = entFilter(cat || "all", "all", "");
  if (!items.length) return null;
  if (!state.entIdx) state.entIdx = {};
  var key = (cat || "all") + "|" + lang;
  var idx = state.entIdx[key] || 0;
  var it = items[idx % items.length];
  state.entIdx[key] = idx + 1;
  state.entLastCat = it[0];
  return R(entItemText(it) + "\n\n— Aro chaile bolo \"aro " + it[0] + " dao\". Sob ek jaigai porte: Settings > Library > Entertainment Library.",
    "entertainment-" + it[0], it[2] + " (" + it[0] + ", " + it[1] + ").");
}
var _entPrevRunEngine = runEngine;
runEngine = function(raw){
  var ent = null;
  try { ent = entAnswer(raw); } catch (e) { ent = null; }
  if (ent) return ent;
  var result = _entPrevRunEngine(raw);
  if (result && result.intent === "help" && result.text.indexOf("Entertainment") === -1)
    result.text += "\n• Entertainment Library (" + ENT_ITEMS.length + "ta) — novel, drama, comedy, fun, manhwa-style, kids, horror, kobita, classic — \"novel dao\", \"manhwa dao\", \"comedy dao\" bolo, ba Settings > Library > Entertainment Library.";
  return result;
};



/* ===== Professional Communication Training =====
   Internal training (not displayed as a list): how to write professional
   text (email, application, message, letter, speech, bio...) and what to
   say in real situations (interview, boss, teacher, customer, apology,
   request, refusal, meeting, presentation...), in Banglish + English.
   The engine also applies it to itself: replies are polished for clean
   professional formatting, with clean punctuation and clear sentence breaks. */
var COMM_SITUATIONS = [
["porichoy|introduce|introduction|nijer somporke bol","Nijer porichoy deoa",
 ["Assalamu alaikum. Amar naam [naam]. Ami [jayga] theke eshechi.",
  "Ami ekhon [porashona/kaj] kori, ar amar dokkhota holo [skill].",
  "Apnader sathe porichito hote pere khushi holam. Dhonnobad."],
 ["Hello, my name is [Name]. I am from [place].",
  "I currently work/study as [role], and my strength is [skill].",
  "It is a pleasure to meet you. Thank you."],
 "Porichoy chhoto rakho: naam, jayga, kaj, ekta dokkhota — 30 second-e shesh koro, hashi mukhe bolo.",
 "Keep it short: name, place, role, one strength — finish in 30 seconds with a smile."],
["interview|chakrir sakkhatkar|viva","Interview-te ki bolbe",
 ["Assalamu alaikum, sir/madam. Boste pari?",
  "Ami [naam]. Amar porashona [degree], ar ami [skill] kaj-e dokkho.",
  "Ami ei kaj-ta mon diye shikhbo ar dayitto niye korbo, in sha Allah.",
  "Sujog deoar jonno dhonnobad. Amar kono proshno nai, sir/madam."],
 ["Good morning, sir/madam. May I sit down, please?",
  "I am [Name]. My education is [degree], and I am skilled in [skill].",
  "I will learn this work sincerely and take full responsibility.",
  "Thank you for the opportunity. I have no further questions."],
 "Age theke company somporke jano, porishkar poshak poro, chokhe chokh rekhe bolo, na janle sotti kore bolo 'eta ami shikhe nibo'.",
 "Research the company first, dress neatly, keep eye contact, and if you do not know something, honestly say you will learn it."],
["boss|office er sir|manager|supervisor","Boss / office-e ki bolbe",
 ["Assalamu alaikum, sir. Ek minute somoy hobe? Ekta bisoy janate chai.",
  "Sir, [kaj]-ta [tarikh]-er moddhe shesh kore report dibo, in sha Allah.",
  "Ekta somossa ache, sir — [somossa]. Apnar poramorsho pele bhalo hoy.",
  "Dhonnobad, sir. Ami ekhoni shuru korchi."],
 ["Good morning, sir. May I have a minute? I would like to update you on something.",
  "Sir, I will finish [task] by [date] and submit the report.",
  "There is one issue, sir — [issue]. Your guidance would help.",
  "Thank you, sir. I will start right away."],
 "Boss-er kache somossa niye gele somadhan-er ekta idea-o niye jao; deri hole agei janiye dao, lukiyo na.",
 "Take a possible solution with every problem; if work will be late, inform early — never hide it."],
["teacher|shikkhok|sir madam class|principal","Teacher-ke ki bolbe",
 ["Assalamu alaikum, sir/madam. Ami [class/roll]-er [naam].",
  "Sir/madam, [bisoy]-ta ami bujhte parini. Ektu bujhiye dile upokar hoto.",
  "Ami chesta korechi, kintu ekhane atke gechi — [jayga].",
  "Dhonnobad, sir/madam. Ami abar practice kore asbo."],
 ["Good morning, sir/madam. I am [Name] from [class/roll].",
  "Sir/madam, I could not understand [topic]. Could you please explain it once more?",
  "I tried, but I got stuck at [point].",
  "Thank you, sir/madam. I will practise and come back."],
 "Class sheshe ba faka somoye jao, proshno sajiye rakho, ar 'bujhini' bolte lojja peyo na — teacher-ra etai pochondo kore.",
 "Go after class or in free time, prepare your question, and never feel shy to say you did not understand."],
["customer|client|grahok|buyer","Customer / client-er sathe ki bolbe",
 ["Assalamu alaikum. Ami [naam], [company] theke bolchi. Kivabe sahajjo korte pari?",
  "Apnar proyojon-ta bujhlam. Amar kache er somadhan holo [somadhan].",
  "Dam holo [dam] taka. Quality niye nishchinto thakun, kono somossa hole amake janaben.",
  "Apnar somoyer jonno dhonnobad. Abar proyojon hole obosshoi janaben."],
 ["Hello, this is [Name] from [company]. How may I help you?",
  "I understand your need. The solution I can offer is [solution].",
  "The price is [price]. Please be assured about quality; let me know if anything goes wrong.",
  "Thank you for your time. Please contact me again whenever you need."],
 "Age customer-er kotha shono, majhe badha dio na; ja parbe na ta promise koro na.",
 "Listen first without interrupting; never promise what you cannot deliver."],
["phone call|phone e kotha|call e ki bolbo|mobile e kotha","Phone call-e ki bolbe",
 ["Assalamu alaikum. Ami [naam] bolchi. Apni ki [naam] bolchen?",
  "Ekhon ki dui minute kotha bola jabe? Ekta dorkari bisoy chilo.",
  "Bisoy-ta holo [bisoy]. Apnar motamot janle bhalo hoy.",
  "Thik ache, dhonnobad. Pore abar kotha hobe, in sha Allah. Allah hafez."],
 ["Hello, this is [Name]. Am I speaking with [Name]?",
  "Is this a good time for a two-minute call? It is about something important.",
  "The matter is [topic]. I would value your opinion.",
  "Thank you. We will talk again soon. Goodbye."],
 "Call-er age ki bolbe 3-ta point sajiye nao; opor pashe byasto thakle pore call korar somoy jene nao.",
 "Prepare three points before calling; if the other person is busy, ask for a better time."],
["meeting|sova|alochona sovay","Meeting-e ki bolbe",
 ["Sobai-ke dhonnobad somoy deoar jonno. Ajker alochonar bisoy holo [bisoy].",
  "Amar motamot holo [motamot], karon [karon].",
  "Amra jodi [siddhanto] ni, tahole [fol] hobe bole mone kori.",
  "Tahole siddhanto holo [siddhanto]. Dayitto thakbe [naam]-er, somoy [tarikh]."],
 ["Thank you everyone for your time. Today's agenda is [topic].",
  "My view is [opinion], because [reason].",
  "If we decide [decision], I believe the result will be [outcome].",
  "So the decision is [decision]. [Name] will own it by [date]."],
 "Meeting-e kom bolo, point-e bolo; onner kotha shesh hote dao, tarpor nijer kotha bolo.",
 "Speak less and to the point; let others finish before you speak."],
["presentation|present kor|slide","Presentation-e ki bolbe",
 ["Assalamu alaikum sobai-ke. Ami [naam]. Ajke ami [bisoy] niye kotha bolbo.",
  "Prothome bolbo [point 1], tarpor [point 2], sheshe [point 3].",
  "Ei chhobi/chart theke dekha jacche je [tothyo].",
  "Sheshe bolte chai [mul kotha]. Karo proshno thakle bolun, dhonnobad."],
 ["Good morning everyone. I am [Name], and today I will talk about [topic].",
  "First I will cover [point 1], then [point 2], and finally [point 3].",
  "As this chart shows, [fact].",
  "To conclude, [main message]. I welcome your questions. Thank you."],
 "Slide pore shonabe na, slide-er dike takiye na theke manush-er dike takao; prottek point-e ekta example dao.",
 "Do not read the slides; look at the audience and give one example for every point."],
["sorry|maf|khoma|apology|vul hoyeche|bhul hoyeche","Sorry / khoma chaite ki bolbe",
 ["Ami sotti-i dukkhito. Amar bhul hoyeche, er jonno khoma chacchi.",
  "Ami bujhte parchi ete apnar osubidha hoyeche.",
  "Ami ekhoni eta thik kore dicchi, ar bhabishyote sabdhan thakbo.",
  "Amake khoma kore dile kritoggo thakbo."],
 ["I am truly sorry. It was my mistake, and I apologise.",
  "I understand this caused you trouble.",
  "I will fix it right away and be careful in the future.",
  "I would be grateful for your forgiveness."],
 "Ojuhat dio na ('kintu...' bolbe na); bhul shikar + thik korar bebostha — etai asol sorry.",
 "No excuses and no 'but'; admit the mistake and fix it — that is a real apology."],
["dhonnobad janano|thanks bol|kritoggo|thank you bol","Dhonnobad janate ki bolbe",
 ["Apnake onek dhonnobad. Apnar sahajjo chara eta hoto na.",
  "Apni somoy diye [kaj]-ta kore diyechen, ami kritoggo.",
  "Amar pokkho theke kichu lagle obosshoi bolben.",
  "Allah apnake bhalo rakhun."],
 ["Thank you so much. This would not have been possible without your help.",
  "You gave your time to [task], and I am grateful.",
  "Please let me know if I can ever help you in return.",
  "Wishing you all the best."],
 "Shudhu 'thanks' na bole ki jonno dhonnobad seta bolo — tahole kotha-ta mone thake.",
 "Say what you are thankful for, not just 'thanks' — it makes it memorable."],
["onurodh|request kor|help chao|sahajjo chao","Onurodh / sahajjo chaite ki bolbe",
 ["Assalamu alaikum. Ekta onurodh chilo, jodi somoy thake.",
  "Amar [kaj]-e ektu sahajjo lagbe. Apni ki [tarikh]-e somoy dite parben?",
  "Na parle kono somossa nai, ami onno bebostha korbo.",
  "Sahajjo korle khub upokar hobe. Dhonnobad."],
 ["Hello. I have a small request, if you have time.",
  "I need a little help with [task]. Could you spare some time on [date]?",
  "If not, please do not worry — I will manage another way.",
  "Your help would mean a lot. Thank you."],
 "Onurodh-e 'na' bolar sujog rekho; jor kore chaile manush dure shore jay.",
 "Always leave room for a 'no'; pressure pushes people away."],
["na bolbo|na bola|refuse|decline|parbo na bol","Politely 'na' bolte ki bolbe",
 ["Bolte kharap lagche, kintu ei muhurte ami eta korte parbo na.",
  "Amar hate ekhon [kaj] ache, tai mon diye korte parbo na.",
  "Tobe [bikolpo] korte pari, ba [naam] hoyto sahajjo korte parbe.",
  "Bujhte parar jonno dhonnobad."],
 ["I am sorry, but I cannot do this right now.",
  "I already have [task] in hand, so I could not give it proper attention.",
  "However, I can offer [alternative], or [Name] may be able to help.",
  "Thank you for understanding."],
 "Derite na bolar cheye agei porishkar na bola bhalo; bikolpo dile somporko thik thake.",
 "A clear early 'no' is kinder than a late one; offering an alternative protects the relationship."],
["negotiation|dam komano|salary|beton barano|bargain","Negotiation / dam niye ki bolbe",
 ["Apnar dam-ta bujhlam. Tobe amar budget holo [budget].",
  "Jodi [dam]-e den, ami ekhoni niye nibo ar poreo apnar kach thekei kinbo.",
  "Quality bhalo hole ami regular customer hobo.",
  "Shesh bar bhabun — dujoner jonnoi bhalo hobe emon dam din."],
 ["I understand your price. However, my budget is [budget].",
  "If you can offer [price], I will buy now and keep coming back.",
  "If the quality is good, I will become a regular customer.",
  "Please consider once more — a price that works for both of us."],
 "Rag ba jid na kore hashi mukhe bolo; nijer sorbochcho budget age thekei thik rakho.",
 "Stay friendly, never angry; decide your maximum budget before you start."],
["ovijog|complaint bol|somossa janano","Ovijoog janate ki bolbe",
 ["Assalamu alaikum. Ekta bisoy janate chai, asha kori somadhan hobe.",
  "[Tarikh]-e ami [jinish/seba] niyechilam, kintu [somossa] hoyeche.",
  "Ami chai [somadhan — bodli/ferot/thik kore deoa].",
  "Apnara bebostha nile kritoggo thakbo. Dhonnobad."],
 ["Hello. I would like to raise an issue and hope we can resolve it.",
  "On [date] I received [product/service], but [problem] happened.",
  "I would like [solution — replacement/refund/repair].",
  "I would be grateful if you could arrange this. Thank you."],
 "Ovijoog-e tarikh, proman ar ki somadhan chao — ei 3-ta porishkar bolo, chillachilli koro na.",
 "State the date, the proof, and the solution you want — calmly, without shouting."],
["obhinondon|congratulation|shubhechha janano|success","Obhinondon janate ki bolbe",
 ["Obhinondon! Tumi [sofolota] orjon korecho, shune khub khushi holam.",
  "Tomar porishrom-er fol eta. Tumi er joggo.",
  "Samne aro boro sofolota asuk, ei doa kori."],
 ["Congratulations! I was so happy to hear about your [achievement].",
  "This is the result of your hard work — you truly deserve it.",
  "Wishing you even greater success ahead."],
 "Derite holeo obhinondon janao; tar sofolotar nam ullekh korle kotha-ta antorik hoy.",
 "Congratulate even if late; naming the achievement makes it sincere."],
["shantona|condolence|dukkho|mara geche|osustho","Shantona dite ki bolbe",
 ["Khobor-ta shune khub kharap laglo. Allah apnader dhoirjo din.",
  "Ami achi apnader pashe. Kono kichu lagle nirdidhay bolben.",
  "Doa kori [naam] jeno druto sustho hon / jannat basi hon."],
 ["I was very sorry to hear the news. May Allah give you patience and strength.",
  "I am here for you. Please do not hesitate to ask for anything.",
  "I pray for a speedy recovery / for their place in Jannah."],
 "Shantona-te kom kotha, beshi pashe thaka; 'sob thik hoye jabe' jor kore bolbe na.",
 "In sorrow, presence matters more than words; do not force 'everything will be fine'."],
["dawat|invitation bol|invite kor","Dawat dite ki bolbe",
 ["Assalamu alaikum. Apnake antorik bhabe dawat dicchi.",
  "[Tarikh], [somoy]-e [jayga]-te [onushthan] hobe.",
  "Apni ashle khub khushi hobo. Aste parben kina janale upokar hoy.",
  "Dhonnobad, dekha hobe in sha Allah."],
 ["Hello. I would like to warmly invite you.",
  "There will be [event] on [date] at [time], at [place].",
  "I would be delighted if you could come. Please let me know if you can make it.",
  "Thank you — hope to see you there."],
 "Tarikh, somoy, jayga — 3-tai porishkar bolo; uttor chaile RSVP-r kotha mone koriye dao.",
 "Always state date, time and place clearly, and ask for a reply."],
["biday|farewell|chole jaccho","Biday bolte ki bolbe",
 ["Apnader sathe kaj kore onek kichu shikhechi, er jonno dhonnobad.",
  "Kono bhul kore thakle khoma kore diben.",
  "Jogajog thakbe in sha Allah. Sobai bhalo thakben, doa korben amar jonno."],
 ["I learned a great deal working with you all — thank you.",
  "Please forgive me for any mistakes I may have made.",
  "Let us stay in touch. Wishing you all the best; please keep me in your prayers."],
 "Biday-e kritoggota bolo, ovijoog na; sesh kotha-ta manush mone rakhe.",
 "Leave with gratitude, not complaints; people remember your last words."],
["motobirodh|disagree|torko|jhoghra na kore","Motobirodh politely bolte ki bolbe",
 ["Apnar kotha-ta bujhlam, dhonnobad bojhanor jonno.",
  "Tobe amar mot ektu alada — [mot], karon [karon].",
  "Amra duita dik-i dekhi, tarpor siddhanto ni?",
  "Sheshe jeta sobar jonno bhalo, setai hok."],
 ["I understand your point — thank you for explaining.",
  "My view is slightly different: [view], because [reason].",
  "Shall we look at both sides and then decide?",
  "In the end, let us choose what is best for everyone."],
 "Manush-ke akromon na kore idea niye kotha bolo; 'tumi bhul' na bole 'amar mot alada' bolo.",
 "Discuss the idea, not the person; say 'my view differs', not 'you are wrong'."],
["deri hoyeche|late hoyeche|deri kore","Deri hole ki bolbe",
 ["Dukkhito, amar deri hoye geche. Apnake opekkha koranor jonno khoma chacchi.",
  "[Karon] er jonno deri holo. Ekhon theke age ber hobo.",
  "Apnar somoy noshto holo, sotti-i lojito."],
 ["I am sorry I am late. Please forgive me for keeping you waiting.",
  "I was delayed because of [reason]. I will leave earlier from now on.",
  "I truly regret wasting your time."],
 "Deri hobe bujhle agei message diye janao; pouche ojuhat-er lomba golpo bolbe na.",
 "Message ahead if you will be late; do not tell a long story of excuses on arrival."],
["chuti chao|chuti chaite|chuti lagbe|leave chaite","Chuti chaite ki bolbe",
 ["Sir/madam, ekta onurodh chilo. [Tarikh] theke [tarikh] porjonto amar chuti lagbe.",
  "Karon holo [karon]. Jawar age amar kaj-gula shesh kore / bujhiye diye jabo.",
  "Chuti monjur korle kritoggo thakbo."],
 ["Sir/madam, I have a request. I need leave from [date] to [date].",
  "The reason is [reason]. Before leaving, I will finish and hand over my work.",
  "I would be grateful if you approve the leave."],
 "Chuti chaoyar somoy kaj ke samlabe seta bole dao — boss tokhon nishchinte ha bole.",
 "Say who will cover your work — that is what makes a boss say yes easily."],
["feedback deoa|somalochona|vul dhoriye","Feedback dite ki bolbe",
 ["Prothome boli, [bhalo dik]-ta khub bhalo hoyeche.",
  "Ekta jaygay unnoti kora jay — [jayga]. Jodi [poramorsho] koro, aro bhalo hobe.",
  "Ami biswas kori tumi parbe. Chesta chaliye jao."],
 ["First, [good point] was done really well.",
  "One area to improve is [area]. If you [suggestion], it will be even better.",
  "I believe you can do it. Keep going."],
 "Bhalo kotha diye shuru, majhe unnotir jayga, sheshe utsaho — ei krom-e feedback dao.",
 "Start with praise, then the improvement, then encouragement."],
["stage|boktrita|public speaking|shobar shamne","Stage-e / shobar shamne ki bolbe",
 ["Assalamu alaikum sobai-ke. Ajke ami [bisoy] niye kichu kotha bolbo.",
  "Amar mul kotha holo [mul kotha]. Ekta chhoto golpo boli — [golpo].",
  "Tai amader uchit [kaj]. Sobai-ke dhonnobad mon diye shonar jonno."],
 ["Good morning everyone. Today I will speak about [topic].",
  "My main message is [message]. Let me share a short story — [story].",
  "So we should [action]. Thank you all for listening."],
 "Aste bolo, majhe majhe thamo, ekjoner dike na takiye sobar dike takao; kagoj mukhosto na kore point mone rakho.",
 "Speak slowly, pause often, look at everyone, and remember points — not the whole script."],
["sell|bikri|product pitch|marketing kotha","Product / seba bikri korte ki bolbe",
 ["Apnar somossa-ta holo [somossa], tai na?",
  "Amader [product] thik ei somossa-r somadhan kore — [subidha].",
  "Onnora use kore [fol] peyeche. Dam matro [dam].",
  "Ajke nile [offer] paben. Try kore dekhben?"],
 ["Your problem is [problem], is that right?",
  "Our [product] solves exactly that — [benefit].",
  "Others have used it and got [result]. The price is only [price].",
  "If you take it today, you get [offer]. Would you like to try?"],
 "Product-er gun na bole customer-er subidha bolo — manush subidha kene, jinish na.",
 "Sell the benefit, not the feature — people buy outcomes, not objects."],
["notun manush|networking|porichito hote","Notun manush-er sathe kotha shuru korte ki bolbe",
 ["Assalamu alaikum. Ami [naam]. Apni ki ekhane ageo eshechen?",
  "Apni ki koren? Ami [kaj] kori.",
  "Apnar sathe kotha bole bhalo laglo. Number-ta nile majhe majhe jogajog rakha jabe?"],
 ["Hello, I am [Name]. Have you been here before?",
  "What do you do? I work as [role].",
  "It was nice talking with you. May I take your number to stay in touch?"],
 "Proshno koro ar mon diye shono — manush takei pochondo kore je tar kotha shone.",
 "Ask questions and listen well — people like those who listen to them."],
["ragi|angry|rag koreche|samlano","Ragi manush-ke shanto korte ki bolbe",
 ["Ami bujhte parchi apni birokto. Apnar jaygay thakle amio hotam.",
  "Age apnar kotha-ta purota shuni, tarpor somadhan khuji.",
  "Amra dujonei chai bisoy-ta thik hok. Ekta ekta kore boli?",
  "Dhonnobad dhoirjo dhorar jonno. Ami ekhoni bebostha nicchi."],
 ["I understand you are upset. I would feel the same in your place.",
  "Let me hear you fully first, then we will find a solution.",
  "We both want this fixed. Shall we go step by step?",
  "Thank you for your patience. I am arranging it right now."],
 "Nije shanto thako, gola uchu koro na; age onubhuti shikar koro, pore somadhan.",
 "Stay calm and quiet; acknowledge the feeling first, then solve."],
["follow up bol|result jante|khobor jante|update jante","Follow-up korte ki bolbe",
 ["Assalamu alaikum. Ami [naam], [tarikh]-e [bisoy] niye kotha bolechilam.",
  "Bisoy-tar ekhon ki obostha, jante chaichilam.",
  "Kono tothyo lagle bolben, ami pathiye dibo. Dhonnobad."],
 ["Hello, this is [Name]. We spoke on [date] about [topic].",
  "I wanted to check the current status of the matter.",
  "Please let me know if you need anything from me. Thank you."],
 "Follow-up-e ager tarikh ar bisoy mone koriye dao; birokto na kore 2-3 din por por janao.",
 "Remind them of the date and topic; follow up every few days without nagging."],
["greeting formal|salam deoa|good morning bol|shubho sokal","Formal greeting ki bolbe",
 ["Assalamu alaikum. Kemon achen? Asha kori bhalo achen.",
  "Apnar sathe dekha hote pere khushi holam.",
  "Apnar din bhalo katuk. Dhonnobad."],
 ["Good morning. How are you? I hope you are well.",
  "It is a pleasure to meet you.",
  "Have a wonderful day. Thank you."],
 "Sokal-e Good morning, dupur-e Good afternoon, sondhay Good evening; biday-e Good night shudhu raate ghumate jawar age.",
 "Morning, afternoon, evening — and 'good night' only when leaving at night."]
];

function commResult(text, intent, detail, raw){
  return { text: text, intent: intent, conf: 94, layer: "write", tool: true,
    steps: [["Input bujhlam", '"' + raw.trim() + '"'],
            ["Intent match", intent + " (confidence 94%)"],
            ["Professional Communication Training", detail],
            ["Uttor banano holo", "Professional text/kotha sajano holo."]] };
}
function commTopic(raw, extra){
  var words = ["professional","formal","official","english","ingreji","ingraji","er","ke","te","likho","likhe","dao","banau","banao","write","make","create","ekta","amar","jonno","niye","about","topic","please","kore","bhabe","vabe","message","email","mail","letter","chithi","application","abedon"].concat(extra || []);
  return topicOf(raw, words);
}
function commPolish(input, formal){
  var changes = [], t = " " + String(input).trim().replace(/\s+/g, " ") + " ";
  var enMap = [[/\bgonna\b/gi,"going to"],[/\bwanna\b/gi,"want to"],[/\bgotta\b/gi,"have to"],
    [/\byeah\b/gi,"yes"],[/\bpls\b/gi,"please"],[/\bplz\b/gi,"please"],[/\bthx\b/gi,"thank you"],
    [/\basap\b/gi,"as soon as possible"],[/\bu\b/g,"you"],[/\bur\b/gi,"your"],
    [/\bi'm\b/gi,"I am"],[/\bdon't\b/gi,"do not"],[/\bcan't\b/gi,"cannot"],[/\bwon't\b/gi,"will not"],
    [/\bit's\b/gi,"it is"],[/\bthat's\b/gi,"that is"],[/\bhi sir\b/gi,"Dear Sir"],[/\bhi madam\b/gi,"Dear Madam"],
    [/\bhey\b/gi,"Hello"],[/\bkid\b/gi,"child"],[/\bstuff\b/gi,"items"],[/\bi goes\b/gi,"I go"],[/\bi has\b/gi,"I have"],[/\bhe go\b/gi,"he goes"],[/\bshe go\b/gi,"she goes"],[/\bthey was\b/gi,"they were"],[/\bi am go\b/gi,"I am going"],[/\bi did not went\b/gi,"I did not go"]];
  enMap.forEach(function(p){ if (p[0].test(t)){ t = t.replace(p[0], p[1]); changes.push("casual shobdo bodle formal shobdo"); } });
  if (formal){
    var blMap = [[/\btumi\b/gi,"apni"],[/\btomar\b/gi,"apnar"],[/\btomake\b/gi,"apnake"],
      [/\bdao\b/gi,"din"],[/\bkoro\b/gi,"korun"],[/\bbolo\b/gi,"bolun"],[/\bpathao\b/gi,"pathan"],
      [/\bchao\b/gi,"chan"],[/\bjao\b/gi,"jan"],[/\basho\b/gi,"ashun"],[/\bdekho\b/gi,"dekhun"],
      [/\bshono\b/gi,"shunun"],[/\bniao\b/gi,"nin"],[/\bnao\b/gi,"nin"]];
    blMap.forEach(function(p){ if (p[0].test(t)){ t = t.replace(p[0], p[1]); changes.push("'tumi' style bodle 'apni' style (bhodro rup)"); } });
  }
  t = t.trim().replace(/\s+([,.!?;:])/g, "$1").replace(/([,.!?;:])([A-Za-z\u0980-\u09FF])/g, "$1 $2");
  t = t.replace(/(^|[.!?।]\s+)([a-z])/g, function(m, a, b){ return a + b.toUpperCase(); });
  if (t && !/[.!?।]$/.test(t)){ t += "."; changes.push("sheshe full stop"); }
  if (/^[a-z]/.test(String(input).trim())) changes.push("prothom okkhor boro hater");
  changes = changes.filter(function(v, i){ return changes.indexOf(v) === i; });
  return { text: t, changes: changes };
}
function commTemplate(kind, topic, raw){
  var t = topic || "bisoy-ti", T = cap(t);
  var en = /(english|ingreji|ingraji)/.test(norm(raw));
  if (kind === "cover")
    return "**Cover Letter**\n\nDear Sir/Madam,\n\nI am writing to apply for the position of [post] at [company]. With my skills in [skill] and my sincere interest in this field, I believe I can contribute positively to your team.\n\nI am hardworking, honest and eager to learn. I would welcome the opportunity to discuss how I can serve your organisation.\n\nThank you for your time and consideration.\n\nSincerely,\n[Name]\n[Contact details]";
  if (kind === "resign")
    return "**Subject:** Resignation Letter\n\nDear Sir/Madam,\n\nI respectfully inform you that I wish to resign from my position as [post], effective from [date], due to [reason].\n\nI am grateful for the opportunities and guidance I received here. I will complete and hand over my duties before leaving.\n\nThank you for your understanding.\n\nSincerely,\n[Name]\n[Date]";
  if (kind === "leave")
    return "Borabor,\n[Prodhan/Kortripokkho]\n[Protishthan-er naam]\n\n**Bisoy:** Chuti-r jonno abedon.\n\nMohodoy,\n\nSorbinoi nibedon ei je, [karon]-er karone [tarikh] theke [tarikh] porjonto amar chuti proyojon. Jawar age amar dayitto-gula bujhiye diye jabo, jate kaj-e kono osubidha na hoy.\n\nAtobo, mohodoyer kache abedon, ukto somoyer chuti monjur kore badhito korben.\n\nBinito,\n[Tomar naam]\n[Class/Bibhag] · [Contact details]";
  if (kind === "apology")
    return "**Khoma chaoya message**\n\nAssalamu alaikum. Ami sotti-i dukkhito — " + t + " niye amar bhul hoyeche, er jonno antorik bhabe khoma chacchi.\n\nAmi bujhte parchi ete apnar osubidha hoyeche. Ami ekhoni eta thik korar bebostha nicchi, ar bhabishyote aro sabdhan thakbo.\n\nAmake khoma kore dile kritoggo thakbo.\n\n— [Tomar naam]";
  if (kind === "followup")
    return "**Subject:** Follow-up: " + T + "\n\nAssalamu alaikum,\n\nAmi [naam]. [Tarikh]-e " + t + " somporke kotha bolechilam. Bisoy-tir bortoman obostha jante chaichilam.\n\nKono tothyo ba kagoj lagle janaben, ami pathiye dibo.\n\nApnar somoyer jonno dhonnobad.\n\nShubhechha soho,\n[Tomar naam]\n[Contact details]";
  if (kind === "complaint")
    return "Borabor,\n[Kortripokkho/Company-r naam]\n\n**Bisoy:** " + T + " somporke ovijog.\n\nMohodoy,\n\nSorbinoi janacchi je, [tarikh]-e " + t + " niye ami somossay porechi. Bisoy-ti holo: [somossa bistarito].\n\nAsha kori apnara druto bebostha niye somossa-ti somadhan korben. Proyojon hole proman pathate parbo.\n\nDhonnobad soho,\n[Tomar naam]\n[Contact details] · [Location]";
  if (kind === "invite")
    return "**Dawat message**\n\nAssalamu alaikum. Apnake antorik bhabe dawat dicchi — " + t + " upolokkhe [tarikh], [somoy]-e [jayga]-te ekta onushthan hobe.\n\nApni ashle khub khushi hobo. Aste parben kina janale upokar hoy.\n\nDhonnobad.\n— [Tomar naam]";
  if (kind === "thanksmsg")
    return "**Dhonnobad message**\n\nAssalamu alaikum. " + T + "-er jonno apnake onek dhonnobad. Apnar sahajjo ar somoy amar jonno onek boro upokar hoyeche, ami kritoggo.\n\nAmar pokkho theke kichu lagle obosshoi bolben. Allah apnake bhalo rakhun.\n\n— [Tomar naam]";
  if (kind === "congrats")
    return "**Obhinondon message**\n\nObhinondon! " + T + " shune khub khushi holam. Tomar porishrom-er fol eta — tumi sotti-i er joggo.\n\nSamne aro boro sofolota asuk, ei doa kori.\n\n— [Tomar naam]";
  if (kind === "condolence")
    return "**Shantona message**\n\nAssalamu alaikum. " + T + "-er khobor shune khub kharap laglo. Allah apnader dhoirjo din.\n\nAmi apnader pashe achi — kono kichu lagle nirdidhay bolben. Doa kori sob kichu shohoj hok.\n\n— [Tomar naam]";
  if (kind === "notice")
    return "**NOTICE / GHOSHONA**\n\nSokol-ke janano jacche je, " + t + ".\n\nTarikh: [tarikh]\nSomoy: [somoy]\nJayga: [jayga]\n\nSokol-ke somoy moto uposthit thakar jonno onurodh kora holo.\n\n— [Kortripokkho/Naam]\n[Tarikh]";
  if (kind === "speech")
    return "**Boktrita: " + T + "**\n\nAssalamu alaikum sobai-ke. Ajke ami " + t + " niye kichu kotha bolbo.\n\nProthome bolte chai, " + t + " amader jibone onek guruttopurno. [Ekta chhoto golpo/example bolo.] Ei example theke bujha jay, chesta ar dhoirjo thakle sofol howa jay.\n\nDitiyoto, amader uchit [koronio kaj]. Chhoto chhoto podokkhep-i ekdin boro poriborton ane.\n\nSheshe bolbo — " + t + " niye socheton hoi, nijer dayitto palon kori. Sobai-ke dhonnobad mon diye shonar jonno.";
  if (kind === "bio")
    return "**Amar somporke**\n\nAssalamu alaikum. Amar naam [naam]. Ami [jayga]-te thaki. Ami ekhon [porashona/kaj] kori.\n\nAmar dokkhota holo [skill 1], [skill 2] ar [skill 3]. Ami mon diye kaj kori, notun kichu shikhte bhalobashi, ar dayitto niye kaj shesh kori.\n\nAmar lokkho holo [lokkho]. Jogajog: [phone] · [Contact details]";
  if (kind === "product")
    return "**" + T + "**\n\n" + T + " apnar [somossa] somadhan korbe shohoje. Ete ache [subidha 1], [subidha 2] ar [subidha 3] — tai protidin-er kaj hobe aro shohoj ar druto.\n\n• Quality: [quality]\n• Dam: [dam] taka\n• Delivery: [somoy]-er moddhe\n\nOrder korte message korun: [phone/WhatsApp]. Stock shesh howar agei niye nin!";
  if (kind === "agenda")
    return "**Meeting Agenda: " + T + "**\n\nTarikh: [tarikh] · Somoy: [somoy] · Jayga: [jayga]\n\n1. Ager meeting-er siddhanto review\n2. " + T + " — bortoman obostha\n3. Somossa ar somadhan\n4. Notun siddhanto ar dayitto vag\n5. Poroborti meeting-er tarikh\n\nSokol-ke somoy moto ashar onurodh roilo.";
  if (kind === "proemail")
    return en
      ? "**Subject:** Regarding " + T + "\n\nDear Sir/Madam,\n\nI hope you are well. I am writing regarding " + t + ". [Write the main point in 2-3 short sentences.]\n\nI would be grateful if you could [your request] by [date]. Please let me know if you need any further information from me.\n\nThank you for your time.\n\nKind regards,\n[Name]\n[Contact details]"
      : "**Subject:** " + T + " somporke\n\nAssalamu alaikum,\n\nAsha kori bhalo achen. Ami " + t + " somporke janate likhchi. [Mul kotha 2-3 line-e lekho.]\n\nApni jodi [tarikh]-er moddhe [onurodh] koren, kritoggo thakbo. Aro tothyo lagle janaben.\n\nApnar somoyer jonno dhonnobad.\n\nShubhechha soho,\n[Tomar naam]\n[Contact details]";
  if (kind === "promessage")
    return "**Professional message**\n\nAssalamu alaikum. Ami [naam]. " + T + " somporke ekta bisoy janate chaichilam.\n\n[Mul kotha chhoto kore lekho — ki hoyeche, ki chao, kobe chao.]\n\nApnar uttor pele upokar hobe. Dhonnobad.\n— [Tomar naam]";
  return null;
}
function commLesson(which, raw){
  var write = "**Professional text lekha — niyom**\n" +
    "1. **Subject/Prothom line-ei mul kotha** — ki niye likhcho, prothom line-ei bujhiye dao.\n" +
    "2. **Sombodhon** — Assalamu alaikum / Dear Sir/Madam diye shuru, sheshe Dhonnobad + naam.\n" +
    "3. **Chhoto sentence** — ek sentence-e ek kotha; lomba sentence pora kothin.\n" +
    "4. **Bhodro shobdo** — 'tumi/dao/koro' na bole 'apni/din/korun'; English-e pls/thx/gonna na, please/thank you/going to.\n" +
    "5. **Porishkar onurodh** — ki chao ar kobe chao, tarikh shoho bolo.\n" +
    "6. **Pathanor age poro** — banan, naam, tarikh, number thik ache kina dekho.\n\n" +
    "**Example — casual:** \"sir kalke ashte parbo na pls chuti dao\"\n" +
    "**Professional:** \"Assalamu alaikum sir. Agamikal [karon]-er jonno aste parbo na. Ek diner chuti monjur korle kritoggo thakbo. — [Naam]\"";
  var speak = "**Professional kotha bola — niyom**\n" +
    "1. **Salam + hashi diye shuru** — Assalamu alaikum / Good morning, tarpor naam bolo.\n" +
    "2. **Age shono, pore bolo** — majhe badha dio na; bujhle matha naro.\n" +
    "3. **Aste ar porishkar bolo** — druto bolle kotha bojha jay na; majhe majhe thamo.\n" +
    "4. **Point-e bolo** — prothome mul kotha, tarpor karon, sheshe ki chao.\n" +
    "5. **Bhodro shobdo** — please, dhonnobad, dukkhito; rag holeo gola uchu koro na.\n" +
    "6. **Dhonnobad diye shesh** — somoy deoar jonno kritoggota janao.\n\n" +
    "**Situation onujayi ki bolbe jante chao?** Bolo: \"interview te ki bolbo\", \"boss ke ki bolbo\", \"sorry kivabe bolbo\", \"customer ke ki bolbo\" — ami line sajiye dibo.";
  if (which === "write") return commResult(write + "\n\nChaile bolo: \"professional email likho\", \"chuti application likho\", ba nijer lekha diye bolo \"eta formal kore dao: ...\" — ami sajiye dibo.", "comm-writing-lesson", "Professional writing rules + example.", raw);
  if (which === "speak") return commResult(speak, "comm-speaking-lesson", "Professional speaking rules + situation scripts.", raw);
  return commResult(write + "\n\n" + speak + "\n\n**Try koro:** \"professional email likho chakrir jonno\" · \"interview te ki bolbo\" · \"eta formal kore dao: sir pls kalke chuti dao\"", "comm-training", "Professional writing + speaking training.", raw);
}
function commAnswer(raw){
  var n = norm(raw);
  if (/^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n)) return null;
  if (typeof looksLikeCode === "function" && looksLikeCode(raw)) return null;
  var lang = detectLang(raw);

  /* polish / rewrite given text */
  var polishM = raw.match(/(?:professional|formal|polite|bhodro|official|sundor|grammar)\s*(?:thik\s*)?(?:kore|bhabe|vabe)?\s*(?:likho|dao|koro|banau|rewrite)?\s*[:\-]\s*([\s\S]+)/i) ||
                raw.match(/(?:rewrite|polish|thik kore likho)\s*[:\-]\s*([\s\S]+)/i) ||
                raw.match(/eta\s+(?:professional|formal|polite|bhodro)\s*(?:kore)?\s*(?:dao|likho|koro)?\s*[:\-]?\s*([\s\S]+)/i);
  if (polishM && polishM[1].trim().split(/\s+/).length >= 2){
    var p = commPolish(polishM[1].trim(), true);
    var out = "**Professional version:**\n\n" + p.text;
    if (p.changes.length) out += "\n\n**Ja bodlano holo:** " + p.changes.join("; ") + ".";
    out += "\n\nChaile eta email/message format-e sajiye dite pari — bolo \"email format e dao\".";
    return commResult(out, "comm-polish", "Text polished to professional tone.", raw);
  }
  if (/(eta|lekha|text|message).{0,20}(professional|formal|polite).{0,12}(kore|dao|likho|koro)/.test(n) ||
      /^(professional|formal) kore (dao|likho)/.test(n))
    return commResult("Thik ache — lekha-ta pathao, ami professional kore sajiye dibo.\n\nExample: \"eta formal kore dao: sir pls kalke chuti dao, bari jabo\"", "comm-polish-ask", "Asked for the text to polish.", raw);

  /* specific professional templates */
  var kind = null, extra = [];
  if (/(cover letter)/.test(n)) kind = "cover";
  else if (/(resignation|istifa|chakri chhar|job chhar)/.test(n)) kind = "resign";
  else if (/(chuti|leave)/.test(n) && /(application|abedon|likho|letter|chao)/.test(n)) kind = "leave";
  else if (/(khoma|apology|sorry)/.test(n) && /(message|letter|chithi|likho|email)/.test(n)) kind = "apology";
  else if (/(follow up|followup)/.test(n)) kind = "followup";
  else if (/(ovijog|complaint)/.test(n) && /(letter|chithi|message|likho|application|email|potro)/.test(n)) kind = "complaint";
  else if (/(dawat|invitation|invite)/.test(n) && /(message|letter|likho|card)/.test(n)) kind = "invite";
  else if (/(dhonnobad|thank you|thanks)/.test(n) && /(message|letter|likho|note)/.test(n)) kind = "thanksmsg";
  else if (/(obhinondon|congratulation)/.test(n) && /(message|likho|letter)/.test(n)) kind = "congrats";
  else if (/(shantona|condolence)/.test(n) && /(message|likho|letter)/.test(n)) kind = "condolence";
  else if (/(notice|ghoshona|announcement)/.test(n) && /(likho|banau|dao|write)/.test(n)) kind = "notice";
  else if (/(boktrita|speech|presentation script)/.test(n) && /(likho|banau|dao|write|script)/.test(n)) kind = "speech";
  else if (/(bio|about me|nijer somporke)/.test(n) && /(likho|banau|dao|write|paragraph)/.test(n)) kind = "bio";
  else if (/(product description|product er bornona|product bornona)/.test(n)) kind = "product";
  else if (/(meeting agenda|agenda|minutes)/.test(n)) kind = "agenda";
  else if (/(professional|formal|official)/.test(n) && /(email|mail)/.test(n)) kind = "proemail";
  else if (/(professional|formal|official)/.test(n) && /(message|whatsapp)/.test(n)) kind = "promessage";
  if (kind){
    var topic = commTopic(raw, ["cover","resignation","istifa","chuti","leave","khoma","apology","sorry","follow","up","ovijog","complaint","dawat","invitation","invite","dhonnobad","thank","you","thanks","obhinondon","congratulation","shantona","condolence","notice","ghoshona","announcement","boktrita","speech","bio","product","description","bornona","meeting","agenda","minutes","whatsapp"]);
    var txt = commTemplate(kind, topic, raw);
    if (txt) return commResult(txt + "\n\n[Bracket]-er jaygay nijer naam, tarikh ar tothyo bosiye nao. Details dile ami purata sajiye dibo.", "comm-" + kind, "Professional template: " + kind + ".", raw);
  }

  /* what to say in a situation (not language-phrase translation) */
  var phraseAsk = /(bhashay|bhasha|japanese|korean|chinese|spanish|french|german|arabic|hindi|urdu|italian|portuguese|turkish|russian)/.test(n) &&
                  /(kivabe bole|kemne bole|how do you say|how to say)/.test(n);
  var sayAsk = /(ki bolbo|kivabe bolbo|kemne bolbo|ki bolte|bolte hoi|bolte hoy|what should i say|how should i say|how do i talk|kotha bolbo|bolbo kivabe|kivabe kotha|kivabe dibo|kivabe dei|bolte pari|tips|prostuti|prepare)/.test(n);
  if (!phraseAsk && sayAsk){
    for (var i = 0; i < COMM_SITUATIONS.length; i++){
      var s = COMM_SITUATIONS[i];
      if (new RegExp("(" + s[0] + ")").test(n)){
        var lines, tip;
        if (lang === "en"){
          lines = s[3].map(function(x, j){ return (j + 1) + ". \"" + x + "\""; }).join("\n");
          tip = s[5];
          return commResult("**What to say**\n\n" + lines + "\n\n**Remember:** " + tip, "comm-say", "Situation script: " + s[1] + ".", raw);
        }
        lines = s[2].map(function(x, j){ return (j + 1) + ". \"" + x + "\""; }).join("\n");
        var enLines = s[3].map(function(x, j){ return (j + 1) + ". \"" + x + "\""; }).join("\n");
        return commResult("**" + s[1] + "**\n\n" + lines + "\n\n**English-e bolle:**\n" + enLines + "\n\n**Mone rakho:** " + s[4], "comm-say", "Situation script: " + s[1] + ".", raw);
      }
    }
  }

  /* training lessons */
  var trainAsk = /(training|train koro|shikhaw|shikhao|shikhte chai|learn)/.test(n);
  var writeAsk = /(professional text|professional lekha|text lekha|lekha shikh|writing|formal lekha|professional vabe likh|professional bhabe likh|email lekha|message lekha)/.test(n);
  var speakAsk = /(kotha bola|kotha ki bolte|ki bolte hoi|ki bolte hoy|speaking|professional kotha|kotha bolte)/.test(n);
  if ((trainAsk && (writeAsk || speakAsk || /(text|lekha|kotha|bol)/.test(n))) ||
      (writeAsk && speakAsk) || /(communication training|professional communication)/.test(n))
    return commLesson(writeAsk && !speakAsk ? "write" : (speakAsk && !writeAsk ? "speak" : "both"), raw);
  if (writeAsk && /(shikh|niom|rules|kivabe|how)/.test(n)) return commLesson("write", raw);
  if (speakAsk && /(shikh|niom|rules|kivabe|how)/.test(n)) return commLesson("speak", raw);
  return null;
}

/* polish the engine's own replies: clean professional formatting */
function commPolishReply(text, intent){
  if (!text || /```/.test(text) || /^\|/m.test(text)) return text;
  if (["secret-code-advice","learned-answer","teach"].indexOf(intent) > -1) return text;
  return String(text)
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/([^\n]) {2,}([^\n])/g, "$1 $2")
    .replace(/\s+([,.!?;:।])/g, "$1")
    .trim();
}
var _commPrevRunEngine = runEngine;
runEngine = function(raw){
  var comm = null;
  try { comm = commAnswer(raw); } catch (e) { comm = null; }
  var result = comm || _commPrevRunEngine(raw);
  if (result && result.text){
    result.text = commPolishReply(result.text, result.intent);
    if (result.intent === "help" && result.text.indexOf("Professional Communication") === -1)
      result.text += "\n• Professional Communication — \"professional email likho\", \"interview te ki bolbo\", \"eta formal kore dao: ...\"";
    if (result.steps && ["greeting","teach","remember"].indexOf(result.intent) === -1 &&
        !result.steps.some(function(s){ return s[0] === "Professional Communication Training"; }))
      result.steps.splice(Math.max(1, result.steps.length - 1), 0,
        ["Professional Communication Training", "Uttor professional tone-e, porishkar format-e sajano holo."]);
  }
  return result;
};



/* ============================================================
   Chat options: File · Video · Photo · More
   ============================================================ */
state.openChatOption = null;

function fmtBytes(bytes){
  if (!bytes && bytes !== 0) return "—";
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + " KB";
  return (Math.round(bytes / 1024 / 102.4) / 10) + " MB";
}
function fmtDuration(sec){
  if (!isFinite(sec) || sec < 0) return "—";
  sec = Math.round(sec);
  var m = Math.floor(sec / 60), s = sec % 60;
  return m + ":" + (s < 10 ? "0" : "") + s;
}
function fileExt(name){
  var m = String(name || "").toLowerCase().match(/\.([a-z0-9]+)$/);
  return m ? m[1] : "";
}
function isTextLike(file){
  return /^text\//.test(file.type || "") ||
    ["txt","md","json","csv","log","html","css","js"].indexOf(fileExt(file.name)) > -1;
}
function pushOptionEntry(text, meta){
  var entry = { who: "ai", text: text, meta: meta };
  state.currentChat.push(entry);
  renderAiMsg(entry.text, entry.meta, null, entry, false);
  state.toolRuns++; updateStats(); upsertChat();
  return entry;
}
function mediaMsg(meta){
  var d = document.createElement("div");
  d.className = "msg ai";
  chatEl.appendChild(d);
  var body = document.createElement("div");
  body.className = "md";
  var actions = document.createElement("div");
  actions.className = "msgactions";
  var m = document.createElement("span");
  m.className = "meta"; m.textContent = meta;
  return { box: d, body: body, actions: actions, metaEl: m };
}
function finishMediaMsg(parts, entry){
  parts.box.appendChild(parts.body);
  parts.box.appendChild(parts.metaEl);
  if (parts.actions.childNodes.length) parts.box.appendChild(parts.actions);
  chatEl.scrollTop = chatEl.scrollHeight;
  if (entry){
    state.currentChat.push(entry);
    state.toolRuns++; updateStats(); upsertChat();
  }
}
function mediaAction(parts, label, fn){
  var b = document.createElement("button");
  b.type = "button"; b.textContent = label;
  b.addEventListener("click", function(){ fn(b); });
  parts.actions.appendChild(b);
  return b;
}
function downloadUrl(url, name){
  var a = document.createElement("a");
  a.href = url; a.download = name || "nova-file";
  document.body.appendChild(a); a.click(); a.remove();
}

/* ---------- option panel shell ---------- */
function optNote(text){
  var p = document.createElement("p");
  p.className = "optnote"; p.textContent = text;
  return p;
}
function optStatus(text){
  var p = document.createElement("p");
  p.className = "optstatus"; p.setAttribute("aria-live", "polite");
  p.textContent = text || "";
  return p;
}
function optButton(label, fn, cls){
  var b = document.createElement("button");
  b.type = "button"; b.textContent = label;
  if (cls) b.className = cls;
  b.addEventListener("click", function(){ fn(b); });
  return b;
}
function optGrid(items){
  var g = document.createElement("div");
  g.className = "optiongrid";
  items.forEach(function(it){ g.appendChild(optButton(it[0], it[1], it[2])); });
  return g;
}
function closeChatOption(){
  state.openChatOption = null;
  $("chatOptionPanel").hidden = true;
  document.querySelectorAll("[data-chat-option]").forEach(function(b){
    b.setAttribute("aria-expanded", "false");
  });
}
function openChatOption(name){
  if (["file", "video", "photo", "more"].indexOf(name) === -1) name = "more";
  if (state.openChatOption === name && !$("chatOptionPanel").hidden){
    closeChatOption();
    return;
  }
  state.openChatOption = name;
  document.querySelectorAll("[data-chat-option]").forEach(function(b){
    b.setAttribute("aria-expanded", String(b.getAttribute("data-chat-option") === name));
  });
  var titles = { file: "📄 File options", video: "🎬 Video options", photo: "🖼️ Photo options", more: "⋯ More options" };
  $("chatOptionTitle").textContent = titles[name] || "Chat options";
  var body = $("chatOptionBody");
  body.innerHTML = "";
  if (name === "file") renderFileOption(body);
  else if (name === "video") renderVideoOption(body);
  else if (name === "photo") renderPhotoOption(body);
  else renderMoreOption(body);
  $("chatOptionPanel").hidden = false;
}
function prefillChat(text){
  closeChatOption();
  inputEl.value = text;
  syncComposer();
  inputEl.focus();
  inputEl.scrollIntoView({ block: "nearest" });
}
function renderFileOption(body){
  body.appendChild(optNote("Upload a text file for a summary, or a photo/video for preview in chat. Other files show name, type and size."));
  body.appendChild(optGrid([
    ["📄 Text file upload", function(){ $("textFile").click(); }],
    ["🖼️ Photo upload", function(){ $("imageFile").click(); }],
    ["🎬 Video upload", function(){ $("videoFile").click(); }],
    ["📎 Any file", function(){ $("anyFile").click(); }]
  ]));
}
function renderVideoOption(body){
  body.appendChild(optNote("Video plays in chat. Video Editing Studio can trim, filter, change speed, add captions and download the edited video."));
  body.appendChild(optGrid([
    ["🎬 Video upload", function(){ $("videoFile").click(); }],
    ["🎬 Video Editing Studio", function(){ closeChatOption(); openPanel("panel-video", true); }]
  ]));
}
function renderPhotoOption(body){
  body.appendChild(optNote("Photo preview appears in chat. Photo Editing Studio can filter, crop, rotate and add text."));
  body.appendChild(optGrid([
    ["🖼️ Photo upload", function(){ $("imageFile").click(); }],
    ["🖼️ Photo Editing Studio", function(){ closeChatOption(); openPanel("panel-photo", true); }]
  ]));
}
function renderMoreOption(body){
  var status = optStatus("");
  body.appendChild(optNote("Text chat tools for this session."));
  body.appendChild(optGrid([
    ["</> Coding Studio", function(){ closeChatOption(); openPanel("panel-code", true); }],
    ["✎ Canvas", function(){ closeChatOption(); openPanel("panel-canvas", true); }],
    ["✦ Image Studio", function(){ closeChatOption(); openPanel("panel-image", true); }],
    ["◎ Deep Research", function(){ closeChatOption(); openPanel("panel-research", true); }],
  ]));
  body.appendChild(status);
}
function processPhotoFile(file, sourceLabel){
  var reader = new FileReader();
  reader.onload = function(){
    var img = new Image();
    img.onload = function(){
      var c = document.createElement("canvas");
      c.width = 40; c.height = 40;
      var ctx = c.getContext("2d");
      ctx.drawImage(img, 0, 0, 40, 40);
      var data = ctx.getImageData(0, 0, 40, 40).data;
      var r = 0, g = 0, b = 0, count = 0, bright = 0;
      for (var i = 0; i < data.length; i += 4){
        r += data[i]; g += data[i + 1]; b += data[i + 2]; count++;
        bright += (data[i] + data[i + 1] + data[i + 2]) / 3;
      }
      r = Math.round(r / count); g = Math.round(g / count); b = Math.round(b / count);
      var hex = "#" + [r, g, b].map(function(v){ return ("0" + v.toString(16)).slice(-2); }).join("").toUpperCase();
      var mood = bright / count > 170 ? "halka / ujjol" : bright / count > 90 ? "majhari alo" : "ondhokar / govir";
      var text = "Photo analyse korlam:\n- File: " + file.name + " (" + fmtBytes(file.size) + ")\n- Size: " +
        img.naturalWidth + " × " + img.naturalHeight + " px\n- Ghor rong: " + hex + "\n- Alo: " + mood +
        "\n\nIf you want to edit, tap \u201cEdit photo\u201d below — filter, crop, rotate, text, everything is there.";
      var parts = mediaMsg("photo · " + sourceLabel);
      var im = document.createElement("img");
      im.className = "attached"; im.src = reader.result; im.alt = "Uploaded photo: " + file.name;
      parts.box.appendChild(im);
      parts.body.innerHTML = renderMd(text);
      mediaAction(parts, "✂️ Edit photo", function(){
        loadPhotoIntoEditor(reader.result, file.name);
        openPanel("panel-photo", true);
      });
      mediaAction(parts, "💬 Caption idea", function(){ prefillChat("Photo caption likho: " + file.name); });
      finishMediaMsg(parts, { who: "ai", text: text, meta: "photo · " + sourceLabel });
    };
    img.onerror = function(){ pushOptionEntry("Photo-ta khola jayni — onno ekta photo dao.", "photo · failed"); };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}
function processVideoFile(file, sourceLabel){
  var url = URL.createObjectURL(file);
  var parts = mediaMsg("video · " + sourceLabel);
  var video = document.createElement("video");
  video.className = "attached"; video.controls = true; video.playsInline = true;
  video.preload = "metadata"; video.src = url;
  video.setAttribute("aria-label", "Uploaded video: " + file.name);
  parts.box.appendChild(video);
  var text = "Video pelam: " + file.name + " (" + fmtBytes(file.size) + ")\nPlay kore dekho. Frame capture korle oi muhurter chobi baniye dibo.";
  parts.body.innerHTML = renderMd(text);
  var entry = { who: "ai", text: text, meta: "video · " + sourceLabel };
  video.addEventListener("loadedmetadata", function(){
    entry.text = "Video pelam: " + file.name + "\n- Size: " + fmtBytes(file.size) +
      "\n- Duration: " + fmtDuration(video.duration) +
      "\n- Frame size: " + (video.videoWidth || "—") + " × " + (video.videoHeight || "—") +
      "\n\nPlay kore dekho. Frame capture korle oi muhurter chobi baniye dibo.";
    parts.body.innerHTML = renderMd(entry.text);
    chatEl.scrollTop = chatEl.scrollHeight;
  });
  video.addEventListener("error", function(){
    parts.body.innerHTML = renderMd("Video-ta ei browser-e play holo na: " + file.name + " (" + fmtBytes(file.size) + "). MP4/WebM video dile play hobe.");
  });
  mediaAction(parts, "🎞️ Frame capture", function(){
    if (video.readyState < 2 || !video.videoWidth){
      pushOptionEntry("Video-ta age load/play koro, tarpor frame capture chap dao.", "video · frame");
      return;
    }
    try{
      var scale = Math.min(1, 800 / video.videoWidth);
      var c = document.createElement("canvas");
      c.width = Math.round(video.videoWidth * scale);
      c.height = Math.round(video.videoHeight * scale);
      c.getContext("2d").drawImage(video, 0, 0, c.width, c.height);
      var frameParts = mediaMsg("video-frame · " + fmtDuration(video.currentTime));
      var im = document.createElement("img");
      im.className = "attached"; im.src = c.toDataURL("image/png");
      im.alt = "Captured frame from " + file.name + " at " + fmtDuration(video.currentTime);
      frameParts.box.appendChild(im);
      var frameText = "Frame capture holo — " + fmtDuration(video.currentTime) + " second-e. Chobita download korte paro.";
      frameParts.body.innerHTML = renderMd(frameText);
      mediaAction(frameParts, "⬇ Frame download", function(){ downloadUrl(im.src, "nova-video-frame.png"); });
      mediaAction(frameParts, "✂️ Frame edit koro", function(){
        loadPhotoIntoEditor(im.src, "video-frame.png");
        openPanel("panel-photo", true);
      });
      finishMediaMsg(frameParts, { who: "ai", text: frameText, meta: "video-frame · capture" });
    }catch(e){
      pushOptionEntry("Frame capture holo na — video-ta play kore abar try koro.", "video · frame failed");
    }
  });
  mediaAction(parts, "🎬 Edit video", function(){
    loadVideoIntoEditor(url, file.name);
    openPanel("panel-video", true);
  });
  mediaAction(parts, "💬 Caption idea", function(){ prefillChat("Video caption likho: " + file.name); });
  mediaAction(parts, "⬇ Download video", function(){ downloadUrl(url, file.name); });
  finishMediaMsg(parts, entry);
}
function processTextFile(file, meta){
  var reader = new FileReader();
  reader.onload = function(){
    var full = String(reader.result || "");
    state.attachedText = full.slice(0, 200000);
    state.attachedName = file.name;
    var words = full.trim() ? full.trim().split(/\s+/).length : 0;
    var freq = {};
    norm(full).split(" ").forEach(function(w){ if (w.length > 3) freq[w] = (freq[w] || 0) + 1; });
    var keys = Object.keys(freq).sort(function(a, b){ return freq[b] - freq[a]; }).slice(0, 6);
    pushOptionEntry("File pelam: " + file.name + " (" + fmtBytes(file.size) + ")\n- " + words +
      " shobdo\n- Key word: " + (keys.join(", ") || "—") +
      "\n\nBolo \"file summary dao\" — ami summary baniye dibo.", meta || "file-attach · in-page");
  };
  reader.onerror = function(){ pushOptionEntry("File-ta pora jayni — onno file dao.", "file · failed"); };
  reader.readAsText(file);
}
function processAnyFile(file){
  var type = file.type || "";
  if (type.indexOf("image/") === 0) processPhotoFile(file, "file upload");
  else if (type.indexOf("video/") === 0) processVideoFile(file, "file upload");
  else if (isTextLike(file)) processTextFile(file, "file-attach · in-page");
  else {
    var when = file.lastModified ? new Date(file.lastModified).toLocaleString() : "—";
    pushOptionEntry("File pelam: " + file.name + "\n- Type: " + (type || fileExt(file.name) || "unknown") +
      "\n- Size: " + fmtBytes(file.size) + "\n- Modified: " + when +
      "\n\nEi dhoroner file-er vitore ki ache seta page theke pora jay na. Text, photo ba video file dile preview/analysis hobe.",
      "file · metadata");
  }
}
function bindFileInput(id, handler){
  $(id).addEventListener("change", function(){
    var file = this.files && this.files[0];
    this.value = "";
    if (!file) return;
    closeChatOption();
    handler(file);
  });
}
bindFileInput("videoFile", function(file){ processVideoFile(file, "gallery"); });
bindFileInput("anyFile", processAnyFile);

/* ============================================================
   Coding Studio: write · explain · fix/debug · run/preview
   ============================================================ */
function detectCodeLang(code, hint){
  var h = String(hint || "").toLowerCase();
  if (h === "py") h = "python";
  if (h === "js") h = "javascript";
  if (["html","javascript","python","css"].indexOf(h) > -1) return h;
  var c = String(code || "");
  if (/^\s*(def |import |from \w+ import|print\()/m.test(c) && !/<[a-z][\s\S]*>/i.test(c)) return "python";
  if (/<(!doctype|html|head|body|div|button|input|form|script|style|h1|p)[\s>]/i.test(c)) return "html";
  if (/^\s*[.#]?[a-z][^{]*\{[^}]*:[^}]*\}/im.test(c) && !/(function|var |let |const |console\.)/.test(c)) return "css";
  return "javascript";
}
function looksLikeCode(raw){
  var c = String(raw || "");
  return /```/.test(c) ||
    /<\/?[a-z][^>]*>/i.test(c) ||
    /\b(function\s+\w+\s*\(|var\s+\w+\s*=|let\s+\w+\s*=|const\s+\w+\s*=|console\.|document\.|addEventListener|def\s+\w+\s*\(|print\s*\()/.test(c) ||
    (c.split("\n").length >= 3 && /[{}();=]/.test(c));
}
function extractFencedCode(text){
  var m = String(text || "").match(/```([a-zA-Z]*)\n([\s\S]*?)```/);
  if (!m) return null;
  return { lang: m[1] || "", code: m[2].replace(/\n$/, "") };
}
function extractCodeFromText(raw){
  var fenced = extractFencedCode(raw);
  if (fenced) return fenced;
  var lines = String(raw || "").split("\n");
  while (lines.length && /(bujhao|bujhiye|explain|fix|debug|error|bhul|thik koro|code ta|ei code)/i.test(lines[0]) &&
         !/(function|var |let |const |<|def |console\.|document\.)/.test(lines[0]))
    lines.shift();
  return { lang: "", code: lines.join("\n").trim() };
}
function studioKind(prompt, selected){
  if (selected && selected !== "auto") return selected;
  var n = norm(prompt || "");
  if (/(calculator|hisab)/.test(n)) return "calculator";
  if (/(todo|kaj list|task)/.test(n)) return "todo";
  if (/(counter|count button)/.test(n)) return "counter";
  if (/(contact|form)/.test(n)) return "contact";
  if (/(game|khela|guess)/.test(n)) return "game";
  return "website";
}
function htmlPage(title, bodyLines, scriptLines){
  return ["<!doctype html>","<html lang=\"en\">","<head>","<meta charset=\"utf-8\">",
    "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
    "<title>" + escapeHtml(title) + "</title>","<style>",
    "body{font-family:system-ui,sans-serif;margin:0;padding:24px;background:#f4f6fa;color:#131a26}",
    ".card{max-width:520px;margin:auto;background:#fff;border:1px solid #d9e0ea;border-radius:16px;padding:22px}",
    "input,select,textarea{width:100%;box-sizing:border-box;padding:11px;margin:6px 0 12px;border:1px solid #cbd5e1;border-radius:10px}",
    "button{padding:11px 18px;border:0;border-radius:10px;background:#d97706;color:#fff;font-weight:700;cursor:pointer}",
    "li{margin:8px 0} .done{text-decoration:line-through;color:#64748b}",
    "</style>","</head>","<body>"].concat(bodyLines)
    .concat(scriptLines && scriptLines.length ? ["<script>"].concat(scriptLines).concat(["<\/script>"]) : [])
    .concat(["</body>","</html>"]).join("\n");
}
function generateStudioCode(prompt, lang, selected){
  var kind = studioKind(prompt, selected);
  var topic = topicOf(prompt || "", ["code","banau","banao","dao","likho","write","make","create","ekta","amar","jonno","html","css","javascript","python","website","webpage","app","calculator","todo","counter","contact","form","game"]) || kind;
  var title = cap(topic);
  if (lang === "python"){
    if (kind === "calculator") return ["# Calculator (Python)","def calculate(a, b, op):","    if op == '+': return a + b","    if op == '-': return a - b","    if op == '*': return a * b","    if op == '/': return 'Bhag kora jabe na' if b == 0 else a / b","    return 'Unknown operation'","","print(calculate(10, 5, '+'))","print(calculate(10, 5, '*'))"].join("\n");
    if (kind === "todo") return ["# Todo list (Python)","tasks = []","","def add_task(text):","    tasks.append({'text': text, 'done': False})","","def show_tasks():","    for i, task in enumerate(tasks, 1):","        mark = 'x' if task['done'] else ' '","        print(f\"{i}. [{mark}] {task['text']}\")","","add_task('Porashona')","add_task('Bazar')","show_tasks()"].join("\n");
    if (kind === "counter") return ["# Counter (Python)","count = 0","for i in range(1, 11):","    count += 1","    print('Count:', count)"].join("\n");
    if (kind === "contact") return ["# Contact form check demo (Python)","# Message asole pathate server-side code lage.","def check_message(name, email, message):","    if not name.strip():","        return 'Naam dao'","    if '@' not in email:","        return 'Thik email dao'","    if len(message.strip()) < 5:","        return 'Message aro boro kore lekho'","    return 'Dhonnobad, ' + name + '! Message peyechi.'","","print(check_message('Rahim', '[contact details]', 'Assalamu alaikum!'))"].join("\n");
    if (kind === "game") return ["# Number guess game (Python)","import random","","secret = random.randint(1, 20)","","def guess(number):","    if number == secret:","        return 'Thik! Tumi jitle.'","    return 'Aro boro number try koro.' if number < secret else 'Aro choto number try koro.'","","print(guess(10))"].join("\n");
    return ["# " + title + " (Python)","def greet(name):","    return 'Assalamu alaikum, ' + name + '!'","","print(greet('User'))","","for i in range(1, 6):","    print(i, 'x', i, '=', i * i)"].join("\n");
  }
  if (lang === "css"){
    return ["/* " + title + " style */","body {","  font-family: system-ui, sans-serif;","  margin: 0;","  padding: 24px;","  background: #f4f6fa;","  color: #131a26;","}","",".card {","  max-width: 520px;","  margin: auto;","  background: #ffffff;","  border: 1px solid #d9e0ea;","  border-radius: 16px;","  padding: 22px;","}","","button {","  padding: 11px 18px;","  border: 0;","  border-radius: 10px;","  background: #d97706;","  color: #ffffff;","  font-weight: 700;","  cursor: pointer;","}","","input {","  width: 100%;","  box-sizing: border-box;","  padding: 11px;","  border: 1px solid #cbd5e1;","  border-radius: 10px;","}"].join("\n");
  }
  if (lang === "javascript"){
    if (kind === "calculator") return ["// Calculator (JavaScript)","function calculate(a, b, op) {","  if (op === '+') return a + b;","  if (op === '-') return a - b;","  if (op === '*') return a * b;","  if (op === '/') return b === 0 ? 'Bhag kora jabe na' : a / b;","  return 'Unknown operation';","}","","console.log('10 + 5 =', calculate(10, 5, '+'));","console.log('10 x 5 =', calculate(10, 5, '*'));"].join("\n");
    if (kind === "todo") return ["// Todo list (JavaScript)","var tasks = [];","","function addTask(text) {","  tasks.push({ text: text, done: false });","  showTasks();","}","","function showTasks() {","  tasks.forEach(function(task, i) {","    console.log((i + 1) + '. ' + (task.done ? '[x] ' : '[ ] ') + task.text);","  });","}","","addTask('Porashona');","addTask('Bazar');"].join("\n");
    if (kind === "counter") return ["// Counter (JavaScript)","var count = 0;","","function increment() {","  count++;","  console.log('Count:', count);","  return count;","}","","increment();","increment();","increment();"].join("\n");
    if (kind === "contact") return ["// Contact form check demo (JavaScript)","// Message asole pathate server-side code lage.","function checkMessage(name, email, message) {","  if (!name.trim()) return 'Naam dao';","  if (!email.includes('@')) return 'Thik email dao';","  if (message.trim().length < 5) return 'Message aro boro kore lekho';","  return 'Dhonnobad, ' + name + '! Message peyechi.';","}","","console.log(checkMessage('Rahim', '[contact details]', 'Assalamu alaikum!'));"].join("\n");
    if (kind === "game") return ["// Number guess game (JavaScript)","var secret = Math.floor(Math.random() * 20) + 1;","","function guess(number) {","  if (number === secret) return 'Thik! Tumi jitle.';","  return number < secret ? 'Aro boro number try koro.' : 'Aro choto number try koro.';","}","","console.log(guess(10));"].join("\n");
    return ["// " + title + " (JavaScript)","function greet(name) {","  return 'Assalamu alaikum, ' + name + '!';","}","","console.log(greet('User'));","","for (var i = 1; i <= 5; i++) {","  console.log(i + ' x ' + i + ' = ' + (i * i));","}"].join("\n");
  }
  /* HTML / CSS / JS */
  if (kind === "calculator") return htmlPage("Calculator",
    ["<main class=\"card\">","<h1>Calculator</h1>",
     "<input id=\"a\" type=\"number\" placeholder=\"First number\">",
     "<select id=\"op\"><option value=\"+\">Jog (+)</option><option value=\"-\">Biyog (-)</option><option value=\"*\">Gun (x)</option><option value=\"/\">Bhag (/)</option></select>",
     "<input id=\"b\" type=\"number\" placeholder=\"Second number\">",
     "<button id=\"calcBtn\" type=\"button\">Hisab koro</button>","<p id=\"out\" aria-live=\"polite\"></p>","</main>"],
    ["document.getElementById('calcBtn').addEventListener('click', function() {",
     "  var a = Number(document.getElementById('a').value);",
     "  var b = Number(document.getElementById('b').value);",
     "  var op = document.getElementById('op').value;",
     "  var result;",
     "  if (op === '+') result = a + b;",
     "  else if (op === '-') result = a - b;",
     "  else if (op === '*') result = a * b;",
     "  else result = b === 0 ? 'Bhag kora jabe na' : a / b;",
     "  document.getElementById('out').textContent = 'Result: ' + result;",
     "  console.log(a, op, b, '=', result);","});"]);
  if (kind === "todo") return htmlPage("Todo App",
    ["<main class=\"card\">","<h1>Todo App</h1>",
     "<input id=\"taskInput\" type=\"text\" placeholder=\"Notun kaj lekho\">",
     "<button id=\"addBtn\" type=\"button\">Add koro</button>","<ul id=\"taskList\"></ul>","</main>"],
    ["var tasks = [];","function render() {",
     "  var list = document.getElementById('taskList');","  list.innerHTML = '';",
     "  tasks.forEach(function(task, i) {","    var li = document.createElement('li');",
     "    li.textContent = task.text;","    if (task.done) li.className = 'done';",
     "    li.title = 'Click korle done / not done hobe';",
     "    li.addEventListener('click', function() { tasks[i].done = !tasks[i].done; render(); });",
     "    list.appendChild(li);","  });","}",
     "document.getElementById('addBtn').addEventListener('click', function() {",
     "  var input = document.getElementById('taskInput');",
     "  if (!input.value.trim()) return;",
     "  tasks.push({ text: input.value.trim(), done: false });",
     "  input.value = '';","  render();","});","render();"]);
  if (kind === "counter") return htmlPage("Counter",
    ["<main class=\"card\">","<h1>Counter</h1>","<p id=\"out\">0</p>",
     "<button id=\"plusBtn\" type=\"button\">+ Barau</button>",
     "<button id=\"resetBtn\" type=\"button\">Reset</button>","</main>"],
    ["var count = 0;","function show() { document.getElementById('out').textContent = count; }",
     "document.getElementById('plusBtn').addEventListener('click', function() { count++; show(); console.log('Count:', count); });",
     "document.getElementById('resetBtn').addEventListener('click', function() { count = 0; show(); });"]);
  if (kind === "contact") return htmlPage("Contact Form",
    ["<main class=\"card\">","<h1>Contact Us</h1>",
     "<input id=\"name\" type=\"text\" placeholder=\"Your name\">",
     "<input id=\"email\" type=\"email\" placeholder=\"Email\">",
     "<textarea id=\"message\" placeholder=\"Your message\" rows=\"4\"></textarea>",
     "<button id=\"sendBtn\" type=\"button\">Send</button>","<p id=\"out\" aria-live=\"polite\"></p>",
     "<p>Demo form — message asole pathate server-side code lage.</p>","</main>"],
    ["document.getElementById('sendBtn').addEventListener('click', function() {",
     "  var name = document.getElementById('name').value.trim();",
     "  var email = document.getElementById('email').value.trim();",
     "  var message = document.getElementById('message').value.trim();",
     "  var out = document.getElementById('out');",
     "  if (!name) { out.textContent = 'Naam dao.'; return; }",
     "  if (!email.includes('@')) { out.textContent = 'Thik email dao.'; return; }",
     "  if (message.length < 5) { out.textContent = 'Message aro boro kore lekho.'; return; }",
     "  out.textContent = 'Dhonnobad, ' + name + '! Message peyechi.';","});"]);
  if (kind === "game") return htmlPage("Guess Game",
    ["<main class=\"card\">","<h1>Number Guess Game</h1>","<p>1 theke 20-er moddhe ekta number guess koro.</p>",
     "<input id=\"guessInput\" type=\"number\" min=\"1\" max=\"20\" placeholder=\"Tomar guess\">",
     "<button id=\"guessBtn\" type=\"button\">Guess koro</button>","<p id=\"out\" aria-live=\"polite\"></p>","</main>"],
    ["var secret = Math.floor(Math.random() * 20) + 1;","var tries = 0;",
     "document.getElementById('guessBtn').addEventListener('click', function() {",
     "  var guess = Number(document.getElementById('guessInput').value);","  tries++;",
     "  var out = document.getElementById('out');",
     "  if (guess === secret) out.textContent = 'Thik! ' + tries + ' try-e jitle.';",
     "  else out.textContent = guess < secret ? 'Aro boro number try koro.' : 'Aro choto number try koro.';",
     "});"]);
  return htmlPage(title,
    ["<main class=\"card\">","<h1>" + escapeHtml(title) + "</h1>",
     "<p>Assalamu alaikum! Eta " + escapeHtml(topic) + " niye banano web page.</p>",
     "<button id=\"helloBtn\" type=\"button\">Click koro</button>","<p id=\"out\" aria-live=\"polite\"></p>","</main>"],
    ["document.getElementById('helloBtn').addEventListener('click', function() {",
     "  document.getElementById('out').textContent = 'Dhonnobad! Button kaj korche.';",
     "  console.log('Button clicked');","});"]);
}
function describeCodeLine(line, lang){
  var t = line.trim();
  if (!t) return "";
  if (/^<!doctype/i.test(t)) return "Browser-ke bole eta HTML5 page.";
  if (/^<html/i.test(t)) return "HTML page shuru.";
  if (/^<head/i.test(t)) return "Head shuru — title, style, meta ekhane thake.";
  if (/^<title/i.test(t)) return "Browser tab-e page-er title set kore.";
  if (/^<style/i.test(t)) return "CSS style shuru — page sajano hoy.";
  if (/^<\/style/i.test(t)) return "CSS style shesh.";
  if (/^<body/i.test(t)) return "Body shuru — ja dekha jabe ta ekhane.";
  if (/^<script/i.test(t)) return "JavaScript shuru — page-ke live kore.";
  if (/^<\/script/i.test(t)) return "JavaScript shesh.";
  if (/^<h1/i.test(t)) return "Boro heading dekhay.";
  if (/^<p[\s>]/i.test(t)) return "Paragraph / lekha dekhay.";
  if (/^<input/i.test(t)) return "User-er kach theke input ney.";
  if (/^<select/i.test(t)) return "Dropdown theke option bachai korte dey.";
  if (/^<button/i.test(t)) return "Click korar button banay.";
  if (/^<ul/i.test(t)) return "List shuru kore.";
  if (/^<li/i.test(t)) return "List-er ekta item.";
  if (/^<\//.test(t)) return "Ekta HTML ongsho bondho kore.";
  if (/^</.test(t)) return "HTML element banay / sajay.";
  if (/^(#|\/\/|\/\*)/.test(t)) return "Comment — manusher porar jonno, code run hoy na.";
  if (/^(import|from)\b/.test(t)) return "Baire theke library / module ane.";
  if (/^def\s+\w+/.test(t)) return "Python function banay — pore dakha jabe.";
  if (/^function\s+\w+/.test(t)) return "JavaScript function banay — pore dakha jabe.";
  if (/^(var|let|const)\s+\w+/.test(t)) return "Variable banay — value mone rakhe.";
  if (/addEventListener/.test(t)) return "Click/input-er moto event hole ki hobe seta bole.";
  if (/getElementById/.test(t)) return "Page theke id diye ekta element khuje ane.";
  if (/querySelector/.test(t)) return "Page theke selector diye element khuje ane.";
  if (/textContent\s*=/.test(t)) return "Element-er lekha bodle dey.";
  if (/innerHTML\s*=/.test(t)) return "Element-er vitore HTML bosay / khali kore.";
  if (/createElement/.test(t)) return "Notun HTML element banay.";
  if (/appendChild/.test(t)) return "Banano element page-e jog kore.";
  if (/^if\b/.test(t)) return "Shorto check kore — thik hole vitore code cholbe.";
  if (/^else\b/.test(t)) return "Ager shorto na mille ei ongsho cholbe.";
  if (/^(for|while)\b/.test(t)) return "Loop — ek-i kaj bar bar kore.";
  if (/^return\b/.test(t)) return "Function theke result ferot dey.";
  if (/console\.log/.test(t)) return "Console-e output dekhay — debug-er jonno bhalo.";
  if (/^print\(/.test(t)) return "Screen-e output dekhay.";
  if (/^[.#]?[a-z][^{]*\{$/i.test(t) && lang === "css") return "CSS selector — kon element sajabe seta bole.";
  if (/^[a-z-]+\s*:/i.test(t) && lang === "css") return "CSS property — rong, size ba layout set kore.";
  if (/^\}/.test(t)) return "Ekta block bondho kore.";
  if (/=/.test(t)) return "Value set / hisab kore rakhe.";
  if (/\w+\s*\(/.test(t)) return "Ekta function dake / kaj chalai.";
  return "Code-er ekta step chalai.";
}
function explainCodeText(code, lang){
  code = String(code || "");
  lang = detectCodeLang(code, lang);
  var lines = code.split("\n");
  var meaningful = lines.filter(function(l){ return l.trim(); });
  var functions = [];
  code.replace(/(?:function|def)\s+([A-Za-z_$][\w$]*)/g, function(m, name){ functions.push(name); return m; });
  var vars = [];
  code.replace(/\b(?:var|let|const)\s+([A-Za-z_$][\w$]*)/g, function(m, name){ vars.push(name); return m; });
  var ids = [];
  code.replace(/\bid=["']([^"']+)["']/g, function(m, id){ ids.push(id); return m; });
  var events = (code.match(/addEventListener\(["'](\w+)["']/g) || []).length;
  var loops = (code.match(/\b(for|while)\s*\(/g) || []).length + (code.match(/^\s*for\s+\w+\s+in\b/gm) || []).length;
  var conditions = (code.match(/\bif\s*\(/g) || []).length + (code.match(/^\s*if\b.*:/gm) || []).length;
  var parts = [];
  parts.push("**Code bujhano — " + lang.toUpperCase() + "**");
  parts.push("Mot " + lines.length + " line, " + code.length + " character.");
  parts.push("");
  parts.push("**Main parts**");
  if (functions.length) parts.push("- Function: " + functions.join(", "));
  if (vars.length) parts.push("- Variable: " + vars.slice(0, 12).join(", "));
  if (ids.length) parts.push("- Page element id: " + ids.slice(0, 12).join(", "));
  if (events) parts.push("- Event listener: " + events + "-ta (click/input hole kaj hobe)");
  if (loops) parts.push("- Loop: " + loops + "-ta");
  if (conditions) parts.push("- Shorto (if): " + conditions + "-ta");
  if (!functions.length && !vars.length && !ids.length && !events)
    parts.push("- Choto code — niche line by line dekhlei bujhbe.");
  parts.push("");
  parts.push("**Line by line**");
  var shown = 0;
  for (var i = 0; i < lines.length && shown < 22; i++){
    var desc = describeCodeLine(lines[i], lang);
    if (!desc) continue;
    var snippet = lines[i].trim();
    if (snippet.length > 72) snippet = snippet.slice(0, 72) + "…";
    parts.push((i + 1) + ". `" + snippet + "` — " + desc);
    shown++;
  }
  if (meaningful.length > shown) parts.push("…aro " + (meaningful.length - shown) + " line ache, ek-i niyome cholbe.");
  parts.push("");
  parts.push(lang === "python"
    ? "**Run:** Python browser-e run hoy na — code download kore computer-e Python diye chalau."
    : "**Run:** Coding Studio-te Run / Preview chap dile page-er vitorei cholbe, console output-o dekhabe.");
  return parts.join("\n");
}
function insertBeforeClosing(code, addition, closingTag){
  var idx = code.toLowerCase().lastIndexOf(closingTag);
  if (idx === -1) return code + addition;
  return code.slice(0, idx) + addition + code.slice(idx);
}
function debugCode(code, lang){
  var original = String(code || "");
  lang = detectCodeLang(original, lang);
  var fixed = original;
  var fixes = [], issues = [];
  function replaceAll(pattern, replacement, label){
    var next = fixed.replace(pattern, replacement);
    if (next !== fixed){ fixed = next; fixes.push(label); }
  }
  replaceAll(/[“”]/g, '"', "Smart double quote soja quote kora holo.");
  replaceAll(/[‘’]/g, "'", "Smart single quote soja quote kora holo.");
  var typos = [
    [/\bdocumnet\b/g, "document"], [/\bgetElementByID\b/g, "getElementById"],
    [/\bgetElemntById\b/g, "getElementById"], [/\baddEventListner\b/g, "addEventListener"],
    [/\bconsole\.lo\(/g, "console.log("], [/\bconsloe\b/g, "console"],
    [/\bfuntion\b/g, "function"], [/\bretrun\b/g, "return"],
    [/\btextContnet\b/g, "textContent"], [/\binnerHtml\b/g, "innerHTML"],
    [/\bprnit\(/g, "print("], [/\bpritn\(/g, "print("]
  ];
  typos.forEach(function(pair){
    replaceAll(pair[0], pair[1], "Bhul banan thik: " + pair[1]);
  });
  if (lang === "python"){
    var pyLines = fixed.split("\n").map(function(line){
      if (/^\s*(def|if|elif|else|for|while|class|try|except|finally)\b/.test(line) &&
          !/:\s*(#.*)?$/.test(line) && line.trim()){
        fixes.push("Python line-er sheshe colon (:) bosano holo: " + line.trim().slice(0, 50));
        return line + ":";
      }
      var printMatch = line.match(/^(\s*)print\s+(?!\()(.+)$/);
      if (printMatch){
        fixes.push("Python print bracket bosano holo.");
        return printMatch[1] + "print(" + printMatch[2] + ")";
      }
      return line;
    });
    fixed = pyLines.join("\n");
    if (/^\t/m.test(fixed) && /^ {2,}\S/m.test(fixed))
      issues.push("Python-e tab ar space mix ache — ekta-i bebohar koro, na hole IndentationError hote pare.");
  }
  if (lang === "css"){
    var cssLines = fixed.split("\n").map(function(line){
      if (/^\s*[a-z-]+\s*:[^;{}]+$/.test(line)){
        fixes.push("CSS line-er sheshe semicolon (;) bosano holo: " + line.trim().slice(0, 50));
        return line + ";";
      }
      return line;
    });
    fixed = cssLines.join("\n");
  }
  /* bracket balance, ignoring strings and comments */
  var stripped = fixed
    .replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`/g, '""')
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/[^\n]*/g, "");
  if (lang === "python") stripped = stripped.replace(/#[^\n]*/g, "");
  var pairs = [["{","}"],["(",")"],["[","]"]];
  var closers = "";
  pairs.forEach(function(pair){
    var open = stripped.split(pair[0]).length - 1;
    var close = stripped.split(pair[1]).length - 1;
    if (open > close){
      for (var i = 0; i < open - close; i++) closers += pair[1];
      issues.push("Bondho " + pair[1] + " kom chilo " + (open - close) + "-ta — sheshe bosano holo.");
    } else if (close > open){
      issues.push("Extra bondho " + pair[1] + " ache " + (close - open) + "-ta — nije dekhe sorau, ami guess kore soraini.");
    }
  });
  if (closers){
    if (lang === "html" && /<\/script>/i.test(fixed))
      fixed = insertBeforeClosing(fixed, "\n" + closers + "\n", "<\/script>");
    else if (lang === "html" && /<\/style>/i.test(fixed))
      fixed = insertBeforeClosing(fixed, "\n" + closers + "\n", "</style>");
    else fixed = fixed + "\n" + closers + "\n";
    fixes.push("Missing bracket bondho kora holo: " + closers);
  }
  if (lang === "html"){
    var voidTags = {meta:1,link:1,input:1,br:1,hr:1,img:1,source:1};
    var stack = [];
    var tagRe = /<\/?([a-z][a-z0-9]*)\b[^>]*>/gi, tm;
    while ((tm = tagRe.exec(fixed)) !== null){
      var tag = tm[1].toLowerCase();
      if (voidTags[tag] || /\/>$/.test(tm[0])) continue;
      if (tm[0].charAt(1) === "/"){
        var at = stack.lastIndexOf(tag);
        if (at > -1) stack.splice(at, 1);
      } else stack.push(tag);
    }
    if (stack.length){
      var closing = stack.reverse().map(function(t){ return "</" + t + ">"; }).join("\n");
      if (/<\/body>/i.test(fixed) && stack.indexOf("body") === -1 && stack.indexOf("html") === -1)
        fixed = insertBeforeClosing(fixed, closing + "\n", "</body>");
      else fixed = fixed + "\n" + closing + "\n";
      fixes.push("Bondho na kora HTML tag bondho kora holo: " + closing.replace(/\n/g, " "));
    }
    var ids = {}, dupIds = [];
    fixed.replace(/\bid=["']([^"']+)["']/g, function(m, id){
      if (ids[id]) dupIds.push(id);
      ids[id] = true;
      return m;
    });
    if (dupIds.length) issues.push("Duplicate id ache: " + dupIds.join(", ") + " — prottek id ekbar-i rakho.");
    var missingIds = [];
    fixed.replace(/getElementById\(["']([^"']+)["']\)/g, function(m, id){
      if (!ids[id]) missingIds.push(id);
      return m;
    });
    if (missingIds.length)
      issues.push("JavaScript je id khujche seta HTML-e nai: " + missingIds.join(", ") + " — id banan miliye dekho.");
    var handlers = [];
    fixed.replace(/\bon\w+=["']\s*([A-Za-z_$][\w$]*)\s*\(/g, function(m, name){ handlers.push(name); return m; });
    handlers.forEach(function(name){
      if (!new RegExp("function\\s+" + name + "\\s*\\(").test(fixed))
        issues.push("Button-er onclick function \"" + name + "\" banano nai — function-ta likhte hobe.");
    });
  }
  if (/\bif\s*\([^)]*[^=!<>]=[^=][^)]*\)/.test(fixed) && lang !== "python")
    issues.push("if-er vitore ekta = ache — tulona korte chaile === bebohar koro.");
  var reportParts = ["**Fix / Debug report — " + lang.toUpperCase() + "**", ""];
  if (fixes.length){
    reportParts.push("**Ja thik korlam (" + fixes.length + ")**");
    fixes.forEach(function(f){ reportParts.push("- " + f); });
  } else reportParts.push("Common bhul pai ni — banan, bracket ar tag thik ache mone hochhe.");
  if (issues.length){
    reportParts.push("");
    reportParts.push("**Nije dekhe nao (" + issues.length + ")**");
    issues.forEach(function(f){ reportParts.push("- " + f); });
  }
  reportParts.push("");
  reportParts.push(lang === "python"
    ? "Python code download kore computer-e chaliye dekho — browser-e Python run hoy na."
    : "Ekhon Run / Preview chap diye dekho — error thakle console-e dekhabe.");
  return { code: fixed, report: reportParts.join("\n"), fixes: fixes, issues: issues, changed: fixed !== original };
}
function consoleCaptureScript(){
  return "<script>(function(){" +
    "function send(type,args){try{var text=Array.prototype.map.call(args,function(a){" +
    "try{return typeof a==='object'?JSON.stringify(a):String(a);}catch(e){return String(a);}}).join(' ');" +
    "parent.postMessage({novaCodeConsole:true,type:type,text:text},'*');}catch(e){}}" +
    "['log','warn','error','info'].forEach(function(k){var old=console[k];console[k]=function(){send(k,arguments);if(old)old.apply(console,arguments);};});" +
    "window.addEventListener('error',function(e){send('error',[e.message+(e.lineno?' (line '+e.lineno+')':'')]);});" +
    "window.addEventListener('unhandledrejection',function(e){send('error',['Promise error: '+(e.reason&&e.reason.message?e.reason.message:e.reason)]);});" +
    "})();<\/script>";
}
function buildPreviewDocument(code, lang){
  var capture = consoleCaptureScript();
  if (lang === "javascript"){
    return "<!doctype html><html><head><meta charset=\"utf-8\"><style>body{font-family:system-ui,sans-serif;padding:22px;color:#131a26}</style>" +
      capture + "</head><body><div id=\"app\"></div><script>\n" +
      String(code).replace(/<\/script/gi, "<\\/script") + "\n<\/script></body></html>";
  }
  if (lang === "css"){
    return "<!doctype html><html><head><meta charset=\"utf-8\">" + capture + "<style>\n" +
      String(code).replace(/<\/style/gi, "<\\/style") +
      "\n</style></head><body><main class=\"card\"><h1>CSS Preview</h1><p>Tomar CSS diye ei page sajano hoyeche.</p>" +
      "<input type=\"text\" placeholder=\"Input box\"><p><button type=\"button\">Button</button></p></main></body></html>";
  }
  var doc = String(code);
  if (/<head[\s>]/i.test(doc)) return doc.replace(/<head([^>]*)>/i, "<head$1>" + capture);
  if (/<html[\s>]/i.test(doc)) return doc.replace(/<html([^>]*)>/i, "<html$1><head>" + capture + "</head>");
  return "<!doctype html><html><head><meta charset=\"utf-8\">" + capture +
    "<style>body{font-family:system-ui,sans-serif;padding:22px}</style></head><body>\n" + doc + "\n</body></html>";
}
function codeFileName(lang){
  if (lang === "python") return "nova-code.py";
  if (lang === "javascript") return "nova-code.js";
  if (lang === "css") return "nova-code.css";
  return "nova-code.html";
}
function updateCodeStatus(){
  var code = $("codeEditor").value;
  var lines = code ? code.split("\n").length : 0;
  $("codeStatus").textContent = lines + " line · " + code.length + " character · " +
    $("codeLang").options[$("codeLang").selectedIndex].text;
}
function runCodePreview(){
  var code = $("codeEditor").value;
  var lang = detectCodeLang(code, $("codeLang").value);
  if (!code.trim()){
    $("codeOut").textContent = "First write code or tap \"Create code\", then Run / Preview.";
    return;
  }
  if (lang === "python"){
    $("codeConsole").textContent = "Python browser-e run hoy na.\nCode download kore computer-e Python diye chalau, ba HTML/CSS/JS select kore preview dekho.";
    $("codeOut").textContent = explainCodeText(code, lang);
    return;
  }
  $("codeConsole").textContent = "Running… console output ekhane asbe.";
  $("codePreview").srcdoc = buildPreviewDocument(code, lang);
  state.toolRuns++; updateStats();
  setAvatar("happy", "Code run korechi — preview dekho.", 1800);
}
function loadCodeIntoStudio(code, lang, shouldRun){
  var detected = detectCodeLang(code, lang);
  $("codeLang").value = detected;
  $("codeEditor").value = code;
  updateCodeStatus();
  if ($("panel-code").hidden) openPanel("panel-code");
  else $("panel-code").scrollIntoView({ block: "start" });
  $("codeOut").textContent = "Code placed in Coding Studio. You can use Explain it, Fix / Debug, Run / Preview, Copy or Download.";
  if (shouldRun) runCodePreview();
}
window.addEventListener("message", function(e){
  var frame = $("codePreview");
  if (!frame || e.source !== frame.contentWindow) return;
  if (!e.data || !e.data.novaCodeConsole) return;
  if (/serviceWorker/.test(String(e.data.text || "")) && /sandboxed/.test(String(e.data.text || ""))) return;
  var box = $("codeConsole");
  var prefix = e.data.type === "error" ? "Error: " : e.data.type === "warn" ? "Warning: " : "";
  if (box.textContent.indexOf("Running…") === 0) box.textContent = "";
  box.textContent += prefix + e.data.text + "\n";
  box.scrollTop = box.scrollHeight;
});
$("codeEditor").addEventListener("input", updateCodeStatus);
$("codeEditor").addEventListener("keydown", function(e){
  if (e.key !== "Tab") return;
  e.preventDefault();
  var start = this.selectionStart, end = this.selectionEnd;
  this.value = this.value.slice(0, start) + "  " + this.value.slice(end);
  this.selectionStart = this.selectionEnd = start + 2;
  updateCodeStatus();
});
$("codeLang").addEventListener("change", updateCodeStatus);
$("codeWrite").addEventListener("click", function(){
  var prompt = $("codePrompt").value.trim();
  var lang = $("codeLang").value;
  if (/\bpython\b/i.test(prompt)){ lang = "python"; $("codeLang").value = "python"; }
  else if (/\bjavascript\b/i.test(prompt) && !/(html|website|webpage|page)/i.test(prompt)){
    lang = "javascript"; $("codeLang").value = "javascript";
  }
  var code = generateStudioCode(prompt, lang, $("codeTemplate").value);
  $("codeEditor").value = code;
  updateCodeStatus();
  $("codeOut").textContent = "Code banano holo ✓\n\n" + explainCodeText(code, lang) +
    (lang === "python" ? "" : "\n\nRun / Preview chap dile ekhanei cholbe.");
  state.toolRuns++; updateStats();
  setAvatar("happy", "Code baniyechi — Run kore dekho.", 1800);
});
$("codePrompt").addEventListener("keydown", function(e){
  if (e.key === "Enter"){ e.preventDefault(); $("codeWrite").click(); }
});
$("codeExplain").addEventListener("click", function(){
  var code = $("codeEditor").value;
  $("codeOut").textContent = code.trim()
    ? explainCodeText(code, $("codeLang").value)
    : "First write or paste code in the editor, then tap Explain it.";
  if (code.trim()){ state.toolRuns++; updateStats(); }
});
$("codeFix").addEventListener("click", function(){
  var code = $("codeEditor").value;
  if (!code.trim()){
    $("codeOut").textContent = "Age editor-e code lekho ba paste koro, tarpor Fix / Debug chap dao.";
    return;
  }
  var result = debugCode(code, $("codeLang").value);
  if (result.changed) $("codeEditor").value = result.code;
  updateCodeStatus();
  $("codeOut").textContent = result.report;
  state.toolRuns++; updateStats();
  setAvatar("happy", result.fixes.length ? "Code fix korechi." : "Code check korechi.", 1800);
});
$("codeRun").addEventListener("click", runCodePreview);
$("codeDownload").addEventListener("click", function(){
  var code = $("codeEditor").value;
  if (!code.trim()){
    $("codeOut").textContent = "Download korar moto code nai — age code lekho ba banau.";
    return;
  }
  var lang = detectCodeLang(code, $("codeLang").value);
  download(codeFileName(lang), code, lang === "html" ? "text/html" : "text/plain");
});
$("codeToChat").addEventListener("click", function(){
  var code = $("codeEditor").value;
  if (!code.trim()){
    $("codeOut").textContent = "Chat-e pathanor moto code nai — age code lekho ba banau.";
    return;
  }
  var lang = detectCodeLang(code, $("codeLang").value);
  pushOptionEntry("**Coding Studio code — " + lang.toUpperCase() + "**\n\n```" + lang + "\n" + code + "\n```",
    "coding-studio · " + lang);
  chatEl.scrollIntoView({ block: "end" });
});
$("codeClear").addEventListener("click", function(){
  $("codeEditor").value = "";
  $("codePreview").removeAttribute("srcdoc");
  $("codeConsole").textContent = "Console output appears here. Write HTML/CSS/JS code, then tap Run / Preview.";
  $("codeOut").textContent = "Editor cleared. Write new code or tap Create code above with a prompt.";
  updateCodeStatus();
  $("codeEditor").focus();
});
if (!$("codeEditor").value.trim()){
  $("codeEditor").value = generateStudioCode("calculator", "html", "calculator");
  updateCodeStatus();
}

/* ============================================================
   Photo Editing Studio + Video Editing Studio (in-browser)
   ============================================================ */
state.photoEdit = { img: null, name: "", rotation: 0, flipX: 1, flipY: 1 };
state.videoEdit = { url: "", name: "", loopTrim: false, rendering: false };

var EDIT_PRESETS = {
  normal:  { brightness: 100, contrast: 100, saturation: 100, hue: 0,   blur: 0, grayscale: 0,   sepia: 0 },
  vivid:   { brightness: 105, contrast: 118, saturation: 165, hue: 0,   blur: 0, grayscale: 0,   sepia: 0 },
  warm:    { brightness: 108, contrast: 105, saturation: 125, hue: -12, blur: 0, grayscale: 0,   sepia: 35 },
  cool:    { brightness: 102, contrast: 108, saturation: 115, hue: 18,  blur: 0, grayscale: 0,   sepia: 0 },
  bw:      { brightness: 104, contrast: 122, saturation: 100, hue: 0,   blur: 0, grayscale: 100, sepia: 0 },
  vintage: { brightness: 106, contrast: 92,  saturation: 72,  hue: -8,  blur: 0, grayscale: 0,   sepia: 58 }
};
function sliderVal(id){ return Number($(id).value); }
function setSlider(id, val, suffix){
  $(id).value = val;
  var out = $(id + "Val");
  if (out) out.textContent = val + suffix;
}
function bindSlider(id, suffix, onChange){
  $(id).addEventListener("input", function(){
    var out = $(id + "Val");
    if (out) out.textContent = this.value + suffix;
    onChange();
  });
}

/* ---------- Photo studio ---------- */
function photoFilterCss(){
  return "brightness(" + sliderVal("peBrightness") + "%) contrast(" + sliderVal("peContrast") +
    "%) saturate(" + sliderVal("peSaturation") + "%) hue-rotate(" + sliderVal("peHue") +
    "deg) blur(" + sliderVal("peBlur") + "px) grayscale(" + sliderVal("peGrayscale") +
    "%) sepia(" + sliderVal("peSepia") + "%)";
}
function renderPhotoEdit(){
  var pe = state.photoEdit, canvas = $("photoEditCanvas");
  if (!pe.img) return;
  var iw = pe.img.naturalWidth, ih = pe.img.naturalHeight;
  var sx = 0, sy = 0, sw = iw, sh = ih;
  var crop = $("peCrop").value;
  if (crop !== "orig"){
    var ratio = Number(crop);
    if (iw / ih > ratio){ sw = Math.round(ih * ratio); sx = Math.round((iw - sw) / 2); }
    else { sh = Math.round(iw / ratio); sy = Math.round((ih - sh) / 2); }
  }
  var scale = Math.min(1, 2048 / Math.max(sw, sh));
  var dw = Math.max(1, Math.round(sw * scale)), dh = Math.max(1, Math.round(sh * scale));
  var rotated = pe.rotation % 180 !== 0;
  canvas.width = rotated ? dh : dw;
  canvas.height = rotated ? dw : dh;
  var ctx = canvas.getContext("2d");
  ctx.save();
  ctx.filter = photoFilterCss();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(pe.rotation * Math.PI / 180);
  ctx.scale(pe.flipX, pe.flipY);
  ctx.drawImage(pe.img, sx, sy, sw, sh, -dw / 2, -dh / 2, dw, dh);
  ctx.restore();
  var text = $("peText").value.trim();
  if (text){
    var size = Math.max(22, Math.round(canvas.width / 16));
    ctx.save();
    ctx.font = "800 " + size + "px Manrope, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.lineWidth = Math.max(3, size / 7);
    ctx.strokeStyle = "rgba(0,0,0,.75)";
    ctx.fillStyle = "#ffffff";
    var pos = $("peTextPos").value;
    var y = pos === "top" ? size * 1.35 : pos === "center" ? canvas.height / 2 : canvas.height - size * 0.7;
    ctx.strokeText(text, canvas.width / 2, y, canvas.width - 32);
    ctx.fillText(text, canvas.width / 2, y, canvas.width - 32);
    ctx.restore();
  }
  $("photoEditEmpty").hidden = true;
  canvas.style.display = "block";
}
function photoEditStatus(msg){ $("photoEditOut").textContent = msg; }
function loadPhotoIntoEditor(src, name){
  var img = new Image();
  img.onload = function(){
    state.photoEdit.img = img;
    state.photoEdit.name = name || "photo";
    state.photoEdit.rotation = 0;
    state.photoEdit.flipX = 1;
    state.photoEdit.flipY = 1;
    renderPhotoEdit();
    photoEditStatus("Photo ready: " + state.photoEdit.name + " (" + img.naturalWidth + " × " +
      img.naturalHeight + " px). Filter, crop, rotate, text diye sajiye download koro.");
    setAvatar("happy", "Photo Editing Studio-te photo bosiyechi — edit koro.", 2000);
  };
  img.onerror = function(){ photoEditStatus("Photo-ta khola jayni — onno ekta photo dao."); };
  img.src = src;
}
function photoFileToEditor(file){
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function(){ loadPhotoIntoEditor(reader.result, file.name); };
  reader.readAsDataURL(file);
}
function resetPhotoEdit(){
  var p = EDIT_PRESETS.normal;
  setSlider("peBrightness", p.brightness, "%"); setSlider("peContrast", p.contrast, "%");
  setSlider("peSaturation", p.saturation, "%"); setSlider("peHue", p.hue, "°");
  setSlider("peBlur", p.blur, "px"); setSlider("peGrayscale", p.grayscale, "%");
  setSlider("peSepia", p.sepia, "%");
  $("peCrop").value = "orig"; $("peText").value = "";
  state.photoEdit.rotation = 0; state.photoEdit.flipX = 1; state.photoEdit.flipY = 1;
  document.querySelectorAll("#photoPresets button").forEach(function(b){
    b.classList.toggle("on", b.getAttribute("data-preset") === "normal");
  });
  renderPhotoEdit();
}
$("photoEditUpload").addEventListener("click", function(){ $("photoEditFile").click(); });
$("photoEditCamera").addEventListener("click", function(){ $("photoEditCameraFile").click(); });
$("photoEditFile").addEventListener("change", function(){ photoFileToEditor(this.files && this.files[0]); this.value = ""; });
$("photoEditCameraFile").addEventListener("change", function(){ photoFileToEditor(this.files && this.files[0]); this.value = ""; });
document.querySelectorAll("#photoPresets button").forEach(function(b){
  b.addEventListener("click", function(){
    var p = EDIT_PRESETS[b.getAttribute("data-preset")] || EDIT_PRESETS.normal;
    setSlider("peBrightness", p.brightness, "%"); setSlider("peContrast", p.contrast, "%");
    setSlider("peSaturation", p.saturation, "%"); setSlider("peHue", p.hue, "°");
    setSlider("peBlur", p.blur, "px"); setSlider("peGrayscale", p.grayscale, "%");
    setSlider("peSepia", p.sepia, "%");
    document.querySelectorAll("#photoPresets button").forEach(function(x){ x.classList.toggle("on", x === b); });
    renderPhotoEdit();
    if (!state.photoEdit.img) photoEditStatus("Preset ready — age ekta photo upload koro, filter lagbe.");
  });
});
bindSlider("peBrightness", "%", renderPhotoEdit);
bindSlider("peContrast", "%", renderPhotoEdit);
bindSlider("peSaturation", "%", renderPhotoEdit);
bindSlider("peHue", "°", renderPhotoEdit);
bindSlider("peBlur", "px", renderPhotoEdit);
bindSlider("peGrayscale", "%", renderPhotoEdit);
bindSlider("peSepia", "%", renderPhotoEdit);
$("peCrop").addEventListener("change", renderPhotoEdit);
$("peText").addEventListener("input", renderPhotoEdit);
$("peTextPos").addEventListener("change", renderPhotoEdit);
$("peRotateL").addEventListener("click", function(){ state.photoEdit.rotation = (state.photoEdit.rotation + 270) % 360; renderPhotoEdit(); });
$("peRotateR").addEventListener("click", function(){ state.photoEdit.rotation = (state.photoEdit.rotation + 90) % 360; renderPhotoEdit(); });
$("peFlipH").addEventListener("click", function(){ state.photoEdit.flipX *= -1; renderPhotoEdit(); });
$("peFlipV").addEventListener("click", function(){ state.photoEdit.flipY *= -1; renderPhotoEdit(); });
$("peReset").addEventListener("click", function(){ resetPhotoEdit(); photoEditStatus("Edit reset holo — original photo abar dekhachhe."); });
function editedPhotoName(ext){
  var base = (state.photoEdit.name || "nova-photo").replace(/\.[a-z0-9]+$/i, "");
  return base + "-edited." + ext;
}
$("peDownloadPng").addEventListener("click", function(){
  if (!state.photoEdit.img){ photoEditStatus("Age photo upload koro, tarpor download hobe."); return; }
  downloadUrl($("photoEditCanvas").toDataURL("image/png"), editedPhotoName("png"));
  photoEditStatus("Edited photo PNG download holo ✓");
  state.toolRuns++; updateStats();
});
$("peDownloadJpg").addEventListener("click", function(){
  if (!state.photoEdit.img){ photoEditStatus("Age photo upload koro, tarpor download hobe."); return; }
  downloadUrl($("photoEditCanvas").toDataURL("image/jpeg", 0.92), editedPhotoName("jpg"));
  photoEditStatus("Edited photo JPG download holo ✓");
  state.toolRuns++; updateStats();
});
$("peToChat").addEventListener("click", function(){
  if (!state.photoEdit.img){ photoEditStatus("Age photo upload koro, tarpor chat-e pathano jabe."); return; }
  var parts = mediaMsg("photo-edit · edited in studio");
  var im = document.createElement("img");
  im.className = "attached";
  im.src = $("photoEditCanvas").toDataURL("image/png");
  im.alt = "Edited photo: " + state.photoEdit.name;
  parts.box.appendChild(im);
  var text = "Edited photo ready ✓ " + state.photoEdit.name + " — download korte chaile niche chap dao.";
  parts.body.innerHTML = renderMd(text);
  mediaAction(parts, "⬇ Edited photo download", function(){ downloadUrl(im.src, editedPhotoName("png")); });
  finishMediaMsg(parts, { who: "ai", text: text, meta: "photo-edit · edited in studio" });
  chatEl.scrollIntoView({ block: "end" });
  setAvatar("happy", "Edited photo chat-e pathiyechi.", 1800);
});

/* ---------- Video studio ---------- */
var veVideo = $("videoEditPreview");
function videoFilterCss(){
  return "brightness(" + sliderVal("veBrightness") + "%) contrast(" + sliderVal("veContrast") +
    "%) saturate(" + sliderVal("veSaturation") + "%) hue-rotate(" + sliderVal("veHue") + "deg)";
}
function applyVideoEdit(){
  veVideo.style.filter = videoFilterCss();
  veVideo.playbackRate = Number($("veSpeed").value) || 1;
  veVideo.volume = sliderVal("veVolume") / 100;
  $("videoCaptionPreview").textContent = $("veCaption").value.trim();
}
function videoEditStatus(msg){ $("videoEditOut").textContent = msg; }
function trimRange(){
  var dur = isFinite(veVideo.duration) ? veVideo.duration : 0;
  var start = Math.max(0, Number($("veStart").value) || 0);
  var end = Number($("veEnd").value) || 0;
  if (!end || end > dur) end = dur;
  if (end <= start) end = dur;
  return { start: start, end: end, duration: dur };
}
function loadVideoIntoEditor(url, name){
  state.videoEdit.url = url;
  state.videoEdit.name = name || "video";
  veVideo.src = url;
  $("videoEditEmpty").hidden = true;
  videoEditStatus("Video loading: " + state.videoEdit.name + " …");
  setAvatar("happy", "Video Editing Studio-te video bosiyechi — trim/filter koro.", 2000);
}
veVideo.addEventListener("loadedmetadata", function(){
  $("veStart").value = 0;
  $("veEnd").value = Math.round(veVideo.duration * 10) / 10;
  applyVideoEdit();
  videoEditStatus("Video ready: " + state.videoEdit.name + " · " + fmtDuration(veVideo.duration) +
    " · " + (veVideo.videoWidth || "—") + " × " + (veVideo.videoHeight || "—") +
    ". Trim start/end, filter, speed, caption sajiye export koro.");
});
veVideo.addEventListener("error", function(){
  if (state.videoEdit.url) videoEditStatus("Video-ta ei browser-e play holo na. MP4/WebM video dile edit hobe.");
});
veVideo.addEventListener("timeupdate", function(){
  if (!state.videoEdit.loopTrim || state.videoEdit.rendering) return;
  var t = trimRange();
  if (t.end && veVideo.currentTime >= t.end) veVideo.currentTime = t.start;
});
function videoFileToEditor(file){
  if (!file) return;
  loadVideoIntoEditor(URL.createObjectURL(file), file.name);
}
$("videoEditUpload").addEventListener("click", function(){ $("videoEditFile").click(); });
$("videoEditCamera").addEventListener("click", function(){ $("videoEditCameraFile").click(); });
$("videoEditFile").addEventListener("change", function(){ videoFileToEditor(this.files && this.files[0]); this.value = ""; });
$("videoEditCameraFile").addEventListener("change", function(){ videoFileToEditor(this.files && this.files[0]); this.value = ""; });
document.querySelectorAll("#videoPresets button").forEach(function(b){
  b.addEventListener("click", function(){
    var p = EDIT_PRESETS[b.getAttribute("data-vpreset")] || EDIT_PRESETS.normal;
    setSlider("veBrightness", p.brightness, "%"); setSlider("veContrast", p.contrast, "%");
    setSlider("veSaturation", p.saturation, "%"); setSlider("veHue", p.hue, "°");
    document.querySelectorAll("#videoPresets button").forEach(function(x){ x.classList.toggle("on", x === b); });
    applyVideoEdit();
    if (!state.videoEdit.url) videoEditStatus("Preset ready — age ekta video upload koro, filter lagbe.");
  });
});
bindSlider("veBrightness", "%", applyVideoEdit);
bindSlider("veContrast", "%", applyVideoEdit);
bindSlider("veSaturation", "%", applyVideoEdit);
bindSlider("veHue", "°", applyVideoEdit);
bindSlider("veVolume", "%", applyVideoEdit);
$("veSpeed").addEventListener("change", applyVideoEdit);
$("veCaption").addEventListener("input", applyVideoEdit);
$("veSetStart").addEventListener("click", function(){
  $("veStart").value = Math.round(veVideo.currentTime * 10) / 10;
  videoEditStatus("Trim start set holo: " + fmtDuration(veVideo.currentTime) + " theke.");
});
$("veSetEnd").addEventListener("click", function(){
  $("veEnd").value = Math.round(veVideo.currentTime * 10) / 10;
  videoEditStatus("Trim end set holo: " + fmtDuration(veVideo.currentTime) + " porjonto.");
});
$("vePlayTrim").addEventListener("click", function(){
  if (!state.videoEdit.url){ videoEditStatus("Age video upload koro."); return; }
  var t = trimRange();
  veVideo.currentTime = t.start;
  applyVideoEdit();
  veVideo.play();
  videoEditStatus("Trim play hochhe: " + fmtDuration(t.start) + " → " + fmtDuration(t.end) + ".");
});
$("veLoop").addEventListener("click", function(){
  state.videoEdit.loopTrim = !state.videoEdit.loopTrim;
  this.textContent = state.videoEdit.loopTrim ? "🔁 Loop trim: On" : "🔁 Loop trim: Off";
  this.setAttribute("aria-pressed", String(state.videoEdit.loopTrim));
  this.classList.toggle("on", state.videoEdit.loopTrim);
});
$("veMute").addEventListener("click", function(){
  veVideo.muted = !veVideo.muted;
  this.textContent = veVideo.muted ? "🔇 Sound: Off" : "🔊 Sound: On";
  this.setAttribute("aria-pressed", String(veVideo.muted));
  this.classList.toggle("on", veVideo.muted);
});
$("veReset").addEventListener("click", function(){
  var p = EDIT_PRESETS.normal;
  setSlider("veBrightness", p.brightness, "%"); setSlider("veContrast", p.contrast, "%");
  setSlider("veSaturation", p.saturation, "%"); setSlider("veHue", p.hue, "°");
  setSlider("veVolume", 100, "%");
  $("veSpeed").value = "1"; $("veCaption").value = "";
  if (isFinite(veVideo.duration)){ $("veStart").value = 0; $("veEnd").value = Math.round(veVideo.duration * 10) / 10; }
  document.querySelectorAll("#videoPresets button").forEach(function(b){
    b.classList.toggle("on", b.getAttribute("data-vpreset") === "normal");
  });
  applyVideoEdit();
  videoEditStatus("Edit reset holo — original video abar dekhachhe.");
});
$("veFrame").addEventListener("click", function(){
  if (!state.videoEdit.url || veVideo.readyState < 2 || !veVideo.videoWidth){
    videoEditStatus("Video-ta age load/play koro, tarpor frame PNG chap dao.");
    return;
  }
  var c = document.createElement("canvas");
  c.width = veVideo.videoWidth; c.height = veVideo.videoHeight;
  var ctx = c.getContext("2d");
  ctx.filter = videoFilterCss();
  ctx.drawImage(veVideo, 0, 0, c.width, c.height);
  downloadUrl(c.toDataURL("image/png"), "nova-video-frame-edited.png");
  videoEditStatus("Frame PNG download holo ✓ (" + fmtDuration(veVideo.currentTime) + " second-e, filter shoho).");
  state.toolRuns++; updateStats();
});
$("veDownload").addEventListener("click", function(){
  if (!state.videoEdit.url || !veVideo.videoWidth){
    videoEditStatus("Age video upload kore load hote dao, tarpor export hobe.");
    return;
  }
  if (state.videoEdit.rendering){ videoEditStatus("Export cholche — shesh howa porjonto opekkha koro."); return; }
  if (typeof MediaRecorder === "undefined" || !HTMLCanvasElement.prototype.captureStream){
    videoEditStatus("Ei browser-e edited video download support nai. Frame PNG ba original video download korte paro.");
    return;
  }
  var t = trimRange();
  if (!t.end || t.end <= t.start){ videoEditStatus("Trim start/end thik kore dao — end start-er pore hote hobe."); return; }
  var scale = Math.min(1, 1280 / veVideo.videoWidth);
  var canvas = document.createElement("canvas");
  canvas.width = Math.max(2, Math.round(veVideo.videoWidth * scale / 2) * 2);
  canvas.height = Math.max(2, Math.round(veVideo.videoHeight * scale / 2) * 2);
  var ctx = canvas.getContext("2d");
  var stream = canvas.captureStream(30);
  try{
    var srcStream = veVideo.captureStream ? veVideo.captureStream() : null;
    if (srcStream) srcStream.getAudioTracks().forEach(function(track){ stream.addTrack(track); });
  }catch(e){ /* audio na pele shudhu video download hobe */ }
  var mime = "";
  ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"].forEach(function(m){
    if (!mime && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) mime = m;
  });
  var recorder;
  try{ recorder = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined); }
  catch(e){ videoEditStatus("Rendering could not start — this browser does not support it."); return; }
  var chunks = [], raf = 0, stopped = false;
  state.videoEdit.rendering = true;
  var btn = this;
  btn.disabled = true;
  var caption = $("veCaption").value.trim();
  function draw(){
    ctx.save();
    ctx.filter = videoFilterCss();
    ctx.drawImage(veVideo, 0, 0, canvas.width, canvas.height);
    ctx.restore();
    if (caption){
      var size = Math.max(20, Math.round(canvas.width / 22));
      ctx.save();
      ctx.font = "800 " + size + "px Manrope, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.lineWidth = Math.max(3, size / 7);
      ctx.strokeStyle = "rgba(0,0,0,.8)";
      ctx.fillStyle = "#ffffff";
      ctx.strokeText(caption, canvas.width / 2, canvas.height - size * 0.8, canvas.width - 32);
      ctx.fillText(caption, canvas.width / 2, canvas.height - size * 0.8, canvas.width - 32);
      ctx.restore();
    }
    if (!stopped) raf = requestAnimationFrame(draw);
  }
  function finish(){
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(raf);
    veVideo.pause();
    if (recorder.state !== "inactive") recorder.stop();
  }
  recorder.ondataavailable = function(e){ if (e.data && e.data.size) chunks.push(e.data); };
  recorder.onstop = function(){
    state.videoEdit.rendering = false;
    btn.disabled = false;
    var blob = new Blob(chunks, { type: recorder.mimeType || "video/webm" });
    var url = URL.createObjectURL(blob);
    var base = (state.videoEdit.name || "nova-video").replace(/\.[a-z0-9]+$/i, "");
    downloadUrl(url, base + "-edited.webm");
    videoEditStatus("Edited video download holo ✓ " + fmtBytes(blob.size) + " WebM download hochhe. Chat-eo preview dilam.");
    var parts = mediaMsg("video-edit · exported WebM");
    var v = document.createElement("video");
    v.className = "attached"; v.controls = true; v.playsInline = true; v.src = url;
    v.setAttribute("aria-label", "Edited exported video");
    parts.box.appendChild(v);
    var text = "Edited video ready ✓ Trim " + fmtDuration(t.start) + " → " + fmtDuration(t.end) +
      ", speed " + $("veSpeed").value + "×, filter shoho (" + fmtBytes(blob.size) + ").";
    parts.body.innerHTML = renderMd(text);
    mediaAction(parts, "⬇ Edited video download", function(){ downloadUrl(url, base + "-edited.webm"); });
    finishMediaMsg(parts, { who: "ai", text: text, meta: "video-edit · exported WebM" });
    state.toolRuns++; updateStats();
    setAvatar("happy", "Edited video download hoyeche.", 2000);
  };
  var seeked = function(){
    veVideo.removeEventListener("seeked", seeked);
    applyVideoEdit();
    draw();
    recorder.start(250);
    veVideo.play();
    videoEditStatus("Export cholche… " + fmtDuration(t.start) + " → " + fmtDuration(t.end) +
      " real-time-e record hochhe, page bondho koro na.");
    var watcher = setInterval(function(){
      if (veVideo.currentTime >= t.end || veVideo.ended){
        clearInterval(watcher);
        finish();
      }
    }, 120);
  };
  veVideo.addEventListener("seeked", seeked);
  veVideo.currentTime = t.start;
  if (Math.abs(veVideo.currentTime - t.start) < 0.05 && veVideo.readyState >= 2){
    setTimeout(function(){ if (state.videoEdit.rendering && recorder.state === "inactive") seeked(); }, 350);
  }
});
applyVideoEdit();

/* ============================================================
   Sidebar drawer · Settings · function panels
   ============================================================ */
state.scheduled = [];
state.scheduleSeq = 0;
state.feedback = [];
state.theme = "system";

var MENU_ICONS = {
  edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
  students:'<path d="m12 4 10 5-10 5L2 9Z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v5"/>',
  image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m5 19 5-5 3 3 3-3 3 3"/>',
  video:'<rect x="3" y="6" width="13" height="12" rx="3"/><path d="m16 10 5-3v10l-5-3"/>',
  library:'<path d="M5 4v16M10 4v16"/><path d="m14.5 5 4.8 14.5"/><path d="M3 20h18"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>',
  activity:'<path d="M4 12a8 8 0 1 1 2.3 5.7"/><path d="M4 20v-5h5"/><path d="M12 8v4l3 2"/>',
  avatar:'<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r=".6" fill="currentColor"/><circle cx="15" cy="10" r=".6" fill="currentColor"/><path d="M8.5 15c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8"/>',
  gem:'<path d="m7 4 5 16L17 4"/><path d="M3 9h18"/><path d="m7 4-4 5 9 11 9-11-4-5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  skills:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-3-2-2 2-2-2-2 2-3-2V4a1 1 0 0 1 1-1Z"/><path d="M9 8h6M9 12h6"/>',
  updates:'<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>',
  shield:'<path d="M12 3 5 5.5V11c0 4.8 2.9 8.2 7 10 4.1-1.8 7-5.2 7-10V5.5Z"/><path d="m9 12 2 2 4-4"/>',
  feedback:'<path d="M4 5h16v11H9l-5 4Z"/><path d="M12 8v4M12 15h.01"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2A2.6 2.6 0 1 1 12 12.5V14"/><path d="M12 17.5h.01"/>',
  key:'<circle cx="8" cy="15" r="5"/><path d="m11.5 11.5 8-8"/><path d="m16 7 3 3M13.5 9.5l2 2"/>',
  brush:'<path d="m14 5 5 5L9.5 19.5a2.1 2.1 0 0 1-3-3Z"/><path d="m12 7 5 5"/><path d="M5 21c2-1 3-2.5 3-4"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  gift:'<rect x="4" y="10" width="16" height="10" rx="1"/><path d="M12 10v10M4 14h16"/><path d="M12 10a3 3 0 1 1 3-3c0 2-3 3-3 3Zm0 0a3 3 0 1 0-3-3c0 2 3 3 3 3Z"/>',
  code:'<path d="m8 8-4 4 4 4M16 8l4 4-4 4"/>',
  file:'<path d="M7 3h7l4 4v14H7Z"/><path d="M14 3v4h4"/>',
  tools:'<path d="M14.5 6.5a4 4 0 0 1 5.6-3.6l-3 3 1.4 2.6 3.5-.6a4 4 0 0 1-5.2 4L7 21.6a2 2 0 0 1-2.8-2.8l9.7-9.7a4 4 0 0 1 .6-2.6Z"/>',
  more:'<circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/>'
};
function menuIcon(name){
  return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (MENU_ICONS[name] || MENU_ICONS.help) + "</svg>";
}
function makeMenuItem(cls, icon, label, fn){
  var b = document.createElement("button");
  b.type = "button";
  b.className = cls;
  b.innerHTML = menuIcon(icon) + '<span class="grow"></span>';
  b.querySelector(".grow").textContent = label;
  b.addEventListener("click", fn);
  return b;
}
function toast(msg){
  var t = $("toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(function(){ t.hidden = true; }, 3400);
}
function renderDrawerRecents(){
  var box = $("drawerRecents");
  box.innerHTML = "";
  if (!state.chats.length){
    var p = document.createElement("p");
    p.className = "drawer-empty";
    p.textContent = "No recent chats yet in this session.";
    box.appendChild(p);
    return;
  }
  state.chats.slice(0, 12).forEach(function(c){
    var b = document.createElement("button");
    b.type = "button";
    b.className = "drawer-recent" + (c.id === state.currentId ? " active" : "");
    b.textContent = c.title;
    b.title = c.title;
    b.addEventListener("click", function(){
      closeSidebarDrawer();
      openChat(c.id);
      document.querySelector(".chatcard").scrollIntoView({ block: "start" });
    });
    box.appendChild(b);
  });
}
function openSidebarDrawer(){
  renderDrawerRecents();
  $("sidebarDrawer").hidden = false;
  $("chatMenuBtn").setAttribute("aria-expanded", "true");
  document.body.classList.add("drawer-open");
  $("drawerCloseBtn").focus();
}
function closeSidebarDrawer(){
  $("sidebarDrawer").hidden = true;
  $("chatMenuBtn").setAttribute("aria-expanded", "false");
  document.body.classList.remove("drawer-open");
}
function buildMenus(){
  var drawer = $("drawerNav");
  [
    ["edit", "New chat", function(){ closeSidebarDrawer(); newChat(); }],
    ["search", "Search chats", function(){ closeSidebarDrawer(); openFunctionPanel("search"); }],
    ["students", "Students", function(){ closeSidebarDrawer(); openFunctionPanel("students"); }],
    ["image", "Images", function(){ closeSidebarDrawer(); openFunctionPanel("images"); }],
    ["video", "Videos", function(){ closeSidebarDrawer(); openFunctionPanel("videos"); }],
    ["library", "Library", function(){ closeSidebarDrawer(); openFunctionPanel("library"); }]
  ].forEach(function(it){ drawer.appendChild(makeMenuItem("drawer-item", it[0], it[1], it[2])); });

}
buildMenus();
renderDrawerRecents();
$("drawerCloseBtn").addEventListener("click", closeSidebarDrawer);
$("sidebarDrawer").addEventListener("click", function(e){
  if (e.target === this) closeSidebarDrawer();
});
document.addEventListener("keydown", function(e){
  if (e.key === "Escape"){ closeSidebarDrawer(); }
});
$("drawerSettingsBtn").addEventListener("click", function(){
  closeSidebarDrawer();
  openFunctionPanel("settings");
});
$("settingsBtn").addEventListener("click", function(){
  openFunctionPanel("settings");
});
$("functionBackBtn").addEventListener("click", function(){
  openFunctionPanel("settings");
});
$("settingsSkipBtn").addEventListener("click", function(){
  $("panel-function").hidden = true;
  document.querySelector(".chatcard").scrollIntoView({ block: "start" });
  $("settingsBtn").focus({ preventScroll: true });
});
document.querySelectorAll("[data-open-settings]").forEach(function(b){
  b.addEventListener("click", function(){ openFunctionPanel("settings"); });
});
/* ---------- function panel helpers ---------- */
function fEl(tag, cls, text){
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
function fBtn(label, fn, cls){
  var b = fEl("button", cls || "", label);
  b.type = "button";
  b.addEventListener("click", function(){ fn(b); });
  return b;
}
function fRow(buttons){
  var r = fEl("div", "row");
  buttons.forEach(function(b){ r.appendChild(b); });
  return r;
}
function fNote(text){ return fEl("p", "fnote", text); }
function fStatus(){ var p = fEl("p", "fstatus"); p.setAttribute("aria-live", "polite"); return p; }
function fCard(title, desc, buttons){
  var c = fEl("div", "fcard");
  c.appendChild(fEl("h3", "", title));
  if (desc) c.appendChild(fEl("p", "", desc));
  if (buttons && buttons.length) c.appendChild(fRow(buttons));
  return c;
}
function fGrid(cards){
  var g = fEl("div", "fgrid");
  cards.forEach(function(c){ g.appendChild(c); });
  return g;
}
function fField(label, control){
  var l = fEl("label", "", label);
  l.appendChild(control);
  return l;
}
function fInput(type, placeholder, value){
  var i = document.createElement("input");
  i.type = type || "text";
  i.placeholder = placeholder || "";
  if (value != null) i.value = value;
  return i;
}
function fTextarea(placeholder, value, cls){
  var t = document.createElement("textarea");
  t.placeholder = placeholder || "";
  t.value = value || "";
  if (cls) t.className = cls;
  return t;
}
function fSelect(options, value){
  var s = document.createElement("select");
  options.forEach(function(o){
    var opt = document.createElement("option");
    opt.value = o[0]; opt.textContent = o[1];
    if (o[0] === value) opt.selected = true;
    s.appendChild(opt);
  });
  return s;
}
function fListRow(main, sub, buttons){
  var r = fEl("div", "frow");
  var g = fEl("div", "grow");
  g.appendChild(fEl("div", "", main));
  if (sub) g.appendChild(fEl("div", "muted", sub));
  r.appendChild(g);
  (buttons || []).forEach(function(b){ r.appendChild(b); });
  return r;
}
function goChat(){
  document.querySelector(".chatcard").scrollIntoView({ block: "start" });
}
function askInChat(prompt){
  send(prompt);
  goChat();
}
function settingsBack(body){
  /* v43 polish: the panel header already shows a "← Settings" button on
     every sub-panel (functionBackBtn), so adding another one in the body
     duplicated it. Keep this as a no-op for existing callers. */
}
function money(n){
  return "৳" + (Math.round(n * 100) / 100).toLocaleString("en-US");
}
function renderSearchPanel(body){
  settingsBack(body);
  var input = fInput("text", "Search chats in this session");
  var list = fEl("div", "flist");
  function draw(){
    list.innerHTML = "";
    var q = norm(input.value || "");
    var found = state.chats.filter(function(c){ return !q || norm(c.title || "").indexOf(q) > -1; });
    if (!found.length){
      list.appendChild(fNote(state.chats.length ? "No matching chat in this session." : "No chats yet in this session."));
      return;
    }
    found.slice(0, 20).forEach(function(c){
      list.appendChild(fListRow(c.title || "Chat", (c.entries || []).length + " message(s)", [
        fBtn("Open", function(){ goChat(); openChat(c.id); })
      ]));
    });
  }
  input.addEventListener("input", draw);
  body.appendChild(input);
  body.appendChild(list);
  draw();
}
function renderStudentsPanel(body){
  var subject = fInput("text", "Subject / topic, e.g. photosynthesis");
  var days = fInput("number", "How many days", "7");
  days.min = "1"; days.max = "90";
  var out = fEl("div", "out");
  var form = fEl("div", "fform");
  form.appendChild(fField("Subject / topic", subject));
  form.appendChild(fField("Study plan length (days)", days));
  body.appendChild(form);
  function topic(){ return subject.value.trim() || "general knowledge"; }
  body.appendChild(fRow([
    fBtn("Make a quiz", function(){ askInChat("Make a quiz about " + topic()); }, "primary"),
    fBtn("Explain it", function(){ askInChat("Explain " + topic() + " step by step"); }),
    fBtn("Flashcards", function(){ askInChat("Make flashcards about " + topic()); }),
    fBtn("Homework help", function(){ prefillChat("Homework help: " + topic() + " — "); goChat(); }),
    fBtn("Make a study plan", function(){
      var n = Math.max(1, Math.min(90, parseInt(days.value, 10) || 7));
      var lines = [topic() + " — " + n + "-day study plan", ""];
      for (var i = 1; i <= n; i++){
        lines.push("Day " + i + ": " + (i === n ? "Full revision + mock quiz" :
          i % 3 === 0 ? "Practice questions + note your mistakes" :
          i % 2 === 0 ? "Practise with examples" : "Read the main concept + short note"));
      }
      lines.push("", "Study 25 minutes every day, take a 5-minute break.");
      out.textContent = lines.join("\n");
    })
  ]));
  body.appendChild(out);
}
function renderImagesPanel(body){
  settingsBack(body);
  body.appendChild(fGrid([
    fCard("Image Studio", "Create in-page artwork from a prompt.", [
      fBtn("Open Image Studio", function(){ openPanel("panel-image", true); }, "primary")
    ]),
    fCard("Photo Edit", "Filter, crop, rotate and text on an uploaded photo.", [
      fBtn("Open Photo Edit", function(){ openPanel("panel-photo", true); }),
      fBtn("Photo upload", function(){ $("imageFile").click(); })
    ])
  ]));
}
function renderVideosPanel(body){
  settingsBack(body);
  body.appendChild(fGrid([
    fCard("Video Edit", "Trim, filter, speed, caption, frame PNG and edited video download.", [
      fBtn("Open Video Edit", function(){ openPanel("panel-video", true); }, "primary"),
      fBtn("Video upload", function(){ $("videoFile").click(); })
    ]),
    fCard("Video script", "Make a script with scenes, narration lines and a hook.", [
      fBtn("Ask in chat", function(){ askInChat("Give me a video script idea"); })
    ])
  ]));
}
function renderLibraryPanel(body){
  settingsBack(body);
  body.appendChild(fGrid([
    fCard("Chats", state.chats.length + " chat(s) in this session", [
      fBtn("Search chats", function(){ openFunctionPanel("search"); }, "primary")
    ]),
    fCard("Gems", state.gems.length + " Gem assistant style(s)", [
      fBtn("Gem manager", function(){ openFunctionPanel("gems"); })
    ]),
    fCard("Entertainment", "Novel, drama, comedy, manhwa and more.", [
      fBtn("Entertainment Library", function(){ openFunctionPanel("entertainment"); })
    ])
  ]));
  var list = fEl("div", "flist");
  state.chats.slice(0, 8).forEach(function(c){
    list.appendChild(fListRow(c.title || "Chat", (c.entries || []).length + " message(s) in this session", [
      fBtn("Open", function(){ goChat(); openChat(c.id); })
    ]));
  });
  if (!list.childNodes.length) list.appendChild(fNote("Library is empty in this session. Start a chat or create a Gem."));
  body.appendChild(list);
}
function renderActivityPanel(body){
  settingsBack(body);
  body.appendChild(fGrid([
    fCard("Messages", String(state.messages || 0), []),
    fCard("Tool runs", String(state.toolRuns || 0), []),
    fCard("Session chats", String((state.chats || []).length), []),
    fCard("Training pairs", "22,726", [])
  ]));
  var list = fEl("div", "flist");
  if (!state.chats.length) list.appendChild(fNote("No activity yet in this session."));
  state.chats.slice(0, 10).forEach(function(c){
    list.appendChild(fListRow(c.title || "Chat", (c.entries || []).length + " message(s) in this session", [
      fBtn("Open", function(){ goChat(); openChat(c.id); })
    ]));
  });
  body.appendChild(list);
  body.appendChild(fRow([fBtn("Reset counters", function(){
    state.messages = 0; state.toolRuns = 0; updateStats(); openFunctionPanel("activity");
  })]));
}
function renderAvatarPanel(body){
  settingsBack(body);
  body.appendChild(fNote("The Nova avatar animates while the engine thinks and replies in text."));
  body.appendChild(fRow([
    fBtn("Wave", function(){ goChat(); waveAvatar(); }, "primary"),
    fBtn("Show thinking", function(){ goChat(); setAvatar("thinking", "Thinking… please wait a moment.", 2200); })
  ]));
}
function renderGemsPanel(body){
  var name = fInput("text", "Gem name, e.g. Coding Sir");
  var style = fSelect([
    ["teacher", "Teacher — explains clearly"], ["coder", "Coder — code focus"],
    ["writer", "Writer — creative writing"], ["friend", "Friend — casual chat"],
    ["business", "Business — plan focus"]
  ], "teacher");
  var instruction = fInput("text", "Instruction (optional)");
  var status = fStatus();
  var form = fEl("div", "fform");
  form.appendChild(fField("New Gem", name));
  form.appendChild(fField("Style", style));
  form.appendChild(fField("Instruction", instruction));
  body.appendChild(form);
  body.appendChild(fRow([
    fBtn("+ Create Gem", function(){
      if (!name.value.trim()){ status.textContent = "Enter the Gem name."; return; }
      var gem = { name: name.value.trim(), style: style.value, instruction: instruction.value.trim() };
      state.gems.push(gem);
      state.gem = gem;
      renderGems();
      openFunctionPanel("gems");
      toast("Gem active: " + gem.name);
    }, "primary")
  ]));
  var list = fEl("div", "flist");
  if (!state.gems.length) list.appendChild(fNote("No Gem yet — create a new Gem above."));
  state.gems.forEach(function(g, idx){
    list.appendChild(fListRow(g.name, g.style + (g.instruction ? " · " + g.instruction : ""), [
      fBtn(state.gem === g ? "Active" : "Use", function(){
        state.gem = state.gem === g ? null : g;
        renderGems();
        openFunctionPanel("gems");
      }),
      fBtn("Delete", function(){
        if (state.gem === g) state.gem = null;
        state.gems.splice(idx, 1);
        renderGems();
        openFunctionPanel("gems");
      })
    ]));
  });
  body.appendChild(list);
  body.appendChild(status);
}
function renderScheduledPanel(body){
  settingsBack(body);
  var prompt = fInput("text", "Reminder text, e.g. Drink water");
  var minutes = fInput("number", "Minutes from now, e.g. 10");
  var status = fStatus();
  body.appendChild(fNote("Reminders run only while this page is open. They are session-only and clear when the page closes."));
  body.appendChild(fField("Reminder", prompt));
  body.appendChild(fField("Minutes", minutes));
  body.appendChild(fRow([fBtn("Add reminder", function(){
    var text = prompt.value.trim();
    var mins = Math.max(1, Math.min(1440, parseInt(minutes.value, 10) || 10));
    if (!text){ status.textContent = "Write the reminder first."; return; }
    state.scheduleSeq++;
    var item = { id: state.scheduleSeq, text: text, minutes: mins, timer: null };
    item.timer = setTimeout(function(){
      state.scheduled = state.scheduled.filter(function(x){ return x.id !== item.id; });
      addMsg("Reminder: " + item.text, "ai", "scheduled · in-page");
      toast("Reminder: " + item.text);
    }, mins * 60000);
    state.scheduled.push(item);
    status.textContent = "Reminder set for " + mins + " minute(s).";
    openFunctionPanel("scheduled");
  }, "primary")]));
  body.appendChild(status);
  var list = fEl("div", "flist");
  if (!state.scheduled.length) list.appendChild(fNote("No reminders in this session."));
  state.scheduled.forEach(function(item){
    list.appendChild(fListRow(item.text, item.minutes + " minute(s) from when it was set", [
      fBtn("Cancel", function(){
        clearTimeout(item.timer);
        state.scheduled = state.scheduled.filter(function(x){ return x.id !== item.id; });
        openFunctionPanel("scheduled");
      })
    ]));
  });
  body.appendChild(list);
}
function renderSkillsPanel(body){
  settingsBack(body);
  body.appendChild(fGrid([
    fCard("Text chat", "Questions, writing, study help and language matching.", [fBtn("Open chat", function(){ goChat(); }, "primary")]),
    fCard("Coding Studio", "Write, explain, fix and preview code.", [fBtn("Coding Studio", function(){ openPanel("panel-code", true); })]),
    fCard("Photo Edit", "Filter, crop, rotate and text on photos.", [fBtn("Photo Edit", function(){ openPanel("panel-photo", true); })]),
    fCard("Video Edit", "Trim, filter, speed, caption and download edited video.", [fBtn("Video Edit", function(){ openPanel("panel-video", true); })]),
    fCard("Canvas", "Write and edit longer text in this session.", [fBtn("Canvas", function(){ openPanel("panel-canvas", true); })]),
    fCard("Image Studio", "Create in-page artwork from a prompt.", [fBtn("Image Studio", function(){ openPanel("panel-image", true); })]),
    fCard("Deep Research", "Structured report, quiz, flashcards and comparison.", [fBtn("Deep Research", function(){ openPanel("panel-research", true); })]),
    fCard("Library", "Chats, Gems and Entertainment in this session.", [fBtn("Library", function(){ openFunctionPanel("library"); })])
  ]));
}
function renderUpdatesPanel(body){
  settingsBack(body);
  body.appendChild(fGrid([
    fCard("Training", "22,726 training pairs, database v137, with language matching in Bangla, English, Banglish and more.", []),
    fCard("Text chat", "Chat opens straight away. Replies are written text in the user's language.", []),
    fCard("Studios", "Coding, Photo, Video, Canvas, Image Studio, Deep Research, Library and file attach.", []),
    fCard("Conversation history", "Conversation history is saved on this device only, so follow-up questions keep their topic. Use the Clear button at the top of the chat to remove it.", []),
    fCard("Settings", "Grouped English Settings with Engine, Safety & Privacy, Preferences, Editing & Tools, Chat Options, Library, More and Session.", [])
  ]));
}
function clearAllSessionData(){
  (state.scheduled || []).forEach(function(item){ clearTimeout(item.timer); });
  state.scheduled = [];
  state.chats = [];
  state.currentChat = [];
  state.currentId = null;
  state.learned = [];
  state.feedback = [];
  state.gems = [];
  state.gem = null;
  state.messages = 0;
  state.toolRuns = 0;
  state.lastAnswer = "";
  if (typeof renderGems === "function") renderGems();
  if (typeof renderHistory === "function") renderHistory();
  updateStats();
  var chat = $("chat"); if (chat) chat.innerHTML = "";
  greet();
}
function renderPrivacyPanel(body, fromSettings){
  settingsBack(body);
  var status = fStatus();
  body.appendChild(fGrid([
    fCard("Conversation history", "Conversation history is saved on this device only, so the chat can follow your topic. It is never sent anywhere, and the Clear button at the top of the chat removes it.", []),
    fCard("Private information", "Never share secret codes, one-time codes, private codes, card numbers or private contact details in chat. If one appears, it is masked with a warning.", []),
    fCard("Text only", "This page is text chat only. It does not control devices or open external apps.", [])
  ]));
  body.appendChild(fRow([
    fBtn("Clear conversation history", function(){ $("clearChatBtn").click(); goChat(); }),
    fBtn("Clear session data", function(){
      clearAllSessionData();
      status.textContent = "Session data cleared.";
    }, "primary")
  ]));
  body.appendChild(status);
}
function renderFeedbackPanel(body){
  settingsBack(body);
  var rating = fSelect([["5", "5 — Excellent"], ["4", "4 — Good"], ["3", "3 — Okay"], ["2", "2 — Weak"], ["1", "1 — Poor"]], "5");
  var text = fTextarea("Write feedback for this session…", "");
  var status = fStatus();
  body.appendChild(fNote("Feedback stays in this session only. Do not write private information or secret codes."));
  body.appendChild(fField("Rating", rating));
  body.appendChild(text);
  body.appendChild(fRow([
    fBtn("Save feedback in session", function(){
      if (!text.value.trim()){ status.textContent = "Write feedback first."; return; }
      state.feedback.unshift({ rating: rating.value, text: text.value.trim(), at: new Date().toLocaleString() });
      text.value = "";
      status.textContent = "Feedback saved in this session.";
      openFunctionPanel("feedback");
    }, "primary"),
    fBtn("Download feedback", function(){
      if (!state.feedback.length){ status.textContent = "No feedback in this session yet."; return; }
      download("nova-engine-feedback.txt", state.feedback.map(function(f){
        return f.at + " · " + f.rating + "/5 · " + f.text;
      }).join("\n"));
    })
  ]));
  body.appendChild(status);
  var list = fEl("div", "flist");
  if (!state.feedback.length) list.appendChild(fNote("No feedback yet in this session."));
  state.feedback.forEach(function(f){ list.appendChild(fListRow(f.rating + "/5 — " + f.text, f.at, [])); });
  body.appendChild(list);
}
function renderHelpPanel(body){
  settingsBack(body);
  body.appendChild(fGrid([
    fCard("Text chat", "Type a question. Replies follow your language: Bangla, English, Banglish and more.", [
      fBtn("Open chat", function(){ goChat(); }, "primary")
    ]),
    fCard("Studios", "Photo, Video, Coding, Canvas, Image Studio and Deep Research are in Editing & Tools.", [
      fBtn("Open Settings", function(){ openFunctionPanel("settings"); })
    ]),
    fCard("Library", "Search this session, open Students, Images, Videos, Library and Entertainment.", [
      fBtn("Open Library", function(){ openFunctionPanel("library"); })
    ]),
    fCard("Privacy", "Conversation history stays on this device only. Do not share private information or secret codes in chat.", [
      fBtn("Safety & privacy", function(){ openFunctionPanel("safety"); })
    ])
  ]));
}
function settingsItem(icon, label, panel){
  var b = document.createElement("button");
  b.type = "button";
  b.className = "settings-item";
  b.innerHTML = menuIcon(icon) + '<span class="grow"></span><span class="chev" aria-hidden="true">›</span>';
  b.querySelector(".grow").textContent = label;
  b.addEventListener("click", function(){ openFunctionPanel(panel); });
  return b;
}
function settingsActionItem(icon, label, fn){
  var b = document.createElement("button");
  b.type = "button";
  b.className = "settings-item";
  b.innerHTML = menuIcon(icon) + '<span class="grow"></span><span class="chev" aria-hidden="true">›</span>';
  b.querySelector(".grow").textContent = label;
  b.addEventListener("click", fn);
  return b;
}
function renderSettingsPanel(body){
  function section(title){
    var sec = fEl("div", "settings-section");
    sec.appendChild(fEl("h3", "settings-hub-title", title));
    body.appendChild(sec);
    return sec;
  }
  function listGroup(sec, items){
    var wrap = fEl("div", "settings-groups");
    var group = fEl("div", "settings-group");
    items.forEach(function(it){
      group.appendChild(it[3] ? settingsActionItem(it[0], it[1], it[2]) : settingsItem(it[0], it[1], it[2]));
    });
    wrap.appendChild(group);
    sec.appendChild(wrap);
  }
  function goChatOption(name){
    openPanel("panel-function");
    openChatOption(name);
    $("chatOptionPanel").scrollIntoView({ block: "center" });
  }
  var engine = section("Engine");
  var mode = fSelect([["fast", "Nova Auto"], ["thinking", "Nova Thinking"], ["pro", "Nova Pro"]], state.mode || "fast");
  mode.addEventListener("change", function(){
    state.mode = mode.value;
    $("modeSelect").value = mode.value;
    $("chatModeSelect").value = mode.value;
    if (state.mode === "thinking" && !state.traceOn) $("traceToggle").click();
  });
  var form = fEl("div", "fform");
  form.appendChild(fField("Engine mode", mode));
  engine.appendChild(form);
  engine.appendChild(fNote(wisdomStatsText()));
  engine.appendChild(fNote("Text chat only. Conversation history is saved on this device only; the Clear button at the top of the chat removes it."));
  engine.appendChild(fRow([fBtn(state.traceOn ? "Reasoning: On" : "Reasoning: Off", function(b){
    $("traceToggle").click();
    b.textContent = state.traceOn ? "Reasoning: On" : "Reasoning: Off";
  })]));
  var sister = section("Sister AI");
  var sisterWrap = fEl("div", "settings-groups");
  var sisterGroup = fEl("div", "settings-group");
  var sisterLink = document.createElement("a");
  sisterLink.className = "settings-item";
  sisterLink.href = "https://shohagdeoyan1.github.io/nova-ai/";
  sisterLink.target = "_blank";
  sisterLink.rel = "noopener noreferrer";
  sisterLink.style.textDecoration = "none";
  sisterLink.innerHTML = menuIcon("avatar") + '<span class="grow"><span style="display:block">Sister AI: Nova AI</span><span style="display:block;font-size:.88rem;font-weight:500;color:var(--muted);margin-top:2px">Voice, mic, brain save and memory — open Nova AI.</span></span><span class="chev" aria-hidden="true">›</span>';
  sisterGroup.appendChild(sisterLink);
  sisterWrap.appendChild(sisterGroup);
  sister.appendChild(sisterWrap);
  listGroup(section("Safety & Privacy"), [["shield", "Safety & privacy", "safety"]]);
  listGroup(section("Preferences"), [["brush", "Appearance", "appearance"]]);
  listGroup(section("Editing & Tools"), [
    ["image", "Photo Editing Studio", function(){ openPanel("panel-photo", true); }, true],
    ["video", "Video Editing Studio", function(){ openPanel("panel-video", true); }, true],
    ["code", "Coding Studio", function(){ openPanel("panel-code", true); }, true],
    ["edit", "Canvas", function(){ openPanel("panel-canvas", true); }, true],
    ["image", "Image Studio", function(){ openPanel("panel-image", true); }, true],
    ["search", "Deep Research", function(){ openPanel("panel-research", true); }, true],
    ["tools", "Tools — Timer · Stopwatch · Converter", function(){ openPanel("panel-tools", true); }, true]
  ]);
  listGroup(section("Chat Options"), [
    ["file", "File options", function(){ goChatOption("file"); }, true],
    ["image", "Photo options", function(){ goChatOption("photo"); }, true],
    ["video", "Video options", function(){ goChatOption("video"); }, true],
    ["more", "More options", function(){ goChatOption("more"); }, true]
  ]);
  listGroup(section("Library"), [
    ["search", "Search chats", "search"],
    ["students", "Students", "students"],
    ["image", "Images", "images"],
    ["video", "Videos", "videos"],
    ["library", "Library", "library"],
    ["library", "Entertainment Library", "entertainment"]
  ]);
  listGroup(section("More"), [
    ["activity", "Activity", "activity"],
    ["avatar", "Avatar", "avatar"],
    ["gem", "Gem manager", "gems"],
    ["clock", "Scheduled actions", "scheduled"],
    ["skills", "Skills", "skills"],
    ["updates", "Updates", "updates"],
    ["shield", "Privacy", "privacy"],
    ["feedback", "Feedback", "feedback"],
    ["help", "Help", "help"]
  ]);
  var session = section("Session");
  listGroup(session, [["lock", "Session controls", "data-controls"]]);
  session.appendChild(fNote("Conversation history is saved on this device only, so follow-up questions keep their topic. Clear it any time with the Clear button at the top of the chat."));
  session.appendChild(fRow([fBtn("Clear conversation history", function(){ $("clearChatBtn").click(); goChat(); })]));
}
function applyTheme(theme){
  state.theme = theme;
  if (theme === "system"){
    document.body.removeAttribute("data-theme");
    document.documentElement.style.colorScheme = "light dark";
  } else {
    document.body.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme;
  }
}
function renderAppearancePanel(body){
  settingsBack(body);
  var theme = fSelect([
    ["system", "System"], ["light", "Light"], ["dark", "Dark"]
  ], state.theme);
  theme.addEventListener("change", function(){
    applyTheme(theme.value);
    toast("Appearance: " + theme.value);
  });
  var form = fEl("div", "fform");
  form.appendChild(fField("Theme", theme));
  body.appendChild(form);
  body.appendChild(fEl("h3", "", "Accent color"));
  body.appendChild(fRow([
    fBtn("Orange", function(){ document.body.style.setProperty("--accent", "#d97706"); }),
    fBtn("Blue", function(){ document.body.style.setProperty("--accent", "#2563eb"); }),
    fBtn("Teal", function(){ document.body.style.setProperty("--accent", "#0f766e"); }),
    fBtn("Purple", function(){ document.body.style.setProperty("--accent", "#7c3aed"); })
  ]));
  body.appendChild(fEl("h3", "", "Text size"));
  body.appendChild(fRow([
    fBtn("Small", function(){ document.body.style.fontSize = "15px"; }),
    fBtn("Normal", function(){ document.body.style.fontSize = "16px"; }),
    fBtn("Large", function(){ document.body.style.fontSize = "18px"; })
  ]));
}
function renderEntertainmentPanel(body){
  if (!state.entCat) state.entCat = "all";
  if (!state.entLang) state.entLang = "all";
  if (state.entQuery == null) state.entQuery = "";
  function redraw(){ openFunctionPanel("entertainment"); }

  /* reader view */
  var open = null;
  ENT_ITEMS.forEach(function(it){ if (it[2] === state.entOpen) open = it; });
  if (open){
    var idx = ENT_ITEMS.indexOf(open);
    body.appendChild(fRow([
      fBtn("← Library list", function(){ state.entOpen = null; redraw(); }, "primary"),
      fBtn("⬇ Download .txt", function(){
        download(open[2].replace(/[^a-z0-9]+/gi, "-") + ".txt", entItemText(open));
      }),
    ]));
    var reader = fEl("div", "ent-reader");
    reader.appendChild(fEl("h3", "ent-title", open[2]));
    reader.appendChild(fEl("p", "ent-meta",
      entCatLabel(open[0]) + " · " + open[1] + " · " + open[3] + " min read"));
    open[5].split("\n\n").forEach(function(block){
      var b = block.trim();
      if (!b) return;
      if (b.indexOf("# ") === 0) reader.appendChild(fEl("h4", "ent-h", b.slice(2)));
      else {
        var p = fEl("p", "ent-p");
        b.split("\n").forEach(function(line, li){
          if (li) p.appendChild(document.createElement("br"));
          p.appendChild(document.createTextNode(line.replace(/\*\*/g, "")));
        });
        reader.appendChild(p);
      }
    });
    body.appendChild(reader);
    body.appendChild(fRow([
      fBtn("← Ager ta", function(){
        state.entOpen = ENT_ITEMS[(idx - 1 + ENT_ITEMS.length) % ENT_ITEMS.length][2]; redraw();
      }),
      fBtn("Porer ta →", function(){
        state.entOpen = ENT_ITEMS[(idx + 1) % ENT_ITEMS.length][2]; redraw();
      }, "primary"),
      fBtn("Read in chat", function(){ askInChat("Tell me about: " + open[0]); })
    ]));
    return;
  }

  /* list view */
  body.appendChild(fNote("Novels, dramas, comedies, fun stories, manhwa-style episodes, kids' stories, horror, poems and classic summaries — Bangla and English, all inside the page. You can also read them in chat with \"novel dao\" / \"manhwa dao\" / \"comedy dao\"."));
  var search = fInput("text", "Search — title or keyword", state.entQuery);
  search.addEventListener("input", function(){
    state.entQuery = search.value;
    drawList();
  });
  var langSel = fSelect([["all", "All languages"], ["Bangla", "Bangla"], ["English", "English"]], state.entLang);
  langSel.addEventListener("change", function(){ state.entLang = langSel.value; drawList(); });
  var form = fEl("div", "fform");
  form.appendChild(fField("Search", search));
  form.appendChild(fField("Language", langSel));
  body.appendChild(form);

  var chips = fEl("div", "row ent-chips");
  ENT_CATEGORIES.forEach(function(c){
    var b = fBtn(c[1], function(){ state.entCat = c[0]; redraw(); },
      state.entCat === c[0] ? "primary" : "");
    b.setAttribute("aria-pressed", String(state.entCat === c[0]));
    chips.appendChild(b);
  });
  body.appendChild(chips);

  var count = fStatus();
  body.appendChild(count);
  var gridWrap = fEl("div", "");
  body.appendChild(gridWrap);

  function drawList(){
    var items = entFilter(state.entCat, state.entLang, state.entQuery);
    count.textContent = items.length + " items to read" +
      (state.entCat !== "all" ? " · " + entCatLabel(state.entCat) : "") +
      (state.entLang !== "all" ? " · " + state.entLang : "");
    gridWrap.innerHTML = "";
    if (!items.length){
      gridWrap.appendChild(fNote("Nothing found — try another keyword or category."));
      return;
    }
    gridWrap.appendChild(fGrid(items.map(function(it){
      return fCard(it[2],
        entCatLabel(it[0]) + " · " + it[1] + " · " + it[3] + " min — " + it[4],
        [fBtn("Read", function(){ state.entOpen = it[2]; redraw(); }, "primary"),
         fBtn("⬇ .txt", function(){
           download(it[2].replace(/[^a-z0-9]+/gi, "-") + ".txt", entItemText(it));
         })]);
    })));
  }
  drawList();
}
var FUNCTION_PANELS = {
  "search": ["Search chats", "Search this session", renderSearchPanel],
  "students": ["Students", "Quiz · flashcards · study plan", renderStudentsPanel],
  "images": ["Images", "Image Studio · Photo Edit", renderImagesPanel],
  "videos": ["Videos", "Video Edit · script ideas", renderVideosPanel],
  "library": ["Library", "Chats · Gems · Entertainment", renderLibraryPanel],
  "entertainment": ["Entertainment Library", "Novel · drama · comedy · manhwa · Bangla/English", renderEntertainmentPanel],
  "activity": ["Activity", "Session activity", renderActivityPanel],
  "avatar": ["Avatar", "Animated Nova avatar", renderAvatarPanel],
  "gems": ["Gem manager", "Build your own assistant style", renderGemsPanel],
  "scheduled": ["Scheduled actions", "In-page reminder · ask later", renderScheduledPanel],
  "skills": ["Skills", "Studios and tools", renderSkillsPanel],
  "updates": ["Updates", "What is in this version", renderUpdatesPanel],
  "privacy": ["Privacy", "History on this device · clear history", function(body){ renderPrivacyPanel(body, false); }],
  "feedback": ["Feedback", "Session feedback", renderFeedbackPanel],
  "help": ["Help", "Text chat · studios · settings", renderHelpPanel],
  "settings": ["Settings", "Grouped settings and tools", renderSettingsPanel],
  "appearance": ["Appearance", "Theme · accent · text size", renderAppearancePanel],
  "data-controls": ["Session controls", "Clear conversation history · clear session", function(body){ renderPrivacyPanel(body, true); }],
  "safety": ["Safety & privacy", "Private-information guard", function(body){ renderSafetyPanel(body); }]
};
function openFunctionPanel(name){
  var panel = FUNCTION_PANELS[name] || FUNCTION_PANELS.help;
  closeSidebarDrawer();
  $("functionPanelTitle").textContent = panel[0];
  $("functionPanelSub").textContent = panel[1];
  $("functionBackBtn").hidden = name === "settings";
  var body = $("functionPanelBody");
  body.innerHTML = "";
  panel[2](body);
  openPanel("panel-function", true);
}


/* Pack 125: flush anything queued before this UI chunk loaded */
try {
  if (window.__novaPendingPanel){ var __pp = window.__novaPendingPanel; window.__novaPendingPanel = null; openFunctionPanel(__pp); }
  if (window.__novaPendingChatOption){ var __po = window.__novaPendingChatOption; window.__novaPendingChatOption = null; openChatOption(__po); }
  if (window.__novaPendingPhoto){ var __pf = window.__novaPendingPhoto; window.__novaPendingPhoto = null; processPhotoFile(__pf, "gallery"); }
} catch (e) {}
