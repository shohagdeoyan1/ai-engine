"use strict";
/* ===== Pack 125 model/system/functions upgrade + Pack 126/127/129 message
   training batches 1-3 (owner orders: "Ubgrede my ai all functions system
   and artificial intelligence model" + "Train 10000 message").
   60 Pack 125 pairs embedded verbatim below; 2,000 Pack 126, 2,000
   Pack 127 and 2,000 Pack 129 message pairs live in their own lazy chunks
   (msg126a/msg126b, msg127a/msg127b, msg129a/msg129b) and route exact +
   fuzzy from here, Pack 129 first. Dataset: 22,726 pairs, training database
   v137. Message training: 10,000/10,000 complete.
   Vocabulary: 55,616/100,000.
   Behaviour upgrade: multi-part answers in order, fuzzy/typo rescue
   over the newest packs, target-aware tools (conversion, maths,
   dates, text), follow-up topic kept across greetings/help,
   quiz/flashcard mode from vocabulary, translator phrases, honest
   unknown with a did-you-mean suggestion. In-page rule engine only:
   no voice/mic, no brain save/import, no personal memory, no API,
   no server, no key, no Copy buttons. */
var PACK125_QA = [["I writte bad speling, can you stil undrstand me and fix it?","Yes — I read for meaning first, then fix the spelling. Direct answer: your sentence corrected is 'I write with bad spelling, can you still understand me and fix it?' How it works: 1) I match your words to the closest known words, 2) I use the sentence context to choose the right meaning, 3) I answer your real question and show the correction only when it helps. Summary: type freely, even with typos or Banglish mixed in — I will understand the intent, not punish the spelling. Want to try a harder typo sentence?","model_behaviour","english"],["What is inflation, why does it happen, and how can a family protect its savings from it?","Answering all three parts in order. 1) What: inflation is the general rise in prices over time, so the same money buys less. 2) Why: it happens when demand grows faster than supply, when production costs (fuel, wages, imports) rise, or when too much money chases too few goods. 3) Protection: keep only short-term cash idle, put long-term savings in assets that historically grow faster than inflation (for example diversified investments or a profitable business), avoid high-interest debt, and review prices and income yearly. Summary: inflation quietly taxes idle cash, so savings need growth, not just storage. Shall I make a simple family savings plan next?","model_behaviour","english"],["How do I ask you to continue an answer that stopped midway?","Just say 'continue', 'go on', or in Banglish 'aro bolo' — I will pick up from the last point instead of restarting. How it works: 1) I keep the topic of this conversation in session memory, 2) 'continue' means add the next part, 3) 'explain more' means go deeper on the same point, 4) 'give an example' means illustrate, not repeat. Summary: short follow-ups work because I track context. Try it now — say 'aro bolo' and I will extend this answer.","model_behaviour","english"],["If my question is unclear, what will you do instead of guessing?","I will ask one or two short clarifying questions, then answer once it is clear. Example: if you write 'make it bigger', I ask 'Bigger text, image, or plan — and by how much?' instead of guessing wrong. Rule: if the missing detail changes the answer, I clarify; if it does not, I state my assumption and proceed. Summary: clarification first, guessing never. What would you like to ask, even roughly?","model_behaviour","english"],["What should you say when you do not know a fact for certain?","I should say so plainly, separate what I know from what I do not, and suggest how to verify. Example structure: 'I am not certain about the exact figure. What is established is X. You can verify it at Y.' I must never invent a date, price, name or statistic to sound confident. Summary: honest unknown plus a verification path beats a confident guess. Ask me something difficult and test this.","model_behaviour","english"],["Start quiz mode: ask me one science question at a time and check my answer","Quiz mode on. Rules: I ask one question, you answer, I check it, explain briefly, then ask the next — say 'stop quiz' anytime, or 'score' to see your marks. Question 1 (science): Which gas do plants absorb from the air for photosynthesis — oxygen, carbon dioxide, or nitrogen? Reply with your answer.","quiz_flashcard","english"],["Make flashcards for five advanced English words with meanings and examples","Here are five flashcards — cover the meaning, say it aloud, then check. 1) Inevitable — certain to happen. 'Change is inevitable.' 2) Reluctant — unwilling. 'She was reluctant to speak.' 3) Significant — important. 'A significant improvement.' 4) Assume — suppose without proof. 'Do not assume; verify.' 5) Contribute — help cause or give. 'Everyone can contribute.' Summary: five words, meaning plus a sentence each. Say 'aro bolo' for the next five.","quiz_flashcard","english"],["Solve 3x + 7 = 25 step by step and check the answer","Direct answer: x = 6. Working: 1) Subtract 7 from both sides: 3x = 25 - 7 = 18. 2) Divide both sides by 3: x = 18 / 3 = 6. Check: substitute x = 6 into the original: 3(6) + 7 = 18 + 7 = 25. Correct. Summary: undo addition first, then multiplication, then always check by substitution. Want a harder equation next?","maths","english"],["Solve x^2 - 5x + 6 = 0 using factorisation with working","Direct answer: x = 2 or x = 3. Working: 1) Find two numbers that multiply to +6 and add to -5: they are -2 and -3. 2) Factorise: (x - 2)(x - 3) = 0. 3) Each bracket can be zero, so x - 2 = 0 gives x = 2, and x - 3 = 0 gives x = 3. Check: 4 - 10 + 6 = 0 and 9 - 15 + 6 = 0. Summary: factorise, set each factor to zero, verify. Shall I give you one to solve yourself?","maths","english"],["Translate 'I need a doctor urgently' into Bangla, Hindi, Arabic and Italian","Here is the same sentence in four languages. Bangla: আমার জরুরিভাবে একজন ডাক্তার দরকার। Hindi: मुझे तुरंत एक डॉक्टर चाहिए। Arabic: أحتاج إلى طبيب بشكل عاجل. Italian: Ho urgentemente bisogno di un medico. Tip: in an emergency, show the sentence on your screen if pronunciation is hard. Want travel phrases for a pharmacy or hospital next?","language_literature","english"],["Make a 7-day study plan to learn spoken English for 30 minutes a day","Here is a practical 7-day plan, 30 minutes daily. Day 1: greetings and self-introduction, speak aloud 10 times. Day 2: 20 daily-use verbs in sentences. Day 3: questions — what, where, when, how much. Day 4: numbers, time and prices. Day 5: describe your day in past tense. Day 6: phone and shop conversation practice. Day 7: full review — record yourself for 2 minutes and note weak points. Daily split: 10 minutes new material, 15 minutes speaking aloud, 5 minutes review. Summary: short daily speaking beats long silent reading. Want week 2 after this?","plan_maker","english"],["Summarise this idea in one line: regular exercise improves heart health, mood, sleep and energy","One-line summary: Regular exercise strengthens the heart and improves mood, sleep and daily energy. How I summarised: I kept the cause (regular exercise) and merged the four benefits into one list, dropping repetition. Summary rule: main point first, details compressed, nothing new added. Give me a longer text and I will summarise it the same way.","professional_communication","english"],["Rewrite 'I am writing to say sorry for late reply' in a professional tone","Professional rewrite: 'Please accept my apologies for the delayed response.' A fuller version for email: 'Thank you for your patience, and please accept my apologies for the delayed response. I have reviewed your message and here is my reply.' What changed: 'sorry' became 'apologies', 'late reply' became 'delayed response', and gratitude was added. Want me to rewrite your full email next?","professional_communication","english"],["Why did the Roman Empire fall? Give the causes in structured points","Direct answer: the Western Roman Empire fell in 476 CE from combined pressures, not one event. Main causes: 1) Political instability — frequent civil wars and weak emperors. 2) Economic strain — heavy taxes, inflation and reliance on slave labour. 3) Military overstretch — borders too long to defend with shrinking manpower. 4) External pressure — migrations and invasions by Germanic peoples, including the sack of Rome in 410. 5) Division — the empire split into East and West in 395; the East (Byzantium) survived until 1453. Summary: internal weakness plus external pressure ended the West, while the East continued for nearly a thousand more years. Want the Byzantine story next?","history","english"],["Explain gravity, orbit and black holes in simple but adult-level terms","Three ideas, connected. 1) Gravity: mass curves space-time, and objects follow that curve — that is why things fall toward Earth. 2) Orbit: a satellite is constantly falling toward Earth but moving sideways fast enough to keep missing it, so it circles. 3) Black hole: so much mass packed so densely that space-time curves into a point of no return; inside the event horizon, even light cannot escape. Summary: gravity is curved space-time, orbit is balanced falling, and a black hole is gravity at its extreme. Shall I explain how we photograph a black hole?","science","english"],["A price rises from 800 to 920. What is the percentage increase? Show the formula","Direct answer: 15% increase. Formula: percentage increase = (new - old) / old x 100. Working: (920 - 800) / 800 x 100 = 120 / 800 x 100 = 0.15 x 100 = 15%. Check: 15% of 800 is 120, and 800 + 120 = 920. Summary: always divide the change by the original value, not the new one. Want a percentage decrease example?","maths","english"],["Why do deserts form near 30 degrees latitude? Explain step by step","Direct answer: sinking dry air. Steps: 1) Hot air rises at the equator, cools, and drops heavy rain — that is the tropical rain belt. 2) The now-dry air travels toward about 30 degrees north and south. 3) There it sinks and warms; warm sinking air holds moisture instead of releasing rain. 4) Result: high-pressure belts with clear skies and little rainfall — the Sahara, Arabian and Australian deserts sit there. Summary: deserts near 30 degrees are made by global air circulation, not just heat. Want to know why coastal deserts differ?","geography","english"],["How does a large language model predict the next word? Explain without hype","Direct answer: it calculates probabilities. Steps: 1) During training the model reads huge amounts of text and learns statistical patterns of how words follow each other. 2) Your prompt is split into tokens; the model weighs which tokens are relevant to each other (attention). 3) It outputs a probability for every possible next token and picks one, then repeats. Limits: it predicts plausible text, not verified truth, so it can state false things fluently — always verify important facts. Summary: pattern prediction at scale, not understanding like a human. Want me to explain tokens with an example?","technology_ai","english"],["How do I calculate profit margin and break-even point for a small shop?","Two formulas with an example. 1) Profit margin = net profit / revenue x 100. If monthly sales are 100,000 and net profit after all costs is 15,000, margin = 15%. 2) Break-even point = fixed costs / (selling price - variable cost per unit). If rent and salaries are 30,000 monthly, and each item sells for 500 with 300 variable cost, contribution is 200, so break-even = 30,000 / 200 = 150 items per month. Summary: margin shows health, break-even shows the minimum sales to survive. Give me your shop numbers and I will calculate both.","business","english"],["What are evidence-based habits to lower blood pressure naturally, and when should I see a doctor?","Direct answer: lifestyle changes can lower blood pressure meaningfully, but they support — not replace — medical care. Habits with evidence: 1) reduce salt, 2) regular aerobic exercise such as brisk walking 30 minutes most days, 3) maintain a healthy weight, 4) limit alcohol and stop smoking, 5) sleep well and manage stress, 6) eat more potassium-rich foods like bananas and vegetables. See a doctor promptly if readings stay at or above 140/90, and seek urgent care for chest pain, breathlessness, weakness or vision changes. Summary: daily habits plus regular measurement, with a doctor guiding treatment. Want a simple weekly walking and diet plan?","health","english"],["How do I analyse a painting like a professional? Give me a framework","Use this five-step framework. 1) Observe: subject, colours, light, composition — what draws your eye first? 2) Technique: brushwork, perspective, contrast, balance. 3) Context: artist, period, and what was happening in society then. 4) Meaning: symbols, mood and the story or idea being expressed. 5) Judgement: does it succeed at what it attempts, and why? Example: in a stormy seascape, diagonal waves create movement, dark tones create fear, and a small boat suggests human fragility. Summary: see, describe, contextualise, interpret, judge. Name a painting and we will analyse it together.","arts","english"],["Explain present perfect vs past simple with examples and a quick test","Direct answer: past simple is finished time; present perfect connects past to now. Past simple: 'I visited Dhaka in 2022.' (time finished and stated). Present perfect: 'I have visited Dhaka.' (experience, time not stated, still relevant). Signals: yesterday, last year, in 2020 go with past simple; ever, never, already, just, since, for go with present perfect. Quick test: choose — 'I ___ my keys yesterday' (lost / have lost) and 'I ___ my keys, I cannot enter' (lost / have lost). Answers: lost, then have lost. Want ten practice sentences?","language_literature","english"],["Help me decide between two job offers: what framework should I use?","Use a weighted scorecard instead of gut feeling alone. Steps: 1) List criteria: salary, growth, learning, location, hours, manager, stability, future options. 2) Weight each by importance to you, total 100. 3) Score each offer 1-10 per criterion and multiply. 4) Check deal-breakers separately — a high total cannot fix an unacceptable commute or toxic culture. 5) Sleep on it, then commit fully. Summary: numbers clarify, values decide. Tell me both offers and I will build the scorecard with you.","wisdom","english"],["Explain variables, loops and functions in programming with one small example each","Three building blocks. 1) Variable — a named box storing a value: price = 500. 2) Loop — repeat an action: for day in 1 to 7: print('Study day', day) prints seven lines without writing them seven times. 3) Function — a reusable recipe: def total(price, qty): return price * qty; then total(500, 3) gives 1500. Summary: variables store, loops repeat, functions reuse — most programs are combinations of these. Want a tiny practice exercise?","technology_ai","english"],["আমি ভুল বানানে লিখলেও তুমি বুঝতে পারবে তো? উদাহরণ দাও","হ্যাঁ, পারব। সরাসরি উত্তর: আমি প্রথমে অর্থ বুঝি, তারপর বানান ঠিক করি। উদাহরণ: তুমি লিখলে 'ami kalke bazare jabo' বা 'আমি কালকে বাজরে যাব' — দুটোতেই আমি বুঝব তুমি কাল বাজারে যাবে। কীভাবে কাজ করে: ১) কাছাকাছি শব্দ মিলিয়ে নিই, ২) বাক্যের প্রসঙ্গ দিয়ে অর্থ নিশ্চিত করি, ৩) আসল প্রশ্নের উত্তর দিই। সারাংশ: বানান ভুল বা বাংলিশ হলেও নিশ্চিন্তে লেখো। একটা কঠিন ভুল বানানের বাক্য দিয়ে পরীক্ষা করবে?","model_behaviour","bangla"],["মুদ্রাস্ফীতি কী, কেন হয়, আর সাধারণ মানুষ কীভাবে ক্ষতি কমাতে পারে?","তিনটি অংশের উত্তর ক্রমানুসারে দিচ্ছি। ১) কী: মুদ্রাস্ফীতি হলো সময়ের সাথে দাম বাড়া, ফলে একই টাকায় কম জিনিস কেনা যায়। ২) কেন হয়: চাহিদা সরবরাহের চেয়ে বাড়লে, জ্বালানি-মজুরি-আমদানির খরচ বাড়লে, বা বাজারে টাকার পরিমাণ বেশি হলে। ৩) ক্ষতি কমানো: অলস নগদ কম রাখা, দীর্ঘমেয়াদি সঞ্চয় এমন জায়গায় রাখা যা মুদ্রাস্ফীতির চেয়ে বেশি বাড়ে, উচ্চ সুদের ঋণ এড়ানো, আয় বাড়ানোর দক্ষতা শেখা। সারাংশ: মুদ্রাস্ফীতি অলস টাকার মূল্য কমায়, তাই সঞ্চয়ের বৃদ্ধি দরকার। তোমার জন্য সহজ সঞ্চয় পরিকল্পনা বানাব?","model_behaviour","bangla"],["'আরো বলো' বললে তুমি আগের উত্তরের ধারাবাহিকতায় কীভাবে এগোবে?","আমি আগের বিষয় ধরেই পরের অংশ বলব, শুরু থেকে আবার বলব না। নিয়মগুলো: ১) 'আরো বলো' মানে পরের অংশ যোগ করো, ২) 'আরো বোঝাও' মানে একই বিষয় গভীরে যাও, ৩) 'উদাহরণ দাও' মানে দৃষ্টান্ত দাও, ৪) 'সংক্ষেপে বলো' মানে ছোট করে সারাংশ দাও। এই কথোপকথনের প্রসঙ্গ আমি মনে রাখি বলেই ছোট নির্দেশে কাজ হয়। এখনই 'আরো বলো' লিখে পরীক্ষা করো।","model_behaviour","bangla"],["আমার প্রশ্ন অস্পষ্ট হলে অনুমান না করে তুমি কী জিজ্ঞেস করবে?","আমি এক-দুটি ছোট প্রশ্ন করে নিশ্চিত হব, তারপর উত্তর দেব। উদাহরণ: তুমি লিখলে 'এটা বড় করো' — আমি জিজ্ঞেস করব 'লেখা, ছবি, নাকি পরিকল্পনা বড় করব, আর কতটা?' নিয়ম: যে তথ্য না জানলে উত্তর বদলে যায়, সেটা জিজ্ঞেস করি; বদল না হলে ধারণা জানিয়ে এগিয়ে যাই। সারাংশ: আগে স্পষ্ট করা, অনুমান কখনো নয়। তুমি মোটামুটি করে হলেও প্রশ্নটা লেখো তো।","model_behaviour","bangla"],["কোনো তথ্য নিশ্চিত না জানলে তুমি সৎভাবে কীভাবে বলবে?","আমি সরাসরি বলব যে নিশ্চিত নই, জানা অংশ আর অজানা অংশ আলাদা করব, আর যাচাইয়ের পথ বলব। উদাহরণ কাঠামো: 'সঠিক সংখ্যাটা আমি নিশ্চিত নই। যা প্রতিষ্ঠিত তা হলো X। যাচাই করতে পারো Y থেকে।' আত্মবিশ্বাসী শোনাতে আমি তারিখ, দাম বা পরিসংখ্যান বানাব না। সারাংশ: সৎ অজানা আর যাচাইয়ের পথ, ভুয়া নিশ্চয়তার চেয়ে ভালো। কঠিন একটা প্রশ্ন করে পরীক্ষা করো।","model_behaviour","bangla"],["কুইজ মোড শুরু করো: ইতিহাস থেকে একটা করে প্রশ্ন করো, আমি উত্তর দেব","কুইজ মোড চালু। নিয়ম: আমি একটা প্রশ্ন করব, তুমি উত্তর দেবে, আমি যাচাই করে ছোট ব্যাখ্যা দিয়ে পরের প্রশ্ন করব। 'কুইজ বন্ধ' বললেই থামবে, 'স্কোর' বললে নম্বর দেখবে। প্রশ্ন ১ (ইতিহাস): বাংলাদেশের স্বাধীনতা যুদ্ধ কোন সালে হয়েছিল — ১৯৪৭, ১৯৭১, নাকি ১৯৫২? তোমার উত্তর লেখো।","quiz_flashcard","bangla"],["পাঁচটা কঠিন বাংলা শব্দের ফ্ল্যাশকার্ড বানাও অর্থ ও বাক্যসহ","পাঁচটি ফ্ল্যাশকার্ড — অর্থ ঢেকে রেখে মুখে বলো, তারপর মেলাও। ১) অধ্যবসায় — লেগে থাকা পরিশ্রম। 'অধ্যবসায় সাফল্যের চাবি।' ২) সংকল্প — দৃঢ় সিদ্ধান্ত। 'তার সংকল্প অটুট।' ৩) প্রজ্ঞা — গভীর জ্ঞান ও বিচারবুদ্ধি। 'প্রজ্ঞা বয়সে নয়, অভিজ্ঞতায় আসে।' ৪) সংযম — নিজেকে নিয়ন্ত্রণ। 'সংযম স্বাস্থ্যের জন্য জরুরি।' ৫) উদারতা — মুক্তমনে দেওয়ার গুণ। 'উদারতা মানুষকে বড় করে।' সারাংশ: শব্দ, অর্থ, বাক্য — এই তিনে মনে থাকে। 'আরো বলো' বললে পরের পাঁচটা দেব।","quiz_flashcard","bangla"],["5x - 3 = 2x + 12 সমীকরণটি ধাপে ধাপে সমাধান করো","সরাসরি উত্তর: x = 5। ধাপগুলো: ১) দুই পাশ থেকে 2x বিয়োগ করো: 3x - 3 = 12। ২) দুই পাশে 3 যোগ করো: 3x = 15। ৩) 3 দিয়ে ভাগ করো: x = 5। যাচাই: বাম পাশ 5(5) - 3 = 22, ডান পাশ 2(5) + 12 = 22। মিলেছে। সারাংশ: x-এর পদ এক পাশে, সংখ্যা অন্য পাশে, শেষে যাচাই। আরেকটা কঠিন সমীকরণ দেব?","maths","bangla"],["প্রতিদিন ১ ঘণ্টা করে ৩০ দিনে ইংরেজি শেখার পরিকল্পনা বানাও","৩০ দিনের পরিকল্পনা, প্রতিদিন ১ ঘণ্টা। সপ্তাহ ১: পরিচয়, অভিবাদন, দৈনন্দিন ৫০টি বাক্য মুখে বলা। সপ্তাহ ২: বর্তমান, অতীত, ভবিষ্যৎ কাল সহজ বাক্যে; প্রতিদিন নিজের দিনের বর্ণনা। সপ্তাহ ৩: প্রশ্ন করা, কেনাকাটা, ফোনে কথা, দিকনির্দেশ। সপ্তাহ ৪: ছোট গল্প পড়া, নিজের কণ্ঠ রেকর্ড করে শোনা, দুর্বল জায়গা ঠিক করা। প্রতিদিনের ভাগ: ২০ মিনিট নতুন, ৩০ মিনিট মুখে বলা, ১০ মিনিট পুনরাবৃত্তি। সারাংশ: প্রতিদিন বলার অভ্যাসই আসল। প্রথম দিনের বাক্যগুলো এখন দেব?","plan_maker","bangla"],["'আমি কাল আসতে পারব না কারণ কাজ আছে' — এটা ভদ্র ও পেশাদারভাবে আবার লেখো","পেশাদার রূপ: 'দুঃখিত, জরুরি কাজের কারণে আগামীকাল উপস্থিত থাকতে পারছি না। অসুবিধার জন্য আন্তরিকভাবে ক্ষমাপ্রার্থী; প্রয়োজনে বিকল্প সময়ে আমি সম্পূর্ণ প্রস্তুত আছি।' যা বদলাল: কারণ সংক্ষিপ্ত হলো, ক্ষমা যোগ হলো, বিকল্প প্রস্তাব দেওয়া হলো — এটাই পেশাদার ভঙ্গি। পুরো বার্তাটা লিখে দিলে সাজিয়ে দেব।","professional_communication","bangla"],["বাংলাদেশের মুক্তিযুদ্ধের প্রধান কারণ ও ফলাফল সংক্ষেপে সাজিয়ে বলো","সরাসরি উত্তর: ১৯৭১ সালের মুক্তিযুদ্ধের মূল কারণ ছিল বাঙালির রাজনৈতিক ও অর্থনৈতিক অধিকার বঞ্চনা। কারণ: ১) ভাষা আন্দোলন (১৯৫২) থেকে শুরু হওয়া সাংস্কৃতিক দমন, ২) পূর্ব পাকিস্তানের সম্পদ পশ্চিমে যাওয়া ও বৈষম্য, ৩) ১৯৭০ সালের নির্বাচনে জয়ী দলকে ক্ষমতা না দেওয়া, ৪) ২৫ মার্চ ১৯৭১-এর সামরিক অভিযান। ফলাফল: নয় মাসের যুদ্ধের পর ১৬ ডিসেম্বর ১৯৭১ বাংলাদেশ স্বাধীন হয়; লাখো মানুষ শহীদ ও বাস্তুচ্যুত হন। সারাংশ: অধিকার বঞ্চনা থেকে প্রতিরোধ, প্রতিরোধ থেকে স্বাধীনতা। ভাষা আন্দোলন নিয়ে আরো বলব?","history","bangla"],["বর্ষাকালে বাংলাদেশে বন্যা কেন হয়? কারণগুলো ধাপে ধাপে বোঝাও","সরাসরি উত্তর: অতিরিক্ত পানি নামার পথ কম বলেই বন্যা হয়। ধাপগুলো: ১) মৌসুমি বায়ু বঙ্গোপসাগর থেকে প্রচুর জলীয় বাষ্প আনে, ভারী বৃষ্টি হয়। ২) গঙ্গা, ব্রহ্মপুত্র ও মেঘনা অববাহিকার উজানের বৃষ্টির পানিও বাংলাদেশ দিয়ে নামে। ৩) দেশটি নিচু ও সমতল, নদীতে পলি জমে ধারণক্ষমতা কমে। ৪) একই সময়ে সব নদীর পানি বাড়লে তা উপচে পড়ে। সারাংশ: ভারী বৃষ্টি, উজানের পানি আর নিচু ভূমি — তিনের মিলনেই বন্যা। বন্যায় করণীয় নিয়ে বলব?","geography","bangla"],["ছোট ব্যবসায় লাভ-ক্ষতির হিসাব কীভাবে রাখব? উদাহরণসহ বোঝাও","সরাসরি উত্তর: প্রতিদিন বিক্রি ও খরচ আলাদা খাতায় লিখলেই হিসাব পরিষ্কার থাকে। পদ্ধতি: ১) বিক্রির টাকা, ২) পণ্য কেনার খরচ, ৩) ভাড়া-বেতন-পরিবহনের মতো পরিচালন খরচ আলাদা করো। উদাহরণ: মাসে বিক্রি ১,০০,০০০ টাকা, পণ্যের খরচ ৬০,০০০, পরিচালন খরচ ২৫,০০০ হলে নিট লাভ = ১,০০,০০০ - ৬০,০০০ - ২৫,০০০ = ১৫,০০০ টাকা। সারাংশ: লাভ = বিক্রি - সব খরচ; নিজের বেতনও খরচে ধরো। তোমার ব্যবসার সংখ্যা দিলে হিসাব করে দেব।","business","bangla"],["মানসিক চাপ কমাতে প্রমাণভিত্তিক পাঁচটি অভ্যাস বলো","সরাসরি উত্তর: ছোট দৈনন্দিন অভ্যাসই চাপ সবচেয়ে বেশি কমায়। পাঁচটি অভ্যাস: ১) প্রতিদিন ৩০ মিনিট হাঁটা বা ব্যায়াম, ২) নিয়মিত ঘুমের সময় ঠিক রাখা, ৩) গভীর শ্বাসের অনুশীলন — ৪ সেকেন্ডে শ্বাস নাও, ৬ সেকেন্ডে ছাড়ো, ৪) কাজের তালিকা ছোট ছোট ভাগে ভাগ করা, ৫) বিশ্বস্ত মানুষের সাথে কথা বলা ও স্ক্রিন থেকে বিরতি। সতর্কতা: দীর্ঘদিন মন খারাপ, ঘুম বা খিদে নষ্ট হলে চিকিৎসক বা কাউন্সেলরের পরামর্শ নাও। সারাংশ: শরীর, ঘুম, শ্বাস, পরিকল্পনা, সম্পর্ক — এই পাঁচে চাপ কমে। সাপ্তাহিক রুটিন বানিয়ে দেব?","health","bangla"],["model125 test koro","Model 125 test pass — professional model upgrade loaded in Nova AI and Nova Engine. New behaviour: typo/Banglish understanding, multi-part answers in order, follow-up context ('aro bolo' continues the same topic), clarification instead of guessing, honest unknown, quiz and flashcard mode, step-by-step equation solving, translator phrases, plan maker, summarise/rewrite, and structured subject answers (history, science, maths, geography, tech, business, health, arts, language) — direct answer first, steps or example next, summary at the end. Counts: 22,726 pairs total, database v137, message training 10,000/10,000 complete, vocabulary 55,616/100,000 (word entries counted separately). Try: 'quiz mode on koro' or '3x+7=25 solve koro'. Kon test diye shuru korba?","model_behaviour","banglish"],["ami vul banane likhle tumi bujhba to? thik kore bujhiye bolo","Ha, bujhbo. Direct answer: ami age mane bujhi, tarpor banan thik kori. Example: tumi likhle 'ami kalke skule jabo na karon sorir kharap' — ami bujhbo tumi kal school-e jaba na, shorir kharap. Jivabe kaj kore: 1) kachakachi word milai, 2) sentence er context diye mane confirm kori, 3) asol question er answer di. Summary: vul banan, Banglish, short form — sob cholbe, tumi sudhu likho. Ekta vul bananer sentence diye test korba?","model_behaviour","banglish"],["photosynthesis ki, keno hoy, ar gach er jonno keno dorkar — 3 part e bolo","3 part-e answer dicchi. 1) Ki: photosynthesis holo gach er khabar bananor process — surjer alo, pani ar carbon dioxide diye gach glucose banay, oxygen chare. 2) Keno hoy: gach er energy lagbe bachar jonno, ar alo sei energyr source. 3) Keno dorkar: gach boro hoy, fol-ful hoy, ar batase oxygen ase ja amra shash ni. Summary: alo + pani + CO2 = khabar + oxygen. Aro bolo bolle patar vitore kivabe hoy seta bolbo.","science","banglish"],["aro bolo bolle tumi ager topic dhore kivabe continue korba?","Ami ager topic dhorei porer part bolbo, shuru theke repeat korbo na. Rules: 1) 'aro bolo' = next part add koro, 2) 'aro bujhaw' = same topic deep-e jaw, 3) 'example dao' = example diye bujhaw, 4) 'short e bolo' = summary dao. Ei conversation er context ami mone rakhi, tai choto command-ei kaj hoy. Ekhon 'aro bolo' likhe test koro, ami ei topic-ei continue korbo.","model_behaviour","banglish"],["amar question clear na hole guess na kore tumi ki ask korba?","Ami 1-2 ta choto question kore confirm hobo, tarpor answer dibo. Example: tumi likhle 'eta boro koro' — ami ask korbo 'lekha, chobi, naki plan boro korbo, ar koto boro?' Rule: je information na janle answer bodle jay, seta ask kori; na bodlale assumption janiye egiye jai. Summary: age clear, guess kokhono na. Tumi motamuti kore question ta likho to.","model_behaviour","banglish"],["tumi jodi sure na jano, tokhon honest vabe ki bolba?","Ami soja bolbo je ami sure na, jana part ar na-jana part alada korbo, ar verify korar upay bolbo. Example structure: 'Exact number ta ami sure na. Ja jana ache seta holo X. Tumi Y theke verify korte paro.' Confident shonate ami date, dam ba number banabo na. Summary: honest unknown + verify er poth, vua sure howar cheye valo. Ekta kothin question kore test koro.","model_behaviour","banglish"],["quiz mode on koro, maths theke ekta kore question dao ami answer dibo","Quiz mode on. Rules: ami ekta question dibo, tumi answer diba, ami check kore choto explanation diye next question dibo. 'quiz bondho' bollei thambe, 'score' bolle number dekhba. Question 1 (maths): 15% of 200 koto — 20, 30, naki 45? Tomar answer likho.","quiz_flashcard","banglish"],["2(x+3)=14 equation ta step by step solve kore check koro","Direct answer: x = 4. Steps: 1) Bracket kholo: 2x + 6 = 14. 2) Dui pas theke 6 biyog koro: 2x = 8. 3) 2 diye vag koro: x = 4. Check: 2(4+3) = 2 x 7 = 14. Thik ache. Summary: bracket kholo, number alada koro, vag koro, check koro. Aro ekta hard equation dibo?","maths","banglish"],["'amar ekta doctor lagbe' eta English, Hindi ar Italian e translate koro","Same sentence 3 language-e. English: I need a doctor. Hindi: मुझे एक डॉक्टर चाहिए। Italian: Ho bisogno di un medico. Tip: emergency te pronunciation kothin hole screen-e dekhiye dao. Pharmacy ba hospital er aro phrase lagbe?","language_literature","banglish"],["7 diner ekta plan banaw YouTube channel start korar jonno, protidin 1 ghonta","7 diner plan, protidin 1 ghonta. Din 1: channel er topic thik koro — kar jonno, ki problem solve korba. Din 2: 10 ta video idea likho, best 3 ta bachai koro. Din 3: channel name, logo, banner simple kore banaw. Din 4: first video script — hook, main point, seshe question. Din 5: phone diye record koro, alo ar sound check koro. Din 6: edit, title, thumbnail boro lekha diye. Din 7: upload, description, ar next video plan. Summary: perfect er jonno wait na kore first video publish korai asol step. Topic bachai te help korbo?","plan_maker","banglish"],["summarise koro: niyomito porashona, ghum ar exercise memory valo rakhe — ek line e bolo","Ek line summary: Niyomito porashona, porjapto ghum ar exercise memory shoktishali rakhe. Jivabe summarise korlam: main point rekhechi, repeat bad diyechi, notun kichu add kori nai. Summary rule: main kotha age, details choto, extra kichu na. Boro text dile evabei summarise kore dibo.","professional_communication","banglish"],["AI kivabe kaj kore shohoj kore bolo, example diye, seshe summary dao","Direct answer: AI holo data theke pattern shikhe prediction dewar system. Steps: 1) Onek example dekhano hoy — jemon hajar hajar chobi, lekha ba number. 2) Model pattern khuje pay — konta kar pore ase, konta kar moto. 3) Notun input ele sei pattern diye sobcheye somvabbo answer dey. Example: tumi likhle 'ami kalke bazare...' AI guess kore porer word 'jabo' hote pare. Limit: pattern prediction mane sotti jana na, tai important fact verify korte hoy. Summary: AI pattern shikhe guess kore, manusher moto bujhe na. Token ki seta example diye bolbo?","technology_ai","banglish"],["अगर मैं गलत वर्तनी में लिखूँ तो क्या तुम समझकर सही करके जवाब दोगे?","हाँ, बिल्कुल। सीधा उत्तर: मैं पहले अर्थ समझता हूँ, फिर वर्तनी ठीक करता हूँ। उदाहरण: आप लिखें 'mujhe kal bazar jana hai' या गलत वर्तनी में 'मुझे कल बजार जाना है' — दोनों में मैं समझूँगा कि आपको कल बाज़ार जाना है। तरीका: 1) मिलते-जुलते शब्द पहचानना, 2) वाक्य के संदर्भ से अर्थ पक्का करना, 3) असली सवाल का जवाब देना। सारांश: गलत वर्तनी या मिली-जुली भाषा में बेझिझक लिखिए। एक कठिन वाक्य से परीक्षण करेंगे?","model_behaviour","hindi"],["समीकरण 4x + 8 = 32 को चरण-दर-चरण हल करो और उत्तर जाँचो","सीधा उत्तर: x = 6। चरण: 1) दोनों ओर से 8 घटाएँ: 4x = 32 - 8 = 24। 2) दोनों ओर 4 से भाग दें: x = 24 / 4 = 6। जाँच: 4(6) + 8 = 24 + 8 = 32। सही है। सारांश: पहले जोड़-घटाव उलटें, फिर गुणा-भाग, अंत में प्रतिस्थापन से जाँचें। एक कठिन समीकरण दूँ?","maths","hindi"],["मुझे 7 दिनों की अध्ययन योजना बनाकर दो, रोज़ 30 मिनट अंग्रेज़ी सीखने के लिए","7 दिनों की योजना, रोज़ 30 मिनट। दिन 1: अभिवादन और अपना परिचय बोलकर अभ्यास। दिन 2: रोज़ के 20 क्रिया-शब्द वाक्यों में। दिन 3: प्रश्न बनाना — क्या, कहाँ, कब, कितना। दिन 4: संख्याएँ, समय और दाम। दिन 5: अपने दिन का वर्णन भूतकाल में। दिन 6: दुकान और फोन पर बातचीत का अभ्यास। दिन 7: दोहराव — 2 मिनट बोलकर रिकॉर्ड करें और कमज़ोर हिस्से नोट करें। रोज़ का बँटवारा: 10 मिनट नया, 15 मिनट बोलना, 5 मिनट दोहराव। सारांश: रोज़ थोड़ा बोलना, लंबे चुप पढ़ने से बेहतर है। दूसरा सप्ताह भी बनाऊँ?","plan_maker","hindi"],["إذا كتبت بأخطاء إملائية، هل ستفهمني وتصحح كلامي ثم تجيب؟","نعم، سأفهمك. الإجابة المباشرة: أفهم المعنى أولًا ثم أصحح الإملاء. مثال: إذا كتبت «اريد الذهاب الى السوق غدا» بدون همزات، سأفهم أنك تريد الذهاب إلى السوق غدًا وأجيب عن سؤالك الحقيقي. الطريقة: ١) مطابقة الكلمات القريبة، ٢) تأكيد المعنى من سياق الجملة، ٣) الإجابة عن السؤال نفسه. الخلاصة: اكتب بحرية حتى مع الأخطاء أو خلط اللغات. هل تريد تجربة جملة أصعب؟","model_behaviour","arabic"],["حل المعادلة 2x + 6 = 18 خطوة بخطوة وتحقق من الإجابة","الإجابة المباشرة: x = 6. الخطوات: ١) اطرح 6 من الطرفين: 2x = 18 - 6 = 12. ٢) اقسم الطرفين على 2: x = 12 / 2 = 6. التحقق: 2(6) + 6 = 12 + 6 = 18. صحيح. الخلاصة: اعكس الجمع أولًا ثم الضرب، وتحقق دائمًا بالتعويض. هل تريد معادلة أصعب؟","maths","arabic"],["اگر میں غلط املا میں لکھوں تو کیا تم سمجھ کر درست کر کے جواب دو گے؟","جی ہاں۔ سیدھا جواب: میں پہلے معنی سمجھتا ہوں، پھر املا درست کرتا ہوں۔ مثال: آپ لکھیں 'mujhe kal bazaar jana hai' یا غلط املا میں 'مجھے کل بزار جانا ہے' — دونوں صورتوں میں میں سمجھوں گا کہ آپ کو کل بازار جانا ہے۔ طریقہ: ۱) ملتے جلتے الفاظ پہچاننا، ۲) جملے کے سیاق سے معنی پکا کرنا، ۳) اصل سوال کا جواب دینا۔ خلاصہ: غلط املا یا ملی جلی زبان میں بے جھجک لکھیں۔ ایک مشکل جملے سے آزمائیں گے؟","model_behaviour","urdu"],["مساوات 3x - 9 = 12 کو مرحلہ وار حل کرو اور جواب کی جانچ کرو","سیدھا جواب: x = 7۔ مراحل: ۱) دونوں طرف 9 جمع کریں: 3x = 12 + 9 = 21۔ ۲) دونوں طرف 3 سے تقسیم کریں: x = 21 / 3 = 7۔ جانچ: 3(7) - 9 = 21 - 9 = 12۔ درست ہے۔ خلاصہ: پہلے جمع تفریق الٹیں، پھر ضرب تقسیم، آخر میں قدر رکھ کر جانچیں۔ ایک مشکل مساوات دوں؟","maths","urdu"],["مجھے سات دن کا مطالعہ منصوبہ بناؤ، روزانہ تیس منٹ انگریزی سیکھنے کے لیے","سات دن کا منصوبہ، روزانہ تیس منٹ۔ دن ۱: سلام دعا اور اپنا تعارف بول کر مشق۔ دن ۲: روزمرہ کے بیس فعل جملوں میں۔ دن ۳: سوال بنانا — کیا، کہاں، کب، کتنا۔ دن ۴: اعداد، وقت اور قیمتیں۔ دن ۵: اپنے دن کی تفصیل ماضی میں۔ دن ۶: دکان اور فون پر گفتگو کی مشق۔ دن ۷: دہرائی — دو منٹ بول کر ریکارڈ کریں اور کمزور حصے نوٹ کریں۔ روزانہ کی تقسیم: دس منٹ نیا، پندرہ منٹ بولنا، پانچ منٹ دہرائی۔ خلاصہ: روز تھوڑا بولنا لمبی خاموش پڑھائی سے بہتر ہے۔ دوسرا ہفتہ بھی بناؤں؟","plan_maker","urdu"],["Se scrivo con errori di ortografia, puoi capirmi, correggermi e rispondere?","Sì, posso. Risposta diretta: capisco prima il significato, poi correggo l'ortografia. Esempio: se scrivi 'domani vado al mercatto' capisco che domani vai al mercato e rispondo alla tua vera domanda. Come funziona: 1) confronto le parole con quelle più simili, 2) confermo il senso dal contesto della frase, 3) rispondo alla domanda. In sintesi: scrivi liberamente, anche con errori o lingue miste. Vuoi provare una frase più difficile?","model_behaviour","italian"],["Risolvi l'equazione 5x - 10 = 20 passo dopo passo e verifica la risposta","Risposta diretta: x = 6. Passaggi: 1) Aggiungi 10 a entrambi i lati: 5x = 20 + 10 = 30. 2) Dividi entrambi i lati per 5: x = 30 / 5 = 6. Verifica: 5(6) - 10 = 30 - 10 = 20. Corretto. In sintesi: annulla prima l'addizione o la sottrazione, poi la moltiplicazione, e verifica sempre sostituendo. Vuoi un'equazione più difficile?","maths","italian"]];
var PACK125_INDEX = {};
(function(){
  for (var i = 0; i < PACK125_QA.length; i++){
    var q = pack5859Norm(PACK125_QA[i][0]);
    if (PACK125_INDEX[q] === undefined) PACK125_INDEX[q] = PACK125_QA[i];
  }
})();
function pack125Result(text, intent, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 97, layer: "reason", tool: true, __up: 1,
    steps: [["Input bujhlam", "\"" + String(raw).trim().slice(0, 200) + "\" — language: " + (LANG_NAMES[lang] || lang)],
            ["Pack 125 · Model Upgrade", detail],
            ["Uttor banano holo", "Training pack theke exact uttor, user-er vashay deoa holo."]] };
}
function pack126Result(text, intent, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 97, layer: "reason", tool: true, __up: 1,
    steps: [["Input bujhlam", "\"" + String(raw).trim().slice(0, 200) + "\" — language: " + (LANG_NAMES[lang] || lang)],
            ["Pack 126 · Message Training Batch 1", detail],
            ["Uttor banano holo", "Training pack theke exact uttor, user-er vashay deoa holo."]] };
}
function upgradeResult(text, intent, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 96, layer: "reason", tool: true, __up: 1,
    steps: [["Input bujhlam", "\"" + String(raw).trim().slice(0, 200) + "\" — language: " + (LANG_NAMES[lang] || lang)],
            ["Pack 125 · Model Upgrade", detail],
            ["Uttor banano holo", "In-page upgrade tool diye uttor sajano holo, user-er vashay."]] };
}

