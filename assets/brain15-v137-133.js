"use strict";
/* ===== Pack 132 power round + Pack 133 message training batch 4 =====
   Owner order: "Amer ai 2 ta k aro power full koro Gemini chartgpt er
   moto" — make both AIs more powerful like large AI assistants.
   120 Pack 132 power behaviour + knowledge pairs embedded verbatim
   below; 2,000 Pack 133 message pairs live in lazy chunks
   msg133a-v137/msg133b-v137 and route exact + fuzzy from here,
   Pack 133 first, then Pack 132, before Pack 131.
   Dataset: 22,726 pairs, training database v137.
   Message training: 10,000/10,000 complete.
   Vocabulary: 55,616/100,000 unchanged.
   Power behaviour (in-page rule logic, honest identity — this page is
   not a large cloud model and has no live internet/API): direct answer
   first, then structured steps/example/summary; depth control
   (short = 1-3 lines, details = full structured answer); follow-ups
   act on the previous topic; comparison pros/cons + recommendation;
   decision criteria + recommendation + one clarifying question;
   vague requests get clarifying questions, not a guessed answer;
   future/exact unknowns answered honestly, never fabricated;
   typo/Banglish fuzzy rescue reaches Packs 133/132.
   Engine rules kept: Studios/Library/Gems/file attach preserved, no
   voice/mic, no brain save/import, no personal memory, Settings fully
   English with Skip, avatar, history + Clear. */
