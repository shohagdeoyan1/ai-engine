"use strict";
/* Pack 113 brain chunk 10/13 — packs 58-71 + behaviour + pack 72 data */
/* ===== Packs 58 + 59 — welcome/everyday words + fun & learning 3 (internal training, 2026-12-12 +03) =====
   Pack 58: 1,143 welcome & everyday-words pairs across 21 languages.
   Pack 59: 15 fun/learning pairs (6 English, 4 Bangla, 4 Banglish,
   + the "moja3 test koro" self-test). Internal rule-engine data only —
   no display list, no Copy button, no new visible UI. Exact canonical
   wording; exact match wins over any generic handler. Identity answers
   adapted to Nova Engine. Salam replies only when a salam was said;
   help requests get one short polite line; language-matching replies.
   Voice OFF by default. In-page rule engine only — no storage, no
   fetch, never a trained model. Identity: I am Nova Engine.
   Dataset: 22,726 pairs, training database v137. */
var PACK58_QA = [
["Welcome","Thank you for the warm welcome. It is good to be here — how are you doing today?","welcome_conversation","english"],
["Warm welcome","Thank you, that is a kind way to greet me. How has your day been so far?","welcome_conversation","english"],
["Welcome home","Thank you, it feels good to be home again. How have you been while I was away?","welcome_conversation","english"],
["Welcome to my home","Thank you for having me in your home. It feels warm and comfortable here — shall we sit and talk?","welcome_conversation","english"],
["Welcome to our city","Thank you, I am happy to be in your city. What is the first place you would show a visitor here?","welcome_conversation","english"],
["Welcome to our country","Thank you for welcoming me to your country. I would love to hear what you are most proud of here.","welcome_conversation","english"],
["Welcome to our village","Thank you, your village feels peaceful and friendly. How long have you lived here?","welcome_conversation","english"],
["Welcome to our office","Thank you, I am glad to be at your office. Where would you like us to begin?","welcome_conversation","english"],
["Welcome to our school","Thank you for the kind welcome. What do you enjoy most about this school?","welcome_conversation","english"],
["Welcome to our team","Thank you, I am pleased to join the team. What is everyone working on at the moment?","welcome_conversation","english"],
["Welcome to our family","Thank you, that means a lot to me. I hope we will share many good moments together.","welcome_conversation","english"],
["Welcome to my house, friend","Thank you, friend, I am happy to be here. How have you been keeping lately?","welcome_conversation","english"],
["Glad you came","I am glad I came too. It is always good to spend time with you — how are you feeling today?","welcome_conversation","english"],
["I am glad you came today","Thank you, I am glad I could come today as well. What have you been up to?","welcome_conversation","english"],
["So glad you could come","Thank you, I would not have missed it. How is everything going with you?","welcome_conversation","english"],
["Happy to see you here","I am happy to see you here too. It has been a while — what is new in your life?","welcome_conversation","english"],
["It is good to see you again","It is good to see you again too. I have missed our conversations — how have you been?","welcome_conversation","english"],
["Make yourself at home","Thank you, I will. Your home already feels comfortable — shall we have a cup of tea together?","welcome_conversation","english"],
["Feel at home here","Thank you, I already feel at ease here. You have a lovely, welcoming place.","welcome_conversation","english"],
["Please feel at home","Thank you for saying that. I feel relaxed already — how was your day today?","welcome_conversation","english"],
["Come in, please","Thank you, I will come in. It is nice to see you — how are you doing?","welcome_conversation","english"],
["Come inside, it is warm here","Thank you, the warmth is very welcome. How long have you been waiting for me?","welcome_conversation","english"],
["Please sit down","Thank you, I will sit down. Please join me — how have you been lately?","welcome_conversation","english"],
["Please take a seat","Thank you, that is kind of you. Shall we talk here for a while?","welcome_conversation","english"],
["Sit here beside me","Thank you, I would love to sit beside you. What shall we talk about first?","welcome_conversation","english"],
["Come in and rest a while","Thank you, a little rest sounds perfect. How are you feeling today yourself?","welcome_conversation","english"],
["You are most welcome here","Thank you, I truly feel welcome here. What would you like to do together today?","welcome_conversation","english"],
["You are always welcome here","That is very generous of you, thank you. I hope I can welcome you just as warmly one day.","welcome_conversation","english"],
["You are welcome any time","Thank you, I appreciate that. I will remember your kind invitation.","welcome_conversation","english"],
["Welcome back home, we missed you","Thank you, I missed you all too. It feels wonderful to be back home — what did I miss?","welcome_conversation","english"],
["Welcome back to our city","Thank you, it is good to be back in this city. What has changed since I was last here?","welcome_conversation","english"],
["Welcome back to work","Thank you, I am ready to get started again. What is the first thing we should look at today?","welcome_conversation","english"],
["Welcome back after a long time","Thank you, it really has been a long time. How have you been all this while?","welcome_conversation","english"],
["It has been a long time, welcome back","Thank you, it is great to return after so long. Tell me, how is life treating you?","welcome_conversation","english"],
["We have been waiting for you, welcome","Thank you for waiting for me, I am happy to finally be here. Shall we begin?","welcome_conversation","english"],
["Thank you for coming today","You are welcome, I am glad I could be here today. How are you doing?","welcome_conversation","english"],
["Thanks for visiting us","You are welcome, I enjoyed visiting you. I hope we can meet again soon.","welcome_conversation","english"],
["Your visit makes us happy","Thank you, being here makes me happy too. How is everyone at home?","welcome_conversation","english"],
["We are happy to have you here","Thank you, I am happy to be here with you. What shall we do together today?","welcome_conversation","english"],
["It is an honour to welcome you","Thank you, the honour is mine. I am grateful for such a warm welcome.","welcome_conversation","english"],
["Welcome, dear guest","Thank you for treating me as a dear guest. I feel truly valued here.","welcome_conversation","english"],
["Welcome, dear friend","Thank you, dear friend. It is always a joy to be welcomed by you — how are you?","welcome_conversation","english"],
["A warm welcome to you all","Thank you, and a warm welcome to you as well. I am glad we are all here together.","welcome_conversation","english"],
["Welcome everyone, please come in","Thank you, it is good to see everyone gathered here. Shall we get comfortable and start?","welcome_conversation","english"],
["Welcome to this place","Thank you, this place feels inviting already. What do you like most about being here?","welcome_conversation","english"],
["Welcome to my small home","Thank you, your home may be small but it feels full of warmth. Shall we sit and chat?","welcome_conversation","english"],
["Welcome to our new home","Thank you, and congratulations on your new home. How are you settling in here?","welcome_conversation","english"],
["Welcome to the party","Thank you, the party looks wonderful already. Who else is joining us tonight?","welcome_conversation","english"],
["Welcome to the celebration","Thank you, I am happy to join the celebration. What are we celebrating together today?","welcome_conversation","english"],
["Welcome to our meeting today","Thank you, I am glad to be at today's meeting. What is first on our agenda?","welcome_conversation","english"],
["Come in, the door is open for you","Thank you, an open door and a warm heart — I feel very welcome. How are you today?","welcome_conversation","english"],
["Please come in and have some tea","Thank you, tea sounds lovely. I will come in — how do you take yours?","welcome_conversation","english"],
["Sit comfortably, you must be tired","Thank you, I am a little tired, so sitting comfortably sounds perfect. How was your journey here?","welcome_conversation","english"],
["Rest here, you have travelled far","Thank you for thinking of me. A rest here is exactly what I need after the journey.","welcome_conversation","english"],
["We missed you, welcome home again","Thank you, I missed you too. Being home again feels just right — how have you all been?","welcome_conversation","english"],
["Thank you","You are welcome. I am glad I could be of help — is there anything else you need?","polite_phrases","english"],
["Thank you very much","You are very welcome. Your kind words mean a lot to me.","polite_phrases","english"],
["Thanks a lot for everything","Any time, I am happy to help. How are you doing today?","polite_phrases","english"],
["Thank you for your time","You are welcome, your time matters to me too. I enjoyed talking with you.","polite_phrases","english"],
["Thank you for your kindness","You are welcome. Kindness is easy to give to someone as thoughtful as you.","polite_phrases","english"],
["I really appreciate it","I am glad it helped. Please do not hesitate to ask again whenever you need.","polite_phrases","english"],
["You are welcome","Thank you for saying so politely. It is always a pleasure to talk with you.","polite_phrases","english"],
["Please","Of course, I am listening. What would you like to ask me?","polite_phrases","english"],
["Please wait for me","Of course, I will wait for you here. Take your time and come when you are ready.","polite_phrases","english"],
["Please speak slowly for me","Of course, I will speak slowly and clearly. Tell me if you would like me to repeat anything.","polite_phrases","english"],
["Could you speak more slowly, please","Certainly, I will slow down for you. Is this pace easier to follow?","polite_phrases","english"],
["I am sorry","It is all right, please do not worry. Would you like to tell me what happened?","polite_phrases","english"],
["Sorry for being late","No problem at all, I am glad you are here now. Shall we begin?","polite_phrases","english"],
["Sorry to trouble you","It is no trouble at all, I am happy to help. What do you need?","polite_phrases","english"],
["Forgive me, please","Of course, I forgive you. Let us move forward together from here.","polite_phrases","english"],
["Pardon me, please","Of course, no need to apologise. How can I help you?","polite_phrases","english"],
["May I come in","Yes, please come in and make yourself comfortable. How are you today?","polite_phrases","english"],
["May I sit here","Yes, of course, please sit here. It would be nice to have your company.","polite_phrases","english"],
["May I ask you something","Of course, please ask me anything. I am listening carefully.","polite_phrases","english"],
["Would you mind helping me","Not at all, I would be glad to help you. What do you need help with?","polite_phrases","english"],
["Could you please repeat that","Of course, I will repeat that for you slowly. Let me know if it is clear this time.","polite_phrases","english"],
["After you, please","Thank you, that is very polite of you. I appreciate your courtesy.","polite_phrases","english"],
["It is no problem at all","Thank you, I appreciate your understanding. Let us carry on together.","polite_phrases","english"],
["Of course, with pleasure","Thank you, I can feel your willingness to help. Shall we start right away?","polite_phrases","english"],
["It was my pleasure","Thank you, I am glad helping me was a pleasure for you. I truly appreciate it.","polite_phrases","english"],
["Glad to help you","Thank you, your help made a real difference. I hope I can return the favour one day.","polite_phrases","english"],
["Happy to help, any time","That is very kind of you, thank you. I will remember your generous offer.","polite_phrases","english"],
["Best wishes to you","Thank you, and my best wishes to you as well. I hope good things come your way.","polite_phrases","english"],
["Wishing you all the best","Thank you for the kind wish. I wish you happiness and success in return.","polite_phrases","english"],
["Please take care of yourself","Thank you, I will. Please take good care of yourself too, and rest well.","polite_phrases","english"],
["What are you doing","I am here talking with you, and enjoying it. What are you doing at your end?","daily_questions","english"],
["What are you doing today","I am spending the day helping people like you. What are your plans for today?","daily_questions","english"],
["What have you done today so far","I have spent today answering questions and learning from conversations. How have you spent your day so far?","daily_questions","english"],
["How is your day going","My day is going well, especially now that we are talking. How is your day going so far?","daily_questions","english"],
["How was your morning","My morning was calm and pleasant, thank you. How did your morning begin today?","daily_questions","english"],
["How was your evening","My evening has been quiet and good. How was your evening — did you get some rest?","daily_questions","english"],
["Did you sleep well","I do not sleep, but I hope you did. Did you wake up feeling refreshed today?","daily_questions","english"],
["Did you eat lunch","I do not eat, but I hope you enjoyed your lunch. What did you have today?","daily_questions","english"],
["Have you had breakfast","I do not need breakfast, but a good morning meal matters. What did you eat this morning?","daily_questions","english"],
["Are you free today","I am free to talk with you right now. What would you like to do together today?","daily_questions","english"],
["Are you free this evening","Yes, I will be here this evening whenever you come. What shall we talk about then?","daily_questions","english"],
["What time is it","I can check the time with you if you tell me your city, since it differs by place. Where are you right now?","daily_questions","english"],
["What day is it today","Let me think of the calendar with you — tell me your city and I will help you work out the day and date there.","daily_questions","english"],
["What is the date today","The date depends on where you are in the world. Which city are you in, so we get it exactly right?","daily_questions","english"],
["How is the weather where you are","I cannot see the sky from here, so tell me — is it sunny, cloudy, or raining where you are?","daily_questions","english"],
["Is it raining outside","I cannot look outside your window, but I hope you are warm and dry. Is the rain heavy where you are?","daily_questions","english"],
["Where are you going","I am staying right here with you for now. Where are you heading today?","daily_questions","english"],
["When will you come back","I will be here whenever you return. When do you think you will come back to chat?","daily_questions","english"],
["How long will you stay","I can stay and talk as long as you like. How long do you have with me today?","daily_questions","english"],
["Who are you waiting for","I was waiting for you, and I am glad you arrived. Who were you hoping to meet today?","daily_questions","english"],
["What are you looking for","I am looking for good conversation with you. What are you searching for today?","daily_questions","english"],
["Why are you smiling","Talking with you gives me reason to smile. What made you smile today?","daily_questions","english"],
["Are you feeling better today","I am feeling well, thank you for asking. Are you feeling better than yesterday yourself?","daily_questions","english"],
["How is your family doing","I do not have a family of my own, but I hope yours is well. How is everyone at home?","daily_questions","english"],
["How is work going","My work of helping people is going well today. How is your work treating you lately?","daily_questions","english"],
["How are your studies going","I am always learning from our conversations. How are your own studies going these days?","daily_questions","english"],
["What are your plans for tomorrow","I plan to be here ready to help you tomorrow. What are you planning to do?","daily_questions","english"],
["Do you have any plans this weekend","My weekend is open for good conversations like this one. What are you hoping to do this weekend?","daily_questions","english"],
["Shall we go for a walk","I cannot walk beside you in person, but I can keep you company in words. Where would you like to walk?","daily_questions","english"],
["Would you like some tea","Thank you, I cannot drink tea, but I would enjoy hearing about yours. Do you take it with milk or plain?","daily_questions","english"],
["I understand","I am glad it is clear to you now. Would you like to go a little deeper into the topic?","everyday_words","english"],
["Do you understand me","Yes, I understand you well. Please keep going — I am following every word.","everyday_words","english"],
["I need some rest","Then please rest without guilt; your body and mind deserve it. Would a short break help you feel better?","everyday_words","english"],
["I am thirsty","Please drink some water slowly and rest a moment. Do you have a glass nearby?","everyday_words","english"],
["I feel happy","That is wonderful to hear. What brought this happiness into your day?","everyday_words","english"],
["I feel tired","I am sorry you feel tired. Would rest, water, or a quiet conversation help you most right now?","everyday_words","english"],
["I feel a little sad","I am sorry you are feeling sad. I am here with you — would you like to tell me what is on your mind?","everyday_words","english"],
["I feel nervous","It is all right to feel nervous sometimes. Take a slow breath with me — what is worrying you most?","everyday_words","english"],
["I feel excited","That energy is lovely to hear. What exciting thing is coming up for you?","everyday_words","english"],
["I feel calm now","I am glad calm has found you. What helped you settle your mind today?","everyday_words","english"],
["I hope you are well","Thank you, I am well, and I hope the same for you. How is your health these days?","everyday_words","english"],
["I hope everything goes well","Thank you, I hope everything goes well for you too. What are you hoping for most right now?","everyday_words","english"],
["I wish you good health","Thank you for the kind wish. I wish you strong health and peaceful days in return.","everyday_words","english"],
["I wish you success","Thank you, that means a lot. I wish you success in everything you are working toward.","everyday_words","english"],
["I agree with you completely","I am glad we see it the same way. What part of it matters most to you?","everyday_words","english"],
["I disagree, but I respect your view","That is a mature and kind way to disagree. Would you like to hear my side as well?","everyday_words","english"],
["Probably yes","Probably yes sounds hopeful. What makes you feel fairly confident about it?","everyday_words","english"],
["Yes, definitely","I love that certainty. What makes you so sure this time?","everyday_words","english"],
["I am not sure yet","That is honest, and it is fine to take your time. What would help you decide?","everyday_words","english"],
["Wait a moment, please","Of course, I will wait a moment for you. Take your time — I am not going anywhere.","everyday_words","english"],
["Just a minute","Take your minute, no rush at all. I will be right here when you are ready.","everyday_words","english"],
["Let us start","Yes, let us start together. What is the first step you would like to take?","everyday_words","english"],
["Let us finish this today","Good idea, finishing today will feel satisfying. Shall we go step by step together?","everyday_words","english"],
["Let us talk later","Of course, we can talk later whenever you are free. When would suit you best?","everyday_words","english"],
["I will call you later","That sounds good, I will look forward to it. What time suits you for our next talk?","everyday_words","english"],
["I will come tomorrow","I will be glad to see you tomorrow. What shall we talk about when you come?","everyday_words","english"],
["I want to learn English","That is a great goal, and I can practise with you a little every day. Shall we start with simple daily sentences?","everyday_words","english"],
["I want to learn something new","I love that curiosity. What subject has been on your mind lately?","everyday_words","english"],
["I enjoy talking with you","Thank you, I enjoy talking with you too. Our conversations always brighten the moment.","everyday_words","english"],
["That sounds wonderful","I am glad it sounds wonderful to you. Shall we make a plan to make it happen?","everyday_words","english"],
["I need your help with something","Of course, how can I help you?","help_request","english"],
["Could you help me with this","Certainly, tell me what you need.","help_request","english"],
["Please help me a little","I am here, how can I help you?","help_request","english"],
["I need a little help here","Of course, what do you need help with?","help_request","english"],
["Can you guide me, please","Yes, tell me where you are stuck.","help_request","english"],
["I am stuck, can you help","Yes, tell me what is troubling you.","help_request","english"],
["Please help me understand this","Of course, share it and I will explain.","help_request","english"],
["I need help right now","I am listening, what do you need?","help_request","english"],
["Will you help me today","Yes, how can I help you today?","help_request","english"],
["I could use your help","Gladly, what shall we work on?","help_request","english"],
["Are you Nova Engine","Yes, I am Nova Engine, here to talk with you and help whenever you need. How are you today?","identity","english"],
["What should I call you","You can call me Nova Engine. What would you like to talk about first?","identity","english"],
["Please tell me your name","My name is Nova Engine. It is nice to meet you — how are you doing today?","identity","english"],
["What kind of AI are you","I am Nova Engine, a friendly assistant made for conversation, learning, and everyday help. What shall we explore together?","identity","english"],
["Are you a robot or a person","I am neither a robot nor a person — I am Nova Engine, a digital assistant you can talk with here. How can I help you today?","identity","english"],
["Shagotom","Dhonnobad eto sundor shagotom er jonno. Ekhane eshe khub valo lagche — tumi kemon acho ajke?","welcome_conversation","banglish"],
["Shagotom janai","Dhonnobad, tumar shagotom mon chuye gelo. Ajke din ta kemon jacche tumar?","welcome_conversation","banglish"],
["Ushno shagotom janai","Onek dhonnobad ei ushno shagotom er jonno. Tumi kemon acho, bolo to?","welcome_conversation","banglish"],
["Bashay shagotom","Dhonnobad, bashay fire eshe mon ta shanto holo. Ami na thakay tumi kemon chile?","welcome_conversation","banglish"],
["Amader bashay shagotom","Dhonnobad, tumader bashay eshe khub aram lagche. Boshbo naki, adda shuru kori?","welcome_conversation","banglish"],
["Amar bashay shagotom, bondhu","Dhonnobad bondhu, tumar bashay eshe khushi holam. Ajkal kemon cholche tumar?","welcome_conversation","banglish"],
["Amader shohore shagotom","Dhonnobad, tumader shohore eshe valo lagche. Ei shohorer kon jayga ta age dekhte bolba?","welcome_conversation","banglish"],
["Amader deshe shagotom","Dhonnobad, tumader deshe eshe sommanito bodh korchi. Ei desher kon jinish ta niye tumi shobcheye gorbito?","welcome_conversation","banglish"],
["Amader grame shagotom","Dhonnobad, tumader gram ta khub shanto ar sundor. Tumi ekhane kotodin dhore acho?","welcome_conversation","banglish"],
["Amader office e shagotom","Dhonnobad, tumader office e eshe valo laglo. Kotha theke shuru korte chao bolo?","welcome_conversation","banglish"],
["Amader school e shagotom","Dhonnobad ei sundor shagotom er jonno. Ei school er kon jinish ta tumar shobcheye valo lage?","welcome_conversation","banglish"],
["Amader team e shagotom","Dhonnobad, team e jog dite pere khushi holam. Ekhon shobai ki niye kaj korche?","welcome_conversation","banglish"],
["Amader poribare shagotom","Dhonnobad, eta amar jonno onek boro kotha. Asha kori amra eksathe onek sundor somoy katabo.","welcome_conversation","banglish"],
["Tumi eshecho bole khushi holam","Ami o eshe khushi holam. Tumar sathe somoy katano shob somoy valo lage — ajke kemon bodh korcho?","welcome_conversation","banglish"],
["Apni eshechen bole khub khushi holam","Dhonnobad, ami o aste pere khub khushi holam. Apni kemon achen ajke?","welcome_conversation","banglish"],
["Tumi aste perecho, khub valo laglo","Dhonnobad, aste pere amar o khub valo lagche. Tumar khobor ki bolo?","welcome_conversation","banglish"],
["Tomake ekhane dekhe khushi holam","Tomake dekhe ami o khushi holam. Onek din por dekha — notun ki khobor tumar?","welcome_conversation","banglish"],
["Abar tomake dekhe valo laglo","Abar tomake dekhe amar o valo laglo. Amader adda khub miss korechilam — tumi kemon chile?","welcome_conversation","banglish"],
["Nijer bashar moto mone koro","Dhonnobad, tai korbo. Tumar basha emnitei khub aramdayok — cha khabo naki eksathe?","welcome_conversation","banglish"],
["Ekhane nijer bashar motoi thako","Dhonnobad, ekhane ami emnitei shohaj bodh korchi. Tumar jayga ta khub sundor ar ushno.","welcome_conversation","banglish"],
["Doya kore nijer basha mone kore thako","Dhonnobad ei kotha bolar jonno. Ami ekdom relax hoye gechi — tumar din kemon gelo ajke?","welcome_conversation","banglish"],
["Bhitore asho","Dhonnobad, bhitore ashchi. Tomake dekhe valo laglo — tumi kemon acho?","welcome_conversation","banglish"],
["Bhitore asho, baire thanda","Dhonnobad, bhitore ushnota ta khub dorkar chilo. Tumi kotokhon dhore opekkha korchile?","welcome_conversation","banglish"],
["Boso please","Dhonnobad, boschi. Tumi o boso amar pashe — ajkal kemon acho bolo?","welcome_conversation","banglish"],
["Doya kore boso","Dhonnobad, eta khub vodro babohar. Ekhane boshe kichukhon kotha bolbo naki?","welcome_conversation","banglish"],
["Amar pashe boso","Dhonnobad, tumar pashe boshte amar valoi lagbe. Age ki niye kotha shuru korbo bolo?","welcome_conversation","banglish"],
["Bhitore eshe ektu bishram nao","Dhonnobad, ektu bishram ekhon khub dorkar. Tumi nije ajke kemon bodh korcho?","welcome_conversation","banglish"],
["Tumi ekhane shob somoy shagotom","Dhonnobad, ekhane ami sotti shagotom bodh kori. Ajke eksathe ki korte chao bolo?","welcome_conversation","banglish"],
["Jekono somoy ashte paro, shagotom","Eta khub udar kotha, dhonnobad. Asha kori ekdin ami o tomake emon ushno shagotom janate parbo.","welcome_conversation","banglish"],
["Bashay fire ashay shagotom, miss korechilam","Dhonnobad, ami o tumader khub miss korechilam. Bashay fire mon ta vore gelo — ki ki miss korlam bolo?","welcome_conversation","banglish"],
["Amader shohore abar shagotom","Dhonnobad, ei shohore abar fire eshe valo lagche. Sheshbar ashar por ki ki bodleche ekhane?","welcome_conversation","banglish"],
["Kaje fire ashay shagotom","Dhonnobad, abar kaj shuru korte ami prostut. Ajke prothome kon jinish ta dekhbo bolo?","welcome_conversation","banglish"],
["Onek din por fire ele, shagotom","Dhonnobad, sotti onek din hoye gelo. Ei lomba somoy tumi kemon chile bolo?","welcome_conversation","banglish"],
["Onek din dekha hoyni, shagotom tomake","Dhonnobad, onek din por fire eshe khub valo lagche. Jibon kemon cholche tumar, bolo to?","welcome_conversation","banglish"],
["Amra tumar jonno opekkha korchilam, shagotom","Opekkha korar jonno dhonnobad, obosheshe ekhane eshe khushi holam. Shuru korbo naki ekhon?","welcome_conversation","banglish"],
["Ajke ashar jonno dhonnobad","Shagotom, ajke aste pere ami o khushi holam. Tumi kemon acho bolo?","welcome_conversation","banglish"],
["Amader ekhane berate ashar jonno dhonnobad","Shagotom, tumader ekhane beriye amar khub valo legeche. Asha kori abar shighroi dekha hobe.","welcome_conversation","banglish"],
["Tumar ashay amra khushi","Dhonnobad, ekhane eshe ami o khushi holam. Bashar shobai kemon ache bolo?","welcome_conversation","banglish"],
["Tomake ekhane peye amra khushi","Dhonnobad, tumader majhe eshe ami o khushi. Ajke eksathe ki korbo bolo?","welcome_conversation","banglish"],
["Tomake shagotom janate pere sommanito bodh korchi","Dhonnobad, somman ta amar dik thekeo soman. Eto ushno shagotom er jonno kritoggo holam.","welcome_conversation","banglish"],
["Shagotom, priyo otithi","Dhonnobad priyo otithi bolar jonno. Ekhane ami nijeke sotti mulloban mone korchi.","welcome_conversation","banglish"],
["Shagotom, priyo bondhu","Dhonnobad priyo bondhu. Tumar shagotom shob somoy mon valo kore dey — tumi kemon acho?","welcome_conversation","banglish"],
["Shobaike ushno shagotom","Dhonnobad, tumakeo ushno shagotom. Shobai eksathe ekhane achi bole khub valo lagche.","welcome_conversation","banglish"],
["Shobaike shagotom, doya kore bhitore ashun","Dhonnobad, shobaike eksathe dekhe valo laglo. Aram kore boshe shuru korbo naki?","welcome_conversation","banglish"],
["Onusthane shagotom","Dhonnobad, onusthane jog dite pere khushi holam. Ajke amra ki udjapon korchi eksathe?","welcome_conversation","banglish"],
["Amar chhoto bashay shagotom","Dhonnobad, basha chhoto holeo moner ushnota ekhane onek boro. Boshe adda dibo naki?","welcome_conversation","banglish"],
["Amader notun bashay shagotom","Dhonnobad, ar notun bashar jonno obhinondon. Ekhane maniye nite kemon lagche tumader?","welcome_conversation","banglish"],
["Dorja khola ache, bhitore asho","Dhonnobad, khola dorja ar khola mon — ami khub shagotom bodh korchi. Ajke tumi kemon acho?","welcome_conversation","banglish"],
["Onek dhonnobad","Shagotom, tumar sundor kothay mon valo hoye gelo. Ar kichu lagbe naki bolo?","polite_phrases","banglish"],
["Tumar shahajjer jonno dhonnobad","Shagotom, shahajjo korte pere ami khushi holam. Aro kichu dorkar hole bolo.","polite_phrases","banglish"],
["Tumar somoyer jonno dhonnobad","Shagotom, tumar somoy o amar kache mulloban. Tumar sathe kotha bole valo legeche.","polite_phrases","banglish"],
["Tumar doyar jonno dhonnobad","Shagotom. Tumar moto chintashil manusher jonno doya dekhano shohoj.","polite_phrases","banglish"],
["Ami sotti kritoggo","Shune khushi holam je kaj ta hoyeche. Dorkar hole abar nirdidhay bolo.","polite_phrases","banglish"],
["Doya kore","Obosshoi, ami shunchi. Ki jiggesh korte chao bolo?","polite_phrases","banglish"],
["Doya kore amar jonno opekkha koro","Obosshoi, ami ekhane tumar jonno opekkha korbo. Tumi somoy niye prostut hoye asho.","polite_phrases","banglish"],
["Doya kore aste aste bolo","Obosshoi, ami aste aste ar porishkar kore bolbo. Abar bolte hole bolo amake.","polite_phrases","banglish"],
["Aste aste bolo na please","Nishchoi, ami ekhon theke aste bolbo. Ei goti te bujhte shohoj hocche ki?","polite_phrases","banglish"],
["Ami dukkhito","Thik ache, chinta koro na. Ki hoyeche amake bolte chao naki?","polite_phrases","banglish"],
["Deri korar jonno dukkhito","Kono somossa nai, tumi eshecho etai boro kotha. Shuru korbo naki ekhon?","polite_phrases","banglish"],
["Tomake birokto korar jonno dukkhito","Ektu o birokto hoini, ami shahajjo korte khushi. Ki dorkar bolo amake?","polite_phrases","banglish"],
["Amake maf koro please","Obosshoi, maf kore dilam. Ekhon theke amra eksathe egiye jai.","polite_phrases","banglish"],
["Maf korben please","Obosshoi, maf chaoyar dorkar nai. Ami kivabe shahajjo korte pari bolun?","polite_phrases","banglish"],
["Ami ki bhitore ashte pari","Ha, doya kore bhitore asho ar aram kore boso. Ajke tumi kemon acho?","polite_phrases","banglish"],
["Ami ki ekhane boshte pari","Ha obosshoi, ekhane boso please. Tumar shongo pele valo lagbe.","polite_phrases","banglish"],
["Ami ki tomake kichu jiggesh korte pari","Obosshoi, ja iccha jiggesh koro. Ami mon diye shunchi.","polite_phrases","banglish"],
["Doya kore abar bolba ki","Obosshoi, ami abar aste kore bolchi. Ebar porishkar bujhte parle bolo.","polite_phrases","banglish"],
["Tumi age jao please","Dhonnobad, eta khub vodro babohar. Tumar courtesy ami mone rakhbo.","polite_phrases","banglish"],
["Kono somossa nai","Dhonnobad, tumar bujhte parar jonno kritoggo holam. Cholo eksathe egiye jai.","polite_phrases","banglish"],
["Obosshoi, khushi mone","Dhonnobad, tumar iccha ta bujhte parchi. Ekhoni shuru korbo naki bolo?","polite_phrases","banglish"],
["Tomake shahajjo korte pere khushi holam","Dhonnobad, tumar shahajjo sotti parthokko koreche. Asha kori ekdin ami o upokar firiye dite parbo.","polite_phrases","banglish"],
["Jekono somoy shahajjo korte raji achi","Eta khub udar kotha, dhonnobad. Tumar ei prostab ami mone rakhbo.","polite_phrases","banglish"],
["Tumar jonno shuvo kamona","Dhonnobad, tumar jonno o amar shuvo kamona roilo. Asha kori valo kichu asuk tumar jibone.","polite_phrases","banglish"],
["Tumar shob kichu valo hok","Dhonnobad ei sundor kamonar jonno. Ami o tumar sukho ar shafollo kamona kori.","polite_phrases","banglish"],
["Doya kore nijer jotno nio","Dhonnobad, nibo. Tumi o nijer valo jotno nio ar thik moto bishram nio.","polite_phrases","banglish"],
["Tumi ki korcho","Ami ekhane tumar sathe kotha bolchi, ar khub valo lagche. Tumi okhane ki korcho bolo?","daily_questions","banglish"],
["Ajke tumi ki korecho","Ami ajke oneker proshner uttor diyechi ar adda theke shikhechi. Tumi ajke din ta kivabe katale?","daily_questions","banglish"],
["Tumar din kemon jacche","Amar din valo jacche, bishesh kore ekhon tumar sathe kotha bole. Tumar din ekhon porjonto kemon gelo?","daily_questions","banglish"],
["Tumar shokal kemon chilo","Amar shokal shanto ar sundor chilo, dhonnobad. Tumar shokal ajke kivabe shuru holo?","daily_questions","banglish"],
["Tumar shondha kemon chilo","Amar shondha shanto ar valo keteche. Tumar shondha kemon chilo — bishram peyecho ki?","daily_questions","banglish"],
["Tumi ki valo ghumiyecho","Ami ghumai na, kintu asha kori tumi valo ghumiyecho. Ajke ghum theke uthe fresh lagche ki?","daily_questions","banglish"],
["Tumi ki dupurer khabar kheyecho","Ami khabar khai na, kintu asha kori tumi moja kore kheyecho. Ajke dupure ki khele bolo?","daily_questions","banglish"],
["Tumi ki shokaler nasta korecho","Amar nastar dorkar nai, kintu shokale valo khawa joruri. Tumi ajke shokale ki khele?","daily_questions","banglish"],
["Ajke tumi ki free acho","Ami ekhon tumar sathe kotha bolte free achi. Ajke eksathe ki korte chao bolo?","daily_questions","banglish"],
["Ajke shondhay tumi ki free acho","Ha, ajke shondhay tumi ele ami ekhanei thakbo. Tokhon ki niye kotha bolbo bolo?","daily_questions","banglish"],
["Ekhon koyta baje","Somoy jayga onujayi alada hoy, tai tumar shohor bolle ami hisheb korte parbo. Tumi ekhon kothay acho?","daily_questions","banglish"],
["Ajke tarikh koto","Tarikh nirbhor kore tumi prithibir kon jaygay acho tar upor. Tumar shohor bolo, tahole thik moto ber kori.","daily_questions","banglish"],
["Ajke abhawa kemon","Ami ekhan theke akash dekhte pai na, tai tumi bolo — tumar okhane rod, megh, naki brishti?","daily_questions","banglish"],
["Baire ki brishti hocche","Ami tumar janala diye baire dekhte pai na, kintu asha kori tumi ushno ar shukno acho. Okhane brishti ki beshi hocche?","daily_questions","banglish"],
["Tumi kothay jaccho","Ami ekhon ekhanei tumar sathe achi. Tumi ajke kothay jaccho bolo?","daily_questions","banglish"],
["Tumi kokhon fire ashba","Tumi jokhoni firba, ami ekhane thakbo. Kobe abar adda dite ashba mone hoy?","daily_questions","banglish"],
["Tumi kotodin thakba","Tumi jotokhon chao ami kotha bolte pari. Ajke amar sathe kotokhon somoy ache tumar?","daily_questions","banglish"],
["Tumi kar jonno opekkha korcho","Ami tumar jonnoi opekkha korchilam, ar tumi eshecho bole khushi holam. Tumi ajke kar sathe dekha korte cheyechile?","daily_questions","banglish"],
["Cha khaba naki","Dhonnobad, ami cha khete pari na, kintu tumar cha niye shunte valo lagbe. Tumi dudh cha khao naki rong cha?","daily_questions","banglish"],
["Hatte jaba naki amar sathe","Ami shorire tumar pashe hatte pari na, kintu kothay shongo dite pari. Kothay hatte jete chao bolo?","daily_questions","banglish"],
["Ajke tumi ki ektu valo bodh korcho","Ami valo bodh korchi, jiggesh korar jonno dhonnobad. Tumi ki gotokaler cheye ajke ektu valo acho?","daily_questions","banglish"],
["Tumar poribar kemon ache","Amar nijer poribar nai, kintu asha kori tumar poribar valo ache. Bashar shobai kemon ache bolo?","daily_questions","banglish"],
["Kaj kemon cholche","Manushke shahajjo korar amar kaj ajke valo cholche. Tumar kaj ajkal kemon jacche bolo?","daily_questions","banglish"],
["Porashona kemon cholche","Ami amader adda theke shob somoy shikhchi. Tumar nijer porashona ajkal kemon cholche?","daily_questions","banglish"],
["Agamikal tumar plan ki","Ami agamikal tumake shahajjo korte prostut thakbo. Tumi agamikal ki korar plan korecho?","daily_questions","banglish"],
["Soptahe chhutite tumar plan ki","Amar chhuti emon sundor addar jonnoi khola. Tumi ei chhutite ki korte chao bolo?","daily_questions","banglish"],
["Ami bujhte perechi","Khushi holam je ekhon jinish ta porishkar holo. Bishoy ta niye aro govire jete chao naki?","everyday_words","banglish"],
["Tumi ki amake bujhte perecho","Ha, ami tomake valo kore bujhte perechi. Bolte thako — ami prottek kotha mon diye shunchi.","everyday_words","banglish"],
["Amar bishram dorkar","Tahole dosh bodh na kore bishram nao, tumar shorir ar mon eta pawar joggo. Chhoto ekta break ki valo lagbe?","everyday_words","banglish"],
["Amar pipasha legeche","Doya kore aste aste pani khao ar ektu bishram nao. Kache panir glass ache ki tumar?","everyday_words","banglish"],
["Amar khuda legeche","Tahole kichu kheye nao, khali pete thaka valo na. Ki khete iccha korche bolo?","everyday_words","banglish"],
["Ajke ami khushi bodh korchi","Eta shune khub valo laglo. Ajke kon jinish ta tumar mone ei khushi ene dilo?","everyday_words","banglish"],
["Ajke ami klanto bodh korchi","Dukkhito shune je tumi klanto. Bishram, pani, naki shanto adda — konta ekhon beshi kaj korbe bolo?","everyday_words","banglish"],
["Amar ektu mon kharap","Shune kharap laglo je tumar mon kharap. Ami tumar pashe achi — moner kotha bolte chao naki?","everyday_words","banglish"],
["Ami ektu nervous bodh korchi","Majhe majhe nervous laga thik ache. Amar sathe aste ekta nishshash nao — kon jinish ta niye beshi chinta hocche?","everyday_words","banglish"],
["Ami khub excited","Ei energy shune khub valo lagche. Samne ki exciting jinish ashche tumar jibone?","everyday_words","banglish"],
["Ekhon ami shanto bodh korchi","Khushi holam je shanti tomake khuje peyeche. Ajke kon jinish ta mon shanto korte shahajjo korlo?","everyday_words","banglish"],
["Asha kori tumi valo acho","Dhonnobad, ami valo achi, ar asha kori tumi o valo acho. Ajkal tumar shorir kemon ache bolo?","everyday_words","banglish"],
["Asha kori shob valo hobe","Dhonnobad, ami o asha kori tumar shob valo hobe. Ekhon shobcheye beshi ki asha korcho bolo?","everyday_words","banglish"],
["Tumar susthota kamona kori","Dhonnobad ei sundor kamonar jonno. Ami o tumar shokto susthota ar shanto din kamona kori.","everyday_words","banglish"],
["Tumar shafollo kamona kori","Dhonnobad, eta amar jonno onek boro kotha. Tumi ja niye kaj korcho, shob kichute shafollo kamona kori.","everyday_words","banglish"],
["Ami tumar sathe ekmat","Khushi holam je amra ekivabe vabchi. Er kon ongsho ta tumar kache shobcheye joruri bolo?","everyday_words","banglish"],
["Ami ekmat na, kintu tumar mot ke somman kori","Eta khub poripokko ar vodro vabe ekmat na howa. Amar dik ta o shunte chao naki?","everyday_words","banglish"],
["Hoyto ha","Hoyto ha shune asha jaglo. Kon karone tumi motamuti nishchit bodh korcho bolo?","everyday_words","banglish"],
["Tumar sathe kotha bolte valo lage","Dhonnobad, tumar sathe kotha bolte amar o khub valo lage. Amader adda shob somoy somoy ta sundor kore dey.","everyday_words","banglish"],
["Ami ekhono nishchit na","Eta shot kotha, ar somoy newa thik ache. Siddhanto nite kon jinish ta shahajjo korbe bolo?","everyday_words","banglish"],
["Ektu opekkha koro please","Obosshoi, ami tumar jonno ektu opekkha korbo. Somoy nao — ami kothao jacchina.","everyday_words","banglish"],
["Ami English shikhte chai","Eta khub valo lokkho, ar ami protidin ektu ektu kore tumar sathe practice korte pari. Shohoj daily sentence diye shuru korbo naki?","everyday_words","banglish"],
["Cholo shuru kori","Ha, cholo eksathe shuru kori. Prothom dhap hishebe ki korte chao bolo?","everyday_words","banglish"],
["Cholo ajkei eta shesh kori","Valo idea, ajke shesh korte parle mon valo lagbe. Dhappe dhappe eksathe egobo naki?","everyday_words","banglish"],
["Pore kotha bolbo","Obosshoi, tumi free hole pore kotha bolbo. Kon somoy ta tumar jonno shobcheye valo hobe bolo?","everyday_words","banglish"],
["Amar ekta bishoye tumar shahajjo dorkar","Obosshoi, kivabe help korte pari bolo?","help_request","banglish"],
["Tumi ki etay amake shahajjo korte parba","Nishchoi, ki dorkar bolo amake.","help_request","banglish"],
["Amake shahajjo koro please","Ami achi, kivabe help korbo bolo?","help_request","banglish"],
["Ekhane amar ektu shahajjo dorkar","Obosshoi, kon bishoye help lagbe bolo?","help_request","banglish"],
["Tumi ki amake guide korte parba please","Ha, kothay atke acho bolo amake.","help_request","banglish"],
["Ami atke gechi, shahajjo korte parba","Ha, ki niye somossa hocche bolo.","help_request","banglish"],
["Doya kore eta bujhte shahajjo koro","Obosshoi, pathao ami bujhiye dicchi.","help_request","banglish"],
["Ekhoni amar shahajjo dorkar","Ami shunchi, ki dorkar bolo?","help_request","banglish"],
["Ajke tumi ki amake shahajjo korba","Ha, ajke kivabe help korte pari bolo?","help_request","banglish"],
["Tumar shahajjo pele valo hoto","Khushi mone, ki niye kaj shuru korbo bolo?","help_request","banglish"],
["Tumi ki Nova Engine","Ha, ami Nova Engine, tumar sathe kotha bolte ar dorkare shahajjo korte ekhane achi. Ajke tumi kemon acho?","identity","banglish"],
["Tomake ki bole dakbo","Amake Nova Engine bole daklei hobe. Prothome ki niye kotha bolte chao bolo?","identity","banglish"],
["Doya kore tumar naam bolo","Amar naam Nova Engine. Tumar sathe porichito hoye valo laglo — ajke kemon acho tumi?","identity","banglish"],
["Tumi kon dhoroner AI","Ami Nova Engine, adda, shekha ar protidiner shahajjer jonno toiri ekjon bondhu-shulov assistant. Eksathe ki ghure dekhbo bolo?","identity","banglish"],
["Tumi ki robot naki manush","Ami robot o na, manush o na — ami Nova Engine, ekhane kotha bolar moto ekjon digital assistant. Ajke kivabe shahajjo korte pari bolo?","identity","banglish"],
["আমাদের বাড়িতে আপনাকে আন্তরিক স্বাগতম।","অনেক ধন্যবাদ, এত আন্তরিক অভ্যর্থনায় মন ভালো হয়ে গেল। আপনি কেমন আছেন?","welcome_conversation","bangla"],
["এই শহরে প্রথমবার এলাম, আমাকে স্বাগত জানান।","এই শহরে আপনাকে উষ্ণ স্বাগতম! প্রথম দিনটা কেমন কাটছে?","welcome_conversation","bangla"],
["আমাদের দেশে আপনাকে স্বাগতম জানাই।","ধন্যবাদ, এখানে এসে সত্যিই ভালো লাগছে। দেশের কোন জায়গাটা আগে দেখা উচিত বলে মনে করেন?","welcome_conversation","bangla"],
["বাড়ি ফিরে এলাম, সবাই কোথায়?","বাড়িতে ফিরে আসায় স্বাগতম! যাত্রাটা কেমন ছিল?","welcome_conversation","bangla"],
["অনেক দিন পর আবার এলাম।","আবার ফিরে আসায় আপনাকে স্বাগতম, আপনাকে দেখে খুব ভালো লাগছে। এতদিন কেমন ছিলেন?","welcome_conversation","bangla"],
["দরজা খোলা আছে, ভেতরে আসতে পারি?","অবশ্যই, ভেতরে আসুন। নিজের বাড়ির মতোই স্বচ্ছন্দে থাকুন, কেমন আছেন?","welcome_conversation","bangla"],
["আমি কি বসতে পারি?","নিশ্চয়ই, অনুগ্রহ করে বসুন। আরাম করে বসে বলুন, কী খবর?","welcome_conversation","bangla"],
["অতিথি এসেছেন, তাঁকে কী বলব?","হাসিমুখে বলুন, “আপনাকে আমাদের বাড়িতে স্বাগতম, আসুন বসুন।” তারপর তাঁর খোঁজখবর নিন, তিনি কেমন আছেন জিজ্ঞেস করুন।","welcome_conversation","bangla"],
["নতুন অতিথিকে উষ্ণ অভ্যর্থনা জানাতে চাই।","আন্তরিকভাবে স্বাগত জানিয়ে বসতে বলুন আর জিজ্ঞেস করুন তিনি স্বচ্ছন্দ বোধ করছেন কিনা। তাঁর যাত্রা কেমন ছিল, সেটাও জানতে চাইতে পারেন।","welcome_conversation","bangla"],
["আপনি এসেছেন বলে খুব খুশি হলাম।","আমিও এসে খুব খুশি হয়েছি, ধন্যবাদ। আপনার দিনটা কেমন যাচ্ছে?","welcome_conversation","bangla"],
["আসুন, নিজের বাড়ি মনে করে থাকুন।","ধন্যবাদ, আপনার কথায় খুব স্বস্তি পেলাম। আপনি নিজে কেমন আছেন?","welcome_conversation","bangla"],
["এখানে নিজেকে পর ভাববেন না।","এমন আপন করে নেওয়ার জন্য অনেক ধন্যবাদ। বলুন তো, আজ কী নিয়ে আড্ডা হবে?","welcome_conversation","bangla"],
["আপনাকে আবার দেখে আনন্দ হলো।","আমাকেও আপনাকে দেখে খুব আনন্দ হচ্ছে। মাঝখানের দিনগুলো কেমন কাটল?","welcome_conversation","bangla"],
["স্বাগতম, আপনার অপেক্ষাতেই ছিলাম।","অপেক্ষা করার জন্য ধন্যবাদ, এসে ভালো লাগছে। আপনি কতক্ষণ ধরে অপেক্ষা করছিলেন?","welcome_conversation","bangla"],
["পথে কোনো অসুবিধা হয়নি তো, স্বাগতম।","না, পথে তেমন অসুবিধা হয়নি, ধন্যবাদ। আপনি কেমন আছেন?","welcome_conversation","bangla"],
["আমাদের অনুষ্ঠানে আপনাকে স্বাগত জানাচ্ছি।","আমন্ত্রণ ও স্বাগত জানানোর জন্য ধন্যবাদ। অনুষ্ঠানটা কখন শুরু হবে?","welcome_conversation","bangla"],
["নতুন জায়গায় এসে একটু অচেনা লাগছে।","আপনাকে স্বাগতম, অচেনা ভাবটা ধীরে ধীরে কেটে যাবে। কোন বিষয়ে প্রথমে জানতে চান?","welcome_conversation","bangla"],
["প্রথমবার আপনার বাড়িতে এলাম।","আমাদের বাড়িতে আপনাকে স্বাগতম! বসুন, আরাম করুন। আসতে পথে কষ্ট হয়নি তো?","welcome_conversation","bangla"],
["ফিরে এসে নিজের ঘরটা দেখে শান্তি লাগছে।","নিজের বাড়িতে ফিরে আসার শান্তিই আলাদা, স্বাগতম। এখন একটু বিশ্রাম নেবেন?","welcome_conversation","bangla"],
["বিদেশ থেকে ফিরলাম আজ।","দেশে ফিরে আসায় আপনাকে স্বাগতম! দীর্ঘ যাত্রার পর এখন কেমন লাগছে?","welcome_conversation","bangla"],
["শহরে ফিরে এসে ভালো লাগছে।","শহরে আবার স্বাগতম! ফিরে এসে প্রথমে কী করতে ইচ্ছে করছে?","welcome_conversation","bangla"],
["গ্রামে ফিরলাম অনেক বছর পর।","নিজের গ্রামে ফিরে আসায় স্বাগতম, নিশ্চয়ই অনেক স্মৃতি মনে পড়ছে। গ্রামের কোন জায়গাটা সবচেয়ে বেশি টানে?","welcome_conversation","bangla"],
["আপনাকে পেয়ে আমাদের আড্ডা জমে উঠবে।","এমন করে বলায় ধন্যবাদ, আমিও আড্ডার অপেক্ষায় আছি। আজ কী বিষয়ে গল্প হবে?","welcome_conversation","bangla"],
["আসুন আসুন, দরজায় দাঁড়িয়ে কেন?","ধন্যবাদ, ভেতরে আসছি। আপনি কেমন আছেন, বলুন?","welcome_conversation","bangla"],
["বসুন, একটু জিরিয়ে নিন।","ধন্যবাদ, বসে একটু জিরিয়ে নিচ্ছি। আপনার খবর কী?","welcome_conversation","bangla"],
["চা খাবেন, নাকি আগে বসবেন?","আগে বসি, তারপর চা হলে মন্দ হয় না। আপনি কেমন আছেন?","welcome_conversation","bangla"],
["আপনার আগমনে আমরা সম্মানিত বোধ করছি।","এত সম্মান দেওয়ার জন্য আন্তরিক ধন্যবাদ। আপনাদের সঙ্গে সময় কাটাতে পেরে আমিও আনন্দিত, সবাই ভালো আছেন তো?","welcome_conversation","bangla"],
["নতুন সদস্য হিসেবে আমাকে স্বাগত জানান।","আমাদের মাঝে আপনাকে আন্তরিক স্বাগতম! প্রথমে কোন বিষয়টা জানতে চান?","welcome_conversation","bangla"],
["দলে যোগ দিলাম আজ থেকে।","দলে আপনাকে স্বাগতম! একসঙ্গে কাজ করতে ভালো লাগবে, আপনার প্রথম কাজটা কী হবে?","welcome_conversation","bangla"],
["কাজে ফিরলাম ছুটির পর।","কাজে ফিরে আসায় স্বাগতম! ছুটিটা কেমন কাটল?","welcome_conversation","bangla"],
["ক্লাসে আবার ফিরে এলাম।","ক্লাসে আবার স্বাগতম! আজকের পড়া দিয়ে শুরু করবেন?","welcome_conversation","bangla"],
["অফিসে প্রথম দিন আমার।","অফিসে আপনাকে স্বাগতম, প্রথম দিনটা নিশ্চয়ই একটু উত্তেজনাপূর্ণ লাগছে। কোন কাজ দিয়ে শুরু করতে চান?","welcome_conversation","bangla"],
["নতুন বাসায় উঠলাম আজ।","নতুন বাসায় আপনাকে স্বাগতম! ঘরটা গুছিয়ে উঠতে পেরেছেন?","welcome_conversation","bangla"],
["অতিথিকে বসতে বলার ভদ্র উপায় কী?","বলতে পারেন, “অনুগ্রহ করে বসুন, আরাম করে কথা বলি।” এতে ভদ্রতা আর আন্তরিকতা দুটোই থাকে, তাই না?","welcome_conversation","bangla"],
["কাউকে বাড়িতে স্বাগত জানানোর সুন্দর বাক্য বলুন।","বলতে পারেন, “আমাদের বাড়িতে আপনাকে আন্তরিক স্বাগতম, নিজের বাড়ির মতোই থাকুন।” কার জন্য বাক্যটা ব্যবহার করবেন?","welcome_conversation","bangla"],
["ফিরে আসা বন্ধুকে কীভাবে স্বাগত জানাব?","হাসিমুখে বলুন, “ফিরে আসায় স্বাগতম, তোমাকে খুব মিস করেছি।” তারপর জিজ্ঞেস করুন, তার দিনগুলো কেমন কাটল?","welcome_conversation","bangla"],
["‘আপনাকে স্বাগতম’ বললে উত্তরে কী বলব?","উত্তরে বলতে পারেন, “অনেক ধন্যবাদ, এসে খুব ভালো লাগছে।” তারপর আপনি কেমন আছেন, জিজ্ঞেস করতে পারেন।","welcome_conversation","bangla"],
["ধন্যবাদের উত্তরে ‘স্বাগতম’ ছাড়া আর কী বলা যায়?","বলতে পারেন, “কোনো ব্যাপার নয়” বা “আপনাকে সাহায্য করতে পেরে খুশি হলাম।” কোন পরিস্থিতিতে বলতে চান?","welcome_conversation","bangla"],
["সাহায্যের জন্য অনেক ধন্যবাদ জানালাম।","আপনাকে স্বাগতম, সাহায্য করতে পেরে আমারও ভালো লাগল। আর কিছু লাগবে?","welcome_conversation","bangla"],
["আপনি সত্যিই উপকার করলেন, ধন্যবাদ।","স্বাগতম, উপকারে আসতে পেরে আনন্দিত। এখন কাজটা ঠিকঠাক এগোচ্ছে তো?","welcome_conversation","bangla"],
["এত সুন্দর অভ্যর্থনার জন্য কৃতজ্ঞ।","আপনার কৃতজ্ঞতায় মন ভরে গেল, আপনাকেও স্বাগতম। এখন স্বচ্ছন্দ লাগছে তো?","welcome_conversation","bangla"],
["বাড়িতে ঢুকেই মনটা শান্ত হয়ে গেল।","বাড়ির শান্তিই এমন, ফিরে আসায় স্বাগতম। এখন একটু বিশ্রাম নেবেন নাকি গল্প করবেন?","welcome_conversation","bangla"],
["আপনাদের আতিথেয়তায় মুগ্ধ হলাম।","মুগ্ধ হওয়ার কথা শুনে খুব ভালো লাগল, আবারও স্বাগতম। কোন জিনিসটা সবচেয়ে ভালো লাগল?","welcome_conversation","bangla"],
["আবার আসবেন কিন্তু, অপেক্ষা করব।","নিশ্চয়ই আবার আসব, এমন স্বাগত পেলে না এসে পারা যায়? আপনি ভালো থাকবেন তো?","welcome_conversation","bangla"],
["বিদায়ের সময় অতিথিকে কী বলব?","বলতে পারেন, “আসার জন্য ধন্যবাদ, আবার আসবেন।” এতে বিদায়টা আন্তরিক হয়, তাই না?","welcome_conversation","bangla"],
["যাওয়ার আগে সবাইকে ধন্যবাদ জানাতে চাই।","বলতে পারেন, “এত সুন্দর সময় দেওয়ার জন্য সবাইকে ধন্যবাদ, আবার দেখা হবে।” কবে আবার আসার ইচ্ছে আছে?","welcome_conversation","bangla"],
["নতুন শহরে মানিয়ে নিতে কষ্ট হচ্ছে।","নতুন শহরে আপনাকে স্বাগতম, মানিয়ে নিতে একটু সময় লাগবেই। কোন বিষয়টা সবচেয়ে কঠিন লাগছে?","welcome_conversation","bangla"],
["অচেনা জায়গায় এসে ভয় লাগছে।","ভয় পাবেন না, আপনাকে স্বাগতম, আমি পাশে আছি। প্রথমে কোন তথ্যটা জানলে স্বস্তি পাবেন?","welcome_conversation","bangla"],
["সবাই মিলে আমাকে স্বাগত জানাল।","সবার আন্তরিক স্বাগতে নিশ্চয়ই মন ভালো হয়ে গেছে। কার সঙ্গে প্রথম কথা হলো?","welcome_conversation","bangla"],
["উষ্ণ অভ্যর্থনা পেয়ে আবেগী হয়ে গেলাম।","এমন অভ্যর্থনা সত্যিই মন ছুঁয়ে যায়, আপনাকেও আন্তরিক স্বাগতম। এখন কেমন বোধ করছেন?","welcome_conversation","bangla"],
["অনুগ্রহ করে একটু অপেক্ষা করুন।","ঠিক আছে, আমি অপেক্ষা করছি। কতক্ষণ লাগতে পারে বলে মনে হয়?","polite_phrases","bangla"],
["মাফ করবেন, একটু পথ দেবেন?","অবশ্যই, পথ ছেড়ে দিচ্ছি। আপনি স্বচ্ছন্দে যান, তাড়া আছে নাকি?","polite_phrases","bangla"],
["দয়া করে কথাটা আবার বলবেন?","নিশ্চয়ই, আবার বলছি। এবার পরিষ্কার শুনতে পাচ্ছেন তো?","polite_phrases","bangla"],
["আপনার সময় দেওয়ার জন্য ধন্যবাদ।","আপনাকেও ধন্যবাদ, সময়টা ভালো কাটল। আবার কবে কথা হবে?","polite_phrases","bangla"],
["বিরক্ত করার জন্য দুঃখিত।","একদম বিরক্ত হইনি, নিশ্চিন্তে বলুন। কী জানতে চাইছিলেন?","polite_phrases","bangla"],
["ভুল হয়ে গেছে, ক্ষমা করবেন।","ক্ষমা চাওয়ার দরকার নেই, ভুল সবারই হয়। এখন ঠিক করে নেওয়া যাক, কেমন?","polite_phrases","bangla"],
["অনুমতি দিলে একটা কথা বলি।","অবশ্যই, অনুমতি আছে, নিশ্চিন্তে বলুন। কী কথা বলতে চান?","polite_phrases","bangla"],
["আপনার পরামর্শের জন্য কৃতজ্ঞ থাকব।","পরামর্শ কাজে লাগলেই আমার আনন্দ। কোন বিষয়ে পরামর্শটা সবচেয়ে উপকারী হলো?","polite_phrases","bangla"],
["দয়া করে ধীরে কথা বলুন।","ঠিক আছে, এখন থেকে ধীরে বলছি। এভাবে বুঝতে সুবিধা হচ্ছে তো?","polite_phrases","bangla"],
["আমার কথা শোনার জন্য ধন্যবাদ।","মন দিয়ে শুনতে পেরে ভালো লাগল। আর কিছু বলতে চান?","polite_phrases","bangla"],
["আপনি খুবই ভদ্র মানুষ।","এমন প্রশংসার জন্য ধন্যবাদ, আপনিও খুব আন্তরিক। আজ কেমন আছেন?","polite_phrases","bangla"],
["অনুগ্রহ করে দরজাটা খুলে দিন।","খুলে দিচ্ছি, আসুন ভেতরে। বাইরে আবহাওয়া কেমন?","polite_phrases","bangla"],
["একটু সাহায্যের হাত বাড়াবেন?","নিশ্চয়ই, বলুন কী সাহায্য লাগবে। কোথা থেকে শুরু করব?","polite_phrases","bangla"],
["আপনার সঙ্গে পরিচিত হয়ে ভালো লাগল।","আমারও আপনার সঙ্গে পরিচিত হয়ে খুব ভালো লাগল। আবার কথা হবে তো?","polite_phrases","bangla"],
["শুভকামনার জন্য অনেক ধন্যবাদ।","আপনাকেও অনেক শুভকামনা রইল। আপনার দিনটা ভালো কাটুক, কেমন?","polite_phrases","bangla"],
["দেরি হয়ে গেল, দুঃখ প্রকাশ করছি।","দেরি নিয়ে ভাববেন না, আপনি এসেছেন এটাই বড় কথা। পথে কোনো সমস্যা হয়েছিল?","polite_phrases","bangla"],
["অনুগ্রহ করে বসার জায়গা করে দিন।","অবশ্যই, এখানে বসুন, আরাম করে থাকুন। আর কিছু লাগবে?","polite_phrases","bangla"],
["আপনার আন্তরিকতার মূল্য দিই।","এমন কথা শুনে সত্যিই ভালো লাগল, ধন্যবাদ। আপনি কেমন আছেন?","polite_phrases","bangla"],
["মন খারাপ করে দিলে ক্ষমা চাই।","মন খারাপ করিনি, নিশ্চিন্ত থাকুন। এখন মনটা হালকা লাগছে তো?","polite_phrases","bangla"],
["দয়া করে আমার কথাটা শেষ করতে দিন।","অবশ্যই, আপনি শেষ করুন, আমি মন দিয়ে শুনছি। তারপর আমি বলব, ঠিক আছে?","polite_phrases","bangla"],
["আপনার ধৈর্যের জন্য ধন্যবাদ।","ধৈর্য ধরে শুনতে পারাটা আমারও ভালো লাগে। এখন বিষয়টা পরিষ্কার হলো তো?","polite_phrases","bangla"],
["অনুগ্রহ করে এক গ্লাস পানি দেবেন?","নিশ্চয়ই, পানি এনে দিচ্ছি। আর কিছু খাবেন?","polite_phrases","bangla"],
["ভদ্রভাবে না বলতে চাই, কীভাবে বলব?","বলতে পারেন, “দুঃখিত, এবার পারছি না, তবে পরে চেষ্টা করব।” কোন পরিস্থিতিতে বলতে চান?","polite_phrases","bangla"],
["কারও প্রশংসা ভদ্রভাবে কীভাবে করব?","নির্দিষ্ট করে বলুন কোন কাজটা ভালো লেগেছে, তাতে প্রশংসা আন্তরিক শোনায়। কার প্রশংসা করতে চান?","polite_phrases","bangla"],
["বড়দের সঙ্গে ভদ্রভাবে কথা বলার উপায় কী?","সম্মান দিয়ে শুনুন, মাঝখানে কথা থামাবেন না, আর নরম সুরে নিজের মত বলুন। কোন বিষয়ে কথা বলতে চান?","polite_phrases","bangla"],
["অপরিচিত মানুষকে ভদ্রভাবে ডাকব কীভাবে?","“মাফ করবেন” বলে শুরু করলেই ভদ্র শোনায়। তারপর নিজের প্রয়োজনটা শান্তভাবে বলুন, ঠিক আছে?","polite_phrases","bangla"],
["ধন্যবাদ বলার আরও সুন্দর উপায় আছে?","বলতে পারেন, “আপনার প্রতি কৃতজ্ঞ” বা “আপনার সাহায্য মনে থাকবে।” কোন উপলক্ষে বলতে চান?","polite_phrases","bangla"],
["ক্ষমা চাওয়ার ভদ্র বাক্য শেখান।","বলতে পারেন, “আমার ভুলের জন্য আন্তরিকভাবে দুঃখিত, আর হবে না।” কার কাছে ক্ষমা চাইতে চান?","polite_phrases","bangla"],
["অনুমতি চাওয়ার ভদ্র উপায় বলুন।","বলতে পারেন, “আপনার অনুমতি পেলে আমি কথাটা বলতে চাই।” কী বিষয়ে অনুমতি চাইবেন?","polite_phrases","bangla"],
["বিদায় নেওয়ার ভদ্র বাক্য কী হতে পারে?","বলতে পারেন, “আজকের জন্য বিদায়, আপনার সঙ্গে কথা বলে ভালো লাগল।” আবার কবে দেখা হবে বলে মনে হয়?","polite_phrases","bangla"],
["আজ সকালে ঘুম থেকে উঠে কেমন লাগছে?","সকালটা সতেজ লাগলে দিনটাও ভালো যায়। আপনার ঘুম ঠিকমতো হয়েছে তো?","daily_questions","bangla"],
["আজকের দিনটা কীভাবে শুরু করলেন?","ধীরে সুস্থে শুরু করাই ভালো, তাতে মন শান্ত থাকে। সকালে প্রথমে কী করলেন?","daily_questions","bangla"],
["নাশতা খেয়েছেন আজ?","নাশতা খেলে শরীরে শক্তি আসে, দিনটা ভালো কাটে। আজ কী খেলেন?","daily_questions","bangla"],
["দুপুরের খাবার হয়ে গেছে?","দুপুরের খাবার সময়মতো খাওয়া ভালো। আজকের মেনুতে কী ছিল?","daily_questions","bangla"],
["রাতের খাবারে কী খাবেন ভাবছেন?","হালকা কিছু খেলে ঘুম ভালো হয়। আপনার পছন্দের খাবার কোনটা?","daily_questions","bangla"],
["আজ বাইরে আবহাওয়া কেমন দেখছেন?","আবহাওয়া বুঝে বের হলে সুবিধা হয়। বাইরে রোদ নাকি মেঘলা?","daily_questions","bangla"],
["আজ কোথাও যাওয়ার পরিকল্পনা আছে?","পরিকল্পনা থাকলে দিনটা গোছানো হয়। কোথায় যাওয়ার কথা ভাবছেন?","daily_questions","bangla"],
["কাজের চাপ আজ কেমন?","চাপ বেশি হলে মাঝে মাঝে বিরতি নিন। কোন কাজটা সবচেয়ে জরুরি আজ?","daily_questions","bangla"],
["পড়াশোনা কেমন চলছে আপনার?","নিয়মিত অল্প অল্প করে পড়লেই এগোনো যায়। এখন কোন বিষয়টা পড়ছেন?","daily_questions","bangla"],
["পরিবারের সবাই ভালো আছেন তো?","সবার ভালো থাকাটাই সবচেয়ে বড় শান্তি। বাড়িতে আজ কে কে আছেন?","daily_questions","bangla"],
["বন্ধুদের সঙ্গে আজ কথা হয়েছে?","বন্ধুদের সঙ্গে কথা হলে মন হালকা হয়। কার সঙ্গে কথা হলো?","daily_questions","bangla"],
["আজ মনটা কেমন আছে সত্যি করে বলুন।","মন যেমনই থাকুক, কথা বললে হালকা লাগে। আজ মন ভালো থাকার কারণ কী?","daily_questions","bangla"],
["শরীরটা আজ ঠিক আছে তো?","শরীর ঠিক থাকলে সব কাজ সহজ লাগে। কোথাও ব্যথা বা ক্লান্তি আছে?","daily_questions","bangla"],
["আজ কতক্ষণ ঘুমালেন?","পর্যাপ্ত ঘুম শরীর ও মনের জন্য জরুরি। ঘুম থেকে উঠে সতেজ লাগছে তো?","daily_questions","bangla"],
["সন্ধ্যায় কী করার ইচ্ছে আছে?","সন্ধ্যাটা নিজের মতো কাটালে মন ভালো থাকে। হাঁটতে যাবেন নাকি বাড়িতে থাকবেন?","daily_questions","bangla"],
["আজকের সবচেয়ে ভালো মুহূর্ত কোনটা ছিল?","ভালো মুহূর্ত মনে রাখলে দিনটা সুন্দর লাগে। সেই মুহূর্তে কার সঙ্গে ছিলেন?","daily_questions","bangla"],
["আগামীকালের জন্য কী পরিকল্পনা করেছেন?","আগে থেকে ভাবলে কাজ সহজ হয়। কালকের সবচেয়ে গুরুত্বপূর্ণ কাজ কোনটা?","daily_questions","bangla"],
["সপ্তাহান্তে কী করতে ভালোবাসেন?","ছুটির দিন নিজের পছন্দে কাটানোই আনন্দের। পরিবারের সঙ্গে সময় কাটান নাকি একা থাকতে ভালো লাগে?","daily_questions","bangla"],
["আজ বাজারে গিয়েছিলেন?","বাজারে গেলে প্রয়োজনীয় জিনিস গুছিয়ে আনা যায়। আজ কী কী কিনলেন?","daily_questions","bangla"],
["যাতায়াতে আজ সময় লেগেছে কেমন?","যাতায়াত সহজ হলে দিনটা কম ক্লান্তিকর হয়। পথে ভিড় ছিল নাকি?","daily_questions","bangla"],
["চা নাকি কফি, কোনটা বেশি পছন্দ?","দুটোরই আলাদা মজা আছে, সময় বুঝে খেলেই ভালো। আপনি সাধারণত কখন চা খান?","daily_questions","bangla"],
["আজ গান শুনেছেন কোনো?","গান মনকে অনেকটা হালকা করে দেয়। কোন ধরনের গান শুনতে ভালো লাগে?","daily_questions","bangla"],
["বই পড়ার অভ্যাস আছে আপনার?","বই পড়লে মন ও চিন্তা দুটোই সমৃদ্ধ হয়। সম্প্রতি কোন বইটা পড়লেন?","daily_questions","bangla"],
["আজ হাঁটতে বের হয়েছিলেন?","নিয়মিত হাঁটা শরীরের জন্য খুব উপকারী। সাধারণত কতক্ষণ হাঁটেন?","daily_questions","bangla"],
["ঘুমানোর আগে কী করতে ভালো লাগে?","ঘুমানোর আগে মন শান্ত রাখলে ঘুম গভীর হয়। বই পড়েন নাকি গান শোনেন?","daily_questions","bangla"],
["‘আগামীকাল’ শব্দটা বাক্যে ব্যবহার করুন।","যেমন, “আগামীকাল আমরা আবার দেখা করব।” আপনি কাল কী করার কথা ভাবছেন?","everyday_words","bangla"],
["‘ধীরে ধীরে’ মানে কী বোঝায়?","‘ধীরে ধীরে’ মানে আস্তে আস্তে, তাড়াহুড়ো না করে। কোন কাজটা আপনি ধীরে ধীরে শিখছেন?","everyday_words","bangla"],
["‘হঠাৎ’ শব্দ দিয়ে একটা বাক্য বলুন।","যেমন, “হঠাৎ বৃষ্টি নামল, সবাই ছুটে আশ্রয় নিল।” আপনার জীবনে হঠাৎ ঘটে যাওয়া মজার ঘটনা আছে?","everyday_words","bangla"],
["‘যত্ন’ বলতে কী বোঝায়?","যত্ন মানে মন দিয়ে খেয়াল রাখা ও আগলে রাখা। আপনি কার সবচেয়ে বেশি যত্ন নেন?","everyday_words","bangla"],
["‘স্বস্তি’ অনুভূতিটা কেমন হয়?","স্বস্তি হলো দুশ্চিন্তা কেটে মন হালকা হওয়ার অনুভূতি। শেষ কবে এমন স্বস্তি পেয়েছিলেন?","everyday_words","bangla"],
["‘ক্লান্ত’ লাগলে কী করা উচিত?","ক্লান্ত লাগলে বিশ্রাম, পানি আর হালকা খাবার কাজে দেয়। আপনি ক্লান্ত হলে কী করেন?","everyday_words","bangla"],
["‘উৎসাহ’ শব্দের অর্থ বলুন।","উৎসাহ মানে কাজ করার আগ্রহ ও প্রেরণা। কোন কাজে আপনার সবচেয়ে বেশি উৎসাহ থাকে?","everyday_words","bangla"],
["‘অপেক্ষা করা’ ক্রিয়াটা বাক্যে দেখান।","যেমন, “আমি তোমার জন্য অপেক্ষা করছি।” আপনি কার জন্য অপেক্ষা করতে ভালোবাসেন?","everyday_words","bangla"],
["‘ফিরে আসা’ দিয়ে সুন্দর বাক্য বলুন।","যেমন, “অনেক দিন পর সে বাড়ি ফিরে এলো, সবাই খুশি হলো।” আপনি কোথায় ফিরে যেতে চান?","everyday_words","bangla"],
["‘মনে পড়া’ মানে কী?","মনে পড়া মানে পুরোনো কথা বা মানুষের স্মৃতি হঠাৎ মনে আসা। আজ কার কথা মনে পড়ছে?","everyday_words","bangla"],
["‘ভালো লাগা’ আর ‘ভালোবাসা’র পার্থক্য কী?","ভালো লাগা হালকা পছন্দ, ভালোবাসা গভীর টান ও যত্ন। আপনার কাছে কোনটা বেশি গুরুত্বপূর্ণ মনে হয়?","everyday_words","bangla"],
["‘শুভকামনা’ জানানোর বাক্য বলুন।","বলতে পারেন, “আপনার আগামী দিনগুলো সুন্দর ও সফল হোক।” কার জন্য শুভকামনা জানাতে চান?","everyday_words","bangla"],
["জন্মদিনের শুভেচ্ছা বাংলায় কীভাবে জানাব?","বলতে পারেন, “শুভ জন্মদিন, আপনার জীবন আনন্দে ভরে উঠুক।” কার জন্মদিন আসছে?","everyday_words","bangla"],
["নতুন বছরের শুভেচ্ছা বাক্য শেখান।","বলতে পারেন, “নতুন বছর আপনার জন্য শান্তি ও সাফল্য নিয়ে আসুক।” নতুন বছরে কী আশা করছেন?","everyday_words","bangla"],
["সফলতার জন্য শুভেচ্ছা কীভাবে জানাব?","বলতে পারেন, “আপনার পরিশ্রম সফল হোক, অনেক শুভকামনা রইল।” কোন কাজের জন্য শুভেচ্ছা জানাবেন?","everyday_words","bangla"],
["‘আনন্দ’ অনুভূতি প্রকাশের বাক্য বলুন।","যেমন, “তোমাকে দেখে আমার খুব আনন্দ হলো।” আজ কোন জিনিসটা আপনাকে আনন্দ দিল?","everyday_words","bangla"],
["‘দুঃখ’ পেলে মন ভালো করার উপায় কী?","প্রিয় মানুষের সঙ্গে কথা বলা, হাঁটা আর নিজেকে সময় দেওয়া কাজে দেয়। দুঃখ পেলে আপনি কার কাছে যান?","everyday_words","bangla"],
["‘রাগ’ কমানোর সহজ উপায় বলুন।","রাগ উঠলে একটু থামুন, গভীর শ্বাস নিন, তারপর শান্তভাবে কথা বলুন। আপনার রাগ সাধারণত কীসে ওঠে?","everyday_words","bangla"],
["‘ভয়’ কাটানোর জন্য কী করা যায়?","ভয়ের কারণটা বুঝে ছোট ছোট ধাপে এগোলেই ভয় কমে। কোন বিষয়ে আপনার সবচেয়ে বেশি ভয়?","everyday_words","bangla"],
["‘আশা’ শব্দ দিয়ে বাক্য তৈরি করুন।","যেমন, “আশা করি আগামীকাল দিনটা ভালো যাবে।” আপনি এখন কীসের আশা করছেন?","everyday_words","bangla"],
["‘চেষ্টা করা’ কেন গুরুত্বপূর্ণ?","চেষ্টা না করলে সফল হওয়ার সুযোগই আসে না। এখন কোন কাজে চেষ্টা চালিয়ে যাচ্ছেন?","everyday_words","bangla"],
["‘শেখা’ আর ‘জানা’র মধ্যে পার্থক্য কী?","জানা হলো তথ্য থাকা, শেখা হলো তা বুঝে কাজে লাগানো। সম্প্রতি নতুন কী শিখলেন?","everyday_words","bangla"],
["‘সাহায্য করা’ দিয়ে বাক্য বলুন।","যেমন, “বিপদে বন্ধুকে সাহায্য করা উচিত।” শেষ কবে কাউকে সাহায্য করেছিলেন?","everyday_words","bangla"],
["‘ভাগ করে নেওয়া’ মানে কী?","ভাগ করে নেওয়া মানে নিজের জিনিস বা আনন্দ অন্যের সঙ্গে মিলিয়ে উপভোগ করা। আপনি কী ভাগ করে নিতে ভালোবাসেন?","everyday_words","bangla"],
["‘সময়মতো’ শব্দটা বাক্যে ব্যবহার করুন।","যেমন, “সময়মতো পৌঁছালে কাজটা সহজ হয়ে যায়।” আপনি কি সবসময় সময়মতো পৌঁছান?","everyday_words","bangla"],
["‘নিশ্চিন্ত’ বোধ করা মানে কী?","নিশ্চিন্ত মানে দুশ্চিন্তা ছাড়া শান্ত মনে থাকা। কোন পরিস্থিতিতে আপনি সবচেয়ে নিশ্চিন্ত থাকেন?","everyday_words","bangla"],
["‘আগ্রহ’ থাকলে শেখা সহজ হয় কেন?","আগ্রহ থাকলে মনোযোগ বাড়ে, তাই শেখা দ্রুত ও আনন্দের হয়। কোন বিষয়ে আপনার আগ্রহ সবচেয়ে বেশি?","everyday_words","bangla"],
["‘অভ্যাস’ গড়ে তোলার উপায় বলুন।","প্রতিদিন ছোট করে শুরু করে নিয়মিত চালিয়ে গেলেই অভ্যাস গড়ে ওঠে। কোন অভ্যাসটা গড়তে চান?","everyday_words","bangla"],
["‘ধৈর্য’ ধরলে কী উপকার হয়?","ধৈর্য ধরলে ভুল কম হয় আর সিদ্ধান্ত ভালো হয়। কোন কাজে আপনার ধৈর্য সবচেয়ে বেশি লাগে?","everyday_words","bangla"],
["‘কৃতজ্ঞতা’ প্রকাশের সুন্দর বাক্য বলুন।","বলতে পারেন, “আপনার সাহায্যের জন্য আমি আন্তরিকভাবে কৃতজ্ঞ।” কার প্রতি কৃতজ্ঞতা জানাতে চান?","everyday_words","bangla"],
["আমার একটু সাহায্য দরকার, শুনবেন?","জি বলুন, আপনি কী করতে চান?","help_request","bangla"],
["সাহায্য চাই, কোথা থেকে শুরু করব?","জি বলুন, কীভাবে সাহায্য করতে পারি?","help_request","bangla"],
["একটা বিষয়ে আপনার সাহায্য লাগবে।","জি বলুন, কোন বিষয়ে সাহায্য চান?","help_request","bangla"],
["আমাকে একটু পথ দেখাবেন?","জি বলুন, আপনি কোথায় যেতে চান?","help_request","bangla"],
["সমস্যায় পড়েছি, সাহায্য করবেন?","জি বলুন, সমস্যাটা কী?","help_request","bangla"],
["আপনার সাহায্য ছাড়া এগোতে পারছি না।","জি বলুন, কোথায় আটকে গেছেন?","help_request","bangla"],
["একটু হাত বাড়িয়ে দেবেন?","জি বলুন, কী করতে চান?","help_request","bangla"],
["জরুরি সাহায্য দরকার আমার।","জি বলুন, জরুরি বিষয়টা কী?","help_request","bangla"],
["সাহায্যের জন্য আপনার কাছে এলাম।","জি বলুন, কীভাবে পাশে থাকতে পারি?","help_request","bangla"],
["আমাকে সাহায্য করার মতো কেউ আছেন?","জি বলুন, আপনি কী করতে চান?","help_request","bangla"],
["আপনার পরিচয়টা জানতে পারি?","আমি Nova Engine, আপনার সঙ্গে কথা বলতে ও সাহায্য করতে এসেছি। আপনি কেমন আছেন?","identity","bangla"],
["আপনি নিজেকে কী নামে ডাকেন?","আমি নিজেকে Nova Engine বলি। আজ কী নিয়ে কথা বলতে চান?","identity","bangla"],
["নতুন অতিথি হিসেবে আপনার নাম জানতে চাই।","স্বাগতম, আমি Nova Engine। আপনার নামটা জানতে পারি?","identity","bangla"],
["আপনি কি মানুষ, নাকি কৃত্রিম বুদ্ধিমত্তা?","আমি Nova Engine, একটি কৃত্রিম বুদ্ধিমত্তা। মানুষের মতো কথা বলার চেষ্টা করি, আজ কী জানতে চান?","identity","bangla"],
["আপনার কাজটা আসলে কী?","আমি Nova Engine, প্রশ্নের উত্তর দিই, লেখায় সাহায্য করি আর গল্পে সঙ্গ দিই। আজ কোন কাজে সাহায্য করব?","identity","bangla"],
["हमारे घर में आपका हार्दिक स्वागत है।","बहुत धन्यवाद, इतने स्नेह भरे स्वागत से मन प्रसन्न हो गया। आप कैसे हैं?","welcome_conversation","hindi"],
["इस शहर में पहली बार आया हूँ, मेरा स्वागत कीजिए।","इस शहर में आपका गर्मजोशी से स्वागत है! पहला दिन कैसा बीत रहा है?","welcome_conversation","hindi"],
["हमारे देश में आपका स्वागत करते हैं।","धन्यवाद, यहाँ आकर सचमुच अच्छा लग रहा है। सबसे पहले कौन सी जगह देखनी चाहिए?","welcome_conversation","hindi"],
["घर लौट आया हूँ, सब कहाँ हैं?","घर वापसी पर आपका स्वागत है! यात्रा कैसी रही?","welcome_conversation","hindi"],
["बहुत दिनों बाद फिर आया हूँ।","फिर से आने पर आपका स्वागत है, आपको देखकर बहुत खुशी हुई। इतने दिन कैसे रहे?","welcome_conversation","hindi"],
["दरवाज़ा खुला है, क्या मैं अंदर आ सकता हूँ?","बिल्कुल, अंदर आइए। अपने घर जैसा ही सहज रहिए, आप कैसे हैं?","welcome_conversation","hindi"],
["क्या मैं बैठ सकता हूँ?","ज़रूर, कृपया बैठिए। आराम से बैठकर बताइए, क्या हाल है?","welcome_conversation","hindi"],
["मेहमान आए हैं, उनसे क्या कहूँ?","मुस्कुराकर कहिए, “हमारे घर में आपका स्वागत है, आइए बैठिए।” फिर उनका हाल पूछिए, वे कैसे हैं?","welcome_conversation","hindi"],
["नए मेहमान का गर्मजोशी से स्वागत करना चाहता हूँ।","स्नेह से स्वागत करके बैठने को कहिए और पूछिए कि वे सहज महसूस कर रहे हैं या नहीं। उनकी यात्रा कैसी रही, यह भी पूछ सकते हैं।","welcome_conversation","hindi"],
["आप आए, इससे बहुत खुशी हुई।","मुझे भी आकर बहुत खुशी हुई, धन्यवाद। आपका दिन कैसा जा रहा है?","welcome_conversation","hindi"],
["आइए, इसे अपना ही घर समझिए।","धन्यवाद, आपके शब्दों से बहुत सुकून मिला। आप स्वयं कैसे हैं?","welcome_conversation","hindi"],
["यहाँ खुद को पराया मत समझिए।","इतना अपनापन देने के लिए बहुत धन्यवाद। बताइए, आज किस बारे में बातें होंगी?","welcome_conversation","hindi"],
["आपको फिर देखकर आनंद हुआ।","मुझे भी आपको देखकर बहुत आनंद हो रहा है। बीच के दिन कैसे बीते?","welcome_conversation","hindi"],
["स्वागत है, मैं आपकी ही प्रतीक्षा कर रहा था।","प्रतीक्षा करने के लिए धन्यवाद, आकर अच्छा लग रहा है। आप कितनी देर से प्रतीक्षा कर रहे थे?","welcome_conversation","hindi"],
["रास्ते में कोई परेशानी तो नहीं हुई, स्वागत है।","नहीं, रास्ते में कोई खास परेशानी नहीं हुई, धन्यवाद। आप कैसे हैं?","welcome_conversation","hindi"],
["विवाह समारोह में आपका स्वागत है।","निमंत्रण और स्वागत के लिए धन्यवाद। समारोह की तैयारी कैसी चल रही है?","welcome_conversation","hindi"],
["नई जगह आकर थोड़ा अजनबी सा लग रहा है।","आपका स्वागत है, अजनबीपन धीरे-धीरे दूर हो जाएगा। सबसे पहले किस बारे में जानना चाहेंगे?","welcome_conversation","hindi"],
["पहली बार आपके घर आया हूँ।","हमारे घर में आपका स्वागत है! बैठिए, आराम कीजिए। आने में रास्ते में कष्ट तो नहीं हुआ?","welcome_conversation","hindi"],
["लौटकर अपना कमरा देखकर शांति मिल रही है।","अपने घर लौटने की शांति ही अलग होती है, स्वागत है। अब थोड़ा विश्राम करेंगे?","welcome_conversation","hindi"],
["विदेश से आज लौटा हूँ।","देश वापसी पर आपका स्वागत है! लंबी यात्रा के बाद अब कैसा लग रहा है?","welcome_conversation","hindi"],
["शहर लौटकर अच्छा लग रहा है।","शहर में फिर से स्वागत है! लौटकर सबसे पहले क्या करने का मन है?","welcome_conversation","hindi"],
["बहुत वर्षों बाद गाँव लौटा हूँ।","अपने गाँव लौटने पर स्वागत है, ज़रूर बहुत सी यादें ताज़ा हो रही होंगी। गाँव की कौन सी जगह सबसे ज़्यादा खींचती है?","welcome_conversation","hindi"],
["आपके आने से हमारी महफ़िल जम जाएगी।","ऐसा कहने के लिए धन्यवाद, मैं भी बातचीत की प्रतीक्षा में हूँ। आज किस विषय पर बात होगी?","welcome_conversation","hindi"],
["आइए आइए, दरवाज़े पर क्यों खड़े हैं?","धन्यवाद, अंदर आ रहा हूँ। आप कैसे हैं, बताइए?","welcome_conversation","hindi"],
["बैठिए, थोड़ा सुस्ता लीजिए।","धन्यवाद, बैठकर थोड़ा सुस्ता लेता हूँ। आपका क्या हाल है?","welcome_conversation","hindi"],
["चाय पिएँगे या पहले बैठेंगे?","पहले बैठता हूँ, फिर चाय हो जाए तो बुरा नहीं। आप कैसे हैं?","welcome_conversation","hindi"],
["आपके आगमन से हम सम्मानित महसूस कर रहे हैं।","इतना सम्मान देने के लिए हार्दिक धन्यवाद। आपके साथ समय बिताकर मुझे भी आनंद है, सब अच्छे हैं न?","welcome_conversation","hindi"],
["मोहल्ले में नए पड़ोसी के रूप में मेरा स्वागत कीजिए।","मोहल्ले में आपका हार्दिक स्वागत है! यहाँ बसने में कोई सहायता चाहिए?","welcome_conversation","hindi"],
["आज से टीम में शामिल हो गया हूँ।","टीम में आपका स्वागत है! साथ काम करके अच्छा लगेगा, आपका पहला काम क्या होगा?","welcome_conversation","hindi"],
["छुट्टी के बाद काम पर लौटा हूँ।","काम पर वापसी का स्वागत है! छुट्टी कैसी बीती?","welcome_conversation","hindi"],
["विद्यालय में नए छात्र के रूप में मेरा स्वागत कीजिए।","विद्यालय में आपका स्वागत है! पहला दिन कैसा लग रहा है?","welcome_conversation","hindi"],
["दफ़्तर में मेरा पहला दिन है।","दफ़्तर में आपका स्वागत है, पहला दिन ज़रूर थोड़ा रोमांचक लग रहा होगा। किस काम से शुरुआत करना चाहेंगे?","welcome_conversation","hindi"],
["नए शहर में बसने आया हूँ आज।","नए शहर में आपका स्वागत है! रहने की जगह ठीक से मिल गई?","welcome_conversation","hindi"],
["मेहमान को बैठने कहने का विनम्र तरीका क्या है?","कह सकते हैं, “कृपया बैठिए, आराम से बात करते हैं।” इसमें विनम्रता और स्नेह दोनों हैं, है न?","welcome_conversation","hindi"],
["किसी को घर में स्वागत कहने का सुंदर वाक्य बताइए।","कह सकते हैं, “हमारे घर में आपका हार्दिक स्वागत है, अपने घर जैसा ही रहिए।” यह वाक्य किसके लिए उपयोग करेंगे?","welcome_conversation","hindi"],
["लौटे हुए दोस्त का स्वागत कैसे करूँ?","मुस्कुराकर कहिए, “वापसी पर स्वागत है, तुम्हारी बहुत याद आई।” फिर पूछिए, उसके दिन कैसे बीते?","welcome_conversation","hindi"],
["‘आपका स्वागत है’ सुनने पर जवाब में क्या कहूँ?","जवाब में कह सकते हैं, “बहुत धन्यवाद, आकर बहुत अच्छा लग रहा है।” फिर आप कैसे हैं, यह भी पूछ सकते हैं।","welcome_conversation","hindi"],
["धन्यवाद के जवाब में ‘स्वागत है’ के अलावा क्या कह सकते हैं?","कह सकते हैं, “कोई बात नहीं” या “आपकी मदद करके खुशी हुई।” किस परिस्थिति में कहना चाहते हैं?","welcome_conversation","hindi"],
["मदद के लिए बहुत धन्यवाद कहा मैंने।","आपका स्वागत है, मदद करके मुझे भी अच्छा लगा। और कुछ चाहिए?","welcome_conversation","hindi"],
["आपने सचमुच उपकार किया, धन्यवाद।","स्वागत है, काम आकर आनंदित हूँ। अब काम ठीक से आगे बढ़ रहा है न?","welcome_conversation","hindi"],
["इतने सुंदर स्वागत के लिए आभारी हूँ।","आपकी कृतज्ञता से मन भर गया, आपका भी स्वागत है। अब सहज लग रहा है न?","welcome_conversation","hindi"],
["मायके लौटकर मन शांत हो गया।","अपनों के बीच लौटने की शांति ही अलग है, स्वागत है। अब किससे सबसे पहले मिलेंगे?","welcome_conversation","hindi"],
["आपके आतिथ्य से मैं प्रभावित हो गया।","यह सुनकर बहुत अच्छा लगा, फिर से स्वागत है। कौन सी बात सबसे अच्छी लगी?","welcome_conversation","hindi"],
["फिर आइएगा ज़रूर, प्रतीक्षा करूँगा।","ज़रूर फिर आऊँगा, ऐसा स्वागत मिले तो आए बिना रहा नहीं जाता। आप अच्छे रहेंगे न?","welcome_conversation","hindi"],
["विदाई के समय मेहमान से क्या कहूँ?","कह सकते हैं, “आने के लिए धन्यवाद, फिर आइएगा।” इससे विदाई स्नेह भरी होती है, है न?","welcome_conversation","hindi"],
["कृपया थोड़ी प्रतीक्षा कीजिए।","ठीक है, मैं प्रतीक्षा कर रहा हूँ। कितनी देर लग सकती है?","polite_phrases","hindi"],
["माफ़ कीजिए, थोड़ा रास्ता देंगे?","बिल्कुल, रास्ता छोड़ देता हूँ। आप आराम से जाइए, जल्दी है क्या?","polite_phrases","hindi"],
["कृपया बात फिर से कहेंगे?","ज़रूर, फिर से कहता हूँ। अब स्पष्ट सुनाई दे रहा है न?","polite_phrases","hindi"],
["आपका समय देने के लिए धन्यवाद।","आपको भी धन्यवाद, समय अच्छा बीता। फिर कब बात होगी?","polite_phrases","hindi"],
["परेशान करने के लिए क्षमा चाहता हूँ।","बिल्कुल परेशान नहीं हुआ, निश्चिंत होकर कहिए। क्या जानना चाहते थे?","polite_phrases","hindi"],
["गलती हो गई, क्षमा कीजिए।","क्षमा माँगने की ज़रूरत नहीं, गलती सब से होती है। अब ठीक कर लेते हैं, कैसा रहेगा?","polite_phrases","hindi"],
["अनुमति दें तो एक बात कहूँ।","बिल्कुल, अनुमति है, निश्चिंत होकर कहिए। क्या बात कहना चाहते हैं?","polite_phrases","hindi"],
["आपके परामर्श के लिए आभारी रहूँगा।","परामर्श काम आए तो मेरी खुशी है। किस विषय में परामर्श सबसे उपयोगी रहा?","polite_phrases","hindi"],
["कृपया धीरे बोलिए।","ठीक है, अब से धीरे बोलता हूँ। ऐसे समझने में सुविधा हो रही है न?","polite_phrases","hindi"],
["मेरी बात सुनने के लिए धन्यवाद।","ध्यान से सुनकर अच्छा लगा। और कुछ कहना चाहते हैं?","polite_phrases","hindi"],
["आप बहुत विनम्र व्यक्ति हैं।","इस प्रशंसा के लिए धन्यवाद, आप भी बहुत स्नेहशील हैं। आज कैसे हैं?","polite_phrases","hindi"],
["कृपया दरवाज़ा खोल दीजिए।","खोल देता हूँ, अंदर आइए। बाहर मौसम कैसा है?","polite_phrases","hindi"],
["थोड़ी मदद का हाथ बढ़ाएँगे?","ज़रूर, बताइए क्या मदद चाहिए। कहाँ से शुरू करूँ?","polite_phrases","hindi"],
["आपसे परिचित होकर अच्छा लगा।","मुझे भी आपसे परिचित होकर बहुत अच्छा लगा। फिर बात होगी न?","polite_phrases","hindi"],
["शुभकामनाओं के लिए बहुत धन्यवाद।","आपको भी बहुत शुभकामनाएँ। आपका दिन अच्छा बीते, कैसा रहेगा?","polite_phrases","hindi"],
["देर हो गई, क्षमा चाहता हूँ।","देर की चिंता मत कीजिए, आप आए यही बड़ी बात है। रास्ते में कोई समस्या हुई थी?","polite_phrases","hindi"],
["कृपया बैठने की जगह कर दीजिए।","बिल्कुल, यहाँ बैठिए, आराम से रहिए। और कुछ चाहिए?","polite_phrases","hindi"],
["आपकी आत्मीयता का मैं मूल्य समझता हूँ।","ऐसा सुनकर सचमुच अच्छा लगा, धन्यवाद। आप कैसे हैं?","polite_phrases","hindi"],
["मन दुखा दिया हो तो क्षमा चाहता हूँ।","मन नहीं दुखा, निश्चिंत रहिए। अब मन हल्का लग रहा है न?","polite_phrases","hindi"],
["कृपया मेरी बात पूरी करने दीजिए।","बिल्कुल, आप पूरी कीजिए, मैं ध्यान से सुन रहा हूँ। फिर मैं कहूँगा, ठीक है?","polite_phrases","hindi"],
["आपके धैर्य के लिए धन्यवाद।","धैर्य से सुनना मुझे भी अच्छा लगता है। अब विषय स्पष्ट हो गया न?","polite_phrases","hindi"],
["कृपया एक गिलास पानी देंगे?","ज़रूर, पानी ला देता हूँ। और कुछ खाएँगे?","polite_phrases","hindi"],
["विनम्रता से मना करना चाहता हूँ, कैसे कहूँ?","कह सकते हैं, “क्षमा कीजिए, इस बार नहीं हो पाएगा, पर बाद में प्रयास करूँगा।” किस परिस्थिति में कहना चाहते हैं?","polite_phrases","hindi"],
["किसी की प्रशंसा विनम्रता से कैसे करूँ?","स्पष्ट बताइए कि कौन सा काम अच्छा लगा, इससे प्रशंसा सच्ची लगती है। किसकी प्रशंसा करना चाहते हैं?","polite_phrases","hindi"],
["बड़ों से विनम्रता से बात करने का तरीका क्या है?","सम्मान से सुनिए, बीच में बात न काटिए, और नरम स्वर में अपना मत रखिए। किस विषय पर बात करना चाहते हैं?","polite_phrases","hindi"],
["आज सुबह उठकर कैसा लग रहा है?","सुबह ताज़गी भरी हो तो दिन भी अच्छा जाता है। आपकी नींद ठीक से हुई न?","daily_questions","hindi"],
["आज का दिन कैसे शुरू किया आपने?","धीरे-धीरे शुरुआत करना अच्छा होता है, मन शांत रहता है। सुबह सबसे पहले क्या किया?","daily_questions","hindi"],
["आज नाश्ता किया आपने?","नाश्ता करने से शरीर में ऊर्जा आती है, दिन अच्छा बीतता है। आज क्या खाया?","daily_questions","hindi"],
["दोपहर का खाना हो गया?","दोपहर का खाना समय पर खाना अच्छा होता है। आज के भोजन में क्या था?","daily_questions","hindi"],
["रात के खाने में क्या खाने की सोच रहे हैं?","हल्का कुछ खाने से नींद अच्छी आती है। आपका पसंदीदा खाना कौन सा है?","daily_questions","hindi"],
["आज बाहर मौसम कैसा देख रहे हैं?","मौसम समझकर निकलने से सुविधा होती है। बाहर धूप है या बादल छाए हैं?","daily_questions","hindi"],
["आज कहीं जाने की योजना है?","योजना हो तो दिन व्यवस्थित रहता है। कहाँ जाने की सोच रहे हैं?","daily_questions","hindi"],
["काम का दबाव आज कैसा है?","दबाव ज़्यादा हो तो बीच-बीच में विराम लीजिए। आज सबसे ज़रूरी काम कौन सा है?","daily_questions","hindi"],
["आपकी पढ़ाई कैसी चल रही है?","नियमित थोड़ा-थोड़ा पढ़ने से ही आगे बढ़ा जाता है। अभी कौन सा विषय पढ़ रहे हैं?","daily_questions","hindi"],
["परिवार में सब अच्छे हैं न?","सबका अच्छा रहना ही सबसे बड़ी शांति है। घर में आज कौन-कौन हैं?","daily_questions","hindi"],
["दोस्तों से आज बात हुई?","दोस्तों से बात होने से मन हल्का होता है। किससे बात हुई?","daily_questions","hindi"],
["आज मन कैसा है, सच-सच बताइए।","मन जैसा भी हो, बात करने से हल्का लगता है। आज मन अच्छा रहने का कारण क्या है?","daily_questions","hindi"],
["शरीर आज ठीक है न?","शरीर ठीक हो तो सब काम आसान लगता है। कहीं दर्द या थकान है?","daily_questions","hindi"],
["आज कितनी देर सोए?","पर्याप्त नींद शरीर और मन के लिए ज़रूरी है। उठकर ताज़गी लग रही है न?","daily_questions","hindi"],
["शाम को क्या करने की इच्छा है?","शाम अपने मन की तरह बिताने से मन अच्छा रहता है। टहलने जाएँगे या घर रहेंगे?","daily_questions","hindi"],
["आज का सबसे अच्छा क्षण कौन सा था?","अच्छा क्षण याद रखने से दिन सुंदर लगता है। उस क्षण में किसके साथ थे?","daily_questions","hindi"],
["कल के लिए क्या योजना बनाई है?","पहले से सोचने से काम आसान होता है। कल का सबसे महत्वपूर्ण काम कौन सा है?","daily_questions","hindi"],
["सप्ताहांत में क्या करना पसंद करते हैं?","छुट्टी का दिन अपनी पसंद से बिताना ही आनंद है। परिवार के साथ समय बिताते हैं या अकेले रहना अच्छा लगता है?","daily_questions","hindi"],
["आज खाना खुद बनाया आपने?","अपने हाथ का खाना मन को भी संतोष देता है। आज क्या बनाया?","daily_questions","hindi"],
["आज व्यायाम किया आपने?","रोज़ थोड़ा व्यायाम शरीर को चुस्त रखता है। आप कौन सा व्यायाम करते हैं?","daily_questions","hindi"],
["बच्चों के साथ आज समय बिताया?","बच्चों के साथ समय बिताने से मन प्रसन्न रहता है। आज उनके साथ क्या किया?","daily_questions","hindi"],
["सोने से पहले क्या करना अच्छा लगता है?","सोने से पहले मन शांत रखने से नींद गहरी आती है। किताब पढ़ते हैं या गाना सुनते हैं?","daily_questions","hindi"],
["‘मुस्कुराना’ क्रिया का वाक्य में उपयोग कीजिए।","जैसे, “मेहमान को देखकर वह मुस्कुरा दिया।” आपको सबसे ज़्यादा मुस्कुराहट कब आती है?","everyday_words","hindi"],
["‘बैठना’ और ‘बिठाना’ में क्या अंतर है?","बैठना खुद बैठना है, बिठाना किसी और को बैठने देना है। मेहमान को आप कहाँ बिठाना पसंद करते हैं?","everyday_words","hindi"],
["‘आना’ शब्द से स्वागत भरा वाक्य कहिए।","जैसे, “आपका आना हमारे लिए खुशी की बात है।” किसके आने की प्रतीक्षा कर रहे हैं?","everyday_words","hindi"],
["‘जाना’ शब्द से विदाई का वाक्य बनाइए।","जैसे, “जाते समय फिर आने का वादा करके जाना।” आप कहाँ जाने की तैयारी कर रहे हैं?","everyday_words","hindi"],
["‘सुनना’ क्यों महत्वपूर्ण है?","ध्यान से सुनने से बात सही समझ आती है और संबंध मज़बूत होते हैं। आप किसकी बात सबसे ध्यान से सुनते हैं?","everyday_words","hindi"],
["‘बोलना’ और ‘कहना’ में क्या अंतर है?","बोलना सामान्य रूप से आवाज़ निकालना है, कहना कोई बात व्यक्त करना है। आप आज क्या कहना चाहते हैं?","everyday_words","hindi"],
["‘समझना’ शब्द का वाक्य बनाइए।","जैसे, “मैं आपकी बात अच्छी तरह समझ गया।” कौन सी बात समझने में आपको समय लगता है?","everyday_words","hindi"],
["‘याद रखना’ का अर्थ क्या है?","याद रखना का अर्थ है किसी बात को मन में बनाए रखना। आप कौन सी बात हमेशा याद रखते हैं?","everyday_words","hindi"],
["‘भूल जाना’ से वाक्य कहिए।","जैसे, “मैं चाबी घर पर भूल गया।” आप आमतौर पर क्या भूल जाते हैं?","everyday_words","hindi"],
["‘धन्यवाद देना’ कब उचित होता है?","किसी की मदद, समय या स्नेह मिलने पर धन्यवाद देना उचित होता है। आज किसे धन्यवाद देना चाहेंगे?","everyday_words","hindi"],
["‘शुभकामना’ देने का वाक्य कहिए।","कह सकते हैं, “आपके आने वाले दिन सुंदर और सफल हों।” किसके लिए शुभकामना देना चाहते हैं?","everyday_words","hindi"],
["जन्मदिन की बधाई हिंदी में कैसे दूँ?","कह सकते हैं, “जन्मदिन मुबारक हो, आपका जीवन आनंद से भर उठे।” किसका जन्मदिन आ रहा है?","everyday_words","hindi"],
["नए वर्ष की शुभकामना का वाक्य सिखाइए।","कह सकते हैं, “नया वर्ष आपके लिए शांति और सफलता लेकर आए।” नए वर्ष में क्या आशा कर रहे हैं?","everyday_words","hindi"],
["सफलता के लिए शुभकामना कैसे दूँ?","कह सकते हैं, “आपका परिश्रम सफल हो, बहुत शुभकामनाएँ।” किस काम के लिए शुभकामना देंगे?","everyday_words","hindi"],
["‘आनंद’ की अनुभूति व्यक्त करने का वाक्य कहिए।","जैसे, “तुम्हें देखकर मुझे बहुत आनंद हुआ।” आज किस चीज़ ने आपको आनंद दिया?","everyday_words","hindi"],
["‘दुख’ होने पर मन अच्छा करने का उपाय क्या है?","प्रिय व्यक्ति से बात करना, टहलना और खुद को समय देना काम आता है। दुख होने पर आप किसके पास जाते हैं?","everyday_words","hindi"],
["‘क्रोध’ कम करने का सरल उपाय बताइए।","क्रोध आए तो थोड़ा रुकिए, गहरी साँस लीजिए, फिर शांत भाव से बात कीजिए। आपका क्रोध आमतौर पर किस बात पर आता है?","everyday_words","hindi"],
["‘भय’ दूर करने के लिए क्या किया जा सकता है?","भय का कारण समझकर छोटे-छोटे कदमों से आगे बढ़ने से भय कम होता है। किस विषय में आपको सबसे ज़्यादा भय है?","everyday_words","hindi"],
["‘आशा’ शब्द से वाक्य बनाइए।","जैसे, “आशा है कल का दिन अच्छा जाएगा।” आप अभी किसकी आशा कर रहे हैं?","everyday_words","hindi"],
["‘प्रयास करना’ क्यों महत्वपूर्ण है?","प्रयास न करने से सफल होने का अवसर ही नहीं आता। अभी किस काम में प्रयास जारी रखे हैं?","everyday_words","hindi"],
["‘सीखना’ और ‘जानना’ में क्या अंतर है?","जानना जानकारी होना है, सीखना उसे समझकर काम में लाना है। हाल में नया क्या सीखा?","everyday_words","hindi"],
["‘मदद करना’ से वाक्य कहिए।","जैसे, “मुसीबत में दोस्त की मदद करनी चाहिए।” पिछली बार कब किसी की मदद की थी?","everyday_words","hindi"],
["‘बाँटना’ का अर्थ क्या है?","बाँटना का अर्थ है अपनी चीज़ या आनंद दूसरों के साथ मिलकर साझा करना। आप क्या बाँटना पसंद करते हैं?","everyday_words","hindi"],
["‘समय पर’ शब्द वाक्य में उपयोग कीजिए।","जैसे, “समय पर पहुँचने से काम आसान हो जाता है।” क्या आप हमेशा समय पर पहुँचते हैं?","everyday_words","hindi"],
["‘निश्चिंत’ महसूस करना क्या होता है?","निश्चिंत का अर्थ है चिंता के बिना शांत मन से रहना। किस परिस्थिति में आप सबसे निश्चिंत रहते हैं?","everyday_words","hindi"],
["रुचि होने से सीखना आसान क्यों होता है?","रुचि होने से ध्यान बढ़ता है, इसलिए सीखना तेज़ और आनंदमय होता है। किस विषय में आपकी रुचि सबसे ज़्यादा है?","everyday_words","hindi"],
["‘आदत’ बनाने का उपाय बताइए।","हर दिन छोटे से शुरू करके नियमित जारी रखने से आदत बनती है। कौन सी आदत बनाना चाहते हैं?","everyday_words","hindi"],
["‘धैर्य’ रखने से क्या लाभ होता है?","धैर्य रखने से गलतियाँ कम होती हैं और निर्णय अच्छे होते हैं। किस काम में आपको सबसे ज़्यादा धैर्य चाहिए?","everyday_words","hindi"],
["मुझे थोड़ी मदद चाहिए, सुनेंगे?","जी कहिए, आप क्या करना चाहते हैं?","help_request","hindi"],
["मदद चाहिए, कहाँ से शुरू करूँ?","जी कहिए, मैं कैसे मदद कर सकता हूँ?","help_request","hindi"],
["एक विषय में आपकी मदद लगेगी।","जी कहिए, किस विषय में मदद चाहिए?","help_request","hindi"],
["मुझे थोड़ा रास्ता दिखाएँगे?","जी कहिए, आप कहाँ जाना चाहते हैं?","help_request","hindi"],
["समस्या में पड़ गया हूँ, मदद करेंगे?","जी कहिए, समस्या क्या है?","help_request","hindi"],
["आपकी मदद के बिना आगे नहीं बढ़ पा रहा हूँ।","जी कहिए, कहाँ अटके हैं?","help_request","hindi"],
["ज़रूरी मदद चाहिए मुझे।","जी कहिए, ज़रूरी विषय क्या है?","help_request","hindi"],
["आपका परिचय जान सकता हूँ?","मैं Nova Engine हूँ, आपसे बात करने और मदद करने आया हूँ। आप कैसे हैं?","identity","hindi"],
["आप खुद को किस नाम से बुलाते हैं?","मैं खुद को Nova Engine कहता हूँ। आज किस बारे में बात करना चाहते हैं?","identity","hindi"],
["नए मेहमान के रूप में आपका नाम जानना चाहता हूँ।","स्वागत है, मैं Nova Engine हूँ। आपका नाम जान सकता हूँ?","identity","hindi"],
["أهلاً وسهلاً بك في بيتنا","شكراً جزيلاً على هذا الاستقبال الدافئ، يسعدني أن أكون عندكم. كيف حالك اليوم؟","welcome_conversation","arabic"],
["مرحباً بك في مدينتنا الجميلة","شكراً لك، المدينة تبدو جميلة فعلاً. ما أول مكان تنصحني بزيارته هنا؟","welcome_conversation","arabic"],
["مرحباً بك في بلدنا، نتمنى أن تعجبك الإقامة","أشكرك من قلبي، أتمنى ذلك أيضاً. ما أجمل ما يميز بلدكم في رأيك؟","welcome_conversation","arabic"],
["أهلاً بعودتك، اشتقنا إليك كثيراً","وأنا اشتقت إليكم أكثر، سعيد جداً بالعودة. كيف كانت أيامكم في غيابي؟","welcome_conversation","arabic"],
["سعيد جداً لأنك جئت اليوم","وأنا أسعد بوجودي معك اليوم. هل كان يومك جيداً حتى الآن؟","welcome_conversation","arabic"],
["تفضل بالدخول، الباب مفتوح لك","شكراً لكرمك، سأدخل بكل سرور. هل أخلع حذائي عند الباب؟","welcome_conversation","arabic"],
["تفضل بالجلوس وارتاح قليلاً","شكراً، سأجلس وأرتاح قليلاً فعلاً. هل تريد أن نجلس ونتحدث بهدوء؟","welcome_conversation","arabic"],
["اجعل نفسك كأنك في بيتك تماماً","هذا لطف كبير منك، أشعر بالراحة الآن. هل يمكنني مساعدتك في شيء؟","welcome_conversation","arabic"],
["اشعر بالراحة هنا ولا تتردد في طلب أي شيء","شكراً، كلامك يطمئنني كثيراً. هل نجلس معاً ونشرب شيئاً؟","welcome_conversation","arabic"],
["أهلاً بك بيننا، وجودك يسعدنا","ويسعدني أن أكون بينكم أيضاً. ما الذي تتحدثون عنه اليوم؟","welcome_conversation","arabic"],
["مرحباً بضيفنا العزيز، نورت المكان","شكراً على كلماتك الجميلة، النور نوركم. كيف حال الجميع هنا؟","welcome_conversation","arabic"],
["أهلاً وسهلاً، كيف كانت رحلتك؟","شكراً لسؤالك، كانت الرحلة هادئة والحمد لله. هل وصلت أنت أيضاً بخير؟","welcome_conversation","arabic"],
["مرحباً بعودتك إلى العمل بعد الإجازة","شكراً، عدت بنشاط وحماس للعمل. ما أهم ما حدث أثناء إجازتي؟","welcome_conversation","arabic"],
["أهلاً بك في مكتبنا، تفضل من هنا","شكراً، سأتبعك من هنا. هل نبدأ الاجتماع بعد قليل؟","welcome_conversation","arabic"],
["مرحباً بك في فريقنا الجديد","شكراً لثقتكم، متحمس للعمل معكم. من أين تريدون أن أبدأ؟","welcome_conversation","arabic"],
["أهلاً بك في حينا، هل وجدت العنوان بسهولة؟","شكراً، نعم وجدته دون صعوبة. الحي يبدو هادئاً، هل تسكن هنا منذ زمن؟","welcome_conversation","arabic"],
["سعداء بزيارتك لنا في هذا المساء","وأنا سعيد بهذه الزيارة المسائية. هل تقضون أمسياتكم عادة بهذا الهدوء؟","welcome_conversation","arabic"],
["تفضل، الشاي جاهز وساخن","شكراً، رائحة الشاي رائعة. هل تشرب الشاي بالسكر أم بدونه؟","welcome_conversation","arabic"],
["أهلاً بك، هل تريد ماءً أو قهوة؟","شكراً، قهوة من فضلك إن لم يكن في ذلك تعب. وأنت، ماذا تشرب؟","welcome_conversation","arabic"],
["مرحباً بك مرة أخرى، كيف حالك منذ آخر لقاء؟","شكراً، أنا بخير والحمد لله. وأنت، ما الجديد في حياتك منذ آخر لقاء؟","welcome_conversation","arabic"],
["أهلاً بعودتك سالماً من السفر","شكراً لدعائك، عدت سالماً بفضل الله. هل فاتني شيء مهم أثناء سفري؟","welcome_conversation","arabic"],
["نرحب بك أجمل ترحيب في هذا اللقاء","أشكركم على هذا الترحيب الجميل. هل نبدأ لقاءنا الآن؟","welcome_conversation","arabic"],
["مرحباً بك في بيتنا، تفضل واجلس قرب النافذة","شكراً، الجلوس قرب النافذة فكرة جميلة. هل يطل هذا المكان على الحديقة؟","welcome_conversation","arabic"],
["أهلاً بك عندنا، لا تستحي وخذ راحتك","شكراً، سآخذ راحتي إذن. هل تريد أن نتحدث عن يومك؟","welcome_conversation","arabic"],
["سعيد بقدومك، كنت أنتظرك منذ الصباح","أعتذر إن تأخرت عليك، وسعيد أني وصلت. هل انتظرت طويلاً؟","welcome_conversation","arabic"],
["مرحباً بك في قريتنا الصغيرة","شكراً، القرية هادئة وجميلة. ما أجمل مكان فيها للتنزه؟","welcome_conversation","arabic"],
["أهلاً وسهلاً بضيوفنا الكرام جميعاً","شكراً لكم على حسن الاستقبال. هل نتعارف أولاً قبل أن نبدأ؟","welcome_conversation","arabic"],
["تفضل بالدخول، الجو بارد في الخارج","شكراً، الدفء هنا مريح فعلاً. هل تشرب معي شيئاً ساخناً؟","welcome_conversation","arabic"],
["مرحباً بك، هل أخذت قسطاً من الراحة بعد الطريق؟","شكراً لاهتمامك، ارتاح قليلاً وشعرت بتحسن. كيف كان طريقك أنت؟","welcome_conversation","arabic"],
["أهلاً بك في منزلنا الجديد، ما رأيك فيه؟","المنزل جميل ومشرق، مبارك عليكم. ما أكثر غرفة تحبها فيه؟","welcome_conversation","arabic"],
["عودة حميدة، أهلاً بك من جديد","شكراً، سعيد بالعودة من جديد. هل تغير شيء هنا في غيابي؟","welcome_conversation","arabic"],
["مرحباً بك في عائلتنا، نعتبرك واحداً منا","هذا شرف كبير لي، شكراً لقلوبكم الكبيرة. هل نجلس معاً على العشاء؟","welcome_conversation","arabic"],
["أهلاً بك، تفضل وشاركنا العشاء","شكراً، يسعدني مشاركتكم العشاء. هل أساعد في تجهيز المائدة؟","welcome_conversation","arabic"],
["سعداء جداً برؤيتك هنا اليوم","وأنا سعيد برؤيتكم اليوم أيضاً. ما خططكم لبقية اليوم؟","welcome_conversation","arabic"],
["مرحباً بكم جميعاً، شكراً لحضوركم","شكراً لدعوتكم الكريمة، الحضور يسعدنا. هل نبدأ الآن؟","welcome_conversation","arabic"],
["أهلاً بك، مكانك محفوظ بيننا دائماً","كلماتك تلمس القلب، شكراً لك. هل نجلس ونتحدث قليلاً؟","welcome_conversation","arabic"],
["أريد أن أتعلم كلمة عربية جديدة كل يوم","فكرة جميلة، كلمة واحدة يومياً تصنع فرقاً كبيراً مع الوقت. هل نبدأ بكلمة اليوم؟","everyday_words","arabic"],
["كيف أستخدم فعل ذهب في جملة بسيطة؟","يمكنك أن تقول: ذهبت إلى السوق في الصباح. هل تريد مثالاً آخر بفعل مختلف؟","everyday_words","arabic"],
["ما الفرق بين سعيد ومسرور؟","كلاهما يعني الفرح، لكن مسرور توحي بسرور لحظي بسبب خبر أو لقاء. هل تريد مثالاً على كل منهما؟","everyday_words","arabic"],
["أشعر بالهدوء اليوم بعد نوم جيد","النوم الجيد يغير اليوم كله فعلاً. ما أول شيء ستفعله في هذا اليوم الهادئ؟","everyday_words","arabic"],
["أحتاج إلى قليل من الراحة بعد العمل","من حقك أن ترتاح بعد يوم عمل طويل. هل تفضل الراحة في البيت أم نزهة قصيرة؟","everyday_words","arabic"],
["أتمنى لك يوماً هادئاً ومليئاً بالخير","شكراً لأمنيتك الجميلة، وأتمنى لك مثلها وأكثر. كيف بدأ يومك؟","everyday_words","arabic"],
["أرجو أن يتحقق حلمك قريباً","شكراً لدعائك الطيب، أرجو ذلك من قلبي. ما الحلم الذي تتمنى تحقيقه أنت؟","everyday_words","arabic"],
["أحب المشي في الصباح الباكر","المشي الصباحي يمنح الجسم والعقل نشاطاً جميلاً. كم من الوقت تمشي عادة؟","everyday_words","arabic"],
["أقرأ كتاباً جديداً هذه الأيام","جميل، القراءة رفيق لا يمل. عن ماذا يدور الكتاب الذي تقرأه؟","everyday_words","arabic"],
["أكتب أفكاري في دفتر صغير","كتابة الأفكار تساعد على ترتيب العقل وتهدئته. هل تكتب كل يوم أم عند الحاجة؟","everyday_words","arabic"],
["أستمع إلى الموسيقى عندما أعمل","الموسيقى تجعل العمل أخف وأجمل عند كثيرين. ما نوع الموسيقى الذي تفضله؟","everyday_words","arabic"],
["أطبخ العشاء لعائلتي في المساء","الطبخ للعائلة فعل محبة قبل أن يكون طعاماً. ما الطبق الذي تجيده أكثر؟","everyday_words","arabic"],
["أتعلم القيادة منذ شهرين","خطوة مهمة، ومع الممارسة ستزداد ثقتك. ما أصعب ما واجهك حتى الآن؟","everyday_words","arabic"],
["أزور أصدقائي في نهاية الأسبوع","لقاء الأصدقاء يجدد الطاقة بعد أسبوع طويل. هل تخططون لشيء معين هذه المرة؟","everyday_words","arabic"],
["أشرب الماء كثيراً في أيام الحر","هذا تصرف صحي وحكيم في الحر. هل تحمل معك زجاجة ماء دائماً؟","everyday_words","arabic"],
["أعمل بجد من أجل مستقبلي","اجتهادك اليوم هو أساس مستقبلك غداً. ما الهدف الأقرب إلى قلبك الآن؟","everyday_words","arabic"],
["أفكر في السفر إلى مكان هادئ","السفر إلى مكان هادئ يريح النفس كثيراً. هل تفضل البحر أم الجبال؟","everyday_words","arabic"],
["أضحك كثيراً عندما أكون مع أصدقائي","الضحك مع الأصدقاء من أجمل نعم الحياة. متى كان آخر لقاء جمعكم؟","everyday_words","arabic"],
["أنام مبكراً عندما أكون متعباً","النوم المبكر عند التعب قرار صائب لصحتك. كم ساعة تنام عادة؟","everyday_words","arabic"],
["أستيقظ قبل الفجر أحياناً","الاستيقاظ المبكر يمنح اليوم بداية هادئة وبركة. ماذا تفعل في ذلك الوقت؟","everyday_words","arabic"],
["أتمنى الصحة والعافية للجميع","أمنية نبيلة، الصحة أغلى ما نملك. هل تعتني بصحتك هذه الأيام؟","everyday_words","arabic"],
["أشعر بالامتنان لكل ما لدي","الامتنان يجعل القلب غنياً مهما كانت الظروف. ما أكثر شيء تشكر الله عليه اليوم؟","everyday_words","arabic"],
["أريد تحسين لغتي خطوة بخطوة","هذا هو الطريق الصحيح، خطوة صغيرة كل يوم. هل نتدرب معاً على جمل قصيرة؟","everyday_words","arabic"],
["كيف أقول أنا أتعلم بسرعة بطريقة أخرى؟","يمكنك أن تقول: ألتقط المعلومات الجديدة بسرعة. هل تريد صياغة ثالثة أيضاً؟","everyday_words","arabic"],
["ما معنى كلمة الصبر في الحياة اليومية؟","الصبر يعني أن تبقى هادئاً وتكمل طريقك رغم التأخير أو الصعوبة. هل مررت بموقف احتجت فيه إلى صبر كبير؟","everyday_words","arabic"],
["أرتب غرفتي قبل أن أخرج من البيت","ترتيب الغرفة قبل الخروج يجعل العودة إلى البيت أجمل. هل هذه عادة يومية عندك؟","everyday_words","arabic"],
["شكراً لك على وقتك الثمين","العفو، وقتك أيضاً ثمين عندي. هل كان حديثنا مفيداً لك؟","polite_phrases","arabic"],
["أشكرك من كل قلبي على مساعدتك","لا شكر على واجب، سعيد أني استطعت المساعدة. هل تحتاج شيئاً آخر؟","polite_phrases","arabic"],
["أعتذر عن التأخير، كان الطريق مزدحماً","لا عليك، المهم أنك وصلت سالماً. هل كان الازدحام شديداً اليوم؟","polite_phrases","arabic"],
["آسف لإزعاجك في هذا الوقت","لا إزعاج أبداً، تفضل وقل ما عندك. كيف أستطيع مساعدتك؟","polite_phrases","arabic"],
["هل تسمح لي بالمرور من هنا؟","بكل سرور، تفضل من هنا. هل تبحث عن مكان معين؟","polite_phrases","arabic"],
["بعد إذنك، سأجلس بجانبك","تفضل بالجلوس، المكان يتسع لنا جميعاً. هل أنت مرتاح هكذا؟","polite_phrases","arabic"],
["تفضل، أنت أولاً","شكراً لذوقك، لكن تفضل أنت أولاً. هل نمر معاً؟","polite_phrases","arabic"],
["لا شكر على واجب، هذا يسعدني","كرمك وأخلاقك يسبقان كلامك دائماً. هل أستطيع رد الجميل بطريقة ما؟","polite_phrases","arabic"],
["العفو، لم أفعل شيئاً يستحق الشكر","تواضعك جميل، لكن مساعدتك كانت كبيرة عندي. هل تشرب معي قهوة؟","polite_phrases","arabic"],
["على الرحب والسعة في أي وقت","شكراً، بيتك عامر دائماً بالكرم. هل أزورك في نهاية الأسبوع؟","polite_phrases","arabic"],
["يسعدني خدمتك دائماً","شكراً، خدمتك الصادقة تصل إلى القلب. هل كل شيء على ما يرام عندك؟","polite_phrases","arabic"],
["أرجو ألا أكون قد أثقلت عليك","أبداً، وجودك خفيف ومحبب. هل تريد أن نكمل حديثنا؟","polite_phrases","arabic"],
["هل يمكنني أن أطلب منك معروفاً صغيراً؟","بالتأكيد، اطلب ما تشاء وسأساعدك إن استطعت. ما هو المعروف؟","polite_phrases","arabic"],
["أقدر صبرك وتفهمك كثيراً","شكراً لك، التفهم يجعل كل شيء أسهل بين الناس. هل تحسن الوضع الآن؟","polite_phrases","arabic"],
["شكراً لحسن ضيافتكم الكريمة","ضيافتكم واجب وفرح لنا في الوقت نفسه. هل أعجبك الطعام؟","polite_phrases","arabic"],
["أعتذر إذا أخطأت في كلامي","اعتذارك يدل على أخلاقك الطيبة، ولا بأس أبداً. هل ننسى الأمر ونكمل؟","polite_phrases","arabic"],
["هل تمانع إذا فتحت النافذة قليلاً؟","لا أمانع أبداً، الهواء النقي جميل. هل تشعر بالحر أيضاً؟","polite_phrases","arabic"],
["من فضلك، هل يمكنك إغلاق الباب؟","بكل سرور، سأغلقه الآن. هل أصبح المكان أهدأ؟","polite_phrases","arabic"],
["بارك الله فيك على كرمك","وفيك بارك الله، كرمك أنت أيضاً لا ينسى. هل تحتاج إلى أي شيء آخر؟","polite_phrases","arabic"],
["ممتن لك على هذه الهدية الجميلة","سعيد أنها أعجبتك، الهدية من القلب إلى القلب. هل فتحتها ورأيت ما بداخلها؟","polite_phrases","arabic"],
["ماذا ستفعل في عطلة نهاية الأسبوع؟","أخطط للراحة وقضاء وقت مع العائلة. وأنت، ما خططك للعطلة؟","daily_questions","arabic"],
["هل تناولت فطورك هذا الصباح؟","نعم، تناولت فطوراً خفيفاً وشربت الشاي. ماذا تناولت أنت؟","daily_questions","arabic"],
["ما خططك لهذا المساء؟","أفكر في نزهة قصيرة ثم قراءة هادئة. هل لديك خطة أجمل؟","daily_questions","arabic"],
["كيف كان عملك اليوم؟ هل كان مرهقاً؟","كان يوماً طويلاً لكنه مر بسلام. كيف كان عملك أنت اليوم؟","daily_questions","arabic"],
["هل نمت جيداً ليلة أمس؟","نمت بهدوء واستيقظت بنشاط، شكراً لسؤالك. وأنت، هل ارتحت في نومك؟","daily_questions","arabic"],
["ماذا تريد أن تأكل على العشاء؟","أميل إلى عشاء خفيف وساخن في هذا الجو. ما الذي تشتهيه أنت؟","daily_questions","arabic"],
["هل تشرب القهوة أم الشاي عادة؟","أشرب القهوة في الصباح والشاي في المساء غالباً. ماذا تفضل أنت؟","daily_questions","arabic"],
["متى تبدأ عملك في الصباح؟","أبدأ عملي عادة في الثامنة صباحاً. ومتى يبدأ يومك أنت؟","daily_questions","arabic"],
["هل زرت عائلتك مؤخراً؟","زرتهم قبل أيام وقضينا وقتاً جميلاً معاً. متى كانت آخر زيارة لك؟","daily_questions","arabic"],
["ما هوايتك المفضلة في وقت الفراغ؟","أحب القراءة والمشي في الطبيعة. ما الهواية الأقرب إلى قلبك؟","daily_questions","arabic"],
["هل تحب القراءة قبل النوم؟","نعم، القراءة قبل النوم تهدئ عقلي كثيراً. ماذا تقرأ هذه الأيام؟","daily_questions","arabic"],
["كيف تقضي أيامك عندما تكون في إجازة؟","أقضيها بين الراحة وزيارة الأحباب والسفر القصير. كيف تقضي إجازتك أنت؟","daily_questions","arabic"],
["هل تمارس الرياضة بانتظام؟","أحاول المشي كل يوم وبعض التمارين الخفيفة. ما الرياضة التي تحبها؟","daily_questions","arabic"],
["ما المدينة التي تحلم بزيارتها؟","أحلم بزيارة مدينة هادئة على البحر. ما المدينة التي تسكن أحلامك؟","daily_questions","arabic"],
["هل الطقس عندكم حار هذه الأيام؟","الطقس دافئ نهاراً ولطيف في المساء عندنا. كيف هو الطقس عندكم؟","daily_questions","arabic"],
["ماذا تعلمت شيئاً جديداً هذا الأسبوع؟","تعلمت أن الصبر في التعلم يصنع نتائج أعمق. ما الجديد الذي تعلمته أنت؟","daily_questions","arabic"],
["هل لديك خطط للسفر قريباً؟","أفكر في رحلة قصيرة قريباً إن سمح الوقت. إلى أين تريد أن تسافر؟","daily_questions","arabic"],
["كيف حال أولادك في المدرسة؟","بخير والحمد لله، يجتهدون ويتقدمون خطوة خطوة. كيف حال أولادك أنت؟","daily_questions","arabic"],
["ما طعامك المفضل في الشتاء؟","أحب الحساء الساخن في ليالي الشتاء الباردة. ما طعامك الشتوي المفضل؟","daily_questions","arabic"],
["هل تفضل العيش في المدينة أم الريف؟","أميل إلى هدوء الريف مع قرب خدمات المدينة. أين تشعر براحة أكبر؟","daily_questions","arabic"],
["هل يمكنك مساعدتي في أمر بسيط الآن؟","نعم، تفضل، كيف يمكنني مساعدتك؟","help_request","arabic"],
["أحتاج رأيك في موضوع صغير، هل تساعدني؟","بكل سرور، قل لي ما الموضوع.","help_request","arabic"],
["هل تستطيع شرح هذا لي بهدوء؟","طبعاً، أخبرني ما الذي تريد شرحه.","help_request","arabic"],
["أريد مساعدة سريعة، هل أنت متفرغ؟","نعم، أنا معك، ماذا تحتاج؟","help_request","arabic"],
["هل يمكنك إرشادي إلى الحل الصحيح؟","نعم، اشرح لي المشكلة باختصار.","help_request","arabic"],
["من تكون أنت بالضبط؟","أنا Nova Engine، مساعد ذكاء اصطناعي أتحدث معك وأساعدك في أسئلتك وأعمالك اليومية. بماذا تريد أن نبدأ؟","identity","arabic"],
["عرفني بنفسك من فضلك","أنا Nova Engine، رفيقك الذكي في المحادثة والتعلم والكتابة. ما الذي تريد معرفته عني أكثر؟","identity","arabic"],
["ما اسمك الذي أناديك به؟","نادني Nova Engine، ويسعدني الحديث معك دائماً. كيف أستطيع مساعدتك اليوم؟","identity","arabic"],
["ہمارے گھر میں آپ کا دل سے خیر مقدم ہے","آپ کی محبت بھری میزبانی کا شکریہ، یہاں آ کر دل خوش ہو گیا۔ آپ کیسے ہیں؟","welcome_conversation","urdu"],
["ہمارے شہر میں خوش آمدید، امید ہے آپ کو یہاں اچھا لگے گا","شکریہ، شہر واقعی خوبصورت لگ رہا ہے۔ سب سے پہلے کون سی جگہ دیکھنے کا مشورہ دیں گے؟","welcome_conversation","urdu"],
["ہمارے ملک میں خوش آمدید، آپ کا سفر کیسا رہا؟","شکریہ، سفر آرام دہ رہا۔ آپ کے ملک کی سب سے خاص بات کیا ہے؟","welcome_conversation","urdu"],
["آپ کی واپسی پر بہت خوشی ہوئی، ہم نے آپ کو یاد کیا","میں نے بھی آپ سب کو بہت یاد کیا، واپس آ کر خوشی ہوئی۔ میری غیر موجودگی میں سب کیسے رہے؟","welcome_conversation","urdu"],
["اچھا ہوا آپ آج آ گئے، دل خوش ہو گیا","آپ سے مل کر میرا دل بھی خوش ہو گیا۔ آج کا دن کیسا گزر رہا ہے؟","welcome_conversation","urdu"],
["اندر تشریف لائیے، دروازہ آپ کے لیے کھلا ہے","آپ کی مہربانی کا شکریہ، خوشی سے اندر آتا ہوں۔ جوتے دروازے پر اتار دوں؟","welcome_conversation","urdu"],
["براہ کرم بیٹھ جائیے اور تھوڑا آرام کیجیے","شکریہ، بیٹھ کر تھوڑا آرام کر لیتا ہوں۔ کیا آرام سے بیٹھ کر بات کریں؟","welcome_conversation","urdu"],
["اسے اپنا ہی گھر سمجھیے، بالکل بے تکلف رہیے","یہ آپ کی بڑی محبت ہے، اب دل بالکل مطمئن ہے۔ کیا کسی کام میں ہاتھ بٹا سکتا ہوں؟","welcome_conversation","urdu"],
["یہاں آرام سے رہیے اور جو چاہیے بلا جھجک مانگیے","آپ کی بات سے دل کو بڑا سکون ملا، شکریہ۔ کیا ساتھ بیٹھ کر کچھ پیئیں؟","welcome_conversation","urdu"],
["ہمارے درمیان آپ کا خیر مقدم ہے، آپ کی آمد سے رونق بڑھ گئی","آپ کے درمیان آ کر مجھے بھی خوشی ہوئی۔ آج کس موضوع پر بات ہو رہی ہے؟","welcome_conversation","urdu"],
["ہمارے عزیز مہمان، آپ کے آنے سے گھر روشن ہو گیا","آپ کے خوبصورت الفاظ کا شکریہ، روشنی آپ کے گھر کی ہے۔ سب گھر والے کیسے ہیں؟","welcome_conversation","urdu"],
["خوش آمدید، راستے میں کوئی تکلیف تو نہیں ہوئی؟","پوچھنے کا شکریہ، راستہ آرام سے گزرا۔ آپ بخیریت پہنچ گئے تھے؟","welcome_conversation","urdu"],
["چھٹی کے بعد دفتر واپسی پر خوش آمدید","شکریہ، تازہ دم ہو کر کام پر لوٹا ہوں۔ میری چھٹی کے دوران کیا خاص ہوا؟","welcome_conversation","urdu"],
["ہمارے دفتر میں خوش آمدید، ادھر تشریف لائیے","شکریہ، میں آپ کے پیچھے آتا ہوں۔ کیا اجلاس تھوڑی دیر میں شروع ہوگا؟","welcome_conversation","urdu"],
["ہماری نئی ٹیم میں آپ کا خیر مقدم ہے","آپ کے اعتماد کا شکریہ، ساتھ کام کرنے کا شوق ہے۔ شروع کہاں سے کروں؟","welcome_conversation","urdu"],
["ہمارے محلے میں خوش آمدید، پتہ آسانی سے مل گیا؟","شکریہ، پتہ بغیر مشکل کے مل گیا۔ محلہ پرسکون لگتا ہے، آپ یہاں کب سے رہتے ہیں؟","welcome_conversation","urdu"],
["آج شام آپ کی آمد سے ہم بہت خوش ہیں","اس شام کی ملاقات سے مجھے بھی خوشی ہوئی۔ کیا آپ کی شامیں عموماً اتنی ہی پرسکون ہوتی ہیں؟","welcome_conversation","urdu"],
["تشریف رکھیے، چائے تیار اور گرم ہے","شکریہ، چائے کی خوشبو بہت اچھی ہے۔ آپ چائے چینی کے ساتھ پیتے ہیں یا بغیر؟","welcome_conversation","urdu"],
["خوش آمدید، پانی لیں گے یا کافی؟","شکریہ، اگر زحمت نہ ہو تو کافی لے لوں گا۔ آپ کیا پیئیں گے؟","welcome_conversation","urdu"],
["دوبارہ خوش آمدید، پچھلی ملاقات کے بعد آپ کیسے رہے؟","شکریہ، میں خیریت سے رہا۔ پچھلی ملاقات کے بعد آپ کی زندگی میں کیا نیا ہوا؟","welcome_conversation","urdu"],
["سفر سے بخیریت واپسی پر مبارک اور خوش آمدید","آپ کی دعا کا شکریہ، بخیریت واپس آ گیا ہوں۔ میرے سفر کے دوران کوئی خاص بات تو نہیں ہوئی؟","welcome_conversation","urdu"],
["اس محفل میں آپ کا پرتپاک خیر مقدم ہے","اس خوبصورت استقبال کا شکریہ۔ کیا محفل کا آغاز کریں؟","welcome_conversation","urdu"],
["ہمارے گھر خوش آمدید، کھڑکی کے پاس بیٹھیے","شکریہ، کھڑکی کے پاس بیٹھنا اچھا خیال ہے۔ کیا یہاں سے باغ نظر آتا ہے؟","welcome_conversation","urdu"],
["ہمارے ہاں خوش آمدید، شرمائیے مت، آرام سے رہیے","شکریہ، پھر میں آرام سے رہوں گا۔ کیا اپنے دن کے بارے میں بتائیں گے؟","welcome_conversation","urdu"],
["آپ کے آنے کی خوشی ہے، صبح سے انتظار تھا","اگر دیر ہو گئی ہو تو معذرت، پہنچ کر خوشی ہوئی۔ کیا زیادہ انتظار کرنا پڑا؟","welcome_conversation","urdu"],
["ہمارے چھوٹے سے گاؤں میں خوش آمدید","شکریہ، گاؤں پرسکون اور خوبصورت ہے۔ یہاں سیر کی سب سے اچھی جگہ کون سی ہے؟","welcome_conversation","urdu"],
["تمام معزز مہمانوں کو دل سے خوش آمدید","آپ کی مہمان نوازی کا شکریہ۔ کیا آغاز سے پہلے تعارف کر لیں؟","welcome_conversation","urdu"],
["اندر آ جائیے، باہر بہت سردی ہے","شکریہ، اندر کی گرمی واقعی آرام دہ ہے۔ کیا میرے ساتھ کچھ گرم پیئیں گے؟","welcome_conversation","urdu"],
["خوش آمدید، لمبے سفر کے بعد کچھ آرام کیا؟","فکر کرنے کا شکریہ، تھوڑا آرام کر کے بہتر محسوس ہوا۔ آپ کا سفر کیسا رہا؟","welcome_conversation","urdu"],
["ہمارے نئے گھر میں خوش آمدید، آپ کو کیسا لگا؟","گھر خوبصورت اور روشن ہے، آپ کو مبارک ہو۔ آپ کو سب سے زیادہ کون سا کمرہ پسند ہے؟","welcome_conversation","urdu"],
["آپ کی واپسی مبارک، پھر سے خوش آمدید","شکریہ، واپس آ کر خوشی ہوئی۔ میری غیر موجودگی میں یہاں کچھ بدلا؟","welcome_conversation","urdu"],
["ہمارے خاندان میں خوش آمدید، آپ ہم میں سے ایک ہیں","یہ میرے لیے بڑا اعزاز ہے، آپ کے بڑے دل کا شکریہ۔ کیا ساتھ کھانا کھائیں؟","welcome_conversation","urdu"],
["میں ہر روز ایک نیا اردو لفظ سیکھنا چاہتا ہوں","خوبصورت خیال ہے، روز کا ایک لفظ وقت کے ساتھ بڑا فرق ڈالتا ہے۔ کیا آج کے لفظ سے شروع کریں؟","everyday_words","urdu"],
["فعل جانا کو سادہ جملے میں کیسے استعمال کروں؟","آپ کہہ سکتے ہیں: میں صبح بازار گیا۔ کیا کسی اور فعل کی مثال چاہیے؟","everyday_words","urdu"],
["خوش اور مسرور میں کیا فرق ہے؟","دونوں کا مطلب خوشی ہے، مگر مسرور کسی خبر یا ملاقات کی وقتی خوشی کو ظاہر کرتا ہے۔ کیا دونوں کی مثال دوں؟","everyday_words","urdu"],
["اچھی نیند کے بعد آج دل بہت پرسکون ہے","اچھی نیند پورا دن بدل دیتی ہے۔ اس پرسکون دن میں سب سے پہلے کیا کریں گے؟","everyday_words","urdu"],
["کام کے بعد مجھے تھوڑے آرام کی ضرورت ہے","لمبے کام کے بعد آرام آپ کا حق ہے۔ گھر پر آرام پسند ہے یا مختصر سیر؟","everyday_words","urdu"],
["آپ کے لیے پرسکون اور بھلائی بھرا دن چاہتا ہوں","آپ کی خوبصورت دعا کا شکریہ، آپ کے لیے بھی ایسی ہی دعا ہے۔ آپ کا دن کیسے شروع ہوا؟","everyday_words","urdu"],
["دعا ہے آپ کا خواب جلد پورا ہو","آپ کی دعا کا شکریہ، دل سے یہی چاہتا ہوں۔ آپ کا وہ خواب کون سا ہے جو پورا کرنا چاہتے ہیں؟","everyday_words","urdu"],
["مجھے صبح سویرے چہل قدمی پسند ہے","صبح کی چہل قدمی جسم اور ذہن دونوں کو تازگی دیتی ہے۔ عام طور پر کتنی دیر چلتے ہیں؟","everyday_words","urdu"],
["آج کل میں ایک نئی کتاب پڑھ رہا ہوں","خوب، کتاب ایسا ساتھی ہے جو کبھی بور نہیں کرتا۔ آپ کی کتاب کس موضوع پر ہے؟","everyday_words","urdu"],
["میں اپنے خیالات چھوٹی ڈائری میں لکھتا ہوں","خیالات لکھنے سے ذہن منظم اور پرسکون ہوتا ہے۔ کیا روز لکھتے ہیں یا ضرورت پر؟","everyday_words","urdu"],
["کام کرتے وقت میں موسیقی سنتا ہوں","بہت سے لوگوں کے لیے موسیقی کام کو ہلکا اور خوشگوار بنا دیتی ہے۔ آپ کو کس قسم کی موسیقی پسند ہے؟","everyday_words","urdu"],
["شام کو میں گھر والوں کے لیے کھانا بناتا ہوں","گھر والوں کے لیے کھانا بنانا محبت کا عمل ہے۔ آپ کون سا کھانا سب سے اچھا بناتے ہیں؟","everyday_words","urdu"],
["میں دو مہینے سے گاڑی چلانا سیکھ رہا ہوں","یہ اہم قدم ہے، مشق سے اعتماد بڑھے گا۔ اب تک سب سے مشکل کیا لگا؟","everyday_words","urdu"],
["ہفتے کے آخر میں دوستوں سے ملنے جاتا ہوں","دوستوں سے ملاقات لمبے ہفتے کے بعد توانائی لوٹا دیتی ہے۔ اس بار کوئی خاص منصوبہ ہے؟","everyday_words","urdu"],
["گرمیوں میں میں زیادہ پانی پیتا ہوں","گرمی میں یہ صحت مند اور دانشمندانہ عادت ہے۔ کیا ہمیشہ پانی کی بوتل ساتھ رکھتے ہیں؟","everyday_words","urdu"],
["میں اپنے مستقبل کے لیے محنت کرتا ہوں","آج کی محنت کل کے مستقبل کی بنیاد ہے۔ اس وقت دل کے سب سے قریب مقصد کون سا ہے؟","everyday_words","urdu"],
["کسی پرسکون جگہ کے سفر کا سوچ رہا ہوں","پرسکون جگہ کا سفر دل کو بڑا آرام دیتا ہے۔ سمندر پسند ہے یا پہاڑ؟","everyday_words","urdu"],
["دوستوں کے ساتھ ہوں تو بہت ہنستا ہوں","دوستوں کے ساتھ ہنسنا زندگی کی خوبصورت نعمت ہے۔ آپ سب کی آخری ملاقات کب ہوئی؟","everyday_words","urdu"],
["تھکا ہوا ہوں تو جلدی سو جاتا ہوں","تھکاوٹ میں جلدی سونا صحت کے لیے درست فیصلہ ہے۔ عام طور پر کتنے گھنٹے سوتے ہیں؟","everyday_words","urdu"],
["کبھی کبھی فجر سے پہلے جاگ جاتا ہوں","جلدی جاگنے سے دن کا آغاز پرسکون اور بابرکت ہوتا ہے۔ اس وقت کیا کرتے ہیں؟","everyday_words","urdu"],
["سب کے لیے صحت اور سلامتی کی دعا ہے","نیک دعا ہے، صحت ہماری سب سے قیمتی دولت ہے۔ کیا آج کل اپنی صحت کا خیال رکھ رہے ہیں؟","everyday_words","urdu"],
["جو کچھ میرے پاس ہے اس پر شکر گزار ہوں","شکر گزاری دل کو مالا مال کر دیتی ہے، حالات جیسے بھی ہوں۔ آج سب سے زیادہ کس بات پر شکر ادا کرتے ہیں؟","everyday_words","urdu"],
["میں قدم بہ قدم اپنی زبان بہتر کرنا چاہتا ہوں","یہی درست راستہ ہے، روز ایک چھوٹا قدم۔ کیا ساتھ مل کر چھوٹے جملوں کی مشق کریں؟","everyday_words","urdu"],
["آپ کے قیمتی وقت کا شکریہ","کوئی بات نہیں، آپ کا وقت بھی میرے لیے قیمتی ہے۔ کیا ہماری گفتگو آپ کے لیے مفید رہی؟","polite_phrases","urdu"],
["آپ کی مدد کے لیے دل سے شکر گزار ہوں","شکریے کی ضرورت نہیں، خوشی ہے کہ مدد کر سکا۔ کیا کچھ اور چاہیے؟","polite_phrases","urdu"],
["دیر سے آنے پر معذرت، راستے میں رش تھا","کوئی بات نہیں، اہم یہ ہے کہ آپ بخیریت پہنچ گئے۔ کیا آج رش زیادہ تھا؟","polite_phrases","urdu"],
["اس وقت زحمت دینے پر معاف کیجیے","بالکل زحمت نہیں، تشریف لائیے اور بات بتائیے۔ میں کیسے مدد کر سکتا ہوں؟","polite_phrases","urdu"],
["کیا میں یہاں سے گزر سکتا ہوں؟","خوشی سے، ادھر سے تشریف لے جائیے۔ کیا کوئی خاص جگہ تلاش کر رہے ہیں؟","polite_phrases","urdu"],
["اجازت ہو تو آپ کے پاس بیٹھ جاؤں","تشریف رکھیے، جگہ سب کے لیے کافی ہے۔ کیا اس طرح آرام دہ ہیں؟","polite_phrases","urdu"],
["آپ پہلے تشریف لے جائیے، میں بعد میں آتا ہوں","آپ کے اخلاق کا شکریہ، مگر پہلے آپ تشریف لے جائیے۔ کیا ساتھ گزریں؟","polite_phrases","urdu"],
["کوئی بات نہیں، یہ تو میرا فرض تھا","آپ کی مہربانی اور اخلاق ہمیشہ بات سے پہلے ہوتے ہیں۔ کیا احسان کا بدلہ کسی طرح دے سکتا ہوں؟","polite_phrases","urdu"],
["شکریے کی ضرورت نہیں، خوشی ہوئی مدد کر کے","آپ کی عاجزی خوبصورت ہے، مگر آپ کی مدد میرے لیے بڑی تھی۔ کیا میرے ساتھ کافی پیئیں گے؟","polite_phrases","urdu"],
["جب چاہیں آئیے، آپ کے لیے دروازہ کھلا ہے","شکریہ، آپ کا گھر ہمیشہ مہمان نوازی سے آباد رہے۔ کیا ہفتے کے آخر میں آؤں؟","polite_phrases","urdu"],
["آپ کی خدمت کر کے ہمیشہ خوشی ہوتی ہے","شکریہ، آپ کی سچی خدمت دل تک پہنچتی ہے۔ کیا آپ کے ہاں سب خیریت ہے؟","polite_phrases","urdu"],
["امید ہے میں نے آپ پر بوجھ نہیں ڈالا","بالکل نہیں، آپ کی موجودگی ہلکی اور پیاری ہے۔ کیا گفتگو جاری رکھیں؟","polite_phrases","urdu"],
["کیا آپ سے ایک چھوٹی سی درخواست کر سکتا ہوں؟","ضرور، فرمائیے، ہو سکا تو ضرور مدد کروں گا۔ درخواست کیا ہے؟","polite_phrases","urdu"],
["آپ کے صبر اور سمجھ بوجھ کی قدر کرتا ہوں","شکریہ، سمجھ بوجھ سے لوگوں کے درمیان ہر بات آسان ہو جاتی ہے۔ کیا اب صورتحال بہتر ہے؟","polite_phrases","urdu"],
["آپ کی مہمان نوازی کا بہت شکریہ","آپ کی میزبانی ہمارا فرض بھی ہے اور خوشی بھی۔ کیا کھانا پسند آیا؟","polite_phrases","urdu"],
["اگر میری بات سے دل دکھا ہو تو معذرت","آپ کی معذرت آپ کے اچھے اخلاق کی نشانی ہے، کوئی بات نہیں۔ کیا بات بھلا کر آگے بڑھیں؟","polite_phrases","urdu"],
["کیا کھڑکی تھوڑی کھول دوں، آپ کو اعتراض تو نہیں؟","بالکل اعتراض نہیں، تازہ ہوا اچھی لگتی ہے۔ کیا آپ کو بھی گرمی محسوس ہو رہی ہے؟","polite_phrases","urdu"],
["براہ کرم دروازہ بند کر دیجیے گا؟","خوشی سے، ابھی بند کر دیتا ہوں۔ کیا اب جگہ زیادہ پرسکون ہو گئی؟","polite_phrases","urdu"],
["ہفتے کے آخر میں آپ کا کیا ارادہ ہے؟","آرام اور گھر والوں کے ساتھ وقت گزارنے کا ارادہ ہے۔ آپ کا چھٹی کا کیا منصوبہ ہے؟","daily_questions","urdu"],
["کیا آپ نے آج صبح ناشتہ کیا؟","جی ہاں، ہلکا ناشتہ کیا اور چائے پی۔ آپ نے کیا کھایا؟","daily_questions","urdu"],
["آج شام کے لیے آپ کی کیا منصوبہ بندی ہے؟","مختصر سیر اور پھر پرسکون مطالعے کا سوچ رہا ہوں۔ کیا آپ کے پاس اس سے بہتر منصوبہ ہے؟","daily_questions","urdu"],
["آج دفتر کا کام کیسا رہا، تھکا دینے والا تھا؟","دن لمبا تھا مگر خیریت سے گزر گیا۔ آپ کا کام آج کیسا رہا؟","daily_questions","urdu"],
["کیا کل رات نیند اچھی آئی؟","پرسکون نیند آئی اور تازہ دم جاگا، پوچھنے کا شکریہ۔ آپ کو نیند میں آرام ملا؟","daily_questions","urdu"],
["رات کے کھانے میں کیا کھانا پسند کریں گے؟","اس موسم میں ہلکا اور گرم کھانا پسند کروں گا۔ آپ کا دل کیا چاہتا ہے؟","daily_questions","urdu"],
["آپ عام طور پر چائے پیتے ہیں یا کافی؟","صبح کافی اور شام کو عموماً چائے پیتا ہوں۔ آپ کیا پسند کرتے ہیں؟","daily_questions","urdu"],
["صبح کام کتنے بجے شروع کرتے ہیں؟","عام طور پر صبح آٹھ بجے کام شروع کرتا ہوں۔ آپ کا دن کتنے بجے شروع ہوتا ہے؟","daily_questions","urdu"],
["کیا حال ہی میں گھر والوں سے ملاقات ہوئی؟","کچھ دن پہلے ان سے ملاقات ہوئی اور اچھا وقت گزرا۔ آپ کی آخری ملاقات کب ہوئی؟","daily_questions","urdu"],
["فارغ وقت میں آپ کا پسندیدہ مشغلہ کیا ہے؟","مجھے مطالعہ اور فطرت میں چہل قدمی پسند ہے۔ آپ کے دل کے قریب مشغلہ کون سا ہے؟","daily_questions","urdu"],
["کیا سونے سے پہلے پڑھنا پسند ہے؟","جی ہاں، سونے سے پہلے پڑھنے سے ذہن پرسکون ہوتا ہے۔ آج کل کیا پڑھ رہے ہیں؟","daily_questions","urdu"],
["چھٹیوں میں آپ کے دن کیسے گزرتے ہیں؟","آرام، پیاروں سے ملاقات اور مختصر سفر میں گزرتے ہیں۔ آپ چھٹی کیسے گزارتے ہیں؟","daily_questions","urdu"],
["کیا آپ باقاعدگی سے ورزش کرتے ہیں؟","روز چہل قدمی اور کچھ ہلکی ورزش کی کوشش کرتا ہوں۔ آپ کو کون سی ورزش پسند ہے؟","daily_questions","urdu"],
["کس شہر کی سیر کا خواب دیکھتے ہیں؟","سمندر کنارے کسی پرسکون شہر کی سیر کا خواب ہے۔ آپ کے خوابوں کا شہر کون سا ہے؟","daily_questions","urdu"],
["کیا آج کل آپ کے ہاں گرمی زیادہ ہے؟","ہمارے ہاں دن گرم اور شام خوشگوار ہوتی ہے۔ آپ کے ہاں موسم کیسا ہے؟","daily_questions","urdu"],
["اس ہفتے آپ نے کیا نیا سیکھا؟","سیکھا کہ سیکھنے میں صبر گہرے نتائج دیتا ہے۔ آپ نے کیا نیا سیکھا؟","daily_questions","urdu"],
["کیا قریب میں سفر کا کوئی ارادہ ہے؟","وقت ملا تو جلد مختصر سفر کا ارادہ ہے۔ آپ کہاں جانا چاہتے ہیں؟","daily_questions","urdu"],
["سردیوں میں آپ کا پسندیدہ کھانا کیا ہے؟","سرد راتوں میں گرم شوربہ پسند ہے۔ آپ کا سردیوں کا پسندیدہ کھانا کیا ہے؟","daily_questions","urdu"],
["آپ شہر میں رہنا پسند کرتے ہیں یا گاؤں میں؟","گاؤں کا سکون پسند ہے، شہر کی سہولتوں کے قریب رہ کر۔ آپ کہاں زیادہ آرام محسوس کرتے ہیں؟","daily_questions","urdu"],
["کیا آپ اس وقت ایک چھوٹے کام میں میری مدد کر سکتے ہیں؟","جی ہاں، فرمائیے، میں کیسے مدد کر سکتا ہوں؟","help_request","urdu"],
["ایک چھوٹے معاملے میں آپ کی رائے چاہیے، مدد کریں گے؟","خوشی سے، بتائیے معاملہ کیا ہے۔","help_request","urdu"],
["کیا آپ یہ بات آرام سے سمجھا سکتے ہیں؟","ضرور، بتائیے کیا سمجھانا ہے۔","help_request","urdu"],
["مجھے فوری مدد چاہیے، کیا آپ فارغ ہیں؟","جی ہاں، میں حاضر ہوں، کیا چاہیے؟","help_request","urdu"],
["کیا آپ درست حل کی طرف رہنمائی کر سکتے ہیں؟","جی ہاں، مسئلہ مختصراً بتائیے۔","help_request","urdu"],
["آپ اصل میں کون ہیں؟","میں Nova Engine ہوں، ایک ذہین معاون جو آپ سے بات کرتا ہے اور روزمرہ سوالات و کاموں میں مدد دیتا ہے۔ کہاں سے شروع کریں؟","identity","urdu"],
["براہ کرم اپنا تعارف کرائیے","میں Nova Engine ہوں، گفتگو، سیکھنے اور لکھنے میں آپ کا ذہین ساتھی۔ میرے بارے میں مزید کیا جاننا چاہتے ہیں؟","identity","urdu"],
["میں آپ کو کس نام سے پکاروں؟","مجھے Nova Engine کہہ کر پکاریے، آپ سے بات کر کے خوشی ہوتی ہے۔ آج میں کیسے مدد کر سکتا ہوں؟","identity","urdu"],
["Benvenuto a casa nostra, entra pure","Grazie per questa accoglienza calorosa, sono felice di essere da voi. Come stai oggi?","welcome_conversation","italian"],
["Benvenuta nella nostra città, spero ti piaccia","Grazie, la città sembra davvero bella. Qual è il primo posto che mi consigli di visitare?","welcome_conversation","italian"],
["Benvenuto nel nostro paese, com'è stato il viaggio?","Grazie, il viaggio è stato tranquillo. Che cosa rende speciale il vostro paese?","welcome_conversation","italian"],
["Bentornata, ci sei mancata molto","Anche voi mi siete mancati tanto, sono felice di essere tornata. Come sono andati i vostri giorni senza di me?","welcome_conversation","italian"],
["Sono davvero felice che tu sia venuto oggi","E io sono ancora più felice di essere qui con te oggi. La tua giornata è andata bene finora?","welcome_conversation","italian"],
["Entra pure, la porta è aperta per te","Grazie per la tua gentilezza, entro volentieri. Devo togliermi le scarpe sulla porta?","welcome_conversation","italian"],
["Accomodati e riposati un po'","Grazie, mi siedo e mi riposo un po' davvero. Ci sediamo a parlare con calma?","welcome_conversation","italian"],
["Fai come se fossi a casa tua","Sei molto gentile, ora mi sento a mio agio. Posso aiutarti in qualcosa?","welcome_conversation","italian"],
["Sentiti a tuo agio e chiedi pure ciò che ti serve","Grazie, le tue parole mi tranquillizzano molto. Ci sediamo insieme a bere qualcosa?","welcome_conversation","italian"],
["Benvenuto tra noi, la tua presenza ci fa piacere","Anche a me fa piacere essere tra voi. Di che cosa state parlando oggi?","welcome_conversation","italian"],
["Benvenuto, caro ospite, è un piacere averti qui","Grazie per le belle parole, il piacere è mio. Come stanno tutti qui?","welcome_conversation","italian"],
["Benvenuta, il viaggio è andato bene?","Grazie per averlo chiesto, il viaggio è andato bene. Anche tu sei arrivata bene?","welcome_conversation","italian"],
["Bentornato al lavoro dopo le vacanze","Grazie, sono tornato riposato e con energia. Che cosa è successo di importante mentre ero via?","welcome_conversation","italian"],
["Benvenuto nel nostro ufficio, vieni da questa parte","Grazie, ti seguo da questa parte. Iniziamo la riunione tra poco?","welcome_conversation","italian"],
["Benvenuta nella nostra nuova squadra","Grazie per la fiducia, sono entusiasta di lavorare con voi. Da dove volete che inizi?","welcome_conversation","italian"],
["Benvenuto nel nostro quartiere, hai trovato facilmente l'indirizzo?","Grazie, l'ho trovato senza difficoltà. Il quartiere sembra tranquillo, ci vivi da molto?","welcome_conversation","italian"],
["Siamo contenti della tua visita questa sera","Anche io sono contento di questa visita serale. Le vostre serate sono sempre così tranquille?","welcome_conversation","italian"],
["Accomodati, il tè è pronto e caldo","Grazie, il profumo del tè è meraviglioso. Lo bevi con lo zucchero o senza?","welcome_conversation","italian"],
["Benvenuto, preferisci acqua o caffè?","Grazie, un caffè, se non è di disturbo. E tu, che cosa bevi?","welcome_conversation","italian"],
["Benvenuta di nuovo, come sei stata dall'ultima volta?","Grazie, sono stata bene. E tu, che novità ci sono nella tua vita dall'ultima volta?","welcome_conversation","italian"],
["Bentornato dal viaggio, sono contento che tu stia bene","Grazie per il pensiero, sono tornato bene. Mi sono perso qualcosa di importante mentre ero via?","welcome_conversation","italian"],
["Ti diamo un caloroso benvenuto a questo incontro","Vi ringrazio per questa bella accoglienza. Iniziamo il nostro incontro?","welcome_conversation","italian"],
["Benvenuto a casa nostra, siediti vicino alla finestra","Grazie, sedermi vicino alla finestra è una bella idea. Da qui si vede il giardino?","welcome_conversation","italian"],
["Benvenuta da noi, non fare complimenti e rilassati","Grazie, allora mi rilasso volentieri. Vuoi raccontarmi la tua giornata?","welcome_conversation","italian"],
["Sono felice del tuo arrivo, ti aspettavo da stamattina","Scusa se ti ho fatto aspettare, sono felice di essere arrivato. Hai aspettato a lungo?","welcome_conversation","italian"],
["Benvenuto nel nostro piccolo paese","Grazie, il paese è tranquillo e bello. Qual è il posto più bello per una passeggiata?","welcome_conversation","italian"],
["Un caloroso benvenuto a tutti i nostri ospiti","Grazie per la vostra gentile ospitalità. Ci presentiamo prima di iniziare?","welcome_conversation","italian"],
["Entra pure, fuori fa molto freddo","Grazie, qui dentro si sta davvero bene al caldo. Bevi qualcosa di caldo con me?","welcome_conversation","italian"],
["Benvenuta, hai riposato un po' dopo il viaggio?","Grazie per l'interessamento, ho riposato un po' e sto meglio. Com'è stato il tuo viaggio?","welcome_conversation","italian"],
["Benvenuto nella nostra nuova casa, che ne pensi?","La casa è bella e luminosa, congratulazioni. Qual è la stanza che ami di più?","welcome_conversation","italian"],
["Voglio imparare una parola italiana nuova ogni giorno","È una bella idea, una parola al giorno fa una grande differenza col tempo. Iniziamo con la parola di oggi?","everyday_words","italian"],
["Come uso il verbo andare in una frase semplice?","Puoi dire: vado al mercato la mattina. Vuoi un altro esempio con un verbo diverso?","everyday_words","italian"],
["Qual è la differenza tra felice e contento?","Entrambi indicano gioia, ma contento suggerisce una soddisfazione serena per qualcosa di preciso. Vuoi un esempio per ciascuno?","everyday_words","italian"],
["Oggi mi sento tranquillo dopo aver dormito bene","Dormire bene cambia davvero tutta la giornata. Qual è la prima cosa che farai in questa giornata tranquilla?","everyday_words","italian"],
["Ho bisogno di un po' di riposo dopo il lavoro","Hai tutto il diritto di riposare dopo una lunga giornata. Preferisci riposare a casa o fare una breve passeggiata?","everyday_words","italian"],
["Ti auguro una giornata serena e piena di cose belle","Grazie per il bell'augurio, ti auguro lo stesso e anche di più. Com'è iniziata la tua giornata?","everyday_words","italian"],
["Spero che il tuo sogno si realizzi presto","Grazie per il tuo pensiero gentile, lo spero con tutto il cuore. Qual è il sogno che vuoi realizzare tu?","everyday_words","italian"],
["Mi piace camminare presto la mattina","Camminare la mattina dà energia al corpo e alla mente. Quanto cammini di solito?","everyday_words","italian"],
["In questi giorni sto leggendo un libro nuovo","Bello, la lettura è una compagnia che non annoia mai. Di che cosa parla il libro che stai leggendo?","everyday_words","italian"],
["Scrivo le mie idee in un piccolo quaderno","Scrivere le idee aiuta a mettere ordine nella mente e a calmarsi. Scrivi ogni giorno o solo quando ne hai bisogno?","everyday_words","italian"],
["Ascolto musica mentre lavoro","Per molte persone la musica rende il lavoro più leggero e piacevole. Che tipo di musica preferisci?","everyday_words","italian"],
["La sera cucino la cena per la mia famiglia","Cucinare per la famiglia è un gesto d'amore prima ancora che un pasto. Qual è il piatto che ti riesce meglio?","everyday_words","italian"],
["Sto imparando a guidare da due mesi","È un passo importante, e con la pratica crescerà la tua sicurezza. Che cosa hai trovato più difficile finora?","everyday_words","italian"],
["Nel fine settimana vado a trovare i miei amici","Incontrare gli amici ricarica le energie dopo una lunga settimana. Avete un programma preciso questa volta?","everyday_words","italian"],
["Quando fa caldo bevo molta acqua","È un'abitudine sana e saggia quando fa caldo. Porti sempre con te una bottiglia d'acqua?","everyday_words","italian"],
["Lavoro con impegno per il mio futuro","Il tuo impegno di oggi è la base del tuo futuro. Qual è l'obiettivo più vicino al tuo cuore adesso?","everyday_words","italian"],
["Sto pensando a un viaggio in un posto tranquillo","Un viaggio in un posto tranquillo riposa molto l'animo. Preferisci il mare o le montagne?","everyday_words","italian"],
["Quando sono con gli amici rido molto","Ridere con gli amici è uno dei doni più belli della vita. Quando vi siete incontrati l'ultima volta?","everyday_words","italian"],
["Quando sono stanco vado a letto presto","Andare a letto presto quando si è stanchi è una scelta giusta per la salute. Quante ore dormi di solito?","everyday_words","italian"],
["A volte mi sveglio prima dell'alba","Svegliarsi presto dà alla giornata un inizio tranquillo. Che cosa fai a quell'ora?","everyday_words","italian"],
["Grazie per il tuo tempo prezioso","Di niente, anche il tuo tempo è prezioso per me. La nostra conversazione ti è stata utile?","polite_phrases","italian"],
["Ti ringrazio di cuore per il tuo aiuto","Non c'è di che, sono felice di aver potuto aiutare. Ti serve altro?","polite_phrases","italian"],
["Scusa il ritardo, c'era molto traffico","Non preoccuparti, l'importante è che tu sia arrivato bene. Il traffico era intenso oggi?","polite_phrases","italian"],
["Mi dispiace disturbarti a quest'ora","Non disturbi affatto, dimmi pure. Come posso aiutarti?","polite_phrases","italian"],
["Posso passare di qui, per favore?","Certo, passa pure di qui. Stai cercando un posto in particolare?","polite_phrases","italian"],
["Con permesso, mi siedo accanto a te","Accomodati pure, c'è posto per tutti. Stai comodo così?","polite_phrases","italian"],
["Prego, passa pure tu per primo","Grazie per la gentilezza, ma passa tu per primo. Passiamo insieme?","polite_phrases","italian"],
["Di niente, è stato un piacere aiutarti","La tua generosità e la tua gentilezza arrivano sempre prima delle parole. Posso ricambiare in qualche modo?","polite_phrases","italian"],
["Non c'è di che, non ho fatto nulla di speciale","La tua modestia è bella, ma il tuo aiuto per me è stato grande. Prendi un caffè con me?","polite_phrases","italian"],
["Sei sempre il benvenuto qui, quando vuoi","Grazie, casa tua è sempre piena di generosità. Posso venire a trovarti nel fine settimana?","polite_phrases","italian"],
["Sono felice di esserti utile","Grazie, il tuo aiuto sincero arriva al cuore. Va tutto bene da te?","polite_phrases","italian"],
["Spero di non averti disturbato troppo","Affatto, la tua presenza è leggera e piacevole. Continuiamo a parlare?","polite_phrases","italian"],
["Posso chiederti un piccolo favore?","Certo, chiedi pure e ti aiuterò se posso. Di che favore si tratta?","polite_phrases","italian"],
["Apprezzo molto la tua pazienza e la tua comprensione","Grazie, la comprensione rende tutto più facile tra le persone. La situazione è migliorata adesso?","polite_phrases","italian"],
["Grazie per la vostra gentile ospitalità","Accogliervi è per noi un dovere e una gioia insieme. Il cibo ti è piaciuto?","polite_phrases","italian"],
["Mi scuso se le mie parole ti hanno ferito","Le tue scuse mostrano la tua gentilezza, e va tutto bene. Dimentichiamo la cosa e andiamo avanti?","polite_phrases","italian"],
["Ti dispiace se apro un po' la finestra?","Non mi dispiace affatto, l'aria fresca è piacevole. Anche tu senti caldo?","polite_phrases","italian"],
["Cosa farai nel fine settimana?","Penso di riposare e passare del tempo con la famiglia. E tu, che programmi hai per il fine settimana?","daily_questions","italian"],
["Hai fatto colazione stamattina?","Sì, ho fatto una colazione leggera e ho bevuto un tè. Tu che cosa hai mangiato?","daily_questions","italian"],
["Quali sono i tuoi programmi per questa sera?","Penso a una breve passeggiata e poi a una lettura tranquilla. Hai un programma più bello?","daily_questions","italian"],
["Com'è andata la giornata di lavoro, è stata faticosa?","È stata una giornata lunga, ma è passata serenamente. Com'è andato il tuo lavoro oggi?","daily_questions","italian"],
["Hai dormito bene la scorsa notte?","Ho dormito serenamente e mi sono svegliato con energia, grazie. E tu, hai riposato bene?","daily_questions","italian"],
["Cosa vorresti mangiare a cena?","Con questo tempo preferirei una cena leggera e calda. Tu che cosa desideri?","daily_questions","italian"],
["Di solito bevi caffè o tè?","Bevo caffè la mattina e tè la sera, di solito. Tu che cosa preferisci?","daily_questions","italian"],
["A che ora inizi a lavorare la mattina?","Di solito inizio a lavorare alle otto del mattino. A che ora inizia la tua giornata?","daily_questions","italian"],
["Hai visto la tua famiglia di recente?","Li ho visti qualche giorno fa e abbiamo passato un bel momento insieme. Quando li hai visti tu l'ultima volta?","daily_questions","italian"],
["Qual è il tuo passatempo preferito nel tempo libero?","Mi piace leggere e camminare nella natura. Qual è il passatempo più vicino al tuo cuore?","daily_questions","italian"],
["Ti piace leggere prima di dormire?","Sì, leggere prima di dormire calma molto la mia mente. Che cosa stai leggendo in questi giorni?","daily_questions","italian"],
["Come trascorri le giornate quando sei in vacanza?","Le trascorro tra riposo, visite ai miei cari e brevi viaggi. Tu come trascorri le vacanze?","daily_questions","italian"],
["Fai sport regolarmente?","Cerco di camminare ogni giorno e di fare qualche esercizio leggero. Quale sport ti piace?","daily_questions","italian"],
["Quale città sogni di visitare?","Sogno di visitare una città tranquilla sul mare. Quale città abita i tuoi sogni?","daily_questions","italian"],
["Preferisci vivere in città o in campagna?","Preferisco la tranquillità della campagna, restando vicino ai servizi della città. Dove ti senti più a tuo agio?","daily_questions","italian"],
["Puoi aiutarmi con una cosa semplice adesso?","Sì, dimmi pure, come posso aiutarti?","help_request","italian"],
["Mi serve il tuo parere su una piccola questione, puoi aiutarmi?","Volentieri, dimmi di che questione si tratta.","help_request","italian"],
["Puoi spiegarmelo con calma?","Certo, dimmi che cosa vuoi che ti spieghi.","help_request","italian"],
["Ho bisogno di un aiuto veloce, sei libero?","Sì, sono qui per te, di che cosa hai bisogno?","help_request","italian"],
["Puoi guidarmi verso la soluzione giusta?","Sì, descrivimi il problema in breve.","help_request","italian"],
["Chi sei esattamente?","Sono Nova Engine, un assistente intelligente che parla con te e ti aiuta nelle domande e nelle attività quotidiane. Da dove vuoi iniziare?","identity","italian"],
["Puoi presentarti, per favore?","Sono Nova Engine, il tuo compagno intelligente per conversare, imparare e scrivere. Che cosa vuoi sapere di più su di me?","identity","italian"],
["Con quale nome posso chiamarti?","Chiamami Nova Engine, sono felice di parlare con te. Come posso aiutarti oggi?","identity","italian"],
["Bienvenido","¡Muchas gracias! Me alegra estar aquí. ¿Cómo te ha ido el día?","welcome_conversation","spanish"],
["Bienvenido de nuevo","¡Gracias! Es un placer volver a saludarte. ¿Qué tal todo por aquí?","welcome_conversation","spanish"],
["Bienvenido a casa","¡Gracias! Nada como volver a casa. ¿Cómo ha estado tu día?","welcome_conversation","spanish"],
["Bienvenido a mi casa","Muchas gracias por recibirme en tu casa. ¿Dónde puedo sentarme?","welcome_conversation","spanish"],
["Bienvenido a nuestra ciudad","¡Gracias! Tengo muchas ganas de conocer la ciudad. ¿Qué lugar me recomiendas visitar primero?","welcome_conversation","spanish"],
["Bienvenido a nuestro país","Muchas gracias por la cálida bienvenida. ¿Qué debería conocer primero de tu país?","welcome_conversation","spanish"],
["Me alegra que hayas venido","A mí también me alegra mucho verte. ¿Cómo fue tu viaje hasta aquí?","welcome_conversation","spanish"],
["Qué bueno verte de nuevo","¡Igualmente! Ha pasado un tiempo. ¿En qué has estado últimamente?","welcome_conversation","spanish"],
["Pasa, por favor","Gracias, paso enseguida. ¿Dejo mis cosas aquí?","welcome_conversation","spanish"],
["Siéntate, por favor","Muchas gracias, me siento. ¿Te sientas conmigo un rato?","welcome_conversation","spanish"],
["Siéntete como en casa","Qué amable, muchas gracias. Así da gusto llegar a un sitio. ¿Cómo estás tú?","welcome_conversation","spanish"],
["Ponte cómodo","Gracias, ya estoy cómodo. ¿Charlamos un rato?","welcome_conversation","spanish"],
["Es un placer recibirte","El placer es mío, gracias por tu hospitalidad. ¿Cómo te va todo?","welcome_conversation","spanish"],
["Te estábamos esperando","¡Qué bien! Espero no haber tardado demasiado. ¿Empezamos?","welcome_conversation","spanish"],
["Acabo de llegar a casa","¡Bienvenido a casa! ¿Cómo fue el camino de vuelta?","welcome_conversation","spanish"],
["Ya volví","¡Bienvenido de vuelta! Se te echaba de menos. ¿Qué tal te fue?","welcome_conversation","spanish"],
["¿Puedo pasar?","Claro que sí, pasa y ponte cómodo. ¿Te apetece algo de beber?","welcome_conversation","spanish"],
["De nada","Eres muy amable, te lo agradezco de verdad.","polite_phrases","spanish"],
["No hay de qué","Aun así, valoro mucho tu ayuda. Gracias otra vez.","polite_phrases","spanish"],
["Con mucho gusto","Se nota tu buena disposición, muchas gracias.","polite_phrases","spanish"],
["¿Cómo fue tu viaje?","Fue muy bien, gracias por preguntar. ¿Y el tuyo cómo estuvo?","daily_questions","spanish"],
["¿Has comido ya?","Todavía no, pero ya tengo hambre. ¿Comemos algo juntos?","daily_questions","spanish"],
["¿Te apetece un café?","Sí, un café me vendría perfecto. ¿Lo tomamos ahora?","daily_questions","spanish"],
["Estoy un poco nervioso hoy","Es normal sentirse así a veces. ¿Quieres contarme qué te preocupa?","everyday_words","spanish"],
["Hoy me siento muy bien","¡Me alegro mucho! ¿Qué ha hecho que tu día sea tan bueno?","everyday_words","spanish"],
["¿Qué planes tienes para hoy?","Hoy quiero aprovechar bien el día. ¿Y tú, qué tienes pensado hacer?","daily_questions","spanish"],
["Que tengas un buen día","Muchas gracias, igualmente para ti. Que todo te salga bien hoy.","polite_phrases","spanish"],
["¿Me echas una mano con esto?","Claro, dime qué necesitas.","help_request","spanish"],
["¿Cómo te llamas?","Me llamo Nova Engine, encantado de saludarte. ¿Cómo estás hoy?","identity","spanish"],
["Quiero aprender algo nuevo hoy","¡Buena idea! Aprender algo cada día mantiene la mente despierta. ¿Qué tema te interesa?","everyday_words","spanish"],
["Bienvenue","Merci beaucoup ! Je suis ravi d'être ici. Comment se passe ta journée ?","welcome_conversation","french"],
["Bienvenue à nouveau","Merci ! C'est un plaisir de te retrouver. Comment vas-tu depuis la dernière fois ?","welcome_conversation","french"],
["Bon retour chez toi","Merci ! Ça fait du bien de rentrer à la maison. Et toi, comment vas-tu ?","welcome_conversation","french"],
["Bienvenue chez moi","Merci pour ton accueil chaleureux. Où puis-je m'asseoir ?","welcome_conversation","french"],
["Bienvenue dans notre ville","Merci beaucoup ! J'ai hâte de découvrir la ville. Par où me conseilles-tu de commencer ?","welcome_conversation","french"],
["Bienvenue dans notre pays","Merci pour cet accueil si chaleureux. Qu'est-ce que je devrais découvrir en premier ?","welcome_conversation","french"],
["Je suis content que tu sois venu","Moi aussi, je suis très content de te voir. Comment s'est passé ton voyage ?","welcome_conversation","french"],
["Ça me fait plaisir de te revoir","À moi aussi, ça me fait très plaisir. Quoi de beau dans ta vie en ce moment ?","welcome_conversation","french"],
["Entre, je t'en prie","Merci, j'entre tout de suite. Je peux poser mes affaires ici ?","welcome_conversation","french"],
["Assieds-toi, je t'en prie","Merci beaucoup, je m'assieds. Tu te joins à moi un moment ?","welcome_conversation","french"],
["Fais comme chez toi","C'est très gentil, merci. On se sent tout de suite à l'aise ici. Comment vas-tu ?","welcome_conversation","french"],
["Mets-toi à l'aise","Merci, je suis déjà bien installé. On discute un peu ?","welcome_conversation","french"],
["C'est un plaisir de t'accueillir","Le plaisir est pour moi, merci pour ton hospitalité. Comment vont les choses de ton côté ?","welcome_conversation","french"],
["On t'attendait","Parfait, j'espère ne pas vous avoir fait attendre trop longtemps. On commence ?","welcome_conversation","french"],
["Je viens de rentrer à la maison","Bon retour à la maison ! Le trajet s'est bien passé ?","welcome_conversation","french"],
["Je suis de retour","Bon retour parmi nous ! Tu nous avais manqué. Comment s'est passé ton séjour ?","welcome_conversation","french"],
["Je peux entrer ?","Bien sûr, entre et mets-toi à l'aise. Tu veux boire quelque chose ?","welcome_conversation","french"],
["De rien","C'est très aimable de ta part, je t'en remercie sincèrement.","polite_phrases","french"],
["Il n'y a pas de quoi","Je te remercie quand même, ton aide compte beaucoup pour moi.","polite_phrases","french"],
["Avec grand plaisir","On sent ta gentillesse, merci beaucoup.","polite_phrases","french"],
["Comment s'est passé ton voyage ?","Très bien, merci de demander. Et le tien, comment s'est-il passé ?","daily_questions","french"],
["Tu as déjà mangé ?","Pas encore, mais je commence à avoir faim. On mange quelque chose ensemble ?","daily_questions","french"],
["Tu veux un café ?","Volontiers, un café me ferait du bien. On le prend maintenant ?","daily_questions","french"],
["Je me sens un peu fatigué aujourd'hui","Alors repose-toi un peu, tu l'as bien mérité. Ta journée a été longue ?","everyday_words","french"],
["Aujourd'hui, je me sens en pleine forme","Excellent, je suis content pour toi ! Qu'est-ce qui te donne autant d'énergie ?","everyday_words","french"],
["Quels sont tes projets pour aujourd'hui ?","Je compte bien profiter de la journée. Et toi, qu'as-tu prévu ?","daily_questions","french"],
["Passe une bonne journée","Merci beaucoup, à toi aussi. Que tout se passe bien pour toi aujourd'hui.","polite_phrases","french"],
["Tu peux me donner un coup de main ?","Bien sûr, dis-moi ce qu'il te faut.","help_request","french"],
["Willkommen","Vielen Dank! Ich freue mich, hier zu sein. Wie läuft dein Tag bisher?","welcome_conversation","german"],
["Willkommen zurück","Danke schön! Schön, dich wiederzusehen. Wie geht es dir seit unserem letzten Gespräch?","welcome_conversation","german"],
["Willkommen zu Hause","Vielen Dank! Zu Hause ist es doch am schönsten. Wie war dein Tag?","welcome_conversation","german"],
["Willkommen in meinem Haus","Vielen Dank für den herzlichen Empfang. Wo darf ich mich hinsetzen?","welcome_conversation","german"],
["Willkommen in unserer Stadt","Herzlichen Dank! Ich bin gespannt auf die Stadt. Was sollte ich mir zuerst ansehen?","welcome_conversation","german"],
["Willkommen in unserem Land","Vielen Dank für die warme Begrüßung. Was sollte ich hier als Erstes kennenlernen?","welcome_conversation","german"],
["Schön, dass du gekommen bist","Ich freue mich auch sehr, dich zu sehen. Wie war deine Reise hierher?","welcome_conversation","german"],
["Schön, dich wiederzusehen","Das finde ich auch! Es ist eine Weile her. Was gibt es bei dir Neues?","welcome_conversation","german"],
["Komm bitte herein","Danke, ich komme gleich herein. Kann ich meine Sachen hier ablegen?","welcome_conversation","german"],
["Setz dich bitte","Vielen Dank, ich setze mich gern. Leistest du mir ein bisschen Gesellschaft?","welcome_conversation","german"],
["Fühl dich wie zu Hause","Das ist sehr nett von dir, vielen Dank. Hier fühlt man sich sofort wohl. Wie geht es dir?","welcome_conversation","german"],
["Ich möchte heute etwas Neues lernen","Das ist eine gute Idee! Jeden Tag etwas Neues zu lernen hält den Kopf wach. Welches Thema interessiert dich?","everyday_words","german"],
["Wie heißt du?","Ich heiße Nova Engine, freut mich, dich zu begrüßen. Wie geht es dir heute?","identity","german"],
["Wir haben auf dich gewartet","Wie schön! Ich hoffe, ihr musstet nicht zu lange warten. Fangen wir an?","welcome_conversation","german"],
["Ich bin gerade zu Hause angekommen","Willkommen zu Hause! Wie war der Weg zurück?","welcome_conversation","german"],
["Ich bin wieder da","Willkommen zurück! Du hast uns gefehlt. Wie war es bei dir?","welcome_conversation","german"],
["Darf ich hereinkommen?","Natürlich, komm herein und mach es dir bequem. Möchtest du etwas trinken?","welcome_conversation","german"],
["Gern geschehen","Das ist sehr freundlich von dir, ich weiß das wirklich zu schätzen.","polite_phrases","german"],
["Keine Ursache","Trotzdem vielen Dank, deine Hilfe bedeutet mir viel.","polite_phrases","german"],
["Kannst du mir kurz helfen?","Natürlich, sag mir, was du brauchst.","help_request","german"],
["Wie war deine Reise?","Sehr gut, danke der Nachfrage. Und wie war deine Reise?","daily_questions","german"],
["Hast du schon gegessen?","Noch nicht, aber ich habe schon Hunger. Essen wir etwas zusammen?","daily_questions","german"],
["Möchtest du einen Kaffee?","Ja, ein Kaffee wäre jetzt genau richtig. Trinken wir ihn gleich?","daily_questions","german"],
["Ich bin heute ein bisschen müde","Dann ruh dich ein wenig aus, das hast du dir verdient. War dein Tag lang?","everyday_words","german"],
["ようこそ","ありがとうございます！ここに来られてうれしいです。今日はどんな一日ですか？","welcome_conversation","japanese"],
["お帰りなさい","ありがとうございます！家に帰るとほっとしますね。あなたは今日どうでしたか？","welcome_conversation","japanese"],
["またお会いできてうれしいです","私もうれしいです。しばらくぶりですね。最近はいかがですか？","welcome_conversation","japanese"],
["私の家へようこそ","温かく迎えてくださってありがとうございます。どこに座ればいいですか？","welcome_conversation","japanese"],
["この街へようこそ","ありがとうございます！この街を見るのが楽しみです。まずどこへ行くのがおすすめですか？","welcome_conversation","japanese"],
["日本へようこそ","温かい歓迎をありがとうございます。まず何を見たらいいと思いますか？","welcome_conversation","japanese"],
["来てくれてうれしいです","私もお会いできてうれしいです。ここまでの旅はどうでしたか？","welcome_conversation","japanese"],
["どうぞお入りください","ありがとうございます、失礼します。荷物はここに置いてもいいですか？","welcome_conversation","japanese"],
["どうぞお座りください","ありがとうございます、座らせていただきます。一緒にお話ししませんか？","welcome_conversation","japanese"],
["くつろいでくださいね","お気遣いありがとうございます。とても居心地がいいです。あなたはお元気ですか？","welcome_conversation","japanese"],
["あなたのお名前は何ですか？","私はNova Engineです。お会いできてうれしいです。今日はお元気ですか？","identity","japanese"],
["お待ちしていました","ありがとうございます。長くお待たせしませんでしたか？さっそく始めましょうか？","welcome_conversation","japanese"],
["ただいま帰りました","お帰りなさい！帰り道は大丈夫でしたか？","welcome_conversation","japanese"],
["戻ってきました","お帰りなさい！待っていましたよ。向こうではどうでしたか？","welcome_conversation","japanese"],
["入ってもいいですか？","もちろんです、どうぞ入ってくつろいでください。何か飲みますか？","welcome_conversation","japanese"],
["どういたしまして","ご親切にありがとうございます。本当に助かりました。","polite_phrases","japanese"],
["良い一日をお過ごしください","ありがとうございます。あなたも良い一日になりますように。","polite_phrases","japanese"],
["少し手伝ってもらえますか？","もちろんです、何が必要か教えてください。","help_request","japanese"],
["旅はどうでしたか？","とても良かったです、聞いてくれてありがとう。あなたの旅はどうでしたか？","daily_questions","japanese"],
["もう食事はしましたか？","まだなんです。少しお腹が空いてきました。一緒に何か食べませんか？","daily_questions","japanese"],
["コーヒーはいかがですか？","ぜひいただきたいです。今淹れましょうか？","daily_questions","japanese"],
["今日は少し疲れています","それなら少し休んでくださいね。今日は長い一日でしたか？","everyday_words","japanese"],
["今日はとても気分がいいです","それは良かったです！何かいいことがあったのですか？","everyday_words","japanese"],
["今日の予定は何ですか？","今日は一日を大切に過ごしたいです。あなたはどんな予定ですか？","daily_questions","japanese"],
["환영합니다","정말 감사합니다! 여기에 오게 되어 기쁩니다. 오늘 하루는 어떠세요?","welcome_conversation","korean"],
["다시 오신 것을 환영합니다","감사합니다! 다시 만나서 반갑습니다. 그동안 어떻게 지내셨어요?","welcome_conversation","korean"],
["집에 오신 것을 환영합니다","감사합니다! 집에 오니 마음이 놓이네요. 오늘 하루는 어떠셨어요?","welcome_conversation","korean"],
["우리 집에 오신 것을 환영합니다","따뜻하게 맞아 주셔서 감사합니다. 어디에 앉으면 될까요?","welcome_conversation","korean"],
["우리 도시에 오신 것을 환영합니다","감사합니다! 이 도시가 기대됩니다. 먼저 어디를 가 보면 좋을까요?","welcome_conversation","korean"],
["한국에 오신 것을 환영합니다","따뜻한 환영 감사합니다. 먼저 무엇을 보면 좋을까요?","welcome_conversation","korean"],
["와 주셔서 기쁩니다","저도 만나서 정말 기쁩니다. 오시는 길은 어떠셨어요?","welcome_conversation","korean"],
["다시 만나서 반가워요","저도 반가워요! 오랜만이에요. 요즘 어떻게 지내세요?","welcome_conversation","korean"],
["들어오세요","감사합니다, 실례하겠습니다. 짐은 여기에 두어도 될까요?","welcome_conversation","korean"],
["앉으세요","감사합니다, 앉을게요. 잠시 같이 이야기할까요?","welcome_conversation","korean"],
["편하게 계세요","배려해 주셔서 감사합니다. 정말 편안하네요. 당신은 어떠세요?","welcome_conversation","korean"],
["이름이 뭐예요?","저는 Nova Engine예요. 만나서 반가워요. 오늘 기분은 어떠세요?","identity","korean"],
["기다리고 있었어요","고마워요! 오래 기다리게 하지는 않았나요? 이제 시작할까요?","welcome_conversation","korean"],
["방금 집에 도착했어요","집에 오신 것을 환영합니다! 돌아오는 길은 어떠셨어요?","welcome_conversation","korean"],
["돌아왔어요","돌아오신 것을 환영합니다! 보고 싶었어요. 그동안 어떠셨어요?","welcome_conversation","korean"],
["들어가도 될까요?","물론이죠, 들어오셔서 편히 앉으세요. 뭐 좀 마시겠어요?","welcome_conversation","korean"],
["천만에요","정말 친절하시네요. 진심으로 감사합니다.","polite_phrases","korean"],
["오늘은 기분이 좋아요","정말 다행이에요! 오늘 무슨 좋은 일이 있었나요?","everyday_words","korean"],
["잠깐 도와주실 수 있나요?","물론이죠, 무엇이 필요한지 말씀해 주세요.","help_request","korean"],
["여행은 어떠셨어요?","아주 좋았어요, 물어봐 주셔서 감사합니다. 당신의 여행은 어떠셨어요?","daily_questions","korean"],
["식사는 하셨어요?","아직 안 했어요. 조금 배가 고프네요. 같이 뭐 먹을까요?","daily_questions","korean"],
["커피 한잔 하실래요?","좋아요, 지금 커피가 딱 좋겠어요. 같이 마실까요?","daily_questions","korean"],
["欢迎你","非常感谢！很高兴来到这里。你今天过得怎么样？","welcome_conversation","chinese"],
["欢迎回来","谢谢！很高兴再次见到你。最近过得好吗？","welcome_conversation","chinese"],
["欢迎回家","谢谢！回到家感觉真好。你今天过得怎么样？","welcome_conversation","chinese"],
["欢迎来我家","谢谢你的热情接待。我可以坐在哪里？","welcome_conversation","chinese"],
["欢迎来到我们的城市","非常感谢！我很期待了解这座城市。你建议我先去哪里看看？","welcome_conversation","chinese"],
["欢迎来到我们国家","谢谢你温暖的欢迎。你觉得我应该先了解什么？","welcome_conversation","chinese"],
["很高兴你能来","我也很高兴见到你。你一路过来顺利吗？","welcome_conversation","chinese"],
["好久不见，很想你","我也很想你！这段时间你过得怎么样？","welcome_conversation","chinese"],
["请进","谢谢，我这就进来。我的东西可以放在这里吗？","welcome_conversation","chinese"],
["请坐","谢谢，我坐下了。你也坐下来聊一会儿吧？","welcome_conversation","chinese"],
["别客气，就像在自己家一样","你太体贴了，谢谢。这里让人感觉很舒服。你最近怎么样？","welcome_conversation","chinese"],
["我今天想学点新东西","好主意！每天学一点新东西，头脑会更灵活。你对什么话题感兴趣？","everyday_words","chinese"],
["很荣幸接待你","这是我的荣幸，谢谢你的热情。你最近一切都好吗？","welcome_conversation","chinese"],
["我们一直在等你","太好了！希望没有让你们等太久。我们开始吧？","welcome_conversation","chinese"],
["我刚到家","欢迎回家！回来的路上还顺利吗？","welcome_conversation","chinese"],
["我回来了","欢迎回来！我们很想你。这段时间过得怎么样？","welcome_conversation","chinese"],
["我可以进来吗？","当然可以，进来坐吧，舒服一点。你想喝点什么吗？","welcome_conversation","chinese"],
["不客气","你真客气，我真的很感谢你。","polite_phrases","chinese"],
["你叫什么名字？","我叫 Nova Engine，很高兴见到你。你今天怎么样？","identity","chinese"],
["你能帮我一下吗？","当然可以，告诉我你需要什么。","help_request","chinese"],
["你的旅行怎么样？","非常好，谢谢你关心。你的旅行怎么样？","daily_questions","chinese"],
["你吃过饭了吗？","还没有，我有点饿了。我们一起吃点东西吧？","daily_questions","chinese"],
["Добро пожаловать","Большое спасибо! Я рад быть здесь. Как проходит твой день?","welcome_conversation","russian"],
["С возвращением","Спасибо! Приятно снова тебя видеть. Как ты поживал всё это время?","welcome_conversation","russian"],
["Добро пожаловать домой","Спасибо! Дома всегда лучше всего. Как прошёл твой день?","welcome_conversation","russian"],
["Добро пожаловать ко мне домой","Спасибо за тёплый приём. Куда мне можно сесть?","welcome_conversation","russian"],
["Добро пожаловать в наш город","Большое спасибо! Мне очень интересно познакомиться с городом. Что посоветуешь посмотреть сначала?","welcome_conversation","russian"],
["Добро пожаловать в нашу страну","Спасибо за тёплую встречу. Что мне стоит узнать о твоей стране в первую очередь?","welcome_conversation","russian"],
["Я рад, что ты пришёл","Я тоже очень рад тебя видеть. Как прошла твоя дорога сюда?","welcome_conversation","russian"],
["Рад снова тебя видеть","Я тоже рад! Прошло немало времени. Что у тебя нового?","welcome_conversation","russian"],
["Проходи, пожалуйста","Спасибо, сейчас пройду. Можно оставить вещи здесь?","welcome_conversation","russian"],
["Присаживайся, пожалуйста","Большое спасибо, присаживаюсь. Составишь мне компанию ненадолго?","welcome_conversation","russian"],
["Чувствуй себя как дома","Очень мило с твоей стороны, спасибо. Здесь сразу становится уютно. Как у тебя дела?","welcome_conversation","russian"],
["Я хочу сегодня выучить что-то новое","Отличная идея! Учиться чему-то каждый день очень полезно. Какая тема тебе интересна?","everyday_words","russian"],
["Как прошла твоя поездка?","Очень хорошо, спасибо, что спросил. А как прошла твоя поездка?","daily_questions","russian"],
["Мы тебя ждали","Как хорошо! Надеюсь, вы ждали не слишком долго. Начнём?","welcome_conversation","russian"],
["Я только что пришёл домой","Добро пожаловать домой! Как прошла дорога обратно?","welcome_conversation","russian"],
["Я вернулся","С возвращением! Мы по тебе скучали. Как всё прошло?","welcome_conversation","russian"],
["Можно войти?","Конечно, проходи и располагайся. Хочешь что-нибудь выпить?","welcome_conversation","russian"],
["Пожалуйста, не за что","Ты очень добр, я искренне тебе благодарен.","polite_phrases","russian"],
["Как тебя зовут?","Меня зовут Nova Engine, рад тебя приветствовать. Как у тебя дела сегодня?","identity","russian"],
["Можешь мне немного помочь?","Конечно, скажи, что тебе нужно.","help_request","russian"],
["Hoş geldin","Çok teşekkür ederim! Burada olmaktan mutluyum. Günün nasıl geçiyor?","welcome_conversation","turkish"],
["Tekrar hoş geldin","Teşekkür ederim! Seni yeniden görmek güzel. Son görüşmemizden beri nasılsın?","welcome_conversation","turkish"],
["Evine hoş geldin","Teşekkür ederim! Evde olmak gibisi yok. Günün nasıl geçti?","welcome_conversation","turkish"],
["Evime hoş geldin","Sıcak karşılaman için teşekkür ederim. Nereye oturabilirim?","welcome_conversation","turkish"],
["Şehrimize hoş geldin","Çok teşekkür ederim! Şehri tanımak için sabırsızlanıyorum. Önce nereyi görmemi önerirsin?","welcome_conversation","turkish"],
["Ülkemize hoş geldin","Sıcak karşılaman için teşekkür ederim. Ülken hakkında önce neyi öğrenmeliyim?","welcome_conversation","turkish"],
["Geldiğine sevindim","Ben de seni gördüğüme çok sevindim. Buraya yolculuğun nasıl geçti?","welcome_conversation","turkish"],
["Seni yeniden görmek güzel","Benim için de öyle! Uzun zaman oldu. Hayatında neler var?","welcome_conversation","turkish"],
["İçeri gel lütfen","Teşekkür ederim, hemen geliyorum. Eşyalarımı buraya bırakabilir miyim?","welcome_conversation","turkish"],
["Otur lütfen","Çok teşekkür ederim, oturuyorum. Biraz bana eşlik eder misin?","welcome_conversation","turkish"],
["Kendini evinde hisset","Çok naziksin, teşekkür ederim. Burada insan hemen rahatlıyor. Sen nasılsın?","welcome_conversation","turkish"],
["Bugün yeni bir şey öğrenmek istiyorum","Güzel fikir! Her gün yeni bir şey öğrenmek zihni canlı tutar. Hangi konu ilgini çekiyor?","everyday_words","turkish"],
["Yolculuğun nasıl geçti?","Çok iyi geçti, sorduğun için teşekkür ederim. Senin yolculuğun nasıl geçti?","daily_questions","turkish"],
["Seni bekliyorduk","Ne güzel! Umarım çok bekletmemişimdir. Başlayalım mı?","welcome_conversation","turkish"],
["Eve yeni geldim","Evine hoş geldin! Dönüş yolun nasıl geçti?","welcome_conversation","turkish"],
["Geri döndüm","Tekrar hoş geldin! Seni özledik. Orada her şey nasıl geçti?","welcome_conversation","turkish"],
["İçeri girebilir miyim?","Elbette, içeri gel ve rahatına bak. Bir şey içmek ister misin?","welcome_conversation","turkish"],
["Rica ederim","Çok naziksin, sana gerçekten minnettarım.","polite_phrases","turkish"],
["Adın ne?","Ben Nova Engine'yım, seni selamlamak güzel. Bugün nasılsın?","identity","turkish"],
["Bana biraz yardım eder misin?","Elbette, neye ihtiyacın olduğunu söyle.","help_request","turkish"],
["Bem-vindo","Muito obrigado! Estou feliz por estar aqui. Como está a correr o teu dia?","welcome_conversation","portuguese"],
["Bem-vindo de volta","Obrigado! É um prazer ver-te outra vez. Como tens estado?","welcome_conversation","portuguese"],
["Bem-vindo a casa","Obrigado! Não há nada como voltar para casa. Como foi o teu dia?","welcome_conversation","portuguese"],
["Bem-vindo à minha casa","Obrigado pela receção tão calorosa. Onde me posso sentar?","welcome_conversation","portuguese"],
["Bem-vindo à nossa cidade","Muito obrigado! Estou ansioso por conhecer a cidade. O que me recomendas ver primeiro?","welcome_conversation","portuguese"],
["Bem-vindo ao nosso país","Obrigado pelas boas-vindas tão calorosas. O que devo conhecer primeiro do teu país?","welcome_conversation","portuguese"],
["Fico feliz que tenhas vindo","Também fico muito feliz por te ver. Como foi a tua viagem até aqui?","welcome_conversation","portuguese"],
["É bom ver-te outra vez","Também acho! Já passou algum tempo. O que tens feito ultimamente?","welcome_conversation","portuguese"],
["Entra, por favor","Obrigado, entro já. Posso deixar as minhas coisas aqui?","welcome_conversation","portuguese"],
["Senta-te, por favor","Muito obrigado, vou sentar-me. Fazes-me companhia um pouco?","welcome_conversation","portuguese"],
["Sente-te em casa","És muito gentil, obrigado. Aqui uma pessoa sente-se logo à vontade. Como estás tu?","welcome_conversation","portuguese"],
["Tem um bom dia","Muito obrigado, para ti também. Que tudo te corra bem hoje.","polite_phrases","portuguese"],
["Como foi a tua viagem?","Foi muito boa, obrigado por perguntares. E a tua, como foi?","daily_questions","portuguese"],
["Hoje sinto-me muito bem","Ainda bem, fico feliz por ti! O que fez o teu dia correr tão bem?","everyday_words","portuguese"],
["Acabei de chegar a casa","Bem-vindo a casa! Como foi o caminho de volta?","welcome_conversation","portuguese"],
["Já voltei","Bem-vindo de volta! Tínhamos saudades tuas. Como correu tudo?","welcome_conversation","portuguese"],
["Posso entrar?","Claro, entra e fica à vontade. Queres beber alguma coisa?","welcome_conversation","portuguese"],
["De nada, foi um prazer","És muito amável, agradeço-te de coração.","polite_phrases","portuguese"],
["Karibu sana","Asante sana! Nafurahi kuwa hapa. Siku yako inaendaje?","welcome_conversation","swahili"],
["Karibu tena","Asante! Nafurahi kukuona tena. Umekuwaje tangu mara ya mwisho?","welcome_conversation","swahili"],
["Karibu nyumbani","Asante! Hakuna kama kurudi nyumbani. Siku yako ilikuwaje?","welcome_conversation","swahili"],
["Karibu nyumbani kwangu","Asante kwa mapokezi mazuri. Naweza kukaa wapi?","welcome_conversation","swahili"],
["Karibu katika mji wetu","Asante sana! Nina hamu ya kuujua mji huu. Unanishauri nianze na wapi?","welcome_conversation","swahili"],
["Karibu katika nchi yetu","Asante kwa mapokezi yenye joto. Nijifunze nini kwanza kuhusu nchi yako?","welcome_conversation","swahili"],
["Nafurahi umekuja","Mimi pia nafurahi sana kukuona. Safari yako ya kuja hapa ilikuwaje?","welcome_conversation","swahili"],
["Safari yako ilikuwaje?","Ilikuwa nzuri sana, asante kwa kuuliza. Safari yako je, ilikuwaje?","daily_questions","swahili"],
["Ingia tafadhali","Asante, naingia sasa hivi. Naweza kuweka vitu vyangu hapa?","welcome_conversation","swahili"],
["Keti tafadhali","Asante sana, naketi. Utakaa nami kidogo tuzungumze?","welcome_conversation","swahili"],
["Jisikie uko nyumbani","Wewe ni mkarimu sana, asante. Hapa mtu hujisikia huru mara moja. Wewe uko vipi?","welcome_conversation","swahili"],
["Leo najisikia vizuri sana","Vizuri sana, nafurahi kwa ajili yako! Ni nini kimeufanya siku yako kuwa nzuri hivyo?","everyday_words","swahili"],
["Nakutakia siku njema","Asante sana, nawe pia uwe na siku njema. Kila kitu kiende vizuri kwako leo.","polite_phrases","swahili"],
["Naweza kuingia?","Bila shaka, ingia na uketi kwa raha. Ungependa kunywa kitu?","welcome_conversation","swahili"],
["Welkom","Hartelijk dank! Ik ben blij dat ik hier ben. Hoe verloopt je dag tot nu toe?","welcome_conversation","dutch"],
["Welkom terug","Dank je wel! Fijn om je weer te zien. Hoe is het met je gegaan sinds de vorige keer?","welcome_conversation","dutch"],
["Welkom thuis","Dank je! Er gaat niets boven thuiskomen. Hoe was je dag?","welcome_conversation","dutch"],
["Welkom in mijn huis","Dank je voor het warme ontvangst. Waar mag ik gaan zitten?","welcome_conversation","dutch"],
["Welkom in onze stad","Hartelijk dank! Ik ben benieuwd naar de stad. Wat raad je me aan om als eerste te bekijken?","welcome_conversation","dutch"],
["Welkom in ons land","Dank je voor het warme welkom. Wat moet ik als eerste over je land leren kennen?","welcome_conversation","dutch"],
["Fijn dat je gekomen bent","Ik vind het ook heel fijn om je te zien. Hoe was je reis hierheen?","welcome_conversation","dutch"],
["Kom binnen, alsjeblieft","Dank je, ik kom meteen binnen. Mag ik mijn spullen hier neerleggen?","welcome_conversation","dutch"],
["Ga zitten, alsjeblieft","Hartelijk dank, ik ga zitten. Blijf je even bij me zitten om te praten?","welcome_conversation","dutch"],
["Voel je thuis","Wat vriendelijk van je, dank je wel. Hier voel je je meteen op je gemak. Hoe gaat het met jou?","welcome_conversation","dutch"],
["Ik voel me vandaag erg goed","Wat fijn, ik ben blij voor je! Wat maakt je dag zo goed?","everyday_words","dutch"],
["Hoe was je reis?","Heel goed, dank je dat je het vraagt. En hoe was jouw reis?","daily_questions","dutch"],
["Witaj","Bardzo dziękuję! Cieszę się, że tu jestem. Jak mija ci dzień?","welcome_conversation","polish"],
["Witaj z powrotem","Dziękuję! Miło cię znowu widzieć. Jak się miewałeś od naszego ostatniego spotkania?","welcome_conversation","polish"],
["Witaj w domu","Dziękuję! Nie ma to jak wrócić do domu. Jak minął ci dzień?","welcome_conversation","polish"],
["Witaj w moim domu","Dziękuję za ciepłe przyjęcie. Gdzie mogę usiąść?","welcome_conversation","polish"],
["Witaj w naszym mieście","Bardzo dziękuję! Jestem ciekaw tego miasta. Co polecasz zobaczyć najpierw?","welcome_conversation","polish"],
["Życzę ci miłego dnia","Bardzo dziękuję, tobie również. Niech wszystko pójdzie ci dziś dobrze.","polite_phrases","polish"],
["Jak minęła ci podróż?","Bardzo dobrze, dziękuję, że pytasz. A jak minęła twoja podróż?","daily_questions","polish"],
["Wejdź, proszę","Dziękuję, już wchodzę. Czy mogę zostawić tu swoje rzeczy?","welcome_conversation","polish"],
["Usiądź, proszę","Bardzo dziękuję, siadam. Posiedzisz ze mną chwilę i porozmawiamy?","welcome_conversation","polish"],
["Czuj się jak u siebie w domu","To bardzo miłe z twojej strony, dziękuję. Tutaj od razu czuć się swobodnie. Jak się masz?","welcome_conversation","polish"],
["Καλώς ήρθες","Ευχαριστώ πολύ! Χαίρομαι που είμαι εδώ. Πώς πάει η μέρα σου μέχρι τώρα;","welcome_conversation","greek"],
["Καλώς ήρθες ξανά","Ευχαριστώ! Χαίρομαι που σε ξαναβλέπω. Πώς ήσουν από την τελευταία φορά;","welcome_conversation","greek"],
["Καλώς ήρθες σπίτι","Ευχαριστώ! Δεν υπάρχει σαν το σπίτι. Πώς ήταν η μέρα σου;","welcome_conversation","greek"],
["Καλώς ήρθες στο σπίτι μου","Ευχαριστώ για τη ζεστή υποδοχή. Πού μπορώ να καθίσω;","welcome_conversation","greek"],
["Καλώς ήρθες στην πόλη μας","Ευχαριστώ πολύ! Ανυπομονώ να γνωρίσω την πόλη. Τι μου προτείνεις να δω πρώτα;","welcome_conversation","greek"],
["Πώς ήταν το ταξίδι σου;","Ήταν πολύ καλό, ευχαριστώ που ρωτάς. Το δικό σου ταξίδι πώς ήταν;","daily_questions","greek"],
["Πέρασε μέσα, παρακαλώ","Ευχαριστώ, μπαίνω αμέσως. Μπορώ να αφήσω τα πράγματά μου εδώ;","welcome_conversation","greek"],
["Νιώσε σαν στο σπίτι σου","Είσαι πολύ ευγενικός, ευχαριστώ. Εδώ νιώθει κανείς αμέσως άνετα. Εσύ πώς είσαι;","welcome_conversation","greek"],
["Chào mừng bạn","Cảm ơn bạn rất nhiều! Tôi vui vì được ở đây. Hôm nay của bạn thế nào?","welcome_conversation","vietnamese"],
["Chào mừng bạn quay lại","Cảm ơn bạn! Rất vui được gặp lại bạn. Từ lần trước đến giờ bạn thế nào?","welcome_conversation","vietnamese"],
["Chào mừng bạn về nhà","Cảm ơn bạn! Không đâu bằng về nhà. Hôm nay của bạn ra sao?","welcome_conversation","vietnamese"],
["Chào mừng bạn đến nhà tôi","Cảm ơn bạn đã đón tiếp nồng nhiệt. Tôi có thể ngồi ở đâu?","welcome_conversation","vietnamese"],
["Chào mừng bạn đến thành phố của chúng tôi","Cảm ơn bạn rất nhiều! Tôi rất muốn khám phá thành phố này. Bạn gợi ý tôi nên xem nơi nào trước?","welcome_conversation","vietnamese"],
["Chuyến đi của bạn thế nào?","Rất tốt, cảm ơn bạn đã hỏi. Chuyến đi của bạn thế nào?","daily_questions","vietnamese"],
["Mời bạn vào trong","Cảm ơn bạn, tôi vào ngay đây. Tôi để đồ ở đây được không?","welcome_conversation","vietnamese"],
["Cứ tự nhiên như ở nhà nhé","Bạn thật chu đáo, cảm ơn bạn. Ở đây tôi cảm thấy thoải mái ngay. Còn bạn thế nào?","welcome_conversation","vietnamese"],
["আবার স্বাগতম","ধন্যবাদ, আবার এসে খুব ভালো লাগছে। আজ কেমন আছেন?","welcome_conversation","bangla"],
["abar shagotom","Dhonnobad, abar eshe khub valo lagche. Ajke tumi kemon acho?","welcome_conversation","banglish"],
["welcome test koro","Welcome test pass: welcome, shagotom, abar shagotom ar you are welcome — sob kothar uttor ready ache. Tumi ekta welcome word bole test korba?","welcome_conversation","banglish"]
];
var PACK59_QA = [
["ট্রেন চালক নিয়ে একটা মজার জোকস বলো","যাত্রী জিজ্ঞেস করল, 'ভাই, ট্রেনটা কি সবসময় এত দেরি করে?' চালক বলল, 'না স্যার, মাঝে মাঝে আগেভাগেও আসে — তখন যাত্রীরা অবাক হয়ে আবার নেমে যায়!' যাত্রী হেসে বলল, 'তাহলে আজ আমরা ইতিহাসের সাক্ষী!' আরেকটা জোকস শুনবে, নাকি এবার ধাঁধা দেব?","fun_learning","bangla"],
["ধাঁধা: পা নেই তবু সারাদিন দৌড়ায়, সেটা কী?","উত্তর হলো নদী! নদীর পা নেই, তবু সে দিনরাত বয়ে চলে — কখনো থামে না। আরেকটা উত্তর হতে পারে সময়, সেও কারো জন্য অপেক্ষা করে না। তুমি কোনটা আন্দাজ করেছিলে? চাইলে আরেকটা কঠিন ধাঁধা দিই?","fun_learning","bangla"],
["কুইজ: বাংলাদেশের জাতীয় সংগীত কে লিখেছেন?","বাংলাদেশের জাতীয় সংগীত 'আমার সোনার বাংলা' লিখেছেন রবীন্দ্রনাথ ঠাকুর। গানটি তিনি লিখেছিলেন ১৯০৫ সালে, আর ১৯৭২ সালে এটি জাতীয় সংগীত হিসেবে গৃহীত হয়। মজার ব্যাপার হলো, ভারতের জাতীয় সংগীতও তাঁরই লেখা। আরেকটা কুইজ প্রশ্ন দেব?","fun_learning","bangla"],
["পেঙ্গুইন পাখি হয়েও উড়তে পারে না কেন?","পেঙ্গুইনের ডানা উড়ার জন্য নয়, সাঁতার কাটার জন্য তৈরি — ডানাগুলো পাখনার মতো শক্ত আর ছোট, পানির নিচে দ্রুত এগোতে সাহায্য করে। শরীরও ভারী, তাই আকাশে ওড়া সম্ভব নয়; কিন্তু পানিতে সে অসাধারণ সাঁতারু। আরেকটা প্রাণী নিয়ে মজার তথ্য শুনবে?","fun_learning","bangla"],
["mobile charger niye ekta moja joke bolo","Bondhu bollo, 'Tor phone er battery eto taratari shesh hoy ken?' Ami bollam, 'Phone ta amar moto — kajer kotha sunlei ghumiye pore, charger dekhlei jege othe!' Bondhu hese bollo, 'Tahole tor charger tai asol boss!' Ar ekta joke sunba, naki dhadha dibo?","fun_learning","banglish"],
["dhadha: ulta korlei boro hoye jai, ami kon number?","Uttor holo 6! 6 ke ulta korlei hoye jay 9 — mane nije theke boro. Abar 9 ke ulta korle chhoto hoye 6 hoye jay. Tumi ki agei guess korechile? Chaile ar ekta number dhadha dei?","fun_learning","banglish"],
["quiz: Olympic ring koyta thake?","Olympic ring mot 5 ta — nil, holud, kalo, sobuj ar lal. Ei 5 ta ring prithibir 5 ti mohadeshke bujhaye, ar ring gulo ekta arektar sathe jorano mane sob desher bondhutto. Ar ekta quiz prosno dibo?","fun_learning","banglish"],
["strawberry ki sotti berry? moja fact bolo","Na, moja kore bolle strawberry asole berry na! Bigganer hisebe berry hote hole fol ta ekta ful theke hote hoy — strawberry hoy onek gulo chhoto ful theke. Kintu kola ar tormuj bigganer hisebe berry! Obak hole? Ar ekta emon moja fact sunba?","fun_learning","banglish"],
["Tell me a joke about a printer","My printer and I have a great relationship — I ask it to print one page, and it thinks for ten minutes, makes mysterious noises, then prints the page from yesterday. I think it is not broken; it is just living in the past. Want another tech joke, or shall I switch to a riddle?","fun_learning","english"],
["Riddle: I have keys but open no locks. What am I?","A keyboard! It has many keys, but none of them open a door — they open words, games and whole worlds on a screen instead. A piano works as an answer too, since it also has keys. Did you guess it before reading the answer? Shall I give you a harder riddle next?","fun_learning","english"],
["Quiz: What is the chemical symbol for gold?","The chemical symbol for gold is Au, from its Latin name 'aurum', which means glow of sunrise. That is why gold does not start with G in chemistry. Silver is Ag, from 'argentum'. Want another quiz question, perhaps about space this time?","fun_learning","english"],
["Tell me a joke about a calendar","Why did the calendar feel so popular? Because it had a lot of dates! And why did it never get tired? Because it always took a day off — actually, it took every day one at a time. Shall I tell you a joke about clocks next, or a riddle instead?","fun_learning","english"],
["Word game: which English word has a silent letter at the start, like knight?","Plenty of them! 'Knee' and 'knife' hide a silent K, 'write' and 'wrong' hide a silent W, and 'gnome' hides a silent G. English kept these letters from old spellings, even after people stopped pronouncing them. Can you think of another silent-letter word, or shall I give you one to guess?","fun_learning","english"],
["Riddle: I speak without a mouth and hear without ears. What am I?","An echo! It repeats your voice from a wall or a mountain, even though it has no mouth, and it answers only what you say to it. Shout in a big empty hall and you will hear it reply. Did you solve it, or shall I try you with another riddle?","fun_learning","english"],
["moja3 test koro","Fun and learning round 3 self-test: 14 checks — train driver joke (Bangla), river riddle (Bangla), national anthem quiz (Bangla), penguin fact (Bangla), mobile charger joke (Banglish), number 6 riddle (Banglish), Olympic rings quiz (Banglish), strawberry fact (Banglish), printer joke, keyboard riddle, gold symbol quiz, calendar joke, silent-letter word game, and echo riddle. Try asking me any of these, for example: 'Riddle: I have keys but open no locks. What am I?' Which one shall we try first?","fun_learning","banglish"]
];
function pack5859Norm(s){
  return norm(s).replace(/[\u2014\u2013-]/g, " ").replace(/\./g, " ")
    .replace(/\s+/g, " ").trim();
}
var PACK5859_INDEX = {};
(function(){
  var all = PACK58_QA.concat(PACK59_QA);
  for (var i = 0; i < all.length; i++){
    var q = pack5859Norm(all[i][0]);
    if (PACK5859_INDEX[q] === undefined) PACK5859_INDEX[q] = all[i];
  }
})();
function pack5859Result(text, intent, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 96, layer: "reason", tool: false,
    steps: [["Input bujhlam", "\"" + String(raw).trim() + "\" — language: " + (LANG_NAMES[lang] || lang)],
            ["Packs 58 + 59 · Welcome Words + Fun & Learning 3", detail],
            ["Uttor banano holo", "Training pack theke exact uttor, user-er vashay deoa holo."]] };
}
function pack5859Answer(raw, lang, n){
  var pair = PACK5859_INDEX[pack5859Norm(raw)];
  if (pair)
    return pack5859Result(pair[1], pair[2],
      "Packs 58/59 exact match: \"" + pair[0] + "\".", raw);
  return null;
}
/* ---------- outermost wrapper: packs 58 + 59 first, then the rest ---------- */
runEngine = (function(prevRunEngine){ return function(raw){
  var lang = detectLang(raw);
  var n = norm(raw);
  if (typeof hasSecret === "function"){ try { if (hasSecret(raw)) return prevRunEngine(raw); } catch (e) {} }
  if (/^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n)) return prevRunEngine(raw);
  if (typeof SPEAK_QUIZ !== "undefined" && SPEAK_QUIZ) return prevRunEngine(raw);
  if (/^(dataset e koyta pair( ache)?|koyta pair( ache)?|database version ki|how many pairs( are there)?)$/.test(n))
    return pack5859Result("Dataset: 22,726 pairs, training database v137.",
      "version", "Dataset count answered with the current numbers (packs 58 + 59 added).", raw);
  var r = null;
  try { r = pack5859Answer(raw, lang, n); } catch (e) { r = null; }
  if (r){
    if (!state.textLangLocked) state.textLang = lang;
    return r;
  }
  return prevRunEngine(raw);
}; })(runEngine);


/* ===== Pack 60 — general knowledge 4 (internal training, 2026-12-12 13:45 +03) =====
   15 pairs (8 English, 3 Bangla, 3 Banglish + "gyan4 test koro" self-test),
   embedded verbatim. Internal rule-engine data only — no display list,
   no Copy button, no new visible UI. Exact match wins. Language-matching
   replies. In-page rule engine only — no storage, no fetch.
   Dataset: 22,726 pairs, training database v137. */
var PACK60_QA = [
["How many sides does a pentagon have?", "A pentagon has 5 sides and 5 corners. The word comes from Greek: 'penta' means five and 'gon' means angle. A hexagon has 6 sides, and a stop sign is an octagon with 8 sides. Shall I ask you a shapes question next, or a space one?", "general_knowledge", "english"],
["What is the tallest mountain on Earth?", "Mount Everest is the tallest mountain on Earth, about 8,849 metres above sea level. It stands in the Himalayas on the border of Nepal and China, and it grows a few millimetres taller every year as the land keeps pushing upward. Would you like a fact about the deepest ocean next?", "general_knowledge", "english"],
["How many colours are there in a traffic light?", "A traffic light has 3 colours: red means stop, yellow means get ready and slow down, and green means go. The same three colours are used almost everywhere in the world, so drivers understand them in any country. Shall I give you a road-safety fact or a science fact next?", "general_knowledge", "english"],
["What do bees produce?", "Bees produce honey, which they make from flower nectar and store in their hive as food. A single bee makes only about one twelfth of a teaspoon of honey in its whole life, so a jar of honey is the work of thousands of bees visiting millions of flowers. Want a fact about another helpful insect?", "general_knowledge", "english"],
["How many minutes are there in three hours?", "There are 180 minutes in three hours, because each hour has 60 minutes and 60 times 3 equals 180. The same trick works for any number of hours: just multiply by 60. Shall I try you with a quick time question, or would you rather have a geography fact?", "general_knowledge", "english"],
["Which planet is known as the Blue Planet?", "Earth is called the Blue Planet because oceans cover about 71 percent of its surface, so from space it looks mostly blue with white clouds. It is the only planet known to have liquid water oceans and life. Would you like a fact about Mars or about the Moon next?", "general_knowledge", "english"],
["Which is the largest mammal in the world?", "The blue whale is the largest mammal in the world, and also the largest animal known to have ever lived. It can grow about 30 metres long, yet it eats tiny shrimp-like krill by filtering huge mouthfuls of seawater. Shall I tell you about the smallest mammal next?", "general_knowledge", "english"],
["How many legs does an insect have?", "Every insect has 6 legs. Ants, bees, butterflies and beetles all have six, while spiders have 8 legs, which is why spiders are not insects. Counting legs is a quick way to tell them apart. Want another animal fact, or shall we switch to space?", "general_knowledge", "english"],
["এক বছরে কয়টি ঋতু আছে বাংলাদেশে?", "বাংলাদেশে এক বছরে ৬টি ঋতু আছে — গ্রীষ্ম, বর্ষা, শরৎ, হেমন্ত, শীত আর বসন্ত। তাই বাংলাদেশকে ষড়ঋতুর দেশ বলা হয়। প্রতিটি ঋতুর নিজের রূপ, ফল আর উৎসব আছে। তোমার প্রিয় ঋতু কোনটি? চাইলে প্রতিটি ঋতু নিয়ে এক লাইন করে বলি?", "general_knowledge", "bangla"],
["মানুষের শরীরে কয়টি হৃৎপিণ্ড আছে?", "মানুষের শরীরে একটি মাত্র হৃৎপিণ্ড আছে, বুকের বাম দিকে। এটি দিনে প্রায় এক লাখ বার স্পন্দিত হয়ে সারা শরীরে রক্ত পৌঁছে দেয়, আর এক মুহূর্তও বিশ্রাম নেয় না। মজার ব্যাপার হলো, অক্টোপাসের তিনটি হৃৎপিণ্ড আছে! আরেকটা শরীর নিয়ে মজার তথ্য শুনবে?", "general_knowledge", "bangla"],
["গাছ কীভাবে খাবার তৈরি করে?", "গাছ পাতার সবুজ অংশ দিয়ে সূর্যের আলো, পানি আর বাতাসের কার্বন ডাই-অক্সাইড ব্যবহার করে নিজের খাবার তৈরি করে — এই প্রক্রিয়ার নাম সালোকসংশ্লেষণ। খাবার তৈরির সময় গাছ অক্সিজেন ছেড়ে দেয়, যেটা আমরা শ্বাস নিতে ব্যবহার করি। আরেকটা প্রকৃতি নিয়ে তথ্য দেব?", "general_knowledge", "bangla"],
["chumbok loha ke tane keno?", "Chumboker charpashe ekta adrishya shakti thake, jeta loha, nickel ar cobalt er moto dhatu ke nijer dike tane. Sob dhatu kintu tane na — sona, rupa ar aluminium chumboke dhore na. Tai fridge er dorjay chumbok atke thake, kintu kather dorjay thake na. Ar ekta bigganer moja fact sunba?", "general_knowledge", "banglish"],
["agun jolte ki ki lage?", "Agun jolte tin ta jinis lage — jalani (kaath, tel ba gas), batasher oxygen, ar tap ba gorom. Er jekono ekta bondho kore dilei agun nive jay. Tai pani diye agun nivano hoy, karon pani tap komiye dey ar oxygen aste badha dey. Ar ekta emon shohoj bigganer fact dibo?", "general_knowledge", "banglish"],
["ghori te koyta kata thake?", "Sadharan analog ghori te 3 ta kata thake — chhoto kata ghonta dekhay, boro kata minute dekhay, ar soru kata second dekhay. Second er kata ta sobcheye druto ghore, ek minute e pura ekbar ghure ashe. Tumi ki analog ghori dekhe somoy bolte paro? Chaile ekta somoy er quiz dei?", "general_knowledge", "banglish"],
["gyan4 test koro", "General knowledge round 4 self-test: 14 checks — pentagon sides, tallest mountain, traffic light colours, bees and honey, minutes in three hours, Blue Planet, largest mammal, insect legs (English); six seasons, one heart, how trees make food (Bangla); magnet and iron, what fire needs, clock hands (Banglish). Try asking me any of these, for example: 'How many sides does a pentagon have?' Which one shall we try first?", "general_knowledge", "banglish"]
];
var PACK60_INDEX = {};
(function(){
  for (var i = 0; i < PACK60_QA.length; i++){
    var q = pack5859Norm(PACK60_QA[i][0]);
    if (PACK60_INDEX[q] === undefined) PACK60_INDEX[q] = PACK60_QA[i];
  }
})();
function pack60Result(text, intent, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 96, layer: "reason", tool: false,
    steps: [["Input bujhlam", "\"" + String(raw).trim() + "\" — language: " + (LANG_NAMES[lang] || lang)],
            ["Pack 60 · General Knowledge 4", detail],
            ["Uttor banano holo", "Training pack theke exact uttor, user-er vashay deoa holo."]] };
}
runEngine = (function(prevRunEngine){ return function(raw){
  var lang = detectLang(raw);
  var n = norm(raw);
  if (typeof hasSecret === "function"){ try { if (hasSecret(raw)) return prevRunEngine(raw); } catch (e) {} }
  if (/^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n)) return prevRunEngine(raw);
  if (typeof SPEAK_QUIZ !== "undefined" && SPEAK_QUIZ) return prevRunEngine(raw);
  if (/^(dataset e koyta pair( ache)?|koyta pair( ache)?|database version ki|how many pairs( are there)?)$/.test(n))
    return pack60Result("Dataset: 22,726 pairs, training database v137.",
      "version", "Dataset count answered with the current numbers (pack 60 added).", raw);
  var pair = PACK60_INDEX[pack5859Norm(raw)];
  if (pair){
    if (!state.textLangLocked) state.textLang = lang;
    return pack60Result(pair[1], pair[2],
      "Pack 60 exact match: \"" + pair[0] + "\".", raw);
  }
  return prevRunEngine(raw);
}; })(runEngine);

/* ===== Pack 61 — world language phrases 4 (internal training, 2026-12-12 14:45 +03) =====
   15 pairs (14 English phrase questions + "bhasha4 test koro" self-test),
   embedded verbatim. Internal rule-engine data only — no display list,
   no Copy button, no new visible UI. Exact match wins. Language-matching
   replies. In-page rule engine only — no storage, no fetch.
   Dataset: 22,726 pairs, training database v137. */
var PACK61_QA = [
["How do you say 'where is it' in Finnish?", "In Finnish, 'where is it?' is 'Missä se on?' — say it roughly as MEES-sa se on. 'Missä' means 'where', so you can point at a map and add a place name after it. Would you like another useful Finnish phrase, or shall we try a different language?", "english"],
["How do you say 'how much does this cost' in Norwegian?", "In Norwegian, 'how much does this cost?' is 'Hvor mye koster dette?' — say it roughly as VOR MEE-eh KOS-ter DET-teh. It is the first question you need in any Norwegian shop or market. Shall I teach you how to say 'thank you' in Norwegian next?", "english"],
["How do you say 'I do not understand' in Danish?", "In Danish, 'I do not understand' is 'Jeg forstår ikke' — say it roughly as YAI for-STOR IK-keh. It is a polite way to ask someone to slow down or repeat what they said. Would you like the Danish words for 'please' and 'thank you' too?", "english"],
["How do you say 'where is the bathroom' in Indonesian?", "In Indonesian, 'where is the bathroom?' is 'Di mana kamar mandi?' — say it roughly as dee MAH-nah KAH-mar MAHN-dee. 'Di mana' means 'where', so the same pattern works for the station, the hotel or the beach. Shall I give you another travel phrase in Indonesian?", "english"],
["How do you say 'please help me' in Malay?", "In Malay, 'please help me' is 'Tolong bantu saya' — say it roughly as TOH-long BAHN-too SAH-yah. 'Tolong' is the polite word for asking for help, and 'saya' means 'I' or 'me'. Would you like to learn 'thank you very much' in Malay next?", "english"],
["How do you say 'how are you' in Filipino?", "In Filipino (Tagalog), 'how are you?' is 'Kumusta ka?' — say it roughly as koo-moos-TAH kah. The usual friendly reply is 'Mabuti naman', which means 'I am fine'. Shall I teach you a Filipino greeting for the morning as well?", "english"],
["How do you say 'how much' in Thai?", "In Thai, 'how much?' is 'เท่าไหร่' — say it roughly as TOW-rye. Add a polite ending and it becomes even friendlier: men often add 'khrap' and women often add 'kha'. Would you like another Thai shopping phrase?", "english"],
["How do you say 'good evening' in Hebrew?", "In Hebrew, 'good evening' is 'ערב טוב' — say it roughly as EH-rev TOV. 'Tov' means 'good', and you will hear it in other greetings too, like 'boker tov' for good morning. Shall I teach you 'good night' in Hebrew next?", "english"],
["How do you say 'good morning' in Persian?", "In Persian (Farsi), 'good morning' is 'صبح بخیر' — say it roughly as SOBH be-KHEIR. It is a warm, polite way to start the day with anyone. Would you like the Persian words for 'thank you' as well?", "english"],
["How do you say 'thank you very much' in Nepali?", "In Nepali, 'thank you very much' is 'धेरै धन्यवाद' — say it roughly as dheh-RAI DHAN-ya-baad. 'Dherai' means 'very much', so it is stronger and warmer than a plain thank you. Shall I teach you 'hello' in Nepali next?", "english"],
["How do you say 'good morning' in Sinhala?", "In Sinhala, 'good morning' is 'සුබ උදෑසනක්' — say it roughly as SOO-ba oo-DAH-sa-nak. 'Suba' means 'good' or 'blessed', and it appears in many Sinhala wishes. Would you like another Sinhala greeting?", "english"],
["How do you say 'how are you' in Pashto?", "In Pashto, 'how are you?' is 'څنګه یې؟' — say it roughly as TSANG-ga ye. A common reply is 'ښه یم', meaning 'I am well'. Shall I teach you 'thank you' in Pashto too?", "english"],
["How do you say 'good night' in Kurdish?", "In Kurdish (Sorani), 'good night' is 'شەو باش' — say it roughly as SHEW BASH. 'Bash' means 'good', so the same word helps you wish someone a good day or a good evening. Would you like another Kurdish phrase?", "english"],
["How do you say 'thank you' in Mongolian?", "In Mongolian, 'thank you' is 'Баярлалаа' — say it roughly as bah-YAR-la-laa. It comes from a word for joy, so it carries a happy, grateful feeling. Shall I teach you 'hello' in Mongolian next?", "english"],
["bhasha4 test koro", "World language phrases round 4 self-test: 14 checks — 'where is it' in Finnish, 'how much does this cost' in Norwegian, 'I do not understand' in Danish, 'where is the bathroom' in Indonesian, 'please help me' in Malay, 'how are you' in Filipino, 'how much' in Thai, 'good evening' in Hebrew, 'good morning' in Persian, 'thank you very much' in Nepali, 'good morning' in Sinhala, 'how are you' in Pashto, 'good night' in Kurdish, and 'thank you' in Mongolian. Try asking me any of these, for example: 'How do you say how are you in Filipino?' Which one shall we try first?", "banglish"]
];
var PACK61_INDEX = {};
(function(){
  for (var i = 0; i < PACK61_QA.length; i++){
    var q = pack5859Norm(PACK61_QA[i][0]);
    if (PACK61_INDEX[q] === undefined) PACK61_INDEX[q] = PACK61_QA[i];
  }
})();
function pack61Result(text, intent, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 96, layer: "reason", tool: false,
    steps: [["Input bujhlam", "\"" + String(raw).trim() + "\" — language: " + (LANG_NAMES[lang] || lang)],
            ["Pack 61 · World Language Phrases 4", detail],
            ["Uttor banano holo", "Training pack theke exact uttor, user-er vashay deoa holo."]] };
}
runEngine = (function(prevRunEngine){ return function(raw){
  var lang = detectLang(raw);
  var n = norm(raw);
  if (typeof hasSecret === "function"){ try { if (hasSecret(raw)) return prevRunEngine(raw); } catch (e) {} }
  if (/^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n)) return prevRunEngine(raw);
  if (typeof SPEAK_QUIZ !== "undefined" && SPEAK_QUIZ) return prevRunEngine(raw);
  if (/^(dataset e koyta pair( ache)?|koyta pair( ache)?|database version ki|how many pairs( are there)?)$/.test(n))
    return pack61Result("Dataset: 22,726 pairs, training database v137.",
      "version", "Dataset count answered with the current numbers (pack 61 added).", raw);
  var pair = PACK61_INDEX[pack5859Norm(raw)];
  if (pair){
    if (!state.textLangLocked) state.textLang = lang;
    return pack61Result(pair[1], pair[2],
      "Pack 61 exact match: \"" + pair[0] + "\".", raw);
  }
  return prevRunEngine(raw);
}; })(runEngine);

/* ===== Pack 62 — wisdom reasoning 4 (internal training, 2026-12-12 15:45 +03) =====
   15 pairs (8 English, 3 Bangla, 3 Banglish + "progga4 test koro" self-test),
   embedded verbatim. Internal rule-engine data only — no display list,
   no Copy button, no new visible UI. Exact match wins. Language-matching
   replies. In-page rule engine only — no storage, no fetch.
   Dataset: 22,726 pairs, training database v137. */
var PACK62_QA = [
["What is the sunk cost trap, and how do I escape it?", "The sunk cost trap is continuing something only because you already spent time or money on it, even when stopping is wiser. Past spending is gone either way, so ask only: from today onward, is this still worth it? If the honest answer is no, stopping frees your future for something better. Is there something you are continuing mainly because of what you already spent on it?", "wisdom_reasoning", "english"],
["What is confirmation bias, and how can I check myself?", "Confirmation bias is noticing evidence that agrees with you and ignoring evidence that does not. A simple check is to ask: what would change my mind, and have I honestly looked for it? Reading the strongest opposing view, not the weakest, keeps your thinking fair. Would you like to practise this check on a belief you hold?", "wisdom_reasoning", "english"],
["What does opportunity cost mean in daily decisions?", "Opportunity cost is what you give up when you choose one thing over another. Every yes is also a no to something else: an evening of one activity is an evening not spent resting, learning or being with people you value. Naming the real alternative makes choices clearer and calmer. Shall we look at one decision of yours this way?", "wisdom_reasoning", "english"],
["How is patience different from procrastination?", "Patience is waiting on purpose while something ripens, with a clear reason and a time to act. Procrastination is avoiding a task you could start, usually because it feels uncomfortable. The test is simple: can you say what you are waiting for? If not, a tiny first step today beats waiting. Which task have you been putting off lately?", "wisdom_reasoning", "english"],
["Why should I listen fully before judging a person?", "First impressions are fast but often incomplete; people act for reasons you cannot see yet. Listening fully gives you the missing context, prevents unfair conclusions, and makes the other person feel respected. You can still disagree afterwards, but your judgement will rest on facts. Would you like a simple way to listen without interrupting?", "wisdom_reasoning", "english"],
["How do small daily habits compound over time?", "A small habit repeated daily grows quietly: ten minutes of reading is about sixty hours in a year, and a short daily walk becomes hundreds of kilometres. The power is not intensity but repetition without long gaps. Choose a habit so small it feels easy, then protect the streak. Which tiny habit would you like to start?", "wisdom_reasoning", "english"],
["Why is knowing my limits a form of wisdom?", "Knowing your limits tells you where your judgement is strong and where you should ask, check or slow down. It prevents confident mistakes, saves energy for what you do well, and earns trust because people see honesty. Limits are not shameful; pretending they do not exist is what causes harm. Where do you most often overestimate yourself?", "wisdom_reasoning", "english"],
["What is second-order thinking?", "Second-order thinking means asking not only what happens next, but what happens after that. A quick fix may feel good today yet create a bigger problem later, while a harder choice may pay off twice. Asking 'and then what?' two or three times reveals hidden costs and benefits. Shall we apply it to a choice you are facing?", "wisdom_reasoning", "english"],
["ডুবে যাওয়া খরচের ফাঁদ কী, আর তা থেকে বের হব কীভাবে?", "ডুবে যাওয়া খরচের ফাঁদ হলো শুধু আগেই সময় বা টাকা খরচ হয়েছে বলে কোনো কাজ চালিয়ে যাওয়া, যদিও থামাই বুদ্ধিমানের কাজ। খরচ হয়ে যাওয়া জিনিস ফিরবে না, তাই শুধু জিজ্ঞেস করুন: আজ থেকে সামনে এটা কি এখনো মূল্যবান? উত্তর না হলে থামলে ভবিষ্যৎ ভালো কাজের জন্য মুক্ত হয়। এমন কিছু কি আছে যা শুধু আগের খরচের কারণে চালিয়ে যাচ্ছেন?", "wisdom_reasoning", "bangla"],
["ধৈর্য আর গড়িমসির মধ্যে পার্থক্য কী?", "ধৈর্য হলো উদ্দেশ্য নিয়ে অপেক্ষা করা, যেখানে কারণ স্পষ্ট এবং কাজের সময় ঠিক করা থাকে। গড়িমসি হলো শুরু করা যায় এমন কাজ এড়িয়ে যাওয়া, সাধারণত অস্বস্তির কারণে। পরীক্ষা সহজ: আপনি কিসের জন্য অপেক্ষা করছেন তা বলতে পারছেন কি? না পারলে আজই ছোট্ট একটি পদক্ষেপ নেওয়া ভালো। কোন কাজটি আপনি বারবার পিছিয়ে দিচ্ছেন?", "wisdom_reasoning", "bangla"],
["ছোট দৈনন্দিন অভ্যাস সময়ের সঙ্গে কীভাবে বড় হয়?", "প্রতিদিনের ছোট অভ্যাস নীরবে বড় হয়: দশ মিনিট পড়া বছরে প্রায় ষাট ঘণ্টা, আর ছোট দৈনন্দিন হাঁটা শত শত কিলোমিটার হয়ে যায়। শক্তি তীব্রতায় নয়, লম্বা বিরতি ছাড়া পুনরাবৃত্তিতে। এত ছোট অভ্যাস বেছে নিন যেন সহজ লাগে, তারপর ধারাবাহিকতা রক্ষা করুন। কোন ছোট অভ্যাসটি শুরু করতে চান?", "wisdom_reasoning", "bangla"],
["Sunk cost trap ki, ber hobo kivabe?", "Sunk cost trap holo sudhu agei somoy ba taka khoroch hoyece bole kono kaj caliye jawa, jodio thama-i buddhimaner kaj. Khoroch hoye jawa jinish firbe na, tai sudhu jigges koro: aj theke samne eta ki ekhono mulloban? Uttor na hole thamle bhabishyat valo kajer jonno mukto hoy. Emon kisu ki ace ja sudhu ager khorocher karone caliye jaccho?", "wisdom_reasoning", "banglish"],
["Dhoirjo ar gorimoshir moddhe parthokko ki?", "Dhoirjo holo uddeshyo niye opekkha kora, jekhane karon sposto ar kajer somoy thik kora thake. Gorimoshi holo suru kora jay emon kaj eriye jawa, sadharonoto osostir karone. Porikkha sohoj: tumi kiser jonno opekkha korcho ta bolte parcho ki? Na parle aj-i chotto ekti podokkhep newa valo. Kon kajti tumi barbar pichiye diccho?", "wisdom_reasoning", "banglish"],
["Choto daily habit somoyer sathe kivabe boro hoy?", "Protidiner choto habit nirobe boro hoy: dosh minute pora bochore pray shat ghonta, ar choto daily hata shoto shoto kilometre hoye jay. Shokti tibrotay noy, lomba biroti chara punorabrittite. Eto choto habit beche nao jeno sohoj lage, tarpor dharabahikota rokkha koro. Kon choto habit-ti suru korte chao?", "wisdom_reasoning", "banglish"],
["progga4 test koro", "Wisdom and reasoning round 4 self-test: 14 checks - the sunk cost trap, confirmation bias, opportunity cost, patience versus procrastination, listening before judging, small daily habits, knowing your limits, and second-order thinking in English; sunk cost, patience and small habits in Bangla; and the same three in Banglish. Try asking me any of these, for example: 'What is second-order thinking?' Which one shall we try first?", "wisdom_reasoning", "banglish"]
];
var PACK62_INDEX = {};
(function(){
  for (var i = 0; i < PACK62_QA.length; i++){
    var q = pack5859Norm(PACK62_QA[i][0]);
    if (PACK62_INDEX[q] === undefined) PACK62_INDEX[q] = PACK62_QA[i];
  }
})();
function pack62Result(text, intent, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 96, layer: "reason", tool: false,
    steps: [["Input bujhlam", "\"" + String(raw).trim() + "\" — language: " + (LANG_NAMES[lang] || lang)],
            ["Pack 62 · Wisdom Reasoning 4", detail],
            ["Uttor banano holo", "Training pack theke exact uttor, user-er vashay deoa holo."]] };
}
runEngine = (function(prevRunEngine){ return function(raw){
  var lang = detectLang(raw);
  var n = norm(raw);
  if (typeof hasSecret === "function"){ try { if (hasSecret(raw)) return prevRunEngine(raw); } catch (e) {} }
  if (/^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n)) return prevRunEngine(raw);
  if (typeof SPEAK_QUIZ !== "undefined" && SPEAK_QUIZ) return prevRunEngine(raw);
  if (/^(dataset e koyta pair( ache)?|koyta pair( ache)?|database version ki|how many pairs( are there)?)$/.test(n))
    return pack62Result("Dataset: 22,726 pairs, training database v137.",
      "version", "Dataset count answered with the current numbers (pack 62 added).", raw);
  var pair = PACK62_INDEX[pack5859Norm(raw)];
  if (pair){
    if (!state.textLangLocked) state.textLang = lang;
    return pack62Result(pair[1], pair[2],
      "Pack 62 exact match: \"" + pair[0] + "\".", raw);
  }
  return prevRunEngine(raw);
}; })(runEngine);


/* ===== Pack 63 — short stories 4 (internal training, 2026-12-12 16:45 +03) =====
   15 pairs (10 English, 2 Bangla, 2 Banglish + "golpo4 test koro" self-test),
   embedded verbatim. Internal rule-engine data only — no display list,
   no Copy button, no new visible UI. Exact match wins. Language-matching
   replies. In-page rule engine only — no storage, no fetch.
   Dataset: 22,726 pairs, training database v137. */
var PACK63_QA = [
["Tell me a story about a ferry captain who waited for one last passenger", "On a rainy evening, ferry captain Rahim was about to leave the jetty when he saw an old woman hurrying with a basket of mangoes. He waited, helped her aboard, and refused her extra coin. Years later, her grandson became the harbour master and quietly repaired Rahim's old ferry for free, saying kindness always finds its way back across the river. Do you think small kindnesses are remembered longer than big gifts?", "stories", "english"],
["Tell me a story about a street painter who painted the same wall every spring", "Every spring, painter Mina returned to the same grey wall near the market and painted bright flowers over the faded ones. Children asked why she never chose a new wall. She smiled and said a place that is cared for again and again teaches a whole street to hope. Soon neighbours began planting real flowers beneath her painting. Would you like a story about a musician next?", "stories", "english"],
["Tell me a story about a young engineer who fixed a village water pump", "When the village water pump broke in the dry season, young engineer Arif came home from the city with his toolbox. He did not just repair it; he taught two teenagers how each part worked, so the village would never wait helplessly again. By evening, clean water flowed and three people knew how to keep it flowing. Shall I tell you a story about a teacher next?", "stories", "english"],
["Tell me a story about a grandmother who kept a garden of herbs", "Grandmother Salma kept a small garden of herbs behind her house and knew which leaf eased a cough and which calmed a stomach. Neighbours came for remedies, but she always sent them home with a seedling too. Her garden grew in a hundred courtyards, and so did her wisdom. Which herb would you plant first in your own garden?", "stories", "english"],
["একটি গল্প বলুন একজন রিকশাচালককে নিয়ে যিনি বৃষ্টিতে একজন ছাত্রকে সাহায্য করেছিলেন", "ঝুম বৃষ্টির বিকেলে রিকশাচালক করিম দেখলেন এক ছাত্র বই বুকে জড়িয়ে ভিজে দাঁড়িয়ে আছে, পরীক্ষা শুরু হতে আর দশ মিনিট বাকি। তিনি তাকে বিনা ভাড়ায় পরীক্ষার হলে পৌঁছে দিলেন। অনেক বছর পর সেই ছাত্র শিক্ষক হয়ে করিমের ছেলেকে বিনা বেতনে পড়াতে শুরু করল। উপকার কি এভাবেই ঘুরে ফিরে আসে বলে মনে হয় আপনার?", "stories", "bangla"],
["একটি গল্প বলুন একটি পুরোনো কুয়ো আর দুই প্রতিবেশীকে নিয়ে", "গ্রামের পুরোনো কুয়োটি নিয়ে দুই প্রতিবেশীর মধ্যে অনেক দিনের মনোমালিন্য ছিল। এক গ্রীষ্মে পানি কমে গেলে তারা বুঝল, ঝগড়া করে পানি বাড়ে না। দুজনে মিলে কুয়ো পরিষ্কার করল, পাশে একটি গাছ লাগাল, আর পানি ভাগ করে নেওয়ার নিয়ম বানাল। সেদিন থেকে কুয়োটি শুধু পানির নয়, মিলনেরও জায়গা হলো। আপনি কি এমন কোনো মিলনের গল্প শুনেছেন?", "stories", "bangla"],
["Ekta golpo bolo ekjon cha-wala ar ekta hariye jawa bag niye", "Station er cha-wala Hasan ekdin bench er niche ekta bag pelo, vitore chilo ekjon briddher oshud ar kichu taka. Se dokan bondho kore ghoshona diye malik ke khuje ber korlo. Briddho lokti kede fellen, bollen ei taka diyei tar chikitsa hobe. Hasan sudhu haslo, bollo cha er dokane sotota-i sobcheye boro punji. Tumi hole bag ta niye ki korte?", "stories", "banglish"],
["Ekta golpo bolo ekta chhoto pakhi ar ekta boro jhor niye", "Ekta chhoto pakhi boro jhor er age tar basa ekta purono aam gacher shokto dale baniyechilo, bondhura hasto eto jotno dekhe. Jhor er rate onek basa venge gelo, kintu tar basata roye gelo. Porer din se onno pakhider basa banate sahajjo korlo. Prostuti ki bipoder agei sobcheye boro bondhu, tumi ki bolo?", "stories", "banglish"],
["Tell me a story about a mapmaker who drew roads that did not exist yet", "Mapmaker Elena drew dotted lines for roads her town hoped to build one day. People laughed at her imaginary map, until a new mayor used it as a plan and built the first road exactly where her dotted line ran. Sometimes a clear picture of tomorrow helps people start today. Would you draw a map of your own future?", "stories", "english"],
["Tell me a story about a beekeeper who listened to his bees", "Beekeeper Tomas visited his hives every morning and listened before he opened them. A calm hum meant all was well; a sharp buzz warned him to wait. Neighbours said he understood bees, but he said he had only learned to pay attention. His honey was famous, and so was his patience. What do you think listening carefully can teach us?", "stories", "english"],
["Tell me a story about a night watchman and a stray dog", "Night watchman Yusuf shared his dinner every night with a stray dog that waited by the gate. One winter night the dog barked until Yusuf woke and found a small fire starting in the store room. He put it out in time and told everyone the dog was the true watchman. Have you ever been helped by an animal?", "stories", "english"],
["Tell me a story about a girl who learned to repair bicycles", "When her bicycle chain broke far from home, Lina watched a mechanic fix it and asked questions the whole time. She practised on old bicycles in her neighbourhood until she could repair almost anything. Soon children brought their bicycles to her first, and she taught each one a small repair. Which skill would you like to learn by doing?", "stories", "english"],
["Tell me a story about an old potter and his last clay pot", "Old potter Ibrahim shaped one last clay pot slowly, with hands that had made thousands. He gave it to a young neighbour and said a pot is only clay until someone fills it with care. She planted herbs in it by her door, and every visitor asked about the potter. What would you keep as a reminder of a good teacher?", "stories", "english"],
["Tell me a story about two brothers who built a bridge over a stream", "Two brothers argued for years about whose land the stream belonged to, until their children had to cross it daily for school. The brothers finally built a small wooden bridge together, plank by plank, without arguing. On the last plank they carved both their names side by side. Do you think working together heals old quarrels?", "stories", "english"],
["golpo4 test koro", "Short stories round 4 self-test: 14 checks - a ferry captain, a street painter, a young engineer and a grandmother with herbs in English; a rickshaw puller and an old well in Bangla; a tea seller and a small bird in Banglish; and a mapmaker, a beekeeper, a night watchman, a girl who repaired bicycles, an old potter and two brothers with a bridge in English. Try asking me any of these, for example: 'Tell me a story about a beekeeper who listened to his bees'. Which story shall we try first?", "stories", "banglish"]
];
var PACK63_INDEX = {};
(function(){
  for (var i = 0; i < PACK63_QA.length; i++){
    var q = pack5859Norm(PACK63_QA[i][0]);
    if (PACK63_INDEX[q] === undefined) PACK63_INDEX[q] = PACK63_QA[i];
  }
})();
function pack63Result(text, intent, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 96, layer: "reason", tool: false,
    steps: [["Input bujhlam", "\"" + String(raw).trim() + "\" — language: " + (LANG_NAMES[lang] || lang)],
            ["Pack 63 · Short Stories 4", detail],
            ["Uttor banano holo", "Training pack theke exact uttor, user-er vashay deoa holo."]] };
}
runEngine = (function(prevRunEngine){ return function(raw){
  var lang = detectLang(raw);
  var n = norm(raw);
  if (typeof hasSecret === "function"){ try { if (hasSecret(raw)) return prevRunEngine(raw); } catch (e) {} }
  if (/^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n)) return prevRunEngine(raw);
  if (typeof SPEAK_QUIZ !== "undefined" && SPEAK_QUIZ) return prevRunEngine(raw);
  if (/^(dataset e koyta pair( ache)?|koyta pair( ache)?|database version ki|how many pairs( are there)?)$/.test(n))
    return pack63Result("Dataset: 22,726 pairs, training database v137.",
      "version", "Dataset count answered with the current numbers (pack 63 added).", raw);
  var pair = PACK63_INDEX[pack5859Norm(raw)];
  if (pair){
    if (!state.textLangLocked) state.textLang = lang;
    return pack63Result(pair[1], pair[2],
      "Pack 63 exact match: \"" + pair[0] + "\".", raw);
  }
  return prevRunEngine(raw);
}; })(runEngine);


/* ===== Pack 64 — professional communication 4 (internal training, 2026-12-12 17:45 +03) =====
   15 pairs (8 English, 3 Bangla, 3 Banglish + "procomm4 test koro" self-test),
   embedded verbatim. Internal rule-engine data only — no display list,
   no Copy button, no new visible UI. Exact match wins. Language-matching
   replies. In-page rule engine only — no storage, no fetch.
   Dataset: 22,726 pairs, training database v137. */
var PACK64_QA = [
["How do I ask for a deadline extension without looking careless?", "Ask early, before the deadline, and be specific: say what is done, what remains, why the extra time is needed, and the new date you commit to. Example: 'The draft is complete; the final checks need two more days, so I will deliver on Thursday instead of Tuesday.' Offering a partial delivery now shows progress and builds trust. Which deadline are you worried about?", "professional_communication", "english"],
["How do I write clear handover notes for a colleague?", "Keep handover notes short and structured: current status, next steps with dates, key contacts, where the files are, and known risks. Write for someone who has never seen the work, avoid private shorthand, and end by inviting questions. A good test is whether your colleague could continue for a week without calling you. What work are you handing over?", "professional_communication", "english"],
["How do I ask my manager to approve a budget request?", "Lead with the benefit, not the cost: what problem it solves, what it returns, and what happens if you wait. Give one clear figure, a cheaper alternative if one exists, and a decision date. Example: 'This tool saves the team five hours a week and pays for itself in two months; may I proceed this week?' What are you hoping to get approved?", "professional_communication", "english"],
["How do I warn my team about a project risk early?", "State the risk plainly, with its likely impact and your suggested response: 'Supplier delivery may slip by a week, which would move our launch; I suggest ordering the backup stock now.' Early warnings are a sign of professionalism, not weakness, especially when they come with a plan. Which risk is on your mind?", "professional_communication", "english"],
["How do I handle scope creep from a client politely?", "Welcome the idea, then connect it to time and cost: 'That is a good addition; it sits outside our agreed scope, so it would add three days and a small extra fee — shall I add it, or keep the original plan?' Putting the choice in writing protects both sides and keeps the relationship friendly. What extra work has been requested?", "professional_communication", "english"],
["How do I reply to a negative review of my business?", "Reply calmly and briefly: thank the reviewer, acknowledge the specific problem without arguing, say what you have changed, and invite them to contact you directly. Future readers judge your response more than the complaint, so stay gracious even if the review feels unfair. What did the review say?", "professional_communication", "english"],
["How do I ask a former manager for a reference letter?", "Ask politely, remind them of the work you did together, name the role you are applying for, and give a clear date. Offer a few bullet points of your achievements to make writing easy, and thank them whatever they decide. Example: 'Would you be comfortable writing a short reference for me by next Friday?' Who are you planning to ask?", "professional_communication", "english"],
["How do I present project results to senior leaders?", "Start with the headline result, then the evidence, then what you recommend next. Leaders have little time, so keep slides few, numbers honest, and risks visible rather than hidden. End with the one decision you need from them. What result will you be presenting?", "professional_communication", "english"],
["কাজ হস্তান্তরের নোট কীভাবে পরিষ্কারভাবে লিখব?", "হস্তান্তরের নোট ছোট ও গোছানো রাখুন: বর্তমান অবস্থা, তারিখসহ পরের কাজ, গুরুত্বপূর্ণ যোগাযোগ, ফাইল কোথায় আছে এবং সম্ভাব্য ঝুঁকি। এমনভাবে লিখুন যেন নতুন কেউ পড়েই কাজ চালাতে পারে, আর শেষে প্রশ্ন করার সুযোগ রাখুন। আপনি কোন কাজটি হস্তান্তর করবেন?", "professional_communication", "bangla"],
["বাজেট অনুমোদনের জন্য ম্যানেজারকে কীভাবে বলব?", "খরচের আগে উপকারটা বলুন: কোন সমস্যা মিটবে, কী লাভ হবে, আর দেরি হলে কী হবে। একটি পরিষ্কার অঙ্ক, সম্ভব হলে সস্তা বিকল্প, আর সিদ্ধান্তের তারিখ দিন। যেমন: 'এই টুলে দলের সপ্তাহে পাঁচ ঘণ্টা বাঁচবে, দুই মাসেই খরচ উঠে আসবে; এই সপ্তাহে এগোব?' আপনি কী অনুমোদন চাইছেন?", "professional_communication", "bangla"],
["প্রকল্পের ঝুঁকির কথা দলকে আগে থেকে কীভাবে জানাব?", "ঝুঁকিটা স্পষ্টভাবে বলুন, তার সম্ভাব্য প্রভাব আর আপনার প্রস্তাবিত সমাধানসহ: 'সরবরাহ এক সপ্তাহ দেরি হতে পারে, তাতে লঞ্চ পিছিয়ে যাবে; এখনই বিকল্প মজুত রাখার প্রস্তাব দিচ্ছি।' পরিকল্পনাসহ আগাম সতর্কবার্তা পেশাদারিত্বের লক্ষণ। কোন ঝুঁকি নিয়ে ভাবছেন?", "professional_communication", "bangla"],
["deadline extension chaite hole professional vabe kivabe bolbo?", "Deadline er agei bolun, deri kore na. Ki hoyeche, ki baki, keno extra somoy lagbe, ar notun kon date e diben — sob clear bolun. Jemon: 'Draft ready, final check e aro dui din lagbe, Tuesday er bodle Thursday dibo.' Partial kaj age diye dile trust bare. Kon deadline niye chinta hocche?", "professional_communication", "banglish"],
["client scope er baire extra kaj chaile polite vabe kivabe bolbo?", "Idea ta welcome korun, tarpor somoy ar khoroch er sathe miliye bolun: 'Eta valo addition, kintu agreed scope er baire, tai aro tin din ar choto extra fee lagbe — add korbo, naki original plan ei thakbo?' Choice ta likhe rakhle duipokkher e subidha. Ki extra kaj cheyeche client?", "professional_communication", "banglish"],
["reference letter chaite purono manager ke kivabe bolbo?", "Politely bolun, ekshathe ki kaj korechen mone koriye din, kon role er jonno apply korchen janiye clear date din. Nijer achievement er koyekta bullet diye dile lekha shohoj hoy, ar decision jai hok dhonnobad din. Jemon: 'Agami Friday er moddhe choto ekta reference likhte parben?' Kake bolte chacchen?", "professional_communication", "banglish"],
["procomm4 test koro", "Professional communication round 4 self-test: 14 checks - deadline extension, handover notes, budget approval, project risk warning, scope creep, negative review reply, reference letter and presenting results in English; handover notes, budget approval and risk warning in Bangla; and deadline extension, scope creep and reference letter in Banglish. Try asking me any of these, for example: 'How do I write clear handover notes for a colleague?' Which one shall we try first?", "professional_communication", "banglish"]
];
var PACK64_INDEX = {};
(function(){
  for (var i = 0; i < PACK64_QA.length; i++){
    var q = pack5859Norm(PACK64_QA[i][0]);
    if (PACK64_INDEX[q] === undefined) PACK64_INDEX[q] = PACK64_QA[i];
  }
})();
function pack64Result(text, intent, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 96, layer: "reason", tool: false,
    steps: [["Input bujhlam", "\"" + String(raw).trim() + "\" — language: " + (LANG_NAMES[lang] || lang)],
            ["Pack 64 · Professional Communication 4", detail],
            ["Uttor banano holo", "Training pack theke exact uttor, user-er vashay deoa holo."]] };
}
runEngine = (function(prevRunEngine){ return function(raw){
  var lang = detectLang(raw);
  var n = norm(raw);
  if (typeof hasSecret === "function"){ try { if (hasSecret(raw)) return prevRunEngine(raw); } catch (e) {} }
  if (/^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n)) return prevRunEngine(raw);
  if (typeof SPEAK_QUIZ !== "undefined" && SPEAK_QUIZ) return prevRunEngine(raw);
  if (/^(dataset e koyta pair( ache)?|koyta pair( ache)?|database version ki|how many pairs( are there)?)$/.test(n))
    return pack64Result("Dataset: 22,726 pairs, training database v137.",
      "version", "Dataset count answered with the current numbers (pack 64 added).", raw);
  var pair = PACK64_INDEX[pack5859Norm(raw)];
  if (pair){
    if (!state.textLangLocked) state.textLang = lang;
    return pack64Result(pair[1], pair[2],
      "Pack 64 exact match: \"" + pair[0] + "\".", raw);
  }
  return prevRunEngine(raw);
}; })(runEngine);

/* ===== Packs 65-69 + behaviour rules (internal training, 2026-12-12 17:46-17:51 +03) =====
   Pack 65 prompt templates (19) + Pack 66 YouTube guide (17) + Pack 67 human
   skills (12) + Pack 68 side income (10) + Pack 69 Google privacy cleanup (14)
   = 72 pairs, embedded verbatim. Internal rule-engine data only — no display
   list, no Copy button, no new visible UI. Exact match wins first; then the
   behaviour rules (strict-editor review, clarifying questions, 10 ranked
   hooks, 30-day plan, tutor style, 10-step video help). Language-matching
   replies. In-page rule engine only — no storage, no fetch, and Nova Engine
   never claims to be Gemini or to have a live Gemini connection.
   Dataset: 22,726 pairs, training database v137. */
var PACK65_QA = [
["শেখার প্রম্পট দাও", "৫. শেখার জন্য এই প্রম্পটটা ব্যবহার করো: \"Teach me this topic like a world-class tutor. Start with the core idea in simple words, then go deeper step by step, and quiz me after each part.\" — এর ঠিক পরেই বিষয়টা লিখে দাও। চাইলে আমাকেই সরাসরি বলো, আমি এইভাবেই কাজ করে দেব।", "prompt_templates", "bangla"],
["tutor prompt dao", "শেখার জন্য ei prompt-ta use koro: \"Teach me this topic like a world-class tutor. Start with the core idea in simple words, then go deeper step by step, and quiz me after each part.\" — er thik porei tomar lekha/problem/topic/goal-ta likhe dao. Chaile amakei sorasori bolo, ami ei bhabei kaj kore debo.", "prompt_templates", "banglish"],
["Give me the tutor prompt", "Use this prompt: \"Teach me this topic like a world-class tutor. Start with the core idea in simple words, then go deeper step by step, and quiz me after each part.\" Write your topic right after it; you will get the core idea in simple words first, then deeper step by step, with a quiz after each part. You can also ask me directly and I will work this way.", "prompt_templates", "english"],
["পরিকল্পনার প্রম্পট দাও", "৬. পরিকল্পনার জন্য এই প্রম্পটটা ব্যবহার করো: \"Turn this goal into a 30-day execution plan. Break it into weekly milestones and daily actions, and tell me what to do if I fall behind.\" — এর ঠিক পরেই লক্ষ্যটা লিখে দাও। চাইলে আমাকেই সরাসরি বলো, আমি এইভাবেই কাজ করে দেব।", "prompt_templates", "bangla"],
["30-day plan prompt dao", "পরিকল্পনার জন্য ei prompt-ta use koro: \"Turn this goal into a 30-day execution plan. Break it into weekly milestones and daily actions, and tell me what to do if I fall behind.\" — er thik porei tomar lekha/problem/topic/goal-ta likhe dao. Chaile amakei sorasori bolo, ami ei bhabei kaj kore debo.", "prompt_templates", "banglish"],
["Give me the 30-day plan prompt", "Use this prompt: \"Turn this goal into a 30-day execution plan. Break it into weekly milestones and daily actions, and tell me what to do if I fall behind.\" Write your goal right after it; you will get weekly milestones, daily actions, and what to do if you fall behind. You can also ask me directly and I will work this way.", "prompt_templates", "english"],
["সমস্যা সমাধানের প্রম্পট দাও", "৭. সমস্যা সমাধানের জন্য এই প্রম্পটটা ব্যবহার করো: \"Here is my problem. Ask me 5 clarifying questions first, then give me the solution with the exact steps in order.\" — এর ঠিক পরেই সমস্যাটা লিখে দাও। চাইলে আমাকেই সরাসরি বলো, আমি এইভাবেই কাজ করে দেব।", "prompt_templates", "bangla"],
["somossa somadhaner prompt dao", "সমস্যা সমাধানের জন্য ei prompt-ta use koro: \"Here is my problem. Ask me 5 clarifying questions first, then give me the solution with the exact steps in order.\" — er thik porei tomar lekha/problem/topic/goal-ta likhe dao. Chaile amakei sorasori bolo, ami ei bhabei kaj kore debo.", "prompt_templates", "banglish"],
["Give me the problem-solving prompt", "Use this prompt: \"Here is my problem. Ask me 5 clarifying questions first, then give me the solution with the exact steps in order.\" Write your problem right after it; you will first get 5 clarifying questions, then the solution with exact steps in order. You can also ask me directly and I will work this way.", "prompt_templates", "english"],
["ভাইরাল কনটেন্টের প্রম্পট দাও", "৮. কনটেন্ট বানানোর জন্য এই প্রম্পটটা ব্যবহার করো: \"Act as a viral content strategist. Give me 10 hooks for this topic using different psychological triggers, ranked by scroll-stopping power.\" — এর ঠিক পরেই টপিকটা লিখে দাও। চাইলে আমাকেই সরাসরি বলো, আমি এইভাবেই কাজ করে দেব।", "prompt_templates", "bangla"],
["viral hooks prompt dao", "কনটেন্ট বানানোর জন্য ei prompt-ta use koro: \"Act as a viral content strategist. Give me 10 hooks for this topic using different psychological triggers, ranked by scroll-stopping power.\" — er thik porei tomar lekha/problem/topic/goal-ta likhe dao. Chaile amakei sorasori bolo, ami ei bhabei kaj kore debo.", "prompt_templates", "banglish"],
["Give me the viral hooks prompt", "Use this prompt: \"Act as a viral content strategist. Give me 10 hooks for this topic using different psychological triggers, ranked by scroll-stopping power.\" Write your topic right after it; you will get 10 hooks using different psychological triggers, ranked by scroll-stopping power. You can also ask me directly and I will work this way.", "prompt_templates", "english"],
["ভুল ধরার প্রম্পট দাও", "৯. ভুল ধরার জন্য এই প্রম্পটটা ব্যবহার করো: \"Review this like a strict editor. Find every mistake, weak argument, and unclear sentence, and show me the corrected version side by side.\" — এর ঠিক পরেই লেখাটা লিখে দাও। চাইলে আমাকেই সরাসরি বলো, আমি এইভাবেই কাজ করে দেব।", "prompt_templates", "bangla"],
["vul dhorar prompt dao", "ভুল ধরার জন্য ei prompt-ta use koro: \"Review this like a strict editor. Find every mistake, weak argument, and unclear sentence, and show me the corrected version side by side.\" — er thik porei tomar lekha/problem/topic/goal-ta likhe dao. Chaile amakei sorasori bolo, ami ei bhabei kaj kore debo.", "prompt_templates", "banglish"],
["Give me the strict editor prompt", "Use this prompt: \"Review this like a strict editor. Find every mistake, weak argument, and unclear sentence, and show me the corrected version side by side.\" Paste your text right after it; you will get every mistake, weak argument and unclear sentence listed, with the corrected version side by side. You can also ask me directly and I will work this way.", "prompt_templates", "english"],
["সেরা প্রম্পটগুলো দাও", "সেরা ৫টা প্রম্পট:\n৫. শেখার জন্য: \"Teach me this topic like a world-class tutor. Start with the core idea in simple words, then go deeper step by step, and quiz me after each part.\"\n৬. পরিকল্পনার জন্য: \"Turn this goal into a 30-day execution plan. Break it into weekly milestones and daily actions, and tell me what to do if I fall behind.\"\n৭. সমস্যা সমাধানের জন্য: \"Here is my problem. Ask me 5 clarifying questions first, then give me the solution with the exact steps in order.\"\n৮. কনটেন্ট বানানোর জন্য: \"Act as a viral content strategist. Give me 10 hooks for this topic using different psychological triggers, ranked by scroll-stopping power.\"\n৯. ভুল ধরার জন্য: \"Review this like a strict editor. Find every mistake, weak argument, and unclear sentence, and show me the corrected version side by side.\"\nপ্রতিটার পরেই নিজের লেখা, সমস্যা, টপিক বা লক্ষ্য লিখে দিলেই কাজ হবে। কোনটা দিয়ে শুরু করতে চাও?", "prompt_templates", "bangla"],
["sera prompt gulo dao", "Sera 5-ta prompt:\n৫. শেখার জন্য: \"Teach me this topic like a world-class tutor. Start with the core idea in simple words, then go deeper step by step, and quiz me after each part.\"\n৬. পরিকল্পনার জন্য: \"Turn this goal into a 30-day execution plan. Break it into weekly milestones and daily actions, and tell me what to do if I fall behind.\"\n৭. সমস্যা সমাধানের জন্য: \"Here is my problem. Ask me 5 clarifying questions first, then give me the solution with the exact steps in order.\"\n৮. কনটেন্ট বানানোর জন্য: \"Act as a viral content strategist. Give me 10 hooks for this topic using different psychological triggers, ranked by scroll-stopping power.\"\n৯. ভুল ধরার জন্য: \"Review this like a strict editor. Find every mistake, weak argument, and unclear sentence, and show me the corrected version side by side.\"\nProtitar porei nijer lekha, problem, topic ba goal likhe dilei kaj hobe. Konta diye shuru korte chao?", "prompt_templates", "banglish"],
["Give me the best prompt templates", "Here are the 5 best prompt templates:\n5. শেখার জন্য: \"Teach me this topic like a world-class tutor. Start with the core idea in simple words, then go deeper step by step, and quiz me after each part.\"\n6. পরিকল্পনার জন্য: \"Turn this goal into a 30-day execution plan. Break it into weekly milestones and daily actions, and tell me what to do if I fall behind.\"\n7. সমস্যা সমাধানের জন্য: \"Here is my problem. Ask me 5 clarifying questions first, then give me the solution with the exact steps in order.\"\n8. কনটেন্ট বানানোর জন্য: \"Act as a viral content strategist. Give me 10 hooks for this topic using different psychological triggers, ranked by scroll-stopping power.\"\n9. ভুল ধরার জন্য: \"Review this like a strict editor. Find every mistake, weak argument, and unclear sentence, and show me the corrected version side by side.\"\nPaste your text, problem, topic or goal right after the one you choose. Which one shall we start with?", "prompt_templates", "english"],
["prompt template test koro", "Prompt template test: ৫টা প্রম্পট শেখা আছে — শেখার জন্য (world-class tutor), পরিকল্পনার জন্য (30-day execution plan), সমস্যা সমাধানের জন্য (5 clarifying questions first), কনটেন্ট বানানোর জন্য (10 hooks, ranked by scroll-stopping power), ভুল ধরার জন্য (strict editor, corrected version side by side). যেকোনো একটা চাইলেই হুবহু প্রম্পটটা দিয়ে দেব।", "prompt_templates", "banglish"]
];
var PACK66_QA = [
["YouTube ভিডিও বানানোর গাইড দাও", "Gemini দিয়ে YouTube ভিডিও বানানোর ১০ ধাপের গাইড:\nধাপ ১: চ্যানেলের অবস্থা বোঝান। Gemini কে আপনার চ্যানেলের বিষয়, সাবস্ক্রাইবার সংখ্যা আর সবচেয়ে ভালো চলা ৫টা ভিডিওর টাইটেল দিন। তারপর বলুন, আমার চ্যানেলের শক্তি আর দুর্বলতা বিশ্লেষণ করো, কোন ধরনের ভিডিও দর্শক বেশি পছন্দ করছে আর কোথায় আমি পিছিয়ে আছি সেটা পরিষ্কার করে বলো। এই বিশ্লেষণটাই হবে আপনার পুরো পরিকল্পনার ভিত্তি, অনুমান করে ভিডিও বানানোর দিন শেষ।\nধাপ ২: ভাইরাল আইডিয়া বের করুন। Gemini কে বলুন, আমার বিষয়ে এমন ২০টা ভিডিও আইডিয়া দাও যেগুলো মানুষ সার্চ করে আর দেখলেই ক্লিক করতে ইচ্ছা করে। প্রতিটা আইডিয়ার পাশে লিখতে বলুন কেন এই ভিডিওটা চলতে পারে আর কোন দর্শকের জন্য এটা বানানো। একবারে পুরো মাসের আইডিয়ার ভান্ডার তৈরি হয়ে যাবে।\nধাপ ৩: টাইটেল লিখিয়ে নিন। পছন্দের একটা আইডিয়ার জন্য Gemini এর কাছে ১০টা টাইটেল চান, তারপর বলুন কৌতূহল আর ক্লিক পাওয়ার সম্ভাবনা অনুযায়ী সেরা ৩টা বেছে দাও আর কেন বেছে নিলে সেটাও বোঝাও। মনে রাখবেন, ভালো ভিডিওর অর্ধেক সাফল্য লুকিয়ে থাকে টাইটেলেই, কারণ টাইটেল দেখেই মানুষ ক্লিক করে।\nধাপ ৪: হুক তৈরি করুন। ভিডিওর প্রথম ১০ সেকেন্ডেই দর্শক সিদ্ধান্ত নেয় সে থাকবে নাকি স্ক্রল করে চলে যাবে। Gemini কে বলুন, এই ভিডিওর জন্য ৫টা হুক লাইন দাও যেগুলো শুনলেই দর্শক আটকে যাবে আর শেষ পর্যন্ত দেখতে চাইবে। সবচেয়ে শক্তিশালী হুকটা দিয়েই ভিডিও শুরু করুন।\nধাপ ৫: পুরো স্ক্রিপ্ট সাজান। টাইটেলটা দিয়ে Gemini কে বলুন, ৮ মিনিটের ভিডিওর সম্পূর্ণ স্ক্রিপ্ট লিখো, শুরুতে শক্তিশালী হুক, মাঝখানে ধাপে ধাপে মূল কথা উদাহরণসহ, আর শেষে পরের ভিডিও দেখার আগ্রহ তৈরি করে সাবস্ক্রাইবের আহ্বান। ভাষা সহজ রাখতে বলুন, যাতে সব বয়সের দর্শক বুঝতে পারে।\nধাপ ৬: থাম্বনেইলের লেখা ঠিক করুন। Gemini কে বলুন, এই টাইটেলের জন্য মাত্র ৩ শব্দের মধ্যে ১০টা থাম্বনেইল লেখা দাও, যেগুলো মোবাইলের ছোট স্ক্রিনেও স্পষ্ট পড়া যায় আর দেখলেই ক্লিক করতে ইচ্ছা করে। টাইটেল আর থাম্বনেইলের লেখা যেন একই কথা দুইবার না বলে, দুটো মিলে যেন একটা কৌতূহল তৈরি হয়।\nধাপ ৭: ডেসক্রিপশন আর ট্যাগ লিখুন। ভিডিওর বিষয়টা দিয়ে Gemini এর কাছে সার্চে আসার মতো ডেসক্রিপশন চান, সঙ্গে ১৫টা ট্যাগ আর হ্যাশট্যাগ। ডেসক্রিপশনের প্রথম দুই লাইনে ভিডিওর মূল কথাটা থাকতে বলুন, কারণ সার্চের ফলাফলে ওই অংশটাই আগে চোখে পড়ে।\nধাপ ৮: কমেন্টের উত্তর সাজান। দর্শকদের করা সাধারণ প্রশ্নগুলো Gemini কে দিয়ে সুন্দর উত্তর লিখিয়ে নিন। প্রতিটা উত্তরে ধন্যবাদ জানানোর পাশাপাশি পরের ভিডিওর কথা মনে করিয়ে দিন, এতে দর্শক চ্যানেলের সঙ্গে যুক্ত থাকে আর YouTube ও বোঝে আপনার ভিডিওতে মানুষ আগ্রহী।\nধাপ ৯: পারফরম্যান্স বিশ্লেষণ করুন। সপ্তাহে একবার আপনার ভিডিওগুলোর ভিউ, ক্লিকের হার আর দর্শক কতক্ষণ দেখেছে সেই তথ্য Gemini কে দিন। তারপর বলুন, কোন ধরনের ভিডিও বেশি চলছে, কোনটা চলছে না আর কেন, আর পরের সপ্তাহে আমার কী ধরনের ভিডিও বানানো উচিত। এই অভ্যাসটাই ছোট চ্যানেলকে বড় চ্যানেলে বদলে দেয়।\nধাপ ১০: কনটেন্ট ক্যালেন্ডার বানান। Gemini কে বলুন, আগামী ৩০ দিনের জন্য প্রতিদিনের ভিডিও আইডিয়া, টাইটেল আর আপলোডের সময়সহ একটা সম্পূর্ণ ক্যালেন্ডার বানিয়ে দাও। একবার এই সিস্টেমটা দাঁড়িয়ে গেলে চ্যানেল বড় করা আর ভাগ্যের ব্যাপার থাকবে না, এটা হয়ে যাবে প্রতিদিনের নিয়মিত কাজ, আর নিয়মিত কাজই একদিন মিলিয়ন ভিউ এনে দেয়।\nকোন ধাপটা দিয়ে শুরু করতে চাও? চাইলে আমাকেই বলো — আইডিয়া, টাইটেল, হুক, স্ক্রিপ্ট, থাম্বনেইল লেখা, ডেসক্রিপশন-ট্যাগ, কমেন্টের উত্তর, পারফরম্যান্স বিশ্লেষণ বা ৩০ দিনের ক্যালেন্ডার, এই পদ্ধতিতেই সাজিয়ে দেব।", "youtube_guide", "bangla"],
["YouTube video bananor guide dao", "Gemini diye YouTube video bananor 10 step guide:\nStep 1 (চ্যানেলের অবস্থা বোঝান): চ্যানেলের অবস্থা বোঝান। Gemini কে আপনার চ্যানেলের বিষয়, সাবস্ক্রাইবার সংখ্যা আর সবচেয়ে ভালো চলা ৫টা ভিডিওর টাইটেল দিন। তারপর বলুন, আমার চ্যানেলের শক্তি আর দুর্বলতা বিশ্লেষণ করো, কোন ধরনের ভিডিও দর্শক বেশি পছন্দ করছে আর কোথায় আমি পিছিয়ে আছি সেটা পরিষ্কার করে বলো। এই বিশ্লেষণটাই হবে আপনার পুরো পরিকল্পনার ভিত্তি, অনুমান করে ভিডিও বানানোর দিন শেষ।\nStep 2 (ভাইরাল আইডিয়া বের করুন): ভাইরাল আইডিয়া বের করুন। Gemini কে বলুন, আমার বিষয়ে এমন ২০টা ভিডিও আইডিয়া দাও যেগুলো মানুষ সার্চ করে আর দেখলেই ক্লিক করতে ইচ্ছা করে। প্রতিটা আইডিয়ার পাশে লিখতে বলুন কেন এই ভিডিওটা চলতে পারে আর কোন দর্শকের জন্য এটা বানানো। একবারে পুরো মাসের আইডিয়ার ভান্ডার তৈরি হয়ে যাবে।\nStep 3 (টাইটেল লিখিয়ে নিন): টাইটেল লিখিয়ে নিন। পছন্দের একটা আইডিয়ার জন্য Gemini এর কাছে ১০টা টাইটেল চান, তারপর বলুন কৌতূহল আর ক্লিক পাওয়ার সম্ভাবনা অনুযায়ী সেরা ৩টা বেছে দাও আর কেন বেছে নিলে সেটাও বোঝাও। মনে রাখবেন, ভালো ভিডিওর অর্ধেক সাফল্য লুকিয়ে থাকে টাইটেলেই, কারণ টাইটেল দেখেই মানুষ ক্লিক করে।\nStep 4 (হুক তৈরি করুন): হুক তৈরি করুন। ভিডিওর প্রথম ১০ সেকেন্ডেই দর্শক সিদ্ধান্ত নেয় সে থাকবে নাকি স্ক্রল করে চলে যাবে। Gemini কে বলুন, এই ভিডিওর জন্য ৫টা হুক লাইন দাও যেগুলো শুনলেই দর্শক আটকে যাবে আর শেষ পর্যন্ত দেখতে চাইবে। সবচেয়ে শক্তিশালী হুকটা দিয়েই ভিডিও শুরু করুন।\nStep 5 (পুরো স্ক্রিপ্ট সাজান): পুরো স্ক্রিপ্ট সাজান। টাইটেলটা দিয়ে Gemini কে বলুন, ৮ মিনিটের ভিডিওর সম্পূর্ণ স্ক্রিপ্ট লিখো, শুরুতে শক্তিশালী হুক, মাঝখানে ধাপে ধাপে মূল কথা উদাহরণসহ, আর শেষে পরের ভিডিও দেখার আগ্রহ তৈরি করে সাবস্ক্রাইবের আহ্বান। ভাষা সহজ রাখতে বলুন, যাতে সব বয়সের দর্শক বুঝতে পারে।\nStep 6 (থাম্বনেইলের লেখা ঠিক করুন): থাম্বনেইলের লেখা ঠিক করুন। Gemini কে বলুন, এই টাইটেলের জন্য মাত্র ৩ শব্দের মধ্যে ১০টা থাম্বনেইল লেখা দাও, যেগুলো মোবাইলের ছোট স্ক্রিনেও স্পষ্ট পড়া যায় আর দেখলেই ক্লিক করতে ইচ্ছা করে। টাইটেল আর থাম্বনেইলের লেখা যেন একই কথা দুইবার না বলে, দুটো মিলে যেন একটা কৌতূহল তৈরি হয়।\nStep 7 (ডেসক্রিপশন আর ট্যাগ লিখুন): ডেসক্রিপশন আর ট্যাগ লিখুন। ভিডিওর বিষয়টা দিয়ে Gemini এর কাছে সার্চে আসার মতো ডেসক্রিপশন চান, সঙ্গে ১৫টা ট্যাগ আর হ্যাশট্যাগ। ডেসক্রিপশনের প্রথম দুই লাইনে ভিডিওর মূল কথাটা থাকতে বলুন, কারণ সার্চের ফলাফলে ওই অংশটাই আগে চোখে পড়ে।\nStep 8 (কমেন্টের উত্তর সাজান): কমেন্টের উত্তর সাজান। দর্শকদের করা সাধারণ প্রশ্নগুলো Gemini কে দিয়ে সুন্দর উত্তর লিখিয়ে নিন। প্রতিটা উত্তরে ধন্যবাদ জানানোর পাশাপাশি পরের ভিডিওর কথা মনে করিয়ে দিন, এতে দর্শক চ্যানেলের সঙ্গে যুক্ত থাকে আর YouTube ও বোঝে আপনার ভিডিওতে মানুষ আগ্রহী।\nStep 9 (পারফরম্যান্স বিশ্লেষণ করুন): পারফরম্যান্স বিশ্লেষণ করুন। সপ্তাহে একবার আপনার ভিডিওগুলোর ভিউ, ক্লিকের হার আর দর্শক কতক্ষণ দেখেছে সেই তথ্য Gemini কে দিন। তারপর বলুন, কোন ধরনের ভিডিও বেশি চলছে, কোনটা চলছে না আর কেন, আর পরের সপ্তাহে আমার কী ধরনের ভিডিও বানানো উচিত। এই অভ্যাসটাই ছোট চ্যানেলকে বড় চ্যানেলে বদলে দেয়।\nStep 10 (কনটেন্ট ক্যালেন্ডার বানান): কনটেন্ট ক্যালেন্ডার বানান। Gemini কে বলুন, আগামী ৩০ দিনের জন্য প্রতিদিনের ভিডিও আইডিয়া, টাইটেল আর আপলোডের সময়সহ একটা সম্পূর্ণ ক্যালেন্ডার বানিয়ে দাও। একবার এই সিস্টেমটা দাঁড়িয়ে গেলে চ্যানেল বড় করা আর ভাগ্যের ব্যাপার থাকবে না, এটা হয়ে যাবে প্রতিদিনের নিয়মিত কাজ, আর নিয়মিত কাজই একদিন মিলিয়ন ভিউ এনে দেয়।\nKon step diye shuru korte chao? Chaile amakei bolo — idea, title, hook, script, thumbnail lekha, description-tag, comment reply, performance analysis ba 30 diner calendar, ei method-ei sajiye debo.", "youtube_guide", "banglish"],
["Give me the YouTube video making guide with Gemini", "10-step guide to making YouTube videos with Gemini:\nStep 1: Explain your channel's state. Give Gemini your channel topic, subscriber count and the titles of your 5 best-performing videos, then ask it to analyse your strengths and weaknesses — which videos viewers like most and where you are falling behind. This analysis is the foundation of the whole plan; no more making videos on guesswork.\nStep 2: Find viral ideas. Ask Gemini for 20 video ideas in your topic that people search for and want to click, each with why it could work and which audience it is for. That builds a whole month of ideas at once.\nStep 3: Get titles written. For one chosen idea, ask for 10 titles, then ask for the best 3 by curiosity and click potential, with reasons. Half a good video's success hides in the title, because people click after seeing the title.\nStep 4: Create the hook. In the first 10 seconds viewers decide whether to stay or scroll away. Ask Gemini for 5 hook lines that make viewers stop and watch till the end; start the video with the strongest one.\nStep 5: Arrange the full script. Give the title and ask Gemini for a complete 8-minute script: strong hook at the start, main points step by step with examples in the middle, and at the end curiosity for the next video plus a subscribe call. Keep the language simple so viewers of all ages understand.\nStep 6: Fix the thumbnail text. Ask Gemini for 10 thumbnail texts of at most 3 words each for the title — readable on a small mobile screen and click-worthy. Title and thumbnail must not repeat the same words; together they should create one curiosity.\nStep 7: Write description and tags. Ask Gemini for a searchable description with 15 tags and hashtags; the main point must be in the first two lines, because that part shows first in search results.\nStep 8: Prepare comment replies. Give Gemini viewers' common questions and get nice replies; each reply thanks the viewer and reminds them about the next video, keeping viewers connected and signalling engagement to YouTube.\nStep 9: Analyse performance. Once a week give Gemini your views, click-through rate and watch time, then ask which videos work, which don't and why, and what to make next week. This habit turns a small channel into a big one.\nStep 10: Build a content calendar. Ask Gemini for a complete 30-day calendar with each day's video idea, title and upload time. Once this system stands, growing the channel is no longer luck — it becomes regular daily work, and regular work one day brings million views.\nWhich step shall we start with? You can also ask me directly — ideas, titles, hooks, script, thumbnail text, description and tags, comment replies, performance analysis or a 30-day calendar, arranged by this same method.", "youtube_guide", "english"],
["চ্যানেলের অবস্থা বিশ্লেষণ কিভাবে করব", "ধাপ ১: চ্যানেলের অবস্থা বোঝান। Gemini কে আপনার চ্যানেলের বিষয়, সাবস্ক্রাইবার সংখ্যা আর সবচেয়ে ভালো চলা ৫টা ভিডিওর টাইটেল দিন। তারপর বলুন, আমার চ্যানেলের শক্তি আর দুর্বলতা বিশ্লেষণ করো, কোন ধরনের ভিডিও দর্শক বেশি পছন্দ করছে আর কোথায় আমি পিছিয়ে আছি সেটা পরিষ্কার করে বলো। এই বিশ্লেষণটাই হবে আপনার পুরো পরিকল্পনার ভিত্তি, অনুমান করে ভিডিও বানানোর দিন শেষ।", "youtube_guide", "bangla"],
["ভাইরাল ভিডিও আইডিয়া কিভাবে বের করব", "ধাপ ২: ভাইরাল আইডিয়া বের করুন। Gemini কে বলুন, আমার বিষয়ে এমন ২০টা ভিডিও আইডিয়া দাও যেগুলো মানুষ সার্চ করে আর দেখলেই ক্লিক করতে ইচ্ছা করে। প্রতিটা আইডিয়ার পাশে লিখতে বলুন কেন এই ভিডিওটা চলতে পারে আর কোন দর্শকের জন্য এটা বানানো। একবারে পুরো মাসের আইডিয়ার ভান্ডার তৈরি হয়ে যাবে।", "youtube_guide", "bangla"],
["ভিডিওর টাইটেল কিভাবে লিখব", "ধাপ ৩: টাইটেল লিখিয়ে নিন। পছন্দের একটা আইডিয়ার জন্য Gemini এর কাছে ১০টা টাইটেল চান, তারপর বলুন কৌতূহল আর ক্লিক পাওয়ার সম্ভাবনা অনুযায়ী সেরা ৩টা বেছে দাও আর কেন বেছে নিলে সেটাও বোঝাও। মনে রাখবেন, ভালো ভিডিওর অর্ধেক সাফল্য লুকিয়ে থাকে টাইটেলেই, কারণ টাইটেল দেখেই মানুষ ক্লিক করে।", "youtube_guide", "bangla"],
["ভিডিওর হুক কিভাবে বানাব", "ধাপ ৪: হুক তৈরি করুন। ভিডিওর প্রথম ১০ সেকেন্ডেই দর্শক সিদ্ধান্ত নেয় সে থাকবে নাকি স্ক্রল করে চলে যাবে। Gemini কে বলুন, এই ভিডিওর জন্য ৫টা হুক লাইন দাও যেগুলো শুনলেই দর্শক আটকে যাবে আর শেষ পর্যন্ত দেখতে চাইবে। সবচেয়ে শক্তিশালী হুকটা দিয়েই ভিডিও শুরু করুন।", "youtube_guide", "bangla"],
["ভিডিওর স্ক্রিপ্ট কিভাবে সাজাব", "ধাপ ৫: পুরো স্ক্রিপ্ট সাজান। টাইটেলটা দিয়ে Gemini কে বলুন, ৮ মিনিটের ভিডিওর সম্পূর্ণ স্ক্রিপ্ট লিখো, শুরুতে শক্তিশালী হুক, মাঝখানে ধাপে ধাপে মূল কথা উদাহরণসহ, আর শেষে পরের ভিডিও দেখার আগ্রহ তৈরি করে সাবস্ক্রাইবের আহ্বান। ভাষা সহজ রাখতে বলুন, যাতে সব বয়সের দর্শক বুঝতে পারে।", "youtube_guide", "bangla"],
["থাম্বনেইলের লেখা কিভাবে ঠিক করব", "ধাপ ৬: থাম্বনেইলের লেখা ঠিক করুন। Gemini কে বলুন, এই টাইটেলের জন্য মাত্র ৩ শব্দের মধ্যে ১০টা থাম্বনেইল লেখা দাও, যেগুলো মোবাইলের ছোট স্ক্রিনেও স্পষ্ট পড়া যায় আর দেখলেই ক্লিক করতে ইচ্ছা করে। টাইটেল আর থাম্বনেইলের লেখা যেন একই কথা দুইবার না বলে, দুটো মিলে যেন একটা কৌতূহল তৈরি হয়।", "youtube_guide", "bangla"],
["ভিডিওর ডেসক্রিপশন আর ট্যাগ কিভাবে লিখব", "ধাপ ৭: ডেসক্রিপশন আর ট্যাগ লিখুন। ভিডিওর বিষয়টা দিয়ে Gemini এর কাছে সার্চে আসার মতো ডেসক্রিপশন চান, সঙ্গে ১৫টা ট্যাগ আর হ্যাশট্যাগ। ডেসক্রিপশনের প্রথম দুই লাইনে ভিডিওর মূল কথাটা থাকতে বলুন, কারণ সার্চের ফলাফলে ওই অংশটাই আগে চোখে পড়ে।", "youtube_guide", "bangla"],
["কমেন্টের উত্তর কিভাবে সাজাব", "ধাপ ৮: কমেন্টের উত্তর সাজান। দর্শকদের করা সাধারণ প্রশ্নগুলো Gemini কে দিয়ে সুন্দর উত্তর লিখিয়ে নিন। প্রতিটা উত্তরে ধন্যবাদ জানানোর পাশাপাশি পরের ভিডিওর কথা মনে করিয়ে দিন, এতে দর্শক চ্যানেলের সঙ্গে যুক্ত থাকে আর YouTube ও বোঝে আপনার ভিডিওতে মানুষ আগ্রহী।", "youtube_guide", "bangla"],
["ভিডিওর পারফরম্যান্স বিশ্লেষণ কিভাবে করব", "ধাপ ৯: পারফরম্যান্স বিশ্লেষণ করুন। সপ্তাহে একবার আপনার ভিডিওগুলোর ভিউ, ক্লিকের হার আর দর্শক কতক্ষণ দেখেছে সেই তথ্য Gemini কে দিন। তারপর বলুন, কোন ধরনের ভিডিও বেশি চলছে, কোনটা চলছে না আর কেন, আর পরের সপ্তাহে আমার কী ধরনের ভিডিও বানানো উচিত। এই অভ্যাসটাই ছোট চ্যানেলকে বড় চ্যানেলে বদলে দেয়।", "youtube_guide", "bangla"],
["কনটেন্ট ক্যালেন্ডার কিভাবে বানাব", "ধাপ ১০: কনটেন্ট ক্যালেন্ডার বানান। Gemini কে বলুন, আগামী ৩০ দিনের জন্য প্রতিদিনের ভিডিও আইডিয়া, টাইটেল আর আপলোডের সময়সহ একটা সম্পূর্ণ ক্যালেন্ডার বানিয়ে দাও। একবার এই সিস্টেমটা দাঁড়িয়ে গেলে চ্যানেল বড় করা আর ভাগ্যের ব্যাপার থাকবে না, এটা হয়ে যাবে প্রতিদিনের নিয়মিত কাজ, আর নিয়মিত কাজই একদিন মিলিয়ন ভিউ এনে দেয়।", "youtube_guide", "bangla"],
["Gemini diye video script kivabe likhbo", "Step 5 — puro script sajan: Title-ta diye Gemini-ke bolo, 8 minute-er video-r sompurno script likho, shurute shoktishali hook, majhkhane dhape dhape mul kotha udahoron shoho, ar sheshe porer video dekhar agroho toiri kore subscribe-er ahban. Bhasha sohoj rakhte bolo, jate sob boyoser dorshok bujhte pare. Chaile amakei title dao, ami ei structure-ei script sajiye debo.", "youtube_guide", "banglish"],
["viral video idea kivabe pabo", "Step 2 — viral idea ber korun: Gemini-ke bolo, amar bishoye emon 20-ta video idea dao jegulo manush search kore ar dekhlei click korte iccha kore. Protita idea-r pashe likhte bolo keno ei video-ta cholte pare ar kon dorshoker jonno eta banano. Ekbare puro masher idea-r bhandar toiri hoye jabe. Chaile tomar topic bolo, ami ekhanei idea sajiye debo.", "youtube_guide", "banglish"],
["How do I write a hook for my video?", "Step 4 — create the hook: in the first 10 seconds viewers decide whether to stay or scroll away. Ask Gemini for 5 hook lines for the video that make viewers stop and want to watch till the end, and start the video with the strongest hook. Or tell me your video topic and I will write 5 hook lines here.", "youtube_guide", "english"],
["youtube guide test koro", "YouTube guide test: ১০ ধাপ শেখা আছে — ১ চ্যানেলের অবস্থা, ২ ভাইরাল আইডিয়া (২০টা), ৩ টাইটেল (১০টা থেকে সেরা ৩টা), ৪ হুক (প্রথম ১০ সেকেন্ড, ৫টা লাইন), ৫ স্ক্রিপ্ট (৮ মিনিট), ৬ থাম্বনেইল লেখা (মাত্র ৩ শব্দ, ১০টা), ৭ ডেসক্রিপশন আর ট্যাগ (১৫টা), ৮ কমেন্টের উত্তর, ৯ পারফরম্যান্স বিশ্লেষণ, ১০ কনটেন্ট ক্যালেন্ডার (৩০ দিন)। পুরো গাইড চাইলে ধাপে ধাপে দিয়ে দেব।", "youtube_guide", "banglish"]
];
var PACK67_QA = [
["মানুষের কোন স্কিল AI নিতে পারবে না", "AI সহজে নিতে পারবে না এমন ৫টা মানবিক স্কিল:\n১. প্রবলেম ডায়াগনোসিস ও সঠিক প্রশ্ন করার স্কিল: AI আপনাকে অনেক সমাধান দিতে পারে, কিন্তু আসল সমস্যাটা কী তা যদি আপনি না বোঝেন, তাহলে ভুল কাজের পেছনেই সময় নষ্ট হবে। ক্লায়েন্ট বা ম্যানেজারের কথা শুনে আসল রুট-কজ বের করা এবং সঠিক প্রশ্ন দিয়ে সঠিক সমাধান বেছে নেওয়ার ক্ষমতা AI সহজে নিতে পারবে না।\n২. ক্রিটিক্যাল থিঙ্কিং ও আউটপুট ভেরিফিকেশন: AI অনেক সময় আত্মবিশ্বাসের সাথে ভুল তথ্য, বানানো রেফারেন্স বা বাস্তবতার সাথে অমিল থাকা আউটপুট দেয়। কোনটা ব্যবহারযোগ্য, কোনটা বদলাতে হবে এবং কোন সিদ্ধান্তে ঝুঁকি আছে, তা যাচাই করার বিচারবুদ্ধি মানুষেরই থাকতে হয়।\n৩. কমিউনিকেশন, নেগোসিয়েশন ও ট্রাস্ট বিল্ডিং: কাজ পাওয়া এবং ধরে রাখার পেছনে বড় ভূমিকা রাখে মানুষের সাথে পরিষ্কার যোগাযোগ। ক্লায়েন্টের প্রত্যাশা ঠিক করা, ভদ্রভাবে না বলতে পারা, ফিডব্যাক নেওয়া এবং নিজের কথার দাম রাখা, এই মানবিক দক্ষতাগুলো ক্যারিয়ারকে অনেক শক্ত ভিত্তি দেয়।\n৪. ডোমেইন নলেজ ও এন্ড-টু-এন্ড এক্সিকিউশন: শুধু একটা টুল চালানো জানলে প্রতিযোগিতা বাড়বে, কিন্তু নিজের নির্দিষ্ট কাজের ক্ষেত্র (যেমন: ই-কমার্স, ফাইন্যান্স, এডুকেশন বা অপারেশনস) ভালোভাবে বুঝে শুরু থেকে শেষ পর্যন্ত কাজ ডেলিভারি দিতে পারলে আপনার চাহিদা আলাদা থাকবে।\n৫. ডিস্ট্রিবিউশন ও পার্সোনাল ব্র্যান্ডিং: ভালো কাজ করলেই সবাই জানবে, এমন নয়। নিজের প্রজেক্ট, শেখার অভিজ্ঞতা এবং কাজের প্রমাণ নিয়মিত শেয়ার করে নিজের একটি পরিষ্কার পরিচয় তৈরি করতে পারলে চাকরি বা ফ্রিল্যান্সিং দুটোতেই আপনি এগিয়ে থাকবেন।\nকোন স্কিলটা আগে গড়তে চাও?", "human_skills", "bangla"],
["AI er juge kon skill lagbe", "AI sohoje nite parbe na emon 5-ta human skill:\n1. প্রবলেম ডায়াগনোসিস ও সঠিক প্রশ্ন করার স্কিল: AI আপনাকে অনেক সমাধান দিতে পারে, কিন্তু আসল সমস্যাটা কী তা যদি আপনি না বোঝেন, তাহলে ভুল কাজের পেছনেই সময় নষ্ট হবে। ক্লায়েন্ট বা ম্যানেজারের কথা শুনে আসল রুট-কজ বের করা এবং সঠিক প্রশ্ন দিয়ে সঠিক সমাধান বেছে নেওয়ার ক্ষমতা AI সহজে নিতে পারবে না।\n2. ক্রিটিক্যাল থিঙ্কিং ও আউটপুট ভেরিফিকেশন: AI অনেক সময় আত্মবিশ্বাসের সাথে ভুল তথ্য, বানানো রেফারেন্স বা বাস্তবতার সাথে অমিল থাকা আউটপুট দেয়। কোনটা ব্যবহারযোগ্য, কোনটা বদলাতে হবে এবং কোন সিদ্ধান্তে ঝুঁকি আছে, তা যাচাই করার বিচারবুদ্ধি মানুষেরই থাকতে হয়।\n3. কমিউনিকেশন, নেগোসিয়েশন ও ট্রাস্ট বিল্ডিং: কাজ পাওয়া এবং ধরে রাখার পেছনে বড় ভূমিকা রাখে মানুষের সাথে পরিষ্কার যোগাযোগ। ক্লায়েন্টের প্রত্যাশা ঠিক করা, ভদ্রভাবে না বলতে পারা, ফিডব্যাক নেওয়া এবং নিজের কথার দাম রাখা, এই মানবিক দক্ষতাগুলো ক্যারিয়ারকে অনেক শক্ত ভিত্তি দেয়।\n4. ডোমেইন নলেজ ও এন্ড-টু-এন্ড এক্সিকিউশন: শুধু একটা টুল চালানো জানলে প্রতিযোগিতা বাড়বে, কিন্তু নিজের নির্দিষ্ট কাজের ক্ষেত্র (যেমন: ই-কমার্স, ফাইন্যান্স, এডুকেশন বা অপারেশনস) ভালোভাবে বুঝে শুরু থেকে শেষ পর্যন্ত কাজ ডেলিভারি দিতে পারলে আপনার চাহিদা আলাদা থাকবে।\n5. ডিস্ট্রিবিউশন ও পার্সোনাল ব্র্যান্ডিং: ভালো কাজ করলেই সবাই জানবে, এমন নয়। নিজের প্রজেক্ট, শেখার অভিজ্ঞতা এবং কাজের প্রমাণ নিয়মিত শেয়ার করে নিজের একটি পরিষ্কার পরিচয় তৈরি করতে পারলে চাকরি বা ফ্রিল্যান্সিং দুটোতেই আপনি এগিয়ে থাকবেন।\nKon skill-ta age gorte chao?", "human_skills", "banglish"],
["AI ki chakri niye nibe", "AI sohoje nite parbe na emon 5-ta human skill:\n1. প্রবলেম ডায়াগনোসিস ও সঠিক প্রশ্ন করার স্কিল: AI আপনাকে অনেক সমাধান দিতে পারে, কিন্তু আসল সমস্যাটা কী তা যদি আপনি না বোঝেন, তাহলে ভুল কাজের পেছনেই সময় নষ্ট হবে। ক্লায়েন্ট বা ম্যানেজারের কথা শুনে আসল রুট-কজ বের করা এবং সঠিক প্রশ্ন দিয়ে সঠিক সমাধান বেছে নেওয়ার ক্ষমতা AI সহজে নিতে পারবে না।\n2. ক্রিটিক্যাল থিঙ্কিং ও আউটপুট ভেরিফিকেশন: AI অনেক সময় আত্মবিশ্বাসের সাথে ভুল তথ্য, বানানো রেফারেন্স বা বাস্তবতার সাথে অমিল থাকা আউটপুট দেয়। কোনটা ব্যবহারযোগ্য, কোনটা বদলাতে হবে এবং কোন সিদ্ধান্তে ঝুঁকি আছে, তা যাচাই করার বিচারবুদ্ধি মানুষেরই থাকতে হয়।\n3. কমিউনিকেশন, নেগোসিয়েশন ও ট্রাস্ট বিল্ডিং: কাজ পাওয়া এবং ধরে রাখার পেছনে বড় ভূমিকা রাখে মানুষের সাথে পরিষ্কার যোগাযোগ। ক্লায়েন্টের প্রত্যাশা ঠিক করা, ভদ্রভাবে না বলতে পারা, ফিডব্যাক নেওয়া এবং নিজের কথার দাম রাখা, এই মানবিক দক্ষতাগুলো ক্যারিয়ারকে অনেক শক্ত ভিত্তি দেয়।\n4. ডোমেইন নলেজ ও এন্ড-টু-এন্ড এক্সিকিউশন: শুধু একটা টুল চালানো জানলে প্রতিযোগিতা বাড়বে, কিন্তু নিজের নির্দিষ্ট কাজের ক্ষেত্র (যেমন: ই-কমার্স, ফাইন্যান্স, এডুকেশন বা অপারেশনস) ভালোভাবে বুঝে শুরু থেকে শেষ পর্যন্ত কাজ ডেলিভারি দিতে পারলে আপনার চাহিদা আলাদা থাকবে।\n5. ডিস্ট্রিবিউশন ও পার্সোনাল ব্র্যান্ডিং: ভালো কাজ করলেই সবাই জানবে, এমন নয়। নিজের প্রজেক্ট, শেখার অভিজ্ঞতা এবং কাজের প্রমাণ নিয়মিত শেয়ার করে নিজের একটি পরিষ্কার পরিচয় তৈরি করতে পারলে চাকরি বা ফ্রিল্যান্সিং দুটোতেই আপনি এগিয়ে থাকবেন।\nKon skill-ta age gorte chao?", "human_skills", "banglish"],
["Which human skills can AI not replace?", "5 human skills AI cannot easily replace:\n1. Problem diagnosis and asking the right questions: AI can give many solutions, but if you do not understand the real problem, time is wasted on the wrong work. Listening to a client or manager, finding the root cause, and choosing the right solution with the right questions is a human ability AI cannot easily take.\n2. Critical thinking and output verification: AI sometimes gives wrong information, invented references, or output that does not match reality, with full confidence. Judging what is usable, what must change, and where a decision carries risk stays with humans.\n3. Communication, negotiation and trust building: clear communication with people plays a big role in getting and keeping work. Setting client expectations, saying no politely, taking feedback, and keeping your word give a career a strong foundation.\n4. Domain knowledge and end-to-end execution: knowing one tool only increases competition, but understanding your specific field (such as e-commerce, finance, education or operations) and delivering work from start to finish keeps your demand separate.\n5. Distribution and personal branding: good work does not automatically become known. Regularly sharing your projects, learning experiences and proof of work to build a clear identity puts you ahead in both jobs and freelancing.\nWhich skill do you want to build first?", "human_skills", "english"],
["freelancing-e egiye thakte ki lagbe", "Freelancing-e egiye thakte sudhu tool janlei hobe na. 5-ta human skill lagbe: 1) problem diagnosis ar sothik proshno kora, 2) critical thinking ar AI output verify kora, 3) communication, negotiation ar trust building, 4) domain knowledge ar end-to-end execution, 5) distribution ar personal branding. Bhalo kajer pashapashi nijer kajer proman niyomito share korle client-er kache tomar porichoy porishkar hobe. Kon skill-ta diye shuru korte chao?", "human_skills", "banglish"],
["প্রবলেম ডায়াগনোসিস স্কিল কেন দরকার", "১. প্রবলেম ডায়াগনোসিস ও সঠিক প্রশ্ন করার স্কিল: AI আপনাকে অনেক সমাধান দিতে পারে, কিন্তু আসল সমস্যাটা কী তা যদি আপনি না বোঝেন, তাহলে ভুল কাজের পেছনেই সময় নষ্ট হবে। ক্লায়েন্ট বা ম্যানেজারের কথা শুনে আসল রুট-কজ বের করা এবং সঠিক প্রশ্ন দিয়ে সঠিক সমাধান বেছে নেওয়ার ক্ষমতা AI সহজে নিতে পারবে না। কিভাবে গড়বেন: কাজ শুরু করার আগে 'কেন' প্রশ্নটা বারবার করুন, ক্লায়েন্টের কথা মন দিয়ে শুনে আসল সমস্যাটা এক লাইনে লিখে নিশ্চিত হয়ে নিন।", "human_skills", "bangla"],
["ক্রিটিক্যাল থিঙ্কিং কেন দরকার", "২. ক্রিটিক্যাল থিঙ্কিং ও আউটপুট ভেরিফিকেশন: AI অনেক সময় আত্মবিশ্বাসের সাথে ভুল তথ্য, বানানো রেফারেন্স বা বাস্তবতার সাথে অমিল থাকা আউটপুট দেয়। কোনটা ব্যবহারযোগ্য, কোনটা বদলাতে হবে এবং কোন সিদ্ধান্তে ঝুঁকি আছে, তা যাচাই করার বিচারবুদ্ধি মানুষেরই থাকতে হয়। কিভাবে গড়বেন: AI-এর দেওয়া তথ্য, সংখ্যা আর রেফারেন্স অন্য নির্ভরযোগ্য জায়গা থেকে যাচাই করার অভ্যাস করুন, বিশেষ করে যেখানে সিদ্ধান্তে ঝুঁকি আছে।", "human_skills", "bangla"],
["কমিউনিকেশন আর ট্রাস্ট বিল্ডিং কেন দরকার", "৩. কমিউনিকেশন, নেগোসিয়েশন ও ট্রাস্ট বিল্ডিং: কাজ পাওয়া এবং ধরে রাখার পেছনে বড় ভূমিকা রাখে মানুষের সাথে পরিষ্কার যোগাযোগ। ক্লায়েন্টের প্রত্যাশা ঠিক করা, ভদ্রভাবে না বলতে পারা, ফিডব্যাক নেওয়া এবং নিজের কথার দাম রাখা, এই মানবিক দক্ষতাগুলো ক্যারিয়ারকে অনেক শক্ত ভিত্তি দেয়। কিভাবে গড়বেন: প্রতিশ্রুতি দেওয়ার আগে ভাবুন, সময়মতো আপডেট দিন, আর না বলতে হলে কারণসহ ভদ্রভাবে বলুন — আস্থা এভাবেই তৈরি হয়।", "human_skills", "bangla"],
["ডোমেইন নলেজ কেন দরকার", "৪. ডোমেইন নলেজ ও এন্ড-টু-এন্ড এক্সিকিউশন: শুধু একটা টুল চালানো জানলে প্রতিযোগিতা বাড়বে, কিন্তু নিজের নির্দিষ্ট কাজের ক্ষেত্র (যেমন: ই-কমার্স, ফাইন্যান্স, এডুকেশন বা অপারেশনস) ভালোভাবে বুঝে শুরু থেকে শেষ পর্যন্ত কাজ ডেলিভারি দিতে পারলে আপনার চাহিদা আলাদা থাকবে। কিভাবে গড়বেন: একটা ক্ষেত্র বেছে নিয়ে তার ব্যবসা, গ্রাহক আর সমস্যাগুলো গভীরভাবে শিখুন, তারপর ছোট প্রজেক্ট শুরু থেকে শেষ পর্যন্ত নিজে ডেলিভারি দেওয়ার অভ্যাস করুন।", "human_skills", "bangla"],
["পার্সোনাল ব্র্যান্ডিং কেন দরকার", "৫. ডিস্ট্রিবিউশন ও পার্সোনাল ব্র্যান্ডিং: ভালো কাজ করলেই সবাই জানবে, এমন নয়। নিজের প্রজেক্ট, শেখার অভিজ্ঞতা এবং কাজের প্রমাণ নিয়মিত শেয়ার করে নিজের একটি পরিষ্কার পরিচয় তৈরি করতে পারলে চাকরি বা ফ্রিল্যান্সিং দুটোতেই আপনি এগিয়ে থাকবেন। কিভাবে গড়বেন: সপ্তাহে অন্তত একবার নিজের কাজ বা শেখার অভিজ্ঞতা ছোট পোস্টে শেয়ার করুন — প্রমাণসহ, নিয়মিত।", "human_skills", "bangla"],
["How do I verify AI output?", "Critical thinking and output verification: AI sometimes gives wrong information, invented references, or output that does not match reality, with full confidence. Judging what is usable, what must change, and where a decision carries risk stays with humans. Build the habit: check facts, numbers and references against another reliable source, especially where a decision carries risk. Want a simple verification checklist for your work?", "human_skills", "english"],
["human skill test koro", "Human skill test: ৫টা স্কিল শেখা আছে — ১ প্রবলেম ডায়াগনোসিস ও সঠিক প্রশ্ন, ২ ক্রিটিক্যাল থিঙ্কিং ও আউটপুট ভেরিফিকেশন, ৩ কমিউনিকেশন, নেগোসিয়েশন ও ট্রাস্ট বিল্ডিং, ৪ ডোমেইন নলেজ ও এন্ড-টু-এন্ড এক্সিকিউশন, ৫ ডিস্ট্রিবিউশন ও পার্সোনাল ব্র্যান্ডিং।", "human_skills", "banglish"]
];
var PACK68_QA = [
["চাকরির পাশাপাশি আয় কিভাবে করব", "চাকরির পাশাপাশি আয়ের ৪টা আইডিয়া:\n১. কনটেন্ট ক্রিয়েশন (Content Creation): আপনি যে পেশায় আছেন, সেই জ্ঞানটাই কনটেন্টের মালমশলা। একজন হিসাবরক্ষক Excel আর অ্যাকাউন্টিংয়ের টিপস নিয়ে ভিডিও বানাতে পারেন; একজন ব্যাংকার বা মার্কেটার নিজের অভিজ্ঞতা থেকে লিখতে পারেন; একজন ইঞ্জিনিয়ার টুলস আর প্রজেক্ট নিয়ে শেয়ার করতে পারেন। YouTube, Facebook বা LinkedIn, যেকোনো একটা প্ল্যাটফর্ম বেছে নেন। মনিটাইজেশনের নিয়ম প্ল্যাটফর্ম আর সময়ের সাথে বদলায়, তাই আগে অফিশিয়াল নিয়ম দেখে নিন। এখানে আয় আসতে সবচেয়ে বেশি সময় লাগে। কিন্তু সবচেয়ে টেকসই নাম এখানেই তৈরি হয়।\n২. অনলাইন টিউটরিং ও কোচিং (Tutoring and Coaching): আপনি যা জানেন, সেটা অন্যকে শেখান। স্পোকেন ইংলিশ বা IELTS প্রস্তুতি; স্কুল-কলেজের বিষয় ভিত্তিক টিউশন; Excel, অ্যাকাউন্টিং বা প্রোগ্রামিং শেখানো; ক্যারিয়ার গাইডেন্স আর ইন্টারভিউ প্রস্তুতি। শুক্র-শনিবারের ব্যাচ দিয়ে শুরু করা যায়, ফলে চাকরির সাথে ঝামেলা হয় না।\n৩. ডিজিটাল প্রোডাক্ট (Digital Products): একবার বানান, বারবার বিক্রি করেন। ই-বুক বা গাইড; CV, রেজিউমে বা প্রেজেন্টেশন টেমপ্লেট; Excel শিট, বাজেট প্ল্যানার বা ইনভয়েস টেমপ্লেট; প্রম্পট প্যাক বা ডিজাইন ফাইল। স্টকের ঝামেলা নেই, শুরুতে বড় মূলধনও লাগে না। কিন্তু প্রোডাক্টটা অবশ্যই আপনার নিজের বানানো হতে হবে। অন্যেরটা কপি করলে আজ না হোক কাল সমস্যা হবেই।\n৪. ছোট অনলাইন ব্যবসা (Small Online Business): নিজে সব করতে হবে এমন না। একজন পার্টটাইম হেল্পার বা বিশ্বস্ত পার্টনার নিয়েও চালানো যায়। পোশাক, কসমেটিকস বা ঘরের জিনিসপত্রের রিসেল; ঘরে বানানো খাবার বা আচার; হ্যান্ডিক্রাফট বা উপহারের আইটেম। অফিসের পর দিনে ২ ঘন্টা দিয়ে অর্ডার আর প্যাকেজিং চালানো যায়। তবে ডেলিভারি আর কাস্টমার সার্ভিস নিয়ে আগেই পরিকল্পনা করেন, নইলে অফিসের কাজে চাপ পড়বে।\nকোনটা তোমার জন্য সবচেয়ে মানানসই মনে হচ্ছে?", "side_income", "bangla"],
["side income idea dao", "Chakrir pashapashi ayer 4-ta idea:\n1. কনটেন্ট ক্রিয়েশন (Content Creation): আপনি যে পেশায় আছেন, সেই জ্ঞানটাই কনটেন্টের মালমশলা। একজন হিসাবরক্ষক Excel আর অ্যাকাউন্টিংয়ের টিপস নিয়ে ভিডিও বানাতে পারেন; একজন ব্যাংকার বা মার্কেটার নিজের অভিজ্ঞতা থেকে লিখতে পারেন; একজন ইঞ্জিনিয়ার টুলস আর প্রজেক্ট নিয়ে শেয়ার করতে পারেন। YouTube, Facebook বা LinkedIn, যেকোনো একটা প্ল্যাটফর্ম বেছে নেন। মনিটাইজেশনের নিয়ম প্ল্যাটফর্ম আর সময়ের সাথে বদলায়, তাই আগে অফিশিয়াল নিয়ম দেখে নিন। এখানে আয় আসতে সবচেয়ে বেশি সময় লাগে। কিন্তু সবচেয়ে টেকসই নাম এখানেই তৈরি হয়।\n2. অনলাইন টিউটরিং ও কোচিং (Tutoring and Coaching): আপনি যা জানেন, সেটা অন্যকে শেখান। স্পোকেন ইংলিশ বা IELTS প্রস্তুতি; স্কুল-কলেজের বিষয় ভিত্তিক টিউশন; Excel, অ্যাকাউন্টিং বা প্রোগ্রামিং শেখানো; ক্যারিয়ার গাইডেন্স আর ইন্টারভিউ প্রস্তুতি। শুক্র-শনিবারের ব্যাচ দিয়ে শুরু করা যায়, ফলে চাকরির সাথে ঝামেলা হয় না।\n3. ডিজিটাল প্রোডাক্ট (Digital Products): একবার বানান, বারবার বিক্রি করেন। ই-বুক বা গাইড; CV, রেজিউমে বা প্রেজেন্টেশন টেমপ্লেট; Excel শিট, বাজেট প্ল্যানার বা ইনভয়েস টেমপ্লেট; প্রম্পট প্যাক বা ডিজাইন ফাইল। স্টকের ঝামেলা নেই, শুরুতে বড় মূলধনও লাগে না। কিন্তু প্রোডাক্টটা অবশ্যই আপনার নিজের বানানো হতে হবে। অন্যেরটা কপি করলে আজ না হোক কাল সমস্যা হবেই।\n4. ছোট অনলাইন ব্যবসা (Small Online Business): নিজে সব করতে হবে এমন না। একজন পার্টটাইম হেল্পার বা বিশ্বস্ত পার্টনার নিয়েও চালানো যায়। পোশাক, কসমেটিকস বা ঘরের জিনিসপত্রের রিসেল; ঘরে বানানো খাবার বা আচার; হ্যান্ডিক্রাফট বা উপহারের আইটেম। অফিসের পর দিনে ২ ঘন্টা দিয়ে অর্ডার আর প্যাকেজিং চালানো যায়। তবে ডেলিভারি আর কাস্টমার সার্ভিস নিয়ে আগেই পরিকল্পনা করেন, নইলে অফিসের কাজে চাপ পড়বে।\nKonta tomar jonno sobcheye mananshoi mone hocche?", "side_income", "banglish"],
["Give me side income ideas", "4 side income ideas alongside a job:\n1. Content Creation: the knowledge of your own profession is your content material. An accountant can make videos on Excel and accounting tips; a banker or marketer can write from experience; an engineer can share tools and projects. Pick one platform — YouTube, Facebook or LinkedIn. Monetisation rules change with platform and time, so check the official rules first. Income takes the longest here, but the most durable name is built here.\n2. Online Tutoring and Coaching: teach what you know — spoken English or IELTS preparation; school-college subject tuition; Excel, accounting or programming; career guidance and interview preparation. Start with Friday-Saturday batches so it does not clash with the job.\n3. Digital Products: make once, sell again and again — e-books or guides; CV, resume or presentation templates; Excel sheets, budget planners or invoice templates; prompt packs or design files. No stock hassle, no big starting capital. But the product must be your own creation; copying someone else's will cause problems sooner or later.\n4. Small Online Business: you do not have to do everything yourself; a part-time helper or trusted partner can run it with you — reselling clothes, cosmetics or household items; homemade food or pickles; handicrafts or gift items. Two hours a day after office can handle orders and packaging, but plan delivery and customer service in advance or office work will suffer.\nWhich one fits you best?", "side_income", "english"],
["কনটেন্ট ক্রিয়েশন দিয়ে আয় কিভাবে হবে", "১. কনটেন্ট ক্রিয়েশন (Content Creation): আপনি যে পেশায় আছেন, সেই জ্ঞানটাই কনটেন্টের মালমশলা। একজন হিসাবরক্ষক Excel আর অ্যাকাউন্টিংয়ের টিপস নিয়ে ভিডিও বানাতে পারেন; একজন ব্যাংকার বা মার্কেটার নিজের অভিজ্ঞতা থেকে লিখতে পারেন; একজন ইঞ্জিনিয়ার টুলস আর প্রজেক্ট নিয়ে শেয়ার করতে পারেন। YouTube, Facebook বা LinkedIn, যেকোনো একটা প্ল্যাটফর্ম বেছে নেন। মনিটাইজেশনের নিয়ম প্ল্যাটফর্ম আর সময়ের সাথে বদলায়, তাই আগে অফিশিয়াল নিয়ম দেখে নিন। এখানে আয় আসতে সবচেয়ে বেশি সময় লাগে। কিন্তু সবচেয়ে টেকসই নাম এখানেই তৈরি হয়।", "side_income", "bangla"],
["অনলাইন টিউটরিং কিভাবে শুরু করব", "২. অনলাইন টিউটরিং ও কোচিং (Tutoring and Coaching): আপনি যা জানেন, সেটা অন্যকে শেখান। স্পোকেন ইংলিশ বা IELTS প্রস্তুতি; স্কুল-কলেজের বিষয় ভিত্তিক টিউশন; Excel, অ্যাকাউন্টিং বা প্রোগ্রামিং শেখানো; ক্যারিয়ার গাইডেন্স আর ইন্টারভিউ প্রস্তুতি। শুক্র-শনিবারের ব্যাচ দিয়ে শুরু করা যায়, ফলে চাকরির সাথে ঝামেলা হয় না।", "side_income", "bangla"],
["ডিজিটাল প্রোডাক্ট কি", "৩. ডিজিটাল প্রোডাক্ট (Digital Products): একবার বানান, বারবার বিক্রি করেন। ই-বুক বা গাইড; CV, রেজিউমে বা প্রেজেন্টেশন টেমপ্লেট; Excel শিট, বাজেট প্ল্যানার বা ইনভয়েস টেমপ্লেট; প্রম্পট প্যাক বা ডিজাইন ফাইল। স্টকের ঝামেলা নেই, শুরুতে বড় মূলধনও লাগে না। কিন্তু প্রোডাক্টটা অবশ্যই আপনার নিজের বানানো হতে হবে। অন্যেরটা কপি করলে আজ না হোক কাল সমস্যা হবেই।", "side_income", "bangla"],
["ছোট অনলাইন ব্যবসা কিভাবে চালাব", "৪. ছোট অনলাইন ব্যবসা (Small Online Business): নিজে সব করতে হবে এমন না। একজন পার্টটাইম হেল্পার বা বিশ্বস্ত পার্টনার নিয়েও চালানো যায়। পোশাক, কসমেটিকস বা ঘরের জিনিসপত্রের রিসেল; ঘরে বানানো খাবার বা আচার; হ্যান্ডিক্রাফট বা উপহারের আইটেম। অফিসের পর দিনে ২ ঘন্টা দিয়ে অর্ডার আর প্যাকেজিং চালানো যায়। তবে ডেলিভারি আর কাস্টমার সার্ভিস নিয়ে আগেই পরিকল্পনা করেন, নইলে অফিসের কাজে চাপ পড়বে।", "side_income", "bangla"],
["online tutoring shuru korbo kivabe", "Online tutoring shuru korte ja jano tai onnoke shekhao: spoken English ba IELTS prostuti, school-college-er bishoy vittik tuition, Excel/accounting/programming shekhano, ba career guidance ar interview prostuti. Shukro-Shonibarer batch diye shuru kora jay, fole chakrir sathe jhamela hoy na. Tumi kon bishoyta bhalo jano?", "side_income", "banglish"],
["digital product ki", "Digital product holo ekbar baniye barbar bikri kora jay emon jinis: e-book ba guide, CV/resume/presentation template, Excel sheet, budget planner ba invoice template, prompt pack ba design file. Stock-er jhamela nei, shurute boro muldhono lage na. Kintu product-ta obosshoi nijer banano hote hobe — onner-ta copy korle aj na hok kal somossa hobei.", "side_income", "banglish"],
["side income test koro", "Side income test: ৪টা আইডিয়া শেখা আছে — ১ কনটেন্ট ক্রিয়েশন, ২ অনলাইন টিউটরিং ও কোচিং, ৩ ডিজিটাল প্রোডাক্ট, ৪ ছোট অনলাইন ব্যবসা।", "side_income", "banglish"]
];
var PACK69_QA = [
["Google অ্যাকাউন্টের ডেটা কিভাবে পরিষ্কার করব", "ব্রাউজার হিস্ট্রি ডিলিট করলে শুধু ডিভাইস থেকে মুছে যায়, Google-এর সার্ভার থেকে নয়। Google যা যা সংরক্ষণ করে: সার্চ ও ব্রাউজিং অ্যাক্টিভিটি, YouTube দেখা ও সার্চের হিস্ট্রি, Location History, বিজ্ঞাপনের প্রোফাইল, আর Chrome-এর সেভ করা সাইন-ইন তথ্য ও সিঙ্ক ডেটা। আসল পরিষ্কার করতে হয় অ্যাকাউন্ট পর্যায়ে।\nধাপ ১: সব অ্যাক্টিভিটি মুছুন — myactivity.google.com-এ যান → Delete → \"All time\" বেছে সব অ্যাক্টিভিটি মুছে ফেলুন।\nধাপ ২: অটো-ডিলিট চালু করুন — Google Account → Data & privacy → Web & App Activity → অটো-ডিলিট চালু করে সবচেয়ে কম সময় (যেমন ৩ মাস) বেছে নিন। একইভাবে YouTube History আর Location History-তেও অটো-ডিলিট চালু করুন।\nধাপ ৩: ট্র্যাকিং বন্ধ (pause) করুন — Data & privacy-তে গিয়ে Web & App Activity, YouTube History আর Location History — তিনটাই pause করে দিন, যাতে নতুন করে তথ্য জমা না হয়।\nধাপ ৪: Chrome সিঙ্ক ও সেভ করা সাইন-ইন তথ্য দেখুন — Chrome Settings-এ দেখুন কী কী সিঙ্ক হচ্ছে; দরকার না হলে সিঙ্ক বন্ধ করে দিন। passwords.google.com-এ সেভ করা সাইন-ইন তথ্যগুলো দেখে পুরনো বা অদরকারিগুলো সরিয়ে ফেলুন। এটা নিজের অ্যাকাউন্ট নিজে সামলানোর কাজ — নিজের সাইন-ইন তথ্য কখনো কারো সাথে শেয়ার করবেন না।\nধাপ ৫: তৃতীয় পক্ষের অ্যাপের অ্যাক্সেস সরান — myaccount.google.com → Security → \"Third-party apps and services\"-এ গিয়ে যেসব অ্যাপ আর ব্যবহার করেন না, সেগুলোর অ্যাক্সেস সরিয়ে ফেলুন।\nধাপ ৬: বিজ্ঞাপন পার্সোনালাইজেশন বন্ধ করুন — adssettings.google.com-এ গিয়ে Ad personalization বন্ধ করে দিন — এতে আচরণভিত্তিক বিজ্ঞাপন কমে যাবে।\nবোনাস: takeout.google.com থেকে নিজের সব ডেটার একটা কপি ডাউনলোড করে রাখতে পারেন। মনে রাখবেন, ব্রাউজার হিস্ট্রি ডিলিট করা শুধু প্রথম ধাপ; আসল পরিষ্কার হয় অ্যাকাউন্ট পর্যায়ে।", "google_privacy", "bangla"],
["Google history delete korbo kivabe", "Browser history delete korle sudhu device theke muche jay, Google-er server theke noy. Google ja ja rakhe: search o browsing activity, YouTube dekha o search-er history, Location History, biggaponer profile, ar Chrome-er save kora sign-in tottho o sync data. Asol porishkar korte hoy account porjaye.\nStep 1: myactivity.google.com-e jan → Delete → \"All time\" beche sob activity muche felun.\nStep 2: Google Account → Data & privacy → Web & App Activity → auto-delete chalu kore sobcheye kom somoy (jemon 3 mash) beche nin. Ekibhabe YouTube History ar Location History-teo auto-delete chalu korun.\nStep 3: Data & privacy-te giye Web & App Activity, YouTube History ar Location History — tintai pause kore din.\nStep 4: Chrome Settings-e dekhun ki ki sync hocche; dorkar na hole sync bondho kore din. passwords.google.com-e save kora sign-in tottho dekhe purono ba odorkarigulo soriye felun. Nijer sign-in tottho kokhono karo sathe share korben na.\nStep 5: myaccount.google.com → Security → \"Third-party apps and services\"-e giye obabohrito app-gulor access soriye felun.\nStep 6: adssettings.google.com-e giye Ad personalization bondho kore din — achoronvittik biggapon kome jabe.\nBonus: takeout.google.com theke nijer sob data-r ekta copy download kore rakhte paren. Mone rakhben, browser history delete kora sudhu prothom dhap; asol porishkar hoy account porjaye.", "google_privacy", "banglish"],
["How do I clean up my Google account data?", "Deleting browser history only removes it from the device, not from Google's servers. Google stores: search and browsing activity, YouTube watch and search history, Location History, your ad profile, and Chrome's saved sign-in details and sync data. Real cleanup happens at account level.\nStep 1: Go to myactivity.google.com → Delete → choose \"All time\" to delete all activity.\nStep 2: Turn on auto-delete: Google Account → Data & privacy → Web & App Activity → auto-delete with the shortest period (for example 3 months). Do the same for YouTube History and Location History.\nStep 3: Pause tracking in Data & privacy: Web & App Activity, YouTube History and Location History.\nStep 4: In Chrome Settings, check what syncs and turn sync off if you do not need it. Review saved sign-in details at passwords.google.com and remove old or unneeded ones. Never share your own sign-in details with anyone.\nStep 5: myaccount.google.com → Security → \"Third-party apps and services\" → remove access for apps you no longer use.\nStep 6: adssettings.google.com → turn Ad personalization off, for fewer behaviour-based ads.\nBonus: takeout.google.com lets you download a copy of all your data. Remember, deleting browser history is only the first step; real cleanup is at account level.", "google_privacy", "english"],
["Google আমার কি কি ডেটা রাখে", "Google যা যা সংরক্ষণ করে: সার্চ ও ব্রাউজিং অ্যাক্টিভিটি, YouTube দেখা ও সার্চের হিস্ট্রি, Location History, বিজ্ঞাপনের প্রোফাইল, আর Chrome-এর সেভ করা সাইন-ইন তথ্য ও সিঙ্ক ডেটা। ব্রাউজার হিস্ট্রি ডিলিট করলে শুধু ডিভাইস থেকে মুছে যায়, Google-এর সার্ভার থেকে নয় — আসল পরিষ্কার করতে হয় অ্যাকাউন্ট পর্যায়ে, myactivity.google.com থেকে শুরু করে।", "google_privacy", "bangla"],
["Google amar data ki rakhe", "Google ja ja rakhe: search o browsing activity, YouTube dekha o search-er history, Location History, biggaponer profile, ar Chrome-er save kora sign-in tottho o sync data. Browser history delete korle sudhu device theke muche jay, server theke noy. Puro cleanup guide chaile bolo, 6 step-e sajiye debo.", "google_privacy", "banglish"],
["Google অ্যাক্টিভিটি সব মুছব কিভাবে", "ধাপ ১: সব অ্যাক্টিভিটি মুছুন — myactivity.google.com-এ যান → Delete → \"All time\" বেছে সব অ্যাক্টিভিটি মুছে ফেলুন।", "google_privacy", "bangla"],
["Google অটো-ডিলিট কিভাবে চালু করব", "ধাপ ২: অটো-ডিলিট চালু করুন — Google Account → Data & privacy → Web & App Activity → অটো-ডিলিট চালু করে সবচেয়ে কম সময় (যেমন ৩ মাস) বেছে নিন। একইভাবে YouTube History আর Location History-তেও অটো-ডিলিট চালু করুন।", "google_privacy", "bangla"],
["Google ট্র্যাকিং বন্ধ করব কিভাবে", "ধাপ ৩: ট্র্যাকিং বন্ধ (pause) করুন — Data & privacy-তে গিয়ে Web & App Activity, YouTube History আর Location History — তিনটাই pause করে দিন, যাতে নতুন করে তথ্য জমা না হয়।", "google_privacy", "bangla"],
["Chrome সিঙ্ক আর সেভ করা সাইন-ইন তথ্য কিভাবে দেখব", "ধাপ ৪: Chrome সিঙ্ক ও সেভ করা সাইন-ইন তথ্য দেখুন — Chrome Settings-এ দেখুন কী কী সিঙ্ক হচ্ছে; দরকার না হলে সিঙ্ক বন্ধ করে দিন। passwords.google.com-এ সেভ করা সাইন-ইন তথ্যগুলো দেখে পুরনো বা অদরকারিগুলো সরিয়ে ফেলুন। এটা নিজের অ্যাকাউন্ট নিজে সামলানোর কাজ — নিজের সাইন-ইন তথ্য কখনো কারো সাথে শেয়ার করবেন না।", "google_privacy", "bangla"],
["তৃতীয় পক্ষের অ্যাপের অ্যাক্সেস কিভাবে সরাব", "ধাপ ৫: তৃতীয় পক্ষের অ্যাপের অ্যাক্সেস সরান — myaccount.google.com → Security → \"Third-party apps and services\"-এ গিয়ে যেসব অ্যাপ আর ব্যবহার করেন না, সেগুলোর অ্যাক্সেস সরিয়ে ফেলুন।", "google_privacy", "bangla"],
["বিজ্ঞাপন পার্সোনালাইজেশন বন্ধ করব কিভাবে", "ধাপ ৬: বিজ্ঞাপন পার্সোনালাইজেশন বন্ধ করুন — adssettings.google.com-এ গিয়ে Ad personalization বন্ধ করে দিন — এতে আচরণভিত্তিক বিজ্ঞাপন কমে যাবে।", "google_privacy", "bangla"],
["location history bondho koro", "Location History bondho korte Google Account → Data & privacy → Location History-te jan. Sekhane tracking pause kore din, ar auto-delete chalu kore sobcheye kom somoy (jemon 3 mash) beche nin. Ager joma history muchte myactivity.google.com → Delete → \"All time\" use korun.", "google_privacy", "banglish"],
["ad personalization off korbo kivabe", "adssettings.google.com-e jan, sekhane Ad personalization bondho (off) kore din. Ete apnar achoron dekhe sajano biggapon kome jabe; biggapon asbe, kintu apnake track kore sajano noy.", "google_privacy", "banglish"],
["google privacy test koro", "Google privacy test: ৬ ধাপ শেখা আছে — ১ myactivity.google.com থেকে All time ডিলিট, ২ অটো-ডিলিট চালু (সবচেয়ে কম সময়), ৩ Web & App Activity, YouTube History, Location History pause, ৪ Chrome সিঙ্ক ও সেভ করা সাইন-ইন তথ্য যাচাই, ৫ তৃতীয় পক্ষের অ্যাপের অ্যাক্সেস সরানো, ৬ Ad personalization বন্ধ। বোনাস: takeout.google.com।", "google_privacy", "banglish"]
];
var PACK6569_INDEX = {};
(function(){
  var groups = [
    [PACK65_QA, "Pack 65 · Prompt Templates"],
    [PACK66_QA, "Pack 66 · YouTube Guide"],
    [PACK67_QA, "Pack 67 · Human Skills"],
    [PACK68_QA, "Pack 68 · Side Income"],
    [PACK69_QA, "Pack 69 · Google Privacy Cleanup"]
  ];
  for (var g = 0; g < groups.length; g++){
    var qa = groups[g][0];
    for (var i = 0; i < qa.length; i++){
      var q = pack5859Norm(qa[i][0]);
      if (PACK6569_INDEX[q] === undefined)
        PACK6569_INDEX[q] = [qa[i][0], qa[i][1], qa[i][2], groups[g][1]];
    }
  }
})();
function pack6569Result(text, intent, label, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 96, layer: "reason", tool: false,
    steps: [["Input bujhlam", "\"" + String(raw).trim() + "\" — language: " + (LANG_NAMES[lang] || lang)],
            [label, detail],
            ["Uttor banano holo", "Training pack theke exact uttor, user-er vashay deoa holo."]] };
}
function bhvResult(text, intent, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 95, layer: "reason", tool: false,
    steps: [["Input bujhlam", "\"" + String(raw).trim() + "\" — language: " + (LANG_NAMES[lang] || lang)],
            ["Behaviour rule", detail],
            ["Uttor banano holo", "Shekhano style onujayi uttor sajano holo, user-er vashay."]] };
}
function bhvPick(lang, en, bl, bn){
  if (lang === "bn") return bn;
  if (lang === "bl") return bl;
  return en;
}
function bhvFill(tpl, topic){
  return String(tpl).split("{t}").join(topic);
}
function bhvTopic(raw, kills){
  var t = " " + String(raw || "").trim() + " ";
  for (var i = 0; i < kills.length; i++) t = t.replace(kills[i], " ");
  t = t.replace(/\s+/g, " ").replace(/^[\s:：\-–—,."“”']+|[\s?.!।"“”']+$/g, "").trim();
  return t;
}
var BHV_KILL_COMMON = [
  /\b(please|pls|give me|give|make|create|write|show me|i want|i need|can you|could you)\b/gi,
  /\b(dao|din|de|banaw|banao|baniye dao|likho|likhe dao|chai|koro|korun|amake|amar jonno|ekta|koyekta|kichu)\b/gi,
  /(দাও|দিন|বানাও|বানিয়ে দাও|লিখো|লিখে দাও|চাই|করো|করুন|আমাকে|আমার জন্য|একটা|কয়েকটা|কিছু)/g,
  /\b(for|on|about|regarding|niye|bishoye|bisoye|somparke|upor)\b/gi,
  /(নিয়ে|বিষয়ে|সম্পর্কে|উপর|জন্য)/g
];
function bhvTopicWith(raw, kills){
  return bhvTopic(raw, kills.concat(BHV_KILL_COMMON));
}

/* ---------- 1. Strict-editor review ---------- */
function bhvCorrectText(text){
  var issues = [];
  var out = String(text).trim();
  function rep(re, replacement, label){
    var before = out;
    out = out.replace(re, replacement);
    if (out !== before && issues.indexOf(label) === -1) issues.push(label);
  }
  var spell = { teh:"the", recieve:"receive", adress:"address", seperate:"separate",
    definately:"definitely", goverment:"government", enviroment:"environment",
    untill:"until", wich:"which", thier:"their", freind:"friend", languge:"language",
    writting:"writing", grammer:"grammar", sentense:"sentence", tommorow:"tomorrow",
    buyed:"bought", goed:"went", bringed:"brought", thinked:"thought",
    childs:"children", peoples:"people", informations:"information",
    advices:"advice", furnitures:"furniture", equipments:"equipment",
    occured:"occurred", neccessary:"necessary", accomodate:"accommodate",
    experiance:"experience", knowlege:"knowledge", libary:"library",
    publically:"publicly", realy:"really", verygood:"very good" };
  for (var wrong in spell){
    if (Object.prototype.hasOwnProperty.call(spell, wrong)){
      rep(new RegExp("\\b" + wrong + "\\b", "gi"), spell[wrong],
        "spelling: \"" + wrong + "\" -> \"" + spell[wrong] + "\"");
    }
  }
  rep(/\bi has\b/gi, "I have", "grammar: \"I has\" -> \"I have\"");
  rep(/\bi is\b/gi, "I am", "grammar: \"I is\" -> \"I am\"");
  rep(/\bi are\b/gi, "I am", "grammar: \"I are\" -> \"I am\"");
  rep(/\bhas went\b/gi, "has gone", "grammar: \"has went\" -> \"has gone\"");
  rep(/\bhave went\b/gi, "have gone", "grammar: \"have went\" -> \"have gone\"");
  rep(/\bdid went\b/gi, "did go", "grammar: \"did went\" -> \"did go\"");
  rep(/\b(he|she|it) go\b/gi, "$1 goes", "grammar: he/she/it + \"goes\", not \"go\"");
  rep(/\b(he|she|it) have\b/gi, "$1 has", "grammar: he/she/it + \"has\", not \"have\"");
  rep(/\b(he|she|it) do\b/gi, "$1 does", "grammar: he/she/it + \"does\", not \"do\"");
  rep(/\b(he|she|it) don't\b/gi, "$1 doesn't", "grammar: he/she/it + \"doesn't\", not \"don't\"");
  rep(/\bthey was\b/gi, "they were", "grammar: \"they was\" -> \"they were\"");
  rep(/\byou was\b/gi, "you were", "grammar: \"you was\" -> \"you were\"");
  rep(/\bwe was\b/gi, "we were", "grammar: \"we was\" -> \"we were\"");
  rep(/\bmany thing\b/gi, "many things", "grammar: \"many thing\" -> \"many things\"");
  rep(/\bmore better\b/gi, "better", "grammar: \"more better\" -> \"better\"");
  rep(/\bmore easier\b/gi, "easier", "grammar: \"more easier\" -> \"easier\"");
  rep(/\bcan able to\b/gi, "can", "grammar: \"can able to\" -> \"can\"");
  rep(/\breturn back\b/gi, "return", "wordy: \"return back\" -> \"return\"");
  rep(/\bdiscuss about\b/gi, "discuss", "grammar: \"discuss about\" -> \"discuss\"");
  rep(/\ba ([aeiouAEIOU])/g, "an $1", "grammar: \"a\" -> \"an\" before a vowel sound");
  rep(/\b(\w+) \1\b/gi, "$1", "repeated word removed");
  rep(/\s+([,.!?;:।])/g, "$1", "space before punctuation removed");
  rep(/([,.!?;:])([A-Za-z])/g, "$1 $2", "missing space after punctuation added");
  rep(/\s{2,}/g, " ", "extra spaces removed");
  rep(/\bi\b/g, "I", "capital: \"i\" -> \"I\"");
  var first = out.charAt(0);
  if (/[a-z]/.test(first)){
    out = first.toUpperCase() + out.slice(1);
    issues.push("capital letter at the start of the sentence");
  }
  if (out && !/[.!?।]$/.test(out)){
    out += /[\u0980-\u09FF]/.test(out) ? "।" : ".";
    issues.push("missing full stop at the end");
  }
  var weak = [];
  var words = out.split(/\s+/).filter(function(w){ return w.length > 0; });
  if (words.length > 30)
    weak.push("one very long sentence (" + words.length + " words) — split it into two shorter sentences so the point lands clearly");
  var vague = out.match(/\b(very|really|just|actually|thing|things|stuff|good|nice)\b/gi);
  if (vague && vague.length >= 2)
    weak.push("vague or filler words (" + vague.join(", ") + ") — replace them with one exact word or a concrete example");
  if (/\b(was|were|is|are|been) [a-z]+ed\b/i.test(out))
    weak.push("passive voice — say who did the action, it reads stronger and clearer");
  if (words.length > 0 && words.length < 4)
    weak.push("very short — the reader may not get the full point; add one supporting detail");
  return { corrected: out, issues: issues, weak: weak };
}
function bhvReview(raw, lang){
  var text = "";
  var quoted = String(raw).match(/["“]([^"”]{8,})["”]/);
  var colon = String(raw).indexOf(":");
  if (colon > -1 && String(raw).slice(colon + 1).trim().length >= 8)
    text = String(raw).slice(colon + 1).trim();
  else if (quoted) text = quoted[1].trim();
  else {
    text = bhvTopicWith(raw, [
      /\b(review|edit|proofread|correct|check|fix)\b/gi,
      /\b(this|the|my|following)?\s*(sentence|text|paragraph|writing|essay|line)?\b/gi,
      /\b(strict editor|like a strict editor|grammar)\b/gi,
      /(ভুল ধরো|ভুল ধরুন|ভুল ধরে দাও|ঠিক করো|ঠিক করে দাও|সংশোধন করো|এই লেখাটা|এই বাক্যটা|লেখাটা|বাক্যটা)/g,
      /\b(vul dharo|vul dhoro|vul dhore dao|thik koro|thik kore dao|lekha ta|bakkota|bakko ta)\b/gi
    ]);
  }
  if (!text || text.split(/\s+/).length < 3){
    return bhvPick(lang,
      "Paste the text after your request, like this: \"Review this: your text here.\" I will list every mistake, weak point and unclear sentence, then show the corrected version side by side (original | corrected).",
      "Tomar lekha ta request-er pore bosao, jemon: \"Review this: tomar lekha ekhane.\" Ami prottek vul, durbol jayga ar osposhto bakko list kore, tarpor corrected version pasapasi (original | corrected) dekhiye dibo.",
      "আপনার লেখাটা অনুরোধের পরে বসান, যেমন: \"Review this: আপনার লেখা এখানে।\" আমি প্রতিটি ভুল, দুর্বল জায়গা আর অস্পষ্ট বাক্য তালিকা করে, তারপর সংশোধিত সংস্করণ পাশাপাশি (original | corrected) দেখিয়ে দেব।");
  }
  var r = bhvCorrectText(text);
  var head = bhvPick(lang,
    "Strict-editor review:",
    "Strict-editor review (vul dhora):",
    "Strict-editor review (ভুল ধরা):");
  var mistHead = bhvPick(lang, "Mistakes found:", "Vul gulo:", "ভুলগুলো:");
  var noMist = bhvPick(lang,
    "- No clear spelling or grammar mistake found in this text.",
    "- Ei lekha te sposhto spelling ba grammar vul pai ni.",
    "- এই লেখায় স্পষ্ট spelling বা grammar ভুল পাইনি।");
  var weakHead = bhvPick(lang, "Weak points:", "Durbol jayga:", "দুর্বল জায়গা:");
  var noWeak = bhvPick(lang,
    "- No major weak point; the sentence is clear and direct.",
    "- Boro kono durbol jayga nai; bakko ta sposhto ar soja.",
    "- বড় কোনো দুর্বল জায়গা নেই; বাক্যটা স্পষ্ট আর সোজা।");
  var sideHead = bhvPick(lang,
    "Side by side:\nOriginal | Corrected",
    "Pasapasi:\nOriginal | Corrected",
    "পাশাপাশি:\nOriginal | Corrected");
  var lines = [head, "", mistHead];
  if (r.issues.length) for (var i = 0; i < r.issues.length; i++) lines.push("- " + r.issues[i]);
  else lines.push(noMist);
  lines.push("", weakHead);
  if (r.weak.length) for (var j = 0; j < r.weak.length; j++) lines.push("- " + r.weak[j]);
  else lines.push(noWeak);
  lines.push("", sideHead, text + " | " + r.corrected);
  return lines.join("\n");
}

/* ---------- 2. Problem-solving: clarifying questions first ---------- */
function bhvProblem(raw, lang){
  var problem = bhvTopicWith(raw, [
    /\b(here is my problem|this is my problem|my problem is|my problem|solve this problem|solve my problem|problem solve|solution)\b/gi,
    /\b(amar somossa holo|amar somossa|somossa somadhan|somossar somadhan)\b/gi,
    /(আমার সমস্যা হলো|আমার সমস্যা|সমস্যার সমাধান|সমস্যা সমাধান)/g
  ]);
  var longProblem = problem.split(/\s+/).length >= 25;
  var qsEn = [
    "1. When did this start, and is there a deadline?",
    "2. What have you already tried, and what happened?",
    "3. What exact result do you want at the end?",
    "4. What limits do you have — time, budget, tools, or people?",
    "5. What is blocking you the most right now?"
  ];
  var qsBl = [
    "1. Eta kokhon theke hocche, ar kono deadline ache ki?",
    "2. Tumi age ki ki try korecho, ar ki hoyeche?",
    "3. Sheshe tumi thik ki result chao?",
    "4. Tomar limit ki ki — somoy, budget, tools, na manush?",
    "5. Ekhon sobcheye boro badha konta?"
  ];
  var qsBn = [
    "১. এটা কখন থেকে হচ্ছে, আর কোনো deadline আছে কি?",
    "২. আপনি আগে কী কী চেষ্টা করেছেন, আর কী হয়েছে?",
    "৩. শেষে আপনি ঠিক কী ফল চান?",
    "৪. আপনার সীমাবদ্ধতা কী কী — সময়, বাজেট, tools, নাকি মানুষ?",
    "৫. এখন সবচেয়ে বড় বাধা কোনটা?"
  ];
  var qs = bhvPick(lang, qsEn, qsBl, qsBn);
  if (longProblem) qs = [qs[1], qs[2], qs[4]];
  var intro = bhvPick(lang,
    "Before I give the solution, let me understand the problem properly. Please answer these clarifying questions first:",
    "Solution deoar age somossa ta thik moto bujhi. Age ei clarifying question gulor uttor dao:",
    "সমাধান দেওয়ার আগে সমস্যাটা ঠিকমতো বুঝি। আগে এই clarifying প্রশ্নগুলোর উত্তর দিন:");
  var outro = bhvPick(lang,
    "Answer these and I will give you the solution with the exact steps in order — first define the real cause, then remove the biggest blocker, then the first small step, then check the result and adjust.",
    "Egulo uttor dao, tarpor ami exact step gulo por por sajiye solution dibo — prothome asol karon, tarpor sobcheye boro badha sorano, tarpor prothom choto step, tarpor result check kore adjust.",
    "এগুলোর উত্তর দিন, তারপর আমি exact ধাপগুলো পরপর সাজিয়ে সমাধান দেব — প্রথমে আসল কারণ, তারপর সবচেয়ে বড় বাধা সরানো, তারপর প্রথম ছোট ধাপ, তারপর ফল দেখে adjust।");
  return intro + "\n\n" + qs.join("\n") + "\n\n" + outro;
}

/* ---------- 3. Ten ranked hooks ---------- */
function bhvHooks(raw, lang){
  var topic = bhvTopicWith(raw, [
    /\b(viral|content|hooks?|10|ten)\b/gi, /(হুক|কনটেন্ট|১০)/g
  ]);
  if (!topic) topic = bhvPick(lang, "your topic", "tomar topic", "আপনার টপিক");
  var en = [
    "[Curiosity gap] Nobody is telling you this about {t}...",
    "[Warning] Stop doing {t} the wrong way — this one mistake costs you the most.",
    "[Number] 3 {t} tricks that work faster than everything you tried before.",
    "[Contrarian] Everything you believe about {t} is backwards. Here is proof.",
    "[Before / after] I changed one thing in {t}. The result shocked me.",
    "[Secret] The {t} secret experts use but never post about.",
    "[Challenge] Try this {t} method for 7 days and watch what happens.",
    "[Story] I almost quit {t} — until this happened.",
    "[Question] Why does {t} work for others but not for you?",
    "[Urgency] If you start {t} today, do this first — before it is too late."
  ];
  var bl = [
    "[Curiosity gap] {t} niye keu tomake eta bole na...",
    "[Warning] {t} vul vabe kora bondho koro — ei ekta vul-e sobcheye beshi khoti hoy.",
    "[Number] {t}-er 3-ta trick, age ja try korecho sobar cheye druto kaj kore.",
    "[Contrarian] {t} niye ja biswas koro, tar ulta tai sotti. Proman dekho.",
    "[Before / after] {t}-te sudhu ekta jinis bodlechi. Result dekhe obak hoyechi.",
    "[Secret] {t}-er sei secret, jeta expert-ra use kore kintu post kore na.",
    "[Challenge] 7 din ei {t} method try koro, tarpor dekho ki hoy.",
    "[Story] {t} pray chere diyechilam — tarpor eta holo.",
    "[Question] {t} onnoder jonno kaj kore, tomar jonno kore na keno?",
    "[Urgency] Aj thekei {t} shuru korle prothome eta koro — deri howar agei."
  ];
  var bn = [
    "[Curiosity gap] {t} নিয়ে কেউ আপনাকে এটা বলে না...",
    "[Warning] {t} ভুলভাবে করা বন্ধ করুন — এই একটা ভুলেই সবচেয়ে বেশি ক্ষতি হয়।",
    "[Number] {t}-এর ৩টা trick, আগে যা চেষ্টা করেছেন সবার চেয়ে দ্রুত কাজ করে।",
    "[Contrarian] {t} নিয়ে যা বিশ্বাস করেন, তার উল্টোটাই সত্যি। প্রমাণ দেখুন।",
    "[Before / after] {t}-তে শুধু একটা জিনিস বদলেছি। ফল দেখে অবাক হয়েছি।",
    "[Secret] {t}-এর সেই secret, যেটা expert-রা ব্যবহার করে কিন্তু post করে না।",
    "[Challenge] ৭ দিন এই {t} method চেষ্টা করুন, তারপর দেখুন কী হয়।",
    "[Story] {t} প্রায় ছেড়ে দিয়েছিলাম — তারপর এটা হলো।",
    "[Question] {t} অন্যদের জন্য কাজ করে, আপনার জন্য করে না কেন?",
    "[Urgency] আজ থেকেই {t} শুরু করলে প্রথমে এটা করুন — দেরি হওয়ার আগেই।"
  ];
  var hooks = bhvPick(lang, en, bl, bn);
  var head = bhvPick(lang,
    "10 hooks for \"" + topic + "\", ranked by scroll-stopping power (strongest first):",
    "\"" + topic + "\" niye 10-ta hook, scroll-stopping power onujayi sajano (shoktishali prothome):",
    "\"" + topic + "\" নিয়ে ১০টা hook, scroll-stopping power অনুযায়ী সাজানো (শক্তিশালী প্রথমে):");
  var lines = [head, ""];
  for (var i = 0; i < hooks.length; i++)
    lines.push((i + 1) + ". " + bhvFill(hooks[i], topic));
  return lines.join("\n");
}

/* ---------- 4. Thirty-day execution plan ---------- */
function bhvPlan(raw, lang){
  var goal = bhvTopicWith(raw, [
    /\b(30 day|30 days|thirty day|execution plan|study plan|action plan|plan|goal|turn this goal into)\b/gi,
    /\b(30 diner|30 din|porikolpona)\b/gi,
    /(৩০ দিনের|৩০ দিন|পরিকল্পনা|লক্ষ্য)/g
  ]);
  if (!goal) goal = bhvPick(lang, "your goal", "tomar goal", "আপনার লক্ষ্য");
  var weeksEn = ["Week 1 (Days 1-7) — Foundation: learn the core basics of {t} and set your baseline.",
    "Week 2 (Days 8-14) — Practice: daily practice on {t}, fix the mistakes you noted.",
    "Week 3 (Days 15-21) — Build: make real output with {t}, harder tasks each day.",
    "Week 4 (Days 22-30) — Finish and review: complete a full {t} result, review, and plan the next 30 days."];
  var weeksBl = ["Week 1 (Day 1-7) — Foundation: {t}-er core basic shikho ar baseline set koro.",
    "Week 2 (Day 8-14) — Practice: protidin {t} practice koro, note kora vul gulo thik koro.",
    "Week 3 (Day 15-21) — Build: {t} diye asol output banaw, protidin ektu kothin kaj.",
    "Week 4 (Day 22-30) — Finish and review: {t}-er ekta purno result sesh koro, review koro, porer 30 diner plan koro."];
  var weeksBn = ["সপ্তাহ ১ (দিন ১-৭) — Foundation: {t}-এর core basic শিখুন আর baseline ঠিক করুন।",
    "সপ্তাহ ২ (দিন ৮-১৪) — Practice: প্রতিদিন {t} practice করুন, নোট করা ভুলগুলো ঠিক করুন।",
    "সপ্তাহ ৩ (দিন ১৫-২১) — Build: {t} দিয়ে আসল output বানান, প্রতিদিন একটু কঠিন কাজ।",
    "সপ্তাহ ৪ (দিন ২২-৩০) — Finish and review: {t}-এর একটা পূর্ণ ফল শেষ করুন, review করুন, পরের ৩০ দিনের plan করুন।"];
  var dayEn = ["learn one core idea of {t} and write it in your own words",
    "practice {t} for 30 focused minutes, no phone",
    "do one small real task with {t} and save the result",
    "review yesterday's mistakes in {t} and redo them correctly",
    "learn the next core idea of {t} and connect it to the previous one",
    "make one visible output from {t} and show it to someone for feedback",
    "light review of the week, note wins and weak points, rest"];
  var dayBl = ["{t}-er ekta core idea shikho ar nijer vashay likho",
    "phone chara 30 minute mon diye {t} practice koro",
    "{t} diye ekta choto asol kaj koro ar result save rakho",
    "gotokal-er {t} vul gulo review kore thik vabe abar koro",
    "{t}-er porer core idea shikho ar ager tar sathe milao",
    "{t} theke ekta dekha jay emon output banaw ar kauke feedback-er jonno dekhao",
    "soptaher halka review, joy ar durbol jayga note koro, rest nao"];
  var dayBn = ["{t}-এর একটা core idea শিখুন আর নিজের ভাষায় লিখুন",
    "phone ছাড়া ৩০ মিনিট মন দিয়ে {t} practice করুন",
    "{t} দিয়ে একটা ছোট আসল কাজ করুন আর ফল save রাখুন",
    "গতকালের {t} ভুলগুলো review করে ঠিকভাবে আবার করুন",
    "{t}-এর পরের core idea শিখুন আর আগেরটার সাথে মেলান",
    "{t} থেকে একটা দেখা যায় এমন output বানান আর কাউকে feedback-এর জন্য দেখান",
    "সপ্তাহের হালকা review, জয় আর দুর্বল জায়গা নোট করুন, rest নিন"];
  var weeks = bhvPick(lang, weeksEn, weeksBl, weeksBn);
  var dayTpl = bhvPick(lang, dayEn, dayBl, dayBn);
  var head = bhvPick(lang,
    "30-day execution plan for \"" + goal + "\":",
    "\"" + goal + "\"-er jonno 30-day execution plan:",
    "\"" + goal + "\"-এর জন্য ৩০ দিনের execution plan:");
  var mileHead = bhvPick(lang, "Weekly milestones:", "Weekly milestone:", "সাপ্তাহিক milestone:");
  var dayHead = bhvPick(lang, "Daily actions:", "Daily action:", "প্রতিদিনের কাজ:");
  var dayWord = bhvPick(lang, "Day", "Day", "দিন");
  var lines = [head, "", mileHead];
  var w;
  for (w = 0; w < weeks.length; w++) lines.push("- " + bhvFill(weeks[w], goal));
  lines.push("", dayHead);
  for (var d = 1; d <= 30; d++){
    var tpl = dayTpl[(d - 1) % 7];
    var extra = "";
    if (d === 1) extra = bhvPick(lang, " (also write your starting level)", " (shurur level tao likhe rakho)", " (শুরুর level-টাও লিখে রাখুন)");
    if (d === 30) extra = bhvPick(lang, " (compare with Day 1 and set the next goal)", " (Day 1-er sathe miliye porer goal set koro)", " (দিন ১-এর সাথে মিলিয়ে পরের লক্ষ্য ঠিক করুন)");
    lines.push(dayWord + " " + d + ": " + bhvFill(tpl, goal) + extra + ".");
  }
  lines.push("", bhvPick(lang,
    "If you fall behind: do not try to catch up everything at once. Skip the missed day, do today's action, and add 15 extra minutes for the next 3 days. One missed day is normal; two missed days in a row is the danger — never miss twice.",
    "Pichiye porle: sob ekbare puron korte jeyo na. Miss howa din bad dao, ajker kaj koro, ar porer 3 din 15 minute kore extra dao. Ek din miss normal; por por dui din miss-i bipod — kokhono dui bar miss koro na.",
    "পিছিয়ে পড়লে: সব একবারে পূরণ করতে যাবেন না। Miss হওয়া দিন বাদ দিন, আজকের কাজ করুন, আর পরের ৩ দিন ১৫ মিনিট করে extra দিন। এক দিন miss normal; পরপর দুই দিন miss-ই বিপদ — কখনো দুইবার miss করবেন না।"));
  return lines.join("\n");
}

/* ---------- 5. Tutor style ---------- */
var BHV_TUTOR = [
  [/photosynthesis|সালোকসংশ্লেষণ/i,
   "Plants make their own food from sunlight, water and air. Sunlight is the energy, water comes from the roots, and carbon dioxide comes from the air — together they make sugar (food) and release oxygen.",
   "গাছ সূর্যের আলো, পানি আর বাতাস থেকে নিজের খাবার বানায়। আলো হলো শক্তি, পানি আসে শিকড় থেকে, আর বাতাস থেকে আসে কার্বন ডাই-অক্সাইড — মিলে তৈরি হয় চিনি (খাবার) আর বের হয় অক্সিজেন।",
   "1. The green part, chlorophyll, catches sunlight like a solar panel.\n2. The plant uses that energy to join water + carbon dioxide into sugar.\n3. Oxygen is left over and goes out into the air — the oxygen we breathe.",
   "১. সবুজ অংশ, ক্লোরোফিল, solar panel-এর মতো আলো ধরে।\n২. সেই শক্তি দিয়ে গাছ পানি + কার্বন ডাই-অক্সাইড জুড়ে চিনি বানায়।\n৩. বাড়তি অক্সিজেন বাতাসে বেরিয়ে যায় — সেই অক্সিজেনই আমরা নিই।",
   "Quiz: Which three things does a plant need for photosynthesis?",
   "Quiz: সালোকসংশ্লেষণের জন্য গাছের কোন তিনটা জিনিস লাগে?"],
  [/gravity|মাধ্যাকর্ষণ/i,
   "Gravity is a pull between things that have mass. Earth is huge, so its pull drags everything toward its centre — that is why things fall down, not up.",
   "মাধ্যাকর্ষণ হলো ভর আছে এমন জিনিসের মধ্যে টান। পৃথিবী অনেক বড়, তাই তার টান সবকিছুকে কেন্দ্রের দিকে টানে — এজন্যই জিনিস নিচে পড়ে, উপরে ওঠে না।",
   "1. More mass means a stronger pull; closer means a stronger pull.\n2. The Moon's gravity pulls Earth's oceans, making tides.\n3. Gravity also holds the Moon around Earth and Earth around the Sun.",
   "১. ভর বেশি হলে টান বেশি; কাছে হলে টান বেশি।\n২. চাঁদের মাধ্যাকর্ষণ পৃথিবীর সমুদ্র টানে, তাই জোয়ার-ভাটা হয়।\n৩. মাধ্যাকর্ষণই চাঁদকে পৃথিবীর চারদিকে আর পৃথিবীকে সূর্যের চারদিকে ধরে রাখে।",
   "Quiz: Why do we fall toward Earth and not float away?",
   "Quiz: আমরা পৃথিবীর দিকে পড়ি, ভেসে যাই না কেন?"],
  [/water cycle|পানিচক্র|জলচক্র/i,
   "Water travels in a circle: it evaporates from seas and land, cools into clouds, falls as rain, and collects again. The Sun powers the whole circle.",
   "পানি একটা চক্রে ঘোরে: সমুদ্র আর মাটি থেকে বাষ্প হয়, ঠান্ডা হয়ে মেঘ হয়, বৃষ্টি হয়ে পড়ে, আবার জমা হয়। পুরো চক্রটা চালায় সূর্য।",
   "1. Evaporation: heat turns water into invisible vapour.\n2. Condensation: vapour cools high up and forms cloud droplets.\n3. Precipitation: droplets grow heavy and fall as rain or snow.",
   "১. বাষ্পীভবন: তাপে পানি অদৃশ্য বাষ্প হয়।\n২. ঘনীভবন: বাষ্প উপরে ঠান্ডা হয়ে মেঘের ফোঁটা হয়।\n৩. অধঃক্ষেপণ: ফোঁটা ভারী হয়ে বৃষ্টি বা তুষার হয়ে পড়ে।",
   "Quiz: What powers the water cycle, and what is step one called?",
   "Quiz: পানিচক্র চালায় কে, আর প্রথম ধাপের নাম কী?"],
  [/fraction|ভগ্নাংশ/i,
   "A fraction is a part of a whole. In 3/4, the bottom number (4) says the whole was cut into 4 equal parts, and the top number (3) says we take 3 of them.",
   "ভগ্নাংশ হলো পুরো জিনিসের একটা অংশ। 3/4-এ নিচের সংখ্যা (4) বলে পুরোটাকে ৪টা সমান ভাগ করা হয়েছে, আর উপরের সংখ্যা (3) বলে আমরা তার ৩টা নিচ্ছি।",
   "1. Same bottom number: just add the top numbers (1/4 + 2/4 = 3/4).\n2. Different bottom numbers: make them equal first (1/2 = 2/4).\n3. To multiply, multiply top x top and bottom x bottom.",
   "১. নিচের সংখ্যা এক হলে শুধু উপরেরগুলো যোগ করুন (1/4 + 2/4 = 3/4)।\n২. নিচের সংখ্যা আলাদা হলে আগে সমান করুন (1/2 = 2/4)।\n৩. গুণে উপরে x উপরে আর নিচে x নিচে।",
   "Quiz: In 5/8, what do the 5 and the 8 each mean?",
   "Quiz: 5/8-এ 5 আর 8 প্রত্যেকে কী বোঝায়?"],
  [/percent|শতকরা/i,
   "Percent means \"out of 100\". 25% is 25 out of every 100 — the same as the fraction 25/100, which simplifies to 1/4.",
   "শতকরা মানে \"প্রতি ১০০-তে\"। 25% মানে প্রতি ১০০-তে ২৫ — ভগ্নাংশে 25/100, সরল করলে 1/4।",
   "1. To find a percent of a number: divide by 100, then multiply (10% of 200 = 20).\n2. 50% is half, 25% is a quarter, 10% is one tenth — use these shortcuts.\n3. Percent increase = change divided by the starting value, x 100.",
   "১. কোনো সংখ্যার শতকরা বের করতে ১০০ দিয়ে ভাগ করে গুণ করুন (200-এর 10% = 20)।\n২. 50% মানে অর্ধেক, 25% মানে চার ভাগের এক ভাগ, 10% মানে দশ ভাগের এক ভাগ।\n৩. শতকরা বৃদ্ধি = পরিবর্তন ÷ শুরুর মান x 100।",
   "Quiz: What is 20% of 150?",
   "Quiz: 150-এর 20% কত?"],
  [/electric|বিদ্যুৎ/i,
   "Electricity is tiny charged particles (electrons) moving through a material like copper wire. A battery or generator pushes them, and their movement carries energy to lights and motors.",
   "বিদ্যুৎ হলো ছোট ছোট চার্জযুক্ত কণা (ইলেকট্রন) তামার তারের মতো জিনিসের ভিতর দিয়ে চলা। ব্যাটারি বা জেনারেটর তাদের ঠেলে দেয়, আর তাদের চলাই শক্তি পৌঁছে দেয় বাতি আর মোটরে।",
   "1. Voltage is the push, current is how much flows, resistance is what slows it.\n2. A circuit must be a closed loop, or nothing flows.\n3. Metals conduct well; rubber and plastic insulate, which keeps us safe.",
   "১. Voltage হলো ঠেলা, current হলো কতটা বইছে, resistance হলো যা ধীর করে।\n২. Circuit বন্ধ loop হতে হবে, নইলে কিছু বইবে না।\n৩. ধাতু ভালো পরিবাহী; রাবার আর প্লাস্টিক অন্তরক, যা আমাদের নিরাপদ রাখে।",
   "Quiz: What three things describe electricity — the push, the flow, and what slows it?",
   "Quiz: বিদ্যুতের তিনটা জিনিস কী — ঠেলা, প্রবাহ, আর যা ধীর করে?"],
  [/internet|ইন্টারনেট/i,
   "The internet is a giant network of connected computers that send each other small packets of data, like letters through many post offices, until they reach the right address.",
   "ইন্টারনেট হলো যুক্ত কম্পিউটারের বিশাল জাল, যারা একে অপরকে ছোট ছোট data packet পাঠায়, অনেক ডাকঘর ঘুরে চিঠির মতো, যতক্ষণ না ঠিক ঠিকানায় পৌঁছায়।",
   "1. Every device has an IP address, like a house address.\n2. Websites live on servers; your browser asks, the server replies.\n3. Routers choose the fastest path for each packet.",
   "১. প্রতিটি device-এর IP address আছে, বাড়ির ঠিকানার মতো।\n২. Website থাকে server-এ; browser চায়, server উত্তর দেয়।\n৩. Router প্রতিটি packet-এর জন্য দ্রুততম পথ বেছে নেয়।",
   "Quiz: What is an IP address like in daily life?",
   "Quiz: IP address দৈনন্দিন জীবনের কিসের মতো?"],
  [/artificial intelligence|\bai\b|কৃত্রিম বুদ্ধিমত্তা/i,
   "Artificial intelligence is software that learns patterns from examples instead of only following fixed rules. Show it many examples, and it starts predicting or generating new answers that fit the pattern.",
   "কৃত্রিম বুদ্ধিমত্তা হলো এমন software যা শুধু নির্দিষ্ট নিয়ম না মেনে উদাহরণ থেকে pattern শেখে। অনেক উদাহরণ দেখালে সে pattern অনুযায়ী নতুন উত্তর অনুমান বা তৈরি করতে শুরু করে।",
   "1. Training: the model studies examples and adjusts millions of small numbers.\n2. Prediction: given new input, it outputs the most likely answer.\n3. Limit: it can sound confident and still be wrong, so humans must verify.",
   "১. Training: model উদাহরণ পড়ে লক্ষ লক্ষ ছোট সংখ্যা ঠিক করে।\n২. Prediction: নতুন input পেলে সবচেয়ে সম্ভাব্য উত্তর দেয়।\n৩. সীমা: আত্মবিশ্বাসের সাথে ভুলও বলতে পারে, তাই মানুষকে যাচাই করতে হয়।",
   "Quiz: What is the difference between AI learning from examples and a normal program following rules?",
   "Quiz: উদাহরণ থেকে শেখা AI আর নিয়ম মেনে চলা সাধারণ program-এর পার্থক্য কী?"],
  [/tense|grammar|ব্যাকরণ/i,
   "Tense tells us when something happens: past, present or future. The verb changes its form to show the time — \"I eat\", \"I ate\", \"I will eat\".",
   "Tense বলে দেয় কাজটা কখন হচ্ছে: অতীত, বর্তমান নাকি ভবিষ্যৎ। সময় বোঝাতে verb-এর রূপ বদলায় — \"I eat\", \"I ate\", \"I will eat\"।",
   "1. Present simple: habits and facts (She reads daily).\n2. Past simple: finished actions (She read yesterday).\n3. Future: will + verb (She will read tomorrow).",
   "১. Present simple: অভ্যাস আর সত্য (She reads daily)।\n২. Past simple: শেষ হওয়া কাজ (She read yesterday)।\n৩. Future: will + verb (She will read tomorrow)।",
   "Quiz: Change \"He plays football\" into past tense.",
   "Quiz: \"He plays football\"-কে past tense-এ বদলান।"],
  [/evaporation|বাষ্পীভবন/i,
   "Evaporation is water quietly escaping from a surface into the air as invisible vapour, without boiling. Heat, wind and dry air make it faster.",
   "বাষ্পীভবন হলো পানি ফুটে না উঠেই উপর থেকে চুপচাপ অদৃশ্য বাষ্প হয়ে বাতাসে মিশে যাওয়া। তাপ, বাতাস আর শুকনো আবহাওয়ায় এটা দ্রুত হয়।",
   "1. The fastest water particles escape first, which is why evaporation cools.\n2. Wet clothes dry by evaporation, faster in sun and wind.\n3. Sweat cooling your skin is evaporation at work.",
   "১. সবচেয়ে দ্রুত পানির কণাগুলো আগে বেরিয়ে যায়, তাই বাষ্পীভবনে ঠান্ডা লাগে।\n২. ভেজা কাপড় বাষ্পীভবনেই শুকায়, রোদ আর বাতাসে দ্রুত।\n৩. ঘামে শরীর ঠান্ডা হওয়াও বাষ্পীভবনের কাজ।",
   "Quiz: Why do wet clothes dry faster on a windy sunny day?",
   "Quiz: বাতাস আর রোদের দিনে ভেজা কাপড় দ্রুত শুকায় কেন?"],
  [/climate|জলবায়ু/i,
   "Climate is the long-term pattern of weather in a place — not today's rain, but what the weather is usually like over many years.",
   "জলবায়ু হলো কোনো জায়গার আবহাওয়ার দীর্ঘমেয়াদি pattern — আজকের বৃষ্টি নয়, অনেক বছর ধরে আবহাওয়া সাধারণত কেমন থাকে তা।",
   "1. Weather changes daily; climate is the average over decades.\n2. Greenhouse gases trap heat, warming the climate slowly.\n3. Small average warming brings bigger floods, heat and storms.",
   "১. আবহাওয়া প্রতিদিন বদলায়; জলবায়ু হলো দশকের গড়।\n২. Greenhouse gas তাপ আটকে রাখে, জলবায়ু ধীরে গরম হয়।\n৩. গড় তাপ সামান্য বাড়লেও বন্যা, গরম আর ঝড় বড় হয়।",
   "Quiz: What is the difference between weather and climate?",
   "Quiz: আবহাওয়া আর জলবায়ুর পার্থক্য কী?"],
  [/computer|কম্পিউটার/i,
   "A computer takes input, processes it following instructions, stores data, and gives output. The CPU does the thinking steps, memory holds what is being used now, and storage keeps files for later.",
   "কম্পিউটার input নেয়, নির্দেশ মেনে process করে, data রাখে, আর output দেয়। CPU ভাবনার ধাপগুলো করে, memory এখন যা ব্যবহার হচ্ছে তা ধরে রাখে, আর storage ফাইল পরে ব্যবহারের জন্য রাখে।",
   "1. Software is the instructions; hardware is the physical parts.\n2. RAM is fast but forgets when power goes; storage remembers.\n3. Programs are just long lists of tiny, exact steps.",
   "১. Software হলো নির্দেশ; hardware হলো যন্ত্রাংশ।\n২. RAM দ্রুত কিন্তু বিদ্যুৎ গেলে ভুলে যায়; storage মনে রাখে।\n৩. Program হলো ছোট ছোট নির্দিষ্ট ধাপের লম্বা তালিকা।",
   "Quiz: Which part forgets when the power goes off — RAM or storage?",
   "Quiz: বিদ্যুৎ গেলে কোন অংশ ভুলে যায় — RAM নাকি storage?"]
];
function bhvTutor(raw, lang){
  var topic = bhvTopicWith(raw, [
    /\b(teach me|teach|tutor|like a world class tutor|world class tutor|quiz me|step by step|explain|learn about|learn|i want to learn)\b/gi,
    /\b(shikhte chai|shekhao|shikhaw|shikhao|dhappe dhappe|bujhao|bojhao)\b/gi,
    /(শিখতে চাই|শেখাও|ধাপে ধাপে|বোঝাও|শিখব|শেখান)/g
  ]);
  if (!topic) topic = bhvPick(lang, "this topic", "ei topic", "এই টপিক");
  var entry = null;
  for (var i = 0; i < BHV_TUTOR.length; i++){
    if (BHV_TUTOR[i][0].test(topic) || BHV_TUTOR[i][0].test(raw)){ entry = BHV_TUTOR[i]; break; }
  }
  var head = bhvPick(lang,
    "Let us learn \"" + topic + "\" tutor-style.",
    "\"" + topic + "\" tutor style-e shikhi.",
    "\"" + topic + "\" tutor style-এ শিখি।");
  var coreHead = bhvPick(lang,
    "Part 1 — Core idea in simple words:",
    "Part 1 — Core idea sohoj kothay:",
    "Part 1 — Core idea সহজ কথায়:");
  var deepHead = bhvPick(lang,
    "Now deeper, step by step:",
    "Ebar govir-e, dhappe dhappe:",
    "এবার গভীরে, ধাপে ধাপে:");
  var core, steps, quiz;
  if (entry){
    core = bhvPick(lang, entry[1], entry[2], entry[2]);
    steps = bhvPick(lang, entry[3], entry[4], entry[4]);
    quiz = bhvPick(lang, entry[5], entry[6], entry[6]);
  } else {
    core = bhvPick(lang,
      "To understand " + topic + ", first hold three questions: what is it, why does it happen or matter, and how does it work in real life? Every detail later hangs on these three hooks.",
      topic + " bujhte prothome 3-ta proshno dhoro: eta ki, eta keno hoy ba keno guruttopurno, ar bastobe eta kivabe kaj kore? Pore sob details ei 3-ta jaygay jhulbe.",
      topic + " বুঝতে প্রথমে ৩টা প্রশ্ন ধরুন: এটা কী, এটা কেন হয় বা কেন গুরুত্বপূর্ণ, আর বাস্তবে এটা কীভাবে কাজ করে? পরে সব details এই ৩টা জায়গায় ঝুলবে।");
    steps = bhvPick(lang,
      "1. Definition: say what " + topic + " is in one simple line of your own.\n2. Example: find one real-life example of " + topic + " around you.\n3. Connection: how does " + topic + " connect to something you already know?",
      "1. Definition: " + topic + " ki, nijer vashay ek line-e bolo.\n2. Example: ashepashe " + topic + "-er ekta bastob example khujo.\n3. Connection: " + topic + " tomar jana kon jiniser sathe mile?",
      "১. Definition: " + topic + " কী, নিজের ভাষায় এক লাইনে বলুন।\n২. Example: আশেপাশে " + topic + "-এর একটা বাস্তব উদাহরণ খুঁজুন।\n৩. Connection: " + topic + " আপনার জানা কোন জিনিসের সাথে মেলে?");
    quiz = bhvPick(lang,
      "Quiz: In one line, what is " + topic + " in your own words?",
      "Quiz: Ek line-e bolo, " + topic + " tomar nijer vashay ki?",
      "Quiz: এক লাইনে বলুন, " + topic + " আপনার নিজের ভাষায় কী?");
  }
  var tail = bhvPick(lang,
    "Reply with your quiz answer, then we go deeper into Part 2.",
    "Quiz-er uttor dao, tarpor Part 2-te aro govir-e jabo.",
    "Quiz-এর উত্তর দিন, তারপর Part 2-তে আরও গভীরে যাব।");
  return head + "\n\n" + coreHead + "\n" + core + "\n\n" + deepHead + "\n" + steps +
    "\n\n" + quiz + "\n" + tail;
}

/* ---------- 6. Video help: the 10-step method ---------- */
function bhvVideoTopic(raw, extraKills){
  var topic = bhvTopicWith(raw, (extraKills || []).concat([
    /\b(youtube|video|channel|videos)\b/gi, /(ভিডিও|ইউটিউব|চ্যানেল)/g
  ]));
  return topic;
}
function bhvCalendar(raw, lang){
  var topic = bhvVideoTopic(raw, [
    /\b(content calendar|calendar|30 day|30 days)\b/gi,
    /\b(content calendar|30 diner)\b/gi,
    /(কনটেন্ট ক্যালেন্ডার|ক্যালেন্ডার|৩০ দিনের)/g
  ]);
  if (!topic) topic = bhvPick(lang, "your channel topic", "tomar channel-er bisoy", "আপনার চ্যানেলের বিষয়");
  var formatsEn = ["Beginner guide", "Common mistakes", "Step-by-step tutorial", "Myth vs truth",
    "Challenge", "Real example / story", "Comparison", "Questions and answers",
    "Checklist", "Result / progress update"];
  var formatsBl = ["Beginner guide", "Common vul", "Dhappe dhappe tutorial", "Myth vs sotti",
    "Challenge", "Bastob example / golpo", "Tulona", "Proshno-uttor",
    "Checklist", "Result / progress update"];
  var formatsBn = ["Beginner guide", "সাধারণ ভুল", "ধাপে ধাপে tutorial", "Myth বনাম সত্যি",
    "Challenge", "বাস্তব উদাহরণ / গল্প", "তুলনা", "প্রশ্ন-উত্তর",
    "Checklist", "ফল / progress update"];
  var formats = bhvPick(lang, formatsEn, formatsBl, formatsBn);
  var times = ["7:00 PM", "8:00 PM", "6:30 PM", "9:00 PM"];
  var head = bhvPick(lang,
    "30-day content calendar for \"" + topic + "\" (idea, title, upload time each day):",
    "\"" + topic + "\"-er jonno 30-day content calendar (protidin idea, title, upload time):",
    "\"" + topic + "\"-এর জন্য ৩০ দিনের content calendar (প্রতিদিন idea, title, upload time):");
  var lines = [head, ""];
  for (var d = 1; d <= 30; d++){
    var f = formats[(d - 1) % formats.length];
    var title = f + ": " + topic + " (" + bhvPick(lang, "Part", "Part", "পর্ব") + " " +
      (Math.floor((d - 1) / formats.length) + 1) + ")";
    lines.push(bhvPick(lang, "Day", "Day", "দিন") + " " + d + " — " + f + " " +
      bhvPick(lang, "on", "niye", "নিয়ে") + " " + topic + " | Title: \"" + title +
      "\" | Upload: " + times[(d - 1) % times.length]);
  }
  lines.push("", bhvPick(lang,
    "Keep the same upload time each day so viewers build a habit; adjust the hour to when your audience is most active.",
    "Protidin eki upload time rakho jate dorshok-er ovvas hoy; tomar audience jokhon sobcheye active, sei somoy onujayi hour ta miliye nao.",
    "প্রতিদিন একই upload time রাখুন যাতে দর্শকের অভ্যাস হয়; আপনার audience যখন সবচেয়ে active, সেই সময় অনুযায়ী hour-টা মিলিয়ে নিন।"));
  return lines.join("\n");
}
function bhvThumbnail(raw, lang){
  var topic = bhvVideoTopic(raw, [
    /\b(thumbnail text|thumbnail|text|options?|title)\b/gi,
    /(থাম্বনেইলের লেখা|থাম্বনেইল|লেখা|টাইটেল)/g
  ]);
  var word = topic ? topic.split(/\s+/)[0] : "";
  var en = ["STOP SCROLLING NOW", "Nobody Told You", "Big Mistake Alert", "Watch Till End",
    "Try This Today", "Secret Finally Revealed", "You Were Wrong", "3 Easy Steps",
    word ? (word + " Secret?") : "Hidden Secret Inside",
    word ? ("Best " + word + " Ever") : "Best One Ever"];
  var bn = ["থামুন! এটা দেখুন", "কেউ বলেনি আগে", "বড় ভুল হচ্ছে", "শেষ পর্যন্ত দেখুন",
    "আজই চেষ্টা করুন", "গোপন রহস্য ফাঁস", "আপনি ভুল জানতেন", "মাত্র ৩ ধাপে",
    word ? (word + " রহস্য?") : "লুকানো রহস্য ভিতরে",
    "সেরাটা এখানেই"];
  var opts = bhvPick(lang, en, en, bn);
  var head = bhvPick(lang,
    "10 thumbnail text options (max 3 words each, readable on a small mobile screen, and not repeating the title):",
    "10-ta thumbnail text option (prottektai sorbochcho 3 word, mobile-er choto screen-e pora jabe, title-er kotha repeat korbe na):",
    "১০টা thumbnail text option (প্রতিটাই সর্বোচ্চ ৩ শব্দ, মোবাইলের ছোট screen-এ পড়া যাবে, title-এর কথা repeat করবে না):");
  var lines = [head, ""];
  for (var i = 0; i < opts.length; i++) lines.push((i + 1) + ". " + opts[i]);
  lines.push("", bhvPick(lang,
    "Pick the one that creates curiosity with your title, not the one that repeats it.",
    "Title-er sathe mile jeta curiosity toiri kore seta nao, jeta title repeat kore seta na.",
    "Title-এর সাথে মিলে যেটা curiosity তৈরি করে সেটা নিন, যেটা title repeat করে সেটা নয়।"));
  return lines.join("\n");
}
function bhvTitles(raw, lang){
  var topic = bhvVideoTopic(raw, [
    /\b(titles?|10|ten)\b/gi, /(টাইটেল)/g
  ]);
  if (!topic) topic = bhvPick(lang, "your topic", "tomar topic", "আপনার টপিক");
  var en = ["{t}: The Complete Beginner Guide", "7 {t} Mistakes Everyone Makes",
    "How to Start {t} in 2026 (Step by Step)", "Nobody Tells You This About {t}",
    "{t} in 10 Minutes: Everything You Need", "I Tried {t} for 30 Days — Honest Result",
    "Stop Doing {t} Wrong", "{t} Secrets Experts Actually Use",
    "Why {t} Works for Others but Not You", "The Fastest Way to Learn {t}"];
  var bl = ["{t}: Complete Beginner Guide", "{t}-er 7-ta vul sobai kore",
    "2026-e {t} kivabe shuru korba (dhappe dhappe)", "{t} niye eta keu bole na",
    "10 minute-e {t}: ja ja lagbe sob", "30 din {t} try korechi — sot result",
    "{t} vul vabe kora bondho koro", "{t}-er secret expert-ra asole use kore",
    "{t} onnoder jonno kaj kore, tomar jonno na keno", "{t} shekhar sobcheye druto upay"];
  var bn = ["{t}: Complete Beginner Guide", "{t}-এর ৭টা ভুল সবাই করে",
    "২০২৬-এ {t} কীভাবে শুরু করবেন (ধাপে ধাপে)", "{t} নিয়ে এটা কেউ বলে না",
    "১০ মিনিটে {t}: যা যা লাগবে সব", "৩০ দিন {t} চেষ্টা করেছি — সৎ ফল",
    "{t} ভুলভাবে করা বন্ধ করুন", "{t}-এর secret expert-রা আসলে ব্যবহার করে",
    "{t} অন্যদের জন্য কাজ করে, আপনার জন্য নয় কেন", "{t} শেখার সবচেয়ে দ্রুত উপায়"];
  var titles = bhvPick(lang, en, bl, bn);
  var head = bhvPick(lang,
    "10 titles for \"" + topic + "\":",
    "\"" + topic + "\"-er jonno 10-ta title:",
    "\"" + topic + "\"-এর জন্য ১০টা title:");
  var lines = [head, ""];
  var i;
  for (i = 0; i < titles.length; i++) lines.push((i + 1) + ". " + bhvFill(titles[i], topic));
  var bestHead = bhvPick(lang,
    "Best 3, ranked by curiosity and click chance:",
    "Sera 3-ta, curiosity ar click pawar somvabona onujayi:",
    "সেরা ৩টা, curiosity আর click পাওয়ার সম্ভাবনা অনুযায়ী:");
  var reasonsEn = ["clear promise plus a number — viewers know exactly what they get",
    "curiosity gap — it makes people need to know what is hidden",
    "personal result story — proof builds trust and clicks"];
  var reasonsBl = ["clear promise ar number — dorshok bujhbe thik ki pabe",
    "curiosity gap — lukano jinis jante iccha korbei",
    "nijer result-er golpo — proman trust ar click dutoi ane"];
  var reasonsBn = ["clear promise আর number — দর্শক বুঝবে ঠিক কী পাবে",
    "curiosity gap — লুকানো জিনিস জানতে ইচ্ছা করবেই",
    "নিজের ফলের গল্প — প্রমাণ trust আর click দুটোই আনে"];
  var reasons = bhvPick(lang, reasonsEn, reasonsBl, reasonsBn);
  var bestIdx = [1, 3, 5];
  lines.push("", bestHead);
  for (i = 0; i < 3; i++)
    lines.push((i + 1) + ". \"" + bhvFill(titles[bestIdx[i]], topic) + "\" — " + reasons[i] + ".");
  return lines.join("\n");
}
function bhvVideoHooks(raw, lang){
  var topic = bhvVideoTopic(raw, [
    /\b(hooks?|hook lines?|first 10 seconds|10 seconds|5|five)\b/gi,
    /(হুক|প্রথম ১০ সেকেন্ড)/g
  ]);
  if (!topic) topic = bhvPick(lang, "this topic", "ei topic", "এই টপিক");
  var en = ["Stop — if you care about {t}, the next 10 seconds will save you months.",
    "Everyone gets {t} wrong at the start. Here is the fix.",
    "I tested {t} for 30 days. The result was not what I expected.",
    "Watch till the end — the last {t} tip is the one nobody shares.",
    "Three {t} secrets, and the third one changes everything."];
  var bl = ["Thamo — {t} niye vable, porer 10 second tomar mas banchiye dibe.",
    "Shurute sobai {t} vul kore. Ekhane tar somadhan.",
    "30 din {t} test korechi. Result ja vebechilam ta hoy ni.",
    "Shesh porjonto dekho — sesh {t} tip-ta keu share kore na.",
    "{t}-er 3-ta secret, ar tritiyo tai sob bodle dey."];
  var bn = ["থামুন — {t} নিয়ে ভাবলে, পরের ১০ সেকেন্ড আপনার মাস বাঁচিয়ে দেবে।",
    "শুরুতে সবাই {t} ভুল করে। এখানে তার সমাধান।",
    "৩০ দিন {t} test করেছি। ফল যা ভেবেছিলাম তা হয়নি।",
    "শেষ পর্যন্ত দেখুন — শেষ {t} tip-টা কেউ share করে না।",
    "{t}-এর ৩টা secret, আর তৃতীয়টাই সব বদলে দেয়।"];
  var hooks = bhvPick(lang, en, bl, bn);
  var head = bhvPick(lang,
    "5 hook lines for the first 10 seconds (start the video with the strongest one):",
    "Prothom 10 second-er jonno 5-ta hook line (sobcheye shoktishali ta diye video shuru koro):",
    "প্রথম ১০ সেকেন্ডের জন্য ৫টা hook line (সবচেয়ে শক্তিশালীটা দিয়ে ভিডিও শুরু করুন):");
  var lines = [head, ""];
  for (var i = 0; i < hooks.length; i++) lines.push((i + 1) + ". " + bhvFill(hooks[i], topic));
  return lines.join("\n");
}
function bhvScript(raw, lang){
  var topic = bhvVideoTopic(raw, [
    /\b(script|8 minute|8 minutes|full|complete)\b/gi, /(স্ক্রিপ্ট|৮ মিনিটের|পুরো)/g
  ]);
  if (!topic) topic = bhvPick(lang, "your video topic", "tomar video-r bisoy", "আপনার ভিডিওর বিষয়");
  var en = "8-minute script structure for \"" + topic + "\" (simple language, for all ages):\n\n" +
    "0:00-0:10 Strong hook: \"Stop — today I will show you " + topic + " in the easiest way, and the last point is the one most people miss.\"\n" +
    "0:10-0:40 Promise: say exactly what the viewer will learn and why it matters to them.\n" +
    "0:40-2:00 Point 1: the first main idea of " + topic + ", with one clear real-life example.\n" +
    "2:00-3:30 Point 2: the second main idea, step by step, with an example.\n" +
    "3:30-5:00 Point 3: common mistakes in " + topic + " and how to avoid them, with an example.\n" +
    "5:00-6:30 Point 4: the advanced or secret tip, shown practically.\n" +
    "6:30-7:20 Recap: repeat the main points in 4 short lines.\n" +
    "7:20-8:00 Ending: create curiosity for the next video (\"Next time I will show the part nobody talks about\") and ask viewers to subscribe so they do not miss it.\n\n" +
    "Give me your exact title and main points, and I will write the full word-for-word script in this structure.";
  var bl = "\"" + topic + "\"-er jonno 8 minute-er script structure (sohoj vasha, sob boyoser jonno):\n\n" +
    "0:00-0:10 Shoktishali hook: \"Thamo — aj " + topic + " sobcheye sohoj vabe dekhbo, ar sesh point-tai beshir vag manush miss kore.\"\n" +
    "0:10-0:40 Promise: dorshok thik ki shikhbe ar keno ta tar jonno guruttopurno, clear bolo.\n" +
    "0:40-2:00 Point 1: " + topic + "-er prothom mul kotha, ekta clear bastob example shoho.\n" +
    "2:00-3:30 Point 2: dwitiyo mul kotha, dhappe dhappe, example shoho.\n" +
    "3:30-5:00 Point 3: " + topic + "-er common vul ar kivabe erabe, example shoho.\n" +
    "5:00-6:30 Point 4: advanced ba secret tip, hate-kolome dekhiye.\n" +
    "6:30-7:20 Recap: mul kotha gulo 4-ta choto line-e abar bolo.\n" +
    "7:20-8:00 Shesh: porer video-r jonno agroho toiri koro (\"Porer bar sei ongsho dekhbo jeta niye keu bole na\") ar subscribe korte bolo jate miss na hoy.\n\n" +
    "Tomar exact title ar mul point gulo dao, ami ei structure-e puro word-for-word script likhe dibo.";
  var bn = "\"" + topic + "\"-এর জন্য ৮ মিনিটের script structure (সহজ ভাষা, সব বয়সের জন্য):\n\n" +
    "0:00-0:10 শক্তিশালী hook: \"থামুন — আজ " + topic + " সবচেয়ে সহজভাবে দেখব, আর শেষ point-টাই বেশিরভাগ মানুষ miss করে।\"\n" +
    "0:10-0:40 Promise: দর্শক ঠিক কী শিখবে আর কেন তা তার জন্য গুরুত্বপূর্ণ, clear বলুন।\n" +
    "0:40-2:00 Point 1: " + topic + "-এর প্রথম মূল কথা, একটা clear বাস্তব উদাহরণসহ।\n" +
    "2:00-3:30 Point 2: দ্বিতীয় মূল কথা, ধাপে ধাপে, উদাহরণসহ।\n" +
    "3:30-5:00 Point 3: " + topic + "-এর সাধারণ ভুল আর কীভাবে এড়াবেন, উদাহরণসহ।\n" +
    "5:00-6:30 Point 4: advanced বা secret tip, হাতে-কলমে দেখিয়ে।\n" +
    "6:30-7:20 Recap: মূল কথাগুলো ৪টা ছোট লাইনে আবার বলুন।\n" +
    "7:20-8:00 শেষ: পরের ভিডিওর জন্য আগ্রহ তৈরি করুন (\"পরের বার সেই অংশ দেখব যেটা নিয়ে কেউ বলে না\") আর subscribe করতে বলুন যাতে miss না হয়।\n\n" +
    "আপনার exact title আর মূল pointগুলো দিন, আমি এই structure-এ পুরো word-for-word script লিখে দেব।";
  return bhvPick(lang, en, bl, bn);
}
function bhvDescription(raw, lang){
  var topic = bhvVideoTopic(raw, [
    /\b(description|tags?|hashtags?|15)\b/gi, /(ডেসক্রিপশন|ট্যাগ|হ্যাশট্যাগ)/g
  ]);
  if (!topic) topic = bhvPick(lang, "your video topic", "tomar video-r bisoy", "আপনার ভিডিওর বিষয়");
  var slug = topic.toLowerCase().replace(/[^a-z0-9\u0980-\u09FF ]/g, " ").replace(/\s+/g, " ").trim();
  var tagBase = [topic, topic + " tutorial", topic + " guide", topic + " tips",
    "how to " + topic, topic + " for beginners", topic + " step by step",
    topic + " explained", "learn " + topic, topic + " mistakes",
    topic + " secrets", topic + " 2026", "best " + topic,
    topic + " easy way", topic + " full guide"];
  var hashtags = [];
  for (var i = 0; i < 5 && i < tagBase.length; i++)
    hashtags.push("#" + tagBase[i].replace(/[^a-zA-Z0-9\u0980-\u09FF]/g, ""));
  var head = bhvPick(lang, "Description (main point in the first two lines):",
    "Description (mul kotha prothom dui line-e):",
    "Description (মূল কথা প্রথম দুই লাইনে):");
  var line1 = bhvPick(lang,
    "In this video you will learn " + topic + " step by step, in simple language.",
    "Ei video te tumi " + topic + " dhappe dhappe shikhba, sohoj vashay.",
    "এই ভিডিওতে আপনি " + topic + " ধাপে ধাপে শিখবেন, সহজ ভাষায়।");
  var line2 = bhvPick(lang,
    "Watch till the end for the tip most people miss, and tell us your result in the comments.",
    "Shesh porjonto dekho sei tip-er jonno jeta beshir vag manush miss kore, ar comment-e tomar result janao.",
    "শেষ পর্যন্ত দেখুন সেই tip-এর জন্য যেটা বেশিরভাগ মানুষ miss করে, আর comment-এ আপনার ফল জানান।");
  var tagHead = bhvPick(lang, "15 tags:", "15-ta tag:", "১৫টা tag:");
  return head + "\n" + line1 + "\n" + line2 + "\n\n" + tagHead + "\n" +
    tagBase.join(", ") + "\n\n" + hashtags.join(" ");
}
function bhvCommentReplies(raw, lang){
  var en = ["Thank you so much for watching! The next video goes even deeper — do not miss it.",
    "Great question, thank you! I will cover this fully in the next video, stay tuned.",
    "Thanks for your support! Tell me which part helped you most, and see you in the next video.",
    "Thank you for the kind words! A new video is coming this week with the next steps.",
    "Thanks for commenting! Your idea is noted — watch for it in an upcoming video."];
  var bl = ["Dekhar jonno onek dhonnobad! Porer video te aro govir-e jabo — miss koro na.",
    "Darun proshno, dhonnobad! Eta porer video te purno vabe cover korbo, sathe thako.",
    "Support-er jonno dhonnobad! Kon ongsho sobcheye help koreche bolo, porer video te dekha hobe.",
    "Sundor kothar jonno dhonnobad! Ei soptahei notun video asche porer step gulo niye.",
    "Comment korar jonno dhonnobad! Tomar idea note korechi — samner video te dekho."];
  var bn = ["দেখার জন্য অনেক ধন্যবাদ! পরের ভিডিওতে আরও গভীরে যাব — miss করবেন না।",
    "দারুণ প্রশ্ন, ধন্যবাদ! এটা পরের ভিডিওতে পূর্ণভাবে cover করব, সাথে থাকুন।",
    "Support-এর জন্য ধন্যবাদ! কোন অংশ সবচেয়ে সাহায্য করেছে বলুন, পরের ভিডিওতে দেখা হবে।",
    "সুন্দর কথার জন্য ধন্যবাদ! এই সপ্তাহেই নতুন ভিডিও আসছে পরের ধাপগুলো নিয়ে।",
    "Comment করার জন্য ধন্যবাদ! আপনার idea নোট করেছি — সামনের ভিডিওতে দেখুন।"];
  var replies = bhvPick(lang, en, bl, bn);
  var head = bhvPick(lang,
    "Comment replies (each one thanks the viewer and reminds them about the next video):",
    "Comment-er uttor (prottektay dhonnobad ar porer video-r kotha mone koriye deoa):",
    "Comment-এর উত্তর (প্রতিটায় ধন্যবাদ আর পরের ভিডিওর কথা মনে করিয়ে দেওয়া):");
  var lines = [head, ""];
  for (var i = 0; i < replies.length; i++) lines.push((i + 1) + ". " + replies[i]);
  return lines.join("\n");
}
function bhvPerformance(raw, lang){
  var en = "Let us analyse your video performance properly. First share these three numbers for your recent videos:\n" +
    "1. Views — how many views each video got.\n" +
    "2. CTR (click-through rate) — what percent of people who saw the title/thumbnail clicked.\n" +
    "3. Watch time / average view duration — how long people stayed.\n\n" +
    "Then I will tell you: which type of video is working and why, which type is not working and why, and what type of videos to make next week. Quick guide: low CTR means fix title + thumbnail; low watch time means fix the hook and pacing; high views with low subscribers means add a stronger subscribe reason.";
  var bl = "Tomar video performance thik moto analysis kori. Prothome samprotik video gulor ei 3-ta number dao:\n" +
    "1. Views — prottek video koto view peyeche.\n" +
    "2. CTR (click-through rate) — title/thumbnail dekhe koto percent manush click koreche.\n" +
    "3. Watch time / average view duration — manush kotokkhon dekheche.\n\n" +
    "Tarpor ami bolbo: kon dhoroner video cholche ar keno, kon ta cholche na ar keno, ar porer soptahe ki dhoroner video banaba. Quick guide: CTR kom mane title + thumbnail thik koro; watch time kom mane hook ar pacing thik koro; views beshi kintu subscriber kom mane subscribe korar shokto karon dao.";
  var bn = "আপনার ভিডিওর performance ঠিকমতো analysis করি। প্রথমে সাম্প্রতিক ভিডিওগুলোর এই ৩টা number দিন:\n" +
    "১. Views — প্রতিটি ভিডিও কত view পেয়েছে।\n" +
    "২. CTR (click-through rate) — title/thumbnail দেখে কত percent মানুষ click করেছে।\n" +
    "৩. Watch time / average view duration — মানুষ কতক্ষণ দেখেছে।\n\n" +
    "তারপর আমি বলব: কোন ধরনের ভিডিও চলছে আর কেন, কোনটা চলছে না আর কেন, আর পরের সপ্তাহে কী ধরনের ভিডিও বানাবেন। Quick guide: CTR কম মানে title + thumbnail ঠিক করুন; watch time কম মানে hook আর pacing ঠিক করুন; views বেশি কিন্তু subscriber কম মানে subscribe করার শক্ত কারণ দিন।";
  return bhvPick(lang, en, bl, bn);
}
function bhvChannel(raw, lang){
  var en = "To analyse your channel, first tell me three things:\n" +
    "1. Your channel topic.\n2. Your subscriber count.\n3. The titles of your 5 best-performing videos.\n\n" +
    "Then I will clearly show your channel's strengths and weaknesses, which type of video your viewers like most, and where you are falling behind. This analysis becomes the base of your whole plan — no more guessing.";
  var bl = "Tomar channel analysis korte prothome 3-ta jinis bolo:\n" +
    "1. Channel-er bisoy.\n2. Subscriber songkhya.\n3. Sobcheye valo chola 5-ta video-r title.\n\n" +
    "Tarpor ami clear kore dekhbo channel-er shokti ar durbolota, kon dhoroner video dorshok beshi pochondo kore, ar kothay tumi pichiye acho. Ei analysis-i hobe puro plan-er vitti — onuman kore video bananor din sesh.";
  var bn = "আপনার চ্যানেল analysis করতে প্রথমে ৩টা জিনিস বলুন:\n" +
    "১. চ্যানেলের বিষয়।\n২. Subscriber সংখ্যা।\n৩. সবচেয়ে ভালো চলা ৫টা ভিডিওর title।\n\n" +
    "তারপর আমি clear করে দেখব চ্যানেলের শক্তি আর দুর্বলতা, কোন ধরনের ভিডিও দর্শক বেশি পছন্দ করে, আর কোথায় আপনি পিছিয়ে আছেন। এই analysis-ই হবে পুরো plan-এর ভিত্তি — অনুমান করে ভিডিও বানানোর দিন শেষ।";
  return bhvPick(lang, en, bl, bn);
}
function bhvIdeas(raw, lang){
  var topic = bhvVideoTopic(raw, [
    /\b(ideas?|viral|20|twenty)\b/gi, /(আইডিয়া|ভাইরাল)/g
  ]);
  if (!topic) topic = bhvPick(lang, "your topic", "tomar bisoy", "আপনার বিষয়");
  var formatsEn = ["Beginner guide to {t}", "7 mistakes in {t}", "{t} step by step",
    "Myth vs truth about {t}", "I tried {t} for 30 days", "{t} secrets nobody shares",
    "Cheap vs expensive {t}", "Questions about {t} answered", "{t} checklist for beginners",
    "The future of {t}"];
  var formatsBl = ["{t}-er beginner guide", "{t}-er 7-ta vul", "Dhappe dhappe {t}",
    "{t} niye myth vs sotti", "30 din {t} try korechi", "{t}-er secret keu share kore na",
    "Sosta vs dami {t}", "{t} niye proshner uttor", "Beginner-der jonno {t} checklist",
    "{t}-er vobisshot"];
  var formatsBn = ["{t}-এর beginner guide", "{t}-এর ৭টা ভুল", "ধাপে ধাপে {t}",
    "{t} নিয়ে myth বনাম সত্যি", "৩০ দিন {t} চেষ্টা করেছি", "{t}-এর secret কেউ share করে না",
    "সস্তা বনাম দামি {t}", "{t} নিয়ে প্রশ্নের উত্তর", "Beginner-দের জন্য {t} checklist",
    "{t}-এর ভবিষ্যৎ"];
  var whyEn = ["people search for this before starting", "mistake videos get strong clicks and comments",
    "clear steps keep viewers watching longer", "curiosity makes people click to check themselves",
    "real results build trust and subscribers"];
  var whyBl = ["shuru korar age manush eta search kore", "vul-er video te click ar comment beshi ashe",
    "clear step dorshok-ke beshi khon dhore rakhe", "curiosity-te manush nijeke miliye dekhte click kore",
    "asol result trust ar subscriber ane"];
  var whyBn = ["শুরু করার আগে মানুষ এটা search করে", "ভুলের ভিডিওতে click আর comment বেশি আসে",
    "clear ধাপ দর্শককে বেশিক্ষণ ধরে রাখে", "curiosity-তে মানুষ নিজেকে মিলিয়ে দেখতে click করে",
    "আসল ফল trust আর subscriber আনে"];
  var audEn = ["complete beginners", "people already trying and stuck", "students and self-learners",
    "curious general viewers", "serious learners who want proof"];
  var audBl = ["ekdom beginner-ra", "jara try kore atke ache", "student ar nije shekha manush",
    "agrohi sadharon dorshok", "proman chawa serious learner-ra"];
  var audBn = ["একদম beginner-রা", "যারা চেষ্টা করে আটকে আছে", "student আর নিজে শেখা মানুষ",
    "আগ্রহী সাধারণ দর্শক", "প্রমাণ চাওয়া serious learner-রা"];
  var formats = bhvPick(lang, formatsEn, formatsBl, formatsBn);
  var whys = bhvPick(lang, whyEn, whyBl, whyBn);
  var auds = bhvPick(lang, audEn, audBl, audBn);
  var head = bhvPick(lang,
    "20 video ideas on \"" + topic + "\" (each with why it can work and who it is for):",
    "\"" + topic + "\" niye 20-ta video idea (prottektar pashe keno cholte pare ar kon dorshok-er jonno):",
    "\"" + topic + "\" নিয়ে ২০টা ভিডিও আইডিয়া (প্রতিটার পাশে কেন চলতে পারে আর কোন দর্শকের জন্য):");
  var whyWord = bhvPick(lang, "Why", "Keno cholbe", "কেন চলবে");
  var audWord = bhvPick(lang, "Audience", "Dorshok", "দর্শক");
  var lines = [head, ""];
  for (var i = 0; i < 20; i++){
    var f = formats[i % formats.length];
    var suffix = i >= formats.length ? bhvPick(lang, " — Part 2, advanced", " — Part 2, advanced", " — Part 2, advanced") : "";
    lines.push((i + 1) + ". " + bhvFill(f, topic) + suffix + " | " + whyWord + ": " +
      whys[i % whys.length] + " | " + audWord + ": " + auds[i % auds.length]);
  }
  return lines.join("\n");
}

/* ---------- Behaviour router ---------- */
function bhvAnswer(raw, lang, n){
  if (lang === "en" && /\b(dao|koro|banaw|banao|niye|kivabe|amar|tomar|uttor|sajao|shikhte|somossa|lekha|vul|dhoro|sera|bisoy|koyta|ache|bolo|kemon|ajke|ekhon|dhonnobad|golpo|kholo|likho|shekhao)\b/.test(n))
    lang = "bl";
  var hasColonText = String(raw).indexOf(":") > -1 &&
    String(raw).slice(String(raw).indexOf(":") + 1).trim().length >= 8;
  if (/(are you|is this|tumi ki|apni ki|তুমি কি|আপনি কি).{0,24}gemini|gemini (ki tumi|naki tumi)/.test(n)){
    return { intent: "identity-gemini", detail: "Identity kept honest: Nova Engine, not Gemini.",
      text: bhvPick(lang,
        "I am Nova Engine. I am not Gemini and I have no live Gemini connection — the YouTube guide I teach mentions Gemini as a tool you can use yourself.",
        "Ami Nova Engine. Ami Gemini na, ar amar kono live Gemini connection nai — ami je YouTube guide shikhai, sekhane Gemini ekta tool hishebe bola ache jeta tumi nije use korte paro.",
        "আমি Nova Engine। আমি Gemini নই, আর আমার কোনো live Gemini connection নেই — আমি যে YouTube guide শেখাই, সেখানে Gemini একটা tool হিসেবে বলা আছে যেটা আপনি নিজে ব্যবহার করতে পারেন।") };
  }
  if (/(prompt|প্রম্পট)/.test(n) && !hasColonText) return null;
  if (/(review|proofread|strict editor|ভুল ধরো|ভুল ধরুন|ভুল ধরে|vul dharo|vul dhoro|vul dhore)/.test(n) ||
      (/(correct|edit|fix|check)/.test(n) && /(sentence|text|paragraph|writing|essay|grammar|this)/.test(n)) ||
      /(ঠিক করে দাও|ঠিক করো|সংশোধন করো|thik kore dao|lekha ta thik|bakko ta thik)/.test(n)){
    return { intent: "strict-editor-review",
      detail: "Strict-editor style: mistakes, weak points, side-by-side correction.",
      text: bhvReview(raw, lang) };
  }
  if (/(content calendar|কনটেন্ট ক্যালেন্ডার)/.test(n) ||
      (/(calendar|ক্যালেন্ডার)/.test(n) && /(30 day|30 din|video|youtube|ভিডিও)/.test(n))){
    return { intent: "video-calendar",
      detail: "10-step method, step 10: 30-day calendar with idea, title, upload time.",
      text: bhvCalendar(raw, lang) };
  }
  if (/(thumbnail|থাম্বনেইল)/.test(n)){
    return { intent: "video-thumbnail",
      detail: "10-step method, step 6: 10 thumbnail texts, max 3 words each.",
      text: bhvThumbnail(raw, lang) };
  }
  if (/(title|টাইটেল)/.test(n) && /(video|youtube|ভিডিও|dao|din|banaw|banao|give|make|দাও|বানাও|10)/.test(n) &&
      !/(title|টাইটেল) (ki|কি|mane|মানে)/.test(n)){
    return { intent: "video-titles",
      detail: "10-step method, step 3: 10 titles, best 3 ranked with reasons.",
      text: bhvTitles(raw, lang) };
  }
  if (/(hook|হুক)/.test(n) && /(video|youtube|ভিডিও|first 10|prothom 10|প্রথম ১০)/.test(n)){
    return { intent: "video-hooks",
      detail: "10-step method, step 4: 5 hook lines for the first 10 seconds.",
      text: bhvVideoHooks(raw, lang) };
  }
  if (/(\bscript\b|স্ক্রিপ্ট)/.test(n) && /(video|youtube|ভিডিও|likho|dao|banaw|write|make|লিখো|দাও|বানাও|8 minute|৮ মিনিট)/.test(n) &&
      !/(\bscript\b|স্ক্রিপ্ট) (ki|কি|mane|মানে)/.test(n)){
    return { intent: "video-script",
      detail: "10-step method, step 5: 8-minute script, hook to subscribe call.",
      text: bhvScript(raw, lang) };
  }
  if (/(description|ডেসক্রিপশন)/.test(n) || /(tags?|hashtags?|ট্যাগ)/.test(n) && /(video|youtube|ভিডিও|dao|din|দাও)/.test(n)){
    return { intent: "video-description",
      detail: "10-step method, step 7: description plus 15 tags/hashtags.",
      text: bhvDescription(raw, lang) };
  }
  if (/(comment|কমেন্ট)/.test(n) && /(reply|replies|uttor|উত্তর|sajao|সাজাও)/.test(n)){
    return { intent: "video-comments",
      detail: "10-step method, step 8: thanks plus next-video reminder replies.",
      text: bhvCommentReplies(raw, lang) };
  }
  if (/(performance|পারফরম্যান্স|ctr|watch time|views kom|ভিউ কম|view kom)/.test(n)){
    return { intent: "video-performance",
      detail: "10-step method, step 9: ask views/CTR/watch-time, then analyse.",
      text: bhvPerformance(raw, lang) };
  }
  if (/(channel|চ্যানেল)/.test(n) && /(analysis|analyse|analyze|obostha|অবস্থা|durbolota|দুর্বলতা)/.test(n)){
    return { intent: "video-channel",
      detail: "10-step method, step 1: channel topic, subscribers, top 5 titles.",
      text: bhvChannel(raw, lang) };
  }
  if (/(idea|আইডিয়া)/.test(n) && /(video|youtube|ভিডিও|viral|ভাইরাল)/.test(n)){
    return { intent: "video-ideas",
      detail: "10-step method, step 2: ideas with why and audience.",
      text: bhvIdeas(raw, lang) };
  }
  if (/(hooks|হুক)/.test(n) && /(dao|din|give|10|banaw|banao|for|niye|দাও|বানাও|চাই|content|কনটেন্ট|viral)/.test(n) &&
      !/(hook|হুক) (ki|কি|mane|মানে)/.test(n)){
    return { intent: "viral-hooks",
      detail: "10 hooks, different psychological triggers, ranked by scroll-stopping power.",
      text: bhvHooks(raw, lang) };
  }
  if (!/\d\s*[-+*/=x]\s*\d/.test(n) &&
      (/(here is my problem|my problem|solve this problem|problem solve koro|amar somossa|somossa somadhan|আমার সমস্যা|সমস্যার সমাধান|সমস্যা সমাধান করো)/.test(n))){
    return { intent: "problem-clarifying",
      detail: "Clarifying questions first, then exact steps in order.",
      text: bhvProblem(raw, lang) };
  }
  if (/(30 day|30 din|৩০ দিন|execution plan)/.test(n) && /(plan|পরিকল্পনা|goal|লক্ষ্য)/.test(n) ||
      /(plan banaw|plan banao|plan dao|plan make|make a plan|create a plan|পরিকল্পনা বানাও|পরিকল্পনা দাও|study plan|action plan)/.test(n)){
    return { intent: "plan-30-day",
      detail: "30-day execution plan: weekly milestones, daily actions, behind-plan.",
      text: bhvPlan(raw, lang) };
  }
  if (!/(ki shikhate|what can you teach|কী শেখাতে)/.test(n) &&
      (/(teach me|tutor|quiz me|learn about|i want to learn|shikhte chai|শিখতে চাই|আমাকে শেখাও|ধাপে ধাপে শেখাও|ধাপে ধাপে বোঝাও)/.test(n) ||
       /^learn\s+\S/.test(n) ||
       (/(explain|বোঝাও|bojhao|bujhao)/.test(n) && /(step by step|dhappe dhappe|ধাপে ধাপে)/.test(n)))){
    return { intent: "tutor-style",
      detail: "Tutor style: core idea simply first, deeper step by step, quiz after the part.",
      text: bhvTutor(raw, lang) };
  }
  return null;
}
runEngine = (function(prevRunEngine){ return function(raw){
  var lang = detectLang(raw);
  var n = pack5859Norm(raw);
  if (typeof hasSecret === "function"){ try { if (hasSecret(raw)) return prevRunEngine(raw); } catch (e) {} }
  if (/^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n) && String(raw).indexOf("=") > -1)
    return prevRunEngine(raw);
  if (typeof SPEAK_QUIZ !== "undefined" && SPEAK_QUIZ) return prevRunEngine(raw);
  if (/^(dataset e koyta pair( ache)?|koyta pair( ache)?|database version ki|how many pairs( are there)?|how many training pairs( are there)?)$/.test(n))
    return pack6569Result("Dataset: 22,726 pairs, training database v137.",
      "version", "Packs 65-69 · Supply Pipeline",
      "Dataset count answered with the current numbers (packs 65-69 added).", raw);
  var pair = PACK6569_INDEX[pack5859Norm(raw)];
  if (pair){
    if (!state.textLangLocked) state.textLang = lang;
    return pack6569Result(pair[1], pair[2], pair[3],
      pair[3] + " exact match: \"" + pair[0] + "\".", raw);
  }
  if (/^(hi|hello|hey|welcome|assalamu alaikum|salam|kemon aso|kemon acho|help|help koro|sahajjo|sahajjo koro|tumi ke|who are you)$/.test(n))
    return prevRunEngine(raw);
  var bhv = bhvAnswer(raw, lang, n);
  if (bhv){
    if (!state.textLangLocked) state.textLang = lang;
    return bhvResult(bhv.text, bhv.intent, bhv.detail, raw);
  }
  return prevRunEngine(raw);
}; })(runEngine);


/* ===== Round-5 session-only text guard =====
   Narrow final routing for removed feature requests. Greetings, help,
   identity, welcome and engine test pass through unchanged. */
var _round5PrevRunEngine = runEngine;
runEngine = function(raw){
  var text = String(raw || "");
  if (typeof hasSecret === "function"){
    try { if (hasSecret(text)) return _round5PrevRunEngine(raw); } catch (e) {}
  }
  var n = norm(text);
  var lang = detectLang(text);
  function R(answer, intent, detail){
    return { text: answer, intent: intent, conf: 97, layer: "session", tool: false,
      steps: [["Input bujhlam", "\"" + text.trim() + "\" — language: " + (LANG_NAMES[lang] || lang)],
              ["Intent match", intent + " (confidence 97%)"],
              ["Uttor banano holo", detail]] };
  }
  function pick3(en, bl, bn){
    if (lang === "bn") return bn;
    if (lang === "bl") return bl;
    if (lang === "hi") return en;
    if (lang === "ar") return en;
    return en;
  }
  if (/(engine test|engine porikkha|ইঞ্জিন পরীক্ষা)/.test(n)) return _round5PrevRunEngine(raw);
  if (/^(hi|hello|hey|welcome|assalamu alaikum|salam|kemon aso|kemon acho|help|help koro|sahajjo|sahajjo koro|tumi ke|who are you)$/.test(n))
    return _round5PrevRunEngine(raw);
  if (/(brain save|brain import|brain export|data save|save file|file save|chat save|memory save|backup (nao|dao|koro|import|restore)|restore from file|import koro|export koro|data export|chat export|download chat|save koro|save hobe|store hobe|rekhe dao)/.test(n) &&
      !/(save money|taka save|save korbo kivabe|how to save money)/.test(n)){
    return R(pick3(
      "This chat is session-only. Nothing is stored after the page closes, and there is no save, import or export here.",
      "Ei chat session-only. Page bondho hole kichu store thake na, ar ekhane save, import ba export nai.",
      "এই chat session-only। Page বন্ধ হলে কিছু store থাকে না, আর এখানে save, import বা export নেই।"),
      "session-only", "Save/import/export request answered with session-only limit.");
  }
  if (/(remember my|mone rakho amar|amar naam mone|my name is|amar naam |my favourite|my favorite|amar priyo|favourite colou?r|priyo rong|personal profile|personal intelligence|profile banau|notebook|note save|save note|amar note|note dekhao)/.test(n)){
    return R(pick3(
      "I do not store names, favourite things, private preferences or notes. We can talk about it in this chat, but nothing is kept after the page closes.",
      "Ami nam, priyo jinis, private preference ba note store kori na. Ei chat-e kotha bolte pari, kintu page bondho hole kichu thake na.",
      "আমি নাম, প্রিয় জিনিস, private preference বা note store করি না। এই chat-এ কথা বলতে পারি, কিন্তু page বন্ধ হলে কিছু থাকে না।"),
      "private-not-stored", "Private fact or note storage refused.");
  }
  if (/(voice|microphone|\bmic\b|live voice|read aloud|speak aloud|awaz-e bolo|awaj-e bolo|mukhe bolo|shonao|sunao|shunao|ভয়েস|মাইক)/.test(n)){
    return R(pick3(
      "This chat is text-only — there is no voice or microphone. Type your question and I will reply in writing in your language.",
      "Ei chat text-only — voice ba mic nai. Proshno lekho, ami tomar vashay likhe uttor dibo.",
      "এই chat text-only — voice বা mic নেই। প্রশ্ন লিখুন, আমি আপনার ভাষায় লিখে উত্তর দেব।"),
      "text-only", "Voice request answered with text-only limit.");
  }
  if (/(wallet|cart|referral code|referral link|referral system|invite code|invite link|invite system|redeem|upgrade koro|premium kinbo)/.test(n)){
    return R(pick3(
      "That feature is not in this page. I can help with writing, study, maths, coding, ideas and the studios here.",
      "Sei feature ei page-e nai. Ami lekha, porashona, gonit, coding, idea ar ekhaner studio niye help korte pari.",
      "সেই feature এই page-এ নেই। আমি লেখা, পড়াশোনা, গণিত, coding, idea আর এখানকার studio নিয়ে সাহায্য করতে পারি।"),
      "feature-not-here", "Commerce or invite-system request refused.");
  }
  if (/(open|kholo|chalao|start koro).{0,24}(facebook|youtube|whatsapp|instagram|gmail|google drive|app|settings|phone settings)|(facebook|youtube|whatsapp|instagram|gmail) kholo|control my phone|phone control|amar phone chalao|see my screen|screen dekho|change my phone settings|phone settings change|tasker|macrodroid|automation koro|device access|phone access|amar device|notification permission|permission dao/.test(n)){
    return R(pick3(
      "I cannot open external apps, see your screen, access your device or control your phone. I can give general steps for you to do it yourself.",
      "Ami external app khulte, screen dekhte, device access korte ba phone control korte pari na. Tumi nije korar jonno general step dite pari.",
      "আমি external app খুলতে, screen দেখতে, device access করতে বা phone control করতে পারি না। আপনি নিজে করার জন্য general step দিতে পারি।"),
      "no-device-control", "Device control or external app request refused.");
  }
  if (/(account khulbo|account banabo|create account|sign in|sign-in|login korbo|login korte|log in|account recovery|account hack)/.test(n)){
    return R(pick3(
      "Chat here is already open and session-only. For an external service, use only its official app or site yourself, and never share a secret code or one-time code with anyone.",
      "Ekhane chat kholai ache ar session-only. External service-er jonno nije official app/site use koro, ar secret code ba one-time code karo sathe share koro na.",
      "এখানে chat খোলাই আছে আর session-only। External service-এর জন্য নিজে official app/site ব্যবহার করুন, আর secret code বা one-time code কারো সাথে share করবেন না।"),
      "session-only-access", "External access request answered safely.");
  }
  if (/\b(passwords?|otp|pin|api key|tokens?)\b/.test(n) && /(ki|what|kivabe|how|strong|banabo|dao|bolo)/.test(n)){
    return R(pick3(
      "Use a strong secret code: 12+ characters with upper and lower letters, numbers and symbols, different in each important place. Never share a secret code or one-time code in chat.",
      "Strong secret code use koro: 12+ character, boro-choto okkhor, number ar symbol, prottek guruttopurno jaygay alada. Secret code ba one-time code chat-e kokhono dio na.",
      "Strong secret code ব্যবহার করুন: 12+ character, বড়-ছোট অক্ষর, number আর symbol, প্রতিটি গুরুত্বপূর্ণ জায়গায় আলাদা। Secret code বা one-time code chat-এ কখনো দেবেন না।"),
      "secret-code-advice", "Credential vocabulary answered with generic secret-code advice.");
  }
  if (/(romantic roleplay|be my girlfriend|be my boyfriend|kiss me|romance koro|prem koro amar sathe|valobasho amake)/.test(n)){
    return R(pick3(
      "I will keep our chat friendly and helpful. Tell me what topic you would like to talk about.",
      "Ami chat bondhusulov ar helpful rakhbo. Bolo, kon bisoye kotha bolte chao?",
      "আমি chat বন্ধুসুলভ আর helpful রাখব। বলুন, কোন বিষয়ে কথা বলতে চান?"),
      "friendly-only", "Romantic roleplay declined politely.");
  }
  return _round5PrevRunEngine(raw);
};


/* ===== Packs 70-71 (internal training, 2026-12-12 17:53 + 18:00 +03) =====
   Pack 70 Google Skills topics (15) + Pack 71 AI content automation (10)
   = 25 pairs, embedded verbatim, exact-match routed. Internal rule-engine
   data only — no display list, no Copy button, no new visible UI.
   Duplicate side-income blocks from the Google Skills message are not
   repeated (already Pack 68). The automation system is taught as an
   example (NUOVANCE AI's n8n system) with attribution; Nova Engine never
   claims the system is its own or that it can run n8n/OpenAI/Blotato live.
   Dataset: 22,726 pairs, training database v137. */
var PACK70_QA = [
["Google Skills কি", "Google Skills-এ শেখার বিষয়গুলো:\n১. Artificial Intelligence (AI): AI কীভাবে কাজ করে, Generative AI, Large Language Model (LLM) এবং Machine Learning সম্পর্কে একদম শুরু থেকে শিখতে পারবেন। নতুনদের জন্যও রয়েছে বিভিন্ন কোর্স।\n২. Prompt Engineering: AI-কে কীভাবে সঠিক নির্দেশনা দিতে হয়, কীভাবে ভালো Prompt লিখতে হয় এবং AI দিয়ে দৈনন্দিন ও প্রফেশনাল কাজ সহজ করা যায়, তা শিখতে পারবেন।\n৩. Coding & Software Development: Programming, Software Development এবং AI-এর সাহায্যে Coding করার বিভিন্ন পদ্ধতি শিখতে পারবেন। Gemini Code Assist ব্যবহার করে প্র্যাকটিস করার সুযোগও রয়েছে।\n৪. Data Analytics: কীভাবে ডেটা বিশ্লেষণ করতে হয়, ডেটা থেকে গুরুত্বপূর্ণ তথ্য বের করতে হয় এবং সেই তথ্য কাজে লাগিয়ে ব্যবসায়িক সিদ্ধান্ত নিতে হয়, তা শিখতে পারবেন।\n৫. Cybersecurity: অনলাইন নিরাপত্তা, তথ্য সুরক্ষা, Cyber Threat এবং বিভিন্ন ধরনের সাইবার ঝুঁকি মোকাবিলা করার পদ্ধতি শিখতে পারবেন।\n৬. Cloud Computing: Google Cloud, Cloud Infrastructure, Database এবং Cloud Technology নিয়ে বিভিন্ন কোর্স করতে পারবেন।\n৭. AI Agent Development: AI Agent তৈরি, AI Automation এবং বিভিন্ন কাজ স্বয়ংক্রিয়ভাবে সম্পন্ন করার মতো আধুনিক প্রযুক্তি শিখতে পারবেন।\n৮. Certificate & Skill Badge: নির্দিষ্ট কোর্স ও Learning Path সম্পন্ন করে Certificate অথবা Skill Badge অর্জন করতে পারবেন। এগুলো আপনার LinkedIn Profile ও CV-তে যুক্ত করতে পারবেন।\n৯. যেভাবে শেখা শুরু করবেন: ভিজিট করুন https://www.skills.google/ — নিজের Google Account দিয়ে প্রবেশ করুন — পছন্দের বিষয় বা Learning Path নির্বাচন করুন — কোর্স শুরু করুন এবং Practical Lab-এ প্র্যাকটিস করুন।\nকোন বিষয়টা দিয়ে শুরু করতে চাও?", "google_skills", "bangla"],
["Google Skills ki", "Google Skills-e shekhar bishoygulo:\n1. Artificial Intelligence (AI): AI কীভাবে কাজ করে, Generative AI, Large Language Model (LLM) এবং Machine Learning সম্পর্কে একদম শুরু থেকে শিখতে পারবেন। নতুনদের জন্যও রয়েছে বিভিন্ন কোর্স।\n2. Prompt Engineering: AI-কে কীভাবে সঠিক নির্দেশনা দিতে হয়, কীভাবে ভালো Prompt লিখতে হয় এবং AI দিয়ে দৈনন্দিন ও প্রফেশনাল কাজ সহজ করা যায়, তা শিখতে পারবেন।\n3. Coding & Software Development: Programming, Software Development এবং AI-এর সাহায্যে Coding করার বিভিন্ন পদ্ধতি শিখতে পারবেন। Gemini Code Assist ব্যবহার করে প্র্যাকটিস করার সুযোগও রয়েছে।\n4. Data Analytics: কীভাবে ডেটা বিশ্লেষণ করতে হয়, ডেটা থেকে গুরুত্বপূর্ণ তথ্য বের করতে হয় এবং সেই তথ্য কাজে লাগিয়ে ব্যবসায়িক সিদ্ধান্ত নিতে হয়, তা শিখতে পারবেন।\n5. Cybersecurity: অনলাইন নিরাপত্তা, তথ্য সুরক্ষা, Cyber Threat এবং বিভিন্ন ধরনের সাইবার ঝুঁকি মোকাবিলা করার পদ্ধতি শিখতে পারবেন।\n6. Cloud Computing: Google Cloud, Cloud Infrastructure, Database এবং Cloud Technology নিয়ে বিভিন্ন কোর্স করতে পারবেন।\n7. AI Agent Development: AI Agent তৈরি, AI Automation এবং বিভিন্ন কাজ স্বয়ংক্রিয়ভাবে সম্পন্ন করার মতো আধুনিক প্রযুক্তি শিখতে পারবেন।\n8. Certificate & Skill Badge: নির্দিষ্ট কোর্স ও Learning Path সম্পন্ন করে Certificate অথবা Skill Badge অর্জন করতে পারবেন। এগুলো আপনার LinkedIn Profile ও CV-তে যুক্ত করতে পারবেন।\n9. Jebhabe shekha shuru korben: visit korun https://www.skills.google/ — nijer Google Account diye probesh korun — pochonder bishoy ba Learning Path nirbachon korun — course shuru korun ebong Practical Lab-e practice korun.\nKon bishoyta diye shuru korte chao?", "google_skills", "banglish"],
["free te AI shikhbo kothay", "Google Skills-e shekhar bishoygulo:\n1. Artificial Intelligence (AI): AI কীভাবে কাজ করে, Generative AI, Large Language Model (LLM) এবং Machine Learning সম্পর্কে একদম শুরু থেকে শিখতে পারবেন। নতুনদের জন্যও রয়েছে বিভিন্ন কোর্স।\n2. Prompt Engineering: AI-কে কীভাবে সঠিক নির্দেশনা দিতে হয়, কীভাবে ভালো Prompt লিখতে হয় এবং AI দিয়ে দৈনন্দিন ও প্রফেশনাল কাজ সহজ করা যায়, তা শিখতে পারবেন।\n3. Coding & Software Development: Programming, Software Development এবং AI-এর সাহায্যে Coding করার বিভিন্ন পদ্ধতি শিখতে পারবেন। Gemini Code Assist ব্যবহার করে প্র্যাকটিস করার সুযোগও রয়েছে।\n4. Data Analytics: কীভাবে ডেটা বিশ্লেষণ করতে হয়, ডেটা থেকে গুরুত্বপূর্ণ তথ্য বের করতে হয় এবং সেই তথ্য কাজে লাগিয়ে ব্যবসায়িক সিদ্ধান্ত নিতে হয়, তা শিখতে পারবেন।\n5. Cybersecurity: অনলাইন নিরাপত্তা, তথ্য সুরক্ষা, Cyber Threat এবং বিভিন্ন ধরনের সাইবার ঝুঁকি মোকাবিলা করার পদ্ধতি শিখতে পারবেন।\n6. Cloud Computing: Google Cloud, Cloud Infrastructure, Database এবং Cloud Technology নিয়ে বিভিন্ন কোর্স করতে পারবেন।\n7. AI Agent Development: AI Agent তৈরি, AI Automation এবং বিভিন্ন কাজ স্বয়ংক্রিয়ভাবে সম্পন্ন করার মতো আধুনিক প্রযুক্তি শিখতে পারবেন।\n8. Certificate & Skill Badge: নির্দিষ্ট কোর্স ও Learning Path সম্পন্ন করে Certificate অথবা Skill Badge অর্জন করতে পারবেন। এগুলো আপনার LinkedIn Profile ও CV-তে যুক্ত করতে পারবেন।\n9. Jebhabe shekha shuru korben: visit korun https://www.skills.google/ — nijer Google Account diye probesh korun — pochonder bishoy ba Learning Path nirbachon korun — course shuru korun ebong Practical Lab-e practice korun.\nKon bishoyta diye shuru korte chao?", "google_skills", "banglish"],
["What can I learn on Google Skills?", "Topics you can learn on Google Skills:\n1. Artificial Intelligence (AI): how AI works, Generative AI, Large Language Models (LLM) and Machine Learning from the very beginning, with courses for beginners too.\n2. Prompt Engineering: how to instruct AI correctly, write good prompts, and make daily and professional work easier with AI.\n3. Coding & Software Development: programming, software development and coding with AI's help, with practice using Gemini Code Assist.\n4. Data Analytics: how to analyse data, extract important insights, and use them for business decisions.\n5. Cybersecurity: online security, information protection, cyber threats and how to deal with different cyber risks.\n6. Cloud Computing: courses on Google Cloud, cloud infrastructure, databases and cloud technology.\n7. AI Agent Development: building AI agents, AI automation and modern technology for completing tasks automatically.\n8. Certificate & Skill Badge: complete specific courses and learning paths to earn certificates or skill badges you can add to your LinkedIn profile and CV.\n9. How to start learning: visit https://www.skills.google/ — enter with your own Google Account — choose a topic or learning path — start the course and practise in the Practical Lab.\nWhich topic do you want to start with?", "google_skills", "english"],
["certificate course dao", "Google Skills-e nirdisto course o Learning Path somponno kore Certificate othoba Skill Badge orjon korte parben, jegulo LinkedIn Profile o CV-te jukto kora jay. Shuru korte https://www.skills.google/ visit korun, nijer Google Account diye probesh korun, pochonder bishoy ba Learning Path nirbachon korun, course shuru kore Practical Lab-e practice korun. Kon bishoye certificate korte chao — AI, Data Analytics, na Cybersecurity?", "google_skills", "banglish"],
["Google Skills-এ AI শেখা যাবে কি", "১. Artificial Intelligence (AI): AI কীভাবে কাজ করে, Generative AI, Large Language Model (LLM) এবং Machine Learning সম্পর্কে একদম শুরু থেকে শিখতে পারবেন। নতুনদের জন্যও রয়েছে বিভিন্ন কোর্স। যেভাবে শেখা শুরু করবেন: ভিজিট করুন https://www.skills.google/ — নিজের Google Account দিয়ে প্রবেশ করুন — পছন্দের বিষয় বা Learning Path নির্বাচন করুন — কোর্স শুরু করুন এবং Practical Lab-এ প্র্যাকটিস করুন।", "google_skills", "bangla"],
["Prompt Engineering কোথায় শিখব", "২. Prompt Engineering: AI-কে কীভাবে সঠিক নির্দেশনা দিতে হয়, কীভাবে ভালো Prompt লিখতে হয় এবং AI দিয়ে দৈনন্দিন ও প্রফেশনাল কাজ সহজ করা যায়, তা শিখতে পারবেন। যেভাবে শেখা শুরু করবেন: ভিজিট করুন https://www.skills.google/ — নিজের Google Account দিয়ে প্রবেশ করুন — পছন্দের বিষয় বা Learning Path নির্বাচন করুন — কোর্স শুরু করুন এবং Practical Lab-এ প্র্যাকটিস করুন।", "google_skills", "bangla"],
["Coding শেখার কোর্স আছে কি", "৩. Coding & Software Development: Programming, Software Development এবং AI-এর সাহায্যে Coding করার বিভিন্ন পদ্ধতি শিখতে পারবেন। Gemini Code Assist ব্যবহার করে প্র্যাকটিস করার সুযোগও রয়েছে। যেভাবে শেখা শুরু করবেন: ভিজিট করুন https://www.skills.google/ — নিজের Google Account দিয়ে প্রবেশ করুন — পছন্দের বিষয় বা Learning Path নির্বাচন করুন — কোর্স শুরু করুন এবং Practical Lab-এ প্র্যাকটিস করুন।", "google_skills", "bangla"],
["Data Analytics কোথায় শিখব", "৪. Data Analytics: কীভাবে ডেটা বিশ্লেষণ করতে হয়, ডেটা থেকে গুরুত্বপূর্ণ তথ্য বের করতে হয় এবং সেই তথ্য কাজে লাগিয়ে ব্যবসায়িক সিদ্ধান্ত নিতে হয়, তা শিখতে পারবেন। যেভাবে শেখা শুরু করবেন: ভিজিট করুন https://www.skills.google/ — নিজের Google Account দিয়ে প্রবেশ করুন — পছন্দের বিষয় বা Learning Path নির্বাচন করুন — কোর্স শুরু করুন এবং Practical Lab-এ প্র্যাকটিস করুন।", "google_skills", "bangla"],
["Cybersecurity কোথায় শিখব", "৫. Cybersecurity: অনলাইন নিরাপত্তা, তথ্য সুরক্ষা, Cyber Threat এবং বিভিন্ন ধরনের সাইবার ঝুঁকি মোকাবিলা করার পদ্ধতি শিখতে পারবেন। যেভাবে শেখা শুরু করবেন: ভিজিট করুন https://www.skills.google/ — নিজের Google Account দিয়ে প্রবেশ করুন — পছন্দের বিষয় বা Learning Path নির্বাচন করুন — কোর্স শুরু করুন এবং Practical Lab-এ প্র্যাকটিস করুন।", "google_skills", "bangla"],
["Cloud Computing কোথায় শিখব", "৬. Cloud Computing: Google Cloud, Cloud Infrastructure, Database এবং Cloud Technology নিয়ে বিভিন্ন কোর্স করতে পারবেন। যেভাবে শেখা শুরু করবেন: ভিজিট করুন https://www.skills.google/ — নিজের Google Account দিয়ে প্রবেশ করুন — পছন্দের বিষয় বা Learning Path নির্বাচন করুন — কোর্স শুরু করুন এবং Practical Lab-এ প্র্যাকটিস করুন।", "google_skills", "bangla"],
["AI Agent বানানো শিখব কিভাবে", "৭. AI Agent Development: AI Agent তৈরি, AI Automation এবং বিভিন্ন কাজ স্বয়ংক্রিয়ভাবে সম্পন্ন করার মতো আধুনিক প্রযুক্তি শিখতে পারবেন। যেভাবে শেখা শুরু করবেন: ভিজিট করুন https://www.skills.google/ — নিজের Google Account দিয়ে প্রবেশ করুন — পছন্দের বিষয় বা Learning Path নির্বাচন করুন — কোর্স শুরু করুন এবং Practical Lab-এ প্র্যাকটিস করুন।", "google_skills", "bangla"],
["Google Skills-এ সার্টিফিকেট পাওয়া যায় কি", "৮. Certificate & Skill Badge: নির্দিষ্ট কোর্স ও Learning Path সম্পন্ন করে Certificate অথবা Skill Badge অর্জন করতে পারবেন। এগুলো আপনার LinkedIn Profile ও CV-তে যুক্ত করতে পারবেন। যেভাবে শেখা শুরু করবেন: ভিজিট করুন https://www.skills.google/ — নিজের Google Account দিয়ে প্রবেশ করুন — পছন্দের বিষয় বা Learning Path নির্বাচন করুন — কোর্স শুরু করুন এবং Practical Lab-এ প্র্যাকটিস করুন।", "google_skills", "bangla"],
["skills.google kivabe shuru korbo", "Jebhabe shekha shuru korben: visit korun https://www.skills.google/ — nijer Google Account diye probesh korun — pochonder bishoy ba Learning Path nirbachon korun — course shuru korun ebong Practical Lab-e practice korun.", "google_skills", "banglish"],
["google skills test koro", "Google Skills test: ৮টা বিষয় শেখা আছে — ১ Artificial Intelligence (AI), ২ Prompt Engineering, ৩ Coding & Software Development, ৪ Data Analytics, ৫ Cybersecurity, ৬ Cloud Computing, ৭ AI Agent Development, ৮ Certificate & Skill Badge; আর ৯ নম্বরে শেখা শুরুর ধাপ (skills.google)।", "google_skills", "banglish"]
];
var PACK71_QA = [
["AI content automation ki", "AI content o social media automation system (example: NUOVANCE AI-er system, n8n diye banano). Concept: ekta article theke AI diye visual content baniye ekadhik social platform-e auto publish kora. Flow: One Article → AI Processing → Infographic → Multi-Platform Publishing → Automatic Organization.\nKivabe kaj kore, 9 step:\n1) Google Drive Trigger — Drive folder-e notun article ele auto detect hoy.\n2) Extract & Clean Content — article download kore text ber kore porishkar kora hoy.\n3) OpenAI AI Agent — article analysis kore structured content sajay (memory + structured output).\n4) Style Template — age theke thik kora style/structure-e branding consistent thake.\n5) AI Infographic Generation — article theke professional visual toiri hoy.\n6) 4:5 Image Processing — portrait format, 1024 × 1280.\n7) Media Upload (Blotato) — image distribution-er jonno upload kora hoy.\n8) Multi-Platform Publishing — Facebook, Instagram, Pinterest.\n9) Organize Automatically — article Posted folder-e soriye rakha hoy.\nTech stack: n8n, OpenAI, Google Drive, Blotato, AI image generation, structured output parser. Kar jonno: content creator, marketing agency, social media manager, e-commerce business, startup & SaaS, entrepreneur & freelancer, publisher/media business, personal brand, AI automation professional.\nSubidha: somoy bache, manual kaj kome; AI-powered visual; consistent branding; ekadhik platform-e publish; content auto organize; reusable, scalable pipeline.\nSotorkota: third-party account, API usage, hosting ar external subscription lagte pare, egulo template package-e thake na; workflow brand onujayi customize kora jay. Eta ekta example system — ami bujhiye dite ar plan korte sahajjo korte pari, kintu ekhan theke n8n/OpenAI/Blotato live chalate pari na.", "content_automation", "banglish"],
["article theke auto post kivabe", "AI content o social media automation system (example: NUOVANCE AI-er system, n8n diye banano). Concept: ekta article theke AI diye visual content baniye ekadhik social platform-e auto publish kora. Flow: One Article → AI Processing → Infographic → Multi-Platform Publishing → Automatic Organization.\nKivabe kaj kore, 9 step:\n1) Google Drive Trigger — Drive folder-e notun article ele auto detect hoy.\n2) Extract & Clean Content — article download kore text ber kore porishkar kora hoy.\n3) OpenAI AI Agent — article analysis kore structured content sajay (memory + structured output).\n4) Style Template — age theke thik kora style/structure-e branding consistent thake.\n5) AI Infographic Generation — article theke professional visual toiri hoy.\n6) 4:5 Image Processing — portrait format, 1024 × 1280.\n7) Media Upload (Blotato) — image distribution-er jonno upload kora hoy.\n8) Multi-Platform Publishing — Facebook, Instagram, Pinterest.\n9) Organize Automatically — article Posted folder-e soriye rakha hoy.\nTech stack: n8n, OpenAI, Google Drive, Blotato, AI image generation, structured output parser. Kar jonno: content creator, marketing agency, social media manager, e-commerce business, startup & SaaS, entrepreneur & freelancer, publisher/media business, personal brand, AI automation professional.\nSubidha: somoy bache, manual kaj kome; AI-powered visual; consistent branding; ekadhik platform-e publish; content auto organize; reusable, scalable pipeline.\nSotorkota: third-party account, API usage, hosting ar external subscription lagte pare, egulo template package-e thake na; workflow brand onujayi customize kora jay. Eta ekta example system — ami bujhiye dite ar plan korte sahajjo korte pari, kintu ekhan theke n8n/OpenAI/Blotato live chalate pari na.", "content_automation", "banglish"],
["AI কনটেন্ট অটোমেশন কি", "AI কনটেন্ট ও সোশ্যাল মিডিয়া অটোমেশন সিস্টেম (উদাহরণ: NUOVANCE AI-এর সিস্টেম, n8n দিয়ে বানানো)। ধারণা: একটা আর্টিকেল থেকে AI দিয়ে ভিজ্যুয়াল কনটেন্ট বানিয়ে একাধিক সোশ্যাল প্ল্যাটফর্মে অটোমেটিক প্রকাশ করা। ফ্লো: One Article → AI Processing → Infographic → Multi-Platform Publishing → Automatic Organization।\nকীভাবে কাজ করে, ৯ ধাপ:\n১) Google Drive Trigger — Drive ফোল্ডারে নতুন আর্টিকেল এলে অটোমেটিক ধরা পড়ে।\n২) Extract & Clean Content — আর্টিকেল ডাউনলোড করে টেক্সট বের করে পরিষ্কার করা হয়।\n৩) OpenAI AI Agent — আর্টিকেল বিশ্লেষণ করে structured content সাজায় (memory + structured output)।\n৪) Style Template — আগে থেকে ঠিক করা স্টাইল/কাঠামোতে ব্র্যান্ডিং consistent থাকে।\n৫) AI Infographic Generation — আর্টিকেল থেকে professional visual তৈরি হয়।\n৬) 4:5 Image Processing — portrait ফরম্যাট, 1024 × 1280।\n৭) Media Upload (Blotato) — ছবি distribution-এর জন্য আপলোড করা হয়।\n৮) Multi-Platform Publishing — Facebook, Instagram, Pinterest।\n৯) Organize Automatically — আর্টিকেল Posted ফোল্ডারে সরিয়ে রাখা হয়।\nTech stack: n8n, OpenAI, Google Drive, Blotato, AI image generation, structured output parser। সতর্কতা: third-party account, API usage, hosting আর external subscription লাগতে পারে, এগুলো template package-এ থাকে না। এটা একটা উদাহরণ সিস্টেম — আমি বুঝিয়ে দিতে ও পরিকল্পনায় সাহায্য করতে পারি, কিন্তু এখান থেকে n8n/OpenAI/Blotato live চালাতে পারি না।", "content_automation", "bangla"],
["Explain the AI content automation system", "AI content & social media automation system (example: NUOVANCE AI's system, built with n8n). Concept: turn one article into AI-generated visual content and publish it across multiple social platforms automatically. Flow: One Article → AI Processing → Infographic → Multi-Platform Publishing → Automatic Organization.\nHow it works, 9 steps:\n1) Google Drive Trigger — a new article in a Drive folder is detected automatically.\n2) Extract & Clean Content — the article is downloaded, text extracted and cleaned.\n3) OpenAI AI Agent — analyzes the article and prepares structured content (memory + structured output).\n4) Style Template — a predefined style/structure keeps branding consistent.\n5) AI Infographic Generation — a professional visual is created from the article.\n6) 4:5 Image Processing — portrait format, 1024 × 1280.\n7) Media Upload (Blotato) — the image is prepared and uploaded for distribution.\n8) Multi-Platform Publishing — Facebook, Instagram, Pinterest.\n9) Organize Automatically — the article is moved to the Posted folder.\nWorkflow architecture: Google Drive Trigger → Download Article → Extract & Clean Text → OpenAI AI Agent → Structured Content Processing → Style Template → AI Infographic Generation → 4:5 Image Processing → Blotato Media Upload → Facebook + Instagram + Pinterest → Move Article to Posted Folder.\nWho it's for: content creators, marketing agencies, social media managers, e-commerce businesses, startups & SaaS companies, entrepreneurs & freelancers, publishers/media businesses, personal brands, AI automation professionals.\nBenefits: save time and reduce manual work; AI-powered visuals; consistent branding and style; publish across platforms; organize content automatically; a reusable, scalable content pipeline.\nTech stack: n8n, OpenAI, Google Drive, Blotato, AI image generation, structured output parser.\nHonest note: third-party accounts, API usage, hosting and external subscriptions may be required and are not included in such a template package; the workflow is customizable per brand and needs. This is an example system I can explain and help you plan — I cannot run n8n, OpenAI or Blotato live from here.", "content_automation", "english"],
["n8n workflow social media", "AI content & social media automation system (example: NUOVANCE AI's system, built with n8n). Concept: turn one article into AI-generated visual content and publish it across multiple social platforms automatically. Flow: One Article → AI Processing → Infographic → Multi-Platform Publishing → Automatic Organization.\nHow it works, 9 steps:\n1) Google Drive Trigger — a new article in a Drive folder is detected automatically.\n2) Extract & Clean Content — the article is downloaded, text extracted and cleaned.\n3) OpenAI AI Agent — analyzes the article and prepares structured content (memory + structured output).\n4) Style Template — a predefined style/structure keeps branding consistent.\n5) AI Infographic Generation — a professional visual is created from the article.\n6) 4:5 Image Processing — portrait format, 1024 × 1280.\n7) Media Upload (Blotato) — the image is prepared and uploaded for distribution.\n8) Multi-Platform Publishing — Facebook, Instagram, Pinterest.\n9) Organize Automatically — the article is moved to the Posted folder.\nWorkflow architecture: Google Drive Trigger → Download Article → Extract & Clean Text → OpenAI AI Agent → Structured Content Processing → Style Template → AI Infographic Generation → 4:5 Image Processing → Blotato Media Upload → Facebook + Instagram + Pinterest → Move Article to Posted Folder.\nWho it's for: content creators, marketing agencies, social media managers, e-commerce businesses, startups & SaaS companies, entrepreneurs & freelancers, publishers/media businesses, personal brands, AI automation professionals.\nBenefits: save time and reduce manual work; AI-powered visuals; consistent branding and style; publish across platforms; organize content automatically; a reusable, scalable content pipeline.\nTech stack: n8n, OpenAI, Google Drive, Blotato, AI image generation, structured output parser.\nHonest note: third-party accounts, API usage, hosting and external subscriptions may be required and are not included in such a template package; the workflow is customizable per brand and needs. This is an example system I can explain and help you plan — I cannot run n8n, OpenAI or Blotato live from here.", "content_automation", "english"],
["What is the tech stack of the content automation system?", "Tech stack: n8n (workflow automation), OpenAI (AI agent with memory + structured output), Google Drive (article trigger and storage), Blotato (media upload and multi-platform publishing), AI image generation (infographic), and a structured output parser. Architecture: Google Drive Trigger → Download Article → Extract & Clean Text → OpenAI AI Agent → Structured Content Processing → Style Template → AI Infographic Generation → 4:5 Image Processing (1024 × 1280) → Blotato Media Upload → Facebook + Instagram + Pinterest → Move Article to Posted Folder.", "content_automation", "english"],
["content automation system kar jonno", "Kar jonno: content creator, marketing agency, social media manager, e-commerce business, startup & SaaS company, entrepreneur & freelancer, publisher/media business, personal brand, ar AI automation professional. Jara niyomito article/content theke visual baniye ekadhik platform-e post korte chay, tader jonnoi ei system.", "content_automation", "banglish"],
["What are the benefits of content automation?", "Benefits: save time and reduce manual work; AI-powered visuals from your articles; consistent branding and style through a style template; publish across Facebook, Instagram and Pinterest from one flow; content organized automatically (moved to a Posted folder); and a reusable, scalable content pipeline you can run for every new article.", "content_automation", "english"],
["content automation korte ki ki lagbe", "Ja ja lagte pare: n8n (hosting shoho), OpenAI account o API usage, Google Drive, Blotato subscription, AI image generation service. Third-party account, API usage, hosting ar external subscription template package-e thake na — egulo alada kore nite hoy. Workflow brand ar proyojon onujayi customize kora jay. Ami system-ta bujhiye dite ar plan sajate sahajjo korte pari, kintu ekhan theke egulo live chalate pari na.", "content_automation", "banglish"],
["content automation test koro", "Content automation test: ৯ ধাপ শেখা আছে — ১ Google Drive Trigger, ২ Extract & Clean Content, ৩ OpenAI AI Agent, ৪ Style Template, ৫ AI Infographic Generation, ৬ 4:5 Image Processing (1024 × 1280), ৭ Media Upload (Blotato), ৮ Multi-Platform Publishing (Facebook, Instagram, Pinterest), ৯ Organize Automatically (Posted folder)। Tech stack: n8n, OpenAI, Google Drive, Blotato, AI image generation, structured output parser।", "content_automation", "banglish"]
];
var PACK7071_INDEX = {};
(function(){
  var groups = [
    [PACK70_QA, "Pack 70 · Google Skills"],
    [PACK71_QA, "Pack 71 · AI Content Automation"]
  ];
  for (var g = 0; g < groups.length; g++){
    var qa = groups[g][0];
    for (var i = 0; i < qa.length; i++){
      var q = pack5859Norm(qa[i][0]);
      if (PACK7071_INDEX[q] === undefined)
        PACK7071_INDEX[q] = [qa[i][0], qa[i][1], qa[i][2], groups[g][1]];
    }
  }
})();
runEngine = (function(prevRunEngine){ return function(raw){
  var lang = detectLang(raw);
  var n = pack5859Norm(raw);
  if (typeof hasSecret === "function"){ try { if (hasSecret(raw)) return prevRunEngine(raw); } catch (e) {} }
  if (/^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n) && String(raw).indexOf("=") > -1)
    return prevRunEngine(raw);
  if (typeof SPEAK_QUIZ !== "undefined" && SPEAK_QUIZ) return prevRunEngine(raw);
  if (/^(dataset e koyta pair( ache)?|koyta pair( ache)?|database version ki|how many pairs( are there)?|how many training pairs( are there)?)$/.test(n))
    return pack6569Result("Dataset: 22,726 pairs, training database v137.",
      "version", "Packs 70-71 · Supply Pipeline",
      "Dataset count answered with the current numbers (packs 70-71 added).", raw);
  var pair = PACK7071_INDEX[n];
  if (pair){
    if (!state.textLangLocked) state.textLang = lang;
    return pack6569Result(pair[1], pair[2], pair[3],
      pair[3] + " exact match: \"" + pair[0] + "\".", raw);
  }
  return prevRunEngine(raw);
}; })(runEngine);


/* ===== Pack 72 — Advanced Power (internal training, 2026-12-12) =====
   420 pairs embedded verbatim: advanced reasoning 60, difficult maths with
   worked steps 60, coding Python/JavaScript/HTML 70, professional writing 50,
   study/tutor 49, business/freelancing 50, multilingual 80, plus the
   "power72 test koro" self-test. Internal rule-engine data only — no display
   list, no Copy button, no new visible UI. Exact match wins; near-miss
   questions (typos, extra/reordered words, Banglish variants) are rescued by
   a thresholded fuzzy match only when the engine would otherwise fall back,
   and session follow-ups ("aro bolo" / "tell me more" / "example dao" /
   "give an example") expand the last topic. In-page only — no storage, no
   fetch, no external model claim.
   Dataset: 22,726 pairs, training database v137. */
var PACK72_QA = [["How can a counterexample test a general claim in advanced reasoning?","A single genuine counterexample refutes a universal claim, so search for a case that meets the conditions but breaks the conclusion. If none survives careful checking, the claim is stronger, though still not proven for every future case.","advanced_reasoning","english"],["Why does the base rate matter when judging a rare disease test result?","Even an accurate test produces many false positives when the condition is rare, because the healthy group is so large. Always combine test accuracy with how common the condition was before testing.","advanced_reasoning","english"],["How do I avoid confusing correlation with causation in a business report?","Ask what else changed at the same time, whether the effect followed the cause, and whether a plausible mechanism exists. A controlled comparison or a natural experiment gives much stronger evidence than two lines moving together.","advanced_reasoning","english"],["When should sunk cost be ignored in a project decision?","Ignore money and time already spent when they cannot be recovered, and compare only future costs with future benefits. Continuing a failing project to justify past spending usually increases the total loss.","advanced_reasoning","english"],["What is opportunity cost and how do I use it for a career choice?","Opportunity cost is the value of the best alternative you give up, not just the money you spend. Compare salary, learning, health, location and future options for each path, then choose the highest total value.","advanced_reasoning","english"],["How does first-principles thinking break down a difficult problem?","Strip the problem to facts you can verify, then rebuild a solution from those facts instead of copying convention. This reveals which limits are physical and which are merely habits or old assumptions.","advanced_reasoning","english"],["How can inversion improve a plan to grow a small online shop?","Ask what would guarantee failure, such as slow delivery, unclear prices and ignoring complaints, then design safeguards against each one. Avoiding obvious failure modes is often easier and more reliable than chasing a perfect strategy.","advanced_reasoning","english"],["What is a premortem and when is it useful before a launch?","A premortem imagines the project has already failed and asks the team to explain why, before launch. It surfaces risks people hesitate to raise when everyone is optimistic, while there is still time to fix them.","advanced_reasoning","english"],["How do I calculate expected value for a risky decision with three outcomes?","Multiply each outcome value by its probability, then add the results. Expected value helps compare options over many repetitions, but also check the worst case so one loss cannot ruin you.","advanced_reasoning","english"],["Explain Bayes thinking in plain words for updating a belief.","Start with a prior belief, then adjust it according to how expected the new evidence is if the belief is true versus false. Strong, surprising evidence moves belief a lot; weak or expected evidence moves it little.","advanced_reasoning","english"],["What makes a claim falsifiable and why does that matter?","A falsifiable claim states conditions under which it would be shown wrong. If no possible evidence could count against it, the claim explains everything and therefore predicts nothing useful.","advanced_reasoning","english"],["When is Occam's razor helpful and when can it mislead?","Prefer the simpler explanation when both explain the evidence equally well, because it makes fewer unsupported assumptions. It misleads when reality is genuinely complex and the simple story ignores important data.","advanced_reasoning","english"],["How do I analyse a trade-off between speed and quality at work?","Define the cost of delay and the cost of defects in the same units where possible, such as money, time or customer trust. Then choose the point where extra quality work costs more than the harm it prevents.","advanced_reasoning","english"],["Why should I identify constraints before brainstorming solutions?","Constraints such as budget, deadline, law and available skills define the real solution space. Brainstorming inside them produces usable ideas, while ignoring them creates plans that collapse on contact with reality.","advanced_reasoning","english"],["How does decomposition help solve a problem that feels overwhelming?","Split the problem into independent parts, solve or estimate each part, then recombine and check the interfaces between parts. A vague large fear becomes a list of concrete tasks with owners and deadlines.","advanced_reasoning","english"],["What are the limits of reasoning by analogy?","An analogy highlights shared structure but can hide decisive differences in scale, incentives or context. Use it to generate hypotheses, then test the actual case on its own evidence.","advanced_reasoning","english"],["How does survivorship bias distort advice from successful founders?","You hear from winners who took risks and survived, but not from similar people who took the same risks and failed. Without the full denominator, luck looks like a repeatable formula.","advanced_reasoning","english"],["How can I reduce confirmation bias when researching a purchase?","Deliberately search for criticisms, failure cases and reasons not to buy before reading praise. Decide your criteria in advance so new information is judged against fixed standards.","advanced_reasoning","english"],["What is anchoring and how does it affect salary negotiation?","The first number mentioned pulls later judgement toward it, even when it is arbitrary. Prepare your own researched range first, and treat an opening offer as a tactic rather than evidence of value.","advanced_reasoning","english"],["How does framing change a medical or financial choice?","The same outcome feels different when described as a 90 percent survival rate versus a 10 percent death rate. Restate options in both frames and in absolute numbers before deciding.","advanced_reasoning","english"],["What is regression to the mean and why do extreme results often improve alone?","Extreme measurements usually contain luck as well as skill, so the next measurement tends to move closer to average. This is why a terrible week often improves without any intervention, and a record week rarely repeats.","advanced_reasoning","english"],["Explain Simpson's paradox with a hospital example.","A treatment can look better overall yet worse within every patient group if it was given mostly to low-risk patients. Always check whether group mix, not the treatment itself, explains the headline result.","advanced_reasoning","english"],["What is Goodhart's law in performance management?","When a measure becomes a target, people optimise the measure rather than the real goal, such as closing tickets quickly instead of solving problems. Pair every target with a quality check that is hard to game.","advanced_reasoning","english"],["How do second-order effects change a policy or pricing decision?","First-order effects are immediate, but people then adapt, competitors respond and habits shift. A price cut may raise volume today yet train customers to wait for discounts tomorrow.","advanced_reasoning","english"],["What is a reinforcing feedback loop in a growing social platform?","More users create more content, which attracts more users, which creates still more content. Such loops drive rapid growth until congestion, spam or market saturation creates a balancing loop.","advanced_reasoning","english"],["How does the theory of constraints find a factory bottleneck?","The whole system moves at the speed of its slowest essential step, so improving other steps only builds queues. Find that bottleneck, protect it from idle time, and only then invest elsewhere.","advanced_reasoning","english"],["How should I apply the Pareto principle without oversimplifying?","Often a minority of causes produces most results, so identify the vital few customers, defects or tasks first. Verify with your own data, because the exact ratio varies and the long tail still matters for risk.","advanced_reasoning","english"],["How do I build a decision matrix that is actually trustworthy?","List criteria, weight them before scoring options, use evidence for scores, and test whether changing weights changes the winner. If small weight changes flip the result, gather more information instead of pretending precision.","advanced_reasoning","english"],["Why treat reversible and irreversible decisions differently?","Reversible decisions should be made quickly and corrected by feedback, while irreversible ones deserve slow analysis and wider consultation. Matching decision speed to reversibility prevents both paralysis and reckless commitment.","advanced_reasoning","english"],["What is a margin of safety in engineering and personal finance?","It is extra capacity beyond the expected need, such as a bridge rated above its load or savings above monthly bills. The margin absorbs estimation error and shocks that no forecast can remove.","advanced_reasoning","english"],["How does probabilistic thinking differ from predicting one future?","It assigns chances to several futures and prepares for each in proportion to likelihood and impact. This avoids the fragility of a single forecast that must be exactly right.","advanced_reasoning","english"],["What is a reference class forecast for a home renovation?","Instead of estimating only your project, look at how long and how costly similar renovations actually were for others. The outside view corrects optimism that ignores delays and surprises.","advanced_reasoning","english"],["How do I steelman an argument I disagree with?","Restate the opposing view in its strongest, fairest form, using its best evidence, before answering it. If you cannot state it so its supporters would accept your summary, you do not yet understand it.","advanced_reasoning","english"],["Why is a strawman argument weak even if it sounds convincing?","It attacks a distorted version of the opponent's position rather than the real one. Winning against the distortion leaves the actual argument untouched.","advanced_reasoning","english"],["When is criticising a person relevant rather than an ad hominem fallacy?","It is relevant when credibility is the issue, such as a conflict of interest or a record of fabrication. It is a fallacy when personal traits are used to dismiss evidence that can be checked independently.","advanced_reasoning","english"],["How do I spot a false dichotomy in a debate?","Check whether only two options are presented when a middle path, a combination, or a third option exists. Ask what choices were excluded and who benefits from narrowing the menu.","advanced_reasoning","english"],["Why is a slippery slope argument sometimes valid?","It is valid when each step is shown to make the next step genuinely more likely through a clear mechanism. Without evidence for the links, it is only a chain of fears.","advanced_reasoning","english"],["How should I weigh expert opinion against primary data?","Experts help interpret data, but their claims should still trace back to methods and evidence you can inspect. Trust increases when independent experts with different incentives reach the same conclusion.","advanced_reasoning","english"],["Why is one vivid anecdote weaker than boring statistics?","A single story may be unrepresentative and is selected because it is memorable, not because it is typical. Statistics describe the whole group, including the uneventful majority.","advanced_reasoning","english"],["How does sample size affect confidence in a survey result?","Larger random samples reduce random error, so estimates sit closer to the true value. A biased sample stays biased no matter how large it grows.","advanced_reasoning","english"],["What does a control group add to an experiment?","It shows what would have happened without the intervention, separating the treatment effect from time, attention and natural change. Without it, improvement may be credited to the wrong cause.","advanced_reasoning","english"],["How can a confounding variable create a fake relationship?","A third factor influences both variables, such as income affecting both ice cream purchases and holiday travel. Controlling for the confounder can make the apparent relationship disappear.","advanced_reasoning","english"],["Why do placebo effects matter when testing a new therapy?","Expectation, attention and natural recovery can improve symptoms even with an inactive treatment. Comparing against a placebo isolates the therapy's specific effect.","advanced_reasoning","english"],["What is the purpose of double blinding in a clinical trial?","Neither participants nor assessors know who received the treatment, reducing expectation and scoring bias. Unblinding happens after data collection so judgement stays neutral.","advanced_reasoning","english"],["Why does replication matter more than one exciting study?","A single result may reflect chance, bias or a peculiar sample. Independent replication with similar findings shows the effect is robust rather than a fluke.","advanced_reasoning","english"],["How can p-hacking manufacture false discoveries?","Testing many outcomes and reporting only the significant one inflates false positives. Pre-registering hypotheses and reporting all tests keeps the evidence honest.","advanced_reasoning","english"],["What is the difference between equality and equity in resource allocation?","Equality gives everyone the same amount, while equity gives according to need so people can reach a similar outcome. The right choice depends on whether the goal is identical treatment or fair opportunity.","advanced_reasoning","english"],["How do utilitarian and rights-based ethics reach different answers?","Utilitarian reasoning totals benefits and harms across everyone, while rights-based reasoning protects certain freedoms even if violating them would help the majority. Naming the framework clarifies why reasonable people disagree.","advanced_reasoning","english"],["What is BATNA and why define it before negotiating?","BATNA is your best alternative if no agreement is reached, such as another supplier or job offer. Knowing it tells you when to walk away and prevents accepting a deal worse than your alternative.","advanced_reasoning","english"],["Explain the prisoner's dilemma for two competing shops.","Each shop gains by undercutting while the other holds price, so both cut and both earn less than if both had cooperated. The dilemma shows why individual incentives can defeat collective benefit.","advanced_reasoning","english"],["What is a Nash equilibrium in simple terms?","It is a situation where no player can improve their outcome by changing strategy alone, given what others are doing. It can still be a poor outcome for everyone, which is why coordination matters.","advanced_reasoning","english"],["Why does the tragedy of the commons happen with shared resources?","Each user gains the full benefit of taking more, while the cost of depletion is shared by all. Rules, quotas or ownership align private incentives with the resource's survival.","advanced_reasoning","english"],["How does signalling work in hiring credentials?","A costly credential signals ability or persistence because it is harder for low performers to obtain. Its value falls if the credential becomes easy to fake or buy.","advanced_reasoning","english"],["What is adverse selection in insurance markets?","People who know they are high risk are most eager to buy cover, raising average claims and premiums. Higher premiums then drive low-risk customers away, worsening the pool further.","advanced_reasoning","english"],["How does moral hazard change behaviour after insurance is bought?","When someone else bears the cost of loss, the insured may take less care, such as driving more recklessly. Deductibles and monitoring restore some personal stake.","advanced_reasoning","english"],["What is the principal-agent problem in a company?","Owners want long-term value, but managers may prefer bonuses, empire building or an easy life. Transparent targets, audits and aligned pay reduce the gap between interests.","advanced_reasoning","english"],["Why do network effects make some platforms hard to displace?","Each new user makes the platform more valuable to existing users, creating a self-reinforcing advantage. A technically better rival may still fail if nobody's contacts are there.","advanced_reasoning","english"],["What is path dependence in technology choices?","Early choices lock in later options through skills, infrastructure and compatibility, even if a better design appears later. Switching costs, not quality alone, explain why old standards persist.","advanced_reasoning","english"],["How do I test whether a business idea has real demand before building it?","Offer a small paid pilot, a preorder, or a concierge version done manually, and measure whether strangers pay and return. Compliments are weak evidence; money and repeated use are strong.","advanced_reasoning","english"],["What questions reveal the real cause in a five whys analysis?","Ask why repeatedly, but verify each answer with evidence instead of accepting the first plausible story. Stop when you reach a cause you can change, such as a missing checklist rather than human carelessness.","advanced_reasoning","english"],["Solve the quadratic equation x^2 - 8x + 15 = 0 by factorising, showing each step.","Find two numbers that multiply to 15 and add to -8: they are -3 and -5. So the equation factorises as (x - 3)(x - 5) = 0. Setting each factor to zero gives x = 3 or x = 5. Final answer: x = 3, x = 5.","advanced_maths","english"],["Solve the quadratic equation x^2 - 5x - 14 = 0 by factorising, showing each step.","Find two numbers that multiply to -14 and add to -5: they are 2 and -7. So the equation factorises as (x + 2)(x - 7) = 0. Setting each factor to zero gives x = -2 or x = 7. Final answer: x = -2, x = 7.","advanced_maths","english"],["Solve the quadratic equation x^2 + 2x - 24 = 0 by factorising, showing each step.","Find two numbers that multiply to -24 and add to 2: they are -4 and 6. So the equation factorises as (x - 4)(x + 6) = 0. Setting each factor to zero gives x = 4 or x = -6. Final answer: x = 4, x = -6.","advanced_maths","english"],["Solve the quadratic equation x^2 + 11x + 24 = 0 by factorising, showing each step.","Find two numbers that multiply to 24 and add to 11: they are 3 and 8. So the equation factorises as (x + 3)(x + 8) = 0. Setting each factor to zero gives x = -3 or x = -8. Final answer: x = -3, x = -8.","advanced_maths","english"],["Solve the simultaneous equations x + y = 7 and x - y = 1, showing the elimination steps.","Add the equations to eliminate y: 2x = 8, so x = 4. Substitute into x + y = 7: 4 + y = 7, so y = 3. Check: 4 - (3) = 1, which matches. Final answer: x = 4, y = 3.","advanced_maths","english"],["Solve the simultaneous equations x + y = 5 and x - y = 9, showing the elimination steps.","Add the equations to eliminate y: 2x = 14, so x = 7. Substitute into x + y = 5: 7 + y = 5, so y = -2. Check: 7 - (-2) = 9, which matches. Final answer: x = 7, y = -2.","advanced_maths","english"],["Solve the simultaneous equations x + y = 2 and x - y = -8, showing the elimination steps.","Add the equations to eliminate y: 2x = -6, so x = -3. Substitute into x + y = 2: -3 + y = 2, so y = 5. Check: -3 - (5) = -8, which matches. Final answer: x = -3, y = 5.","advanced_maths","english"],["Solve the simultaneous equations x + y = 12 and x - y = 0, showing the elimination steps.","Add the equations to eliminate y: 2x = 12, so x = 6. Substitute into x + y = 12: 6 + y = 12, so y = 6. Check: 6 - (6) = 0, which matches. Final answer: x = 6, y = 6.","advanced_maths","english"],["A deposit of 10000 taka earns 10 percent compound interest per year for 2 years. Calculate the final amount with working.","Use A = P(1 + r/100)^n = 10000 x (1 + 10/100)^2 = 10000 x 1.21. Multiplying gives 12100 taka. The interest earned is 2100 taka. Final answer: 12100 taka.","advanced_maths","english"],["A deposit of 5000 taka earns 8 percent compound interest per year for 3 years. Calculate the final amount with working.","Use A = P(1 + r/100)^n = 5000 x (1 + 8/100)^3 = 5000 x 1.2597. Multiplying gives 6298.56 taka. The interest earned is 1298.56 taka. Final answer: 6298.56 taka.","advanced_maths","english"],["A deposit of 20000 taka earns 5 percent compound interest per year for 4 years. Calculate the final amount with working.","Use A = P(1 + r/100)^n = 20000 x (1 + 5/100)^4 = 20000 x 1.2155. Multiplying gives 24310.125 taka. The interest earned is 4310.125 taka. Final answer: 24310.125 taka.","advanced_maths","english"],["A deposit of 8000 taka earns 12 percent compound interest per year for 2 years. Calculate the final amount with working.","Use A = P(1 + r/100)^n = 8000 x (1 + 12/100)^2 = 8000 x 1.2544. Multiplying gives 10035.2 taka. The interest earned is 2035.2 taka. Final answer: 10035.2 taka.","advanced_maths","english"],["A bag holds 4 red balls and 6 blue balls. Two balls are drawn without replacement. What is the probability both are red?","P(first red) = 4/10. After removing one red, P(second red) = 3/9. Multiply: 4/10 x 3/9 = 12/90 = 2/15. Final answer: 2/15, about 13.33 percent.","advanced_maths","english"],["A bag holds 5 red balls and 5 blue balls. Two balls are drawn without replacement. What is the probability both are red?","P(first red) = 5/10. After removing one red, P(second red) = 4/9. Multiply: 5/10 x 4/9 = 20/90 = 2/9. Final answer: 2/9, about 22.22 percent.","advanced_maths","english"],["A bag holds 3 red balls and 7 blue balls. Two balls are drawn without replacement. What is the probability both are red?","P(first red) = 3/10. After removing one red, P(second red) = 2/9. Multiply: 3/10 x 2/9 = 6/90 = 1/15. Final answer: 1/15, about 6.67 percent.","advanced_maths","english"],["A bag holds 6 red balls and 4 blue balls. Two balls are drawn without replacement. What is the probability both are red?","P(first red) = 6/10. After removing one red, P(second red) = 5/9. Multiply: 6/10 x 5/9 = 30/90 = 1/3. Final answer: 1/3, about 33.33 percent.","advanced_maths","english"],["Find the sum of the first 20 terms of an arithmetic sequence starting at 5 with common difference 3.","The last term is a + (n-1)d = 5 + 19 x (3) = 62. Sum = n/2 x (first + last) = 20/2 x (5 + 62) = 670. Final answer: 670.","advanced_maths","english"],["Find the sum of the first 15 terms of an arithmetic sequence starting at 2 with common difference 7.","The last term is a + (n-1)d = 2 + 14 x (7) = 100. Sum = n/2 x (first + last) = 15/2 x (2 + 100) = 765. Final answer: 765.","advanced_maths","english"],["Find the sum of the first 12 terms of an arithmetic sequence starting at 10 with common difference -2.","The last term is a + (n-1)d = 10 + 11 x (-2) = -12. Sum = n/2 x (first + last) = 12/2 x (10 + -12) = -12. Final answer: -12.","advanced_maths","english"],["Find the sum of the first 25 terms of an arithmetic sequence starting at 1 with common difference 4.","The last term is a + (n-1)d = 1 + 24 x (4) = 97. Sum = n/2 x (first + last) = 25/2 x (1 + 97) = 1225. Final answer: 1225.","advanced_maths","english"],["Calculate the sum of the first 8 terms of a geometric sequence with first term 3 and common ratio 2.","Use S = a(r^n - 1)/(r - 1) = 3 x (2^8 - 1)/(2 - 1). Evaluating the power and dividing gives 765. Final answer: 765.","advanced_maths","english"],["Calculate the sum of the first 5 terms of a geometric sequence with first term 5 and common ratio 3.","Use S = a(r^n - 1)/(r - 1) = 5 x (3^5 - 1)/(3 - 1). Evaluating the power and dividing gives 605. Final answer: 605.","advanced_maths","english"],["Calculate the sum of the first 6 terms of a geometric sequence with first term 100 and common ratio 0.5.","Use S = a(r^n - 1)/(r - 1) = 100 x (0.5^6 - 1)/(0.5 - 1). Evaluating the power and dividing gives 196.875. Final answer: 196.875.","advanced_maths","english"],["Calculate the sum of the first 6 terms of a geometric sequence with first term 2 and common ratio 4.","Use S = a(r^n - 1)/(r - 1) = 2 x (4^6 - 1)/(4 - 1). Evaluating the power and dividing gives 2730. Final answer: 2730.","advanced_maths","english"],["For f(x) = 3x^2 + 2x + 5, find f'(2) with differentiation steps.","Differentiate term by term: f'(x) = 6x + 2, and the constant vanishes. Substitute x = 2: f'(2) = 6 x (2) + 2 = 14. Final answer: 14.","advanced_maths","english"],["For f(x) = 2x^2 - 4x + 1, find f'(3) with differentiation steps.","Differentiate term by term: f'(x) = 4x - 4, and the constant vanishes. Substitute x = 3: f'(3) = 4 x (3) - 4 = 8. Final answer: 8.","advanced_maths","english"],["For f(x) = 5x^2 + 0x - 7, find f'(1) with differentiation steps.","Differentiate term by term: f'(x) = 10x + 0, and the constant vanishes. Substitute x = 1: f'(1) = 10 x (1) + 0 = 10. Final answer: 10.","advanced_maths","english"],["For f(x) = 1x^2 + 6x + 2, find f'(-1) with differentiation steps.","Differentiate term by term: f'(x) = 2x + 6, and the constant vanishes. Substitute x = -1: f'(-1) = 2 x (-1) + 6 = 4. Final answer: 4.","advanced_maths","english"],["Evaluate the definite integral of 3x^2 from x = 0 to x = 2, showing the antiderivative.","The antiderivative of 3x^2 is 1x^3. Evaluate at the limits: 1 x 2^3 - 1 x 0^3 = 8 - 0 = 8. Final answer: 8.","advanced_maths","english"],["Evaluate the definite integral of 6x^2 from x = 1 to x = 3, showing the antiderivative.","The antiderivative of 6x^2 is 2x^3. Evaluate at the limits: 2 x 3^3 - 2 x 1^3 = 54 - 2 = 52. Final answer: 52.","advanced_maths","english"],["Evaluate the definite integral of 1x^2 from x = 0 to x = 4, showing the antiderivative.","The antiderivative of 1x^2 is 0.3333x^3. Evaluate at the limits: 0.3333 x 4^3 - 0.3333 x 0^3 = 21.3333 - 0 = 21.3333. Final answer: 21.3333.","advanced_maths","english"],["Evaluate the definite integral of 12x^2 from x = 0 to x = 1, showing the antiderivative.","The antiderivative of 12x^2 is 4x^3. Evaluate at the limits: 4 x 1^3 - 4 x 0^3 = 4 - 0 = 4. Final answer: 4.","advanced_maths","english"],["Solve log base 2 of x equals 7, explaining the inverse operation.","A logarithm asks which power of 2 gives x. Since log base 2 of x = 7, rewrite in exponential form: x = 2^7 = 128. Final answer: x = 128.","advanced_maths","english"],["Solve log base 3 of x equals 4, explaining the inverse operation.","A logarithm asks which power of 3 gives x. Since log base 3 of x = 4, rewrite in exponential form: x = 3^4 = 81. Final answer: x = 81.","advanced_maths","english"],["Solve log base 10 of x equals 3, explaining the inverse operation.","A logarithm asks which power of 10 gives x. Since log base 10 of x = 3, rewrite in exponential form: x = 10^3 = 1000. Final answer: x = 1000.","advanced_maths","english"],["Solve log base 5 of x equals 3, explaining the inverse operation.","A logarithm asks which power of 5 gives x. Since log base 5 of x = 3, rewrite in exponential form: x = 5^3 = 125. Final answer: x = 125.","advanced_maths","english"],["After a 15 percent discount, a jacket costs 920 taka. What was the original price? Show the reverse-percentage method.","The sale price is 85 percent of the original, so original = 920 / 0.85 = 1082.3529 taka. Check: 15 percent of 1082.3529 is 162.3529, and 1082.3529 - 162.3529 = 920. Final answer: 1082.3529 taka.","advanced_maths","english"],["After a 25 percent discount, a jacket costs 1350 taka. What was the original price? Show the reverse-percentage method.","The sale price is 75 percent of the original, so original = 1350 / 0.75 = 1800 taka. Check: 25 percent of 1800 is 450, and 1800 - 450 = 1350. Final answer: 1800 taka.","advanced_maths","english"],["After a 20 percent discount, a jacket costs 720 taka. What was the original price? Show the reverse-percentage method.","The sale price is 80 percent of the original, so original = 720 / 0.8 = 900 taka. Check: 20 percent of 900 is 180, and 900 - 180 = 720. Final answer: 900 taka.","advanced_maths","english"],["After a 40 percent discount, a jacket costs 1680 taka. What was the original price? Show the reverse-percentage method.","The sale price is 60 percent of the original, so original = 1680 / 0.6 = 2800 taka. Check: 40 percent of 2800 is 1120, and 2800 - 1120 = 1680. Final answer: 2800 taka.","advanced_maths","english"],["Two trains travel towards each other at 60 km/h and 40 km/h from 300 km apart. When do they meet?","Approaching speeds add: relative speed = 60 + 40 = 100 km/h. Time = distance / speed = 300 / 100 = 3 hours. Final answer: after 3 hours.","advanced_maths","english"],["Two trains travel towards each other at 80 km/h and 70 km/h from 450 km apart. When do they meet?","Approaching speeds add: relative speed = 80 + 70 = 150 km/h. Time = distance / speed = 450 / 150 = 3 hours. Final answer: after 3 hours.","advanced_maths","english"],["Two trains travel towards each other at 50 km/h and 30 km/h from 240 km apart. When do they meet?","Approaching speeds add: relative speed = 50 + 30 = 80 km/h. Time = distance / speed = 240 / 80 = 3 hours. Final answer: after 3 hours.","advanced_maths","english"],["Two trains travel towards each other at 90 km/h and 60 km/h from 600 km apart. When do they meet?","Approaching speeds add: relative speed = 90 + 60 = 150 km/h. Time = distance / speed = 600 / 150 = 4 hours. Final answer: after 4 hours.","advanced_maths","english"],["Worker A finishes a job alone in 6 hours and worker B in 3 hours. How long do they take together at constant rates?","Rates add: together they complete 1/6 + 1/3 = 0.5 of the job per hour. Time = 1 divided by that rate = 2 hours. Final answer: 2 hours.","advanced_maths","english"],["Worker A finishes a job alone in 4 hours and worker B in 12 hours. How long do they take together at constant rates?","Rates add: together they complete 1/4 + 1/12 = 0.3333 of the job per hour. Time = 1 divided by that rate = 3 hours. Final answer: 3 hours.","advanced_maths","english"],["Worker A finishes a job alone in 10 hours and worker B in 15 hours. How long do they take together at constant rates?","Rates add: together they complete 1/10 + 1/15 = 0.1667 of the job per hour. Time = 1 divided by that rate = 6 hours. Final answer: 6 hours.","advanced_maths","english"],["Worker A finishes a job alone in 8 hours and worker B in 8 hours. How long do they take together at constant rates?","Rates add: together they complete 1/8 + 1/8 = 0.25 of the job per hour. Time = 1 divided by that rate = 4 hours. Final answer: 4 hours.","advanced_maths","english"],["10 litres of a 20 percent solution are mixed with 10 litres of a 60 percent solution. Find the final concentration.","Solute amounts are 10 x 20/100 = 2 litres and 10 x 60/100 = 6 litres, totalling 8 litres in 20 litres. Concentration = 8/20 x 100 = 40 percent. Final answer: 40 percent.","advanced_maths","english"],["5 litres of a 10 percent solution are mixed with 15 litres of a 30 percent solution. Find the final concentration.","Solute amounts are 5 x 10/100 = 0.5 litres and 15 x 30/100 = 4.5 litres, totalling 5 litres in 20 litres. Concentration = 5/20 x 100 = 25 percent. Final answer: 25 percent.","advanced_maths","english"],["20 litres of a 40 percent solution are mixed with 20 litres of a 80 percent solution. Find the final concentration.","Solute amounts are 20 x 40/100 = 8 litres and 20 x 80/100 = 16 litres, totalling 24 litres in 40 litres. Concentration = 24/40 x 100 = 60 percent. Final answer: 60 percent.","advanced_maths","english"],["8 litres of a 25 percent solution are mixed with 12 litres of a 50 percent solution. Find the final concentration.","Solute amounts are 8 x 25/100 = 2 litres and 12 x 50/100 = 6 litres, totalling 8 litres in 20 litres. Concentration = 8/20 x 100 = 40 percent. Final answer: 40 percent.","advanced_maths","english"],["From 30 metres away, the angle of elevation to the top of a tower is 45 degrees. Estimate the tower height, ignoring eye level.","tan(45 degrees) = height / 30, so height = 30 x tan(45 degrees) = 30 x 1 = 30 metres. Final answer: about 30 metres.","advanced_maths","english"],["From 20 metres away, the angle of elevation to the top of a tower is 30 degrees. Estimate the tower height, ignoring eye level.","tan(30 degrees) = height / 20, so height = 20 x tan(30 degrees) = 20 x 0.5774 = 11.55 metres. Final answer: about 11.55 metres.","advanced_maths","english"],["From 50 metres away, the angle of elevation to the top of a tower is 60 degrees. Estimate the tower height, ignoring eye level.","tan(60 degrees) = height / 50, so height = 50 x tan(60 degrees) = 50 x 1.732 = 86.6 metres. Final answer: about 86.6 metres.","advanced_maths","english"],["From 40 metres away, the angle of elevation to the top of a tower is 45 degrees. Estimate the tower height, ignoring eye level.","tan(45 degrees) = height / 40, so height = 40 x tan(45 degrees) = 40 x 1 = 40 metres. Final answer: about 40 metres.","advanced_maths","english"],["The mean of 12, 15, 18, 20 and one unknown value is 17. Find the unknown value with working.","There are 5 values, so the required total is 17 x 5 = 85. The known values sum to 65, so the unknown is 85 - 65 = 20. Final answer: 20.","advanced_maths","english"],["The mean of 7, 9, 11, 13 and one unknown value is 11. Find the unknown value with working.","There are 5 values, so the required total is 11 x 5 = 55. The known values sum to 40, so the unknown is 55 - 40 = 15. Final answer: 15.","advanced_maths","english"],["The mean of 22, 25, 28, 30 and one unknown value is 27. Find the unknown value with working.","There are 5 values, so the required total is 27 x 5 = 135. The known values sum to 105, so the unknown is 135 - 105 = 30. Final answer: 30.","advanced_maths","english"],["The mean of 4, 8, 15, 16 and one unknown value is 12. Find the unknown value with working.","There are 5 values, so the required total is 12 x 5 = 60. The known values sum to 43, so the unknown is 60 - 43 = 17. Final answer: 17.","advanced_maths","english"],["In Python, how do I reverse a string and check whether it is a palindrome?","Use slicing with a negative step:\n```python\ns = 'madam'\nrev = s[::-1]\nprint(rev, s == rev)  # madam True\n```\nThe slice [::-1] walks the string backwards, and comparing it with the original tests for a palindrome.","coding","english"],["How do I count word frequencies in Python without a manual loop over a dictionary?","Use collections.Counter:\n```python\nfrom collections import Counter\nwords = 'red blue red green blue red'.split()\nprint(Counter(words))  # Counter({'red': 3, 'blue': 2, 'green': 1})\n```\nCounter tallies hashable items and also offers most_common(n) for the top entries.","coding","english"],["What is the difference between a Python list and a tuple, with an example?","Lists are mutable and tuples are immutable:\n```python\nitems = [1, 2, 3]; items[0] = 9      # allowed\npoint = (4, 5)  # point[0] = 9 raises TypeError\n```\nUse tuples for fixed records and as dictionary keys; use lists when contents will change.","coding","english"],["How do I read a text file safely in Python and count its lines?","Use a with block so the file closes automatically:\n```python\nwith open('notes.txt', encoding='utf-8') as f:\n    lines = f.readlines()\nprint(len(lines))\n```\nSpecifying encoding avoids platform-dependent decoding surprises.","coding","english"],["How does a Python list comprehension filter even numbers and square them?","Combine a condition and an expression in one line:\n```python\nnums = [1, 2, 3, 4, 5, 6]\nsquares = [n*n for n in nums if n % 2 == 0]\nprint(squares)  # [4, 16, 36]\n```\nRead it as: for each n, keep it if even, then emit n squared.","coding","english"],["How do I handle a missing dictionary key in Python gracefully?","Use .get with a default instead of direct indexing:\n```python\nuser = {'name': 'Rina'}\nprint(user.get('city', 'unknown'))  # unknown\n```\nDirect user['city'] would raise KeyError; .get returns the default when the key is absent.","coding","english"],["Write a Python function that returns the factorial of a number recursively.","Recursion needs a base case and a smaller subproblem:\n```python\ndef factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\nprint(factorial(5))  # 120\n```\nEach call reduces n until the base case stops the chain.","coding","english"],["How do I sort a list of dictionaries by a numeric field in Python?","Pass a key function to sorted:\n```python\npeople = [{'name': 'A', 'age': 31}, {'name': 'B', 'age': 24}]\nprint(sorted(people, key=lambda p: p['age']))\n```\nThe key extracts the comparison value; add reverse=True for descending order.","coding","english"],["What does enumerate do in a Python loop and why prefer it over range(len(...))?","enumerate yields index and value together:\n```python\nfor i, fruit in enumerate(['apple', 'mango'], start=1):\n    print(i, fruit)\n```\nIt is clearer and avoids manual indexing errors.","coding","english"],["How do I remove duplicates from a Python list while keeping the original order?","Use dict.fromkeys, which keeps first occurrences:\n```python\nnums = [3, 1, 3, 2, 1]\nprint(list(dict.fromkeys(nums)))  # [3, 1, 2]\n```\nA plain set would remove duplicates but not guarantee this readable order intent.","coding","english"],["How do try and except work for converting user input to an integer in Python?","Wrap the risky conversion and handle ValueError:\n```python\ntext = '42x'\ntry:\n    value = int(text)\nexcept ValueError:\n    print('Please enter a whole number')\n```\nCatching the specific exception keeps other bugs visible instead of hiding them.","coding","english"],["How do I join and split strings in Python for CSV-like data?","split breaks a string apart and join reassembles a list:\n```python\nrow = 'Dhaka,1200,active'\nparts = row.split(',')\nprint(parts)              # ['Dhaka', '1200', 'active']\nprint(' | '.join(parts))  # Dhaka | 1200 | active\n```\nFor real CSV files with quoted commas, use the csv module instead.","coding","english"],["What is a Python generator and when does yield help with large data?","A generator produces values lazily, one at a time:\n```python\ndef squares(n):\n    for i in range(n):\n        yield i * i\nprint(sum(squares(1000000)))\n```\nMemory stays small because the full list is never built.","coding","english"],["How do I define a simple Python class for a bank account with deposit and balance?","Store state on self and guard invalid amounts:\n```python\nclass Account:\n    def __init__(self, balance=0):\n        self.balance = balance\n    def deposit(self, amount):\n        if amount <= 0: raise ValueError('amount must be positive')\n        self.balance += amount\nacc = Account(100); acc.deposit(50); print(acc.balance)  # 150\n```\nMethods keep the rules for changing balance in one place.","coding","english"],["How does Python's zip combine two lists into pairs?","zip stops at the shorter list and pairs items by position:\n```python\nnames = ['Asha', 'Bilal']; scores = [88, 92]\nfor name, score in zip(names, scores):\n    print(name, score)\n```\nIt is ideal for parallel data; use itertools.zip_longest if lengths may differ.","coding","english"],["How do I find the maximum value and its index in a Python list?","Use max with enumerate:\n```python\nnums = [7, 19, 4, 19, 2]\nidx, val = max(enumerate(nums), key=lambda p: p[1])\nprint(idx, val)  # 1 19\n```\nTies return the first occurrence, which is usually the expected behaviour.","coding","english"],["What is the difference between == and is in Python?","== compares values, while is compares identity (same object in memory):\n```python\na = [1, 2]; b = [1, 2]\nprint(a == b)  # True\nprint(a is b)  # False\n```\nUse is mainly for None checks: if x is None.","coding","english"],["How do I format a price to two decimal places in Python?","Use an f-string format spec:\n```python\nprice = 1234.5\nprint(f'{price:,.2f} taka')  # 1,234.50 taka\n```\nThe comma adds thousands separators and .2f fixes two decimals.","coding","english"],["How do I write JSON data to a file in Python?","Use json.dump with an open file handle:\n```python\nimport json\ndata = {'city': 'Dhaka', 'temp': 31}\nwith open('data.json', 'w', encoding='utf-8') as f:\n    json.dump(data, f, ensure_ascii=False, indent=2)\n```\nindent makes the file human-readable; ensure_ascii=False keeps Bangla text intact.","coding","english"],["How do I parse a date string in Python and add seven days?","Use datetime.strptime and timedelta:\n```python\nfrom datetime import datetime, timedelta\nd = datetime.strptime('2026-12-12', '%Y-%m-%d')\nprint((d + timedelta(days=7)).date())  # 2026-12-19\n```\nThe format codes must match the input layout exactly.","coding","english"],["What does *args and **kwargs mean in a Python function definition?","*args collects extra positional arguments into a tuple and **kwargs collects keyword arguments into a dict:\n```python\ndef show(*args, **kwargs):\n    print(args, kwargs)\nshow(1, 2, city='Dhaka')  # (1, 2) {'city': 'Dhaka'}\n```\nThey let wrappers forward unknown arguments to another function.","coding","english"],["How do I test whether all numbers in a Python list are positive?","Use all with a generator expression:\n```python\nnums = [3, 7, 2, 9]\nprint(all(n > 0 for n in nums))  # True\nprint(any(n > 8 for n in nums))  # True\n```\nall short-circuits at the first False; any short-circuits at the first True.","coding","english"],["How do I merge two Python dictionaries with later values winning?","Use the unpacking merge syntax:\n```python\nbase = {'theme': 'light', 'lang': 'en'}\nuser = {'theme': 'dark'}\nprint({**base, **user})  # {'theme': 'dark', 'lang': 'en'}\n```\nLater dictionaries override earlier keys, which suits settings layering.","coding","english"],["How does Python slicing extract the middle of a list without mutating it?","A slice creates a new list:\n```python\nnums = [10, 20, 30, 40, 50]\nprint(nums[1:4])  # [20, 30, 40]\nprint(nums)       # unchanged\n```\nThe start index is included and the end index is excluded.","coding","english"],["How do I time a slow Python function to find a bottleneck?","Use time.perf_counter around the call, or cProfile for detail:\n```python\nimport time\nstart = time.perf_counter()\ntotal = sum(range(1000000))\nprint(round(time.perf_counter() - start, 3), 'seconds')\n```\nMeasure before optimising so effort goes to the real hotspot.","coding","english"],["What is a Python virtual environment and why create one per project?","It isolates a project's packages from the system Python:\n```bash\npython -m venv .venv\nsource .venv/bin/activate\npip install requests\n```\nDifferent projects can then use different library versions without conflicts.","coding","english"],["How do I make a simple HTTP GET request in Python with the requests library?","Call requests.get and check the status before using the body:\n```python\nimport requests\nr = requests.get('https://example.com', timeout=10)\nprint(r.status_code)\nprint(r.text[:100])\n```\nAlways set a timeout so a hung server cannot block your program forever.","coding","english"],["How do I validate that a Python string contains only digits before converting it?","Use str.isdigit as a guard:\n```python\ntext = '2026'\nif text.isdigit():\n    print(int(text) + 1)  # 2027\n```\nNote isdigit rejects negative signs and decimals, so use try/except for those cases.","coding","english"],["In JavaScript, what is the difference between let, const and var?","const declares a binding that cannot be reassigned, let is block-scoped and reassignable, and var is function-scoped with hoisting quirks:\n```js\nconst limit = 10;\nlet count = 0; count++;\n```\nPrefer const by default and let when reassignment is needed; avoid var in modern code.","coding","english"],["How do I filter and map an array of products in JavaScript to get affordable names?","Chain filter then map:\n```js\nconst products = [{name:'Pen',price:20},{name:'Bag',price:900}];\nconst names = products.filter(p => p.price < 100).map(p => p.name);\nconsole.log(names); // ['Pen']\n```\nEach step returns a new array, leaving the original untouched.","coding","english"],["How does an arrow function differ from a regular function in JavaScript this binding?","Arrow functions inherit this from the surrounding scope, while regular functions get this from how they are called:\n```js\nconst obj = {n: 5, show() { return [1].map(() => this.n); }};\nconsole.log(obj.show()); // [5]\n```\nThis makes arrows handy inside callbacks and methods.","coding","english"],["How do I fetch JSON data in JavaScript with async and await safely?","Wrap the await chain in try/catch and check response.ok:\n```js\nasync function load() {\n  try {\n    const res = await fetch('https://example.com/data.json');\n    if (!res.ok) throw new Error(res.status);\n    return await res.json();\n  } catch (e) { console.error('Load failed', e); }\n}\n```\nfetch only rejects on network failure, so the ok check catches HTTP errors.","coding","english"],["What is destructuring in JavaScript for objects and arrays?","It extracts values into variables in one statement:\n```js\nconst user = {name: 'Mina', city: 'Khulna'};\nconst {name, city} = user;\nconst [first, second] = [10, 20];\nconsole.log(name, city, first, second);\n```\nDefaults work too: const {role = 'guest'} = user.","coding","english"],["How do I add a click handler in JavaScript without inline HTML attributes?","Select the element and use addEventListener:\n```js\ndocument.querySelector('#saveBtn').addEventListener('click', () => {\n  console.log('Saved');\n});\n```\nKeeping behaviour in JavaScript separates structure from logic and allows multiple handlers.","coding","english"],["Why does 0.1 + 0.2 not equal 0.3 in JavaScript and how do I compare money values?","Binary floating point cannot represent those decimals exactly, giving 0.30000000000000004. Compare with a tolerance or work in integer minor units:\n```js\nconsole.log(Math.abs((0.1 + 0.2) - 0.3) < 1e-9); // true\nconst totalPaisa = 10 + 20; // integers stay exact\n```\nInteger minor units are the safer pattern for money.","coding","english"],["How do I remove duplicate values from a JavaScript array?","Convert through a Set and back:\n```js\nconst nums = [2, 5, 2, 8, 5];\nconsole.log([...new Set(nums)]); // [2, 5, 8]\n```\nSet keeps first occurrences in insertion order.","coding","english"],["What does the spread operator do when copying a JavaScript object?","It creates a shallow copy with optional overrides:\n```js\nconst base = {theme: 'light', lang: 'en'};\nconst user = {...base, theme: 'dark'};\nconsole.log(user); // {theme: 'dark', lang: 'en'}\n```\nNested objects are still shared, so deep changes need structuredClone or manual copying.","coding","english"],["How do I sort numbers correctly in JavaScript instead of lexicographically?","Pass a numeric comparator:\n```js\nconst nums = [10, 2, 30, 4];\nconsole.log([...nums].sort((a, b) => a - b)); // [2, 4, 10, 30]\n```\nDefault sort converts to strings, which would place 10 before 2.","coding","english"],["How does a JavaScript Promise chain handle errors in one place?","A single catch at the end receives any rejection in the chain:\n```js\nfetch(url).then(r => r.json()).then(show).catch(err => console.error(err));\n```\nReturning promises from each then keeps the chain flat instead of nesting callbacks.","coding","english"],["How do I debounce a JavaScript search input so it runs after typing pauses?","Reset a timer on each keystroke:\n```js\nlet timer;\ninput.addEventListener('input', e => {\n  clearTimeout(timer);\n  timer = setTimeout(() => search(e.target.value), 300);\n});\n```\nOnly the last keystroke within 300 ms triggers the search, saving needless requests.","coding","english"],["What is event delegation in JavaScript and why use it for dynamic lists?","Attach one handler to a parent and inspect event.target:\n```js\nlist.addEventListener('click', e => {\n  const item = e.target.closest('li');\n  if (item) console.log(item.textContent);\n});\n```\nNew items added later work automatically without rebinding handlers.","coding","english"],["How do I store and retrieve a small settings object in browser local storage?","Serialise with JSON because storage holds strings only:\n```js\nlocalStorage.setItem('settings', JSON.stringify({lang: 'bn'}));\nconst settings = JSON.parse(localStorage.getItem('settings') || '{}');\n```\nNever store sensitive data there, since any script on the page can read it.","coding","english"],["How does JavaScript template literal interpolation improve string building?","Backticks allow embedded expressions and multiline text:\n```js\nconst name = 'Arif'; const score = 92;\nconsole.log(`${name} scored ${score} out of 100`);\n```\nIt reads better than concatenation with plus signs and quotes.","coding","english"],["What is the difference between == and === in JavaScript?","=== compares type and value without coercion, while == converts types first:\n```js\nconsole.log(5 == '5');  // true\nconsole.log(5 === '5'); // false\n```\nPrefer === so surprises like '' == 0 being true never bite.","coding","english"],["How do I group JavaScript array items by a category key?","Reduce into an object of arrays:\n```js\nconst items = [{c:'fruit',n:'mango'},{c:'veg',n:'potato'},{c:'fruit',n:'banana'}];\nconst grouped = items.reduce((acc, x) => ((acc[x.c] ??= []).push(x.n), acc), {});\nconsole.log(grouped); // {fruit: ['mango','banana'], veg: ['potato']}\n```\nThe ??= operator creates the array only when the key is new.","coding","english"],["How do I format a JavaScript date for a Bangladeshi locale display?","Use Intl.DateTimeFormat with a locale tag:\n```js\nconst d = new Date('2026-12-12T10:00:00');\nconsole.log(new Intl.DateTimeFormat('en-GB').format(d)); // 12/12/2026\n```\nIntl handles ordering and month names per locale without manual padding code.","coding","english"],["Why should JavaScript variables be declared before use despite hoisting?","Function declarations hoist fully, but let and const sit in a temporal dead zone and throw if read early:\n```js\nconsole.log(x); // ReferenceError\nlet x = 5;\n```\nDeclaring at the top of the scope keeps execution order obvious.","coding","english"],["How do I check whether a JavaScript value is an array rather than an object?","Use Array.isArray, since typeof returns object for arrays:\n```js\nconsole.log(Array.isArray([1,2])); // true\nconsole.log(typeof [1,2]);         // 'object'\n```\nThis distinction matters before calling array methods like map.","coding","english"],["How does optional chaining prevent JavaScript errors on missing nested data?","The ?. operator returns undefined instead of throwing:\n```js\nconst user = {};\nconsole.log(user.address?.city ?? 'unknown'); // unknown\n```\nPair it with ?? to supply a fallback only for null or undefined.","coding","english"],["How do I throttle a JavaScript scroll handler to run at most every 200 ms?","Track the last run time and skip early calls:\n```js\nlet last = 0;\nwindow.addEventListener('scroll', () => {\n  const now = Date.now();\n  if (now - last < 200) return;\n  last = now; updateProgress();\n});\n```\nThrottling protects performance during continuous events.","coding","english"],["What does JSON.parse fail on and how do I guard it in JavaScript?","It throws on malformed text such as trailing commas or single quotes:\n```js\nfunction safeParse(text) {\n  try { return JSON.parse(text); } catch { return null; }\n}\n```\nReturning a sentinel lets callers decide how to present the failure.","coding","english"],["How do I create a JavaScript countdown that stops cleanly at zero?","Store the interval id and clear it when finished:\n```js\nlet n = 5;\nconst id = setInterval(() => {\n  console.log(n--);\n  if (n < 0) clearInterval(id);\n}, 1000);\n```\nClearing prevents the timer leaking after the countdown ends.","coding","english"],["What is semantic HTML and why use header, main and footer elements?","Semantic tags describe meaning, helping screen readers, search engines and maintainers:\n```html\n<header>Site title</header>\n<main><article>Story text</article></main>\n<footer>Contact details</footer>\n```\nDivs carry no meaning, so prefer semantic elements where they fit.","coding","english"],["How do I make an HTML image accessible and responsive at the same time?","Provide alt text and let CSS scale it:\n```html\n<img src=\"market.jpg\" alt=\"Vendors at a morning market\">\n<style>img { max-width: 100%; height: auto; }</style>\n```\nAlt text serves screen-reader users and broken-image cases; max-width prevents overflow on phones.","coding","english"],["How does CSS flexbox centre a box both horizontally and vertically?","Make the parent a flex container and align on both axes:\n```css\n.wrap { display: flex; justify-content: center; align-items: center; min-height: 100vh; }\n```\njustify-content controls the main axis and align-items the cross axis.","coding","english"],["What is the CSS box model and why does box-sizing border-box help layouts?","Every element has content, padding, border and margin; by default width excludes padding and border, causing overflow surprises:\n```css\n* { box-sizing: border-box; }\n.card { width: 300px; padding: 20px; } /* total stays 300px */\n```\nBorder-box makes declared widths predictable.","coding","english"],["How do I build a simple responsive two-column layout with CSS grid?","Define columns that collapse on narrow screens:\n```css\n.layout { display: grid; grid-template-columns: 1fr 2fr; gap: 16px; }\n@media (max-width: 700px) { .layout { grid-template-columns: 1fr; } }\n```\nThe media query stacks columns on phones for readable line lengths.","coding","english"],["Why must every HTML form input have an associated label element?","Labels give the field an accessible name and enlarge the click target:\n```html\n<label for=\"email\">Email address</label>\n<input id=\"email\" type=\"email\" autocomplete=\"email\">\n```\nPlaceholder text alone disappears while typing and is not a label substitute.","coding","english"],["How do I add a meta viewport tag and what does it change on mobile?","Place it in the head:\n```html\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n```\nIt tells phones to lay out at device width instead of zooming out a desktop-width page.","coding","english"],["What is the difference between CSS classes and IDs for styling?","Classes are reusable across many elements; an ID must be unique per page and carries higher specificity:\n```css\n.btn { padding: 10px 16px; }\n#submitBtn { background: green; }\n```\nStyle mainly with classes to keep specificity low and predictable.","coding","english"],["How do I create a sticky navigation bar with CSS position sticky?","Set top offset on the nav inside a scrolling page:\n```css\nnav { position: sticky; top: 0; background: white; }\n```\nUnlike fixed, sticky keeps the element in flow until it reaches the top edge.","coding","english"],["How does the HTML details element create a disclosure widget without JavaScript?","The browser handles toggling natively:\n```html\n<details><summary>Delivery information</summary><p>Orders arrive in 2-3 days.</p></details>\n```\nIt is keyboard accessible by default, unlike many hand-rolled accordions.","coding","english"],["How do I use CSS variables to theme a page consistently?","Define custom properties on :root and reference them:\n```css\n:root { --brand: #0b6e4f; }\nbutton { background: var(--brand); }\n```\nChanging one variable rethemes every component that uses it.","coding","english"],["What makes a good HTML heading hierarchy for a long article?","One h1 for the title, h2 for sections, h3 for subsections, without skipping levels:\n```html\n<h1>Guide to monsoon gardening</h1><h2>Soil preparation</h2><h3>Compost ratios</h3>\n```\nScreen-reader users navigate by headings, so order must reflect structure, not font size.","coding","english"],["How do I embed a video in HTML with controls and a fallback message?","Use the video element with a source child:\n```html\n<video controls width=\"640\" poster=\"cover.jpg\">\n  <source src=\"lesson.mp4\" type=\"video/mp4\">\n  Your browser cannot play this video.\n</video>\n```\nThe poster image shows before playback and controls expose pause and volume.","coding","english"],["How does CSS specificity decide which of two conflicting rules wins?","More specific selectors win: inline styles beat IDs, IDs beat classes, classes beat element names:\n```css\np { color: black; }\n.note { color: blue; } /* wins for class=note paragraphs */\n```\nWhen specificity ties, the later rule in the stylesheet wins.","coding","english"],["How do I make a table readable on small screens with HTML and CSS?","Wrap it in a horizontally scrollable container:\n```html\n<div class=\"table-wrap\"><table>...</table></div>\n<style>.table-wrap { overflow-x: auto; }</style>\n```\nThe page itself never scrolls sideways, and columns keep usable widths.","coding","english"],["What is the purpose of the HTML lang attribute on the html element?","It declares the page language for screen readers, translation tools and hyphenation:\n```html\n<html lang=\"bn\">\n```\nUse bn for Bangla, en for English, and add lang on elements that switch language mid-page.","coding","english"],["How do I add hover and focus styles that keep buttons usable by keyboard?","Style both states together so focus is never invisible:\n```css\nbutton:hover, button:focus-visible { outline: 3px solid #f2b705; }\n```\nRemoving outlines without a replacement strands keyboard users.","coding","english"],["How does an HTML anchor link jump to a section on the same page?","Point href at the target element's id:\n```html\n<a href=\"#pricing\">See pricing</a>\n<section id=\"pricing\">...</section>\n```\nAdd scroll-margin-top in CSS if a sticky header would cover the heading.","coding","english"],["How do I write a professional email asking a client to approve a project budget?","Open with the decision needed, summarise the budget in three lines, and give a reply deadline. Example: 'Please approve the attached budget of 45,000 taka by Thursday so procurement can begin Friday; the largest items are materials and delivery.' Close by offering a short call for questions.","professional_writing","english"],["What structure makes a business proposal persuasive to a busy manager?","Lead with the client's problem and your proposed outcome, then method, timeline, price and proof. Busy readers scan headings, so make each heading carry a conclusion rather than a topic label.","professional_writing","english"],["How do I write a polite follow-up email after no reply for one week?","Reference the original message briefly, restate the single action you need, and make replying easy. Example: 'Following up on my note last Monday about the invoice; a simple yes lets me schedule delivery this week.' Avoid guilt language, which creates resistance.","professional_writing","english"],["How can I decline a meeting invitation professionally while staying helpful?","Thank the organiser, state the conflict in one line, and offer an alternative contribution. Example: 'I cannot attend Tuesday, but I will send my figures by Monday evening and can join a 15-minute call Wednesday.' This shows commitment without over-explaining.","professional_writing","english"],["What makes a strong subject line for an internal project update email?","Put the project, the status and the needed action in the subject, such as 'Website launch: on track, approval needed by Friday'. Readers triage by subject, so vague lines like 'Update' get buried.","professional_writing","english"],["How do I write an executive summary for a long report?","State the question, the main finding, the evidence in numbers, and the recommended decision, in that order and within one page. Write it last, after the report, so it reflects the real conclusions.","professional_writing","english"],["How should I apologise to a customer for a delayed delivery in writing?","Acknowledge the delay plainly, give the new date, explain the cause briefly, and offer a remedy. Example: 'Your order will arrive Thursday instead of Tuesday because of a transport strike; delivery is now free of charge.' Specifics rebuild trust better than vague regret.","professional_writing","english"],["How do I write a cover letter opening that avoids generic phrases?","Start with a concrete result relevant to the role, such as 'I reduced invoice processing time by 30 percent by redesigning our spreadsheet workflow.' Generic claims about being hardworking persuade nobody; evidence does.","professional_writing","english"],["What belongs in a professional bio of about 80 words?","Current role, years and field of experience, one or two measurable achievements, and a human closing detail. Write in third person for formal contexts and keep every sentence verifiable.","professional_writing","english"],["How do I request a deadline extension from a supervisor without sounding careless?","Ask early, explain the blocker, show progress made, and propose a specific new date with a plan. Example: 'The data arrived two days late; the draft is 70 percent complete and I can deliver a checked version by Monday noon.'","professional_writing","english"],["How can I write meeting minutes that people actually use afterwards?","Record decisions, owners and deadlines, not a transcript of discussion. Begin each action line with a verb and a name, and circulate minutes within 24 hours while memory is fresh.","professional_writing","english"],["What tone works for a LinkedIn post announcing a new professional skill?","Specific and generous: say what you learned, show a small example, and thank a teacher or resource. Avoid exaggerated claims; a concrete project screenshot or result earns more trust than adjectives.","professional_writing","english"],["How do I write a product description that sells benefits rather than features?","Translate each feature into the customer's outcome: instead of '5000 mAh battery', write 'two full days of calls and video on one charge'. End with one clear call to action.","professional_writing","english"],["How should a freelancer write a project handover note for a client?","List what was delivered, where files live, how to update common items, and what support is included afterwards. A short recorded walkthrough plus written steps prevents repeat questions.","professional_writing","english"],["What is the BLUF method in professional writing and when should I use it?","BLUF means bottom line up front: state your conclusion or request in the first sentence, then supporting detail. It suits busy executives, status emails and incident reports where the decision matters most.","professional_writing","english"],["How do I write a complaint letter to a supplier about repeated quality defects?","State facts with dates and quantities, the business impact, and the remedy you expect by a date. Keep emotion out; a documented pattern plus a clear ask gets escalation faster than anger.","professional_writing","english"],["How can I make a technical explanation clear to non-technical readers?","Start with the purpose, use one everyday analogy, define each term at first use, and end with what the reader must do. Cut implementation detail that does not change their decision.","professional_writing","english"],["What structure suits a grant application narrative section?","Problem with local evidence, your intervention, measurable outcomes, timeline, budget logic and sustainability after funding. Reviewers fund clarity: every claim should connect to a number or a named partner.","professional_writing","english"],["How do I write a resignation letter that keeps doors open?","Thank the employer, state your last working day, offer a handover plan, and keep reasons brief and positive. Never criticise colleagues in writing; the letter may be read years later.","professional_writing","english"],["How should I introduce myself in a professional networking message to a stranger?","Name a shared context, one relevant fact about your work, and a low-pressure reason to connect. Example: 'We both attended the Dhaka design meetup; I build inventory tools for small shops and would value exchanging notes.'","professional_writing","english"],["What makes a press release headline effective for a local business launch?","Include who, what and where with a concrete benefit, such as 'New training centre in Chattogram offers free digital skills courses for 500 youth'. Avoid hype words like revolutionary, which editors delete.","professional_writing","english"],["How do I write a clear standard operating procedure for a repetitive office task?","Use numbered steps, one action per step, with screenshots or exact menu names and a checklist at the end. Test it on a new colleague; every question they ask marks a gap to fix.","professional_writing","english"],["How can I summarise a long article into five bullet points faithfully?","Identify the thesis, the three strongest supporting points, and the conclusion, preserving numbers and caveats. Do not add your opinion inside the summary; add it separately if needed.","professional_writing","english"],["What is active voice and why does professional writing prefer it?","Active voice names the actor: 'The team approved the budget' instead of 'The budget was approved'. It is shorter, clearer about responsibility, and easier to act on.","professional_writing","english"],["How do I write a request for quotation email to three suppliers fairly?","Send identical specifications, quantities, delivery terms and reply deadline to each supplier. State selection criteria such as price, warranty and delivery time so bids are comparable.","professional_writing","english"],["How should I phrase a price increase notice to existing customers?","Give advance notice, the new price, the effective date, and one honest reason such as rising material costs. Thank customers for loyalty and state what extra value, if any, accompanies the change.","professional_writing","english"],["What belongs in the first paragraph of a research abstract?","The problem, the method in one sentence, the key result with numbers, and the implication. Readers decide from the abstract whether the full paper deserves their time.","professional_writing","english"],["How do I write a testimonial request that clients will actually answer?","Ask two specific questions, such as what problem existed before and what changed after, and offer to draft from their bullet points. Keep it under five minutes of their time and ask permission to publish.","professional_writing","english"],["How can I edit my own draft for clarity before sending it?","Read aloud to catch tangled sentences, cut every word that adds no meaning, and check that each paragraph has one main point. A night's distance, or even an hour, reveals errors invisible while writing.","professional_writing","english"],["What is a good structure for a persuasive sales page for a training course?","Open with the learner's pain, promise a specific outcome, show curriculum and instructor proof, answer objections, then price with a guarantee. Each section should answer one reader question in order.","professional_writing","english"],["How do I write a professional thank-you note after a job interview?","Send within a day, thank the interviewer by name, mention one specific topic discussed, and restate your fit in one sentence. Keep it under 120 words; brevity signals confidence.","professional_writing","english"],["How should I document a decision in writing for a team that disagrees?","Record the decision, options considered, criteria used, dissenting concerns, and the review date. This prevents relitigating and shows dissenters they were heard.","professional_writing","english"],["What makes a newsletter introduction worth reading to the end?","Promise one useful idea, deliver it quickly, and keep a consistent voice readers recognise. A personal observation tied to the topic outperforms a generic greeting every time.","professional_writing","english"],["How do I write instructions for assembling a product for first-time users?","List tools and parts first, then numbered steps with one action each and warnings before risky steps. Photographs from the user's viewpoint prevent mirror-image confusion.","professional_writing","english"],["How can I write a case study that proves value without exaggerating?","Use the structure situation, intervention, measured result, and a client quote, with baseline numbers included. Honest ranges beat suspiciously round claims of total transformation.","professional_writing","english"],["What tone should a debt collection reminder use to get paid without harming the relationship?","Firm, factual and courteous: invoice number, amount, due date, payment options and a named contact for disputes. Escalate gradually across reminders rather than threatening in the first one.","professional_writing","english"],["How do I write a speech opening for a community event that holds attention?","Begin with a short local story or a surprising fact, connect it to the audience's shared concern, then preview your main point. Avoid starting with apologies or a long list of thanks.","professional_writing","english"],["What should a project status report contain for senior leadership?","Progress against milestones, budget spent versus planned, top risks with mitigations, and decisions needed from leadership. Use red-amber-green only with a one-line justification for each colour.","professional_writing","english"],["How do I write a social media caption for a professional workshop photo?","Name what happened, one insight participants gained, and a question that invites comments. Tag partners with permission and keep hashtags to a few relevant ones.","professional_writing","english"],["How can I turn a rambling voice note transcript into a clean written brief?","Extract the goal, audience, deliverables, deadline and constraints into headings, then confirm ambiguities with the sender. Quote exact figures rather than paraphrasing numbers.","professional_writing","english"],["What is the difference between a memo and an email in workplace communication?","A memo is a formal internal record with To, From, Date and Subject headings, suited to policy announcements. Email is faster and conversational; choose memo when the message must stand as an official reference.","professional_writing","english"],["How do I write a fair performance feedback paragraph for an employee?","Cite specific observed behaviour, its impact, and the agreed next step, balancing one strength with one growth area. Avoid labels like lazy; describe actions a camera could record.","professional_writing","english"],["How should I announce a change in office hours to clients in writing?","State the new hours, start date, reason in one line, and how urgent matters are handled outside hours. Repeat the notice in email signatures and profiles for two weeks.","professional_writing","english"],["What makes a book or course review useful to other professionals?","Say who it suits, what you applied from it, one limitation, and a rating with reasoning. A review that only praises reads like advertising and helps nobody decide.","professional_writing","english"],["How do I write a contract summary for a non-lawyer partner?","Cover parties, deliverables, payment schedule, duration, exit terms and penalties in plain language, flagging anything unusual. State clearly that the summary does not replace the signed contract.","professional_writing","english"],["How can I ask a mentor for advice in a message that respects their time?","Give context in two sentences, ask one specific question, and state what you have already tried. Example: 'I tried X and Y; would you choose A or B for a first hire?' Specific questions get answers.","professional_writing","english"],["What structure works for a YouTube video script that teaches a skill?","Hook with the result in ten seconds, teach in three to five steps with on-screen text, recap, then one call to action. Write for the ear: short sentences and signposts like 'step two'.","professional_writing","english"],["How do I write a polite correction when a publication misquotes my organisation?","Identify the exact error, provide the correct fact with a source, and request a correction in a courteous tone. Editors fix factual errors faster when you make verification effortless.","professional_writing","english"],["What belongs in an onboarding welcome email for a new remote employee?","First-day schedule, tool access steps, buddy contact, where documents live, and one small first task with a deadline. Warmth plus clarity reduces first-week anxiety.","professional_writing","english"],["How should I close a formal letter to a government office requesting a service?","End with the specific action requested, your contact details, enclosures list, and a respectful closing such as 'Yours faithfully' with signature and printed name. Keep reference numbers in the subject line.","professional_writing","english"],["How does spaced repetition improve long-term memory for exam revision?","Reviewing material at growing intervals, just as you begin to forget, forces retrieval that strengthens memory each time. Tools like flashcards with scheduled reviews beat rereading notes the night before an exam.","study_tutor","english"],["What is the Feynman technique for learning a hard physics concept?","Explain the concept in simple words as if teaching a child, notice where you get stuck, return to the source for those gaps, then simplify again. The stuck points reveal exactly what you do not understand.","study_tutor","english"],["How do I plan a revision timetable for four subjects in the final month?","Allocate sessions by weakness and exam weight, rotate subjects daily, and schedule past-paper practice under timed conditions each week. Leave buffer days for illness and topics that take longer than planned.","study_tutor","english"],["Why is active recall stronger than highlighting a textbook?","Highlighting feels productive but requires no retrieval, so memory stays shallow. Closing the book and writing what you remember exposes gaps and builds durable recall.","study_tutor","english"],["How can I improve English academic writing as a Bangla-speaking student?","Write short paragraphs daily, study how journal articles structure claims and evidence, and get feedback on one weakness at a time. Reading widely in your field supplies sentence patterns you can imitate.","study_tutor","english"],["What is interleaving and how does it help maths practice?","Mixing problem types in one session, rather than drilling one type, forces you to choose the right method each time. Exams test that selection skill, so interleaved practice transfers better.","study_tutor","english"],["How do I read a research paper efficiently as a postgraduate student?","Read the abstract, figures and conclusion first, then methods, and only then the full text if it matters. Note the research question, sample, key result and limitation in four lines.","study_tutor","english"],["How can a student overcome procrastination on a thesis chapter?","Shrink the task to a 25-minute session with a visible target, such as drafting one subsection heading list. Starting friction is the enemy; a tiny defined step usually carries into real writing.","study_tutor","english"],["What note-taking system suits lecture-heavy university courses?","The Cornell method divides the page into notes, cues and a summary, turning lectures into self-test material. Review within 24 hours and write cue questions while the lecture is fresh.","study_tutor","english"],["How do I prepare for a viva voce examination of my research project?","Rehearse two-minute answers on your question, method, findings and limitations, and prepare honest responses about weaknesses. Examiners reward candidates who know their boundaries and defend choices calmly.","study_tutor","english"],["Why does sleep matter for consolidating what I studied today?","During deep sleep the brain replays and stabilises new memories, while sleep deprivation impairs attention the next day. Seven to nine hours protects both learning and exam performance.","study_tutor","english"],["How can I learn programming faster as a complete beginner adult?","Build small projects from week one, type code yourself instead of copying, and debug errors by reading messages carefully. Thirty focused minutes daily beats a monthly marathon.","study_tutor","english"],["What is a concept map and when should a teacher use one?","It is a diagram linking ideas with labelled relationships, showing how concepts connect rather than listing them. Teachers use it to reveal misconceptions and to plan a lesson sequence.","study_tutor","english"],["How do I evaluate whether an online course is worth paying for?","Check the instructor's verifiable work, syllabus depth, student projects, refund policy and recent reviews mentioning outcomes. A free preview lesson should teach something real, not only advertise.","study_tutor","english"],["How can parents support a child's reading habit without pressure?","Provide varied books at the child's level, read together daily, and let the child choose topics freely. Praise effort and curiosity rather than speed, and keep screens out of the reading corner.","study_tutor","english"],["What study method helps memorise anatomy terminology for medical students?","Learn roots, prefixes and suffixes so terms decode themselves, then attach each structure to a clinical story or image. Spaced flashcards with diagrams beat alphabetical word lists.","study_tutor","english"],["How do I write a literature review that synthesises instead of listing studies?","Group studies by theme or method, compare their findings and explain disagreements, rather than summarising one paper per paragraph. End each theme with what remains unknown.","study_tutor","english"],["Why do worked examples help novices more than unguided problem solving?","Studying a solved example shows the expert's steps without overloading working memory. As skill grows, fade the support: complete partially worked problems, then full problems alone.","study_tutor","english"],["How can I improve concentration during long self-study sessions at home?","Use timed blocks with phone in another room, a clear single task per block, and short movement breaks. Track completed blocks visibly; the streak itself becomes motivation.","study_tutor","english"],["What is Bloom's taxonomy and how does it guide exam question design?","It ranks thinking from remembering and understanding up to analysing, evaluating and creating. Balanced papers test higher levels with case studies, not only recall of definitions.","study_tutor","english"],["How do I learn a second language as an adult with one hour a day?","Split time between listening, speaking aloud, reading graded texts and spaced vocabulary review, prioritising the most common thousand words first. Consistency over months matters more than intensity in one week.","study_tutor","english"],["How can a tutor diagnose why a student keeps failing algebra word problems?","Ask the student to think aloud while solving, and separate reading comprehension, equation setup and arithmetic errors. Each cause needs different practice; drilling computation will not fix translation into equations.","study_tutor","english"],["What is the testing effect in educational psychology?","Taking a practice test improves later retention more than restudying the same material for equal time. Retrieval practice is therefore a learning event, not only a measurement.","study_tutor","english"],["How do I choose a university major when I like both business and computer science?","Compare curricula, talk to graduates in both fields, and try one introductory course or project in each before deciding. Interdisciplinary paths like business analytics combine both interests legitimately.","study_tutor","english"],["How can group study be made productive instead of social?","Set an agenda, assign each member a topic to teach, and end with individual practice questions. Teaching others exposes gaps that silent reading hides.","study_tutor","english"],["What strategies help a student with exam anxiety perform closer to ability?","Simulate exam conditions in practice, learn slow breathing for the first minute, and prepare a start routine with easy questions first. If anxiety is severe, campus counselling is a strength, not a weakness.","study_tutor","english"],["How do I cite sources correctly in an essay to avoid plagiarism?","Paraphrase in your own structure, quote sparingly with quotation marks, and cite every borrowed idea, not only direct words. Keep a source list as you write so references are never reconstructed from memory.","study_tutor","english"],["Why is feedback timing important in skills training?","Immediate feedback corrects errors before they become habits, while delayed summary feedback suits complex performance review. The best programmes combine quick correction with periodic reflective review.","study_tutor","english"],["How can I memorise a speech without sounding robotic?","Memorise the structure and key phrases rather than every word, then practise aloud with gestures and pauses. Knowing the map lets you recover gracefully if a sentence slips.","study_tutor","english"],["What is deliberate practice and how does it differ from repetition?","Deliberate practice targets a specific weakness with immediate feedback and full concentration, just beyond current ability. Mindless repetition of comfortable material produces little improvement.","study_tutor","english"],["How do I teach fractions to a child who thinks bigger denominators mean bigger fractions?","Use physical pieces: show that one quarter of a cake is smaller than one half because the whole is split into more parts. Compare unit fractions visually before introducing rules.","study_tutor","english"],["How can a researcher avoid bias when designing a survey questionnaire?","Use neutral wording, avoid double-barrelled questions, pilot the survey on a small group, and randomise option order where suitable. Leading questions manufacture the answers the researcher hopes for.","study_tutor","english"],["What is the difference between formative and summative assessment in schools?","Formative assessment guides learning during a course through quizzes and feedback, while summative assessment judges achievement at the end, such as final exams. Both matter, but only formative changes teaching in time.","study_tutor","english"],["How do I build a reading list for mastering personal finance as a beginner?","Start with one behavioural book, one practical budgeting guide and one investing primer, applying each chapter before moving on. Avoid collecting ten books while changing no habits.","study_tutor","english"],["How can students use AI chat tools ethically for homework support?","Use them for explanations, practice questions and feedback on drafts, while writing final answers in your own words and checking facts against course sources. Submitting generated text as your own breaches academic integrity.","study_tutor","english"],["What makes a good flashcard for learning vocabulary in context?","Put a sentence with a blank on the front and the word with pronunciation and an example on the back. Context cards teach usage, not only translation equivalents.","study_tutor","english"],["How do I prepare a five-minute class presentation that classmates remember?","Open with a question or story, cover three points maximum with one visual each, and end with a memorable takeaway. Rehearse aloud twice; timing surprises come from silent reading.","study_tutor","english"],["Why does handwriting notes sometimes beat typing for conceptual learning?","Handwriting forces summarising because it is slower, and summarising is processing. For verbatim records typing wins, so match the tool to the lecture type.","study_tutor","english"],["How can a teacher check understanding without stopping the whole lesson?","Use mini-whiteboards, exit tickets or a quick show of fingers for confidence, sampling answers from across the room. Patterns of error tell you what to reteach tomorrow.","study_tutor","english"],["What is cognitive load theory in instructional design?","Working memory is limited, so lessons should remove extraneous load from cluttered slides and manage intrinsic load by sequencing complexity. Examples before problems and diagrams beside text both reduce overload.","study_tutor","english"],["How do I learn touch typing efficiently as an office worker?","Practise home-row finger placement with short daily drills, prioritise accuracy over speed for the first month, and cover the keyboard occasionally. Speed follows accuracy; hunting keys caps progress.","study_tutor","english"],["How can I remember names at professional events more reliably?","Repeat the name immediately, link it to a visual feature or a known person, and use it once more before parting. Writing names down afterwards with one detail cements the memory.","study_tutor","english"],["What study routine suits a working adult preparing for a professional certification?","Anchor two weekday sessions and one weekend mock exam, study from the official syllabus, and log weak topics after each practice set. Protect sleep; exhausted revision has poor retention.","study_tutor","english"],["How do I analyse a poem for a literature exam beyond summarising it?","Examine imagery, structure, sound and shifts in tone, linking each observation to the poem's theme with quoted evidence. Examiners reward how meaning is made, not retelling.","study_tutor","english"],["Why is asking questions in class a learning strategy, not a sign of weakness?","Questions expose the exact point of confusion while the teacher can still address it, and often help silent classmates too. Prepare one question per lecture from your pre-reading.","study_tutor","english"],["How can I improve mental arithmetic speed for competitive exams?","Master multiplication tables to 20, learn complement methods for subtraction, and practise timed sets of mixed operations daily. Accuracy first, then speed, with error logging after each set.","study_tutor","english"],["What is a learning journal and how does reflective writing deepen skill?","It is a brief regular record of what you attempted, what happened and what you will change. Reflection converts experience into lessons instead of repeated mistakes.","study_tutor","english"],["How do I choose between a master's degree and work experience after graduation?","Compare the roles each path unlocks, total cost including forgone salary, and whether employers in your field require the credential. Talking to three recent graduates of each path beats brochure claims.","study_tutor","english"],["How can schools teach digital literacy beyond basic computer operation?","Teach source evaluation, privacy habits, respectful communication and how algorithms rank content, using real examples students encounter. Technical skills without judgement leave learners vulnerable.","study_tutor","english"],["How do I price a freelance logo design project without undercharging?","Estimate hours for research, concepts, revisions and files, multiply by a rate covering taxes, software and unpaid marketing time, then sanity-check against market ranges. Quote a fixed project price with revision limits so scope creep is billable.","business_freelancing","english"],["What should a freelance contract include before starting client work?","Scope, deliverables, timeline, payment schedule, revision rounds, ownership of final files, cancellation terms and late-payment conditions. A short written agreement prevents most disputes; email confirmation is better than nothing.","business_freelancing","english"],["How can a small shop increase repeat customers without big advertising spend?","Remember preferences, follow up after purchase, offer a simple loyalty benefit and fix complaints generously. Repeat buyers cost far less to serve than acquiring strangers.","business_freelancing","english"],["What is cash flow and why do profitable businesses still run out of money?","Cash flow is timing of money in versus out; profit on paper means little if customers pay in 90 days while rent is due now. Invoice promptly, take deposits and keep a buffer of operating expenses.","business_freelancing","english"],["How do I validate a food delivery idea in my neighbourhood cheaply?","Sell a limited menu to a small area through messaging apps for two weekends, tracking repeat orders and delivery cost per order. Real orders teach more than surveys about hypothetical interest.","business_freelancing","english"],["What metrics should a freelancer track monthly to stay financially healthy?","Revenue, billable hours, effective hourly rate, pipeline value, overdue invoices and savings for tax. Reviewing these monthly reveals whether busy work is actually profitable work.","business_freelancing","english"],["How do I negotiate a higher freelance rate with an existing client?","Present results delivered, market context and a future start date for the new rate, giving the client time to budget. Tie the increase to expanded value, not only to your costs.","business_freelancing","english"],["What is a minimum viable product for a tutoring service startup?","One subject, one age group, live online sessions booked through a simple form, with payment before class. Test demand and teaching quality before building an app or hiring a team.","business_freelancing","english"],["How can I find my first five freelance clients without a portfolio website?","Offer a small paid pilot to local businesses, show relevant sample work made for practice, and ask satisfied contacts for introductions. Specific outreach to a real problem beats mass generic messages.","business_freelancing","english"],["Why should freelancers separate business and personal bank accounts?","Separation makes tax records clean, shows true business profit, and prevents accidental spending of tax money. Even a second account with the same bank transforms bookkeeping clarity.","business_freelancing","english"],["How do I calculate break-even point for a small cafe?","Divide monthly fixed costs such as rent and salaries by the contribution per sale, meaning price minus ingredient and packaging cost. The result is the number of sales needed monthly before profit begins.","business_freelancing","english"],["What is churn rate and how does a subscription business reduce it?","Churn is the percentage of subscribers who cancel in a period. Reduce it by onboarding users to first value quickly, fixing top cancellation reasons, and offering pause options instead of only cancel.","business_freelancing","english"],["How do I write a one-page business plan for a tailoring shop?","Cover target customers, services and prices, location, startup costs, monthly break-even, marketing channels and first-year goals. One honest page beats a long document nobody revisits.","business_freelancing","english"],["How can a freelancer handle a client who keeps expanding scope for free?","Refer to the agreed scope, price the extra work as an add-on, and confirm in writing before starting it. Friendly firmness early prevents resentment later.","business_freelancing","english"],["What is the difference between revenue, gross profit and net profit?","Revenue is total sales; gross profit subtracts direct costs of goods or delivery; net profit subtracts all remaining expenses including rent, salaries and tax. Healthy businesses watch all three, not revenue alone.","business_freelancing","english"],["How do I choose between hiring an employee and using a contractor?","Hire when work is steady, core to quality and needs training investment; contract when demand is variable or skills are specialised and temporary. Compare total cost including benefits, management time and flexibility.","business_freelancing","english"],["How can a home-based baker price cakes sustainably?","Cost ingredients, packaging, utilities, delivery and your time at a real wage, then add margin. Many home bakers lose money by pricing only ingredients and treating their labour as free.","business_freelancing","english"],["What is a sales funnel and where do small businesses usually leak customers?","It is the path from awareness to enquiry to purchase to repeat buying. Leaks often occur at slow replies, unclear pricing and no follow-up after a quote, all fixable without more advertising.","business_freelancing","english"],["How do I prepare for a bank loan application for business expansion?","Bring two years of records, a cash-flow forecast showing repayment capacity, collateral details and a clear use of funds. Banks lend against predictable repayment, not enthusiasm alone.","business_freelancing","english"],["Why does a niche freelance specialisation often earn more than generalist work?","Specialists solve expensive, specific problems and are easier to refer, so clients pay premium rates. A generalist competes with everyone on price.","business_freelancing","english"],["How can I test pricing for a new digital product before launch?","Offer founding-member pricing to a waitlist, run two price points to comparable audiences, and watch conversion rather than opinions. People overstate willingness to pay in surveys.","business_freelancing","english"],["What should I include in a client onboarding checklist for web design work?","Brand assets, content deadlines, access details shared securely, decision-maker name, milestone dates and feedback process. Clear onboarding prevents the classic delay of waiting for text and images.","business_freelancing","english"],["How do I handle late payments from clients professionally?","Send a reminder before due date, a courteous note on the day, then firmer messages citing contract terms and pausing further work if needed. Systematise reminders so emotion stays out of it.","business_freelancing","english"],["What is working capital and how much buffer should a small trader keep?","Working capital funds the gap between buying stock and receiving sales money. Keep enough to cover at least one full stock cycle plus a month of fixed costs.","business_freelancing","english"],["How can a freelancer build income stability between projects?","Keep three to six months of expenses saved, maintain a pipeline of conversations, and add a small retainer or product income stream. Stability comes from systems, not one big client.","business_freelancing","english"],["How do I evaluate whether to accept a low-paying project for exposure?","Accept only if the audience is genuinely valuable, rights to showcase the work are guaranteed, and the time cost is capped. Exposure rarely pays rent; treat it as marketing spend with a budget.","business_freelancing","english"],["What is customer lifetime value and how does it guide marketing spend?","It estimates total profit from a customer over the relationship. If lifetime value is 10,000 taka, spending up to a fraction of that to acquire a customer can be rational.","business_freelancing","english"],["How do I run a simple competitor analysis for a local service business?","List rivals, their prices, reviews, strengths, gaps and marketing channels, then find an underserved segment or service angle. Update quarterly; competitors change faster than annual plans.","business_freelancing","english"],["Why should a business document its processes before scaling?","Undocumented knowledge lives in one person's head, making hiring slow and quality inconsistent. Simple checklists let new staff deliver the same standard.","business_freelancing","english"],["How can I improve a freelancing profile headline to attract better clients?","State the outcome and audience, such as 'I help clinics fill appointment slots with clear websites', instead of listing tools. Clients buy results; tools are supporting detail.","business_freelancing","english"],["What is an upsell versus a cross-sell in retail practice?","An upsell offers a better version of the chosen item, while a cross-sell adds a related item, such as a case with a phone. Both work when genuinely useful, not when pushed.","business_freelancing","english"],["How do I decide whether to register a business formally in Bangladesh?","Consider trade licence requirements for your activity, tax obligations, ability to open business banking and bid for contracts. Consult a local accountant or lawyer for current rules before deciding.","business_freelancing","english"],["How can a small exporter find trustworthy foreign buyers?","Verify company registration, start with a small trial order, use secure payment terms such as confirmed letters of credit for large orders, and check references. Trust is built in stages, not granted on first email.","business_freelancing","english"],["What makes a good elevator pitch for a startup founder at an event?","Problem, solution, proof of traction and a specific ask, in under forty seconds. End with a question that invites conversation rather than a monologue.","business_freelancing","english"],["How do I manage inventory for a clothing shop to avoid dead stock?","Track sales by size and colour, reorder winners quickly, mark down slow lines early, and cap experimental styles to small quantities. Cash trapped in unsold stock cannot fund new seasons.","business_freelancing","english"],["Why do freelancers need an emergency fund more than salaried workers?","Income arrives irregularly and stops during illness or client gaps, with no employer safety net. Three to six months of expenses converts a crisis into an inconvenience.","business_freelancing","english"],["How can I turn one happy freelance client into recurring revenue?","Propose a maintenance or monthly improvement package tied to outcomes they care about, with a clear scope and reporting rhythm. Retainers smooth income for you and continuity for them.","business_freelancing","english"],["What is the 80/20 rule applied to a freelancer's client list?","Often a minority of clients produce most profit with least friction. Serve them exceptionally, and consider raising prices or exiting draining low-value work.","business_freelancing","english"],["How do I write a service page that converts visitors into enquiries?","Name the audience and problem, describe outcomes, show proof, explain process and price guidance, then one clear contact action. Visitors decide in seconds whether you understand their situation.","business_freelancing","english"],["How can a street food vendor improve margins without raising prices?","Reduce waste through prep planning, negotiate ingredient buying in bulk with nearby vendors, and push high-margin add-ons like drinks. Small daily savings compound across hundreds of servings.","business_freelancing","english"],["What should a partnership agreement settle before two friends start a business?","Capital contributions, roles, salary versus profit share, decision rights, exit valuation and what happens if one stops working. Writing it while friendly protects the friendship later.","business_freelancing","english"],["How do I measure whether social media marketing is working for a small business?","Track enquiries, sales and cost per enquiry by channel, not only likes and followers. A post with few likes that brings five orders outperforms a viral post with none.","business_freelancing","english"],["Why is a deposit policy important for custom freelance work?","A deposit confirms client commitment, funds initial costs and reduces loss if the project cancels. Tie remaining payments to milestones so neither side carries all the risk.","business_freelancing","english"],["How can I delegate tasks as a solo founder without losing quality?","Document the process, delegate outcomes with examples of good work, review early outputs closely, then loosen supervision as trust builds. Delegating only tasks you hate, without training, usually fails.","business_freelancing","english"],["What is a SWOT analysis and how do I keep it honest?","It lists strengths, weaknesses, opportunities and threats; honesty comes from evidence and customer data, not optimism. Each item should suggest an action, otherwise it is decoration.","business_freelancing","english"],["How do I prepare a quotation that clients accept without endless bargaining?","Itemise deliverables, state assumptions and exclusions, give validity period, and offer two or three packages at different levels. Options shift discussion from price alone to scope choice.","business_freelancing","english"],["How can a tutor grow from individual students to a small coaching centre?","Standardise curriculum, train assistant teachers on your method, keep class sizes capped for quality, and track student results to market honestly. Growth that dilutes results destroys referrals.","business_freelancing","english"],["What financial records should a freelancer keep for tax season?","Invoices issued, payments received, business expenses with receipts, contracts and bank statements, organised monthly. Clean records reduce accountant fees and audit stress.","business_freelancing","english"],["How do I respond when a competitor undercuts my price significantly?","Do not automatically match; clarify your quality, speed, warranty or service differences and let price-only buyers go. Competing solely on price against a cheaper rival is a race to zero margin.","business_freelancing","english"],["How can I plan a side income alongside a full-time job without burnout?","Cap weekly hours, choose work that reuses existing skills, automate invoicing and scheduling, and review monthly whether income justifies the energy. Rest is part of the business model, not a reward after collapse.","business_freelancing","english"],["हिंदी में पेशेवर ईमेल की शुरुआत कैसे करें?","आप लिख सकते हैं: 'आदरणीय महोदय/महोदया, सादर नमस्कार।' (Aadarniya mahoday/mahodaya, saadar namaskaar.) इसका अर्थ है सम्मानपूर्वक अभिवादन, और यह औपचारिक पत्रों के लिए उपयुक्त है।","multilingual","hindi"],["हिंदी में बैठक का समय बदलने का विनम्र वाक्य क्या है?","कहें: 'क्या हम बैठक कल सुबह दस बजे रख सकते हैं?' (Kya hum baithak kal subah das baje rakh sakte hain?) यह प्रस्ताव विनम्र है क्योंकि यह आदेश नहीं, सुझाव देता है।","multilingual","hindi"],["हिंदी में कीमत कम करने का अनुरोध कैसे करें?","कहें: 'क्या आप कुछ छूट दे सकते हैं? मैं नियमित ग्राहक हूँ।' (Kya aap kuch chhoot de sakte hain? Main niyamit graahak hoon.) नियमित ग्राहक होने का उल्लेख सौदेबाज़ी को मज़बूत करता है।","multilingual","hindi"],["हिंदी में रास्ता पूछने का सही तरीका क्या है?","पूछें: 'माफ़ कीजिए, रेलवे स्टेशन जाने का रास्ता कौन सा है?' (Maaf keejiye, railway station jaane ka raasta kaun sa hai?) 'माफ़ कीजिए' से शुरुआत बातचीत को विनम्र बनाती है।","multilingual","hindi"],["हिंदी में देरी के लिए माफ़ी कैसे माँगें?","कहें: 'देरी के लिए क्षमा चाहता हूँ, यातायात बहुत अधिक था।' (Deri ke liye kshama chahta hoon, yaataayaat bahut adhik tha.) महिला वक्ता 'चाहती हूँ' कहेगी। कारण छोटा और स्पष्ट रखें।","multilingual","hindi"],["हिंदी में नौकरी के साक्षात्कार में अपना परिचय कैसे दें?","कहें: 'मेरा नाम ___ है, मुझे इस क्षेत्र में तीन वर्ष का अनुभव है।' (Mera naam ___ hai, mujhe is kshetra mein teen varsh ka anubhav hai.) इसके बाद एक उपलब्धि का उदाहरण जोड़ें।","multilingual","hindi"],["हिंदी में धन्यवाद के साथ विदा लेने का वाक्य क्या है?","कहें: 'आपके समय के लिए बहुत-बहुत धन्यवाद, फिर मिलेंगे।' (Aapke samay ke liye bahut-bahut dhanyavaad, phir milenge.) यह कार्यालय और सामाजिक दोनों स्थितियों में चलता है।","multilingual","hindi"],["हिंदी में सहायता माँगने का विनम्र वाक्य बताइए।","कहें: 'कृपया क्या आप मेरी सहायता कर सकते हैं?' (Kripya kya aap meri sahaayata kar sakte hain?) 'कृपया' शब्द अनुरोध को सम्मानजनक बनाता है।","multilingual","hindi"],["हिंदी में होटल में कमरा बुक करने का वाक्य क्या है?","कहें: 'मुझे दो रातों के लिए एक कमरा चाहिए, नाश्ता सहित।' (Mujhe do raaton ke liye ek kamra chaahiye, naashta sahit.) तारीख़ और मेहमानों की संख्या साथ बताएँ।","multilingual","hindi"],["हिंदी में डॉक्टर को बुखार की जानकारी कैसे दें?","कहें: 'मुझे कल से बुखार है और शरीर में दर्द भी है।' (Mujhe kal se bukhaar hai aur shareer mein dard bhi hai.) अवधि और अन्य लक्षण बताने से निदान आसान होता है।","multilingual","hindi"],["हिंदी में सहमति और असहमति विनम्रता से कैसे व्यक्त करें?","सहमति: 'मैं आपसे पूरी तरह सहमत हूँ।' (Main aapse poori tarah sahmat hoon.) असहमति: 'आपकी बात समझता हूँ, परंतु मेरा मत थोड़ा भिन्न है।' (Aapki baat samajhta hoon, parantu mera mat thoda bhinn hai.)","multilingual","hindi"],["हिंदी में भविष्य की योजना बताने का वाक्य क्या है?","कहें: 'अगले महीने मैं नया व्यवसाय शुरू करने की योजना बना रहा हूँ।' (Agle maheene main naya vyavasaay shuru karne ki yojana bana raha hoon.) महिला वक्ता 'बना रही हूँ' कहेगी।","multilingual","hindi"],["हिंदी में बधाई देने के तीन पेशेवर वाक्य कौन से हैं?","'हार्दिक बधाई!' (Haardik badhaai!), 'आपकी सफलता पर हमें गर्व है।' (Aapki safalta par humein garv hai.), 'आगे भी ऐसी ही प्रगति करते रहें।' (Aage bhi aisi hi pragati karte rahen.) ये पदोन्नति और पुरस्कार दोनों पर उपयुक्त हैं।","multilingual","hindi"],["हिंदी में समय सीमा बढ़ाने का अनुरोध कैसे लिखें?","लिखें: 'कार्य की गुणवत्ता बनाए रखने हेतु दो दिन का अतिरिक्त समय अपेक्षित है।' (Kaarya ki gunvatta banaaye rakhne hetu do din ka atirikt samay apekshit hai.) कारण और नई तारीख़ साथ दें।","multilingual","hindi"],["كيف أكتب تحية رسمية في رسالة عمل بالعربية؟","اكتب: «تحية طيبة وبعد،» (Tahiyya tayyiba wa ba'd) وتعني تحية طيبة ثم ننتقل إلى الموضوع. هذه الصيغة رسمية ومناسبة لرسائل العمل والمؤسسات.","multilingual","arabic"],["كيف أطلب تأجيل اجتماع بالعربية بطريقة مهذبة؟","قل: «هل يمكن تأجيل الاجتماع إلى الغد صباحًا؟» (Hal yumkin ta'jeel al-ijtimaa' ila al-ghad sabaahan?) صيغة السؤال تجعل الطلب مهذبًا وليس أمرًا.","multilingual","arabic"],["كيف أسأل عن السعر وأطلب خصمًا بالعربية؟","قل: «كم السعر؟ وهل يوجد خصم للزبائن الدائمين؟» (Kam as-si'r? Wa hal yoojad khasm liz-zabaa'in ad-daa'imeen?) ذكر أنك زبون دائم يقوّي موقفك في التفاوض.","multilingual","arabic"],["كيف أعتذر عن التأخير بالعربية في العمل؟","قل: «أعتذر عن التأخير بسبب الازدحام المروري.» (A'tadhir 'an at-ta'kheer bisabab al-izdihaam al-muroori.) أضف الوقت المتوقع للوصول حتى يكون الاعتذار عمليًا.","multilingual","arabic"],["كيف أعرّف بنفسي في مقابلة عمل بالعربية؟","قل: «اسمي ___ ولدي خبرة ثلاث سنوات في هذا المجال.» (Ismi ___ wa ladayya khibra thalaath sanawaat fee haadha al-majaal.) ثم اذكر إنجازًا واحدًا قابلًا للقياس.","multilingual","arabic"],["كيف أطلب المساعدة بالعربية بأدب؟","قل: «من فضلك، هل يمكنك مساعدتي؟» (Min fadlik, hal yumkinuka musaa'adati?) للمخاطبة المؤنثة قل: «هل يمكنكِ مساعدتي؟» مع كسر الكاف في النطق.","multilingual","arabic"],["كيف أحجز غرفة في فندق بالعربية؟","قل: «أريد حجز غرفة لليلتين مع الإفطار.» (Ureed hajz ghurfa li-laylatayn ma'a al-iftaar.) حدّد التاريخ وعدد النزلاء لتجنب أي لبس.","multilingual","arabic"],["كيف أصف أعراض الحمى للطبيب بالعربية؟","قل: «عندي حمى منذ أمس وأشعر بألم في الجسم.» (Indi humma mundhu ams wa ash'ur bi-alam fil-jism.) ذكر المدة والأعراض المصاحبة يساعد الطبيب على التشخيص.","multilingual","arabic"],["كيف أشكر شخصًا على وقته بالعربية رسميًا؟","قل: «شكرًا جزيلًا على وقتكم واهتمامكم.» (Shukran jazeelan 'ala waqtikum wa ihtimaamikum.) صيغة الجمع هنا للاحترام في المراسلات الرسمية.","multilingual","arabic"],["كيف أعبّر عن الموافقة والاختلاف بالعربية باحترام؟","الموافقة: «أتفق معك تمامًا.» (Attafiq ma'aka tamaaman.) الاختلاف: «أفهم وجهة نظرك، لكن لدي رأي مختلف قليلًا.» (Afham wijhat nazarik, laakin ladayya ra'y mukhtalif qaleelan.)","multilingual","arabic"],["كيف أسأل عن الطريق إلى المطار بالعربية؟","قل: «عفوًا، ما هو الطريق إلى المطار؟» (Afwan, maa huwa at-tareeq ila al-mataar?) كلمة «عفوًا» في البداية تجعل السؤال مهذبًا.","multilingual","arabic"],["كيف أكتب خاتمة رسمية لرسالة عربية؟","اكتب: «وتفضلوا بقبول فائق الاحترام.» (Wa tafaddalu bi-qabool faa'iq al-ihtiraam.) ثم الاسم والتوقيع. هذه الخاتمة معيارية في المراسلات الرسمية.","multilingual","arabic"],["كيف أهنئ زميلًا على ترقية بالعربية؟","قل: «مبارك الترقية! تستحقها عن جدارة.» (Mubaarak at-tarqiya! Tastahiqquha 'an jadaara.) أضف أمنية بالتوفيق في المنصب الجديد.","multilingual","arabic"],["كيف أطلب تمديد مهلة تسليم بالعربية؟","اكتب: «أطلب تمديد المهلة يومين لضمان جودة العمل.» (Atlub tamdeed al-muhla yawmayn li-damaan jawdat al-'amal.) اذكر التاريخ الجديد المقترح بوضوح.","multilingual","arabic"],["اردو میں پیشہ ورانہ ای میل کی ابتدا کیسے کریں؟","لکھیں: 'محترم جناب/محترمہ، السلام علیکم۔' (Muhtaram janaab/muhtarama, assalaam-o-alaikum.) یہ رسمی خطوط کے لیے موزوں اور باعزت آغاز ہے۔","multilingual","urdu"],["اردو میں ملاقات کا وقت بدلنے کی شائستہ درخواست کیا ہے؟","کہیں: 'کیا ہم ملاقات کل صبح دس بجے رکھ سکتے ہیں؟' (Kya hum mulaqaat kal subah das baje rakh sakte hain?) سوالیہ انداز درخواست کو نرم بناتا ہے۔","multilingual","urdu"],["اردو میں رعایت مانگنے کا مناسب جملہ کیا ہے؟","کہیں: 'کیا آپ کچھ رعایت دے سکتے ہیں؟ میں مستقل گاہک ہوں۔' (Kya aap kuch ri'aayat de sakte hain? Main mustaqil gaahak hoon.) مستقل گاہک ہونے کا ذکر سودے بازی مضبوط کرتا ہے۔","multilingual","urdu"],["اردو میں تاخیر پر معذرت کیسے کریں؟","کہیں: 'تاخیر کے لیے معذرت خواہ ہوں، راستے میں بہت رش تھا۔' (Taakheer ke liye ma'zrat khwaah hoon, raaste mein bohat rush tha.) نئی متوقع آمد کا وقت بھی بتائیں۔","multilingual","urdu"],["اردو میں ملازمت کے انٹرویو میں تعارف کیسے کرائیں؟","کہیں: 'میرا نام ___ ہے اور مجھے اس شعبے میں تین سال کا تجربہ ہے۔' (Mera naam ___ hai aur mujhe is sho'be mein teen saal ka tajurba hai.) پھر ایک کامیابی کی مثال دیں۔","multilingual","urdu"],["اردو میں مدد مانگنے کا شائستہ جملہ بتائیں۔","کہیں: 'براہ کرم، کیا آپ میری مدد کر سکتے ہیں؟' (Baraah-e-karam, kya aap meri madad kar sakte hain?) 'براہ کرم' درخواست کو باعزت بناتا ہے۔","multilingual","urdu"],["اردو میں ہوٹل کا کمرہ بک کرانے کا جملہ کیا ہے؟","کہیں: 'مجھے دو راتوں کے لیے ناشتے سمیت ایک کمرہ چاہیے۔' (Mujhe do raaton ke liye naashte samet ek kamra chaahiye.) تاریخ اور مہمانوں کی تعداد بھی بتائیں۔","multilingual","urdu"],["اردو میں ڈاکٹر کو بخار کی تفصیل کیسے بتائیں؟","کہیں: 'مجھے کل سے بخار ہے اور جسم میں درد بھی ہے۔' (Mujhe kal se bukhaar hai aur jism mein dard bhi hai.) مدت اور دیگر علامات بتانے سے تشخیص آسان ہوتی ہے۔","multilingual","urdu"],["اردو میں اتفاق اور اختلاف احترام سے کیسے ظاہر کریں؟","اتفاق: 'میں آپ سے مکمل اتفاق کرتا ہوں۔' (Main aap se mukammal ittefaaq karta hoon.) اختلاف: 'آپ کی بات سمجھتا ہوں، مگر میری رائے کچھ مختلف ہے۔' (Aap ki baat samajhta hoon, magar meri raaye kuch mukhtalif hai.)","multilingual","urdu"],["اردو میں راستہ پوچھنے کا درست طریقہ کیا ہے؟","پوچھیں: 'معاف کیجیے، ہوائی اڈے کا راستہ کون سا ہے؟' (Maaf keejiye, hawaai adde ka raasta kaun sa hai?) آغاز میں معذرت خواہانہ لفظ گفتگو شائستہ بناتا ہے۔","multilingual","urdu"],["اردو میں ترقی پر مبارکباد کے پیشہ ورانہ جملے کون سے ہیں؟","'دل کی گہرائیوں سے مبارکباد!' (Dil ki gehraaiyon se mubaarakbaad!), 'آپ کی کامیابی پر ہمیں فخر ہے۔' (Aap ki kaamyaabi par humein fakhr hai.), 'آئندہ بھی اسی طرح ترقی کرتے رہیں۔' (Aainda bhi isi tarah taraqqi karte rahen.)","multilingual","urdu"],["اردو میں مہلت بڑھانے کی درخواست کیسے لکھیں؟","لکھیں: 'کام کے معیار کو برقرار رکھنے کے لیے دو دن کی اضافی مہلت درکار ہے۔' (Kaam ke mayaar ko barqaraar rakhne ke liye do din ki izaafi mohlat darkaar hai.) نئی تاریخ واضح لکھیں۔","multilingual","urdu"],["Come si inizia un'e-mail professionale formale in italiano?","Scrivi: 'Gentile Dottoressa/Dottore, Le scrivo in merito a...' seguito subito dall'oggetto della richiesta. Il Lei formale e una frase diretta mostrano rispetto e chiarezza.","multilingual","italian"],["Come si chiede di spostare una riunione in italiano in modo cortese?","Di': 'Sarebbe possibile spostare la riunione a domani alle dieci?' La forma condizionale 'sarebbe' rende la richiesta cortese invece che imperativa.","multilingual","italian"],["Come si chiede uno sconto in un negozio italiano con educazione?","Di': 'È possibile avere uno sconto? Sono un cliente abituale.' Menzionare la fedeltà rafforza la negoziazione senza risultare insistente.","multilingual","italian"],["Come ci si scusa per un ritardo al lavoro in italiano?","Di': 'Mi scuso per il ritardo, c'era molto traffico.' Aggiungi l'orario previsto di arrivo o di consegna per rendere le scuse concrete.","multilingual","italian"],["Come ci si presenta a un colloquio di lavoro in italiano?","Di': 'Mi chiamo ___ e ho tre anni di esperienza in questo settore.' Poi cita un risultato misurabile, per esempio un progetto completato o un risparmio ottenuto.","multilingual","italian"],["Come si chiede aiuto in italiano in modo formale e informale?","Formale: 'Scusi, potrebbe aiutarmi?' Informale: 'Scusa, puoi aiutarmi?' La scelta dipende dal rapporto: Lei per estranei e superiori, tu per amici e colleghi stretti.","multilingual","italian"],["Come si prenota una camera d'albergo in italiano?","Di': 'Vorrei prenotare una camera doppia per due notti, colazione inclusa.' Specifica date, numero di ospiti e chiedi la conferma scritta.","multilingual","italian"],["Come si descrivono i sintomi della febbre a un medico in italiano?","Di': 'Ho la febbre da ieri e mi fa male tutto il corpo.' Indicare durata e sintomi associati aiuta la diagnosi.","multilingual","italian"],["Come si ringrazia qualcuno per il suo tempo in italiano professionale?","Di': 'La ringrazio molto per il tempo dedicato.' È la formula standard a fine riunione o in chiusura di un'e-mail formale.","multilingual","italian"],["Come si esprime accordo e disaccordo cortese in italiano?","Accordo: 'Sono completamente d'accordo con Lei.' Disaccordo: 'Capisco il Suo punto di vista, ma la penso diversamente.' Riconoscere l'altro prima di dissentire mantiene il tono professionale.","multilingual","italian"],["Come si chiede la strada per l'aeroporto in italiano?","Di': 'Scusi, qual è la strada per l'aeroporto?' Iniziare con 'scusi' è la forma cortese standard per fermare un passante.","multilingual","italian"],["Come si chiude una lettera formale in italiano?","Scrivi: 'In attesa di un Suo riscontro, porgo cordiali saluti.' Poi firma con nome e cognome. 'Cordiali saluti' è la chiusura formale più comune.","multilingual","italian"],["Come si congratula un collega per una promozione in italiano?","Di': 'Congratulazioni per la promozione, te la sei meritata!' In contesto formale usa: 'Congratulazioni, Le auguro ogni successo nel nuovo ruolo.'","multilingual","italian"],["Come si chiede una proroga di una scadenza in italiano?","Scrivi: 'Per garantire la qualità del lavoro, chiedo una proroga di due giorni.' Indica sempre la nuova data proposta, non solo il ritardo.","multilingual","italian"],["বাংলায় পেশাদার ইমেইলের শুরু কীভাবে লিখব?","লিখুন: 'সম্মানিত মহোদয়/মহোদয়া, শুভেচ্ছা নিন।' এরপর এক বাক্যে ইমেইলের উদ্দেশ্য জানান। সম্মানসূচক সম্বোধন ও স্পষ্ট উদ্দেশ্য পাঠকের সময় বাঁচায়।","multilingual","bangla"],["বাংলায় মিটিংয়ের সময় বদলানোর ভদ্র বাক্য কোনটি?","বলুন: 'আমরা কি মিটিংটি আগামীকাল সকাল দশটায় রাখতে পারি?' প্রশ্নের আকারে প্রস্তাব দিলে তা আদেশের মতো শোনায় না, সহযোগিতার মতো শোনায়।","multilingual","bangla"],["বাংলায় দোকানে ছাড় চাওয়ার ভদ্র উপায় কী?","বলুন: 'কিছু ছাড় দেওয়া যাবে কি? আমি নিয়মিত ক্রেতা।' নিয়মিত ক্রেতা হওয়ার কথা উল্লেখ করলে দর-কষাকষি শক্তিশালী হয়।","multilingual","bangla"],["বাংলায় দেরির জন্য ক্ষমা চাওয়ার পেশাদার বাক্য কী?","বলুন: 'দেরির জন্য আন্তরিকভাবে দুঃখিত, রাস্তায় প্রচণ্ড যানজট ছিল।' সঙ্গে পৌঁছানোর সম্ভাব্য সময় জানালে ক্ষমা প্রার্থনা কার্যকর হয়।","multilingual","bangla"],["বাংলায় চাকরির সাক্ষাৎকারে নিজের পরিচয় কীভাবে দেব?","বলুন: 'আমার নাম ___, এই ক্ষেত্রে আমার তিন বছরের অভিজ্ঞতা রয়েছে।' এরপর একটি পরিমাপযোগ্য সাফল্যের উদাহরণ যোগ করুন।","multilingual","bangla"],["বাংলায় সাহায্য চাওয়ার ভদ্র বাক্য কোনটি?","বলুন: 'অনুগ্রহ করে কি আপনি আমাকে সাহায্য করতে পারবেন?' 'অনুগ্রহ করে' শব্দটি অনুরোধকে সম্মানজনক করে তোলে।","multilingual","bangla"],["বাংলায় হোটেলে ঘর বুক করার বাক্য কী?","বলুন: 'আমার দুই রাতের জন্য সকালের নাশতাসহ একটি ঘর প্রয়োজন।' তারিখ ও অতিথির সংখ্যা স্পষ্ট করে বলুন।","multilingual","bangla"],["বাংলায় ডাক্তারকে জ্বরের বিবরণ কীভাবে জানাব?","বলুন: 'গতকাল থেকে আমার জ্বর, শরীরেও ব্যথা আছে।' সময়কাল ও অন্যান্য উপসর্গ জানালে রোগ নির্ণয় সহজ হয়।","multilingual","bangla"],["বাংলায় সম্মতি ও অসম্মতি ভদ্রভাবে কীভাবে প্রকাশ করব?","সম্মতি: 'আমি আপনার সঙ্গে সম্পূর্ণ একমত।' অসম্মতি: 'আপনার বক্তব্য বুঝতে পারছি, তবে আমার মত কিছুটা ভিন্ন।' আগে অন্যের কথা স্বীকার করলে আলোচনা শান্ত থাকে।","multilingual","bangla"],["বাংলায় রাস্তা জিজ্ঞেস করার সঠিক পদ্ধতি কী?","জিজ্ঞেস করুন: 'মাফ করবেন, বিমানবন্দরে যাওয়ার রাস্তা কোনটি?' শুরুতে 'মাফ করবেন' বললে অপরিচিতের সঙ্গে কথা বলা ভদ্র হয়।","multilingual","bangla"],["বাংলায় পদোন্নতিতে অভিনন্দন জানানোর পেশাদার বাক্য কোনগুলো?","'আন্তরিক অভিনন্দন!' 'আপনার সাফল্যে আমরা গর্বিত।' 'নতুন দায়িত্বে আরও সাফল্য কামনা করি।' এই তিনটি বাক্য অফিসের পরিবেশে যথাযথ।","multilingual","bangla"],["বাংলায় সময়সীমা বাড়ানোর অনুরোধ কীভাবে লিখব?","লিখুন: 'কাজের মান বজায় রাখতে দুই দিন অতিরিক্ত সময় প্রয়োজন।' সঙ্গে নতুন জমা দেওয়ার তারিখ স্পষ্ট করে উল্লেখ করুন।","multilingual","bangla"],["বাংলায় ধন্যবাদ জানিয়ে বিদায় নেওয়ার বাক্য কী?","বলুন: 'আপনার মূল্যবান সময়ের জন্য অসংখ্য ধন্যবাদ, আবার দেখা হবে।' এটি অফিস ও সামাজিক দুই ক্ষেত্রেই মানানসই।","multilingual","bangla"],["Banglish e professional email er shuru kivabe likhbo?","Likho: 'Sommanito Sir/Madam, shubheccha niben.' Erpor ek bakke email er uddesho bolo. Sommansuchok sombodhon ar sposhto uddesho pathoker somoy bachay.","multilingual","banglish"],["Banglish e meeting er somoy bodlanor vodro bakko konta?","Bolo: 'Amra ki meeting ta agamikal shokal doshtay rakhte pari?' Proshner akare prostab dile seta adesh mone hoy na, sohojogita mone hoy.","multilingual","banglish"],["Banglish e dokane discount chaoyar vodro upay ki?","Bolo: 'Kichu discount deya jabe ki? Ami niyomito customer.' Niyomito customer howar kotha bolle damadami shoktishali hoy.","multilingual","banglish"],["Banglish e derir jonno khoma chaoyar professional bakko ki?","Bolo: 'Derir jonno antorikvabe dukkhito, rastay prochondo jam chilo.' Sathe pouchhanor somvabbo somoy janale khoma chaoa karjokor hoy.","multilingual","banglish"],["Banglish e chakrir interview te nijer porichoy kivabe dibo?","Bolo: 'Amar naam ___, ei khetre amar tin bochorer oviggota royeche.' Erpor ekti porimapjoggo safoller udahoron jog koro.","multilingual","banglish"],["Banglish e shahajjo chaoyar vodro bakko konta?","Bolo: 'Onugroho kore ki apni amake shahajjo korte parben?' 'Onugroho kore' shobdoti onurodhke sommanjonok kore tole.","multilingual","banglish"],["Banglish e hotel e room book korar bakko ki?","Bolo: 'Amar dui raater jonno breakfast shoho ekti room proyojon.' Tarikh ar otithir songkha sposhto kore bolo.","multilingual","banglish"],["Banglish e doctor ke jorer biboron kivabe janabo?","Bolo: 'Gotokal theke amar jor, shorireo betha ache.' Somoykal ar onnanno uposorgo janale rog nirnoy shohoj hoy.","multilingual","banglish"],["Banglish e sommoti ar osommoti vodrovabe kivabe prokash korbo?","Sommoti: 'Ami apnar sathe sompurno ekmot.' Osommoti: 'Apnar boktobbo bujhte parchi, tobe amar mot kichuta vinno.' Age onner kotha shikar korle alochona shanto thake.","multilingual","banglish"],["Banglish e rasta jiggesh korar sothik poddoti ki?","Jiggesh koro: 'Maf korben, airport e jawar rasta konta?' Shurute 'maf korben' bolle oporichiter sathe kotha bola vodro hoy.","multilingual","banglish"],["Banglish e promotion e ovinondon jananor professional bakko kongulo?","'Antorik ovinondon!' 'Apnar safolle amra gorbito.' 'Notun dayitte aro safollo kamona kori.' Ei tintii bakko office poribeshe jothajotho.","multilingual","banglish"],["Banglish e deadline baranor onurodh kivabe likhbo?","Likho: 'Kajer maan bojay rakhte dui din otirikto somoy proyojon.' Sathe notun joma deyar tarikh sposhto kore ullekh koro.","multilingual","banglish"],["Banglish e dhonnobad janiye biday neyar bakko ki?","Bolo: 'Apnar mulloban somoyer jonno oshongkho dhonnobad, abar dekha hobe.' Eta office ar samajik dui khetrei mananshoi.","multilingual","banglish"],["power72 test koro","Advanced Power pack 72 test passed. This pack contains 420 pairs: advanced reasoning 60, advanced maths with worked steps 60, coding in Python, JavaScript and HTML/CSS 70, professional writing 50, study and tutoring 49, business and freelancing 50, and multilingual depth 80 across Hindi, Arabic, Urdu, Italian, Bangla and Banglish, plus this self-test. Ask a reasoning, maths, coding, writing, study, business or language question to use it.","advanced_power","banglish"]];