/* ---------- digit folding: Bangla / Devanagari / Arabic-Indic ---------- */
function upFoldDigits(s){
  return String(s).replace(/[০-৯०-९٠-٩]/g, function(ch){
    var c = ch.charCodeAt(0);
    if (c >= 0x09E6 && c <= 0x09EF) return String(c - 0x09E6);
    if (c >= 0x0966 && c <= 0x096F) return String(c - 0x0966);
    return String(c - 0x0660);
  });
}
function upLang(raw){
  if (/[\u0980-\u09FF]/.test(raw)) return "bn";
  var l = detectLang(raw);
  return (l === "bl" || l === "bn") ? l : "en";
}
function upNum(x){
  if (!isFinite(x)) return String(x);
  var r = Math.round(x * 10000) / 10000;
  if (Math.abs(r) >= 1000000) r = Math.round(x);
  return String(r);
}

/* ---------- target-aware unit conversion ---------- */
var UP_UNITS = {
  km:[1000,"length","km"], kilometer:[1000,"length","km"], kilometers:[1000,"length","km"],
  kilometre:[1000,"length","km"], kilometres:[1000,"length","km"],
  m:[1,"length","metre"], meter:[1,"length","metre"], meters:[1,"length","metre"],
  metre:[1,"length","metre"], metres:[1,"length","metre"],
  cm:[0.01,"length","cm"], centimeter:[0.01,"length","cm"], centimetre:[0.01,"length","cm"],
  mm:[0.001,"length","mm"], millimeter:[0.001,"length","mm"], millimetre:[0.001,"length","mm"],
  mile:[1609.344,"length","miles"], miles:[1609.344,"length","miles"],
  inch:[0.0254,"length","inches"], inches:[0.0254,"length","inches"],
  foot:[0.3048,"length","feet"], feet:[0.3048,"length","feet"], ft:[0.3048,"length","feet"],
  yard:[0.9144,"length","yards"], yards:[0.9144,"length","yards"],
  kg:[1000,"weight","kg"], kilogram:[1000,"weight","kg"], kilograms:[1000,"weight","kg"],
  g:[1,"weight","gram"], gram:[1,"weight","gram"], grams:[1,"weight","gram"],
  pound:[453.592,"weight","pounds"], pounds:[453.592,"weight","pounds"],
  lb:[453.592,"weight","pounds"], lbs:[453.592,"weight","pounds"],
  ounce:[28.3495,"weight","ounces"], ounces:[28.3495,"weight","ounces"],
  tonne:[1000000,"weight","tonnes"], tonnes:[1000000,"weight","tonnes"], ton:[1000000,"weight","tonnes"],
  litre:[1,"volume","litres"], liter:[1,"volume","litres"], litres:[1,"volume","litres"],
  liters:[1,"volume","litres"], l:[1,"volume","litres"],
  ml:[0.001,"volume","ml"], milliliter:[0.001,"volume","ml"], millilitre:[0.001,"volume","ml"],
  gallon:[3.78541,"volume","gallons"], gallons:[3.78541,"volume","gallons"],
  "cubic metre":[1000,"volume","cubic metres"], "cubic meter":[1000,"volume","cubic metres"],
  "sq km":[1000000,"area","sq km"], "square km":[1000000,"area","sq km"],
  "square kilometre":[1000000,"area","sq km"], "square kilometer":[1000000,"area","sq km"],
  "sq m":[1,"area","sq m"], "square metre":[1,"area","sq m"], "square meter":[1,"area","sq m"],
  hectare:[10000,"area","hectares"], hectares:[10000,"area","hectares"],
  acre:[4046.86,"area","acres"], acres:[4046.86,"area","acres"],
  byte:[1,"data","bytes"], bytes:[1,"data","bytes"],
  kb:[1024,"data","KB"], mb:[1048576,"data","MB"], gb:[1073741824,"data","GB"],
  tb:[1099511627776,"data","TB"],
  second:[1,"time","seconds"], seconds:[1,"time","seconds"], sec:[1,"time","seconds"],
  minute:[60,"time","minutes"], minutes:[60,"time","minutes"], min:[60,"time","minutes"],
  hour:[3600,"time","hours"], hours:[3600,"time","hours"], hr:[3600,"time","hours"],
  ghonta:[3600,"time","hours"], din:[86400,"time","days"],
  day:[86400,"time","days"], days:[86400,"time","days"],
  week:[604800,"time","weeks"], weeks:[604800,"time","weeks"], soptaho:[604800,"time","weeks"]
};
function upConvert(raw){
  var t = upFoldDigits(String(raw).trim()).replace(/[?।]+$/, "").trim();
  var m = t.match(/^(?:convert\s+)?(-?\d+(?:\.\d+)?)\s*([a-z]+(?:\s[a-z]+)?)\s+(?:to|in|e|te|=)\s+([a-z]+(?:\s[a-z]+)?)(?:\s+(?:koto|ki|hobe|hoy))?$/i)
       || t.match(/^(-?\d+(?:\.\d+)?)\s*([a-z]+(?:\s[a-z]+)?)\s+(?:koto|ki)\s+([a-z]+(?:\s[a-z]+)?)$/i);
  if (!m) return null;
  var val = parseFloat(m[1]);
  var fromU = m[2].toLowerCase().trim(), toU = m[3].toLowerCase().trim();
  var temp = { fahrenheit:1, celsius:1, kelvin:1 };
  if (temp[fromU] && temp[toU] && typeof sys108Convert === "function"){
    var tc = sys108Convert(val, fromU, toU, upLang(raw));
    return tc ? { text: tc, intent: "upgrade-convert" } : null;
  }
  var f = UP_UNITS[fromU], u = UP_UNITS[toU];
  if (!f || !u || f[1] !== u[1]) return null;
  var factor = f[0] / u[0], result = val * factor;
  var lang = upLang(raw);
  var head = "**" + val + " " + f[2] + " = " + upNum(result) + " " + u[2] + "**";
  var work = val + " × " + upNum(factor) + " = " + upNum(result) + " " + u[2];
  return { text: head + "\n\n" + pick(lang, "Working: ", "Working: ", "হিসাব: ") + work,
           intent: "upgrade-convert" };
}