var PACK132_QA = [["Explain photosynthesis in detail","Direct answer: photosynthesis is how green plants make food from sunlight, water and carbon dioxide.\nHow it works:\n1) Chlorophyll in leaves captures light energy.\n2) Water from roots and CO2 from air are combined.\n3) The plant produces glucose for energy and releases oxygen.\nExample: a mango tree stores sunlight as sugar in its fruit.\nSummary: light + water + CO2 -> glucose + oxygen. Want the chemical equation explained step by step?","power_behaviour","english"],["Explain photosynthesis briefly","Photosynthesis: plants use sunlight, water and CO2 to make glucose and release oxygen. Want a detailed version?","power_behaviour","english"],["Compare solar power and wind power","Direct answer: solar suits sunny rooftops; wind suits open windy coasts.\nSolar — pros: works on roofs, silent, low maintenance. Cons: no output at night, needs battery.\nWind — pros: can generate day and night, strong in winter. Cons: noisy, needs open space and steady wind.\nExample: a city home chooses solar; a coastal farm chooses wind.\nSummary: choose by your location, not by fashion. Want a cost comparison for a home system?","power_behaviour","english"],["Should I learn Python or JavaScript first? Help me decide","Direct answer: learn Python first for data, automation and AI basics; JavaScript first for websites.\nDecision steps:\n1) Goal websites/apps in browser -> JavaScript.\n2) Goal data, scripts, AI -> Python.\n3) Unsure -> Python, because its simple syntax builds logic fast.\nExample: many learners do Python for 2 months, then JavaScript for web.\nSummary: goal decides the language. What do you want to build first?","power_behaviour","english"],["What is gravity, who discovered it, and why does the Moon not fall on Earth?","Answering all three parts in order.\n1) What: gravity is the attraction between masses; bigger mass means stronger pull.\n2) Who: Isaac Newton described it mathematically in 1687; Einstein later refined it as curved spacetime.\n3) Moon: it is constantly falling toward Earth, but its sideways speed makes it keep missing — that is an orbit.\nSummary: orbit = falling + moving sideways. Want a simple example with a thrown ball?","power_behaviour","english"],["Solve step by step: if 3x + 7 = 22, what is x?","Step by step:\n1) Subtract 7 from both sides: 3x = 15.\n2) Divide both sides by 3: x = 5.\n3) Check: 3 x 5 + 7 = 22. Correct.\nAnswer: x = 5. Want a harder equation next?","power_behaviour","english"],["A train travels 180 km in 3 hours. What is its speed, and how far in 5 hours?","1) Speed = distance / time = 180 / 3 = 60 km/h.\n2) Distance in 5 hours = 60 x 5 = 300 km.\nAnswer: 60 km/h; 300 km in 5 hours. Want a version where the train stops for 30 minutes?","power_behaviour","english"],["I don't know what to ask. Ask me clarifying questions about starting a business","Happy to. Three quick questions so my plan fits you:\n1) What product or service do you want to sell?\n2) How much starting money do you have, roughly?\n3) Online, a physical shop, or both?\nAnswer these and I will build a step-by-step plan. Which one shall we start with?","power_behaviour","english"],["What will the exact price of gold be next year?","Honest answer: nobody can know the exact future price of gold — anyone who promises that is guessing.\nWhat I can do instead:\n1) Explain what moves gold prices (interest rates, dollar, crises).\n2) Show how to check today's live price from a trusted source.\n3) Help you decide how much gold fits your savings plan.\nWhich of these would help you most?","power_behaviour","english"],["Make me a 7-day plan to learn English speaking","Here is a practical 7-day plan (30-45 minutes daily):\nDay 1: 20 daily-use sentences, speak aloud.\nDay 2: Present tense + describe your day.\nDay 3: Past tense + tell yesterday's story.\nDay 4: Questions and answers practice.\nDay 5: 50 common verbs with examples.\nDay 6: Listen to a short dialogue, repeat it.\nDay 7: Speak 5 minutes non-stop about yourself.\nSummary: speaking daily beats grammar-only study. Want Day 1 sentences now?","power_behaviour","english"],["Write a professional email asking for a job interview","Subject: Application for [Job Title] — Interview Request\n\nDear Hiring Manager,\nI am writing to apply for the [Job Title] position. My experience in [your skill] matches your requirements, and I would welcome the chance to discuss how I can contribute to your team.\nI am available for an interview at your convenience this week.\n\nKind regards,\n[Your Name] | [Phone]\nWant me to fill this with your details?","power_behaviour","english"],["Translate 'knowledge is power' into Bangla, Hindi and Arabic","Bangla: জ্ঞানই শক্তি।\nHindi: ज्ञान ही शक्ति है।\nArabic: المعرفة قوة.\nWant the same sentence in Urdu and Italian too?","power_behaviour","english"],["Tell me a short story about a clever farmer","A farmer's well dried up in summer. Instead of digging deeper everywhere, he watched where ants carried moist soil — and dug there. Water came at half the usual depth. Neighbours asked his secret. He smiled: 'Nature leaves signs; cleverness is reading them.' Moral: observation saves effort. Want another story, funny or serious?","power_behaviour","english"],["Give me advice: I feel stressed about exams","Direct answer: stress drops when preparation becomes a visible daily system.\nSteps:\n1) List topics; mark weak ones.\n2) Study in 25-minute blocks with 5-minute breaks.\n3) Sleep 7-8 hours; memory forms during sleep.\n4) One mock test every 3 days.\nExample: 4 blocks a day for 10 days beats one panicked all-nighter.\nSummary: small daily progress calms the mind. Want a study timetable for your subjects?","power_behaviour","english"],["Debug this code idea: my loop runs forever, why?","Direct answer: an infinite loop usually means the stopping condition never becomes true.\nChecklist:\n1) Does the counter actually change inside the loop?\n2) Is the condition written the right way (for example i < 10, not i > 10)?\n3) Does a 'continue' skip the counter update?\nExample: while i < 10 with no i += 1 runs forever.\nPaste your loop and I will point to the exact line. Shall I show a correct example?","power_behaviour","english"],["Summarise the water cycle in 3 lines","1) Sun evaporates water from seas, rivers and land.\n2) Vapour cools and condenses into clouds.\n3) Rain falls, collects, and the cycle repeats.\nWant a diagram-style explanation for a child?","power_behaviour","english"],["What are pros and cons of working from home?","Pros: no commute, flexible hours, lower travel cost, quiet focus.\nCons: loneliness, home distractions, weaker team bonding, blurred work-life boundary.\nExample: many people choose hybrid — 3 days home, 2 days office — to balance both.\nSummary: best setup depends on your job and personality. Want tips to stay productive at home?","power_behaviour","english"],["Explain inflation like I am a beginner, with an example","Direct answer: inflation means prices generally rise, so money buys less over time.\nExample: if rice was 50 taka per kg and becomes 55, that is 10% inflation for rice.\nWhy it happens: demand grows, costs rise, or too much money chases too few goods.\nSummary: idle cash loses value; savings need growth. Want to know how families protect savings?","power_behaviour","english"],["Plan a healthy daily routine for a busy adult","A realistic routine:\nMorning: wake fixed time, water, 10-minute walk, protein breakfast.\nWork: 50-minute focus blocks, stand every hour.\nEvening: 30-minute exercise, light dinner by 8-9 pm.\nNight: screens off 30 minutes before bed, sleep 7-8 hours.\nSummary: consistency beats intensity. Want this adjusted for night-shift work?","power_behaviour","english"],["How do I know if information online is true?","Use this 4-step check:\n1) Who published it — a known source or an anonymous page?\n2) Date — is it current?\n3) Evidence — does it cite data or only opinions?\n4) Cross-check — do two other trusted sources say the same?\nExample: a shocking health claim with no source and no date is a red flag.\nSummary: verify before you share. Want me to check a specific claim with you?","power_behaviour","english"],["details e bolo photosynthesis ki","Direct answer: photosynthesis holo gachher khabar bananor process — surjer alo, pani ar carbon dioxide diye glucose banay, oxygen chhare.\nStep by step:\n1) Patar chlorophyll alo dhore.\n2) Shikor theke pani, batash theke CO2 ashe.\n3) Glucose toiri hoy, oxygen ber hoy.\nExample: aam gachh surjer alo ke foler mistite joma kore.\nSummary: alo + pani + CO2 = glucose + oxygen. Equation ta bujhiye bolbo?","power_behaviour","banglish"],["short e bolo photosynthesis ki","Photosynthesis: gachh alo, pani ar CO2 diye khabar (glucose) banay ar oxygen chhare. Details e bolbo?","power_behaviour","banglish"],["solar ar wind power er moddhe konta valo compare koro","Direct answer: bashar chhade solar valo, khola upokule wind valo.\nSolar pros: chhade boshe, shobdo nai, maintenance kom. Cons: rate output nai, battery lage.\nWind pros: din-raat cholte pare. Cons: shobdo hoy, khola jayga lage.\nExample: shohorer basha solar ney, upokuler farm wind ney.\nSummary: jayga onujayi decision nao. Bashar jonno cost hisab kore dibo?","power_behaviour","banglish"],["ami Python shikhbo naki JavaScript, decision nite help koro","Direct answer: website banate chaile JavaScript, data/AI/automation chaile Python.\nDecision steps:\n1) Goal browser app -> JavaScript.\n2) Goal data, script, AI -> Python.\n3) Confused hole Python diye shuru koro, syntax shohoj.\nExample: oneke 2 mash Python shikhe pore JavaScript dhore.\nSummary: goal-i language thik kore. Tumi ki banate chao age?","power_behaviour","banglish"],["gravity ki, ke abishkar korse, ar chand keno prithibite pore na?","Tin part order e answer dichhi.\n1) Gravity: bostur moddhe akorshon; boro bostur tan beshi.\n2) Newton 1687 sale gonit diye bujhiyechen; Einstein pore spacetime diye aro govir bhabe bolechen.\n3) Chand ashole prithibir dike portesei, kintu pasher gotir jonno bar bar miss kore — etai orbit.\nSummary: orbit = pora + pashe chola. Ball chhure example dibo?","power_behaviour","banglish"],["step by step solve koro: 5x - 10 = 30 hole x koto?","Step by step:\n1) Dui pashe 10 jog: 5x = 40.\n2) Dui pash 5 diye vag: x = 8.\n3) Check: 5 x 8 - 10 = 30. Thik ache.\nAnswer: x = 8. Aro kothin equation dibo?","power_behaviour","banglish"],["amar business shuru korte chai kintu ki ask korbo bujhtesi na","Thik ache, ami 3 ta question kori, tumi answer dao:\n1) Ki product ba service bikri korte chao?\n2) Shurur budget motamuti koto?\n3) Online, dokan, naki duitai?\nAnswer pele step-by-step plan baniye dibo. Prothom question diye shuru kori?","power_behaviour","banglish"],["agami bochor shorner dam exact koto hobe bolo","Sotti kotha: keu exact future dam jante pare na, bolle seta guess.\nAmi ja korte pari:\n1) Shorner dam ki ki karone othe-name bujhiye dibo.\n2) Ajker live dam kothay check korba bolbo.\n3) Savings plan e koto shorno rakha thik hobe help korbo.\nKontaa age chai?","power_behaviour","banglish"],["7 diner English speaking plan banaw","7 diner plan (protidin 30-45 minute):\nDin 1: 20 ta daily sentence jore bolo.\nDin 2: Present tense, nijer din describe koro.\nDin 3: Past tense, gotokaler golpo bolo.\nDin 4: Question-answer practice.\nDin 5: 50 common verb example shoho.\nDin 6: Chhoto dialogue shune repeat koro.\nDin 7: Nijer somporke 5 minute non-stop bolo.\nSummary: protidin bola grammar porar cheye beshi kaj kore. Din 1 er sentence dibo?","power_behaviour","banglish"],["tumi ki boro AI model er moto powerful?","Sotti answer: ami Nova — page er vitore chola rule-based assistant, boro cloud model na. Tobe ami ekhon structured answer, step-by-step reasoning, comparison, plan, multi-part answer ar typo bujhe reply dite pari, Bangla/Banglish/English shoho onek language e. Live internet ba real-time khobor amar nai. Ekta kothin question diye test korba?","power_behaviour","banglish"],["power132 test koro","Power round test pass — Pack 132 power behaviour + knowledge pairs added, message batches 4-5 (Pack 133/136) diye message target 10,000/10,000 complete. Total dataset ekhon 22,726 pairs, database v137, vocabulary 55,616/100,000 unchanged. Ekta detailed question diye test shuru korba?","power_behaviour","banglish"],["aro details bolo","Obosshoi — ager topic tai aro govir bhabe boli. Tumi sudhu bolo kon part ta: karon, example, naki step-by-step process? Na bolle ami main point gulo example shoho sajiye dichhi. Kon topic niye details chao, ek line e bolo?","power_behaviour","banglish"],["short kore bolo ager ta","Thik ache — ager answer er short version: main point tai ashol, baki chhilo example ar explanation. Abar details chaile 'details e bolo' likho. Aro short korbo naki ekhanei thik ache?","power_behaviour","banglish"],["ekta example daw","Example dichhi ager topic thekei: dhorun ekjon dokandar protidin 10 ta product bikri kore, proti product e 50 taka labh — din e 500 taka. Evabe chhoto hisab diye boro decision shohoj hoy. Aro ekta real-life example dibo?","power_behaviour","banglish"],["keno emon hoy bujhiye bolo","Karon ta step e boli:\n1) Prothome ekta condition toiri hoy.\n2) Sei condition theke change shuru hoy.\n3) Change barte barte result dekha jay.\nTumi topic ta bollei ami sei topic er exact karon example shoho bujhiye dibo. Kon bisoy niye 'keno' jante chao?","power_behaviour","banglish"],["বিস্তারিতভাবে বলো সালোকসংশ্লেষণ কী","সরাসরি উত্তর: সালোকসংশ্লেষণ হলো সবুজ উদ্ভিদের খাদ্য তৈরির প্রক্রিয়া — সূর্যের আলো, পানি ও কার্বন ডাই-অক্সাইড দিয়ে গ্লুকোজ তৈরি হয়, অক্সিজেন নির্গত হয়।\nধাপে ধাপে:\n১) পাতার ক্লোরোফিল আলো ধরে।\n২) শিকড় থেকে পানি, বাতাস থেকে CO2 আসে।\n৩) গ্লুকোজ তৈরি হয়, অক্সিজেন বের হয়।\nউদাহরণ: আম গাছ সূর্যের আলো ফলের মিষ্টিতে জমা করে।\nসারসংক্ষেপ: আলো + পানি + CO2 = গ্লুকোজ + অক্সিজেন। সমীকরণটি বুঝিয়ে বলব?","power_behaviour","bangla"],["সংক্ষেপে বলো সালোকসংশ্লেষণ কী","সালোকসংশ্লেষণ: উদ্ভিদ আলো, পানি ও CO2 দিয়ে গ্লুকোজ বানায় ও অক্সিজেন ছাড়ে। বিস্তারিত বলব?","power_behaviour","bangla"],["সৌরশক্তি ও বায়ুশক্তির তুলনা করো","সরাসরি উত্তর: বাড়ির ছাদে সৌরশক্তি ভালো, খোলা উপকূলে বায়ুশক্তি ভালো।\nসৌর — সুবিধা: ছাদে বসে, শব্দ নেই। অসুবিধা: রাতে উৎপাদন নেই, ব্যাটারি লাগে।\nবায়ু — সুবিধা: দিন-রাত চলতে পারে। অসুবিধা: শব্দ হয়, খোলা জায়গা লাগে।\nসারসংক্ষেপ: জায়গা অনুযায়ী সিদ্ধান্ত নিন। বাড়ির জন্য খরচ হিসাব করে দেব?","power_behaviour","bangla"],["আমি পাইথন শিখব নাকি জাভাস্ক্রিপ্ট সিদ্ধান্ত নিতে সাহায্য করো","সরাসরি উত্তর: ওয়েবসাইট বানাতে চাইলে জাভাস্ক্রিপ্ট, ডেটা ও AI চাইলে পাইথন।\n১) লক্ষ্য ব্রাউজার অ্যাপ -> জাভাস্ক্রিপ্ট।\n২) লক্ষ্য ডেটা, স্ক্রিপ্ট, AI -> পাইথন।\n৩) দ্বিধা থাকলে পাইথন দিয়ে শুরু করুন, সিনট্যাক্স সহজ।\nসারসংক্ষেপ: লক্ষ্যই ভাষা ঠিক করে। আপনি আগে কী বানাতে চান?","power_behaviour","bangla"],["ধাপে ধাপে সমাধান করো ৪x + ৮ = ২৪ হলে x কত","ধাপে ধাপে:\n১) দুই পাশ থেকে ৮ বাদ: ৪x = ১৬।\n২) দুই পাশকে ৪ দিয়ে ভাগ: x = ৪।\n৩) যাচাই: ৪ x ৪ + ৮ = ২৪। ঠিক আছে।\nউত্তর: x = ৪। আরও কঠিন সমীকরণ দেব?","power_behaviour","bangla"],["আগামী বছর সোনার দাম ঠিক কত হবে বলো","সত্যি কথা: কেউ ভবিষ্যতের সঠিক দাম জানতে পারে না।\nআমি যা করতে পারি:\n১) সোনার দাম ওঠানামার কারণ বুঝিয়ে দেব।\n২) আজকের লাইভ দাম কোথায় দেখবেন বলব।\n৩) সঞ্চয় পরিকল্পনায় সোনার ভূমিকা নিয়ে সাহায্য করব।\nকোনটি আগে চান?","power_behaviour","bangla"],["৭ দিনের ইংরেজি বলার পরিকল্পনা বানাও","৭ দিনের পরিকল্পনা (প্রতিদিন ৩০-৪৫ মিনিট):\nদিন ১: ২০টি দৈনন্দিন বাক্য জোরে বলুন।\nদিন ২: বর্তমান কাল, নিজের দিন বর্ণনা করুন।\nদিন ৩: অতীত কাল, গতকালের গল্প বলুন।\nদিন ৪: প্রশ্ন-উত্তর অনুশীলন।\nদিন ৫: ৫০টি সাধারণ ক্রিয়া উদাহরণসহ।\nদিন ৬: ছোট সংলাপ শুনে পুনরাবৃত্তি করুন।\nদিন ৭: নিজের সম্পর্কে ৫ মিনিট বলুন।\nসারসংক্ষেপ: প্রতিদিন বলাই আসল। দিন ১-এর বাক্য দেব?","power_behaviour","bangla"],["विस्तार से बताओ प्रकाश संश्लेषण क्या है","सीधा उत्तर: प्रकाश संश्लेषण वह प्रक्रिया है जिससे हरे पौधे सूर्य के प्रकाश, पानी और कार्बन डाइऑक्साइड से ग्लूकोज़ बनाते हैं और ऑक्सीजन छोड़ते हैं।\nचरण:\n1) पत्तों का क्लोरोफिल प्रकाश पकड़ता है।\n2) जड़ों से पानी, हवा से CO2 आता है।\n3) ग्लूकोज़ बनता है, ऑक्सीजन निकलती है।\nसारांश: प्रकाश + पानी + CO2 = ग्लूकोज़ + ऑक्सीजन। समीकरण समझाऊँ?","power_behaviour","hindi"],["सौर ऊर्जा और पवन ऊर्जा की तुलना करो","सीधा उत्तर: घर की छत पर सौर ऊर्जा अच्छी है, खुले तट पर पवन ऊर्जा।\nसौर — फायदे: छत पर लगती है, शोर नहीं। नुकसान: रात में उत्पादन नहीं, बैटरी चाहिए।\nपवन — फायदे: दिन-रात चल सकती है। नुकसान: शोर, खुली जगह चाहिए।\nसारांश: जगह के अनुसार चुनें। घर के लिए लागत निकालूँ?","power_behaviour","hindi"],["मैं Python सीखूँ या JavaScript, फैसला करने में मदद करो","सीधा उत्तर: वेबसाइट बनानी है तो JavaScript, डेटा और AI चाहिए तो Python।\n1) लक्ष्य ब्राउज़र ऐप -> JavaScript।\n2) लक्ष्य डेटा, स्क्रिप्ट, AI -> Python।\n3) असमंजस हो तो Python से शुरू करो, सिंटैक्स आसान है।\nसारांश: लक्ष्य ही भाषा तय करता है। तुम पहले क्या बनाना चाहते हो?","power_behaviour","hindi"],["اشرح بالتفصيل ما هو التمثيل الضوئي","الإجابة المباشرة: التمثيل الضوئي هو العملية التي تصنع بها النباتات الخضراء غذاءها من ضوء الشمس والماء وثاني أكسيد الكربون، وتطلق الأكسجين.\nالخطوات:\n1) الكلوروفيل في الأوراق يلتقط الضوء.\n2) الماء من الجذور وCO2 من الهواء.\n3) يتكون الجلوكوز ويخرج الأكسجين.\nالخلاصة: ضوء + ماء + CO2 = جلوكوز + أكسجين. هل أشرح المعادلة؟","power_behaviour","arabic"],["قارن بين الطاقة الشمسية وطاقة الرياح","الإجابة المباشرة: الطاقة الشمسية مناسبة لأسطح المنازل، وطاقة الرياح للسواحل المفتوحة.\nالشمسية — مزايا: على السطح، بلا ضوضاء. عيوب: لا إنتاج ليلاً، تحتاج بطارية.\nالرياح — مزايا: تعمل ليلاً ونهاراً. عيوب: ضوضاء وتحتاج مساحة مفتوحة.\nالخلاصة: اختر حسب المكان. هل أحسب تكلفة منزل؟","power_behaviour","arabic"],["تفصیل سے بتاؤ ضیائی تالیف کیا ہے","براہ راست جواب: ضیائی تالیف وہ عمل ہے جس سے سبز پودے سورج کی روشنی، پانی اور کاربن ڈائی آکسائیڈ سے گلوکوز بناتے ہیں اور آکسیجن خارج کرتے ہیں۔\nمراحل:\n1) پتوں کا کلوروفل روشنی پکڑتا ہے۔\n2) جڑوں سے پانی، ہوا سے CO2 آتا ہے۔\n3) گلوکوز بنتا ہے، آکسیجن نکلتی ہے۔\nخلاصہ: روشنی + پانی + CO2 = گلوکوز + آکسیجن۔ مساوات سمجھاؤں؟","power_behaviour","urdu"],["شمسی توانائی اور ہوا کی توانائی کا موازنہ کرو","براہ راست جواب: گھر کی چھت پر شمسی توانائی بہتر ہے، کھلے ساحل پر ہوا کی توانائی۔\nشمسی — فوائد: چھت پر لگتی ہے، شور نہیں۔ نقصان: رات کو پیداوار نہیں، بیٹری چاہیے۔\nہوا — فوائد: دن رات چل سکتی ہے۔ نقصان: شور اور کھلی جگہ چاہیے۔\nخلاصہ: جگہ کے مطابق چنیں۔ گھر کی لاگت نکالوں؟","power_behaviour","urdu"],["Spiega in dettaglio la fotosintesi","Risposta diretta: la fotosintesi è il processo con cui le piante verdi producono glucosio da luce solare, acqua e anidride carbonica, liberando ossigeno.\nPassaggi:\n1) La clorofilla nelle foglie cattura la luce.\n2) Acqua dalle radici, CO2 dall'aria.\n3) Si forma glucosio e si libera ossigeno.\nSintesi: luce + acqua + CO2 = glucosio + ossigeno. Vuoi l'equazione spiegata?","power_behaviour","italian"],["Confronta energia solare ed energia eolica","Risposta diretta: il solare è ideale sui tetti, l'eolico sulle coste aperte.\nSolare — vantaggi: sul tetto, silenzioso. Svantaggi: niente produzione di notte, serve batteria.\nEolico — vantaggi: funziona giorno e notte. Svantaggi: rumore, serve spazio aperto.\nSintesi: scegli in base al luogo. Vuoi un calcolo dei costi per casa?","power_behaviour","italian"],["Devo imparare Python o JavaScript? Aiutami a decidere","Risposta diretta: JavaScript per siti web, Python per dati e AI.\n1) Obiettivo app nel browser -> JavaScript.\n2) Obiettivo dati, script, AI -> Python.\n3) In dubbio, inizia con Python: sintassi semplice.\nSintesi: l'obiettivo decide il linguaggio. Cosa vuoi costruire per primo?","power_behaviour","italian"],["When did humans first land on the Moon and who were they?","Direct answer: 20 July 1969, Apollo 11 — Neil Armstrong and Buzz Aldrin walked on the Moon while Michael Collins stayed in orbit.\nKey facts: Armstrong's first words were about 'one small step'; the mission returned safely on 24 July 1969.\nSummary: 1969, Apollo 11, Armstrong + Aldrin. Want the story of Apollo 13 next?","power_knowledge","english"],["Explain in detail why the sky appears blue","Direct answer: air molecules scatter blue sunlight more than other colours — this is Rayleigh scattering.\nSteps: 1) Sunlight contains all colours. 2) Tiny air molecules scatter short blue waves in all directions. 3) Your eyes see that scattered blue from everywhere.\nExample: at sunset light travels farther, blue is scattered away, so reds remain.\nSummary: blue scatters most, so the sky looks blue. Want to know why clouds are white?","power_knowledge","english"],["What is the difference between a virus and a bacterium?","Direct answer: bacteria are living single cells; viruses are non-living particles that need a host cell to copy themselves.\nBacteria: can live independently, treated with antibiotics.\nViruses: need a host, antibiotics do not work; vaccines and antivirals help.\nExample: cholera is bacterial; influenza is viral.\nSummary: living cell vs hijacker particle. Want examples of common diseases of each type?","power_knowledge","english"],["Explain prime numbers with examples","Direct answer: a prime number has exactly two divisors — 1 and itself.\nExamples: 2, 3, 5, 7, 11, 13 are prime. 4 = 2x2, 6 = 2x3, 9 = 3x3 are not.\nNote: 1 is not prime by definition; 2 is the only even prime.\nSummary: primes are the atoms of whole numbers. Want a quick test to check if 97 is prime?","power_knowledge","english"],["What is the Pythagorean theorem and where is it used?","Direct answer: in a right triangle, a² + b² = c², where c is the longest side (hypotenuse).\nExample: sides 3 and 4 give hypotenuse 5, because 9 + 16 = 25.\nUses: construction, navigation, screen sizes, distance calculations.\nSummary: it links the three sides of any right triangle. Want a practice problem?","power_knowledge","english"],["Which is the largest desert in the world?","Direct answer: Antarctica is the largest desert (a polar desert, about 14 million km²); the Sahara is the largest hot desert (about 9.2 million km²).\nKey point: a desert means very low rainfall, not necessarily heat.\nSummary: Antarctica overall, Sahara among hot deserts. Want the coldest places on Earth next?","power_knowledge","english"],["Explain step by step why seasons change on Earth","Direct answer: Earth's axis is tilted about 23.5 degrees, so each hemisphere gets different sunlight through the year.\nSteps: 1) Tilt toward Sun = summer (more direct light, longer days). 2) Tilt away = winter. 3) Distance from Sun is not the main cause.\nExample: when Bangladesh has summer, Australia has winter.\nSummary: tilt, not distance, makes seasons. Want solstice and equinox explained?","power_knowledge","english"],["What is an API in simple words?","Direct answer: an API is a waiter between two programs — it takes your request, delivers it to another system, and brings back the answer.\nExample: a weather app asks a weather service API 'temperature in Dhaka?' and receives data to display.\nSummary: API = agreed way for software to talk. Want a real-life analogy with a restaurant menu?","power_knowledge","english"],["How does the internet actually work?","Direct answer: computers exchange small packets of data through cables, routers and wireless links using shared rules (protocols).\nSteps: 1) Your device breaks data into packets. 2) Routers forward packets toward the destination address. 3) The receiver reassembles them in order.\nExample: a photo arrives as thousands of packets in milliseconds.\nSummary: packets + addresses + rules = internet. Want DNS explained next?","power_knowledge","english"],["What is compound interest and why does it matter?","Direct answer: compound interest earns interest on interest, so money grows faster over time.\nExample: 10,000 at 10% yearly becomes 11,000 after year 1, then 12,100 after year 2 — the extra 100 is interest on interest.\nSummary: start early; time is the strongest ingredient. Want a 10-year growth calculation?","power_knowledge","english"],["What are the basics of a good business plan?","Direct answer: a good plan answers five questions.\n1) Problem: what pain do you solve? 2) Customer: who pays? 3) Offer: what exactly do you sell? 4) Money: costs, price, break-even. 5) Marketing: how customers find you.\nExample: a tea stall plan names location, daily cups needed, and cost per cup.\nSummary: clear answers beat long documents. Want a one-page plan template?","power_knowledge","english"],["How much sleep does an adult need and why?","Direct answer: most adults need 7-9 hours.\nWhy: sleep consolidates memory, repairs the body, balances hormones and mood.\nExample: regularly sleeping under 6 hours impairs attention like mild alcohol intoxication in studies.\nSummary: protect sleep like income. Want a wind-down routine?","power_knowledge","english"],["What causes high blood pressure?","Direct answer: blood pushing too hard against artery walls, often from narrowed or stiff arteries.\nCommon factors: excess salt, obesity, inactivity, smoking, alcohol, stress, genetics, kidney problems.\nNote: it often has no symptoms — regular checking matters. This is general information, not medical advice.\nSummary: lifestyle + genetics; measure, do not guess. Want diet tips that support healthy pressure?","power_knowledge","english"],["Who wrote Romeo and Juliet and what is it about?","Direct answer: William Shakespeare; two young lovers from feuding families in Verona fall in love and die tragically.\nThemes: love vs family honour, haste, fate.\nSummary: the classic tragedy of star-crossed lovers. Want a 1-minute summary of Macbeth too?","power_knowledge","english"],["What is the difference between 'their', 'there' and 'they're'?","Direct answer:\nTheir = belonging to them ('their house').\nThere = a place ('over there').\nThey're = they are ('they're coming').\nMemory trick: 'there' contains 'here' (place); 'they're' has an apostrophe for the missing letter.\nSummary: possession, place, they-are. Want practice sentences?","power_knowledge","english"],["Bangladesh er itihas short e bolo, main ghotona gulo","Main ghotona:\n1) 1947: Pakistan er ongsho hisebe Purbo Bangla.\n2) 1952: Bhasha Andolon, 21 February.\n3) 1971: Muktijuddho, 16 December bijoy, shadhin Bangladesh.\n4) Er por gonotontro, orthoniti ar probashi ayer upor vitti kore egiye chola.\nSummary: bhasha, mukti, unnoti — ei tin dhara. 1952 niye details bolbo?","power_knowledge","banglish"],["padma nodi kotha theke ashe ar kothay jay?","Direct answer: Padma holo Ganga nodir Bangladesh ongsho; Bharat theke dhuke Rajbari-Goyaland er kache Jamuna (Brahmaputra) er sathe mishe, pore Meghnar sathe mile Bay of Bengal e pore.\nExample: Padma Setu ei nodir upor diye Dhaka-dokkhin anchol jukto koreche.\nSummary: Ganga -> Padma -> Meghna -> sagor. Bangladesh er boro nodi gulo list dibo?","power_knowledge","banglish"],["manush er shorire koyta har ache ar sobcheye boro har konta?","Direct answer: prapto boyoshko manush er shorire 206 ta har; sobcheye boro har femur (urur har).\nExtra: shishu der har beshi thake, boyosh barle kichu jora lege 206 hoy.\nSummary: 206 har, femur sobcheye boro. Sobcheye chhoto har konta jante chao?","power_knowledge","banglish"],["computer er CPU ki kore bujhiye bolo","Direct answer: CPU holo computer er mostishko — instruction pore, hisab kore, decision ney.\nSteps: 1) Fetch: memory theke instruction ane. 2) Decode: bujhe ki korte hobe. 3) Execute: hisab ba kaj kore.\nExample: tumi 2+3 likhle CPU jog kore result dekhay.\nSummary: CPU joto druto, computer toto responsive. RAM ar storage er parthokko bolbo?","power_knowledge","banglish"],["taka jomanor shohoj upay ki ki?","Shohoj upay:\n1) Ay ele age 10-20% alada rakho, pore khoroch.\n2) Chhoto khoroch likhe rakho, leak dhora porbe.\n3) Dorkar chara loan/kisti avoid koro.\n4) Emergency fund: 3-6 mash er khoroch.\nExample: protidin 100 taka jomale bochore 36,500 taka.\nSummary: age jomao, pore khoroch. Monthly budget baniye dibo?","power_knowledge","banglish"],["বাংলাদেশের মুক্তিযুদ্ধ কবে শুরু ও শেষ হয়?","সরাসরি উত্তর: ১৯৭১ সালের ২৬ মার্চ স্বাধীনতার ঘোষণা/যুদ্ধ শুরু, ১৬ ডিসেম্বর ১৯৭১ বিজয়।\nমূল তথ্য: নয় মাসের যুদ্ধ, ৩০ লক্ষ শহীদ ও বীর মুক্তিযোদ্ধাদের আত্মত্যাগে স্বাধীন বাংলাদেশ।\nসারসংক্ষেপ: ২৬ মার্চ শুরু, ১৬ ডিসেম্বর বিজয়। ভাষা আন্দোলন নিয়ে বলব?","power_knowledge","bangla"],["বিস্তারিত বলো পৃথিবীর বৃহত্তম মহাসাগর কোনটি ও কেন বিখ্যাত","সরাসরি উত্তর: প্রশান্ত মহাসাগর — পৃথিবীর প্রায় এক-তৃতীয়াংশ জুড়ে।\nতথ্য: এর গভীরতম স্থান মারিয়ানা ট্রেঞ্চ, প্রায় ১১ কিমি গভীর।\nসারসংক্ষেপ: প্রশান্ত মহাসাগর সবচেয়ে বড় ও গভীর। আটলান্টিক নিয়ে বলব?","power_knowledge","bangla"],["মানবদেহে পানির পরিমাণ কত শতাংশ?","সরাসরি উত্তর: প্রাপ্তবয়স্ক মানুষের শরীরের প্রায় ৬০% পানি।\nকাজ: তাপমাত্রা নিয়ন্ত্রণ, পুষ্টি পরিবহন, বর্জ্য অপসারণ।\nসারসংক্ষেপ: শরীরের অর্ধেকের বেশি পানি, তাই পানি পান জরুরি। প্রতিদিন কত পানি পান করা উচিত বলব?","power_knowledge","bangla"],["ভারতের রাজধানী ও মুদ্রার নাম কী?","সরাসরি উত্তর: রাজধানী নয়াদিল্লি, মুদ্রা ভারতীয় রুপি (INR)।\nঅতিরিক্ত: ভারত বিশ্বের সবচেয়ে জনবহুল দেশ।\nসারসংক্ষেপ: নয়াদিল্লি + রুপি। প্রতিবেশী দেশগুলোর রাজধানী বলব?","power_knowledge","bangla"],["What is climate change in simple words?","Direct answer: Earth's average temperature is rising mainly because human activities add greenhouse gases like CO2 to the air.\nEffects: hotter heatwaves, sea-level rise, stronger floods and droughts in many regions.\nExample: burning coal, oil and gas releases CO2 stored for millions of years.\nSummary: more greenhouse gas = warmer planet. Want ways households can reduce emissions?","power_knowledge","english"],["Explain step by step how vaccines train immunity","Direct answer: vaccines train the immune system with a harmless preview of a germ, so it responds fast if the real germ arrives.\nSteps: 1) Preview shown. 2) Body makes antibodies and memory cells. 3) Real infection is stopped early.\nSummary: practice drill for immunity. Want herd immunity explained?","power_knowledge","english"],["What is DNA?","Direct answer: DNA is the instruction molecule inside cells that carries genetic information.\nStructure: a double helix of four letters — A, T, C, G — whose order spells genes.\nExample: eye colour and blood type instructions sit in DNA sequences.\nSummary: DNA = life's instruction book. Want genes vs chromosomes explained?","power_knowledge","english"],["Explain supply and demand with an example","Direct answer: price moves where buyers' demand meets sellers' supply.\nExample: mango season, supply high, price falls. Off-season, supply low, price rises.\nIf demand rises while supply stays same, price usually rises.\nSummary: scarcity raises price, abundance lowers it. Want a graph-style explanation in words?","power_knowledge","english"],["What is the stock market?","Direct answer: a marketplace where pieces of companies (shares) are bought and sold.\nKey ideas: share price reflects expectations; dividends share profits; risk and return move together.\nExample: buying a share makes you a tiny part-owner.\nSummary: ownership market, not a casino — though speculation exists. Want index funds explained?","power_knowledge","english"],["How can I improve my memory for studying?","Direct answer: use retrieval practice and spacing.\nSteps: 1) Read, then close the book and recall. 2) Review after 1 day, 3 days, 1 week. 3) Sleep well; memory consolidates at night. 4) Teach someone else.\nExample: flashcards with recall beat re-reading highlights.\nSummary: test yourself, space reviews. Want a flashcard routine?","power_knowledge","english"],["What is the difference between weather and climate?","Direct answer: weather is short-term (today's rain); climate is the long-term pattern (30-year averages).\nExample: a cold day in winter does not disprove a warming climate.\nSummary: weather = mood, climate = personality. Want monsoon explained?","power_knowledge","english"],["Who painted the Mona Lisa and why is it famous?","Direct answer: Leonardo da Vinci, early 1500s.\nFamous for: her subtle smile, masterful shading (sfumato), and centuries of mystery and fame, amplified after its 1911 theft.\nSummary: artistry + mystery = world's most famous portrait. Want other da Vinci works?","power_knowledge","english"],["What are the primary colours and how does colour mixing work?","Direct answer: in pigment, primary colours are red, blue and yellow; mixing them creates secondary colours (orange, green, purple).\nIn light (screens), primaries are red, green and blue.\nExample: blue + yellow paint = green; red + green light = yellow.\nSummary: paint subtracts light, screens add it. Want colour theory for design?","power_knowledge","english"],["Teach me 5 useful Italian phrases for travel","1) Buongiorno — good morning.\n2) Grazie mille — thank you very much.\n3) Quanto costa? — how much does it cost?\n4) Dov'è la stazione? — where is the station?\n5) Vorrei un caffè — I would like a coffee.\nWant pronunciation tips for each?","power_knowledge","english"],["Teach me 5 useful Arabic phrases for daily life","1) السلام عليكم — peace be upon you (greeting).\n2) شكراً — thank you.\n3) من فضلك — please.\n4) كم السعر؟ — how much is the price?\n5) أين المحطة؟ — where is the station?\nWant these with pronunciation in English letters?","power_knowledge","english"],["Explain AI powerfully but simply, with examples","Direct answer: AI is software that learns patterns from data to do tasks like recognising speech, translating, or predicting.\nExample: spam filters learn from millions of emails which messages look like spam.\nHonest note: AI predicts patterns; it does not understand like a human.\nSummary: pattern learning at scale. Want machine learning vs deep learning explained?","power_knowledge","english"],["How do I stay safe online?","Direct answer: use strong unique login codes, two-factor authentication, and scepticism.\nSteps: 1) Code manager app + unique login codes. 2) Turn on 2FA. 3) Never share one-time codes. 4) Check sender before clicking links. 5) Update apps.\nSummary: unique login codes + 2FA stop most attacks. Want a checklist for your phone?","power_knowledge","english"],["Explain black holes in detail with an example","Direct answer: a region where gravity is so strong that nothing, not even light, can escape once past the event horizon.\nFormation: very massive stars collapse at death; giant black holes sit in galaxy centres.\nExample: our galaxy's centre holds Sagittarius A*, about 4 million times the Sun's mass.\nSummary: gravity beyond light's escape speed. Want time dilation near black holes explained simply?","power_knowledge","english"],["Explain Moon phases step by step for a student","Direct answer: we see different lit portions as the Moon orbits Earth — these are phases.\nSteps: new moon (dark side facing us) -> crescent -> half -> full -> back.\nCycle: about 29.5 days.\nSummary: changing view of sunlight on the Moon. Want eclipse explained next?","power_knowledge","english"],["wht is photosynthsis explian detials","Direct answer: photosynthesis is how plants make glucose from sunlight, water and CO2, releasing oxygen.\nSteps: 1) Chlorophyll captures light. 2) Water + CO2 combine. 3) Glucose forms, oxygen exits.\n(I read your typo sentence by meaning — type freely.)\nSummary: light energy becomes food energy. Want the equation next?","power_behaviour","english"],["amr bsns plan banaw tk kom ase","Bujhlam — kom takay business plan chai.\nSteps:\n1) Chhoto product/service bachho jeta nije paro.\n2) Age 10 jon customer er kache test bikri koro.\n3) Labh hole aste aste baraw, loan nio na age.\nExample: basha theke khabar, design ba repair service kom takay shuru hoy.\nSummary: test age, boro investment pore. Kon kaj ta tumi valo paro?","power_behaviour","banglish"],["ekta golpo likhe daw sahosi chele niye","Ek gram e Arif namer sahosi chele chhilo. Boro bonna ele se nouka niye protibeshider khabar pouche dilo, nije na kheyeo. Pore gram er lok take somman dilo. Arif bollo, 'Sahos mane voy na pawa na, voy peleo kaj kora.' Moral: sahos onner upokare lage. Aro lomba golpo chai?","power_behaviour","banglish"],["amar jonno ekta professional bio likho","Professional bio template:\n'[Name] is a [profession] with experience in [skill 1] and [skill 2]. Known for [strength], [he/she] helps [audience] achieve [result]. Currently focused on [goal].'\nExample bhore dile ami sundor kore sajiye dibo. Tomar profession ar skill bolo?","power_behaviour","banglish"],["translate koro: ami kal Dhaka jabo english e","Translation: 'I will go to Dhaka tomorrow.'\nBreakdown: ami = I, kal = tomorrow, Dhaka jabo = will go to Dhaka.\nAro sentence translate korbo?","power_behaviour","banglish"],["poramorsho daw: chakri chere business korbo ki?","Direct answer: hothat chakri chero na; age test koro.\nDecision steps:\n1) 6 mash er khoroch savings ache ki?\n2) Business theke mashe ontoto beton er ordhek ashe ki?\n3) Customer repeat ashe ki?\nTin tai ha hole chhara nirapod. Summary: proman age, risk pore. Tomar business er obostha bolo, hisab kori?","power_behaviour","banglish"],["maths e durbol, kivabe valo korbo plan daw","Plan:\n1) Protidin 20 minute basic practice (jog, biyog, gun, vag).\n2) Ekta topic dhore example bujho, pore nije 10 ta solve koro.\n3) Vul gulo khatae likho, soptahe review koro.\n4) Soptahe ekta chhoto test.\nSummary: daily chhoto practice maths shohoj kore. Kon class/topic diye shuru korba?","power_behaviour","banglish"],["code likhe daw 1 theke 10 porjonto print korar","Python code:\nfor i in range(1, 11):\n    print(i)\nExplanation: range(1,11) 1 theke 10 porjonto number dey, loop protita print kore.\nJavaScript version chai?","power_behaviour","banglish"],["What is the capital of Australia and why is it not Sydney?","Direct answer: Canberra is the capital.\nWhy: Sydney and Melbourne both wanted the honour, so a new planned city between them was chosen as compromise in 1908.\nSummary: Canberra = compromise capital. Want other surprising capitals?","power_knowledge","english"],["How many continents are there and which is largest?","Direct answer: seven continents in the common model — Asia, Africa, North America, South America, Antarctica, Europe, Oceania/Australia.\nLargest: Asia, by both area and population.\nSummary: Asia is biggest. Want largest country on each continent?","power_knowledge","english"],["What year did World War II end and how?","Direct answer: 1945 — Germany surrendered in May (Europe), Japan in September after atomic bombings and Soviet entry.\nKey dates: 8 May 1945 V-E Day; 2 September 1945 formal Japanese surrender.\nSummary: WWII ended in 1945 on two fronts months apart. Want causes of WWII in brief?","power_knowledge","english"],["Explain the difference between debit and credit cards","Direct answer: debit spends your own bank money; credit borrows the bank's money to repay later.\nDebit pros: no debt. Cons: limited to balance.\nCredit pros: builds credit history, rewards, fraud protection. Cons: interest if unpaid.\nSummary: own money vs borrowed money. Want tips to use credit safely?","power_knowledge","english"],["What should I eat for a balanced diet?","Direct answer: half plate vegetables/fruit, quarter protein, quarter whole grains, plus healthy fats and water.\nExample day: eggs + fruit breakfast; rice, dal, vegetables, fish lunch; yogurt snack; light dinner.\nNote: general guidance, not personal medical advice.\nSummary: variety + portions matter most. Want a budget meal plan?","power_knowledge","english"],["How does Wi-Fi work?","Direct answer: Wi-Fi sends data as radio waves between your device and a router.\nSteps: 1) Router converts internet data to radio signals. 2) Device antenna receives and decodes. 3) Walls and distance weaken the signal.\nSummary: invisible radio link to the router. Want tips to improve weak Wi-Fi?","power_knowledge","english"],["What is the speed of light?","Direct answer: about 299,792 kilometres per second in vacuum — roughly 300,000 km/s.\nExample: sunlight takes about 8 minutes 20 seconds to reach Earth.\nSummary: nothing known travels faster. Want light-year explained?","power_knowledge","english"],["Who invented the telephone?","Direct answer: Alexander Graham Bell received the first patent in 1876; Antonio Meucci and Elisha Gray also contributed important early work.\nSummary: Bell patented it, others pioneered parts. Want the story of the first phone call?","power_knowledge","english"],["What is an earthquake and how is it measured?","Direct answer: sudden shaking from rock movement along faults underground.\nMeasurement: magnitude scales (Richter/moment magnitude) — each whole number is about 32 times more energy.\nExample: magnitude 7 releases roughly 32x the energy of magnitude 6.\nSummary: fault slip + logarithmic scale. Want earthquake safety steps?","power_knowledge","english"],["Explain evaporation, condensation and precipitation","Direct answer: three stages of the water cycle.\nEvaporation: liquid water becomes vapour (heat).\nCondensation: vapour cools into droplets (clouds).\nPrecipitation: water falls as rain, snow or hail.\nSummary: up as vapour, gather as cloud, fall as rain. Want transpiration added?","power_knowledge","english"],["What are the main parts of a computer?","Direct answer: CPU (brain), RAM (short-term memory), storage SSD/HDD (long-term), motherboard (connector), power supply, display and input devices.\nExample: opening an app loads it from storage into RAM for the CPU to run.\nSummary: brain, memory, storage, connections. Want laptop buying guidance?","power_knowledge","english"],["How do I write a good CV?","Direct answer: one page, clear sections, results with numbers.\nStructure: name/contact, summary (2 lines), experience with achievements, skills, education.\nExample: 'Increased sales 20% in 6 months' beats 'responsible for sales'.\nSummary: show results, keep it scannable. Want me to draft yours from your details?","power_knowledge","english"],["What is the difference between a river and a canal?","Direct answer: a river is natural flowing water; a canal is a human-made waterway.\nExample: the Padma is a river; the Suez is a canal connecting seas.\nSummary: nature-made vs human-made. Want famous canals of the world?","power_knowledge","english"],["Why do onions make you cry?","Direct answer: cutting onions releases a gas that reacts with eye moisture forming a mild acid, triggering tears to wash it away.\nTip: chill the onion or cut near running water to reduce gas.\nSummary: chemical defence, tear response. Want other kitchen science?","power_knowledge","english"],["What is gravity on the Moon compared to Earth?","Direct answer: Moon gravity is about one-sixth of Earth's.\nExample: a 60 kg person weighs like 10 kg there, though mass stays 60 kg.\nSummary: same mass, one-sixth weight. Want Mars gravity too?","power_knowledge","english"],["How many bones does a baby have?","Direct answer: babies are born with about 300 bones; many fuse during growth to 206 in adults.\nExample: skull bones fuse, protecting the brain while allowing birth.\nSummary: 300 at birth, 206 as adult. Want smallest bone facts?","power_knowledge","english"],["What language has the most native speakers?","Direct answer: Mandarin Chinese has the most native speakers (over 900 million); English has the most total speakers including second-language users.\nSummary: Mandarin native-first, English total-first. Want top 5 languages list?","power_knowledge","english"],["Explain what a budget is and how to make one","Direct answer: a budget is a plan assigning income to spending, saving and goals before the month begins.\nSteps: 1) List income. 2) List fixed costs. 3) Set saving first (10-20%). 4) Divide the rest. 5) Review weekly.\nExample: 50/30/20 rule — needs/wants/savings.\nSummary: tell money where to go. Want a sample budget with your income?","power_knowledge","english"],["Which mountain is tallest above sea level, in detail?","Direct answer: Mount Everest, about 8,849 metres above sea level, on the Nepal-China border.\nNote: Mauna Kea in Hawaii is taller from base to peak including underwater part.\nSummary: Everest highest above sea. Want the seven summits list?","power_knowledge","english"],["How do plants make oxygen?","Direct answer: during photosynthesis plants split water molecules and release oxygen as a by-product while making glucose.\nSteps: light energy -> water split -> oxygen released, sugar built with CO2.\nSummary: oxygen is photosynthesis exhaust. Want ocean oxygen sources too?","power_knowledge","english"],["power test: compare, decide, calculate in one answer","Power test — three parts:\n1) Compare: online learning is flexible and cheap; classroom learning gives discipline and live feedback.\n2) Decide: choose online if you are self-disciplined, classroom if you need structure.\n3) Calculate: 15% of 2,000 = 300.\nSummary: compare, decide, calculate — done in one structured answer. Want a harder power test?","power_behaviour","english"]];
var PACK132_INDEX = {};
(function(){
  for (var i = 0; i < PACK132_QA.length; i++){
    var q = pack5859Norm(PACK132_QA[i][0]);
    if (PACK132_INDEX[q] === undefined) PACK132_INDEX[q] = PACK132_QA[i];
  }
})();
function pack132Result(text, intent, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 97, layer: "reason", tool: true, __up: 1,
    steps: [["Input bujhlam", "\"" + String(raw).trim().slice(0, 200) + "\" — language: " + (LANG_NAMES[lang] || lang)],
            ["Pack 132 · Power Round", detail],
            ["Uttor banano holo", "Training pack theke exact uttor, user-er vashay deoa holo."]] };
}
function powerResult(text, intent, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 95, layer: "reason", tool: true, __up: 1,
    steps: [["Input bujhlam", "\"" + String(raw).trim().slice(0, 200) + "\" — language: " + (LANG_NAMES[lang] || lang)],
            ["Pack 132 · Power Behaviour", detail],
            ["Uttor banano holo", "In-page power logic diye uttor sajano holo, user-er vashay."]] };
}