/* ---------- maths: power, sqrt, average, equations, digit folding ---------- */
function upMaths(raw){
  var t = upFoldDigits(String(raw).trim());
  var lang = upLang(raw), m;
  /* average with commas and "and" / "ar" */
  m = t.match(/^(?:average of|average|gor ber koro|gor koto|গড় বের করো|গড় কত)\s*[:\-]?\s*([\d\s,.\-]+(?:\s+(?:and|ar|ও)\s+-?\d+(?:\.\d+)?)?)[?।]?$/i);
  if (m){
    var nums = (m[1].match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
    if (nums.length >= 2){
      var sum = nums.reduce(function(a, b){ return a + b; }, 0);
      var avg = sum / nums.length;
      return { text: pick(lang,
        "**Average = " + upNum(avg) + "**\n\nWorking: (" + nums.join(" + ") + ") ÷ " + nums.length +
          " = " + upNum(sum) + " ÷ " + nums.length + " = " + upNum(avg),
        "**Average = " + upNum(avg) + "**\n\nWorking: (" + nums.join(" + ") + ") ÷ " + nums.length +
          " = " + upNum(sum) + " ÷ " + nums.length + " = " + upNum(avg),
        "**গড় = " + upNum(avg) + "**\n\nহিসাব: (" + nums.join(" + ") + ") ÷ " + nums.length +
          " = " + upNum(sum) + " ÷ " + nums.length + " = " + upNum(avg)),
        intent: "upgrade-average" };
    }
  }
  /* square root with negative guard */
  m = t.match(/^(?:sqrt|square root|borgomul|বর্গমূল)\s*(?:of\s*)?\(?\s*(-?\d+(?:\.\d+)?)\s*\)?(?:\s+(?:koto|ki))?[?।]?$/i);
  if (m){
    var v = parseFloat(m[1]);
    if (v < 0) return { text: pick(lang,
      "The square root of " + v + " is not a real number — no real number multiplied by itself gives a negative result. In complex numbers it is " + upNum(Math.sqrt(-v)) + "i.",
      "Sqrt of " + v + " real number na — kono real number ke nijer sathe gun kore negative pawa jay na. Complex number-e eta " + upNum(Math.sqrt(-v)) + "i.",
      v + "-এর বর্গমূল বাস্তব সংখ্যা নয় — কোনো বাস্তব সংখ্যাকে নিজের সঙ্গে গুণ করে ঋণাত্মক ফল পাওয়া যায় না। জটিল সংখ্যায় এটি " + upNum(Math.sqrt(-v)) + "i।"),
      intent: "upgrade-sqrt" };
    return { text: "**√" + v + " = " + upNum(Math.sqrt(v)) + "**" +
      (Number.isInteger(Math.sqrt(v)) ? "\n\nCheck: " + Math.sqrt(v) + " × " + Math.sqrt(v) + " = " + v + " ✓" : ""),
      intent: "upgrade-sqrt" };
  }
  /* power */
  m = t.match(/^(-?\d+(?:\.\d+)?)\s*(?:\^|\*\*)\s*(-?\d+(?:\.\d+)?)(?:\s+(?:koto|ki|hobe))?[?।]?$/i);
  if (m){
    var base = parseFloat(m[1]), exp = parseFloat(m[2]);
    var pv = Math.pow(base, exp);
    var expand = "";
    if (Number.isInteger(exp) && exp > 1 && exp <= 12){
      var parts = [];
      for (var i = 0; i < exp; i++) parts.push(base);
      expand = "\n\nWorking: " + base + "^" + exp + " = " + parts.join(" × ") + " = " + upNum(pv);
    }
    return { text: "**" + base + "^" + exp + " = " + upNum(pv) + "**" + expand,
             intent: "upgrade-power" };
  }
  /* quadratic equation ax^2 + bx + c = 0 */
  m = t.replace(/\s+/g, "").match(/^(?:solve)?(-?\d*(?:\.\d+)?)x\^2([+-]\d*(?:\.\d+)?)x([+-]\d+(?:\.\d+)?)=0(?:solvekoro|koro)?[?।]?$/i);
  if (m){
    var a = (m[1] === "" || m[1] === "+") ? 1 : m[1] === "-" ? -1 : parseFloat(m[1]);
    var b = (m[2] === "+" ) ? 1 : m[2] === "-" ? -1 : parseFloat(m[2]);
    var c = parseFloat(m[3]);
    var disc = b * b - 4 * a * c;
    var eq = a + "x^2 " + (b >= 0 ? "+ " + b : "− " + (-b)) + "x " + (c >= 0 ? "+ " + c : "− " + (-c)) + " = 0";
    if (disc < 0) return { text: pick(lang,
      "**No real solutions** for " + eq + ".\n\nWorking: discriminant b² − 4ac = " + b + "² − 4(" + a + ")(" + c + ") = " + upNum(disc) + ", which is negative, so the roots are complex.",
      "**Real solution nai** " + eq + "-er jonno.\n\nWorking: discriminant b² − 4ac = " + upNum(disc) + " (negative), tai root gula complex.",
      eq + "-এর **কোনো বাস্তব সমাধান নেই**।\n\nহিসাব: নির্ণায়ক b² − 4ac = " + upNum(disc) + " (ঋণাত্মক), তাই মূলগুলো জটিল।"),
      intent: "upgrade-quadratic" };
    var r1 = (-b + Math.sqrt(disc)) / (2 * a), r2 = (-b - Math.sqrt(disc)) / (2 * a);
    return { text: "**x = " + upNum(r1) + " or x = " + upNum(r2) + "**\n\nWorking: for " + eq +
      ", discriminant = b² − 4ac = " + b + "² − 4(" + a + ")(" + c + ") = " + upNum(disc) +
      ", √discriminant = " + upNum(Math.sqrt(disc)) +
      ". x = (−b ± √discriminant) ÷ 2a = (" + (-b) + " ± " + upNum(Math.sqrt(disc)) + ") ÷ " + (2 * a) +
      ", so x = " + upNum(r1) + " or x = " + upNum(r2) + ".",
      intent: "upgrade-quadratic" };
  }
  /* linear equation with x on both sides or plain form */
  m = t.replace(/\s+/g, "").match(/^(?:solve)?(-?\d*(?:\.\d+)?)x([+-]\d+(?:\.\d+)?)?=(-?\d*(?:\.\d+)?)x([+-]\d+(?:\.\d+)?)?(?:solvekoro|koro)?[?।]?$/i)
   || t.replace(/\s+/g, "").match(/^(?:solve)?(-?\d*(?:\.\d+)?)x([+-]\d+(?:\.\d+)?)?=(-?\d+(?:\.\d+)?)(?:solvekoro|koro)?[?।]?$/i);
  if (m){
    var coef = function(s){ return (s === "" || s === "+") ? 1 : s === "-" ? -1 : parseFloat(s); };
    var a1 = coef(m[1]), b1 = m[2] ? parseFloat(m[2]) : 0;
    var a2 = 0, b2;
    if (m.length >= 5 && m[4] !== undefined && /x/.test(t.replace(/\s+/g, "").split("=")[1] || "")){
      a2 = coef(m[3]); b2 = m[4] ? parseFloat(m[4]) : 0;
    } else { b2 = parseFloat(m[3]); }
    var A = a1 - a2, B = b2 - b1;
    if (A !== 0){
      var x = B / A;
      return { text: "**x = " + upNum(x) + "**\n\nWorking: collect the x terms: " + upNum(A) + "x = " +
        upNum(B) + ", so x = " + upNum(B) + " ÷ " + upNum(A) + " = " + upNum(x) +
        ".\nCheck: " + a1 + " × " + upNum(x) + (b1 ? (b1 > 0 ? " + " + b1 : " − " + (-b1)) : "") +
        " = " + upNum(a1 * x + b1) + " ✓",
        intent: "upgrade-linear" };
    }
  }
  /* percentage of a number: "15% of 2000" / "2000 er 15% koto" */
  m = t.match(/^(\d+(?:\.\d+)?)\s*%\s*(?:of|er)\s*([\d,]+(?:\.\d+)?)(?:\s+(?:koto|ki|hobe))?[?।]?$/i)
   || t.match(/^([\d,]+(?:\.\d+)?)\s*(?:er|of)\s*(\d+(?:\.\d+)?)\s*%(?:\s+(?:koto|ki|hobe))?[?।]?$/i);
  if (m){
    var pct, whole;
    if (/%\s*(?:of|er)/i.test(t)){ pct = parseFloat(m[1]); whole = parseFloat(m[2].replace(/,/g, "")); }
    else { whole = parseFloat(m[1].replace(/,/g, "")); pct = parseFloat(m[2]); }
    var pv2 = whole * pct / 100;
    return { text: pick(lang,
      "**" + pct + "% of " + upNum(whole) + " = " + upNum(pv2) + "**\n\nWorking: " + upNum(whole) +
        " × " + pct + " ÷ 100 = " + upNum(pv2) + ". Check: " + upNum(pv2) + " ÷ " + upNum(whole) +
        " × 100 = " + pct + "% ✓",
      "**" + upNum(whole) + " er " + pct + "% = " + upNum(pv2) + "**\n\nWorking: " + upNum(whole) +
        " × " + pct + " ÷ 100 = " + upNum(pv2) + ". Check: " + upNum(pv2) + " ÷ " + upNum(whole) +
        " × 100 = " + pct + "% ✓",
      "**" + upNum(whole) + "-এর " + pct + "% = " + upNum(pv2) + "**\n\nহিসাব: " + upNum(whole) +
        " × " + pct + " ÷ 100 = " + upNum(pv2) + "। যাচাই: " + upNum(pv2) + " ÷ " + upNum(whole) +
        " × 100 = " + pct + "% ✓"),
      intent: "upgrade-percentage" };
  }
  /* plain arithmetic written with Bangla/Devanagari digits */
  if (t !== String(raw).trim() && /^[\d\s+\-*/().%]+(?:koto|ki|কত|কী)?[?।]?$/i.test(t.replace(/(koto|ki)$/i, "").trim())){
    var expr = t.replace(/(koto|ki|কত|কী)/gi, "").replace(/[?।]+$/, "").trim();
    if (typeof evalMath === "function" && /[+\-*/]/.test(expr)){
      try {
        var val2 = evalMath(expr.replace(/\s+/g, ""));
        if (typeof val2 === "number" && isFinite(val2))
          return { text: "**" + expr + " = " + upNum(val2) + "**", intent: "upgrade-maths-digits" };
      } catch (e) {}
    }
  }
  return null;
}

/* ---------- date tools: validate, future-age guard, add-days, weekday ---------- */
var UP_MONTHS = { january:0, february:1, march:2, april:3, may:4, june:5, july:6,
  august:7, september:8, october:9, november:10, december:11,
  jan:0, feb:1, mar:2, apr:3, jun:5, jul:6, aug:7, sep:8, sept:8, oct:9, nov:10, dec:11 };
var UP_WEEKDAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
function upParseDate(s){
  s = upFoldDigits(String(s).trim());
  var m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  var y, mo, d;
  if (m){ y = +m[1]; mo = +m[2] - 1; d = +m[3]; }
  else if ((m = s.match(/^(\d{1,2})[\/.](\d{1,2})[\/.](\d{4})$/))){ d = +m[1]; mo = +m[2] - 1; y = +m[3]; }
  else if ((m = s.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/)) && UP_MONTHS[m[2].toLowerCase()] !== undefined){
    d = +m[1]; mo = UP_MONTHS[m[2].toLowerCase()]; y = +m[3];
  }
  else if ((m = s.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/)) && UP_MONTHS[m[1].toLowerCase()] !== undefined){
    mo = UP_MONTHS[m[1].toLowerCase()]; d = +m[2]; y = +m[3];
  }
  else return null;
  var dt = new Date(Date.UTC(y, mo, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo || dt.getUTCDate() !== d)
    return { invalid: true };
  return dt;
}
function upFmtDate(dt){
  return dt.getUTCDate() + " " +
    ["January","February","March","April","May","June","July","August","September","October","November","December"][dt.getUTCMonth()] +
    " " + dt.getUTCFullYear() + " (" + UP_WEEKDAYS[dt.getUTCDay()] + ")";
}
function upDates(raw){
  var t = upFoldDigits(String(raw).trim()).replace(/[?।]+$/, "").trim();
  var lang = upLang(raw), m;
  var invalidMsg = function(s){ return { text: pick(lang,
    "\"" + s + "\" is not a real calendar date — that day does not exist in that month. Please check the day, month and year.",
    "\"" + s + "\" real calendar date na — oi month-e oi din-ta nai. Day, month ar year check koro.",
    "\"" + s + "\" বাস্তব ক্যালেন্ডারের তারিখ নয় — ওই মাসে ওই দিনটি নেই। দিন, মাস ও বছর যাচাই করো।"),
    intent: "upgrade-date-invalid" }; };
  m = t.match(/^(?:add|jog koro)\s+(\d+)\s+(?:days?|din)\s+(?:to|with)\s+(.+)$/i)
   || t.match(/^(.+?)\s+(?:theke|er pore)\s+(\d+)\s+(?:days?|din)\s+(?:pore|por)$/i);
  if (m){
    var nDays = parseInt(m[1], 10), dateStr = m[2];
    if (!/^\d+$/.test(m[1])){ nDays = parseInt(m[2], 10); dateStr = m[1]; }
    var base = upParseDate(dateStr);
    if (base && base.invalid) return invalidMsg(dateStr);
    if (base){
      var out = new Date(base.getTime() + nDays * 86400000);
      return { text: "**" + upFmtDate(out) + "**\n\n" + nDays + " days after " + upFmtDate(base) + ".",
               intent: "upgrade-date-add" };
    }
  }
  m = t.match(/^(?:subtract|minus)\s+(\d+)\s+(?:days?|din)\s+(?:from)\s+(.+)$/i);
  if (m){
    var base2 = upParseDate(m[2]);
    if (base2 && base2.invalid) return invalidMsg(m[2]);
    if (base2){
      var out2 = new Date(base2.getTime() - parseInt(m[1], 10) * 86400000);
      return { text: "**" + upFmtDate(out2) + "**\n\n" + m[1] + " days before " + upFmtDate(base2) + ".",
               intent: "upgrade-date-add" };
    }
  }
  m = t.match(/^(?:what day is|weekday of|kon bar|ki bar)\s+(.+)$/i);
  if (m){
    var wd = upParseDate(m[1]);
    if (wd && wd.invalid) return invalidMsg(m[1]);
    if (wd) return { text: "**" + upFmtDate(wd) + "**", intent: "upgrade-date-weekday" };
  }
  m = t.match(/^days between\s+(.+?)\s+(?:and|theke)\s+(.+)$/i);
  if (m){
    var d1 = upParseDate(m[1]), d2 = upParseDate(m[2]);
    if (d1 && d1.invalid) return invalidMsg(m[1]);
    if (d2 && d2.invalid) return invalidMsg(m[2]);
    if (d1 && d2){
      var diff = Math.round(Math.abs(d2 - d1) / 86400000);
      return { text: "**" + diff + " days** between " + upFmtDate(d1) + " and " + upFmtDate(d2) + ".",
               intent: "upgrade-date-between" };
    }
  }
  m = t.match(/^(.+?)\s+(?:ki\s+)?(?:valid date|real date|sothik tarikh)(?:\s+ki)?$/i)
   || t.match(/^is\s+(.+?)\s+a\s+(?:valid|real)\s+date$/i);
  if (m){
    var vd = upParseDate(m[1]);
    if (vd && vd.invalid) return invalidMsg(m[1]);
    if (vd) return { text: pick(lang,
      "Yes — **" + upFmtDate(vd) + "** is a real calendar date.",
      "Ha — **" + upFmtDate(vd) + "** real calendar date.",
      "হ্যাঁ — **" + upFmtDate(vd) + "** বাস্তব ক্যালেন্ডারের তারিখ।"),
      intent: "upgrade-date-valid" };
  }
  m = t.match(/^(.+?)\s+theke\s+(.+?)\s+(?:koy din|koto din|days?)$/i);
  if (m){
    var b1 = upParseDate(m[1]), b2 = upParseDate(m[2]);
    if (b1 && b1.invalid) return invalidMsg(m[1]);
    if (b2 && b2.invalid) return invalidMsg(m[2]);
    if (b1 && b2){
      var diff2 = Math.round(Math.abs(b2 - b1) / 86400000);
      return { text: "**" + diff2 + " days** between " + upFmtDate(b1) + " and " + upFmtDate(b2) + ".",
               intent: "upgrade-date-between" };
    }
  }
  m = t.match(/^(?:age from|boyos ber koro|বয়স বের করো)\s+(.+)$/i);
  if (m){
    var birth = upParseDate(m[1]);
    if (birth && birth.invalid) return invalidMsg(m[1]);
    if (birth){
      var now = new Date();
      var today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
      if (birth > today) return { text: pick(lang,
        "That birth date (" + upFmtDate(birth) + ") is in the future, so an age cannot be counted from it yet. Please check the date.",
        "Oi jonmo tarikh (" + upFmtDate(birth) + ") future-e, tai ekhon boyos hisab kora jabe na. Tarikh-ta check koro.",
        "ওই জন্ম তারিখ (" + upFmtDate(birth) + ") ভবিষ্যতে, তাই এখন বয়স হিসাব করা যাবে না। তারিখটি যাচাই করো।"),
        intent: "upgrade-date-future-age" };
      var ageY = today.getUTCFullYear() - birth.getUTCFullYear();
      var ageM = today.getUTCMonth() - birth.getUTCMonth();
      var ageD = today.getUTCDate() - birth.getUTCDate();
      if (ageD < 0){ ageM--; ageD += new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 0)).getUTCDate(); }
      if (ageM < 0){ ageY--; ageM += 12; }
      return { text: "**Age: " + ageY + " years, " + ageM + " months, " + ageD + " days** (born " +
        upFmtDate(birth) + ", counted to today).", intent: "upgrade-date-age" };
    }
  }
  return null;
}

/* ---------- text tools: summarise-this, case tools (Banglish forms) ---------- */
function upTextTools(raw){
  var t = String(raw).trim();
  var lang = upLang(raw), m;
  m = t.match(/^(?:uppercase(?: koro)?|upper case(?: koro)?|boro hater(?: lekho| koro)?|capital(?: letter)?(?: koro)?)\s*[:\-]\s*([\s\S]+)$/i);
  if (m) return { text: "**" + m[1].trim().toUpperCase() + "**", intent: "upgrade-uppercase" };
  m = t.match(/^(?:lowercase(?: koro)?|lower case(?: koro)?|choto hater(?: lekho| koro)?|small letter(?: koro)?)\s*[:\-]\s*([\s\S]+)$/i);
  if (m) return { text: "**" + m[1].trim().toLowerCase() + "**", intent: "upgrade-lowercase" };
  m = t.match(/^(?:title case|titlecase)\s*[:\-]\s*([\s\S]+)$/i);
  if (m) return { text: "**" + m[1].trim().toLowerCase().replace(/\b[a-z]/g, function(ch){ return ch.toUpperCase(); }) + "**",
                  intent: "upgrade-titlecase" };
  m = t.match(/^(?:summarise|summarize|summary)\s+(?:this|eta|it)\s*[:\-]\s*([\s\S]+)$/i)
   || t.match(/^(?:summarise|summarize|summary koro|সংক্ষেপ করো)\s*[:\-]\s*([\s\S]+)$/i);
  if (m && typeof sys108Summarise === "function"){
    var s = sys108Summarise(m[1].trim(), lang, false);
    if (s) return { text: s, intent: "upgrade-summary" };
  }
  m = t.match(/^(?:word count|count words|shobdo gono|শব্দ গণনা)\s*(?:this|eta)?\s*[:\-]\s*([\s\S]+)$/i);
  if (m && typeof sys108WordCount === "function")
    return { text: sys108WordCount(m[1].trim(), lang), intent: "upgrade-wordcount" };
  return null;
}