/* ---------- power helpers ---------- */
var PW_LAST = null; /* {raw, text} of the last substantive topic this session */
function pwSentences(text){
  var t = String(text || "").replace(/\s+/g, " ").trim();
  if (!t) return [];
  var parts = t.match(/[^.!?।]+[.!?।]+["')\]]*|[^.!?।]+$/g) || [t];
  return parts.map(function(s){ return s.trim(); }).filter(Boolean);
}
function pwShorten(text){
  var lines = String(text || "").split("\n").map(function(s){ return s.trim(); }).filter(Boolean);
  var first = lines.length ? lines[0] : "";
  /* a full direct-answer first line is already the short version */
  if (first.length >= 40 && first.length <= 300 && /[.!?।]$/.test(first) &&
      pwSentences(first).length <= 2) return first;
  var s = pwSentences(text);
  if (!s.length) return String(text || "").trim();
  var out = s[0];
  if (out.length < 90 && s[1] && !/^\d+[).]/.test(s[1])) out += " " + s[1];
  if (out.length > 300) out = out.slice(0, 297).replace(/\s+\S*$/, "") + "…";
  return out;
}
function pwStructure(text, lang){
  var t = String(text || "").trim();
  if (!t) return t;
  if (/\n/.test(t) && /(summary|step|example|direct answer|সারাংশ|উদাহরণ)/i.test(t)) return t;
  var s = pwSentences(t);
  if (s.length < 3) return t;
  var head = pick(lang, "Direct answer: ", "Direct answer: ", "সরাসরি উত্তর: ");
  var det = pick(lang, "Details:", "Details:", "বিস্তারিত:");
  var sum = pick(lang, "Summary: ", "Summary: ", "সারাংশ: ");
  var mid = s.slice(1, s.length - 1).slice(0, 5);
  var out = [head + s[0].replace(/^(direct answer|সরাসরি উত্তর)\s*:\s*/i, "")];
  if (mid.length){
    out.push(det);
    mid.forEach(function(x, i){ out.push((i + 1) + ") " + x); });
  }
  out.push(sum + s[s.length - 1]);
  return out.join("\n");
}
function pwStripDepth(raw){
  /* returns {mode:'short'|'detail'|null, inner:String} */
  var t = String(raw || "").trim();
  var detailPre = /^(details e bolo|details bolo|bistarito bolo|bistarito vabe bolo|in detail|explain in detail|details e|বিস্তারিতভাবে বলো|বিস্তারিত বলো|বিস্তারিতভাবে|বিস্তারিত|विस्तार से बताओ|تفصیل سے بتاؤ|اشرح بالتفصيل|spiega in dettaglio)\s*[:,\-]?\s*/i;
  var shortPre = /^(short e bolo|short kore bolo|briefly|in short|short e|সংক্ষেপে বলো|সংক্ষেপে|संक्षेप में|باختصار|in breve)\s*[:,\-]?\s*/i;
  var detailSuf = /\s*[,:\-]?\s*(details e bolo|details bolo|in detail|bistarito bolo|বিস্তারিতভাবে|বিস্তারিত|in dettaglio)\s*\??$/i;
  var shortSuf = /\s*[,:\-]?\s*(short e bolo|short kore bolo|briefly|in short|সংক্ষেপে|in breve)\s*\??$/i;
  var m = t.match(detailPre);
  if (m && t.length > m[0].length) return { mode: "detail", inner: t.slice(m[0].length).trim() };
  m = t.match(shortPre);
  if (m && t.length > m[0].length) return { mode: "short", inner: t.slice(m[0].length).trim() };
  if (detailSuf.test(t)){
    var innerD = t.replace(detailSuf, "").trim();
    if (innerD && innerD.length < t.length) return { mode: "detail", inner: innerD };
  }
  if (shortSuf.test(t)){
    var innerS = t.replace(shortSuf, "").trim();
    if (innerS && innerS.length < t.length) return { mode: "short", inner: innerS };
  }
  return { mode: null, inner: t };
}
function pwLang(raw, n){
  if (/[\u0980-\u09FF]/.test(raw)) return "bn";
  if (/\b(keno|emon|ager|bolo|daw|dao|koro|konta|valo|tumi|ami|hobe|ache)\b/.test(n || "")) return "bl";
  return upLang(raw);
}
function pwDigits(s){
  return (String(s).match(/\d+/g) || []).sort().join(",");
}

runEngine = (function(prevRunEngine){
  function exact133132(n, raw){
    var pair133 = (typeof PACK133_INDEX !== "undefined") ? PACK133_INDEX[n] : null;
    if (pair133 && typeof pack133Result === "function"){
      if (!state.textLangLocked) state.textLang = detectLang(raw);
      var r133 = pack133Result(pair133[1], pair133[2],
        "Pack 133 exact match: \"" + pair133[0] + "\".", raw);
      if (typeof p72Remember === "function"){ try { p72Remember(raw, r133, pair133[2]); } catch (e) {} }
      return r133;
    }
    var pair132 = PACK132_INDEX[n];
    if (pair132){
      if (!state.textLangLocked) state.textLang = detectLang(raw);
      var r132 = pack132Result(pair132[1], pair132[2],
        "Pack 132 exact match: \"" + pair132[0] + "\".", raw);
      if (typeof p72Remember === "function"){ try { p72Remember(raw, r132, pair132[2]); } catch (e) {} }
      return r132;
    }
    return null;
  }
  /* very strong near-miss of a Pack 133/132 pair (typo / dropped words)
     wins over generic handlers, same thresholds as the Pack 129 rescue */
  function strongFuzzy133132(raw, n){
    if (n.split(" ").filter(Boolean).length < 3 || typeof p72Fuzzy !== "function") return null;
    var hit = null;
    try { hit = p72Fuzzy(raw); } catch (e) { hit = null; }
    if (!hit || hit.score < 0.78 || hit.qCov < 0.8 || hit.matched < 3) return null;
    if (/(greeting|help|identity|version|safety|conversation|fun|story|quiz|joke|riddle|entertainment)/i.test(hit.entry.cat || ""))
      return null;
    /* never fuzzy-answer a numbered question with different numbers */
    if (/\d/.test(raw) && pwDigits(raw) !== pwDigits(hit.entry.q)) return null;
    var qn = hit.entry.qn || pack5859Norm(hit.entry.q);
    var in133 = (typeof PACK133_INDEX !== "undefined") && PACK133_INDEX[qn];
    var in132 = PACK132_INDEX[qn];
    if (!in133 && !in132) return null;
    if (!state.textLangLocked) state.textLang = detectLang(raw);
    var builder = in133 ? pack133Result : pack132Result;
    var r = builder(hit.entry.a, hit.entry.cat || "fuzzy_match",
      "Near-miss question matched to training pair \"" + hit.entry.q +
      "\" (match score " + Math.round(hit.score * 100) + "%).", raw);
    r.conf = Math.max(70, Math.round(hit.score * 100));
    if (typeof p72Remember === "function"){ try { p72Remember(raw, r, hit.entry.cat); } catch (e) {} }
    return r;
  }
  function followUp(raw, n, depth){
    var kind = null;
    if (/^(aro details bolo|aro bistarito bolo|details e bolo|more details|explain more|aro bujhiye bolo|aro details|বিস্তারিত বলো|আরো বিস্তারিত বলো)$/.test(n)) kind = "detail";
    else if (/^(short kore bolo ager ta|short e bolo ager ta|ager ta short koro|ager ta short e bolo|make it short|shorten it|short kore bolo|সংক্ষেপে বলো আগেরটা)$/.test(n)) kind = "short";
    else if (/^(ekta example daw|ekta example dao|example daw|example dao|give an example|give me an example|একটা উদাহরণ দাও|উদাহরণ দাও)$/.test(n)) kind = "example";
    else if (/^(keno emon hoy|keno emon hoy bujhiye bolo|keno emon holo|why does this happen|why is that|why|কেন এমন হয়|কেন এমন হয় বুঝিয়ে বলো)$/.test(n)) kind = "why";
    if (!kind || !PW_LAST) return null; /* no topic yet: exact Pack 132 pair answers */
    var lang = pwLang(raw, n);
    var topic = pwStripDepth(PW_LAST.raw).inner;
    var res = null;
    if (kind === "short"){
      res = powerResult(pick(lang,
          "Short version of the previous answer: ", "Ager answer er short version: ",
          "আগের উত্তরের সংক্ষিপ্ত রূপ: ") + pwShorten(PW_LAST.text),
        "power-followup", "Follow-up: previous topic shortened to the main point.", raw);
    } else if (kind === "detail"){
      var deeper = exact133132(pack5859Norm("details e bolo " + topic), "details e bolo " + topic);
      var body = (deeper && deeper.text && deeper.text !== PW_LAST.text &&
                  !/^(unknown|fallback)/i.test(deeper.intent || ""))
        ? deeper.text : pwStructure(PW_LAST.text, lang);
      res = powerResult(pick(lang,
          "More detail on the previous topic (\"" + topic + "\"):\n",
          "Ager topic (\"" + topic + "\") niye aro details:\n",
          "আগের বিষয় (\"" + topic + "\") নিয়ে আরো বিস্তারিত:\n") + body,
        "power-followup", "Follow-up: previous topic expanded with structure.", raw);
    } else if (kind === "example"){
      var ex = exact133132(pack5859Norm(topic + " example diye bujhiye bolo"), topic + " example diye bujhiye bolo");
      if (ex && ex.text && ex.text !== PW_LAST.text && !/^(unknown|fallback)/i.test(ex.intent || "")){
        res = powerResult(ex.text, "power-followup",
          "Follow-up: example for the previous topic.", raw);
      } else {
        var s = pwSentences(PW_LAST.text);
        res = powerResult(pick(lang,
            "Example from the previous topic (\"" + topic + "\"): the main point was — " +
              pwShorten(PW_LAST.text) + "\nStep by step: " +
              s.slice(0, 3).map(function(x, i){ return (i + 1) + ") " + x; }).join(" ") +
              "\nWant an example from daily life next?",
            "Ager topic (\"" + topic + "\") theke example: main point chilo — " +
              pwShorten(PW_LAST.text) + "\nStep by step: " +
              s.slice(0, 3).map(function(x, i){ return (i + 1) + ") " + x; }).join(" ") +
              "\nDaily life er example dibo?",
            "আগের বিষয় (\"" + topic + "\") থেকে উদাহরণ: মূল কথা ছিল — " +
              pwShorten(PW_LAST.text) + "\nধাপে ধাপে: " +
              s.slice(0, 3).map(function(x, i){ return (i + 1) + ") " + x; }).join(" ") +
              "\nদৈনন্দিন জীবনের উদাহরণ দেব?"),
          "power-followup", "Follow-up: previous topic walked through as an example.", raw);
      }
    } else { /* why */
      var sents = pwSentences(PW_LAST.text);
      var cause = sents.filter(function(x){
        return /(because|karone|karon|since|due to|jonno|কারণ|জন্য)/i.test(x);
      });
      var whyBody = cause.length ? cause.join(" ") : pwShorten(PW_LAST.text);
      res = powerResult(pick(lang,
          "Why it happens (previous topic: \"" + topic + "\"): " + whyBody +
            "\nIn short: cause first, effect after — that chain is the reason. Want the step-by-step chain next?",
          "Keno emon hoy (ager topic: \"" + topic + "\"): " + whyBody +
            "\nShort e: age karon, pore fol — ei chain tai asol karon. Step by step chain ta bolbo?",
          "কেন এমন হয় (আগের বিষয়: \"" + topic + "\"): " + whyBody +
            "\nসংক্ষেপে: আগে কারণ, পরে ফল — এই ধারাটাই আসল কারণ। ধাপে ধাপে বলব?"),
        "power-followup", "Follow-up: cause explained for the previous topic.", raw);
    }
    res.__pwFollowUp = 1;
    return res;
  }
  function depthAnswer(raw, depth){
    var d = pwStripDepth(raw);
    if (!d.mode || !d.inner) return null;
    var innerNorm = pack5859Norm(d.inner);
    if (innerNorm.split(" ").filter(Boolean).length < 2) return null;
    var lang = upLang(raw);
    var inner = exact133132(innerNorm, d.inner);
    if (!inner){
      try { inner = answer(d.inner, depth + 1); } catch (e) { inner = null; }
    }
    if (!inner || !inner.text) return null;
    if (/^(unknown|fallback)/i.test(inner.intent || "")) return null;
    var body = d.mode === "short" ? pwShorten(inner.text) : pwStructure(inner.text, lang);
    return powerResult(body, "power-depth",
      d.mode === "short"
        ? "Depth control: short answer (1-3 lines) for \"" + d.inner + "\"."
        : "Depth control: detailed structured answer for \"" + d.inner + "\".", raw);
  }
  function compareAnswer(raw, n){
    if (!/(compare|tulona|pros and cons|subidha osubidha|subidha ar osubidha|কোনটা ভালো|তুলনা|موازنہ|مقارنة|confronta|तुलना)/.test(n)) return null;
    var lang = upLang(raw);
    var cleaned = String(raw)
      .replace(/(compare koro|compare|tulona koro|tulona|pros and cons of|pros and cons|er moddhe konta valo|konta valo|কোনটা ভালো|তুলনা করো|তুলনা)/gi, " ")
      .replace(/\s+/g, " ").trim().replace(/\?+$/, "");
    var sides = cleaned.split(/\s+(?:ar|and|vs\.?|versus|ও|और|و|e)\s+/i)
      .map(function(x){ return x.trim(); }).filter(function(x){ return x.length > 1; });
    var a = sides[0] || pick(lang, "the first option", "prothom option", "প্রথম অপশন");
    var b = sides[1] || pick(lang, "the second option", "ditiyo option", "দ্বিতীয় অপশন");
    return powerResult(pick(lang,
      "Direct answer: neither wins everywhere — the better choice depends on your use case.\n" +
      "Compare " + a + " vs " + b + " on these points:\n" +
      "1) Cost: total price plus running cost, not just the first price.\n" +
      "2) Ease: how simple it is to start, learn and maintain.\n" +
      "3) Result: quality and speed for your actual goal.\n" +
      "4) Risk: what can go wrong, and how costly that is.\n" +
      "Recommendation: choose " + a + " if cost and simplicity matter most; choose " + b +
      " if result and long-term value matter most.\n" +
      "Summary: score both on the four points and the winner becomes clear. Tell me your budget and goal, and I will score them for you.",
      "Direct answer: duitar ektao sob jaygay sera na — konta valo seta tomar use case er upor nirvor kore.\n" +
      a + " vs " + b + " ei point gulote tulona koro:\n" +
      "1) Cost: shudhu prothom dam na, chalano khoroch shoho mot khoroch.\n" +
      "2) Shohoj: shuru, shikha ar maintain kora koto shohoj.\n" +
      "3) Result: tomar asol goal er jonno quality ar speed.\n" +
      "4) Risk: ki vul hote pare, ar hole khoti koto.\n" +
      "Recommendation: cost ar shohoj beshi important hole " + a + " nao; result ar long-term value important hole " + b + " nao.\n" +
      "Summary: 4 point e score dilei winner clear hobe. Budget ar goal bolo, ami score kore dibo.",
      "সরাসরি উত্তর: দুটির একটিও সব জায়গায় সেরা নয় — কোনটা ভালো তা তোমার ব্যবহারের উপর নির্ভর করে।\n" +
      a + " বনাম " + b + " এই পয়েন্টগুলোতে তুলনা করো:\n" +
      "১) খরচ: শুধু প্রথম দাম নয়, চালানোর খরচসহ মোট খরচ।\n" +
      "২) সহজ: শুরু, শেখা ও রক্ষণাবেক্ষণ কতটা সহজ।\n" +
      "৩) ফলাফল: তোমার আসল লক্ষ্যের জন্য মান ও গতি।\n" +
      "৪) ঝুঁকি: কী ভুল হতে পারে, হলে ক্ষতি কত।\n" +
      "পরামর্শ: খরচ ও সহজ বেশি গুরুত্বপূর্ণ হলে " + a + " নাও; ফলাফল ও দীর্ঘমেয়াদি মূল্য গুরুত্বপূর্ণ হলে " + b + " নাও।\n" +
      "সারাংশ: ৪ পয়েন্টে স্কোর দিলেই বিজয়ী পরিষ্কার হবে। বাজেট ও লক্ষ্য বলো, আমি স্কোর করে দেব।"),
      "power-compare", "Comparison: pros/cons criteria + recommendation by use case.", raw);
  }
  function decisionAnswer(raw, n){
    var isDecision = /(decision|siddhanto|সিদ্ধান্ত|should i|help me decide|decide korte|konta (nibo|korbo|shikhbo|kinbo|bachbo))/.test(n) ||
      (/\bnaki\b/.test(n) && /\b(korbo|shikhbo|nibo|kinbo|jabo|porbo|khelbo|banabo)\b/.test(n));
    if (!isDecision) return null;
    var lang = upLang(raw);
    var cleaned = String(raw)
      .replace(/(decision nite help koro|decision|help me decide|should i|siddhanto|সিদ্ধান্ত নিতে সাহায্য করো|সিদ্ধান্ত)/gi, " ")
      .replace(/\s+/g, " ").trim().replace(/\?+$/, "");
    var sides = cleaned.split(/\s+(?:naki|or|নাকি|या|أو|o)\s+/i)
      .map(function(x){ return x.trim(); }).filter(function(x){ return x.length > 1; });
    var a = sides[0] || pick(lang, "the first option", "prothom option", "প্রথম অপশন");
    var b = sides[1] || pick(lang, "the second option", "ditiyo option", "দ্বিতীয় অপশন");
    return powerResult(pick(lang,
      "Direct answer: decide by goal, not by confusion — here is the framework.\n" +
      "Decision steps for \"" + a + "\" vs \"" + b + "\":\n" +
      "1) Goal: what result do you want in 3-6 months?\n" +
      "2) Cost: time and money each option needs.\n" +
      "3) Fit: which matches your current skill, time and interest?\n" +
      "4) Risk: if it fails, how much do you lose?\n" +
      "Recommendation: pick the option that scores best on goal + fit; if still tied, start with the cheaper, faster-to-test one.\n" +
      "Summary: goal first, then cost, fit and risk. One question: what is your main goal with this?",
      "Direct answer: confusion diye na, goal diye decision nao — framework ta holo:\n" +
      "\"" + a + "\" vs \"" + b + "\" decision steps:\n" +
      "1) Goal: 3-6 mase ki result chao?\n" +
      "2) Cost: prottek option e time ar taka koto lagbe.\n" +
      "3) Fit: tomar ekhonkar skill, time ar interest er sathe konta mile?\n" +
      "4) Risk: fail hole khoti koto?\n" +
      "Recommendation: goal + fit e jeta best score kore seta nao; tie hole jeta sosta ar taratari test kora jay seta diye shuru koro.\n" +
      "Summary: age goal, tarpor cost, fit, risk. Ekta question: eta diye tomar main goal ki?",
      "সরাসরি উত্তর: বিভ্রান্তি দিয়ে নয়, লক্ষ্য দিয়ে সিদ্ধান্ত নাও — কাঠামোটা হলো:\n" +
      "\"" + a + "\" বনাম \"" + b + "\" সিদ্ধান্তের ধাপ:\n" +
      "১) লক্ষ্য: ৩-৬ মাসে কী ফলাফল চাও?\n" +
      "২) খরচ: প্রতিটি অপশনে সময় ও টাকা কত লাগবে।\n" +
      "৩) মানানসই: তোমার বর্তমান দক্ষতা, সময় ও আগ্রহের সাথে কোনটা মেলে?\n" +
      "৪) ঝুঁকি: ব্যর্থ হলে ক্ষতি কত?\n" +
      "পরামর্শ: লক্ষ্য + মানানসইয়ে যেটা সেরা স্কোর করে সেটা নাও; সমান হলে যেটা সস্তা ও দ্রুত পরীক্ষা করা যায় সেটা দিয়ে শুরু করো।\n" +
      "সারাংশ: আগে লক্ষ্য, তারপর খরচ, মানানসই, ঝুঁকি। একটা প্রশ্ন: এটা দিয়ে তোমার মূল লক্ষ্য কী?"),
      "power-decision", "Decision help: criteria steps + recommendation + one clarifying question.", raw);
  }
  function answer(raw, depth){
    var n = pack5859Norm(raw);
    /* secrets first: existing guard answers, masked, never repeated */
    if (typeof hasSecret === "function"){
      try { if (hasSecret(raw)) return prevRunEngine(raw); } catch (e) {}
    }
    /* quiz answer check stays with the existing engine */
    if (typeof UP_QUIZ !== "undefined" && UP_QUIZ) return prevRunEngine(raw);
    if (typeof SPEAK_QUIZ !== "undefined" && SPEAK_QUIZ) return prevRunEngine(raw);
    /* follow-ups act on the previous topic when there is one */
    if (depth === 0){
      var fu = followUp(raw, n, depth);
      if (fu) return fu;
    }
    /* exact Pack 133 first, then Pack 132, before Pack 131 */
    var exact = exact133132(n, raw);
    if (exact) return exact;
    /* teaching stays with the existing engine */
    if (/^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n) && String(raw).indexOf("=") > -1)
      return prevRunEngine(raw);
    /* honest identity: never claim to be a large cloud model */
    if (/(tumi ki|are you|ki tumi)/.test(n) &&
        /(chatgpt|gemini|boro ai|large (ai )?model|powerful|cloud model|boro model)/.test(n)){
      var langI = upLang(raw);
      return powerResult(pick(langI,
        "Honest answer: I am Nova Engine — a rule-based assistant running inside this page, not a large cloud model like ChatGPT or Gemini, and I have no live internet. What I can do: structured direct-first answers, step-by-step reasoning, comparison, decision help, plans, multi-part answers, maths with working, and typo/Banglish understanding in many languages. Test me with a hard question?",
        "Sotti answer: ami Nova Engine — page er vitore chola rule-based assistant, ChatGPT ba Gemini er moto boro cloud model na, live internet-o nai. Ja pari: structured direct-first answer, step-by-step reasoning, comparison, decision help, plan, multi-part answer, working shoho maths, ar typo/Banglish bujhe onek language e reply. Ekta kothin question diye test korba?",
        "সত্যি উত্তর: আমি Nova Engine — পেজের ভিতরে চলা নিয়মভিত্তিক সহকারী, ChatGPT বা Gemini-এর মতো বড় ক্লাউড মডেল নই, লাইভ ইন্টারনেটও নেই। যা পারি: সাজানো সরাসরি উত্তর, ধাপে ধাপে যুক্তি, তুলনা, সিদ্ধান্তে সাহায্য, পরিকল্পনা, বহু-অংশের উত্তর, ধাপসহ গণিত, আর ভুল বানান/বাংলিশ বুঝে অনেক ভাষায় জবাব। একটা কঠিন প্রশ্ন দিয়ে পরীক্ষা করবে?"),
        "power-identity", "Honest identity: in-page rule engine, not a large cloud model.", raw);
    }
    /* honest unknown: exact future prices/results cannot be known */
    if (/(agami bochor|next year|agami kal|tomorrow|future|ভবিষ্যৎ|আগামী বছর|আগামীকাল)/.test(n) &&
        /(dam|price|koto hobe|exact|result|lottery|score|দাম|কত হবে)/.test(n) ||
        /lottery (number|jitbo|win)/.test(n)){
      var langU = upLang(raw);
      return powerResult(pick(langU,
        "Honest answer: nobody can know an exact future price or result — anyone who claims to is guessing.\nWhat I can do instead:\n1) Explain what makes it rise and fall.\n2) Tell you where to check today's live value.\n3) Help you plan savings or decisions around the uncertainty.\nWhich one shall we start with?",
        "Sotti kotha: keu exact future dam ba result jante pare na — bolle seta guess.\nAmi ja korte pari:\n1) Dam ki ki karone othe-name bujhiye dibo.\n2) Ajker live dam kothay check korba bolbo.\n3) Uncertainty dhore savings ba decision plan e help korbo.\nKontaa age chai?",
        "সত্যি কথা: কেউ ভবিষ্যতের সঠিক দাম বা ফলাফল জানতে পারে না — বললে সেটা অনুমান।\nআমি যা করতে পারি:\n১) দাম কী কী কারণে ওঠে-নামে বুঝিয়ে দেব।\n২) আজকের লাইভ দাম কোথায় দেখবে বলব।\n৩) অনিশ্চয়তা ধরে সঞ্চয় বা সিদ্ধান্তের পরিকল্পনায় সাহায্য করব।\nকোনটা আগে চাও?"),
        "power-unknown", "Honest unknown: exact future value cannot be known; next steps offered.", raw);
    }
    /* vague request: clarify with 2-3 short questions, do not guess */
    if (/^(eta|eita|this|it) (koro|thik koro|boro koro|make|fix|do)( koro)?$/.test(n) ||
        /^(kisu|kichu) koro$/.test(n) || /^do something$/.test(n) ||
        /^make it (bigger|better|nice)$/.test(n)){
      var langV = upLang(raw);
      return powerResult(pick(langV,
        "I want to do the right thing, so three quick questions:\n1) What exactly should I change — text, plan, code, or something else?\n2) What result do you want?\n3) Any size, time or budget limit?\nAnswer in one line and I will start at once.",
        "Thik kajtai korte chai, tai 3 ta choto question:\n1) Thik ki change korbo — lekha, plan, code, naki onno kichu?\n2) Ki result chao?\n3) Size, time ba budget er limit ache?\nEk line e bolo, ami ekhoni shuru korbo.",
        "ঠিক কাজটাই করতে চাই, তাই ৩টা ছোট প্রশ্ন:\n১) ঠিক কী বদলাব — লেখা, পরিকল্পনা, কোড, নাকি অন্য কিছু?\n২) কী ফলাফল চাও?\n৩) আকার, সময় বা বাজেটের সীমা আছে?\nএক লাইনে বলো, আমি এখনই শুরু করব।"),
        "power-clarify", "Clarification: vague request, asking before guessing.", raw);
    }
    /* depth control: short = 1-3 lines, details = full structured */
    if (depth < 2){
      var dep = depthAnswer(raw, depth);
      if (dep) return dep;
    }
    /* comparison and decision frameworks (before fuzzy, so a generic
       compare/decision request is never answered with a wrong-topic
       near-miss pair) */
    var cmp = compareAnswer(raw, n);
    if (cmp) return cmp;
    var dec = decisionAnswer(raw, n);
    if (dec) return dec;
    /* typo/Banglish rescue reaches the newest packs */
    var fuzzy = strongFuzzy133132(raw, n);
    if (fuzzy) return fuzzy;
    /* everything else: existing engine (Pack 131 down, tools, quiz,
       multi-part splitter, vocab, translator, honest unknown) */
    return prevRunEngine(raw);
  }
  return function(raw){
    var res = answer(raw, 0);
    try {
      if (res && res.__up &&
          typeof window !== "undefined" && typeof window.__novaAdoptEarlyTurn === "function")
        window.__novaAdoptEarlyTurn(raw, res);
    } catch (e) {}
    /* keep the last substantive topic for follow-ups; greetings, help,
       secrets and unknowns never overwrite it */
    try {
      if (res && res.text && !res.__pwFollowUp &&
          !/^(greeting|help|safety|secret|unknown|fallback)/i.test(res.intent || "") &&
          pack5859Norm(raw).split(" ").filter(Boolean).length >= 2)
        PW_LAST = { raw: String(raw), text: String(res.text) };
    } catch (e) {}
    return res;
  };
})(runEngine);