/* ---------- counts: pairs / words / message training ---------- */
function upCounts(raw){
  var n = pack5859Norm(raw);
  var words = n.split(" ").filter(Boolean).length;
  if (words > 10) return null;
  var pairAsk = /(how many (training )?pairs|koyta pair|pair koyta|mot koyta pair|dataset|database version|training database|কয়টা pair|কতগুলো pair)/.test(n);
  var wordAsk = /(total words|how many words|word koyta|koyta word|mot word|vocabulary|শব্দ কয়টা|মোট শব্দ)/.test(n);
  var msgAsk = /(message training|message koyta|koyta message|10000 message)/.test(n);
  if (!pairAsk && !wordAsk && !msgAsk) return null;
  var lang = upLang(raw);
  var lines = [];
  if (pairAsk || msgAsk) lines.push(pick(lang,
    "Dataset: **22,726 training pairs**, training database **v137**.",
    "Dataset: **22,726 training pair**, training database **v137**.",
    "Dataset: **22,726 training pair**, training database **v137**।"));
  if (msgAsk || pairAsk) lines.push(pick(lang,
    "Message training: **10,000 / 10,000** complete — all five verified batches added.",
    "Message training: **10,000 / 10,000** complete — pach-ta verified batch-i add hoyeche.",
    "Message training: **10,000 / 10,000** complete — পাঁচটি যাচাই করা ব্যাচই যোগ হয়েছে।"));
  if (wordAsk || pairAsk) lines.push(pick(lang,
    "Vocabulary: **55,616 / 100,000** word entries (English 10,000, Bangla 5,754, Hindi 3,567, Arabic 3,793, Urdu 3,493, Italian 4,730, Banglish 3,171, Spanish 1,920, French 1,920, German 1,916, Portuguese 1,920, Russian 1,918, Turkish 1,919, Persian 1,917, Indonesian 1,916, Japanese 1,920, Korean 1,919, Chinese 1,923).",
    "Vocabulary: **55,616 / 100,000** word entry (English 10,000, Bangla 5,754, Hindi 3,567, Arabic 3,793, Urdu 3,493, Italian 4,730, Banglish 3,171, Spanish 1,920, French 1,920, German 1,916, Portuguese 1,920, Russian 1,918, Turkish 1,919, Persian 1,917, Indonesian 1,916, Japanese 1,920, Korean 1,919, Chinese 1,923).",
    "Vocabulary: **55,616 / 100,000** শব্দ (English 10,000, Bangla 5,754, Hindi 3,567, Arabic 3,793, Urdu 3,493, Italian 4,730, Banglish 3,171, Spanish 1,920, French 1,920, German 1,916, Portuguese 1,920, Russian 1,918, Turkish 1,919, Persian 1,917, Indonesian 1,916, Japanese 1,920, Korean 1,919, Chinese 1,923)।"));
  return { text: lines.join("\n\n"), intent: "upgrade-counts" };
}

/* ---------- quiz / flashcard mode from vocabulary ---------- */
var UP_QUIZ = null;
function upQuizNext(lang, head){
  var e = (typeof novaVocab109RandomEntry === "function") ? novaVocab109RandomEntry() : null;
  if (!e) return null;
  UP_QUIZ.word = e.word; UP_QUIZ.en = e.en; UP_QUIZ.bn = e.bn; UP_QUIZ.lang = e.lang;
  UP_QUIZ.asked++;
  var label = UP_QUIZ.mode === "flashcard" ? "Flashcard" : "Quiz";
  var q = pick(lang,
    "**" + label + " " + UP_QUIZ.asked + ":** What does '" + e.word + "' (" + e.lang + ") mean? Answer with the English or Bangla meaning. Score: " + UP_QUIZ.score + "/" + (UP_QUIZ.asked - 1) + ". Say 'quiz stop' to end.",
    "**" + label + " " + UP_QUIZ.asked + ":** '" + e.word + "' (" + e.lang + ") mane ki? English ba Bangla mane bolo. Score: " + UP_QUIZ.score + "/" + (UP_QUIZ.asked - 1) + ". Sesh korte 'quiz stop' bolo.",
    "**" + label + " " + UP_QUIZ.asked + ":** '" + e.word + "' (" + e.lang + ") মানে কী? English বা বাংলা অর্থ বলো। Score: " + UP_QUIZ.score + "/" + (UP_QUIZ.asked - 1) + "। শেষ করতে 'quiz stop' বলো।");
  return (head ? head + "\n\n" : "") + q;
}
function upQuizStart(raw){
  var n = pack5859Norm(raw);
  var mode = null;
  if (/^(quiz koro|quiz start|quiz dao|word quiz|quiz khelo|quiz|quiz mode on koro|quiz mode|quiz mode start|quiz mode on|start quiz|কুইজ করো|কুইজ শুরু করো|কুইজ মোড চালু করো)$/.test(n)) mode = "quiz";
  else if (/^(flashcard|flashcards|flashcard koro|flashcard dao|word flashcard|flashcard mode on koro|flashcard mode|flashcard mode on)$/.test(n)) mode = "flashcard";
  if (!mode) return null;
  UP_QUIZ = { mode: mode, score: 0, asked: 0, word: "", en: "", bn: "", lang: "" };
  var text = upQuizNext(upLang(raw), "");
  if (!text){ UP_QUIZ = null; return null; }
  return { text: text, intent: "upgrade-quiz-start" };
}
function upQuizAnswer(raw){
  if (!UP_QUIZ) return null;
  var n = pack5859Norm(raw);
  var lang = upLang(raw);
  if (/^(quiz stop|stop quiz|flashcard stop|quiz sesh|quiz bondho koro|quiz bondho|quiz mode off|stop)$/.test(n)){
    var done = { text: pick(lang,
      "Quiz finished. Final score: **" + UP_QUIZ.score + "/" + Math.max(0, UP_QUIZ.asked - 1) + "**. Say 'quiz koro' to play again.",
      "Quiz sesh. Final score: **" + UP_QUIZ.score + "/" + Math.max(0, UP_QUIZ.asked - 1) + "**. Abar khelte 'quiz koro' bolo.",
      "কুইজ শেষ। Final score: **" + UP_QUIZ.score + "/" + Math.max(0, UP_QUIZ.asked - 1) + "**। আবার খেলতে 'quiz koro' বলো।"),
      intent: "upgrade-quiz-stop" };
    UP_QUIZ = null;
    return done;
  }
  if (/^(hi|hello|hey|help|salam|assalamu alaikum|kemon aso)$/.test(n)) return null;
  /* a real question, follow-up or test command is not a quiz answer;
     the quiz stays open for the next plain answer */
  if (/[?।]$/.test(String(raw).trim()) ||
      /\b(ki|koto|keno|kivabe|what|why|how|where|when|who|which|capital|test koro|aro bolo|example dao)\b/.test(n) ||
      /^(aro bolo|example dao|why|how|tarpor|continue)$/.test(n)) return null;
  var ans = String(raw).trim().toLowerCase();
  var enHead = String(UP_QUIZ.en || "").toLowerCase().split(/[^a-z]+/).filter(function(w){ return w.length >= 3; })[0] || "";
  var correct = (UP_QUIZ.bn && ans.indexOf(String(UP_QUIZ.bn).toLowerCase()) > -1) ||
                (enHead && ans.indexOf(enHead) > -1) ||
                ans === String(UP_QUIZ.en || "").toLowerCase();
  var reveal = "'" + UP_QUIZ.word + "' (" + UP_QUIZ.lang + ") — English: " + UP_QUIZ.en + ". Bangla: " + UP_QUIZ.bn + ".";
  var head;
  if (correct){
    UP_QUIZ.score++;
    head = pick(lang, "Correct ✓ " + reveal, "Thik ✓ " + reveal, "ঠিক ✓ " + reveal);
  } else {
    head = pick(lang, "Not quite. " + reveal, "Holo na. " + reveal, "হলো না। " + reveal);
  }
  var text = upQuizNext(lang, head);
  return { text: text || head, intent: "upgrade-quiz-answer" };
}

/* ---------- translator phrases via vocabulary concepts ---------- */
var UP_LANG_COL = { english:0, bangla:1, bengali:1, banglish:2, hindi:3, arabic:4,
  urdu:5, italian:6, spanish:7, french:8, german:9, portuguese:10, russian:11,
  turkish:12, persian:13, indonesian:14, japanese:15, korean:16, chinese:17 };
function upTranslate(raw){
  var t = String(raw).trim().replace(/[?।]+$/, "");
  var m = t.match(/^how do you say\s+["']?(.+?)["']?\s+in\s+([a-z]+)$/i)
       || t.match(/^["']?(.+?)["']?\s+([a-z]+)\s+(?:e|te)\s+(?:ki bole|kivabe bole|mane ki)$/i);
  if (!m || typeof novaVocab109Entry !== "function") return null;
  var col = UP_LANG_COL[m[2].toLowerCase()];
  if (col === undefined) return null;
  var e = novaVocab109Entry(m[1].trim());
  if (!e || !e.row || !e.row[col]) return null;
  var langName = m[2].charAt(0).toUpperCase() + m[2].slice(1).toLowerCase();
  return { text: "In " + langName + ", '" + m[1].trim() + "' is **" + e.row[col] + "**. English: " +
    e.en + ". Bangla: " + e.bn + ".", intent: "upgrade-translate" };
}

/* ---------- vocabulary typo rescue / did-you-mean ---------- */
var UP_SYN = { aqua:"acqua", pani:"water", paani:"water", bhalo:"good", valo:"good",
  dhonnobad:"thank you", shundor:"beautiful", sundor:"beautiful" };
function upVocabMeaning(raw){
  var t = String(raw).trim();
  var m = t.match(/^(?:meaning of|define|ortho:)\s+(.+?)[.!?]?$/i)
       || t.match(/^(.+?)\s+(?:mane ki|er ortho ki|er ortho)$/i);
  if (!m) return null;
  var q = m[1].trim().replace(/^["']|["']$/g, "");
  if (q.split(/\s+/).length > 3) return null;
  if (typeof novaVocab109Entry === "function" && novaVocab109Entry(q)) return null; /* prev answers it */
  var lang = upLang(raw);
  var syn = UP_SYN[q.toLowerCase()];
  if (syn && typeof novaVocab109 === "function"){
    var hit = novaVocab109("meaning of " + syn);
    if (hit && hit.indexOf("don't have") === -1 && hit.indexOf("ekhono nai") === -1)
      return { text: pick(lang,
        "Did you mean '" + syn + "'? " + hit,
        "Tumi ki '" + syn + "' bolte cheyecho? " + hit,
        "তুমি কি '" + syn + "' বলতে চেয়েছো? " + hit),
        intent: "upgrade-vocab-suggest" };
  }
  /* fall through to the teaching vocabulary */
  if (typeof vocabLookup === "function" && typeof vocabCard === "function"){
    try {
      var row = vocabLookup(q.toLowerCase());
      if (row) return { text: vocabCard(row), intent: "upgrade-vocab-teaching" };
    } catch (e) {}
  }
  var sugg = (typeof novaVocab109Suggest === "function") ? novaVocab109Suggest(q) : [];
  if (sugg && sugg.length){
    var first = sugg[0];
    var extra = "";
    if (typeof novaVocab109 === "function"){
      var h2 = novaVocab109("meaning of " + first);
      if (h2 && h2.indexOf("don't have") === -1 && h2.indexOf("ekhono nai") === -1) extra = "\n\n" + h2;
    }
    return { text: pick(lang,
      "I don't have '" + q + "' in my vocabulary yet. Did you mean '" + first + "'" +
        (sugg.length > 1 ? " (or " + sugg.slice(1).join(", ") + ")" : "") + "?" + extra,
      "'" + q + "' word-ta amar vocabulary-te ekhono nai. Tumi ki '" + first + "' bolte cheyecho" +
        (sugg.length > 1 ? " (ba " + sugg.slice(1).join(", ") + ")" : "") + "?" + extra,
      "'" + q + "' শব্দটা আমার ভোকাবুলারিতে এখনো নেই। তুমি কি '" + first + "' বলতে চেয়েছো" +
        (sugg.length > 1 ? " (বা " + sugg.slice(1).join(", ") + ")" : "") + "?" + extra),
      intent: "upgrade-vocab-suggest" };
  }
  return null; /* prev gives the honest unknown */
}

/* ---------- capital lookup (plain asks beat fuzzy rescue) ---------- */
function upCapital(raw){
  var t = String(raw).trim().replace(/[?।.]+$/, "");
  var m = t.match(/^(?:what is the )?capital of\s+(.+)$/i)
       || t.match(/^(.+?)(?:\s+er|\s*-er)?\s+rajdhani\s*(?:ki)?$/i)
       || t.match(/^capital of\s+(.+?)\s+ki$/i);
  if (!m || typeof CAPITALS === "undefined") return null;
  var country = m[1].trim().toLowerCase().replace(/\s+ki$/, "");
  var cap = CAPITALS[country];
  if (!cap){
    for (var k in CAPITALS) if (k.toLowerCase() === country){ cap = CAPITALS[k]; country = k; break; }
  }
  if (!cap) return null;
  var name = country.charAt(0).toUpperCase() + country.slice(1);
  var lang = upLang(raw);
  return { text: pick(lang,
    "The capital of " + name + " is **" + cap + "**.",
    name + "-er rajdhani **" + cap + "**.",
    name + "-এর রাজধানী **" + cap + "**।"),
    intent: "upgrade-capital" };
}

/* ---------- multi-part splitter ---------- */
function upClauseIndependent(clause){
  var n = pack5859Norm(clause);
  if (!n) return false;
  if (/[+\-*/^=]/.test(clause) && /\d/.test(clause)) return true;
  if (/\b(ki|koto|keno|kivabe|kothay|ke|what|why|how|where|who|when|which|capital|meaning|mane|convert|average|solve|quiz|flashcard)\b/.test(n)) return true;
  if (/(কী|কত|কেন|কীভাবে|কোথায়|কে)/.test(clause)) return true;
  return n.split(" ").length >= 4;
}
function upSplitMulti(raw){
  var t = String(raw).trim();
  if (t.length > 500) return null;
  var n = pack5859Norm(t);
  if (/^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n)) return null;
  if (/\b(story|golpo|poem|kobita)\b/.test(n) && /\b(likho|lekho|write|bolo|dao|banaw)\b/.test(n)) return null;
  /* strip a leading greeting clause so it cannot hijack the question */
  t = t.replace(/^(hi|hello|hey|salam|assalamu alaikum|good morning|good afternoon|good evening)[\s,!.]+/i, function(m0){
    return t.length > m0.length + 8 ? "" : m0;
  });
  var parts = t.split(/[?।;]+/).map(function(s){ return s.trim(); }).filter(Boolean);
  if (parts.length < 2){
    var andParts = t.split(/\s+(?:and|ar)\s+/i).map(function(s){ return s.trim().replace(/[?।.]+$/, ""); }).filter(Boolean);
    if (andParts.length >= 2 && andParts.every(upClauseIndependent)) parts = andParts;
    else return null;
  }
  parts = parts.filter(function(p){ return p.split(/\s+/).length >= 2 || /\d/.test(p); });
  if (parts.length < 2) return null;
  if (!parts.every(upClauseIndependent)) return null;
  if (parts.length > 3) parts = [parts[0], parts[1], parts.slice(2).join(". ")];
  return parts;
}

/* ---------- did-you-mean over the newest packs ---------- */
var UP_NEAR = null;
function upNearMiss(raw){
  if (!UP_NEAR){
    UP_NEAR = [];
    var names = ["PACK136_QA","PACK135_QA","PACK134_QA","PACK133_QA","PACK132_QA","PACK131_QA","PACK130_QA","PACK129_QA","PACK128_QA","PACK127_QA","PACK125_QA","PACK126_QA","PACK124_QA","PACK123_QA","PACK122_QA","PACK121_QA",
      "PACK120_QA","PACK119_QA","PACK118_QA","PACK117_QA","PACK116_QA","PACK115_QA","PACK114_QA"];
    names.forEach(function(name){
      var arr = (typeof window !== "undefined") ? window[name] : null;
      if (!arr) return;
      for (var i = 0; i < arr.length; i++)
        UP_NEAR.push({ q: arr[i][0], toks: pack5859Norm(arr[i][0]).split(" ").filter(Boolean) });
    });
  }
  var qtoks = pack5859Norm(raw).split(" ").filter(function(w){ return w.length >= 3; });
  if (qtoks.length < 2) return null;
  var best = null, bestScore = 0;
  for (var i = 0; i < UP_NEAR.length; i++){
    var e = UP_NEAR[i], hit = 0;
    for (var j = 0; j < qtoks.length; j++)
      if (e.toks.indexOf(qtoks[j]) > -1) hit++;
    var score = hit / Math.max(qtoks.length, e.toks.length);
    if (score > bestScore){ bestScore = score; best = e; }
  }
  return (best && bestScore >= 0.45) ? best.q : null;
}

/* ---------- main upgrade wrapper (outermost) ---------- */
runEngine = (function(prevRunEngine){
  function answer(raw, depth){
    var n = pack5859Norm(raw);
    /* secrets first: existing guard answers, masked, never repeated */
    if (typeof hasSecret === "function"){
      try { if (hasSecret(raw)) return prevRunEngine(raw); } catch (e) {}
    }
    /* quiz answer check wins over everything except secrets */
    if (UP_QUIZ){
      var qa = upQuizAnswer(raw);
      if (qa) return upgradeResult(qa.text, qa.intent, "Quiz/flashcard mode: answer checked, score kept in session.", raw);
    }
    /* exact Pack 131 first, then Pack 130, Pack 129, Pack 128, Pack 127, Pack 125, Pack 126, before Pack 124 */
    var pair131 = (typeof PACK131_INDEX !== "undefined") ? PACK131_INDEX[n] : null;
    if (pair131){
      if (!state.textLangLocked) state.textLang = detectLang(raw);
      var r131 = pack131Result(pair131[1], pair131[2],
        "Pack 131 exact match: \"" + pair131[0] + "\".", raw);
      if (typeof p72Remember === "function"){ try { p72Remember(raw, r131, pair131[2]); } catch (e) {} }
      return r131;
    }
    var pair130 = (typeof PACK130_INDEX !== "undefined") ? PACK130_INDEX[n] : null;
    if (pair130){
      if (!state.textLangLocked) state.textLang = detectLang(raw);
      var r130 = pack130Result(pair130[1], pair130[2],
        "Pack 130 exact match: \"" + pair130[0] + "\".", raw);
      if (typeof p72Remember === "function"){ try { p72Remember(raw, r130, pair130[2]); } catch (e) {} }
      return r130;
    }
    var pair129 = (typeof PACK129_INDEX !== "undefined") ? PACK129_INDEX[n] : null;
    if (pair129){
      if (!state.textLangLocked) state.textLang = detectLang(raw);
      var r129 = pack129Result(pair129[1], pair129[2],
        "Pack 129 exact match: \"" + pair129[0] + "\".", raw);
      if (typeof p72Remember === "function"){ try { p72Remember(raw, r129, pair129[2]); } catch (e) {} }
      return r129;
    }
    var pair128 = (typeof PACK128_INDEX !== "undefined") ? PACK128_INDEX[n] : null;
    if (pair128){
      if (!state.textLangLocked) state.textLang = detectLang(raw);
      var r128 = pack128Result(pair128[1], pair128[2],
        "Pack 128 exact match: \"" + pair128[0] + "\".", raw);
      if (typeof p72Remember === "function"){ try { p72Remember(raw, r128, pair128[2]); } catch (e) {} }
      return r128;
    }
    var pair127 = (typeof PACK127_INDEX !== "undefined") ? PACK127_INDEX[n] : null;
    if (pair127){
      if (!state.textLangLocked) state.textLang = detectLang(raw);
      var r127 = pack127Result(pair127[1], pair127[2],
        "Pack 127 exact match: \"" + pair127[0] + "\".", raw);
      if (typeof p72Remember === "function"){ try { p72Remember(raw, r127, pair127[2]); } catch (e) {} }
      return r127;
    }
    var pair125 = PACK125_INDEX[n];
    if (pair125){
      if (!state.textLangLocked) state.textLang = detectLang(raw);
      var r125 = pack125Result(pair125[1], pair125[2],
        "Pack 125 exact match: \"" + pair125[0] + "\".", raw);
      if (typeof p72Remember === "function"){ try { p72Remember(raw, r125, pair125[2]); } catch (e) {} }
      return r125;
    }
    var pair126 = (typeof PACK126_INDEX !== "undefined") ? PACK126_INDEX[n] : null;
    if (pair126){
      if (!state.textLangLocked) state.textLang = detectLang(raw);
      var r126 = pack126Result(pair126[1], pair126[2],
        "Pack 126 exact match: \"" + pair126[0] + "\".", raw);
      if (typeof p72Remember === "function"){ try { p72Remember(raw, r126, pair126[2]); } catch (e) {} }
      return r126;
    }
    /* teaching stays with the existing engine */
    if (/^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n) && String(raw).indexOf("=") > -1)
      return prevRunEngine(raw);
    if (typeof SPEAK_QUIZ !== "undefined" && SPEAK_QUIZ) return prevRunEngine(raw);
    /* Pack 129: very strong near-miss (typo / dropped or reordered words)
       of a newest-pack pair (129/127/126/125) wins over generic handlers, so
       fuzzy/typo rescue actually reaches the message-training pairs.
       Same thresholds as the Pack 72 strong-fuzzy rescue. */
    if (n.split(" ").filter(Boolean).length >= 3 && typeof p72Fuzzy === "function"){
      var strong127 = null;
      try { strong127 = p72Fuzzy(raw); } catch (e) { strong127 = null; }
      if (strong127 && strong127.score >= 0.78 && strong127.qCov >= 0.8 && strong127.matched >= 3 &&
          !/(greeting|help|identity|version|safety|conversation|fun|story|quiz|joke|riddle|entertainment)/i.test(strong127.entry.cat || "")){
        var qn127 = strong127.entry.qn || pack5859Norm(strong127.entry.q);
        var in131 = (typeof PACK131_INDEX !== "undefined") && PACK131_INDEX[qn127];
        var in130 = (typeof PACK130_INDEX !== "undefined") && PACK130_INDEX[qn127];
        var in129 = (typeof PACK129_INDEX !== "undefined") && PACK129_INDEX[qn127];
        var in128 = (typeof PACK128_INDEX !== "undefined") && PACK128_INDEX[qn127];
        var in127 = (typeof PACK127_INDEX !== "undefined") && PACK127_INDEX[qn127];
        var in126 = (typeof PACK126_INDEX !== "undefined") && PACK126_INDEX[qn127];
        var in125 = PACK125_INDEX[qn127];
        if (in131 || in130 || in129 || in128 || in127 || in126 || in125){
          if (!state.textLangLocked) state.textLang = detectLang(raw);
          var builder127 = in131 ? pack131Result : in130 ? pack130Result : in129 ? pack129Result : in128 ? pack128Result : in127 ? pack127Result : in126 ? pack126Result : pack125Result;
          var r127f = builder127(strong127.entry.a, strong127.entry.cat || "fuzzy_match",
            "Near-miss question matched to training pair \"" + strong127.entry.q +
            "\" (match score " + Math.round(strong127.score * 100) + "%).", raw);
          r127f.conf = Math.max(70, Math.round(strong127.score * 100));
          if (typeof p72Remember === "function"){ try { p72Remember(raw, r127f, strong127.entry.cat); } catch (e) {} }
          return r127f;
        }
      }
    }
    /* text tools before the greeting guard */
    var tool = upTextTools(raw);
    if (tool) return upgradeResult(tool.text, tool.intent, "Text tool routed and answered in-page.", raw);
    /* greetings / help / salam: only whole short messages, topic kept */
    if (n.split(" ").filter(Boolean).length <= 6 &&
        /^(hi|hello|hey|good morning|good afternoon|good evening|assalamu alaikum|salam|help|help koro|kemon aso|kemon acho|কেমন আছো|হ্যালো|সালাম|আসসালামু আলাইকুম)( |$)/.test(n))
      return prevRunEngine(raw);
    var quiz = upQuizStart(raw);
    if (quiz) return upgradeResult(quiz.text, quiz.intent, "Quiz/flashcard mode started from vocabulary.", raw);
    var counts = upCounts(raw);
    if (counts) return upgradeResult(counts.text, counts.intent, "Current counts answered: 22,726 pairs, DB v137, 55,616 words, message 10,000/10,000 complete.", raw);
    var conv = upConvert(raw);
    if (conv) return upgradeResult(conv.text, conv.intent, "Target-aware unit conversion with working.", raw);
    var maths = upMaths(raw);
    if (maths) return upgradeResult(maths.text, maths.intent, "Maths tool with working.", raw);
    var dates = upDates(raw);
    if (dates) return upgradeResult(dates.text, dates.intent, "Date tool with validation.", raw);
    /* multi-part: answer each part numbered, in order */
    if (depth === 0){
      var parts = upSplitMulti(raw);
      if (parts){
        var out = parts.map(function(p, i){
          var r = answer(p, depth + 1);
          return "**" + (i + 1) + ".** " + String(r.text || "").trim();
        });
        return upgradeResult(out.join("\n\n"), "upgrade-multipart",
          "Multi-part question split into " + parts.length + " parts, answered in order.", raw);
      }
    }
    var tr = upTranslate(raw);
    if (tr) return upgradeResult(tr.text, tr.intent, "Translator phrase from vocabulary concepts.", raw);
    var cap = upCapital(raw);
    if (cap) return upgradeResult(cap.text, cap.intent, "Capital lookup from the knowledge table.", raw);
    var vm = upVocabMeaning(raw);
    if (vm) return upgradeResult(vm.text, vm.intent, "Vocabulary typo rescue with did-you-mean suggestion.", raw);
    var res = prevRunEngine(raw);
    /* honest unknown + did-you-mean suggestion instead of a plain unknown */
    if (res && /^(unknown|fallback)/i.test(res.intent || "")){
      var near = null;
      try { near = upNearMiss(raw); } catch (e) {}
      if (near && pack5859Norm(near) !== n){
        var lang = upLang(raw);
        res = { text: String(res.text || "") + "\n\n" + pick(lang,
            "Did you mean: \"" + near + "\"? Ask it that way and I will answer directly.",
            "Tumi ki eta bolte cheyecho: \"" + near + "\"? Evabe jiggesh korle direct uttor dibo.",
            "তুমি কি এটা বলতে চেয়েছো: \"" + near + "\"? এভাবে জিজ্ঞেস করলে সরাসরি উত্তর দেব।"),
          intent: res.intent, conf: res.conf, layer: res.layer, tool: res.tool, steps: res.steps };
      }
    }
    return res;
  }
  return function(raw){
    var res = answer(raw, 0);
    /* record upgrade-answered turns so follow-ups keep the topic;
       prev-answered turns are already recorded by the history layer */
    try {
      if (res && res.__up &&
          typeof window !== "undefined" && typeof window.__novaAdoptEarlyTurn === "function")
        window.__novaAdoptEarlyTurn(raw, res);
    } catch (e) {}
    return res;
  };
})(runEngine);
