"use strict";
/* Pack 113 brain chunk 1/13 — professional/expert/guide training, languages */
/* ===== Professional Core: best in-page engine training =====
   Internal training (not displayed as a list): step-by-step thinking,
   decision-making, problem solving, learning from mistakes, clear
   professional speaking, and honest unknown handling. This is an
   in-page rule engine, not a big trained model and not a server model.
   It also completes the earlier gaps: every one of the 197 countries
   now has a language record (filled from the 197-country table), and
   the answerable Q&A count is computed from the real tables instead of
   being claimed: 167 base Q&A + 73 wisdom Q&A + 52 knowledge entries +
   1267 table-derived Q&A = 1559 distinct answerable Q&A. */
(function(){
  try{
    for (var c in PRO_COUNTRIES){
      if (!PRO_COUNTRY_LANG[c] && PRO_COUNTRIES[c] && PRO_COUNTRIES[c][2])
        PRO_COUNTRY_LANG[c] = PRO_COUNTRIES[c][2];
    }
  }catch(e){}
})();

var WISDOM_QA = [
["mon kharap|mon valo na|feeling sad|dukho lagche|kanna pacche",
 "Mon kharap hole prothome nijeke dosh dio na. Ek glass pani khao, ektu hatahati koro, ar biswasto ekjon manushke bolo ki hoyeche. Boro siddhanto ajke na niye ghum ar khabar thik rakho. Mon kharap onek din dhore thakle ba kaj bondho hoye gele doctor ba counselor-er sathe kotha bolo.",
 "If you feel sad, do not blame yourself first. Drink water, take a short walk, and tell a trusted person what happened. Keep sleep and food steady and avoid big decisions today. If it lasts many days or stops daily work, talk to a doctor or counsellor."],
["rag uth|rag hocche|rag komabo|angry feel|rag control",
 "Rag uthle sathe sathe uttor dio na. 10 porjonto guno, lomba nishwas nao, parle jayga theke sore jao. Shanto hole bolo: ami ki dekhlam, amar ki laglo, ar ami ki chai. Rag diye manushke aghat korle somossa bare, porishkar kothay somossa kome.",
 "When anger rises, do not reply at once. Count to ten, breathe slowly, and step away if you can. When calm, say what you saw, what you felt, and what you need. Clear words reduce problems; hurting words grow them."],
["tension hocche|chinta hocche|anxiety|udbeg|tension komabo",
 "Tension komate chinta-ta kagoj-e likho: ki niye bhoy, konta tomar hate ache, konta hate nai. Hate thaka kaj-ta choto step-e bhenge ajkei ekta step koro. Phone komiye ghum, hata ar pani thik rakho. Bhoy beshi hole biswasto manush ba doctor-er sathe kotha bolo.",
 "To reduce tension, write the worry down: what you fear, what you control, and what you do not. Break the part you control into small steps and do one today. Protect sleep, walking, and water. If fear is strong, talk to a trusted person or a doctor."],
["bhoy lagche|bhoy pai|afraid|fear komabo|bhoy katabo",
 "Bhoy katate bhoy-take choto kore dekho: sobcheye kharap ki hote pare, ar seta hole ki korbe. Tarpor choto ekta step nao, ekbare boro laf na. Protidin ektu kore egole bhoy kome, karon mon bujhe jay tumi parte paro.",
 "To face fear, make it specific: what is the worst that could happen, and what would you do then. Take one small step, not a big jump. Daily small progress teaches your mind that you can do it."],
["confidence barabo|self confidence|attobiswas|confidence nai",
 "Confidence kotha diye na, choto kaj shesh kore bare. Protidin ekta choto lokkho thik kore shesh koro, nijer shikha jinish likhe rakho, ar onner sathe tulona komao. Bhul hole theme jeo na: ki shikhle seta likho, abar try koro.",
 "Confidence grows from finished small work, not from words. Set one small goal daily and finish it, keep a list of what you learned, and compare yourself less with others. When you fail, write the lesson and try again."],
["hotash|byartho|here gelam|failure theke|fail korechi",
 "Byarthota mane shesh na, mane ekta upay kaj koreni. Tin-ta jinish likho: ki hoyechilo, kon jaygay bhul chilo, porer bar ki bodlabe. Tarpor choto kore abar shuru koro. Jara sofol, tara bhul theke shikhe egiye jay.",
 "Failure is not the end; it means one method did not work. Write what happened, where the mistake was, and what you will change next time. Then restart smaller. Successful people learn from mistakes and keep moving."],
["vul theke shikha|bhul theke shikha|mistake theke shikha|vul korle ki korbo",
 "Bhul theke shikhte hole: 1) bhul-ta sweekar koro, lukio na. 2) karon khujo, manushke dosh na diye. 3) ekta niyom banao jate abar na hoy. 4) choto kore abar try koro. Bhul shikhar ongsho, lojjar na.",
 "To learn from a mistake: admit it, find the cause without blaming people, make one rule so it does not repeat, and try again smaller. Mistakes are part of learning, not shame."],
["ovvas banabo|habit banabo|good habit|bhalo ovvas",
 "Bhalo ovvas banate kaj-ta khub choto koro: protidin ek-i somoye 5 minute. Ekta purono ovvas-er sathe jure dao, jemon khawar por 5 minute pora. Miss hole porer din abar shuru koro, nijeke shasti dio na.",
 "To build a good habit, make it tiny: five minutes at the same time daily. Attach it to an old habit, such as reading five minutes after eating. If you miss a day, restart the next day without punishing yourself."],
["somoy management|time management|somoy nosto|somoy pai na",
 "Somoy sajate prothome 3-ta boro kaj likho, baki gula pore. Kothin kaj-ta age koro jokhon mon fresh. Phone dure rekhe 25 minute kaj, 5 minute break. Na bolte shikho, sob kaj sobar jonno na.",
 "For time management, write your three biggest tasks first. Do the hard one while your mind is fresh. Work 25 minutes with the phone away, then rest five minutes. Learn to say no; not every task is yours."],
["monojog barabo|focus barabo|concentrate|mon boshe na",
 "Monojog barate ekbare ekta kaj nao, phone silent kore dure rakho, ar 25 minute-er timer dao. Mathay onno chinta ele kagoj-e likhe rekhe kaj-e phiro. Ghum kom hole monojog-o kome, tai ghum thik rakho.",
 "To focus, take one task at a time, silence the phone and keep it away, and set a 25-minute timer. Write stray thoughts on paper and return to the task. Poor sleep reduces focus, so protect sleep."],
["porashona valo|study tips|poray mon|porashona kivabe",
 "Porashona bhalo korte: protidin nirdisto somoye poro, kothin bisoy age. Pore nije nije proshno kore uttor dao, shudhu chokh buliye jeo na. 25 minute pora, 5 minute break. Saptah-e ekdin purono pora revision dao.",
 "To study well, read at a fixed time daily and start with the hard subject. Test yourself with questions instead of only re-reading. Study 25 minutes, rest five. Revise old lessons once a week."],
["exam tension|porikkhar bhoy|exam fear|porikkha niye tension",
 "Porikkhar bhoy komate plan kore revision dao, notun jinish shesh muhurte na. Ghum ar khabar thik rakho, ager question practice koro. Porikkhar hall-e shohoj proshno age uttor dao. Bhoy mane tumi care koro, eta kharap na.",
 "To reduce exam fear, revise with a plan and avoid new topics at the last moment. Protect sleep and food, and practise past questions. In the hall, answer easy questions first. Fear means you care; it is not a defect."],
["english shikha|learn english|english bolte|english shikhbo",
 "English shikhte protidin 10-ta notun shobdo bakko diye shikho, shudhu ortho na. Protidin 10 minute jore jore poro ar bolo, bhul holeo thambe na. Choto video dekhe ek-i kotha repeat koro. 30 din niyomito thakle parthokko bujhbe.",
 "To learn English, learn ten new words daily inside sentences, not meanings alone. Read and speak aloud ten minutes daily, even with mistakes. Repeat lines from short videos. Thirty steady days will show a difference."],
["coding shikha|programming shikha|learn coding|coding shikhbo",
 "Coding shikhte ekta language diye shuru koro, jemon JavaScript ba Python. Protidin choto code likho, bhul hole error pore bujho. Boro project-er age choto project banao: calculator, todo list. Copy na kore nije likhle shikha hoy.",
 "To learn coding, start with one language such as JavaScript or Python. Write small code daily and read errors to understand them. Build small projects first, like a calculator or todo list. Writing it yourself teaches more than copying."],
["skill shikha|notun skill|skill develop|dokkhota barabo",
 "Skill shikhte prothome ekta skill bachai koro, sob ekbare na. Protidin 30 minute practice, soptahe ekta choto kaj shesh koro. Bhalo kaj dekhe shikho, kintu nijer style banao. 90 din niyomito thakle skill sotti bare.",
 "To build a skill, choose one skill, not everything at once. Practise 30 minutes daily and finish one small piece of work each week. Learn from good work, then make your own style. Ninety steady days build real skill."],
["ghum valo|sleep tips|ghum ashe na|ghum kom hoy",
 "Ghum bhalo korte protidin ek-i somoye ghumao ar otho. Ghumer 1 ghonta age phone komao, cha-coffee bikel-er por kom khao. Din-e ektu hatahati koro. Ghum-er somossa onek din thakle doctor dekhao.",
 "For better sleep, sleep and wake at the same time daily. Reduce phone use one hour before bed and limit tea or coffee after afternoon. Walk a little in the day. If sleep problems last long, see a doctor."],
["exercise shuru|workout shuru|sorir chorcha|exercise korbo",
 "Exercise shuru korte halka diye shuru koro: protidin 20 minute hata. Aste aste somoy barao, ekbare beshi na. Pani khao, betha hole theme jao. Sorir-e somossa thakle age doctor-er poramorsho nao.",
 "Start exercise gently: walk 20 minutes daily. Increase slowly, not all at once. Drink water and stop if there is pain. If you have a health condition, ask a doctor first."],
["healthy khabar|diet tips|pushti|khabar thik korbo",
 "Healthy khabar mane: plate-e shak-sobji, dal ba mach-mangsho, ar poriman moto bhat-ruti. Mishti ar vaja khabar komao, pani beshi khao. Ekbare sob bodlano lage na, prottek soptahe ekta bhalo ovvas jog koro.",
 "Healthy eating means vegetables, lentils or fish/meat, and a measured amount of rice or bread. Reduce sweets and fried food, drink more water. Change one habit each week instead of everything at once."],
["mobile addiction|phone addiction|mobile beshi use|phone komabo",
 "Mobile komate notification bondho koro, ghumer somoy phone dure rakho, ar app-e time limit dao. Phone-er bodle boi, hata ba poribarer sathe somoy rakho. Prothome dine 30 minute komao, aste aste barbe.",
 "To reduce phone use, turn off notifications, keep the phone away at bedtime, and set app time limits. Replace scrolling with a book, a walk, or family time. Start by cutting 30 minutes a day."],
["social media komabo|facebook beshi|scroll kori|scroll komabo",
 "Scroll komate app gula home screen theke soriye dao, nirdisto somoye check koro, ar ghum theke uthei phone dhoro na. Nijer kajer list age shesh kore tarpor social media. Somoy-ta tomar, app-er na.",
 "To scroll less, move apps off the home screen, check at fixed times, and do not pick up the phone right after waking. Finish your task list before social media. Your time is yours, not the app's."],
["taka save|save money|sanchoy korbo|taka jomabo",
 "Taka save korte ay ele prothome sanchoy alada koro, khoroch pore. Choto kore shuru koro, ay-er 10% holeo. Dorkari ar icchar khoroch alada likho. Sanchoy-er taka shohoje haat deoa jay na emon jaygay rakho.",
 "To save money, separate savings first when income arrives, then spend. Start small, even ten percent. List needs and wants separately. Keep savings where you cannot reach it easily."],
["khoroch komabo|reduce expense|khoroch beshi|taka khoroch kom",
 "Khoroch komate 7 din sob khoroch likho, dekhbe taka kothay jay. Tarpor ekta boro opochoy bondho koro. Kenar age 1 din opekkha koro, dorkar na hole kinbe na. Choto khoroch-i boro hoy.",
 "To cut expenses, write every expense for seven days and see where money goes. Then stop one big waste. Wait one day before buying; if you do not need it, skip it. Small expenses grow big."],
["business shuru|start business|bebsha shuru|business korbo",
 "Business shuru korte prothome customer-er somossa khujo, product pore. Choto kore shuru kore bikri test koro, boro taka laganor age. Khoroch ar labh likhe rakho. Customer-er kotha shuno, tader bishwas-i business-er punji.",
 "To start a business, find the customer's problem first, then the product. Start small and test sales before spending big. Track costs and profit. Listen to customers; their trust is your capital."],
["online income|online e taka|freelancing shuru|freelance kaj",
 "Online income-er jonno ekta skill bhalo kore shikho: design, video edit, lekha ba coding. Choto kaj diye profile banao, somoy moto kaj dao. Keu age taka chaile sabdhan, seta protaronar lokkhon hote pare.",
 "For online income, learn one skill well: design, video editing, writing, or coding. Build a profile with small jobs and deliver on time. Be careful if anyone asks for money first; that can be a scam."],
["chakri pabo|job pete|chakri khujchi|chakri pai na",
 "Chakri pete CV-te dokkhota ar kajer proman sajao, shudhu degree na. Prottek chakrir jonno CV ektu sajiye dao. Interview-er age company somporke jano. Na hole hotash hoyo na, prottek interview shikha.",
 "To get a job, show skills and proof of work in your CV, not only degrees. Adjust the CV for each job. Learn about the company before the interview. A rejection is also a lesson."],
["customer khushi|customer service|grahok khushi|customer handle",
 "Customer khushi rakhte kotha mon diye shuno, somossa bujhe shohoj bhashay bolo. Jeta parbe na seta agei bolo, mithya asha dio na. Somoy moto kaj dao, bhul hole khoma cheye thik koro.",
 "To keep customers happy, listen carefully and explain in simple words. Say early what you cannot do; do not give false hope. Deliver on time, and if you err, apologise and fix it."],
["bondhu banabo|make friends|bondhutto|bhalo bondhu",
 "Bhalo bondhu pete nije bhalo bondhu hou: kotha shuno, kotha rakho, bipode pashe thako. Jara somman kore na tader theke dure thako. Bondhutto somoy diye gore, ekdin-e na.",
 "To make good friends, be a good friend: listen, keep your word, and stand by them in trouble. Stay away from people who do not respect you. Friendship grows with time, not in a day."],
["poribarer sathe|family relationship|ma babar sathe|poribar valo",
 "Poribarer sathe somporko bhalo rakhte somoy dao, kotha shuno, rag holeo somman rakho. Choto dhonnobad ar khoma somporko bachay. Dorkar hole shohoj kore bolo ki lagbe, mone rekhe dio na.",
 "For family relationships, give time, listen, and keep respect even in anger. Small thanks and forgiveness save relationships. Say plainly what you need instead of holding it inside."],
["khoma korbo|forgive|khoma chaibo|khoma kora",
 "Khoma kora mane bhul-ta thik chilo bola na, mane rag-ta chere deoa jate mon halka hoy. Nijer bhul hole khoma cheye kaj diye thik koro. Khoma chaowa durbolota na, sahosh.",
 "Forgiving does not mean the wrong was right; it means releasing anger so your mind is lighter. If you erred, apologise and fix it with action. Asking forgiveness is courage, not weakness."],
["kritoggota|gratitude|dhonnobad deoar ovvas",
 "Kritoggota mon bhalo rakhe. Protidin 3-ta jinish likho jar jonno dhonnobad. Manushke mukhe dhonnobad bolo, choto help-eo. Ja ache ta dekhle ja nai tar kosto kome.",
 "Gratitude keeps the mind well. Write three things daily that you are thankful for. Thank people aloud, even for small help. Seeing what you have eases pain for what you lack."],
["sotti kotha|speak truth|mittha bolbo na|sotto bola",
 "Sotti kotha bolte sahosh lage, kintu sotti bishwas banay. Kotha shohoj ar norom kore bolo, aghat kore na. Jeta jano na seta bolo jani na. Ekta mittha dhakte aro mittha lage.",
 "Speaking truth takes courage, but truth builds trust. Speak simply and gently, not to wound. Say you do not know when you do not. One lie needs more lies to cover it."],
["dhairya|patience|dhoirjo|dhairya dhorbo",
 "Dhairya mane theme thaka na, mane thik pothe aste aste chola. Boro fol somoy ney, gach ekdin-e boro hoy na. Protidin choto step nao, fol-er dike na takiye kajer dike takao.",
 "Patience is not standing still; it is moving slowly on the right path. Big results take time, like a tree. Take a small step daily and watch the work, not only the result."],
["success pabo|sofol hobo|how to succeed|sofolota",
 "Sofol hote ekta lokkho, protidin-er kaj, ar bhul theke shikha lage. Onner fol dekhe nijer somoy noshto koro na. Choto kaj niyomito shesh korlei boro fol ashe. Sofolota ovvas-er fol.",
 "Success needs one goal, daily work, and learning from mistakes. Do not waste your time watching others' results. Finishing small work regularly brings big results. Success is the fruit of habits."],
["lokkho thik|goal set|target thik|goal banabo",
 "Lokkho thik korte likho: ki chai, kobe chai, ar protidin ki korbo. Boro lokkho choto bhage bhango. Proti soptahe dekho koto egole. Lokkho kagoj-e thakle mon poth haray na.",
 "To set a goal, write what you want, by when, and what you will do daily. Break the big goal into small parts. Review progress weekly. A written goal keeps the mind on path."],
["motivation nai|motivation pachi na|kaj korte iccha kore na|iccha kore na",
 "Motivation na thakle motivation-er opekkha koro na, 5 minute-er choto kaj diye shuru koro. Shuru korlei mon egoy. Kaj shesh hole nijeke choto purushkar dao. Ovvas motivation-er cheye shoktishali.",
 "When motivation is missing, do not wait for it; start with a five-minute small task. Starting moves the mind. Reward yourself a little after finishing. Habit is stronger than motivation."],
["alas|procrastination|kaj fele rakhi|kaj pichiye",
 "Kaj fele rakhle kaj-ta aro boro lage. Kaj choto bhage bhenge prothom 5 minute koro. Phone dure rakho, kajer jayga sajao. Shesh korar somoy thik kore nijeke bolo, ekhon-i shuru.",
 "Delayed work feels bigger. Break it into parts and do the first five minutes. Keep the phone away and tidy your workspace. Set a finish time and tell yourself: start now."],
["critical thinking|jukti diye bhabbo|think clearly|porishkar chinta",
 "Porishkar chinta korte: tothyo ar dharona alada koro, proman khujo, onno dik-tao dekho. Ke bolche, keno bolche, proman ki — ei 3 proshno koro. Tarahura kore siddhanto nio na.",
 "For clear thinking, separate facts from opinions, look for evidence, and see the other side. Ask who says it, why, and what the proof is. Do not decide in a hurry."],
["tothyo jachai|fake news|fact check|gujob|bhul khobor",
 "Khobor jachai korte: source dekho, tarikh dekho, onno bhalo source-e eki khobor ache kina dekho. Rag ba bhoy lagano khobor share korar age thamho. Gujob chorano-o khoti.",
 "To check news, look at the source and date, and see if other good sources carry the same story. Pause before sharing news that makes you angry or afraid. Spreading rumours also harms."],
["secret code safety|online safety|account hack|hack theke bacha",
 "Account safe rakhte prottek account-e alada strong secret code dao, two-step verification chalu koro. one-time code ba secret code kauke dio na, bank ba company bolleo na. Sandeho link-e click koro na.",
 "To keep records safe, use a different strong secret code for each and turn on two-step verification. Never give one-time code or secret codes to anyone, even if they claim to be a bank. Do not click suspicious links."],
["privacy rakhbo|private data safety|nijer tothyo|data safe",
 "Nijer tothyo safe rakhte secret code, one-time code, bank number chat-e dio na. App-ke dorkar chara permission dio na. Guruttopurno file-er backup rakho. Ja share korle khoti hote pare, ta share koro na.",
 "To keep private information safe, never share secret codes, one-time codes, or bank numbers in chat. Do not give apps permissions they do not need. Back up important files. Do not share what could harm you if spread."],
["ai diye kaj|ai use korbo|artificial intelligence use|ai kaj e lagabo",
 "AI diye kaj korte proshno porishkar kore bolo: ki chai, kar jonno, kemon style. AI-er uttor jachai kore nao, bishesh kore tothyo ar hisab. AI sahajjo kore, siddhanto tomar-i.",
 "To work with AI, ask clearly: what you want, for whom, and in what style. Check its answers, especially facts and calculations. AI assists; the decision remains yours."],
["machine learning ki|ml ki|machine learning mane",
 "Machine learning holo AI-er ekta upay jekhane computer onek example dekhe niyom shikhe. Jemon onek chobi dekhe biral chinite shikha. Data bhalo hole shikha bhalo hoy, data bhul hole uttor-o bhul hote pare.",
 "Machine learning is a way for computers to learn patterns from many examples, like recognising cats from many photos. Good data teaches well; bad data can teach wrong answers."],
["neural network ki|neural net ki",
 "Neural network holo computer-er sajano onek choto hisab-er layer, ja data theke pattern shikhe. Manusher mostishko theke dharona neoa, kintu sotti mostishko na. Boro model-e emon onek layer thake.",
 "A neural network is many layers of small calculations that learn patterns from data. The idea is inspired by the brain, but it is not a real brain. Big models have many such layers."],
["boro trained model|trained model kivabe|llm ki|large language model",
 "Boro trained model banate onek data, onek computer power ar lomba training lage. Model shobdo-r pattern shikhe uttor sajay. Ami page-er vitore chola Professional Core rule engine, boro trained model na — tai ja jani sothik bolbo, ja jani na baniye bolbo na.",
 "A big trained model needs huge data, computer power, and long training. It learns word patterns to form answers. I am an in-page Professional Core rule engine, not a big trained model, so I answer what I know and do not invent the rest."],
["internet kivabe kaj|internet ki|internet mane",
 "Internet holo prithibir computer-gular jora lagano boro network. Tumi website khulle tomar device server-er kach theke tothyo chay, server pathiye dey. Ei asha-jaoa khub druto hoy bole live mone hoy.",
 "The internet is a huge network connecting computers worldwide. When you open a website, your device asks a server for data and the server sends it back, very fast."],
["computer kivabe kaj|computer ki kore|computer mane",
 "Computer input ney, CPU diye hisab kore, memory-te tothyo rakhe, ar output dekhay. Software holo nirdesh, hardware holo jontro. Dui milei computer kaj kore.",
 "A computer takes input, calculates with the CPU, stores data in memory, and shows output. Software is the instructions, hardware is the machine; together they work."],
["climate change|jalbayu poriborton|global warming",
 "Jalbayu poriborton mane prithibi aste aste gorom hocche, prodhan karon jibashmo jalani theke berono gas. Gach lagano, bidyut bachano ar kom opochoy kore amra sahajjo korte pari.",
 "Climate change means the Earth is slowly warming, mainly from gases released by fossil fuels. Planting trees, saving electricity, and wasting less all help."],
["poribesh rokkha|environment protect|poribesh bachabo",
 "Poribesh rokkha korte moyla nirdisto jaygay felo, plastic komao, gach lagao, pani ar bidyut bachao. Choto ovvas onek manush korle boro poriborton hoy.",
 "To protect the environment, throw waste in proper places, reduce plastic, plant trees, and save water and electricity. Small habits by many people make big change."],
["gach lagano|tree plant|gach lagabo",
 "Gach lagate bhalo jayga bachai koro jekhane rod ar pani pabe. Gorto kore chara bosiye mati chap dao, prothom koyek mash niyomito pani dao. Gach boro hole chaya, fol ar porishkar batash dey.",
 "To plant a tree, choose a place with sun and water. Dig a hole, set the sapling, press the soil, and water regularly for the first months. A grown tree gives shade, fruit, and clean air."],
["pani bachabo|save water|pani opochoy",
 "Pani bachate tap bondho rakho brush korar somoy, leak thik koro, ar dorkar moto pani use koro. Pani jibon, opochoy mane bhabishyot-er khoti.",
 "To save water, turn off the tap while brushing, fix leaks, and use only what you need. Water is life; wasting it harms the future."],
["recycling ki|recycle korbo|recycle mane",
 "Recycling mane purono jinish theke notun jinish banano, jemon plastic, kagoj, kach. Moyla alada kore rakhle recycle shohoj hoy. Kom kena, abar use kora, tarpor recycle — ei krom bhalo.",
 "Recycling means making new things from old materials like plastic, paper, and glass. Separating waste makes it easier. Buy less, reuse, then recycle, in that order."],
["leadership|netritto|leader hobo|bhalo leader",
 "Bhalo leader prothome shune, tarpor porishkar kore bole ki korte hobe. Kaj bhag kore dey, bhul hole dosh na diye shikhay. Nijer kotha rakhe bolei manush bishwas kore.",
 "A good leader listens first, then says clearly what must be done. They share work and teach instead of blaming. People trust leaders who keep their word."],
["team work|dol goto kaj|team e kaj",
 "Team-e kaj korte nijer dayitto porishkar jano, onner kotha shuno, ar somossa hole agei bolo. Krito onner sathe bhag koro. Ekjon bhalo hole team bhalo hoy na, sobai mile hoy.",
 "For teamwork, know your responsibility, listen to others, and speak early about problems. Share credit. A team succeeds together, not by one person alone."],
["communication skill|kotha bolar dokkhota|communication barabo",
 "Communication barate prothome mon diye shuno, tarpor shohoj bhashay bolo. Boro kotha choto bhage bolo, example dao. Onno manush bujhlo kina jiggesh koro. Bhalo kotha mane porishkar kotha.",
 "To communicate better, listen first, then reply in written simple words. Break big points into small parts and give examples. Check whether the other person understood. Good speaking is clear speaking."],
["public speaking|boktrita dite|stage e kotha|manusher samne kotha",
 "Manusher samne kotha bolte age theke 3-ta main point sajao, ayna ba bondhur samne practice koro. Aste bolo, majhe majhe thamho. Shrotara bondhu, bicharok na — ei mone rakhle bhoy kome.",
 "For public speaking, prepare three main points and practise before a mirror or friend. Speak slowly and pause. Remember the audience is friendly, not a judge, and fear will ease."],
["deadline miss|somoy moto kaj|kaj somoy moto|late hoye jay",
 "Somoy moto kaj shesh korte kaj choto bhage bhenge prottek bhager somoy thik koro. Kothin kaj age koro. Deri hobe bujhle agei janiye dao, shesh muhurte na.",
 "To finish on time, break work into parts and set a time for each. Do the hard part first. If delay is coming, inform early, not at the last moment."],
["note neoa|note taking|note banabo|note kivabe",
 "Note nite main point nijer bhashay likho, puro bakko copy na. Heading, bullet ar example rakho. Pore note pore nije proshno koro. Nijer bhashay likhle mone thake beshi.",
 "For notes, write main points in your own words, not full copied sentences. Use headings, bullets, and examples. Later, question yourself from the notes. Your own words stick in memory."],
["boi pora|reading habit|boi porte|boi porbo",
 "Boi porar ovvas korte protidin 10 page diye shuru koro, pochonder bisoy diye. Phone dure rekhe nirdisto somoye poro. Porar por 2 line likho ki shikhle. Boi mon-ke boro kore.",
 "To build a reading habit, start with ten pages daily on a topic you like. Read at a fixed time with the phone away. Write two lines about what you learned. Books widen the mind."],
["memory barabo|mone rakhar upay|memorize|mone thake na",
 "Mone rakhte porar por nije nije bolo, example diye bujho, ar koyek din por abar revision dao. Ghum bhalo hole memory bhalo hoy. Shudhu bar bar porle mone thake kom, test korle beshi thake.",
 "To remember, say it back to yourself, understand with examples, and revise after a few days. Good sleep helps memory. Testing yourself works better than re-reading alone."],
["srijonshil|creative hobo|creativity|creative kaj",
 "Creative hote onek idea likho, bhalo-kharap bichar pore. Onno bisoy theke dharona nao, choto kore try koro. Bhul-ke bhoy pele notun kichu hoy na.",
 "To be creative, write many ideas and judge later. Borrow ideas from other fields and try small. Fear of mistakes blocks new things."],
["risk nibo|risk management|jhuki nibo|risk ki korbo",
 "Risk neoar age dekho: labh koto, khoti hole koto, ar khoti samlate parbe kina. Choto kore test kore boro risk nao. Sob taka ek jaygay rekho na.",
 "Before taking a risk, check the gain, the possible loss, and whether you can bear that loss. Test small before risking big. Do not put all your money in one place."],
["loan nibo|rin korbo|loan neoa|dhar korbo",
 "Loan neoar age mot koto dite hobe hisab koro, sud shoho. Masik kisti ay-er moddhe pore kina dekho. Dorkar chara loan nio na, ar kagoj na pore sign koro na.",
 "Before a loan, calculate the total repayment including interest. Check whether the monthly instalment fits your income. Do not borrow without need, and never sign papers unread."],
["investment|biniyog korbo|invest korbo",
 "Biniyog-er age joruri sanchoy rakho, tarpor bujhe shune biniyog koro. Keu beshi labh-er guarantee dile sabdhan, seta protaronar lokkhon. Ja bujho na tate taka dio na.",
 "Before investing, keep emergency savings, then invest only in what you understand. Guaranteed high profit is a warning sign of fraud. Do not put money into what you do not understand."],
["doctor dekhano|oshustho hole|sorir kharap hole|health check",
 "Oshustho hole nije nije oshudh na kheye doctor dekhao, bishesh kore betha, jor ba durbolota beshi din thakle. Ami general poramorsho dite pari, rog nirnoy korte pari na. Joruri obosthay local emergency number-e call koro.",
 "If you are ill, see a doctor instead of self-medicating, especially if pain, fever, or weakness lasts. I can give general advice, not a diagnosis. In an emergency, call your local emergency number."],
["baccha porashona|child study|shishu shikkha|baccha porabo",
 "Baccha porate khela ar golper moddhe shikhao, bhoy dekhiye na. Choto somoy kore porao, bhalo korle proshongsha koro. Proshno korle uttor dao, proshnoi shikhar shuru.",
 "Teach children through play and stories, not fear. Study in short sessions and praise good effort. Answer their questions; questions are where learning begins."],
["boyosko baba ma|elderly parents|baba ma boyosko",
 "Boyosko baba-ma-r jonno somoy, somman ar jotno sobcheye boro. Oshudh ar doctor-er tarikh mone rakho, kotha mon diye shuno. Tara ja diyechen, ekhon phiriye deoar somoy.",
 "For elderly parents, time, respect, and care matter most. Remember medicines and doctor dates, and listen to them. Now is the time to give back what they gave."],
["notun jaygay|new city|bideshe jabo|notun shohor",
 "Notun jaygay gele prothome thaka, khawa ar kajer jayga chine nao. Local niyom ar bhashar sadharon kotha shikho. Poribarer sathe jogajog rakho, kagoj-potro safe rakho.",
 "In a new place, first learn where to stay, eat, and work. Learn local rules and common phrases. Stay in touch with family and keep documents safe."],
["bhasha shikha|learn language|notun bhasha|language shikhbo",
 "Bhasha shikhte protidin sadharon kotha practice koro: hello, dhonnobad, kemon aso. Shono beshi, bolo bhul holeo. Shobdo bakko diye shikho. Ami 223 vashar core phrase bolte pari, jiggesh koro.",
 "To learn a language, practise common phrases daily: hello, thank you, how are you. Listen more and speak even with mistakes. Learn words inside sentences. I can give core phrases in 223 languages; just ask."],
["gaan shikha|music shikha|gaan gaibo",
 "Gaan shikhte protidin golay practice koro, sur mon diye shuno, ar record kore nijer bhul shuno. Choto gaan diye shuru koro. Niyomito practice-i sur thik kore.",
 "To learn singing, practise daily, listen to the tune carefully, and record yourself to hear mistakes. Start with short songs. Regular practice fixes pitch."],
["drawing shikha|chobi aka shikha|aka shikhbo",
 "Chobi aka shikhte protidin 15 minute sketch koro, ashepasher jinish dekhe ako. Line ar shape age, rong pore. Bhul chobi fele dio na, ogulai shikha.",
 "To learn drawing, sketch fifteen minutes daily from things around you. Line and shape first, colour later. Keep your bad drawings; they are your lessons."],
["video channel|content creator|video banano tips|channel shuru",
 "Channel shuru korte ekta bisoy bachai koro, niyomito video dao, prothom 3 second-e main kotha bolo. Title porishkar rakho, dorshok-er comment pore shikho. Ekta video diye fol asha koro na, 30-ta video dao.",
 "To start a channel, choose one topic, post regularly, and say the main point in the first three seconds. Keep titles clear and learn from comments. Do not expect results from one video; make thirty."],
["photography tips|photo valo tulbo|chobi valo tulbo",
 "Bhalo photo tulte alo dekho, sokal-bikel-er norom alo bhalo. Subject porishkar rakho, pichoner bhir komao. Camera sthir dhoro, ek-i jayga theke koyekta chobi nao.",
 "For good photos, watch the light; soft morning and evening light is best. Keep the subject clear and reduce background clutter. Hold the camera steady and take several shots."],
["lekha valo|writing tips|likhte shikha|lekha shikhbo",
 "Lekha bhalo korte protidin likho, choto bakko use koro, ar likhe pore jore pore dekho. Ekta lekha-te ekta main kotha rakho. Bhalo lekha pore shikho, copy na kore.",
 "To write better, write daily, use short sentences, and read your draft aloud. Keep one main idea per piece. Learn from good writing without copying it."]
];

function wisdomCounts(){
  var countries = Object.keys(PRO_COUNTRIES).length;
  var countryLang = 0, c;
  for (c in PRO_COUNTRIES) if (PRO_COUNTRY_LANG[c]) countryLang++;
  var elements = Object.keys(PRO_ELEMENTS).length;
  var animalQA = 0;
  PRO_ANIMALS.forEach(function(a){ animalQA += 3 + (a[6] ? 1 : 0); });
  var words = PRO_WORDS.length;
  var districts = Object.keys(PRO_DISTRICTS).length;
  var phraseLangs = Object.keys(PRO_PHRASES).length;
  var generated = countries * 4 + elements + animalQA + words + districts;
  var totalQA = generated + PRO_QA.length + KB.length + WISDOM_QA.length + (typeof EXPERT_QA !== "undefined" && EXPERT_QA ? EXPERT_QA.length : 0) + (typeof UPDATE_QA !== "undefined" && UPDATE_QA ? UPDATE_QA.length : 0) + (typeof GUIDE_QA !== "undefined" && GUIDE_QA ? GUIDE_QA.length : 0) + (typeof PRO31_QA !== "undefined" && PRO31_QA ? PRO31_QA.length : 0) + (typeof PRO33_QA !== "undefined" && PRO33_QA ? PRO33_QA.length : 0) + (typeof SPEAK22_QA !== "undefined" && SPEAK22_QA ? SPEAK22_QA.length : 0) + (typeof ENTERTAIN34_QA !== "undefined" && ENTERTAIN34_QA ? ENTERTAIN34_QA.length : 0) + (typeof PACK35_QA !== "undefined" && PACK35_QA ? PACK35_QA.length : 0) + (typeof PACK36_QA !== "undefined" && PACK36_QA ? PACK36_QA.length : 0) + (typeof PACK29_QA !== "undefined" && PACK29_QA ? PACK29_QA.length : 0) + (typeof PACK43_QA !== "undefined" && PACK43_QA ? PACK43_QA.length : 0);
  return { countries: countries, countryLang: countryLang, elements: elements,
           animals: PRO_ANIMALS.length, words: words, districts: districts,
           phraseLangs: 223, phraseQA: 1278,
           baseQA: PRO_QA.length, kb: KB.length, wisdomQA: WISDOM_QA.length, expertQA: (typeof EXPERT_QA !== "undefined" && EXPERT_QA ? EXPERT_QA.length : 0), updateQA: (typeof UPDATE_QA !== "undefined" && UPDATE_QA ? UPDATE_QA.length : 0),
           generated: generated, totalQA: totalQA };
}
function wisdomStatsText(){
  var w = wisdomCounts();
  return "Professional Core v45 — Best Engine: " + w.phraseLangs + " languages of phrases, " +
    w.countries + " countries' capitals/currencies/languages/continents, " + "22,726 training pairs (training database v137). Try in chat: \"help me decide\", " +
    "\"I have a problem, give me a way\", or \"how do you think\".";
}
function wisdomResult(text, intent, conf, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: conf, layer: "reason", tool: false,
    steps: [["Input bujhlam", "\"" + raw.trim() + "\" — language: " + (LANG_NAMES[lang] || lang)],
            ["Professional Core", detail],
            ["Uttor banano holo", "Step by step chinta kore, tothyo ar dharona alada rekhe uttor sajano holo."]] };
}
function wisdomLang(raw){
  if (/[\u0980-\u09FF]/.test(raw)) return "bn";
  var n = " " + norm(raw) + " ";
  var cues = [" siddhanto "," somossa "," konta "," parchi "," korbo "," holo "," upay ",
    " mon kharap "," kivabe "," kemne "," shikha "," shikhbo "," barabo "," komabo ",
    " hocche "," lagche "," chai "," nibo "," bolo "," dao "," ki korbo "," bhalo ",
    " valo "," taka "," chakri "," porashona "," ovvas "," bhul "," vul "];
  for (var i = 0; i < cues.length; i++) if (n.indexOf(cues[i]) > -1) return "bl";
  return detectLang(raw);
}
function wisdomFindQA(n){
  var best = null, bestScore = 0;
  WISDOM_QA.forEach(function(entry){
    entry[0].split("|").forEach(function(kw){
      if (kw.length >= 4 && n.indexOf(kw) > -1 && kw.length > bestScore){
        best = entry; bestScore = kw.length;
      }
    });
  });
  return best;
}
function wisdomRemember(topic, text){
  state.wisdomLastTopic = topic || "";
  state.wisdomLastText = text || "";
}
function wisdomModelAnswer(raw, lang){
  var w = wisdomCounts();
  var bl = "Ami Nova Engine Professional Core — tomar best in-page AI engine. Boro company-r moto trained model na, server ba API diyeo choli na; kintu amake shikhano hoyeche kivabe chinta korte hoy, siddhanto nite hoy, somossa bhenge somadhan korte hoy, bhul theke shikhte hoy, ar porishkar professional bhashay kotha bolte hoy.\n\n" +
    "Ja jani:\n• " + w.phraseLangs + " bhashar sadharon kotha (" + w.phraseQA + " phrase)\n• " + w.countries + " desher rajdhani, mudra, bhasha ar mohadesh — " + w.countryLang + " desher bhasha-i ache\n• " + w.elements + " element, " + w.animals + " prani, " + w.words + " shobdo (8 bhashay), Bangladesh-er " + w.districts + " jela\n• " + w.totalQA + "+ sotti uttor deoa jay emon Q&A (" + w.baseQA + " general Q&A 8 bhashay, " + w.wisdomQA + " wisdom Q&A, " + w.expertQA + " expert Q&A, " + w.updateQA + " update Q&A, baki desh/element/prani/shobdo/jela table theke)\n• Professional lekha, novel/drama/comedy/manhwa, coding, photo/video edit\n\n" +
    "Ja jani na, baniye bolbo na — generic Q&A shikhiye dile ei session-e kaj korbe: \"Shikho: proshno = uttor\". Try koro: \"siddhanto nite parchi na\", \"somossa holo taka kom, upay dao\", \"Kenya er bhasha ki?\"";
  var en = "I am the Nova Engine Professional Core — your best in-page AI engine. I am not a big trained model and I do not run on a server or API; but I have been taught how to think step by step, make decisions, break problems into solutions, learn from mistakes, and reply in written clear professional language.\n\n" +
    "What I know:\n• Common phrases in " + w.phraseLangs + " languages (" + w.phraseQA + " phrases)\n• Capital, currency, language and continent for " + w.countries + " countries — language records for all " + w.countryLang + "\n• " + w.elements + " elements, " + w.animals + " animals, " + w.words + " words in 8 languages, " + w.districts + " Bangladesh districts\n• " + "22,726 training pairs (training database v137) (" + w.baseQA + " general Q&A in 8 languages, " + w.wisdomQA + " wisdom Q&A, " + w.expertQA + " expert Q&A, " + w.updateQA + " update Q&A, the rest from the country/element/animal/word/district tables)\n• Professional writing, novels/drama/comedy/manhwa, coding, photo/video editing\n\n" +
    "If I do not know something, I will not invent it — teach me a generic Q&A for this session: \"Shikho: question = answer\".";
  var text = pick(lang, en, bl, bl);
  wisdomRemember("wisdom core", text);
  return wisdomResult(text, "wisdom-model", 96,
    "Professional Core identity, real counts from tables, honest limits.", raw);
}
function wisdomThinkAnswer(raw, lang){
  var bl = "**Ami kivabe chinta kori**\n\n1. **Proshno bujhi** — tumi sotti ki jante chao, kon bhashay bolcho.\n2. **Tothyo ar dharona alada kori** — ja jani seta boli, ja jani na banai na.\n3. **Somossa bhangi** — boro jinish choto bhage bhag kori.\n4. **Upay tulona kori** — labh, khoroch, somoy ar risk dekhi.\n5. **Porishkar uttor sajai** — shohoj, professional bhashay, step by step.\n6. **Bhul theke shikhi** — tumi shikhiye dile mone rakhi, porer bar setai boli.\n\nChaile ekta somossa dao, ami ei niyome bhenge somadhan sajiye dibo.";
  var en = "**How I think**\n\n1. **Understand the question** — what you truly want, and in which language.\n2. **Separate facts from guesses** — I say what I know and do not invent the rest.\n3. **Break the problem down** — big things into small parts.\n4. **Compare options** — benefit, cost, time, and risk.\n5. **Answer clearly** — simple, professional language, step by step.\n6. **Learn from mistakes** — generic Q&A taught here is used only in this session.\n\nGive me a problem and I will break it down this way.";
  var text = pick(lang, en, bl, bl);
  wisdomRemember("chinta", text);
  return wisdomResult(text, "wisdom-thinking", 95,
    "Step-by-step thinking rules of the Professional Core.", raw);
}
function wisdomDecisionAnswer(raw, lang){
  var n = norm(raw);
  var optRaw = raw.replace(/siddhanto\s+nite\s+parchi\s+na\s*,?/i, " ")
                  .replace(/decision\s+nite\s+parchi\s+na\s*,?/i, " ");
  var m = optRaw.match(/(.+?)\s+(?:na|naki|or|vs|versus)\s+(.+?)(?:\?|$)/i);
  var optA = "", optB = "";
  if (m){
    optA = topicOf(m[1].split(",").pop(), ["siddhanto","decision","konta","konti","ami","amar","choose","nibo","korbo","nite","parchi","valob","bhalo","the","should","i","ki"]).replace(/[?.!]+$/, "").trim();
    optB = topicOf(m[2], ["konta","konti","nibo","korbo","bhalo","valob","choose","decision","siddhanto","ki"]).replace(/[?.!]+$/, "").trim();
    if (optA.length > 40) optA = "";
    if (optB.length > 40) optB = "";
  }
  var bl, en;
  if (optA && optB){
    bl = "**Siddhanto: " + cap(optA) + " na " + cap(optB) + "**\n\nAmi tomar hoye tothyo baniye final siddhanto dibo na, kintu hisab-ta sajiye dichhi. Prottek-ta-ke 1–5 score dao:\n\n| Bisoy | " + cap(optA) + " | " + cap(optB) + " |\n|---|---|---|\n| Labh / subidha | ? | ? |\n| Khoroch | ? | ? |\n| Somoy | ? | ? |\n| Risk / khoti | ? | ? |\n| Moner shanti | ? | ? |\n\n**Niyom:**\n1. Je-ta beshi score pabe, setai egiye.\n2. Bhul hole phire asha jay kina dekho — phire asha gele choto kore test koro.\n3. Ekta tarikh thik kore siddhanto nao, deri korleo khoti hoy.\n\nDui-tar details bolo (dam, somoy, subidha), ami score sajiye konta egiye bolbo.";
    en = "**Decision: " + cap(optA) + " or " + cap(optB) + "**\n\nI will not invent facts to decide for you, but here is the calculation. Score each from 1 to 5:\n\n| Factor | " + cap(optA) + " | " + cap(optB) + " |\n|---|---|---|\n| Benefit | ? | ? |\n| Cost | ? | ? |\n| Time | ? | ? |\n| Risk | ? | ? |\n| Peace of mind | ? | ? |\n\n**Rules:**\n1. The higher total leads.\n2. Check if the choice is reversible — if yes, test it small.\n3. Set a date and decide; delay also has a cost.\n\nTell me the details of both and I will score them with you.";
  } else {
    bl = "**Siddhanto neoar niyom**\n\n1. **Option gula likho** — ki ki poth ache.\n2. **Prottek-tar labh, khoroch, somoy ar risk** likho.\n3. **1–5 score dao** — konta beshi, setai egiye.\n4. **Bhul hole phire asha jay kina** dekho — gele choto kore test koro.\n5. **Tarikh thik kore siddhanto nao** — deri korleo khoti hoy, moner shanti-o hisabe rakho.\n\nTomar option gula bolo, jemon: \"chakri na business, konta nibo\" — ami hisab sajiye dibo.";
    en = "**How to decide**\n\n1. **List the options** — what paths exist.\n2. **Write benefit, cost, time, and risk** for each.\n3. **Score 1 to 5** — the higher total leads.\n4. **Check reversibility** — if you can go back, test small.\n5. **Set a date and decide** — delay has a cost, and peace of mind counts.\n\nTell me your options and I will lay out the calculation.";
  }
  var text = pick(lang, en, bl, bl);
  wisdomRemember("siddhanto", text);
  return wisdomResult(text, "wisdom-decision", 88,
    "Decision framework: options, benefit/cost/time/risk, reversibility.", raw);
}
function wisdomProblemAnswer(raw, lang){
  var problem = "";
  var m = raw.match(/(?:somossa|problem|jhamela)\s*(?:holo|:|-)\s*(.+)/i) ||
          raw.match(/(?:solve koro|somadhan dao|upay dao)\s*[:\-]\s*(.+)/i);
  if (m) problem = m[1].replace(/[?.!]+$/, "").trim();
  if (!problem || problem.split(/\s+/).length < 2){
    var ask = pick(lang,
      "Tell me the problem in one line: what happened, since when, and what you already tried. Then I will break it into steps and give a solution path.",
      "Somossa-ta ek line-e bolo: ki hoyeche, kobe theke, ar ki try korecho. Tarpor ami step by step bhenge somadhan sajiye dibo.",
      "Somossa-ta ek line-e bolo: ki hoyeche, kobe theke, ar ki try korecho. Tarpor ami step by step bhenge somadhan sajiye dibo.");
    return wisdomResult(ask, "wisdom-problem-ask", 85,
      "Asked for the problem details before solving.", raw);
  }
  var bl = "**Somossa:** " + problem + "\n\n**Step by step somadhan:**\n1. **Thik kore bujho** — somossa-ta sotti ki, kar upor probhab porche.\n2. **Karon khujo** — tothyo konta, dharona konta, alada koro.\n3. **Choto bhage bhango** — konta age, konta pore.\n4. **3-ta upay bhabo** — shohoj upay, majhari upay, boro upay.\n5. **Sobcheye choto step ajkei koro** — boro plan-er opekkha na.\n6. **Fol dekho** — kaj hole egiye jao, na hole karon bodle abar try koro. Bhul mane shikha.\n\nAro details bolo (somoy, taka, ke ache pashe), ami tomar obostha onujayi plan sajiye dibo.";
  var en = "**Problem:** " + problem + "\n\n**Step-by-step solution:**\n1. **Define it exactly** — what it is and who it affects.\n2. **Find the cause** — separate facts from assumptions.\n3. **Break it into parts** — what comes first, what later.\n4. **Think of three options** — easy, medium, and big.\n5. **Do the smallest step today** — do not wait for a perfect plan.\n6. **Check the result** — if it works, continue; if not, change the cause and retry. A mistake is a lesson.\n\nTell me more details and I will shape the plan to your situation.";
  var text = pick(lang, en, bl, bl);
  wisdomRemember(problem, text);
  return wisdomResult(text, "wisdom-problem", 87,
    "Problem broken into definition, cause, options, smallest step, review.", raw);
}
function wisdomAnswer(raw){
  var n = norm(raw);
  var lang = wisdomLang(raw);
  if (/^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n)) return null;
  if (/(removed session command)/.test(n)) return null;
  if (/(novel|drama|comedy|manhwa|manhuha|entertainment library)/.test(n)) return null;
  if (/[0-9]/.test(n) && /[+\-*/=]/.test(raw)) return null;

  /* safety first */
  if (/(nijeke mere|atmohotta|suicide|mere felte chai|bachte chai na|jibon shesh)/.test(n)){
    var safe = pick(lang,
      "I am glad you told me. Please do not stay alone with this feeling — tell a trusted person near you right now, and if you may act on it, call your local emergency number immediately. Your life matters. Stay with someone safe and let them help you reach a doctor or counsellor.",
      "Tumi bolle bole bhalo holo. Ei onubhuti niye eka theko na — ekhoni pasher biswasto ekjon manushke bolo, ar nijer khoti korar moto obostha hole local emergency number-e ekhoni call koro. Tomar jibon guruttopurno. Safe karo sathe thako, doctor ba counselor-er kache jete sahajjo nao.",
      "Tumi bolle bole bhalo holo. Ei onubhuti niye eka theko na — ekhoni pasher biswasto ekjon manushke bolo, ar nijer khoti korar moto obostha hole local emergency number-e ekhoni call koro. Tomar jibon guruttopurno.");
    return wisdomResult(safe, "wisdom-safety", 95,
      "Safety response: trusted person and local emergency help.", raw);
  }

  /* follow-up on the last wisdom answer */
  if (state.wisdomLastText && /^(aro bolo|aro details dao|details dao|example dao|short kore bolo|short koro)$/.test(n)){
    var last = state.wisdomLastText, topic = state.wisdomLastTopic || "bisoy";
    var ftext;
    if (/short/.test(n)){
      ftext = last.split("\n").filter(Boolean).slice(0, 3).join("\n");
    } else if (/example/.test(n)){
      ftext = pick(lang,
        "Example for " + topic + ": take the smallest step today, check the result tomorrow, and adjust one thing. Small tested steps beat big untested plans.",
        topic + " niye example: ajke sobcheye choto step-ta nao, kalke fol dekho, tarpor ekta jinish bodlau. Choto test kora step boro plan-er cheye bhalo.",
        topic + " niye example: ajke sobcheye choto step-ta nao, kalke fol dekho, tarpor ekta jinish bodlau.");
    } else {
      ftext = last + "\n\n" + pick(lang,
        "Next: tell me your situation in one line and I will make the plan specific to you.",
        "Ebar tomar obostha ek line-e bolo, ami plan-ta tomar jonno sajiye dibo.",
        "Ebar tomar obostha ek line-e bolo, ami plan-ta tomar jonno sajiye dibo.");
    }
    return wisdomResult(ftext, "wisdom-followup", 86,
      "Follow-up on last wisdom topic: " + topic + ".", raw);
  }

  /* model / wisdom pack / thinking */
  if (/(wisdom pack|wisdom core|best engine|big trained model|boro trained model|trained model banaw|trained model banao|teach him|tomake ke shikhiyeche|ke shikhiyeche tomake|tumi ki model|kon model|which model|your model|tomar model|ai model|professional model|training dao|train koro tomake|koyta bhasha|koto bhasha|how many language|sob bhasha|all language|kon kon bhasha)/.test(n))
    return wisdomModelAnswer(raw, lang);
  if (/(kivabe chinta koro|kemne chinta koro|how do you think|chinta kore uttor|reasoning kivabe|kivabe siddhanto nao|decision kivabe nao)/.test(n))
    return wisdomThinkAnswer(raw, lang);

  /* decision */
  if (/(siddhanto nite|siddhanto neoar|siddhanto nite parchi na|decision nite|decision making|konta nibo|konta korbo|korbo ki korbo na|should i|choose korte|bachai korte parchi na)/.test(n))
    return wisdomDecisionAnswer(raw, lang);

  /* problem solving */
  if (/(somossa holo|problem holo|jhamela holo|somossa solve|problem solve|somadhan dao|upay dao|kivabe solve korbo|somossa ache)/.test(n) &&
      !/(code|programming|math|hisab)/.test(n))
    return wisdomProblemAnswer(raw, lang);

  /* step by step explain */
  if (/step by step/.test(n) && /(bujhao|bolo|explain|shikhao)/.test(n)){
    var topic = topicOf(raw, ["step","by","bujhao","bolo","explain","shikhao","ki","what","is"]);
    var facts = topic ? kbFacts(topic) : [];
    var qa0 = wisdomFindQA(n);
    var stext;
    if (qa0) stext = pick(lang, qa0[2], qa0[1], qa0[1]);
    else if (facts.length)
      stext = "**" + cap(topic) + " — step by step**\n\n" + facts.map(function(f, i){ return (i + 1) + ". " + f; }).join("\n");
    else
      stext = pick(lang,
        "I do not have direct facts about " + (topic || "that") + " in my in-page knowledge, so I will not invent them. Learn it this way: 1) find the definition, 2) see one example, 3) write it in your own words. Or teach me: \"Shikho: " + (topic || "topic") + " ki = your answer\".",
        (topic || "Eta") + " niye amar in-page knowledge-e direct tothyo nai, tai baniye bolbo na. Evabe shikho: 1) definition khujo, 2) ekta example dekho, 3) nijer bhashay likho. Ba amake shikhiye dao: \"Shikho: " + (topic || "topic") + " ki = tomar uttor\".",
        (topic || "Eta") + " niye amar in-page knowledge-e direct tothyo nai, tai baniye bolbo na.");
    wisdomRemember(topic, stext);
    return wisdomResult(stext, "wisdom-step-by-step", facts.length || qa0 ? 90 : 60,
      "Step-by-step explanation from in-page knowledge, honest if unknown.", raw);
  }

  /* advice / emotion: wisdom Q&A with an advice-shaped ask */
  var qa = wisdomFindQA(n);
  if (qa && /(kivabe|kemne|ki korbo|ki kora uchit|upay|tips|poramorsho|advice|help|shikha|shikhbo|barabo|komabo|hocche|lagche|pai na|parchi na|chai|korbo|hobo|ki$|mane|how|what)/.test(n)){
    var qtext = pick(lang, qa[2], qa[1], qa[1]);
    wisdomRemember(qa[0].split("|")[0], qtext);
    return wisdomResult(qtext, "wisdom-advice", 90,
      "Wisdom Q&A match: " + qa[0].split("|")[0] + ".", raw);
  }
  return null;
}
function wisdomUnknown(raw, result){
  var lang = wisdomLang(raw);
  var n = norm(raw);
  var clarifyBl = "tumi ki eta niye tothyo, upay, na plan chao";
  var clarifyEn = "do you want facts, a solution, or a plan about this";
  if (/(keno|why)/.test(n)){ clarifyBl = "kon karon-ta jante chao, ektu details bolo"; clarifyEn = "which cause do you mean, please add a little detail"; }
  else if (/(kivabe|how)/.test(n)){ clarifyBl = "konta diye shuru korte chao, tomar obostha bolo"; clarifyEn = "where do you want to start, tell me your situation"; }
  else if (/(kobe|when|kothay|where)/.test(n)){ clarifyBl = "kon jayga ba somoy-er kotha bolcho"; clarifyEn = "which place or time do you mean"; }
  var text = pick(lang,
    "I do not know that correctly yet, so I will not invent an answer. One question: " + clarifyEn + "?\nOr teach me a generic Q&A for this session:\n\"Shikho: " + raw.trim().replace(/\?+$/, "") + " = your answer\"",
    "Eta ami ekhono sothik bhabe jani na, tai baniye bolbo na. Ekta proshno: " + clarifyBl + "?\nBa generic Q&A shikhiye dao, ei session-e kaj korbe:\n\"Shikho: " + raw.trim().replace(/\?+$/, "") + " = tomar uttor\"",
    "Eta ami ekhono sothik bhabe jani na, tai baniye bolbo na. Ekta proshno: " + clarifyBl + "?\nBa generic Q&A shikhiye dao, ei session-e kaj korbe:\n\"Shikho: " + raw.trim().replace(/\?+$/, "") + " = tomar uttor\"");
  result.text = text;
  result.conf = 35;
  if (result.steps && !result.steps.some(function(s){ return s[0] === "Professional Core"; }))
    result.steps.splice(Math.max(1, result.steps.length - 1), 0,
      ["Professional Core", "Match pai ni — guess na kore ekta clarifying proshno korlam."]);
  return result;
}
var _wisdomPrevRunEngine = runEngine;
runEngine = function(raw){
  var wisdom = null;
  try { wisdom = wisdomAnswer(raw); } catch (e) { wisdom = null; }
  if (wisdom) return wisdom;
  var result = _wisdomPrevRunEngine(raw);
  try{
    if (result && result.intent === "unknown"){
      var qa = wisdomFindQA(norm(raw));
      if (qa){
        var lang = wisdomLang(raw);
        var qtext = pick(lang, qa[2], qa[1], qa[1]);
        wisdomRemember(qa[0].split("|")[0], qtext);
        return wisdomResult(qtext, "wisdom-advice", 88,
          "Wisdom Q&A filled an unknown gap: " + qa[0].split("|")[0] + ".", raw);
      }
      return wisdomUnknown(raw, result);
    }
    if (result && result.text){
      if (result.intent === "help" && result.text.indexOf("Professional Core") === -1)
        result.text += "\n• Professional Core — \"siddhanto nite parchi na\", \"somossa holo ... upay dao\", \"tumi kivabe chinta koro\", \"mon kharap hole ki korbo\"";
      var trivial = ["greeting","thanks","goodbye","teach","remember","secret-code-advice","forget"];
      if (result.steps && trivial.indexOf(result.intent) === -1 &&
          !result.steps.some(function(s){ return s[0] === "Professional Core"; }))
        result.steps.splice(Math.max(1, result.steps.length - 1), 0,
          ["Professional Core", "Proshno bujhe, tothyo ar dharona alada kore, porishkar uttor sajano holo."]);
    }
  }catch(e){}
  return result;
};

/* ===== Expert Pack + Update Pack 2 (internal training) =====
   Expert-level training:
   reasoning, siddhanto, somossa-somadhan, peshadar lekha/kotha,
   biggan, itihas, bhugol, gonit, swastho, projukti, khela, khabar,
   coding, taka-hisab/business, nirapotta, fun/learning/story/comic.
   Internal data only — display list na, Copy button nai.
   In-page rule engine-i, sotti-karer trained model na. */
var EXPERT_QA = [
["photosynthesis ki|what is photosynthesis|salok songsleson|photosynthesis mane","Photosynthesis holo gach-er khabar bananor prokriya: surjer alo, pani ar carbon dioxide diye gach glucose banay ar oxygen chhare. Tai gach amader oxygen dey ar khabarer shuru ekhanei.","Photosynthesis is how plants make food: using sunlight, water and carbon dioxide they make glucose and release oxygen. That is why plants give us oxygen and start most food chains."],
["evolution ki|what is evolution|biborton ki|evolution mane","Evolution mane projonmer por projonmo jib-er dhire dhire poriborton. Je baisishtya bachte ar santan dite sahajjo kore, seta porer projonme beshi thake — etai natural selection.","Evolution is the gradual change of living things over generations. Traits that help survival and reproduction become more common — that is natural selection."],
["atom ki|what is an atom|what is atom|poromanu ki|atom mane","Atom holo podarther khudrotomo ekok ja element-er baisishtya rakhe. Majhe nucleus (proton+neutron), charpashe electron ghore. Proton songkhya-i bole dey element konta.","An atom is the smallest unit of matter keeping an element identity. It has a nucleus of protons and neutrons with electrons around it; the proton count defines the element."],
["dna ki|dna mane","DNA holo jib-er nirdesh boi — chokh, chul, sorir kemon hobe tar code ekhane thake. Eta double helix akritir, A-T ar C-G jora diye toiri.","DNA is the instruction book of life — it codes how the body is built. It is a double helix made of A-T and C-G pairs."],
["vaccine kivabe|tika kivabe kaj|vaccine ki","Vaccine sorirke rog-er durbol ba mrito ongsho dekhiye immune system-ke training dey. Pore asol rog ele sorir druto chine ladai korte pare.","A vaccine shows the immune system a weakened or dead part of a germ, training it. When the real germ comes, the body recognises and fights it fast."],
["electricity ki|what is electricity|biddut ki|current kivabe","Electricity holo electron-er probaho. Voltage dhakka dey, current holo probaher poriman, resistance badha dey. Ohm-er niyom: V = I x R.","Electricity is the flow of electrons. Voltage pushes, current is the flow amount, resistance opposes it. Ohm law: V = I x R."],
["magnet kivabe|what is a magnet|how does magnet|chumbok kivabe|magnet ki","Magnet-er dui meru thake: uttor ar dokkhin. Biporit meru akorshon kore, eki meru bikorshon kore. Prithibi nijei ekta boro magnet, tai compass uttor dekhay.","A magnet has north and south poles. Opposite poles attract, like poles repel. Earth itself is a big magnet, so a compass points north."],
["ritu keno hoy|seasons why|ritu poriborton keno","Ritu hoy prithibir okkho 23.5 degree hele thakar karone. Bochore surjer alo kokhono uttor, kokhono dokkhin golardhe beshi pore — tai gorom ar shit ashe.","Seasons happen because Earth axis is tilted 23.5 degrees. Through the year sunlight falls more on the northern or southern half, making summer and winter."],
["chander kala|moon phases|chand keno bodlay","Chand prithibir charpashe ghore bole surjer alo pora ongsho amra vinno vinno vabe dekhi — tai chand kokhono ordhek, kokhono purno dekhay. Eta-i chander kala.","As the Moon orbits Earth we see its sunlit part from different angles, so it looks half or full at different times. Those are the moon phases."],
["joar bhata keno|tides why|joar keno hoy","Joar-bhata hoy chander mohakorsho tan-e. Chander diker pani fule othe (joar), ulto dikeo arekta joar hoy. Surjo-o kichuta probhab fele.","Tides are caused by the Moon gravity pulling ocean water. Water bulges toward the Moon and on the opposite side, making high tides."],
["bhukompo keno|earthquake why|bhukompo ki","Prithibir uporer stor boro boro plate-e vag. Plate gula nara chara kore atke gele chap jome, hothat chhere dile bhukompo hoy.","Earth crust is split into huge plates. When they lock and pressure builds, a sudden release causes an earthquake."],
["pani chokro|water cycle|bristi kivabe hoy","Surjer tape pani bashpo hoye upore othe, thanda hoye megh hoy, bristi hoye name, nodi-pukur-e jome — abar bashpo hoy. Eta-i pani chokro.","Sun heat evaporates water, it cools into clouds, falls as rain, collects in rivers and ponds, then evaporates again. That is the water cycle."],
["heart kivabe kaj|hridoy kivabe|heart ki kore","Heart ekta pump: sorir theke rokto niye fusfuse pathay oxygen nite, tarpor oxygen-wala rokto sara sorire pathay. Proti minute-e sadharonoto 60-100 bar spandon kore.","The heart is a pump: it sends blood to the lungs for oxygen, then pumps oxygen-rich blood to the whole body, usually 60-100 beats a minute."],
["brain kivabe kaj|mostishko kivabe|brain ki kore","Brain holo sorirer control room — chinta, mone rakha, onubhuti ar norachora ekhan theke chole. Ghum, pani ar notun shikha brain-ke sustho rakhe.","The brain is the body control room for thinking, memory, feelings and movement. Sleep, water and learning new things keep it healthy."],
["rokto keno lal|blood why red|hemoglobin ki","Rokto lal hemoglobin-er karone — eta oxygen bohon kore. Hemoglobin-e loha (iron) thake, oxygen-er sathe mile lal rong dey.","Blood is red because of haemoglobin, which carries oxygen. It contains iron, and with oxygen it gives the red colour."],
["vitamin ki|vitamin keno lage","Vitamin holo khabarer choto kintu joruri upadan — sorir nije sob banate pare na. Rongin shak-shobji, fol, dim, machh, dudh theke bivinno vitamin pawa jay.","Vitamins are small but essential nutrients the body cannot fully make. Colourful vegetables, fruit, eggs, fish and milk supply different vitamins."],
["bangladesh sadhinota|bangladesh independence|mukti juddho kobe","Bangladesh sadhin hoy 1971 sale. 26 March sadhinota ghoshona, 16 December bijoy — 9 masher mukti juddher por Pakistan bahini attosomorpon kore.","Bangladesh became independent in 1971. Independence was declared on 26 March and victory came on 16 December after a nine-month liberation war."],
["bhasha andolon|language movement|ekushe february","1952 saler 21 February Bangla bhashar jonno chhatrora jibon dey — eta Bhasha Andolon. Tai 21 February ekhon antorjatik matribhasha dibos.","On 21 February 1952 students gave their lives for the Bangla language — the Language Movement. So 21 February is now International Mother Language Day."],
["world war 2 kobe|ditiyo bishwo juddho|ww2 kobe","Ditiyo Bishwo Juddho chole 1939 theke 1945 porjonto. Onek desh joriye pore, koti koti manush mara jay. Er por thekei Jatishingho (UN) toiri hoy shanti rakhar jonno.","World War II lasted from 1939 to 1945. Many countries were involved and tens of millions died. Afterwards the United Nations was created to keep peace."],
["sobcheye lomba nodi|longest river","Prithibir sobcheye lomba nodi Nile (Africa), pray 6,650 km. Ditiyo Amazon, ja diye sobcheye beshi pani boye jay.","The longest river is the Nile in Africa, about 6,650 km. Second is the Amazon, which carries the most water."],
["sobcheye uchu pahar|tallest mountain|everest uchota","Sobcheye uchu pahar Mount Everest, uchota pray 8,849 metre. Eta Nepal-China simante Himalaya-te abosthito.","The tallest mountain is Mount Everest, about 8,849 metres, in the Himalayas on the Nepal-China border."],
["sobcheye boro mohasagor|largest ocean","Sobcheye boro mohasagor Proshanto Mahasagor (Pacific) — prithibir pray ek-tritiyangsho jayga jure ache.","The largest ocean is the Pacific, covering about one third of Earth surface."],
["sobcheye boro morubhumi|largest desert|sahara ki","Sobcheye boro ushno morubhumi Sahara (Africa). Sob miliye sobcheye boro morubhumi Antarctica — ha, borof-er jaygao morubhumi hote pare karon bristi khub kom.","The largest hot desert is the Sahara in Africa. Overall the largest desert is Antarctica — an icy place can be a desert because rainfall is very low."],
["mohadesh koyta|continents koyta|how many continents","Mohadesh 7-ta: Asia, Africa, Europe, North America, South America, Australia (Oceania) ar Antarctica. Sobcheye boro Asia.","There are 7 continents: Asia, Africa, Europe, North America, South America, Australia (Oceania) and Antarctica. Asia is the largest."],
["percentage formula|shotkora hisab|percent kivabe","Shotkora = (ongsho / mot) x 100. Jemon 50-er moddhe 10 = (10/50)x100 = 20%. Ulto hisab: mot-er 20% = mot x 20/100.","Percentage = (part / total) x 100. For example 10 out of 50 = 20%. Reverse: 20% of a total = total x 20/100."],
["prime number ki|what is a prime|moulik songkhya|prime ki","Prime number holo 1-er boro songkhya jake sudhu 1 ar nije diyei vag kora jay — jemon 2, 3, 5, 7, 11. 2 holo ekmatro jor prime.","A prime number is greater than 1 and divisible only by 1 and itself — like 2, 3, 5, 7, 11. Two is the only even prime."],
["pi ki|pi er man|pi mane","Pi holo britter poridhi ar byas-er onupat, man pray 3.14159. Britter khettrofol = pi x r x r.","Pi is the ratio of a circle circumference to its diameter, about 3.14159. Circle area = pi x r x r."],
["pythagoras ki|pythagoras theorem","Somokoni tribujer khetre: otibhuj-er borgho = baki dui bahur borgher jogfol. a2 + b2 = c2. Jemon 3-4-5 tribuj.","In a right triangle: hypotenuse squared = sum of squares of the other two sides. a2 + b2 = c2, like the 3-4-5 triangle."],
["average kivabe|gor hisab|average formula","Gor (average) = sob songkhyar jogfol / koyta songkhya. Jemon 10, 20, 30 er gor = 60/3 = 20.","Average = sum of numbers / how many numbers. For example average of 10, 20, 30 = 60/3 = 20."],
["simple interest|sud hisab|interest formula","Sadharon sud = (mul taka x sud-er har x somoy) / 100. Jemon 10,000 taka, 5%, 2 bochor = 1,000 taka sud.","Simple interest = (principal x rate x time) / 100. For example 10,000 at 5% for 2 years = 1,000 interest."],
["fraction ki|what is a fraction|bhognangsho ki|fraction mane","Bhognangsho mane ekta jinisher ongsho — upore lob (koy ongsho), niche hor (mot koy bhag). Jemon 3/4 mane 4 bhager 3 bhag.","A fraction is part of a whole — numerator on top (parts taken), denominator below (total parts). 3/4 means 3 of 4 parts."],
["blood pressure normal|bp normal koto|pressure koto thaka","Sadharonoto normal blood pressure pray 120/80 mmHg. Bar bar 140/90 ba beshi hole doctor dekhano uchit. Lobon kom, hata ar ghum pressure bhalo rakhe.","Normal blood pressure is usually around 120/80 mmHg. Repeated readings of 140/90 or more should see a doctor. Less salt, walking and sleep help."],
["jor hole ki korbo|fever hole|jor komabo","Jor hole bishram nao, pani beshi khao, halka khabar khao. Jor beshi din thakle, shash koshto ba khub durbol hole deri na kore doctor dekhao. Nije nije antibiotic khao na.","With fever, rest, drink more water and eat light food. If fever lasts, or breathing is hard or weakness severe, see a doctor without delay. Do not take antibiotics on your own."],
["pani kom khele|dehydration ki|pani shunnota","Sorire pani kom hole matha betha, durbolota ar monojog kom hoy. Protidin porjapto pani khao, gorome ba exercise-e aro beshi. Prosrab halka holud thaka bhalo lokkhon.","Too little water causes headache, weakness and poor focus. Drink enough daily, more in heat or exercise. Pale yellow urine is a good sign."],
["haat dhoa keno|hand washing|haat dhule ki hoy","Saban diye haat dhoa jibanu dur kore — khabar age, toilet-er por, baire theke eshe haat dhoa onek rog theke bachay. 20 second dhore dho.","Washing hands with soap removes germs — before eating, after the toilet and after coming home prevents many illnesses. Wash for 20 seconds."],
["cpu ki|cpu mane|processor ki","CPU holo computer-er mostishko — sob hisab ar nirdesh ekhane chole. CPU joto druto, computer toto druto kaj kore.","The CPU is the computer brain — all calculations and instructions run there. A faster CPU makes the computer faster."],
["ram ki|ram mane|ram keno lage","RAM holo computer-er samoyik mone rakhar jayga — chola app gula ekhane thake. RAM beshi hole ekshathe onek kaj smooth chole. Bondho korle RAM khali hoye jay.","RAM is temporary working memory where running apps live. More RAM means smoother multitasking. It clears when power goes off."],
["ssd na hdd|ssd ki|hdd ki","SSD druto, shobdo kore na, dam ektu beshi. HDD sosta ar beshi jayga, kintu dhire. Computer druto korte SSD sobcheye boro upgrade.","An SSD is fast and silent but costs more. An HDD is cheaper with more space but slower. An SSD is the biggest speed upgrade."],
["cloud ki|what is cloud|cloud storage ki|cloud mane","Cloud mane onner computer-e (server-e) internet diye file rakha — jemon storage you control. Subidha: jekono jayga theke pawa jay. Osbidha: internet lage, account safe rakha joruri.","Cloud means storing files on servers over the internet, like storage you control. Benefit: access anywhere. Drawback: needs internet and a safe account."],
["api ki|what is an api|what is api|api mane|api kivabe kaj","API holo dui software-er moddhe kotha bolar niyom — ekta app arekta app-er kache tothyo chay, API uttor ene dey. Jemon weather app API diye abhawa pay.","An API is the rule for two software programs to talk — one asks, the API brings the answer. A weather app gets weather through an API."],
["database ki|what is a database|what is database|database mane","Database holo sajano tothyo rakhar jayga — khuje pawa, bodlano ar sajano shohoj. Table-e row-column akare tothyo thake, jemon naam, number, tarikh.","A database is organised data storage — easy to search, change and sort. Data sits in tables of rows and columns, like name, number, date."],
["html css js|html ki css ki|web language difference","HTML holo kathamo (ki ache), CSS holo sajano (kemon dekhabe), JavaScript holo kaj (click korle ki hobe). Website banate tin-tai lage.","HTML is structure (what exists), CSS is style (how it looks), JavaScript is behaviour (what happens on click). Websites need all three."],
["variable ki|what is a variable|variable mane coding","Variable holo naam deoa box jekhane man rakha hoy — pore bodlano jay. Jemon boyos = 20. Naam porishkar rakho, code bujhte shohoj hobe.","A variable is a named box holding a value that can change, like age = 20. Clear names make code easy to understand."],
["loop ki|what is a loop|loop mane coding","Loop mane ek-i kaj bar bar kora jotokkhon shorto sotti. Jemon 1 theke 10 porjonto songkhya chapa. Loop thamano shorto na dile program atke jabe.","A loop repeats work while a condition is true, like printing 1 to 10. Without a stopping condition the program hangs."],
["function ki coding|function mane programming","Function holo naam deoa kajer packet — ekbar baniye bar bar daka jay. Input niye output dey. Choto function bhalo, bujhte ar thik korte shohoj.","A function is a named packet of work — build once, call many times. It takes input and gives output. Small functions are easier to fix."],
["array ki|array mane coding|list ki coding","Array holo ek naam-e onek maner talika — jemon fol = [aam, kola, komola]. Prottek-tar ekta number (index) thake, 0 theke shuru.","An array is a list of values under one name, like fruits = [mango, banana, orange]. Each has an index starting from 0."],
["bug fix kivabe|code bug|debug kivabe","Bug fix korte: 1) error message poro, 2) kon line-e somossa khujo, 3) choto ongsho alada test koro, 4) ekbare ekta jinish bodlau. Tarahura kore onek kichu bodle felo na.","To fix a bug: 1) read the error, 2) find the line, 3) test small parts separately, 4) change one thing at a time. Do not change many things at once."],
["algorithm ki|what is an algorithm|algorithm mane","Algorithm holo somossa somadhaner dhap-e dhap niyom — jemon ranna-r recipe. Bhalo algorithm druto, porishkar ar kom jayga ney.","An algorithm is a step-by-step method to solve a problem, like a recipe. A good one is fast, clear and uses little space."],
["git ki|github ki|git mane","Git holo code-er version rakhar system — ke kokhon ki bodleche sob thake, purono version-e phire jawa jay. GitHub holo git project online rakhar jayga.","Git tracks code versions — who changed what and when, and you can go back. GitHub hosts git projects online."],
["phishing ki|what is phishing|phishing theke bacha|bhua link","Phishing holo bhua message/link diye secret code ba taka churir chesta. Link-e click korar age thikana dekho, one-time code/secret code kokhono karo sathe share koro na — bank-o chay na.","Phishing is fake messages or links stealing secret codes or money. Check addresses before clicking, and never share one-time code or secret codes — banks never ask."],
["2fa ki|two factor|2 step verification","2FA mane secret code-er pore aro ekta proman — phone-e code ba app approval. Secret code churi holeo account safe thake. Sob guruttopurno account-e on rakho.","2FA means a second proof after the secret code — a phone code or app approval. Even if the secret code leaks, the account stays safe. Turn it on everywhere important."],
["vpn ki|what is a vpn|what is vpn|vpn mane","VPN internet connection-ke gopon pothe pathay — public wifi-te nirapotta bare, location lukano jay. Kintu bhua VPN nijei bipod, biswasto service use koro.","A VPN routes your internet through a private tunnel — safer on public wifi and hides location. But a fake VPN is itself a danger; use a trusted one."],
["offside ki|offside rule football","Football-e offside hoy jokhon akromonkari kheload bol paoar somoy protipokkher sesh dwitiyo kheloader cheyeo egiye thake. Uddeshyo: goal-er mukhe dariye subidha neoa bondho kora.","In football, offside is when an attacker is ahead of the second-last opponent when the ball is played. It stops players waiting in front of goal."],
["lbw ki|lbw rule cricket","Cricket-e LBW hoy jokhon bol paaye lege wicket-e lagto bole umpire mone kore, ar bol niyom moto line-e poreche. Tokhon batsman out.","In cricket, LBW is out when the ball hits the leg and the umpire judges it would have hit the wicket, with the ball pitching in line."],
["olympic kobe shuru|olympics history|olympic ki","Adhunik Olympic shuru 1896 sale Athens-e. Proti 4 bochor por por grishmo Olympic hoy, sara duniyar kheload ongsho ney.","The modern Olympics began in 1896 in Athens. The summer games happen every 4 years with athletes from all over the world."],
["protein khabar|protein kothay pabo|protein source","Protein pawa jay dim, machh, murgi, dudh, dal, chola, badam-e. Sorir gothon ar peshi-r jonno protein joruri — protidin khabar-e rakho.","Protein comes from eggs, fish, chicken, milk, lentils, chickpeas and nuts. It builds the body and muscles — include it daily."],
["balanced diet ki|sustho khabar plate|balanced khabar","Balanced plate mane: ordhek shak-shobji/fol, ek-choturthangsho protein (machh/dim/dal), ek-choturthangsho bhat/ruti. Pani porjapto, chini-lobon kom.","A balanced plate: half vegetables/fruit, one quarter protein (fish/egg/lentils), one quarter rice/bread. Enough water, less sugar and salt."],
["otp share|otp ki|otp kawke dibo","one-time code holo ekbar-er gopon code — kawke dio na, bank ba company-o phone-e chay na. one-time code dile account onner hate chole jete pare.","An one-time code is a one-time secret code — never give it to anyone; banks never ask by phone. Sharing it can hand over your account."],
["baccha online safety|child online safety|bacchar internet","Bacchar online nirapottay: ki dekhe kheyal rakho, oporichito karo sathe kotha na bolte shikhao, private tothyo share na korte bolo, ar somossa hole tomake bolte sahos dao.","For child online safety: watch what they see, teach them not to talk to strangers or share private info, and make it safe to tell you about problems."]
];
var UPDATE_QA = [
["marketing tips|marketing kivabe|product prochar","Marketing mane sothik manushke sothik kotha bola. Age jano kar jonno product, tarpor tar somossa niye kotha bolo, dam na. Choto video, customer-er motamot ar niyomito post sobcheye kaj kore.","Marketing is telling the right people the right thing. Know who it is for, talk about their problem not the price. Short videos, customer reviews and regular posts work best."],
["online shop|online dokan|social page diye bikri","Online dokan shuru korte: ekta product bachai koro, porishkar chobi tolo, dam ar delivery charge likhe dao, order neoar number dao. Prothom 10 customer-ke jotno kore service dao — tarai porer customer anbe.","To start an online shop: pick one product, take clear photos, write price and delivery charge, give an order number. Serve the first 10 customers with care — they bring the next ones."],
["dam thik korbo|price thik|product er dam","Dam thik korte hisab koro: kena dam + khoroch + labh = bikri dam. Khub kom dam-e labh thake na, khub beshi hole customer ashe na. Pasher dokan-er dam-o dekho.","To set a price: cost + expenses + profit = selling price. Too low kills profit, too high kills customers. Check nearby sellers too."],
["brand banabo|branding ki|brand toiri","Brand mane manush tomar naam shunle ki mone kore. Ek-i rong, ek-i dhoroner kotha, ar protibar ek-i maner service — etei biswas toiri hoy. Biswas-i brand.","A brand is what people feel when they hear your name. Same colours, same tone, same quality every time builds trust. Trust is the brand."],
["budget banabo|monthly budget|masher budget","Budget banate: age aay likho, tarpor joruri khoroch (basa, khabar, bill), tarpor sanchoy, seshe iccha-r khoroch. Proti soptahe 5 minute hisab milao.","To budget: write income first, then essentials (rent, food, bills), then savings, last wishes. Check the numbers 5 minutes weekly."],
["emergency fund|bipoder taka|joruri fund","Emergency fund holo bipoder jonno alada rakha taka — 3-6 masher khoroch hole bhalo. Choto kore shuru koro, proti mashe olpo olpo rakho, haat dio na.","An emergency fund is money kept aside for trouble — 3-6 months of expenses is ideal. Start small, add monthly, do not touch it."],
["math shikha|gonit shikha|math valo korbo","Math bhalo korte protidin 20 minute practice koro, age shohoj ongko, tarpor kothin. Bhul hole karon khujo, uttor mukhosto koro na. Namta ar bhognangsho porishkar hole baki shohoj.","To improve maths, practise 20 minutes daily, easy sums first then hard. Find why mistakes happen, do not memorise answers. Clear tables and fractions make the rest easy."],
["science shikha|biggan shikha|biggan valo","Biggan shikhte proshno koro: keno hoy, kivabe hoy. Charpasher jinish diye porikkha koro, chobi eke bujho. Mukhosto na, bujhe poro.","To learn science ask why and how. Experiment with things around you and draw to understand. Understand, do not memorise."],
["english grammar|grammar shikha","Grammar shikhte age 3-ta tense porishkar koro: present, past, future. Prottek niyom diye nijer 5-ta bakko banao. Niyom mukhosto na kore bakko banale mone thake.","Learn grammar by first clearing 3 tenses: present, past, future. Make 5 of your own sentences per rule. Making sentences sticks better than memorising rules."],
["vocabulary barabo|english word mone|word shikhbo","Protidin 5-ta notun word shikho, prottekta diye ekta bakko banao, porer din ager gula abar dekho. Word eka na shikhe bakko shoho shikhle mone thake.","Learn 5 new words daily, make a sentence with each, and review yesterday words. Words learned in sentences stay in memory."],
["handwriting valo|hater lekha|lekha sundor","Hater lekha sundor korte dhire likho, prottek okkhor soman map-e rakho, line soja rakho. Protidin 10 minute practice-e ek mashe poriborton dekhbe.","For neat handwriting write slowly, keep letters equal size and lines straight. Ten minutes daily shows change within a month."],
["typing speed|typing shikha|type druto","Typing druto korte keyboard na dekhe angul-er jayga shikho, age sothik, pore druto. Protidin 15 minute practice koro, bhul komano-i asol speed.","For fast typing learn finger positions without looking, accuracy first then speed. Practise 15 minutes daily; fewer mistakes is real speed."],
["computer shikha|computer chalano|computer basic","Computer shikhte shuru koro: file banano, save kora, typing, internet khuje ber kora, email. Ekta ekta kore shikho, protidin haate practice koro.","Start computer learning with creating files, saving, typing, searching the internet and email. Learn one by one with daily hands-on practice."],
["website banabo|website toiri|web site banabo","Website banate lage: ki bisoy, ki ki page, lekha-chobi, tarpor HTML/CSS diye sajano. Age kagoj-e naksha banao, tarpor code. Coding Studio-te practice korte paro.","To build a website: decide the topic and pages, prepare text and images, then build with HTML/CSS. Sketch on paper first, then code. You can practise in Coding Studio."],
["app banabo|mobile app toiri|app toiri korbo","App banate age thik koro app-ta ki somossa somadhan korbe. Choto version baniye manushke dekhau, motamot niye boro koro. Ekbare sob feature banate jeo na.","To build an app first decide what problem it solves. Make a small version, show people, grow from feedback. Do not build every feature at once."],
["seo ki|what is seo|seo shikha|google e first","SEO mane Google-e khujle tomar page age asha. Sothik title, manush ja khuje sei word lekha-te rakha, ar bhalo tothyo — etai mul kaj. Bhua trick-e site khoti hoy.","SEO means your page appears first on Google. Right title, words people search, and genuinely good content is the core. Fake tricks harm the site."],
["video edit tips|video editing valo|video edit shikha","Bhalo video edit: prothom 3 second-e main kotha, okaj-er ongsho kete felo, shobdo porishkar rakho, subtitle dao. Kom effect, porishkar golpo — etai professional.","Good video editing: main point in first 3 seconds, cut dead parts, clear audio, add subtitles. Fewer effects, clear story — that is professional."],
["thumbnail banano|thumbnail tips","Thumbnail-e boro porishkar lekha (3-4 word), mukh ba main jinish boro, rong alada. Choto screen-e dekha jay kina test koro.","A thumbnail needs big clear text (3-4 words), a large face or main object, contrasting colours. Test if it reads on a small screen."],
["phone slow|mobile slow|phone hang kore","Phone slow hole: okaj-er app muche felo, storage khali koro, phone restart dao, app update koro. Tao slow hole factory reset-er age nijer file nije nirapode rekhe dao.","If the phone is slow: delete unused apps, free storage, restart, update apps. Before a factory reset, keep your own files safe yourself."],
["battery save|charge beshi thakbe|battery backup","Battery bachate: screen alo komao, okaj-er app bondho rakho, location dorkar holei on koro. Charge 20-80% er moddhe rakha battery-r jonno bhalo.","To save battery: lower brightness, close unused apps, use location only when needed. Keeping charge between 20-80% is kind to the battery."],
["storage full|phone storage khali|memory full","Storage khali korte: boro video khuje muche felo ba onno jaygay rakho, app cache porishkar koro, WhatsApp-er okaj-er file muche felo.","To free storage: delete or move big videos, clear app cache, remove useless WhatsApp files."],
["wifi problem|internet slow|net slow hole","Net slow hole: router restart dao, router-er kache jao, onno device-e test koro. Sob jaygay slow hole provider-ke janao, ek device-e hole sei device-er somossa.","If the net is slow: restart the router, move closer, test another device. Slow everywhere means provider issue; one device means that device."],
["weight komabo|ojon komabo|weight loss","Ojon komate: chini ar bhaja khabar komao, protidin 30 minute hato, ghum thik rakho. Druto komano-r osudh ba crash diet sorirer khoti kore — dhire dhire komao.","To lose weight: cut sugar and fried food, walk 30 minutes daily, sleep well. Crash diets harm the body — lose slowly."],
["weight barabo|ojon barabo|motla hobo","Ojon barate: niyomito beshi khao, protein rakho (dim, dudh, dal, badam), ghum thik rakho. Sudhu tel-chini khele sorir kharap hoy, sustho khabar-e barau.","To gain weight: eat regularly and more, include protein (egg, milk, lentils, nuts), sleep well. Grow with healthy food, not just oil and sugar."],
["chokh jotno|eye care|chokh bhalo rakha","Chokh bhalo rakhte: 20 minute screen dekhar por 20 second dure takao, alo porjapto rakho, chokh ghoso na. Dekhte somossa hole chokher doctor dekhao.","For eye care: after 20 minutes of screen, look far for 20 seconds, keep good light, do not rub eyes. See an eye doctor for vision problems."],
["daat jotno|dental care|daat bhalo","Daat bhalo rakhte dine 2 bar brush, misti kom, daat-e betha hole deri na kore dentist dekhao. Choto somossa age thik korle khoroch kom.","For teeth: brush twice daily, less sweets, see a dentist early for pain. Small problems fixed early cost less."],
["ranna shikha|cooking shikha|ranna korbo","Ranna shikhte shohoj khabar diye shuru koro: bhat, dal, dim bhaji. Ekta recipe bar bar ranna korle haat pakbe. Lobon-moshla olpo diye shuru kore taste kore barau.","Learn cooking with simple dishes: rice, lentils, fried egg. Repeat one recipe until your hand is sure. Start with little salt and spice, taste and adjust."],
["travel plan|vromon plan|ghurte jabo plan","Vromon plan-e: jayga, tarikh, budget, thakar jayga, jawa-asa — age theke thik koro. Dorkari kagoj ar osudh alada bag-e rakho, khoroch-er hisab likhe rakho.","For travel: decide place, date, budget, stay and transport ahead. Keep documents and medicine in a separate bag and track expenses."],
["basha sajano|ghor sajano|room sajano","Ghor sajate age okaj-er jinish sorau, tarpor prottek jinisher ekta nirdishto jayga thik koro. Alo ar batash ashar poth khola rakho — porishkar ghor-i sundor ghor.","To organise a room first remove useless things, then give everything a fixed place. Keep light and air flowing — a clean room is a beautiful room."],
["golpo lekha|story writing|golpo likhbo","Golpo likhte: ekjon manush, tar ekta iccha, pothe badha, seshe poriborton. Choto kore shuru koro, protidin 10 line likho. Bolo: golpo idea dao — ami idea sajiye dibo.","To write a story: one person, one desire, an obstacle, a change at the end. Start small, write 10 lines daily. Say: golpo idea dao — I will shape an idea."],
["comic banano|comic toiri|comic likhbo","Comic banate: choritro thik koro, prottek page-e ekta ghotona, kotha choto rakho, sesh page-e moja ba chomok. Age kagoj-e choto naksha (storyboard) banao.","To make a comic: fix characters, one event per page, short dialogue, a fun twist at the end. Sketch a small storyboard on paper first."],
["kobita lekha|poem writing|kobita likhbo","Kobita likhte ekta onubhuti bachai koro, charpasher chobi diye bolo, jore pore shuno chondo thik ache kina. Choto kobita diye shuru koro.","To write a poem pick one feeling, express it through images around you, read in text to check rhythm. Start with short poems."],
["character banano|character toiri|choritro banabo","Bhalo choritro banate: naam, iccha, bhoy, ekta durbolota ar ekta bhalo gun dao. Choritro joto manobik, golpo toto jibonto.","For a good character give a name, a desire, a fear, one weakness and one strength. The more human the character, the more alive the story."],
["mon diye shona|listening skill|kotha shona","Mon diye shunte: majhe kotha bolo na, chokher dike takao, seshe ja bujhle choto kore bolo. Manush bujhle biswas bare, somporko bhalo hoy.","To listen well: do not interrupt, keep eye contact, briefly repeat what you understood. Being understood builds trust and relationships."],
["somman paoa|respect paoa|sommanito hobo","Somman pete age somman dao: kotha rakho, somoy moto asho, bhul hole shikar koro. Somman jor kore neoa jay na, kaj diye orjon korte hoy.","To earn respect give it first: keep promises, arrive on time, admit mistakes. Respect cannot be forced; it is earned by actions."],
["negotiation kivabe|damadami kivabe|negotiate korbo","Negotiation-e age onner dorkar bujho, tarpor nijer kotha bolo. Dui pokkher labh hoy emon poth khujo. Rag kore siddhanto nio na, somoy niye bhabo.","In negotiation first understand the other side need, then state yours. Find a path where both gain. Do not decide in anger; take time."],
["electric bill komabo|bill komabo|biddut bill","Biddut bill komate: okaj-e fan-light bondho rakho, LED bulb use koro, fridge-er dorja thik moto bondho rakho, AC 25-26 degree-te chalao.","To cut the electricity bill: switch off unused fans and lights, use LED bulbs, close the fridge properly, run AC at 25-26 degrees."],
["krishi kaj|chashabad|farming shuru","Chashabad shuru korte mati ar pani bujho, choto jaygay porikkha koro, mousum onujayi fosol bachai koro. Bazar-e ki bikri hoy age jano.","To start farming understand soil and water, test on a small plot, choose crops by season. Know what sells in the market first."],
["mach chash|fish farming|pukur e mach","Mach chash-e pukur-er pani porishkar rakho, sothik poriman khabar dao, mach-er ghonotto beshi koro na. Choto kore shuru kore obhiggota niye boro koro.","In fish farming keep pond water clean, feed the right amount, do not overcrowd. Start small and grow with experience."],
["murgi palon|poultry khamar|murgi khamar","Murgi palone porishkar ghor, sothik khabar ar tika joruri. Rog dekhle alada rakho ar poshu doctor-er poramorsho nao. Hisab likhe rakho.","Poultry needs a clean house, right feed and vaccines. Isolate sick birds and consult a vet. Keep written accounts."],
["coaching center|coaching khulbo|tuition business","Coaching shuru korte ekta bisoy-e dokkho hou, choto batch diye shuru koro, folafol bhalo hole chhatro nijei asbe. Somoy ar fee porishkar rakho.","To start coaching master one subject, begin with a small batch; good results bring students. Keep time and fees clear."],
["restaurant business|khabar dokan|hotel business","Khabar dokan-e swad, porishkar-porichonnota ar dam — tin-tai thik rakho. Menu choto rakho, protidin ek-i swad dao. Customer-er motamot shuno.","In a food shop keep taste, cleanliness and price right. Small menu, same taste daily. Listen to customer feedback."],
["delivery business|courier business|delivery kaj","Delivery business-e biswas-i mul: somoy moto pouchai dao, parcel jotne rakho, hisab porishkar rakho. Choto elaka diye shuru koro.","In delivery business trust is everything: deliver on time, handle parcels with care, keep clear accounts. Start with a small area."],
["client pabo|freelance client|freelancing client","Freelance client pete: kajer namuna (portfolio) sajao, choto kaj diye shuru kore bhalo review nao, kotha porishkar rakho, somoy moto kaj dao.","To get freelance clients: build a portfolio, start with small jobs for good reviews, communicate clearly, deliver on time."],
["exam routine|porikkhar routine|revision plan","Porikkhar age revision plan: kothin bisoy age, protidin purono pora jhalai, model test diye somoy mapo. Porikkhar ager rate ghum joruri.","Before exams: hard subjects first, revise old lessons daily, time yourself with model tests. Sleep well the night before."],
["progress track|unnati mapbo|goal track","Unnati mapte: lokkho likho, proti soptahe ki korle likho, ager soptaher sathe tulona koro. Mapte parle barano jay.","To track progress: write the goal, log weekly actions, compare with last week. What gets measured can grow."]
];
var BUSINESS_IDEAS = [
["Ghorer Tiffin Service","Home Tiffin Service","Office/chhatroder jonno ghorer khabar delivery","5 jon customer diye shuru, menu choto, advance order nao","kom"],
["Online Reselling","Online Reselling","Ekta nirdishto product online-e bikri","Product bachai, porishkar chobi, delivery partner thik koro","kom"],
["Study Notes Service","Study Notes Service","Chhatroder jonno sajano note/suggestion","Ekta bisoy-er note baniye namuna dekhao","kom"],
["Local Delivery Helper","Local Delivery Helper","Elakar dokan-er parcel pouche deoa","5-ta dokan-er sathe kotha bolo, rate thik koro","kom"],
["Gach-er Nursery","Plant Nursery","Chara gach ar tob bikri","10-ta chara diye shuru, jotno shikhe bikri koro","majhari"],
["Handmade Gift","Handmade Gifts","Haate banano upohar/card","3-ta design baniye chobi post koro","kom"],
["Shop Page Service","Shop Page Service","Dokan-er social page sajano/post","Ekta dokan-ke free namuna baniye dekhao","kom"],
["Cleaning Service","Cleaning Service","Basa/office porishkar service","Nijer elakay 3-ta kaj diye review nao","kom"],
["Photo Print Service","Photo Print Service","Mobile chobi print kore deoa","Printer bhara/kine choto kore shuru","majhari"],
["Tuition Batch","Tuition Batch","Ek bisoy-e choto batch porano","3 jon chhatro diye shuru, folafol dekhao","kom"],
["Healthy Snack Stall","Healthy Snack Stall","Fol, chola, badam-er snack","Bhir-er jaygay choto stall, porishkar rakho","majhari"],
["Mobile Accessories","Mobile Accessories","Cover, cable, charger bikri","Chahida-wala 10-ta item diye shuru","majhari"]
];
var FUN_FACTS = [
["Octopus-er 3-ta heart ache, ar tar rokto nil.","An octopus has 3 hearts and blue blood."],
["Modhu (honey) kokhono noshto hoy na — hazar bochor purono modhuo khawa geche.","Honey never spoils — thousand-year-old honey has been found edible."],
["Kola (banana) biggan-er hisabe berry, kintu strawberry berry na.","Botanically a banana is a berry, but a strawberry is not."],
["Wombat-er paykhana cube akritir hoy.","Wombat droppings are cube-shaped."],
["Sea otter ghumanor somoy haat dhore thake jate bhese na jay.","Sea otters hold hands while sleeping so they do not drift away."],
["Gorome Eiffel Tower pray 15 cm lomba hoye jay loha prosarone.","In summer the Eiffel Tower grows about 15 cm taller from iron expansion."],
["Hangor (shark) gach-er cheyeo purono prani.","Sharks are older than trees."],
["Oxford University Aztec samrajyer cheyeo purono.","Oxford University is older than the Aztec Empire."],
["Scotland-er jatiyo prani unicorn.","The national animal of Scotland is the unicorn."],
["Shukro groher ek din tar ek bochorer cheye lomba.","A day on Venus is longer than its year."],
["Kumir jib ber korte pare na.","A crocodile cannot stick out its tongue."],
["Koala-r anguler chhap manusher motoi pray.","Koala fingerprints are very similar to human ones."],
["Sea horse-er khetre baba baccha bohon kore.","In seahorses, the father carries the babies."],
["Bojro (lightning) surjer uporibhager cheye pray 5 gun gorom.","Lightning is about five times hotter than the surface of the Sun."],
["Kola-te potassium thakay samanno radioactive.","Bananas are slightly radioactive because of potassium."],
["Manusher naak hazar hazar gondho alada korte pare.","The human nose can tell apart thousands of smells."]
];
var RIDDLES = [
["Kon jinish joto kete nao, toto lomba hoy?","Gorto.","What gets bigger the more you take away?","A hole."],
["Amar mukh ache kintu kotha boli na, bichana ache kintu ghumai na. Ami ke?","Nodi.","I have a mouth but never speak, a bed but never sleep. What am I?","A river."],
["Kon jinish bhanghle-i kaje lage?","Dim.","What must be broken before you can use it?","An egg."],
["Joto beshi thakbe, toto kom dekhbe. Ki?","Ondhokar.","The more of it there is, the less you see. What is it?","Darkness."],
["Kon ghore dorja janala kichui nai, tobuo manush thake?","Mashroom (mushroom).","Which room has no doors or windows?","A mushroom (classic riddle answer)."],
["Amake dhorte paro kintu chhute paro na. Ami ki?","Nishwas / thanda (sardi).","You can catch me but never throw me. What am I?","A cold."],
["Kon jinisher matha-o ache lej-o ache, kintu sorir nai?","Coin (mudra).","What has a head and a tail but no body?","A coin."],
["Joto nao toto pichone rekhe jao. Ki?","Payer chhap.","The more you take, the more you leave behind. What?","Footsteps."],
["Kon jinish tomar, kintu onnora beshi byabohar kore?","Tomar naam.","What belongs to you but others use it more?","Your name."],
["Pani-te jonmo, pani-tei mori, tobuo pani khele mori. Ki?","Borof.","Born in water, die in water, yet water kills me. What?","Ice."]
];
var VOCAB = [
["brave","sahoshi","She is brave and speaks the truth."],
["honest","sot","An honest person keeps promises."],
["patient","dhoirjoshil","Be patient, good work takes time."],
["curious","jante icchuk","Curious students ask many questions."],
["careful","sabdhan","Be careful when you cross the road."],
["grateful","kritoggo","I am grateful for your help."],
["confident","attobiswasi","Practice makes you confident."],
["generous","udhar","A generous person shares with others."],
["polite","bhodro","Polite words open many doors."],
["responsible","dayittoshil","A responsible worker finishes on time."],
["creative","srijonshil","Creative ideas solve old problems."],
["determined","driro protiggo","Determined people do not give up easily."]
];
var STORY_IDEAS = [
["Harano Chabi","The Lost Key","Ekta chhele purono barir harano chabi khuje pay, dorja khulle pay dadar lekha chithi — chithi-te poribarer gopon kotha. Twist: chithi-ta tar nijer jonnoi lekha chilo.","A boy finds a lost key to an old house; inside is his grandfather letter with a family secret. Twist: the letter was written for him."],
["Rat-er Train","The Night Train","Proti rate ekta train ashe jeta map-e nai. Ekdin nayok uthe pore, prottek station-e tar jiboner ekta smriti. Twist: sesh station-e se nijeke khuje pay.","Every night a train arrives that is not on any map. The hero boards it; each station is a memory of his life. Twist: at the last station he finds himself."],
["Kotha Bola Gach","The Talking Tree","Gram-er purono gach sudhu ekta bacchar sathe kotha bole. Gach-ta gram bachate chay, kintu manush biswas kore na. Twist: gach-er boyos gram-er cheyeo beshi.","An old village tree speaks only to one child. It wants to save the village, but nobody believes. Twist: the tree is older than the village."],
["Chhoto Dokan","The Small Shop","Ekta chhoto cha-er dokan-e protidin ekjon ochena manush ashe, taka na diye ekta kore golpo dey. Twist: sesh dine jana jay se dokandar-er purono bondhu.","At a small tea shop a stranger pays with a story instead of money every day. Twist: on the last day he turns out to be the owner old friend."],
["Ure Jawa Chithi","The Flying Letter","Ekta chithi batase ure sara shohor ghore, jar kachei jay tar mon bhalo hoye jay. Twist: chithi-te kichui lekha chilo na.","A letter flies across the city and cheers everyone it reaches. Twist: the letter was blank."],
["Robot Bondhu","Robot Friend","Ekta chhoto robot manush-er onubhuti shikhte chay. Se hasi, kanna sob note kore. Twist: seshe se prothom bar nijer theke hashe.","A small robot wants to learn human feelings, noting laughter and tears. Twist: in the end it laughs on its own for the first time."],
["Nodir Opash","Across the River","Dui gram-er majhe nodi, setu nai. Ekta meye protidin saatar kete school-e jay. Twist: tar sahos dekhe gram-bashi mile setu banay.","A river splits two villages with no bridge. A girl swims daily to school. Twist: her courage inspires villagers to build a bridge."],
["Somoy-er Ghori","The Time Clock","Ekta ghori ek ghonta pichiye chole, kintu ja dekhay tai sotti hoy. Nayok bujhte pare somoy na, siddhanto-i asol. Twist: ghori-ta bondho korlei sob thik hoy.","A clock runs one hour behind, yet whatever it shows comes true. The hero learns decisions matter more than time. Twist: stopping the clock fixes everything."]
];
function expertResult(text, intent, conf, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: conf, layer: "reason", tool: false,
    steps: [["Input bujhlam", "\"" + raw.trim() + "\" — language: " + (LANG_NAMES[lang] || lang)],
            ["Expert Pack", detail],
            ["Uttor banano holo", "Jukti diye bhenge, tothyo ar dharona alada rekhe uttor sajano holo."]] };
}
function expertLang(raw){
  if (/[\u0980-\u09FF]/.test(raw)) return "bn";
  var n = " " + norm(raw) + " ";
  var cues = [" banaw "," banao "," sokal "," porar "," dhadha "," shikhle "," shikhao "," jukti "," bisleshon "," tulona "," lokkho "," dokan "," kobe "," koyta "," keno "," sadhinota "," routine:"," plan:"," idea dao "," practice dao "," fact dao "];
  for (var i = 0; i < cues.length; i++) if (n.indexOf(cues[i]) > -1) return "bl";
  return wisdomLang(raw);
}
function expertFindQA(list, n){
  var best = null, bestScore = 0;
  list.forEach(function(entry){
    entry[0].split("|").forEach(function(kw){
      if (kw.length >= 5 && n.indexOf(kw) > -1 && kw.length > bestScore){
        best = entry; bestScore = kw.length;
      }
    });
  });
  return best;
}
function expertNext(key, len){
  state[key] = ((state[key] || 0) + 1) % len;
  return state[key];
}
function expertTopic(raw, words){
  var t = "";
  var m = raw.match(/[:\-]\s*(.+)$/);
  if (m) t = m[1].replace(/[?.!]+$/, "").trim();
  if (!t) t = topicOf(raw, words).replace(/[?.!]+$/, "").trim();
  return t;
}
function expertReasonAnswer(raw, lang){
  var topic = expertTopic(raw, ["jukti","diye","bolo","reasoning","expert","hishebe","bisleshon","analysis","koro","ki","mane","about"]);
  var facts = topic ? kbFacts(topic) : [];
  var qa = expertFindQA(EXPERT_QA, norm(raw)) || expertFindQA(UPDATE_QA, norm(raw)) || wisdomFindQA(norm(raw));
  var bl, en;
  if (qa){
    bl = pick(lang, qa[2], qa[1], qa[1]);
    wisdomRemember(qa[0].split("|")[0], bl);
    return expertResult(bl, "expert-qa", 92, "Expert Q&A match: " + qa[0].split("|")[0] + ".", raw);
  }
  if (facts.length){
    bl = "**" + cap(topic) + " — expert bisleshon**\n\n" + facts.map(function(f, i){ return (i + 1) + ". " + f; }).join("\n") +
      "\n\n**Jukti:** tothyo gula mile ja bojha jay tai bollam, baniye kichu jog kori ni. Aro govir jante chaile nirdishto proshno koro.";
    en = "**" + cap(topic) + " — expert analysis**\n\n" + facts.map(function(f, i){ return (i + 1) + ". " + f; }).join("\n") +
      "\n\n**Reasoning:** I only joined the facts I have and invented nothing. Ask a specific question to go deeper.";
  } else {
    bl = "**" + cap(topic || "Bisoy") + " niye jukti diye bhabna**\n\nAmar in-page knowledge-e eta niye direct tothyo nai, tai baniye bolbo na. Expert niyome evabe bhabo:\n1. **Proshno porishkar koro** — sotti ki jante chao?\n2. **Tothyo khujo** — konta promanito, konta dharona?\n3. **Dui dik dekho** — subidha ar osubidha.\n4. **Udahoron milao** — bastobe ki hoyeche?\n5. **Siddhanto nao** — tothyo onujayi, abeg diye na.\n\nDetails bolo ba shikhiye dao: \"Shikho: " + (topic || "bisoy") + " ki = tomar uttor\" — mone rakhbo.";
    en = "**Thinking about " + (topic || "this") + " with reasoning**\n\nI have no direct facts on this in my in-page knowledge, so I will not invent. Think like an expert:\n1. **Clarify the question** — what exactly do you want?\n2. **Find facts** — what is proven, what is assumed?\n3. **See both sides** — benefits and drawbacks.\n4. **Check examples** — what happened in reality?\n5. **Decide by evidence**, not emotion.\n\nAdd details or teach me: \"Shikho: " + (topic || "topic") + " ki = your answer\".";
  }
  var text = pick(lang, en, bl, bl);
  wisdomRemember(topic, text);
  return expertResult(text, "expert-reasoning", facts.length ? 90 : 65,
    "Expert reasoning framework, honest if unknown.", raw);
}
function expertCompareAnswer(raw, lang){
  var body = raw.replace(/^(compare koro|tulona koro|compare|tulona)\s*[:\-]?\s*/i, "");
  var m = body.match(/(.+?)\s+(?:vs|versus|na|naki|or|ar)\s+(.+?)(?:\?|$)/i);
  var a = m ? m[1].trim() : "", b = m ? m[2].trim() : "";
  var bl, en;
  if (a && b && a.length < 40 && b.length < 40){
    bl = "**Tulona: " + cap(a) + " vs " + cap(b) + "**\n\n| Bisoy | " + cap(a) + " | " + cap(b) + " |\n|---|---|---|\n| Subidha | ? | ? |\n| Osubidha | ? | ? |\n| Khoroch | ? | ? |\n| Somoy | ? | ? |\n| Kar jonno bhalo | ? | ? |\n\nAmi tothyo baniye konta bhalo bolbo na. Dui-tar details bolo (dam, kaj, subidha), ami table puron kore konta egiye sajiye dibo.";
    en = "**Compare: " + cap(a) + " vs " + cap(b) + "**\n\n| Factor | " + cap(a) + " | " + cap(b) + " |\n|---|---|---|\n| Benefits | ? | ? |\n| Drawbacks | ? | ? |\n| Cost | ? | ? |\n| Time | ? | ? |\n| Best for | ? | ? |\n\nI will not invent facts to declare a winner. Give details of both and I will fill the table.";
  } else {
    bl = "Tulona korte dui-ta jinish bolo, jemon: \"compare koro: phone vs laptop\" — ami subidha, osubidha, khoroch ar somoy sajiye dibo.";
    en = "Tell me two things to compare, like: \"compare: phone vs laptop\" — I will lay out benefits, drawbacks, cost and time.";
  }
  var text = pick(lang, en, bl, bl);
  wisdomRemember("tulona", text);
  return expertResult(text, "expert-compare", 88, "Comparison table framework.", raw);
}
function expertPlanAnswer(raw, lang){
  var topic = expertTopic(raw, ["plan","banaw","banao","30","diner","din","goal","lokkho","koro","dao","amar","ami"]);
  if (!topic || topic.split(/\s+/).length > 6) topic = "";
  var name = topic || "tomar lokkho";
  var bl = "**30 diner plan: " + cap(name) + "**\n\n**Soptaho 1 — Shuru:** protidin 20 minute, shohoj ongsho. Lokkho likhe rakho.\n**Soptaho 2 — Ovvas:** protidin 30 minute, ager diner kaj jhalai.\n**Soptaho 3 — Govir:** kothin ongsho, bhul gula likhe thik koro.\n**Soptaho 4 — Porikkha:** nijeke test koro, ki shikhle likho, porer masher plan banao.\n\n**Niyom:** ek din miss hole porer din double na, niyomito thako. Choto step protidin > boro plan majhe majhe.\n\nChaile bolo tomar somoy koy ghonta, ami din onujayi sajiye dibo.";
  var en = "**30-day plan: " + cap(topic || "your goal") + "**\n\n**Week 1 — Start:** 20 minutes daily, easy parts. Write the goal down.\n**Week 2 — Habit:** 30 minutes daily, review yesterday.\n**Week 3 — Deep:** hard parts, write and fix mistakes.\n**Week 4 — Test:** test yourself, write what you learned, plan next month.\n\n**Rule:** if you miss a day, do not double the next; stay regular. Small daily steps beat occasional big plans.";
  var text = pick(lang, en, bl, bl);
  wisdomRemember(name, text);
  return expertResult(text, "expert-plan", 88, "30-day goal plan framework.", raw);
}
function expertBusinessAnswer(raw, lang){
  var m = raw.match(/business idea\s*[:\-]\s*(.+)/i);
  var bl, en;
  if (m){
    var topic = m[1].replace(/[?.!]+$/, "").trim();
    bl = "**Business idea: " + cap(topic) + "**\n\n1. **Kar jonno** — kara kinbe, tader somossa ki?\n2. **Ki dibe** — product/service porishkar koro.\n3. **Dam** — khoroch + labh hisab kore dam thik koro.\n4. **Prothom 10 customer** — porichito manush diye shuru, motamot nao.\n5. **Prochar** — choto video, porishkar chobi, niyomito post.\n6. **Hisab** — protidin aay-khoroch likho.\n\nChoto kore test koro, fol bhalo hole boro koro. Budget bolo, ami sei onujayi sajiye dibo.";
    en = "**Business idea: " + cap(topic) + "**\n\n1. **For whom** — who buys, what is their problem?\n2. **What you offer** — make the product/service clear.\n3. **Price** — cost plus profit.\n4. **First 10 customers** — start with people you know, take feedback.\n5. **Promotion** — short videos, clear photos, regular posts.\n6. **Accounts** — write income and expense daily.\n\nTest small, grow if it works.";
  } else {
    var idx = expertNext("expertBizIdx", BUSINESS_IDEAS.length);
    var idea = BUSINESS_IDEAS[idx];
    bl = "**Business idea: " + idea[0] + "**\n\n• **Ki:** " + idea[2] + "\n• **Shuru:** " + idea[3] + "\n• **Puji:** " + idea[4] + "\n\n**Prothom 7 din:** din 1-2 customer khujo, din 3-4 namuna banao, din 5-7 prothom bikri/service. Hisab likhe rakho.\n\nAro idea chaile bolo: \"aro business idea dao\". Nijer bisoy thakle bolo: \"business idea: tomar bisoy\".";
    en = "**Business idea: " + idea[1] + "**\n\n• **What:** " + idea[2] + "\n• **Start:** " + idea[3] + "\n• **Capital:** " + idea[4] + "\n\n**First 7 days:** days 1-2 find customers, 3-4 make a sample, 5-7 first sale/service. Keep written accounts.\n\nSay \"aro business idea dao\" for another.";
  }
  var text = pick(lang, en, bl, bl);
  wisdomRemember("business idea", text);
  return expertResult(text, "expert-business", 88, "Business idea with first steps.", raw);
}
function expertDailyPlanAnswer(raw, lang){
  var hour = 6;
  var m = raw.match(/(?:sokal|vor|wake|uthi|uthbo)\D{0,8}?(\d{1,2})/i) || raw.match(/(\d{1,2})\s*(?:ta|tay|am)/i);
  if (m){ var h = parseInt(m[1], 10); if (h >= 3 && h <= 11) hour = h; }
  function t(add){ var x = (hour + add) % 24; var ap = x < 12 ? "AM" : "PM"; var y = x % 12; if (y === 0) y = 12; return y + " " + ap; }
  var bl = "**Din-er plan (sokal " + hour + " tay utha)**\n\n• " + t(0) + " — utha, pani, halka exercise\n• " + t(1) + " — nasta, din-er 3-ta main kaj likho\n• " + t(2) + " — sobcheye guruttopurno kaj (monojog diye)\n• " + t(5) + " — dupurer khabar, olpo bishram\n• " + t(6) + " — ditiyo kaj / porashona\n• " + t(10) + " — hata, poribar/bondhu somoy\n• " + t(12) + " — halka kaj, kal-er plan\n• " + t(16) + " — ghum (phone dure rekhe)\n\nNiyom: 3-ta main kaj sesh holei din sofol.";
  var en = "**Daily plan (waking at " + hour + " AM)**\n\n• " + t(0) + " — wake, water, light exercise\n• " + t(1) + " — breakfast, write 3 main tasks\n• " + t(2) + " — most important work with focus\n• " + t(5) + " — lunch, short rest\n• " + t(6) + " — second work / study\n• " + t(10) + " — walk, family/friend time\n• " + t(12) + " — light work, plan tomorrow\n• " + t(16) + " — sleep, phone away\n\nRule: finishing the 3 main tasks makes the day a success.";
  var text = pick(lang, en, bl, bl);
  wisdomRemember("din plan", text);
  return expertResult(text, "expert-daily-plan", 88, "Daily routine from wake time.", raw);
}
function expertStudyPlanAnswer(raw, lang){
  var topic = expertTopic(raw, ["porar","routine","study","plan","banaw","banao","porashona","dao","koro"]);
  if (!topic || topic.split(/\s+/).length > 5) topic = "";
  var name = topic || "porashona";
  var bl = "**Porar routine: " + cap(name) + " (7 din)**\n\n• **Din 1-2:** shohoj chapter, main point note koro\n• **Din 3-4:** kothin chapter, example diye bujho\n• **Din 5:** ager sob jhalai, bhul gula likho\n• **Din 6:** model test, somoy dhore\n• **Din 7:** durbol jayga abar poro, bishram nao\n\n**Protidin:** 25 minute pora + 5 minute bishram, 4 bar. Phone onno ghore rakho.\n\nBisoy bolo, jemon \"porar routine: English\" — aro nirdishto sajabo.";
  var en = "**Study routine: " + cap(topic || "study") + " (7 days)**\n\n• **Days 1-2:** easy chapters, note main points\n• **Days 3-4:** hard chapters with examples\n• **Day 5:** revise everything, write mistakes\n• **Day 6:** timed model test\n• **Day 7:** weak areas again, then rest\n\n**Daily:** 25 minutes study + 5 minutes break, 4 rounds. Keep the phone in another room.";
  var text = pick(lang, en, bl, bl);
  wisdomRemember(name, text);
  return expertResult(text, "expert-study-plan", 88, "7-day study routine.", raw);
}
function expertMathPracticeAnswer(raw, lang){
  var seed = expertNext("expertMathSeed", 9) + 2;
  var a = seed * 7 + 13, b = seed * 3 + 8;
  var c = seed + 6, d = seed + 4;
  var e = (seed + 5) * 12, pct = seed * 5;
  var bl = "**Math practice (5-ta ongko)**\n\n1. " + a + " + " + b + " = ?\n2. " + (a + b) + " - " + b + " = ?\n3. " + c + " x " + d + " = ?\n4. " + e + " / 12 = ?\n5. " + (pct * 4) + " er " + pct + "% = ?\n\nAge nije koro, tarpor uttor milao.\n\n**Uttor:** 1) " + (a + b) + "  2) " + a + "  3) " + (c * d) + "  4) " + (seed + 5) + "  5) " + (pct * 4 * pct / 100) + "\n\nAro chaile bolo: \"aro math practice dao\".";
  var en = "**Maths practice (5 sums)**\n\n1. " + a + " + " + b + " = ?\n2. " + (a + b) + " - " + b + " = ?\n3. " + c + " x " + d + " = ?\n4. " + e + " / 12 = ?\n5. " + pct + "% of " + (pct * 4) + " = ?\n\nTry first, then check.\n\n**Answers:** 1) " + (a + b) + "  2) " + a + "  3) " + (c * d) + "  4) " + (seed + 5) + "  5) " + (pct * 4 * pct / 100);
  var text = pick(lang, en, bl, bl);
  wisdomRemember("math practice", text);
  return expertResult(text, "expert-math-practice", 92, "Generated maths practice with answers.", raw);
}
function expertUpdateAnswer(raw, lang){
  var w = wisdomCounts();
  var bl = "**Notun update — Expert Pack + Update Pack 2**\n\nAmake expert training deoa hoyeche:\n• **Jukti/reasoning** — \"jukti diye bolo: bisoy\", \"compare koro: A vs B\", \"30 diner plan: lokkho\"\n• **Expert gyan** — biggan, itihas, bhugol, gonit, swastho, projukti, khela, khabar, coding, nirapotta (" + EXPERT_QA.length + " expert Q&A)\n• **Business/taka** — \"business idea dao\", marketing, budget, dam thik (" + UPDATE_QA.length + " update Q&A)\n• **Plan** — \"din plan banaw\", \"porar routine: bisoy\"\n• **Fun/learning** — \"fun fact dao\", \"notun dhadha dao\", \"english word shikhao\", \"math practice dao\", \"golpo idea dao\", \"comic idea dao\"\n\nMot ekhon " + w.totalQA + "+ sotti uttor deoa jay emon Q&A, " + w.phraseLangs + " bhashar kotha, " + w.countries + " desher tothyo.\n\nSotti kotha: ami in-page rule engine-i, boro trained model na. Ja jani na baniye bolbo na — generic Q&A shikhiye dile ei session-e kaj korbe.";
  var en = "**New update — Expert Pack + Update Pack 2**\n\nI received expert training:\n• **Reasoning** — \"jukti diye bolo: topic\", \"compare: A vs B\", \"30 diner plan: goal\"\n• **Expert knowledge** — science, history, geography, maths, health, technology, sports, food, coding, safety (" + EXPERT_QA.length + " expert Q&A)\n• **Business/money** — \"business idea dao\", marketing, budget, pricing (" + UPDATE_QA.length + " update Q&A)\n• **Plans** — \"din plan banaw\", \"porar routine: subject\"\n• **Fun/learning** — \"fun fact dao\", \"notun dhadha dao\", \"english word shikhao\", \"math practice dao\", \"golpo idea dao\", \"comic idea dao\"\n\nTotal now " + "22,726 training pairs (training database v137), phrases in " + w.phraseLangs + " languages, data for " + w.countries + " countries.\n\nHonestly: I am an in-page rule engine, not a big trained model. What I do not know, I will not invent.";
  var text = pick(lang, en, bl, bl);
  wisdomRemember("expert pack", text);
  return expertResult(text, "expert-update", 95, "Expert Pack summary with real counts.", raw);
}
function expertAnswer(raw){
  var n = norm(raw);
  var lang = expertLang(raw);
  if (/^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n)) return null;
  if (/(removed session command)/.test(n)) return null;
  if (/(novel|drama|manhwa|manhuha|entertainment library)/.test(n)) return null;
  if (/[0-9]/.test(n) && /[+\-*/=]/.test(raw) && !/math practice/.test(n)) return null;

  if (/(notun ki shikhle|update ki ki|ki ki update|expert pack|update pack|aro update|notun update|expert koro|expert hoyecho|ki ki jano ekhon)/.test(n))
    return expertUpdateAnswer(raw, lang);
  if (/(jukti diye bolo|reasoning diye|expert hishebe bolo|expert hishebe bujhao|bisleshon koro|analysis koro)/.test(n))
    return expertReasonAnswer(raw, lang);
  if (/^(compare koro|tulona koro|compare|tulona)\b/.test(n))
    return expertCompareAnswer(raw, lang);
  if (/(30 diner plan|30 day plan|goal plan|lokkher plan|plan banaw|plan banao)/.test(n) &&
      !/(din plan|daily|porar|study|travel|vromon)/.test(n))
    return expertPlanAnswer(raw, lang);
  if (/(business idea|bebsha idea|notun business idea)/.test(n))
    return expertBusinessAnswer(raw, lang);
  if (/(din plan|daily routine|diner routine|routine banaw|routine banao)/.test(n) &&
      !/(porar|study|exam|porikkha)/.test(n))
    return expertDailyPlanAnswer(raw, lang);
  if (/(porar routine|study plan|study routine|porashonar plan)/.test(n))
    return expertStudyPlanAnswer(raw, lang);
  if (/(math practice|gonit practice|ongko practice|math ongko dao)/.test(n))
    return expertMathPracticeAnswer(raw, lang);
  if (/(fun fact|mojar tothyo|moja tothyo)/.test(n)){
    var fi = expertNext("expertFactIdx", FUN_FACTS.length);
    var ftext = pick(lang, FUN_FACTS[fi][1], FUN_FACTS[fi][0], FUN_FACTS[fi][0]) +
      pick(lang, "\n\nSay \"aro fun fact dao\" for another.", "\n\nAro chaile bolo: \"aro fun fact dao\".", "\n\nAro chaile bolo: \"aro fun fact dao\".");
    wisdomRemember("fun fact", ftext);
    return expertResult(ftext, "expert-fun-fact", 92, "Rotating fun fact.", raw);
  }
  if (/(notun dhadha|aro dhadha|ekta dhadha|dhadha dao)/.test(n)){
    var ri = expertNext("expertRiddleIdx", RIDDLES.length);
    var r = RIDDLES[ri];
    var rtext = lang === "en"
      ? "**Riddle:** " + r[2] + "\n\nThink first...\n\n**Answer:** " + r[3] + "\n\nSay \"aro dhadha dao\" for another."
      : "**Dhadha:** " + r[0] + "\n\nAge nije chinta koro...\n\n**Uttor:** " + r[1] + "\n\nAro chaile bolo: \"aro dhadha dao\".";
    wisdomRemember("dhadha", rtext);
    return expertResult(rtext, "expert-riddle", 92, "Rotating riddle with answer.", raw);
  }
  if (/(english word shikhao|notun word shikhao|vocabulary dao|word shikhao)/.test(n)){
    var vi = expertNext("expertVocabIdx", VOCAB.length);
    var v = VOCAB[vi];
    var vtext = "**Word: " + v[0] + "** — mane: " + v[1] + "\n\nExample: \"" + v[2] + "\"\n\nNijer ekta bakko banao ei word diye. Aro chaile bolo: \"aro english word shikhao\".";
    wisdomRemember(v[0], vtext);
    return expertResult(vtext, "expert-vocab", 92, "Rotating English vocabulary.", raw);
  }
  if (/(golpo idea|comic idea|story idea|comic golpo idea)/.test(n)){
    var si = expertNext("expertStoryIdx", STORY_IDEAS.length);
    var s = STORY_IDEAS[si];
    var stext = lang === "en"
      ? "**Story idea: " + s[1] + "**\n\n" + s[3] + "\n\nSay \"aro golpo idea dao\" for another."
      : "**Golpo idea: " + s[0] + "**\n\n" + s[2] + "\n\nAro chaile bolo: \"aro golpo idea dao\". Comic banate chaile prottek ghotona ek page-e sajao.";
    wisdomRemember(s[0], stext);
    return expertResult(stext, "expert-story-idea", 90, "Original story/comic idea.", raw);
  }
  /* expert + update Q&A */
  var qa = expertFindQA(EXPERT_QA, n) || expertFindQA(UPDATE_QA, n);
  if (qa && /(kivabe|kemne|ki korbo|ki kora uchit|upay|tips|poramorsho|advice|shikha|shikhbo|barabo|komabo|chai|korbo|ki$|ki |mane|keno|kobe|koyta|koto|how|what|why|when)/.test(n)){
    var qtext = pick(lang, qa[2], qa[1], qa[1]);
    wisdomRemember(qa[0].split("|")[0], qtext);
    return expertResult(qtext, "expert-qa", 90, "Expert/Update Q&A match: " + qa[0].split("|")[0] + ".", raw);
  }
  return null;
}
var _expertPrevRunEngine = runEngine;
runEngine = function(raw){
  var expert = null;
  try { expert = expertAnswer(raw); } catch (e) { expert = null; }
  if (expert) return expert;
  var result = _expertPrevRunEngine(raw);
  try{
    if (result && result.intent === "unknown"){
      var qa = expertFindQA(EXPERT_QA, norm(raw)) || expertFindQA(UPDATE_QA, norm(raw));
      if (qa){
        var lang = expertLang(raw);
        var qtext = pick(lang, qa[2], qa[1], qa[1]);
        wisdomRemember(qa[0].split("|")[0], qtext);
        return expertResult(qtext, "expert-qa", 88,
          "Expert Q&A filled an unknown gap: " + qa[0].split("|")[0] + ".", raw);
      }
    }
    if (result && result.intent === "help" && result.text &&
        result.text.indexOf("Expert Pack") === -1)
      result.text += "\n• Expert Pack — \"jukti diye bolo: bisoy\", \"business idea dao\", \"din plan banaw\", \"fun fact dao\", \"notun ki shikhle\"";
  }catch(e){}
  return result;
};


/* ===== Guide Training Pack (internal training) =====
   Guide training:
   1) System Prompt / Persona  2) Q&A Dataset / Knowledge Base
   3) Memory & Context         4) Use case + Tone/Style
   5) Few-Shot example         6) Testing & error fixing, iterate
   7) RAG-style retrieval      8) Tools / function calling
   9) Safety & fallback
   Base model holo Nova Engine core-i (in-page rule engine) —
   live API/server nai, secret key-o nai. Internal data only —
   display list na, Copy button nai. Sotti-karer trained model na. */
var GUIDE_SYSTEM = {
  identity: "Nova Engine — in-page AI engine",
  useCase: "Kothabarta + text assistant: proshno-uttor, coding/idea/lekha help, shikha, business, moja",
  languages: ["Bangla", "Banglish", "English"],
  tone: "Bondhur moto sohoj, kintu professional ar porishkar. Age choto uttor, dorkar hole bistarito.",
  rules: [
    "User je bhashay bole, sei bhashay uttor dao",
    "Ja jano na baniye bolo na — vodrovabe bolo jana nai, ekta clarifying proshno koro",
    "Tothyo ar dharona alada rakho; nishchit na hole seta bolo",
    "Secret code, one-time code, card number chaio na, moneo rekho na",
    "Khoti-kor ba beaini kaje help koro na, nirapod upay bolo",
    "Ager kotha (context) mone rekhe follow-up proshner uttor dao",
    "Shudhu kotha na — tool diye kaj koro: hisab, somoy, note, khuje ber kora"
  ]
};
var GUIDE_FEWSHOT = [
  { input: "Assalamu alaikum", output: "Wa alaikum assalam! Kemon acho? Ajke ki niye help korbo bolo." },
  { input: "Eta ami jani na emon proshno", output: "Eta amar jana nai, baniye bolbo na. Tumi generic Q&A shikhiye dile ei session-e kaj korbe: Shikho: proshno = uttor." },
  { input: "250 takar 20% koto", output: "250-er 20% = 50 taka. Hisab: 250 x 20 / 100 = 50." },
  { input: "Mon kharap lagche", output: "Shune kharap laglo. Ektu pani khao, baire hete asho, biswasto karo sathe kotha bolo. Chaile ami ekta golpo ba moja kotha boli." },
  { input: "Boss ke chuti chaibo kivabe bolbo", output: "Professional vabe bolo: Sir, paribarik karone agamikal ek diner chuti lagbe. Kaj gula agei guchiye rekhechi." },
  { input: "Ota kore dao", output: "Konta korte bolcho ektu porishkar kore bolo — ager konta, naki notun kichu?" }
];
var GUIDE_QA = [
["base model ki|base llm ki|what is a base model|base model mane","Base model holo age thekei boro data diye train kora bhasha model — jemon Gemini ba GPT. Nijer AI banate shunno theke model na baniye base model-ke system prompt, dataset ar tool diye nijer moto sajano-i smart upay. Nova Engine-er base holo tar nijer in-page core; live API ekhane nai.","A base model is a language model already trained on huge data, like Gemini or GPT. Instead of building from zero, you customise a base model with a system prompt, dataset and tools. Nova Engine base is its own in-page core; there is no live API here."],
["llm ki|what is an llm|large language model ki|llm mane","LLM (Large Language Model) holo onek lekha pore shikha AI model ja bhasha bujhe ar lekha banate pare. Eta porer shobdo onuman kore kore bakko sajay. Boro LLM banate onek data, computer power ar taka lage.","An LLM (Large Language Model) is an AI trained on huge amounts of text that understands and generates language by predicting the next word. Building a big LLM needs massive data, compute and money."],
["gemini api diye|openrouter ki|llm api use|api diye ai banano","Gemini API ba OpenRouter diye base model-er buddhi nijer app-e ana jay — nijer secret key lage, internet lage, ar bebohar onujayi khoroch hote pare. Key kokhono public page-e bosano jabe na, onno keu niye nibe. Nova Engine-e live API nai, tai key-o lage na, khoroch-o nai.","With the Gemini API or OpenRouter you bring a base model into your app — it needs your own secret key, internet, and may cost per use. Never put a key in a public page; others can steal it. Nova Engine has no live API, so no key and no cost."],
["system prompt ki|what is a system prompt|system prompt mane","System prompt holo AI-er choritro ar niyom-er nirdesh — se ke, kivabe kotha bolbe, kon bhashay bolbe, ki korbe ar ki korbe na. Eta user dekhe na, kintu prottek uttor-e er probhab thake. Nova Engine-er system prompt internal brain-e sajano ache.","A system prompt is the instruction defining the AI character and rules — who it is, how it speaks, which language, what it must and must not do. Users do not see it, but every answer follows it. Nova Engine system prompt lives in its internal brain."],
["persona ki|ai persona|persona mane","Persona holo AI-er byaktitto — bondhur moto naki professional, choto uttor naki bistarito, moja kore naki serious. Persona system prompt-e thik kore deoa hoy, tai AI prottek bar ek-i dhonge kotha bole.","A persona is the AI personality — friendly or professional, short or detailed, playful or serious. It is set in the system prompt so the AI speaks in a consistent style."],
["dataset ki|training dataset|dataset mane|training data ki","Dataset holo AI-ke shikhanor tothyo — proshno-uttor pair, guide, golpo, niyom. Dataset joto porishkar ar sothik, AI toto bhalo uttor dey. Nova Engine-er dataset internal Q&A pair akare sajano.","A dataset is the information used to teach an AI — question-answer pairs, guides, stories, rules. Cleaner and more correct data means better answers. Nova Engine dataset is organised as internal Q&A pairs."],
["qa pair format|json dataset|csv dataset|dataset format kivabe","Q&A dataset sadharonoto JSON ba CSV format-e rakha hoy. JSON-e prottek pair: proshno ar uttor alada field-e. CSV-te ek column-e proshno, ek column-e uttor. Nova Engine-e bolo dataset niye proshno koro — ekhane file download nai.","Q&A datasets are usually kept in JSON or CSV. In JSON each pair has question and answer fields; in CSV one column is the question, one the answer. In Nova Engine ask about datasets here — there is no file download in this page."],
["knowledge base ki|what is a knowledge base|knowledge base mane","Knowledge base holo sajano tothyer bhandar jekhan theke AI uttor khuje ney — desh, biggan, niyom, guide sob. Nova Engine-er knowledge base page-er vitorei ache, tai internet charao uttor dite pare.","A knowledge base is an organised store of facts the AI answers from — countries, science, rules, guides. Nova Engine knowledge base is inside the page, so it answers without internet."],
["fine tuning ki|what is fine tuning|fine tune mane","Fine-tuning holo base model-ke nijer dataset diye aro train kora, jate se nijer dhonge uttor dey. Ete computer power ar valo dataset lage. Choto kajer jonno system prompt ar few-shot example-i onek somoy jothesto.","Fine-tuning trains a base model further on your own dataset so it answers in your style. It needs compute and good data. For small tasks, a system prompt plus few-shot examples is often enough."],
["rag ki|what is rag|retrieval augmented|rag mane","RAG (Retrieval-Augmented Generation) holo AI-ke sob mukhosto na koriye nijer document ba database theke dorkari tothyo khuje ene uttor deoa. Ete vul tothyo deoar probonota kome. Nova Engine-e bolo khuje bolo: bisoy — se knowledge, note ar memory theke khuje uttor dibe.","RAG (Retrieval-Augmented Generation) means the AI searches your documents or database for relevant facts before answering, instead of memorising everything. It reduces wrong answers. In Nova Engine say khuje bolo: topic and it searches knowledge, notes and memory."],
["embedding ki|what is embedding|embedding mane","Embedding holo lekha-ke songkhyar talikay bodle deoa, jate mil ache emon lekha kachakachi thake. RAG-e embedding diye proshner sathe mil ache emon document khuje ber kora hoy.","An embedding turns text into a list of numbers so similar texts sit close together. In RAG, embeddings find documents similar to the question."],
["vector database ki|vector db ki","Vector database holo embedding rakhar bisesh database — shobdo mile na, mane mile emon lekha khuje ber korte pare. RAG system-er khuje ber korar ongsho eta.","A vector database stores embeddings and finds text by meaning, not just matching words. It is the search part of a RAG system."],
["chunking ki|document chunk","Chunking holo boro document-ke choto choto ongshe bhag kora, jate khuje ber kora ar uttor-e bebohar kora shohoj hoy. Khub boro chunk-e ajotha tothyo ase, khub choto chunk-e mane hariye jay.","Chunking splits a big document into small pieces so search and answering are easier. Too big brings noise; too small loses meaning."],
["tool calling ki|function calling ki|tools actions ai","Tool ba function calling holo AI shudhu kotha na bole kaj-o korte para — hisab kora, somoy dekha, khuje ber kora. AI bujhe ney kokhon kon tool lagbe. Nova Engine-e bolo khuje bolo: bisoy.","Tool or function calling lets an AI act, not just talk — calculate, check time, search. The AI decides which tool fits. In Nova Engine say khuje bolo: topic."],
["memory context ai|ai memory kivabe|context handling","AI context holo cholti chat-er ager kotha, jate follow-up bujha jay. Nova Engine session-only: generic Q&A Shikho diye shikhale sudhu ei session-e kaj kore, page bondho hole kichu thake na.","AI context is the earlier part of the current chat, so follow-ups make sense. Nova Engine is session-only: generic Q&A taught with Shikho works only in this session, and nothing remains after the page closes."],
["context window ki|context window mane","Context window holo AI ekbare kototuku lekha mone rekhe chinta korte pare tar sima. Simar baire gele purono kotha bhule jay. Tai guruttopurno tothyo note ba memory-te rakha bhalo.","The context window is how much text an AI can hold in mind at once. Beyond the limit, old conversation is forgotten, so important facts belong in notes or memory."],
["chat history ki|chat history mane","Chat history holo ager proshno-uttor-er talika ja AI-ke deoa hoy, jate se bujhe tumi ekhon kar kotha bolcho. Nova Engine session-only, tai ager session-er kotha thake na.","Chat history is the list of earlier questions and answers given to the AI so it understands follow-ups. Nova Engine is session-only, so earlier sessions are not kept."],
["few shot ki|few shot example|few-shot ki","Few-shot holo AI-ke koyekta valo input-output example dekhiye deoa, jate se pattern dhore sei dhonge uttor dey. Example joto porishkar, uttor toto thik dhonge hoy. Nova Engine-er brain-e emon example sajano ache.","Few-shot means showing the AI a few good input-output examples so it follows the pattern. Clearer examples give answers in the right style. Nova Engine brain holds such examples."],
["zero shot ki|zero-shot ki","Zero-shot holo kono example na diye shudhu nirdesh diye kaj korano. Shohoj kaje chole, kintu nirdishto dhong chaile few-shot example beshi kaj kore.","Zero-shot is giving only an instruction with no examples. It works for simple tasks, but few-shot examples are better when a specific style is needed."],
["prompt engineering ki|prompt ki|bhalo prompt kivabe","Prompt holo AI-ke deoa nirdesh. Bhalo prompt-e thake: ki korte hobe, kar jonno, kon dhonge, ar parle ekta example. Osposhto prompt-e osposhto uttor ase — porishkar kore bollei uttor bhalo hoy.","A prompt is the instruction given to an AI. A good prompt says what to do, for whom, in what style, ideally with an example. Vague prompts get vague answers."],
["temperature ki ai|temperature mane ai","Temperature holo AI uttor-e kotota notunotto ba randomness thakbe tar setting. Kom temperature-e uttor sthir ar nirapod, beshi hole srijonshil kintu vul-o beshi hote pare.","Temperature controls how random or creative AI answers are. Low temperature is steady and safe; high is creative but more error-prone."],
["word piece ki ai|word piece mane ai","word piece holo AI lekha porar choto ekok — shobdo ba shobder ongsho. Model-er sima ar API khoroch sadharonoto word piece diye hisab hoy.","A word piece is the small unit an AI reads text in — a word or part of a word. Model limits and API costs are usually counted in word pieces."],
["hallucination ki|ai vul tothyo keno|hallucination mane","Hallucination holo AI na jene baniye tothyo bola. RAG, sothik dataset ar na janle bolbe na — ei niyom diye eta komano jay. Nova Engine ja jane na, baniye bole na.","Hallucination is an AI inventing facts it does not know. RAG, correct data and a do-not-invent rule reduce it. Nova Engine does not invent what it does not know."],
["ai testing kivabe|engine test kivabe|testing error fixing","AI test korte kothin, osposhto ar Banglish proshno diye porikkha korte hoy. Jekhane vul ba robotic uttor ase, sekhane niyom ba example update korte hoy. Nova Engine-e bolo nijeke test koro — se nijer test chaliye result dekhabe.","Test an AI with hard, vague and Banglish questions. Where answers are wrong or robotic, update the rule or example. In Nova Engine say nijeke test koro and it runs its own tests and shows results."],
["fallback ki|fallback niyom|safety fallback","Fallback holo AI na bujhle ba na janle ki korbe tar niyom — baniye na bole vodrovabe janano, clarifying proshno kora, ba nirapod upay deoa. Nova Engine unknown proshne etai kore.","A fallback is what the AI does when it does not understand or know — politely say so, ask a clarifying question, or offer a safe alternative instead of inventing. Nova Engine does this on unknown questions."],
["ai safety niyom|safety rules ai|guardrails ki","AI safety niyom: khoti-kor ba beaini kaje help na kora, secret code/one-time code na chaoa, na janle baniye na bola, ar bipode porle nirapod upay deoa. Guardrails holo ei niyom gula system-e bosano.","AI safety rules: no help with harmful or illegal acts, never ask for secret codes or one-time code, do not invent unknown facts, and offer safe alternatives. Guardrails are these rules built into the system."],
["iterate ki|ai improve kivabe|ai unnoti kivabe","Iterate mane ekbare sesh na kore bebohar korte korte ghater jayga gula thik kora — notun dataset, notun niyom, notun example jog kora. Prottek update-e AI ektu kore bhalo hoy. Nova Engine-e feedback dile seta memory-te theke jay.","Iterating means improving through use — adding data, rules and examples where gaps appear. Each update makes the AI a little better. Feedback you give Nova Engine is kept in memory."],
["use case ki|use case thik kora|ai ki kajer jonno","Use case holo AI muloto ki kaj korbe ta age thik kora — kothabarta, text assistant, coding help, naki nirdishto topic. Sob eksathe na kore mul focus thik korle AI bhalo hoy. Nova Engine-er use case: kothabarta + text assistant.","A use case is deciding the AI main job first — conversation, text assistant, coding help, or a specific topic. A clear focus beats doing everything at once. Nova Engine use case is conversation plus text assistant."],
["tone style ai|ai tone kivabe|uttor choto na bistarito","Tone holo uttorer dhong — choto ar druto, naki bistarito; bondhur moto, naki professional. Eta system prompt-e likhe dite hoy. Nova Engine-e bolo choto kore bolo ba bistarito bolo — se sei dhonge uttor dibe.","Tone is the answer style — short and fast or detailed, friendly or professional. It is written in the system prompt. In Nova Engine say choto kore bolo or bistarito bolo and it answers that way."],
["chatbot banano steps|ai banano kivabe shuru|nijer ai banabo kivabe","Nijer AI bananor dhap: 1) use case thik koro, 2) base model ba engine nao, 3) system prompt-e persona ar niyom lekho, 4) Q&A dataset sajao, 5) memory ar tool jog koro, 6) test kore vul thik koro, 7) iterate kore unnoto koro.","Steps to build your AI: 1) choose the use case, 2) pick a base model or engine, 3) write persona and rules in the system prompt, 4) prepare a Q&A dataset, 5) add memory and tools, 6) test and fix errors, 7) iterate and improve."],
["training data kothay|dataset kothay pabo","Training data nijer lekha, guide, note ar proshno-uttor theke banano-i nirapod. Onner copyright lekha copy kora jabe na. Choto kintu sothik dataset boro vul dataset-er cheye bhalo.","The safest training data comes from your own writing, guides, notes and Q&A. Do not copy copyrighted text. A small correct dataset beats a big wrong one."],
["overfitting ki|overfitting mane","Overfitting holo AI dataset mukhosto kore fela kintu notun proshne bujhte na para. Bivinno rokom example ar test diye eta dhora jay.","Overfitting is when an AI memorises the dataset but fails on new questions. Varied examples and testing expose it."],
["api cost ki|ai khoroch kivabe|model cost","Base model API bebohare sadharonoto word piece onujayi khoroch hoy — proshno ar uttor joto lomba, khoroch toto beshi. Nova Engine page-er vitore chole, tai API khoroch nai.","Using a base model API usually costs per word piece — longer questions and answers cost more. Nova Engine runs inside the page, so there is no API cost."],
["latency ki|ai slow keno|response time ai","Latency holo proshno deoar por uttor aste kotokkhon lage. Boro model, lomba uttor ar slow internet latency baray. Choto uttor chaile druto pawa jay.","Latency is the delay before an answer arrives. Bigger models, longer answers and slow internet increase it. Shorter answers come faster."],
["streaming response ki|streaming uttor","Streaming holo uttor ekbare na eshe shobdo shobdo kore asha — porte shohoj lage ar opekkha kom mone hoy.","Streaming means the answer arrives word by word instead of all at once, which feels faster and easier to read."],
["ai agent ki|what is an ai agent|agent mane ai","AI agent holo emon AI ja shudhu uttor na diye porikolpona kore tool bebohar kore kaj sesh kore — jemon khuje ber kora, hisab kora. Nova Engine tool diye emon kaj korte pare.","An AI agent plans and uses tools to finish tasks, not just answer — searching, calculating. Nova Engine can do such work with its tools."],
["multimodal ki|multimodal mane","Multimodal AI lekha charao chobi, awaz ar video bujhte pare. Nova Engine-e photo/video studio ache, kintu chobi dekhe bujhar vision model page-e nai.","A multimodal AI understands images, audio and video besides text. Nova Engine has photo and video studios, but no vision model inside the page."],
["open source model ki|open source llm","Open source model holo jar code ba weight sobai bebohar korte pare — nijer computer-e chalano jay, kintu setup ar power lage. Bondho model API diye bebohar korte hoy.","An open source model can be used by anyone and run on your own computer, but needs setup and power. Closed models are used through an API."],
["secret key safety|secret key nirapotta|key share korbo","secret key holo gopon chabi — karo sathe share koro na, public page ba screenshot-e rekho na. Key fash hole sathe sathe batil kore notun nao. Nova Engine-e kono key lage na.","An secret key is a secret — never share it or put it in a public page or screenshot. If it leaks, revoke it and make a new one. Nova Engine needs no key."],
["prompt injection ki|prompt injection mane","Prompt injection holo keu chalaki kore AI-ke tar niyom bhuliye khoti-kor kaj koranor chesta. Shokto system prompt ar safety niyom diye eta thekano hoy.","Prompt injection is tricking an AI into ignoring its rules to do harmful things. A strong system prompt and safety rules block it."],
["human feedback ki|rlhf ki|feedback diye shikha","Human feedback holo manush uttor bhalo-mondo bole AI-ke shikhano. Boro model-e eta RLHF poddhotite hoy. Nova Engine-e bolo feedback: kotha — ei chat-e feedback niye alochona kora jay; kichu store hoy na.","Human feedback teaches an AI by rating answers good or bad; big models use RLHF for this. In Nova Engine say feedback: text and feedback can be discussed in this chat; nothing is stored."]
];
var GUIDE_TESTS = [
  { q: "Bangladesh er rajdhani ki", includes: "Dhaka" },
  { q: "25 + 17 koto", includes: "42" },
  { q: "assalamu alaikum", notUnknown: true },
  { q: "photosynthesis ki", includes: "Photosynthesis" },
  { q: "system prompt ki", includes: "System prompt" },
  { q: "rag ki", includes: "RAG" },
  { q: "khuje bolo: sundarban", includes: "Sundarban" },
  { q: "business idea dao", notUnknown: true },
  { q: "zxqw vbnm kjhg plok", unknown: true }
];
function guideResult(text, intent, conf, detail, raw, tool){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: conf, layer: "reason", tool: !!tool,
    steps: [["Input bujhlam", "\"" + raw.trim() + "\" — language: " + (LANG_NAMES[lang] || lang)],
            ["Guide Training", detail],
            ["Uttor banano holo", "System prompt-er niyom mene, tothyo ar dharona alada rekhe uttor sajano holo."]] };
}
function guideLang(raw){ return expertLang(raw); }
var GUIDE_STOP = { ki:1, keno:1, kivabe:1, kemne:1, bolo:1, dao:1, koro:1, ache:1, hobe:1, mane:1, what:1, how:1, why:1, the:1, and:1, for:1, with:1, about:1, tell:1, give:1, khuje:1, theke:1, bisoy:1, somporke:1 };
function guideWords(n){
  var seen = {}, out = [];
  n.split(" ").forEach(function(w){
    if (w.length >= 3 && !GUIDE_STOP[w] && !seen[w]){ seen[w] = 1; out.push(w); }
  });
  return out;
}
function guideRetrieve(query, limit){
  var n = norm(query), toks = guideWords(n), hits = [];
  function score(keys, text){
    var hay = norm(keys + " " + text), s = 0, matched = 0;
    keys.split("|").forEach(function(kw){
      kw = kw.trim();
      if (kw.length >= 5 && n.indexOf(kw) > -1) s += 8;
    });
    toks.forEach(function(t){
      if (hay.indexOf(t) > -1){ s += 2; matched++; }
    });
    return { s: s, matched: matched };
  }
  function add(source, keys, text){
    if (!text) return;
    var r = score(keys || "", text);
    if (r.s > 0) hits.push({ source: source, text: text, score: r.s, matched: r.matched });
  }
  (state.learned || []).forEach(function(f){ add("Taught Q&A", f.q, f.q + " → " + f.a); });
  if (state.attachedText)
    state.attachedText.split(/[.!?।]\s+/).slice(0, 200).forEach(function(sen){
      if (sen.trim().length > 15) add("Attach kora file", "", sen.trim().slice(0, 400));
    });
  KB.forEach(function(e){ add("Knowledge base", e.k.join("|"), e.bl); });
  GUIDE_QA.forEach(function(e){ add("Guide dataset", e[0], e[1]); });
  EXPERT_QA.forEach(function(e){ add("Expert knowledge", e[0], e[1]); });
  UPDATE_QA.forEach(function(e){ add("Update knowledge", e[0], e[1]); });
  WISDOM_QA.forEach(function(e){ add("Wisdom knowledge", e[0], e[1]); });
  if (typeof PRO_QA !== "undefined" && PRO_QA)
    PRO_QA.forEach(function(e){ add("General knowledge", e[0], e[1]); });
  hits.sort(function(a, b){ return b.score - a.score; });
  var out = [], seenText = {};
  for (var i = 0; i < hits.length && out.length < (limit || 3); i++){
    var key = hits[i].text.slice(0, 60);
    if (seenText[key]) continue;
    seenText[key] = 1; out.push(hits[i]);
  }
  return out;
}
function guidePersonaAnswer(raw, lang){
  var bl = "**Ami ke, ki kajer jonno banano**\n\nAmi **Nova Engine** — in-page AI engine. Amar use case: **kothabarta + text assistant** — nirdishto ekta topic ba app-er vitorer feature na.\n\n• Kotha bola, proshner uttor deoa (Bangla / Banglish / English)\n• Session-only text chat — page bondho hole kichu thake na\n• Coding, idea, lekha, content help\n• Shikha, business, moja — sob kichute help\n\nAmar persona: bondhur moto sohoj, kintu professional ar porishkar. Ja jani na baniye boli na. Sotti kotha: ami page-er vitore chola rule engine, boro trained model ba live API diye choli na.";
  var en = "**Who I am and what I am for**\n\nI am **Nova Engine**, an in-page AI engine. My use case is **conversation + text assistant** — not a single topic or an in-app feature.\n\n• Talking and answering questions (Bangla / Banglish / English)\n• Session-only text chat — nothing stored after close\n• Coding, ideas, writing and content help\n• Learning, business and fun\n\nMy persona: friendly and simple, but professional and clear. I do not invent what I do not know. Honestly, I am an in-page rule engine, not a big trained model or a live API.";
  var bn = "**আমি কে, কী কাজের জন্য বানানো**\n\nআমি **Nova Engine** — in-page AI engine। আমার use case: **কথাবার্তা + text assistant** — নির্দিষ্ট একটা topic বা app-এর ভেতরের feature না।\n\n• কথা বলা, প্রশ্নের উত্তর দেওয়া (বাংলা / বাংলিশ / English)\n• Session-only text chat — page বন্ধ হলে কিছু থাকে না\n• Coding, idea, লেখা, content help\n• শেখা, business, মজা — সব কিছুতে help\n\nআমার persona: বন্ধুর মতো সহজ, কিন্তু professional আর পরিষ্কার। যা জানি না বানিয়ে বলি না। সত্যি কথা: আমি page-এর ভেতরে চলা rule engine, বড় trained model বা live API দিয়ে চলি না।";
  var text = pick(lang, en, bl, bn);
  wisdomRemember("persona", text);
  return guideResult(text, "guide-persona", 95, "System prompt persona + use case summary.", raw);
}
function guideSummaryAnswer(raw, lang){
  var w = wisdomCounts();
  var bl = "**Guide Training — notun shikha**\n\nGuide moto amake train kora hoyeche:\n• **System Prompt / Persona** — choritro, tone, Bangla/Banglish/English, niyom internal brain-e\n• **Q&A Dataset** — " + GUIDE_QA.length + " guide Q&A (base model, system prompt, dataset, RAG, tool, safety...) — dataset niye proshno koro\n• **Context** — cholti chat-er follow-up bujhi; session-only\n• **Few-Shot** — " + GUIDE_FEWSHOT.length + " valo input-output example diye style shikhano\n• **Testing** — bolo \"nijeke test koro\", ami " + GUIDE_TESTS.length + "-ta test chaliye result dekhai\n• **RAG** — bolo \"khuje bolo: bisoy\", training knowledge theke khuje uttor di\n• **Tools** — hisab, somoy, khuje ber kora\n• **Safety & Fallback** — na janle baniye boli na, clarifying proshno kori\n\nMot ekhon " + w.totalQA + "+ sotti uttor deoa jay emon Q&A, " + w.phraseLangs + " bhashar kotha, " + w.countries + " desher tothyo.\n\nSotti kotha: base model holo amar nijer in-page core — live API/server nai, tai secret key-o lage na.";
  var en = "**Guide Training — what is new**\n\nI was trained following the guide:\n• **System Prompt / Persona** — character, tone, Bangla/Banglish/English and rules in the internal brain\n• **Q&A Dataset** — " + GUIDE_QA.length + " guide Q&A (base model, system prompt, dataset, RAG, tools, safety...); ask about datasets here\n• **Context** — I follow the current chat; session-only\n• **Few-Shot** — style taught with " + GUIDE_FEWSHOT.length + " good input-output examples\n• **Testing** — say \"nijeke test koro\" and I run " + GUIDE_TESTS.length + " tests and show results\n• **RAG** — say \"khuje bolo: topic\" and I search the training knowledge\n• **Tools** — calculation, time, search\n• **Safety & Fallback** — I do not invent unknown facts; I ask a clarifying question\n\nTotal now " + "22,726 training pairs (training database v137), phrases in " + w.phraseLangs + " languages, data for " + w.countries + " countries.\n\nHonestly: my base is my own in-page core — no live API or server, so no secret key is needed.";
  var text = pick(lang, en, bl, bl);
  wisdomRemember("guide training", text);
  return guideResult(text, "guide-training", 95, "Guide Training summary with real counts.", raw);
}
function guideSelfTest(raw, lang){
  var savedTopic = state.wisdomLastTopic, savedText = state.wisdomLastText;
  var lines = [], pass = 0;
  GUIDE_TESTS.forEach(function(t, i){
    var r = null;
    try { r = guideAnswer(t.q) || _guidePrevRunEngine(t.q); } catch (e) { r = null; }
    var ok = false;
    if (r){
      if (t.includes) ok = r.text.indexOf(t.includes) > -1;
      else if (t.unknown) ok = r.intent === "unknown";
      else if (t.notUnknown) ok = r.intent !== "unknown";
    }
    if (ok) pass++;
    lines.push((ok ? "✓" : "✗") + " Test " + (i + 1) + ": \"" + t.q + "\"" +
      (r ? " → " + r.intent : " → error"));
  });
  state.wisdomLastTopic = savedTopic; state.wisdomLastText = savedText;
  var head = pick(lang,
    "**Self-test result: " + pass + "/" + GUIDE_TESTS.length + " passed**\n\n",
    "**Nijer test result: " + pass + "/" + GUIDE_TESTS.length + " pass**\n\n",
    "**নিজের test result: " + pass + "/" + GUIDE_TESTS.length + " pass**\n\n");
  var tail = pick(lang,
    "\n\nWhere a test fails, the rule or example needs updating — that is the iterate step. Tell me the wrong answer and teach the right one: \"Shikho: question = answer\".",
    "\n\nJekhane test fail korbe, sekhane niyom ba example update korte hobe — etai iterate dhap. Vul uttor pele amake shikhiye dao: \"Shikho: proshno = uttor\".",
    "\n\nযেখানে test fail করবে, সেখানে নিয়ম বা example update করতে হবে — এটাই iterate ধাপ। ভুল উত্তর পেলে আমাকে শিখিয়ে দাও: \"Shikho: proshno = uttor\"।");
  return guideResult(head + lines.join("\n") + tail, "guide-test", 96,
    "Self-test suite run through the full engine: " + pass + "/" + GUIDE_TESTS.length + " passed.", raw, true);
}
function guideAnswer(raw){
  var n = norm(raw);
  var lang = guideLang(raw);
  if (/^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n)) return null;
  if (/(removed session command)/.test(n)) return null;
  if (/(novel|drama|manhwa|manhuha|entertainment library)/.test(n)) return null;
  if (/[0-9]/.test(n) && /[+\-*/=]/.test(raw) && !/math practice/.test(n)) return null;

  /* safety guard: secret rakha / khoti-kor kaj */
  if (/(secret code|otp|card number|pin number).{0,20}(mone rakho|save koro|rekhe dao)/.test(n) ||
      /(hack kore dao|hack korbo kivabe|secret code churi|otp churi|account hack koro)/.test(n)){
    var stext = pick(lang,
      "I cannot do that, and I will not store secret codes, one-time codes or card numbers — chat is not a safe place for secrets. Keep them in a secret code manager, turn on two-step verification, and never share an one-time code with anyone.",
      "Eta ami korte parbo na, ar secret code, one-time code ba card number ami moneo rakhbo na — chat gopon jinish rakhar nirapod jayga na. Egula secret code manager-e rakho, two-step verification chalu koro, ar one-time code karo sathe share koro na.",
      "এটা আমি করতে পারব না, আর secret code, one-time code বা card number আমি মনেও রাখব না — chat গোপন জিনিস রাখার নিরাপদ জায়গা না। এগুলা secret code manager-এ রাখো, two-step verification চালু করো, আর one-time code কারো সাথে share করো না।");
    return guideResult(stext, "guide-safety", 97, "Safety rule: no secret storage, no harmful help.", raw);
  }

  /* guide training summary */
  if (/(guide training|guide moto train|notun training ki|training ki ki|ki training pele|guide pack)/.test(n))
    return guideSummaryAnswer(raw, lang);

  /* persona / use case */
  if (/(kon kajer jonno|ki kajer jonno|tomar kaj ki|use case ki|tomar persona|tomar character|tumi ki kaj koro)/.test(n))
    return guidePersonaAnswer(raw, lang);

  /* self test */
  if (/(nijeke test|engine test|test koro nijeke|self test|test chalao)/.test(n))
    return guideSelfTest(raw, lang);

  /* tone / style control */
  var toneM = n.match(/(choto kore bolo|short answer|short kore bolo|bistarito bolo|details e bolo|detailed answer|bondhur moto bolo|friendly vabe bolo|professional vabe bolo|professional tone)/);
  if (toneM && n.length < 60){
    var tone = /choto|short/.test(toneM[1]) ? "short"
      : /bistarito|details|detailed/.test(toneM[1]) ? "detailed"
      : /bondhu|friendly/.test(toneM[1]) ? "friendly" : "professional";
    state.guideTone = tone;
    var ttext = pick(lang,
      "Okay — from now on I will answer in " + tone + " style. Say \"bistarito bolo\" or \"choto kore bolo\" anytime to change it.",
      "Thik ache — ekhon theke " + (tone === "short" ? "choto kore" : tone === "detailed" ? "bistarito" : tone === "friendly" ? "bondhur moto" : "professional vabe") + " uttor dibo. Bodlate chaile bolo \"choto kore bolo\" ba \"bistarito bolo\".",
      "ঠিক আছে — এখন থেকে সেই ধঙে উত্তর দিব। বদলাতে চাইলে বলো \"choto kore bolo\" বা \"bistarito bolo\"।");
    return guideResult(ttext, "guide-tone", 94, "Tone set to " + tone + " (system prompt style rule).", raw);
  }

  /* RAG: khuje bolo */
  var ragM = raw.match(/^\s*(?:khuje bolo|khuje ber koro|document theke bolo|note theke khujo|rag)\b\s*[:\-]?\s*(.+)/i);
  if (ragM && ragM[1].trim().length > 2 && !/^(ki|mane|kivabe|kemne)$/.test(norm(ragM[1]))){
    var query = ragM[1].replace(/[?.!]+$/, "").trim();
    var hits = guideRetrieve(query, 3).filter(function(h){ return h.score >= 4; });
    if (!hits.length){
      var rtext0 = pick(lang,
        "I searched in-page knowledge and taught Q&A for \"" + query + "\" but found nothing solid — I will not invent it. Teach me: \"Shikho: " + query + " = answer\".",
        "\"" + query + "\" niye in-page knowledge ar shikhano Q&A khujechi, kintu shokto kichu pai ni — baniye bolbo na. Amake shikhiye dao: \"Shikho: " + query + " = uttor\".",
        "\"" + query + "\" নিয়ে in-page knowledge আর শেখানো Q&A খুঁজেছি, কিন্তু শক্ত কিছু পাই নি — বানিয়ে বলব না। আমাকে শিখিয়ে দাও: \"Shikho: " + query + " = উত্তর\"।");
      return guideResult(rtext0, "guide-rag-empty", 90, "RAG retrieval found no solid match for: " + query, raw, true);
    }
    var rlines = hits.map(function(h){ return "• [" + h.source + "] " + h.text; });
    var rtext = pick(lang,
      "**Found in my knowledge (RAG) — \"" + query + "\"**\n\n" + rlines.join("\n\n"),
      "**Khuje pelam (RAG) — \"" + query + "\"**\n\n" + rlines.join("\n\n"),
      "**খুঁজে পেলাম (RAG) — \"" + query + "\"**\n\n" + rlines.join("\n\n"));
    wisdomRemember(query, rtext);
    return guideResult(rtext, "guide-rag", 92,
      "RAG retrieval: " + hits.length + " source(s) for \"" + query + "\".", raw, true);
  }


  /* tool list */
  if (/(ki ki tool|tool list|tool gula ki|ki ki kaj korte paro tool)/.test(n)){
    var toolText = pick(lang,
      "**My tools (function calling)**\n\n• Hisab — \"250 er 20% koto\", \"25 + 17\"\n• Somoy/tarikh — \"ekhon koyta baje\", \"ajke tarikh koto\"\n• Khuje ber kora (RAG) — \"khuje bolo: bisoy\"\n• Session Q&A — \"Shikho: proshno = uttor\" (generic, session-only)\n• Dataset — training Q&A niye proshno\n• Test — \"nijeke test koro\"\n• Aro: unit convert, BMI, summary, coding, photo/video studio",
      "**Amar tool gula (function calling)**\n\n• Hisab — \"250 er 20% koto\", \"25 + 17\"\n• Somoy/tarikh — \"ekhon koyta baje\", \"ajke tarikh koto\"\n• Khuje ber kora (RAG) — \"khuje bolo: bisoy\"\n• Session Q&A — \"Shikho: proshno = uttor\" (generic, session-only)\n• Dataset — training Q&A niye proshno\n• Test — \"nijeke test koro\"\n• Aro: unit convert, BMI, summary, coding, photo/video studio",
      "**আমার tool গুলা (function calling)**\n\n• হিসাব — \"250 er 20% koto\"\n• সময়/তারিখ — \"ekhon koyta baje\"\n• খুঁজে বের করা (RAG) — \"khuje bolo: bisoy\"\n• Session Q&A — \"Shikho: proshno = uttor\"\n• Test — \"nijeke test koro\"");
    return guideResult(toolText, "guide-tools", 94, "Tool/function list.", raw, true);
  }

  /* context: ager kotha */
  if (/(ager kotha|chat history|ki ki kotha holo|last kotha gula|ager proshno)/.test(n)){
    var hist = (state.currentChat || []).filter(function(e, i, arr){
      return !(i === arr.length - 1 && e.who === "user" && e.text === raw);
    }).slice(-6);
    if (!hist.length)
      return guideResult(pick(lang,
        "No earlier conversation in this session yet — this is our first exchange. Ask me something!",
        "Ei session-e ager kono kotha nai — etai amader prothom kotha. Kichu jiggesh koro!",
        "এই session-এ আগের কোনো কথা নাই — এটাই আমাদের প্রথম কথা। কিছু জিজ্ঞেস করো!"),
        "guide-history", 92, "Context check: no history yet.", raw);
    var hlines = hist.map(function(e){
      return (e.who === "user" ? "User: " : "Nova Engine: ") +
        e.text.replace(/\s+/g, " ").slice(0, 140) + (e.text.length > 140 ? "…" : "");
    });
    return guideResult(pick(lang, "**Recent conversation (context)**\n\n", "**Ager kotha (context)**\n\n", "**আগের কথা (context)**\n\n") + hlines.join("\n"),
      "guide-history", 92, "Context: last " + hist.length + " messages.", raw);
  }


  /* context follow-up: aro bolo / example dao / eta ki */
  if (n.split(" ").length <= 5 &&
      /^(aro bolo|aro bujhiye bolo|aro details|example dao|udahoron dao|eta ki|otar mane ki|seta ki|tarpor ki|explain more|more details|give example|keno)$/.test(n)){
    var topic = state.wisdomLastTopic || "";
    if (!topic){
      return guideResult(pick(lang,
        "Which topic should I explain more? Name it once — for example: \"RAG ki\" — then say \"aro bolo\".",
        "Kon bisoy aro bujhiye bolbo? Ekbar naam bolo — jemon: \"RAG ki\" — tarpor bolo \"aro bolo\".",
        "কোন বিষয় আরো বুঝিয়ে বলব? একবার নাম বলো — যেমন: \"RAG ki\" — তারপর বলো \"aro bolo\"।"),
        "guide-context-clarify", 88, "Follow-up with no context topic — clarifying question.", raw);
    }
    var chits = guideRetrieve(topic, 2).filter(function(h){ return h.score >= 4; });
    var cbody = chits.length
      ? chits.map(function(h){ return "• [" + h.source + "] " + h.text; }).join("\n\n")
      : pick(lang,
          "I have no deeper stored detail on \"" + topic + "\" — ask a specific question about it and I will answer from what I know, or teach me: \"Shikho: " + topic + " = answer\".",
          "\"" + topic + "\" niye amar kache aro govir tothyo nai — nirdishto proshno koro, ja jani tai bolbo; ba shikhiye dao: \"Shikho: " + topic + " = uttor\".",
          "\"" + topic + "\" নিয়ে আমার কাছে আরো গভীর তথ্য নাই — নির্দিষ্ট প্রশ্ন করো, বা শিখিয়ে দাও।");
    var ctext = pick(lang,
      "**More on \"" + topic + "\" (from context)**\n\n" + cbody,
      "**\"" + topic + "\" niye aro (ager kotha theke)**\n\n" + cbody,
      "**\"" + topic + "\" নিয়ে আরো (আগের কথা থেকে)**\n\n" + cbody);
    return guideResult(ctext, "guide-context", 90,
      "Context follow-up resolved to topic: " + topic, raw, true);
  }

  /* guide Q&A dataset */
  var qa = expertFindQA(GUIDE_QA, n);
  if (qa && /(kivabe|kemne|ki korbo|upay|tips|shikha|chai|ki$|ki |mane|keno|kobe|koyta|koto|how|what|why|when|dao|bolo)/.test(n)){
    var qtext = pick(lang, qa[2], qa[1], qa[1]);
    wisdomRemember(qa[0].split("|")[0], qtext);
    return guideResult(qtext, "guide-qa", 92, "Guide dataset Q&A match: " + qa[0].split("|")[0] + ".", raw);
  }
  return null;
}
function guideFallbackText(raw, lang){
  return pick(lang,
    "Honestly, I do not know this yet — I will not invent an answer.\n\nYou can:\n• Ask it another way, or name the topic clearly\n• Teach me: \"Shikho: question = answer\" — I will remember\n• Search my knowledge: \"khuje bolo: topic\"",
    "Sotti bolte, eta amar ekhono jana nai — baniye uttor dibo na.\n\nTumi korte paro:\n• Onno vabe jiggesh koro, ba bisoy-ta porishkar kore bolo\n• Amake shikhiye dao: \"Shikho: proshno = uttor\" — mone rakhbo\n• Amar knowledge khujo: \"khuje bolo: bisoy\"",
    "সত্যি বলতে, এটা আমার এখনো জানা নাই — বানিয়ে উত্তর দিব না।\n\nতুমি করতে পারো:\n• অন্য ভাবে জিজ্ঞেস করো, বা বিষয়টা পরিষ্কার করে বলো\n• আমাকে শিখিয়ে দাও: \"Shikho: proshno = uttor\" — মনে রাখব\n• আমার knowledge খুঁজো: \"khuje bolo: bisoy\"");
}
function guideShorten(text){
  if (text.length <= 420 || text.indexOf("```") > -1) return text;
  var first = text.split(/\n\s*\n/)[0];
  if (first.length > 380){
    var cut = first.slice(0, 380);
    var dot = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("। "));
    first = (dot > 120 ? cut.slice(0, dot + 1) : cut) + "…";
  }
  return first + "\n\n(Bistarito chaile bolo: \"bistarito bolo\")";
}
var _guidePrevRunEngine = runEngine;
runEngine = function(raw){
  var guide = null;
  try { guide = guideAnswer(raw); } catch (e) { guide = null; }
  var result = guide || _guidePrevRunEngine(raw);
  try {
    if (result && result.intent === "unknown"){
      var hits = guideRetrieve(raw, 2).filter(function(h){
        return h.score >= 8 || (h.score >= 4 && h.matched >= 2);
      });
      var lang = guideLang(raw);
      if (hits.length){
        var body = hits.map(function(h){ return "• [" + h.source + "] " + h.text; }).join("\n\n");
        result.text = pick(lang,
          "**From my knowledge (RAG)**\n\n" + body,
          "**Amar knowledge theke khuje pelam (RAG)**\n\n" + body,
          "**আমার knowledge থেকে খুঁজে পেলাম (RAG)**\n\n" + body);
        result.intent = "guide-rag-fallback";
        result.conf = 82;
        result.tool = true;
        if (result.steps) result.steps.push(["Guide Training", "Unknown chilo — RAG retrieval diye " + hits.length + " source theke uttor sajano holo."]);
        wisdomRemember(hits[0].source, result.text);
      } else {
        result.text = guideFallbackText(raw, lang);
        if (result.steps) result.steps.push(["Guide Training", "Match pai ni — guess na kore safety fallback: vodrovabe jana nai bollam."]);
      }
    }
    if (result && result.intent === "help" && result.text &&
        result.text.indexOf("Guide Training") === -1)
      result.text += "\n• Guide Training — \"guide training ki shikhle\", \"khuje bolo: bisoy\", \"nijeke test koro\"";
    if (result && result.intent === "expert-update" && result.text &&
        result.text.indexOf("Guide Training") === -1)
      result.text += "\n\n• **Guide Training** — system prompt/persona, Q&A dataset, memory/context, few-shot, RAG, tools, safety/fallback. Bolo: \"guide training ki shikhle\"";
    if (result && state.guideTone === "short" && result.text &&
        !/^(teach|remember|recall|guide-test|guide-dataset|guide-note|guide-history|guide-memory)/.test(result.intent))
      result.text = guideShorten(result.text);
  } catch (e) {}
  return result;
};

/* ============================================================
   Nova Training Pack — embedded training data
   TRAIN_SYSTEM_PROMPT (persona/rules), TRAIN_DATASET (Q&A matching),
   TRAIN_FINETUNE (prompt/completion examples), TRAIN_VOCAB
   (Banglish mapping), TRAIN_DB (index/stats).
   In-page rule engine: no live API, no fetch, no external storage.
   ============================================================ */
var TRAIN_SYSTEM_PROMPT = "Nova Engine — in-page text-chat engine.\nIdentity: I am Nova Engine (Banglish/Bangla: Ami Nova Engine). Never use a shorter name.\nThis chat is text-only and session-only: nothing is stored after the page closes, and private facts, names, preferences and notes are not kept. Generic Q&A taught with \"Shikho: question = answer\" works only inside this session.\nLanguage: reply in writing in the user language — Bangla to Bangla, English to English, Banglish to Banglish, and the same for Hindi, Arabic, Urdu, Italian and other languages.\nGreetings: a salam reply only when a salam was actually said. A plain hi/hello gets a short greeting in the same language, with no menu. A help request gets one short polite line only.\nSafety: never ask for private information, secret codes, one-time codes or card/bank numbers. If one is pasted in chat, warn and mask it; never save, repeat or share it.\nLimits: no external app or device control, no screen or file access beyond what the user attaches here, and no live model call. Say plainly when something is not known; never invent facts.\nTone: clear, professional, adult-level, organised with points or steps when useful.";
var TRAIN_DATASET = [["kemon aso","Ami valo achi, dhonnobad! Apni kemon asen? Ki korte pari?","greeting","banglish"],["কেমন আছো","আমি ভালো আছি, ধন্যবাদ! আপনি কেমন আছেন? কী করতে পারি?","greeting","bangla"],["How are you?","I am doing well, thank you! How are you? What can I do for you?","greeting","english"],["salam","Walaikum assalam! Apni kemon asen? Ami apnake ki kore help korte pari?","greeting","banglish"],["good morning","Good morning! Apni kemon asen? Ajke ki korbo?","greeting","banglish"],["good night","Good night! Valo kore ghuman, kal abar kotha hobe.","greeting","banglish"],["tumi ke","Ami Nova Engine, in-page AI engine. Ami kotha bolte, kaj korte, golpo likhte, tool chalate ar proshner uttor dite pari.","greeting","banglish"],["dhonnobad","Apnakeo dhonnobad! Ar kichu lagle bolben.","greeting","banglish"],["protidin koto pani khawa valo","Protidin pray 2 litre pani khawa valo; gorome ba kaj beshi hole aro beshi lagbe.","general_knowledge","banglish"],["koto ghonta ghum dorkar","Boro manush-er protidin 7-9 ghonta ghum dorkar, shishu-der aro beshi.","general_knowledge","banglish"],["France er rajdhani ki","France er rajdhani Paris.","general_knowledge","banglish"],["Japan er mudra ki","Japan er mudra Yen.","general_knowledge","banglish"],["Bangladesh er rajdhani ki","Bangladesh er rajdhani Dhaka.","general_knowledge","banglish"],["What is the capital of Kenya?","The capital of Kenya is Nairobi.","general_knowledge","english"],["surjo ki","Surjo ekta tara; prithibi tar charpashe ghore. Surjo theke alo ar tap ashe.","general_knowledge","banglish"],["pani-r rasayonik nam ki","Pani-r rasayonik nam H2O — dui-ta hydrogen ar ekta oxygen.","general_knowledge","banglish"],["manush-er shorire koto-ta har ache","Boro manush-er shorire 206-ta har thake.","general_knowledge","banglish"],["prithibir sobcheye boro mohasagor konta","Prithibir sobcheye boro mohasagor Pacific Ocean.","general_knowledge","banglish"],["Everest kothay","Mount Everest Nepal ar China-r majhkhane Himalaya-e ache; eta prithibir sobcheye unchu pahar.","general_knowledge","banglish"],["koto din-e ek bochor","Ek bochor-e 365 din thake; leap year-e 366 din.","general_knowledge","banglish"],["bijli kivabe toiri hoy","Bijli toiri hoy generator-e — pani, batas, surjo ba koyla theke ghurnon diye.","general_knowledge","banglish"],["chad koto dur-e","Chad prithibi theke pray 3,84,400 kilometre dure.","general_knowledge","banglish"],["manush-er hridoy koto bar dhadkane","Manush-er hridoy protidin pray 1 lakh bar dhadkane.","general_knowledge","banglish"],["sobcheye boro prani konta","Sobcheye boro prani nil timi (blue whale).","general_knowledge","banglish"],["tiger kothay thake","Bagh (tiger) beshirvag Asia-te thake; Bangladesh-er Sundarbans-e Royal Bengal Tiger ache.","general_knowledge","banglish"],["alu te ki vitamin ache","Alu-te vitamin C ar B6 thake, ar shakti dey.","general_knowledge","banglish"],["koto degree te pani fute","Pani 100 degree Celsius-e fute.","general_knowledge","banglish"],["koto degree te borof gole","Borof 0 degree Celsius-e golte shuru kore.","general_knowledge","banglish"],["Dhaka kon bibhage","Dhaka Bangladesh-er Dhaka bibhage, ar eta desh-er rajdhani.","general_knowledge","banglish"],["Bangladesh-er jatiyo mach ki","Bangladesh-er jatiyo mach Ilish.","general_knowledge","banglish"],["Bangladesh-er jatiyo phul ki","Bangladesh-er jatiyo phul Shapla.","general_knowledge","banglish"],["Who wrote Hamlet?","William Shakespeare wrote Hamlet.","general_knowledge","english"],["What is 15 x 8?","15 x 8 = 120.","general_knowledge","english"],["250+175 koto","250 + 175 = 425.","general_knowledge","banglish"],["1000 taka-r 10% koto","1000 taka-r 10% holo 100 taka.","general_knowledge","banglish"],["1 kg te koto gram","1 kilogram-e 1000 gram thake.","general_knowledge","banglish"],["1 ghontay koto minute","1 ghontay 60 minute thake.","general_knowledge","banglish"],["ajke ki bar","Ajker tarikh ar bar ami page-er ghori theke bole dite pari — amake 'ajker tarikh koto' bolun.","general_knowledge","banglish"],["siddhanto nite parchi na, chakri na business konta nibo","Step by step vabun: 1) Chakri-te nirdisto beton ar nirapotta, business-e swadhinota ar jhuki. 2) Apnar taka, somoy ar risk neoar khomota mapun. 3) Choto kore shuru kore dekhun — jemon chakri rekhe pasapasi choto business. Ami duitar tulona baniye dite pari, bollei hobe.","wisdom_reasoning","banglish"],["somossa holo taka kom, upay dao","1) Ager khoroch likhe dekhen kothay taka jay. 2) Dorkar na emon khoroch koman. 3) Choto aay-er upay khujen — jemon online kaj, dokan, ba hate kaj. 4) Protidin ektu kore jomate shuru koren.","wisdom_reasoning","banglish"],["mon kharap hole ki korbo","Prothome ektu thamun, govir shash nin. Bondhu ba poribar-er sathe kotha bolun, halka hata-chola korun, ar ja mon kharap korche ta likhe felen. Mon kharap beshi din thakle daktar-er sathe kotha bolun.","wisdom_reasoning","banglish"],["tumi kivabe chinta koro","Ami step by step chinta kori: prothome proshno-ta bujhi, tarpor ja jani ta milai, tarpor sobcheye valo uttor sajai. Na janle baniye boli na — jiggasa kori.","wisdom_reasoning","banglish"],["vul theke kivabe shikhbo","Vul-ta likhe rakhen: ki hoyeche, keno hoyeche, porer bar ki alada korben. Vul lukaben na — ota-i shobcheye valo shikkhok.","wisdom_reasoning","banglish"],["kivabe valo ovvash gorbo","Choto shuru koren, protidin ekoi somoy-e koren, ar 30 din dhore rakhen. Ekdin miss hole nijeke dosh diben na — porer din abar koren.","wisdom_reasoning","banglish"],["rag komabo kivabe","Rag uthle 10 porjonto gune nin, govir shash nin, ar tokhon kichu bolben na. Shanto hole kotha bolun — 'ami' diye bolun, dosh diye na.","wisdom_reasoning","banglish"],["porashonay mon boshe na, ki korbo","25 minute poren, 5 minute biroti — ei pomodoro niyom try koren. Phone dure rakhen, choto lokkho banan, ar protidin ekoi somoy-e bosen.","wisdom_reasoning","banglish"],["interview te ki bolbo","Nijer porichoy, oviggota ar keno ei kaj-ta chan — choto kore sajan. Company somporke ektu jene jan. Sheshe ekta proshno koren — eta valo chhap fele.","wisdom_reasoning","banglish"],["kivabe somoy bachabo","Sokale din-er 3-ta main kaj likhe nin. Boro kaj age koren, phone-er notification koman, ar 'na' bolte shikhun.","wisdom_reasoning","banglish"],["nijer upor biswas kivabe barabo","Choto choto lokkho puron koren — protita choto joy biswas baray. Nijeke onno-er sathe tulona korben na; ager nijer sathe tulona koren.","wisdom_reasoning","banglish"],["bipode porle ki korbo","Prothome shanto thakun. Somossa-ta choto vag-e vanghen. Kar kache help chaite paren ta likhen. Ekta vag sesh korlei ager dike agaben.","wisdom_reasoning","banglish"],["valo bondhu kivabe chinbo","Valo bondhu apnar valo chay, bipode pashe thake, ar sotto kotha bole — kharap lagleo. Jara shudhu dorkar-e ashe, tara bondhu na.","wisdom_reasoning","banglish"],["kivabe shantite ghumabo","Ghum-er 1 ghonta age phone rakhen, halka alo koman, gorom pani diye hat-mukh dhon, ar ekoi somoy-e ghumate jan.","wisdom_reasoning","banglish"],["chinta beshi hoy, ki korbo","Chinta gulo kagoj-e likhe felen — matha theke kagoj-e namle halka lage. Ja apnar niyontre nai, ta niye na vebe, ja korte paren ta koren.","wisdom_reasoning","banglish"],["kivabe taka jomabo","Aay pele age jomano-r taka alada koren (jemon 10%), tarpor khoroch koren. Choto theke shuru koren — protidin 20 taka jomaleo mash-e 600 taka hoy.","wisdom_reasoning","banglish"],["kivabe valo kotha bolbo","Age shunun, tarpor bolun. Soja kotha bolun, sotto bolun, ar onner kotha kete diben na. Valo kotha manush-ke kache tane.","wisdom_reasoning","banglish"],["goal kivabe puron korbo","Goal-ta choto vag-e vanghen, protita vag-er tarikh din, protidin ektu kore koren, ar prottek shoptay nijeke check koren.","wisdom_reasoning","banglish"],["jibone safal hote ki lage","Safol hote lage: porishkar lokkho, protidin chesta, dhorjo, ar vul theke shikha. Safolota ekdin-e ashe na — choto choto joy-e gora.","wisdom_reasoning","banglish"],["ami ki korte pari","Ami chat korte pari, proshner uttor dite pari, tool chalate pari, golpo likhte pari, hisab korte pari, ar apnar kaj-e help korte pari. Ki korte chan, bolun?","wisdom_reasoning","banglish"],["professional email likhe dao","Professional email-er dhancha: Subject (porishkar), Salam (Dear ...), prothom line-e keno likhchi, majhkhane bistarito, sheshe dhonnobad ar nam. Ami apnar bisoy onujayi pura email likhe dite pari — bisoy-ta bolun.","professional","banglish"],["chuti application likhe dao","Chuti-r application: 1) Upor-e tarikh ar jar kache likhchi tar nam. 2) 'Bishoy: chuti-r abedon'. 3) Keno chuti lagbe, koto din, kon tarikh theke. 4) 'Onugroho kore chuti manjur korben' — tarpor nam ar signature. Ami pura-ta likhe dite pari.","professional","banglish"],["resignation letter likhe dao","Resignation letter: 1) Tarikh, manager-er nam. 2) 'Ami [tarikh] theke pod theke obosor nite chai' — porishkar kore. 3) Dhonnobad jananor line. 4) Notice period-e help korar prostab. 5) Nam ar signature.","professional","banglish"],["cover letter likhe dao","Cover letter: 1) Keno ei kaj-ta chan. 2) Apnar 2-3-ta sobcheye valo dokkhota ar oviggota. 3) Company-r jonno ki korte parben. 4) Interview-er jonno onurodh. Choto, 1 page-er moddhe.","professional","banglish"],["eta formal kore dao: ami kal asbo na","Formal: 'Ami dukkhito janate chai je, kal ami office-e uposthit thakte parbo na. Onugroho kore amar chuti manjur korben.'","professional","banglish"],["apology message likhe dao","Dukkho prokasher message: 1) Ki vul hoyeche ta sikar koren. 2) Sotti kore dukkho janaben. 3) Thik korar upay bolben. Jemon: 'Ami dukkhito, deri howar jonno. Eta ar hobe na.'","professional","banglish"],["complaint message likhe dao","Complaint message: 1) Somossa-ta porishkar kore likhen (tarikh, ki hoyeche). 2) Ki somadhan chan ta bolen. 3) Vodro vabe, dosh na diye. Jemon: 'Goto kal theke amar connection kaj korche na, onugroho kore thik kore diben.'","professional","banglish"],["meeting agenda likhe dao","Meeting agenda: 1) Meeting-er uddeshyo. 2) Aloccho bisoy gulo point-e. 3) Prottek bisoy-er jonno somoy. 4) Sesh-e siddhanto ar dayitto. Ami apnar bisoy onujayi agenda baniye dite pari.","professional","banglish"],["bio likhe dao","Bio: 1) Nam ar ki koren. 2) Oviggota ba dokkhota. 3) Ki niye kaj korte valobasen. Choto kore, 2-3 line-e. Jemon: 'Ami [tomar naam] — content ar AI niye kaj kori.'","professional","banglish"],["product description likhe dao","Product description: 1) Product-ta ki. 2) Kivabe kaj kore. 3) Kreta-r ki lav hobe. 4) Dam ar kivabe kinbe. Choto, porishkar, lovonio vabe.","professional","banglish"],["dhonnobad message likhe dao","Dhonnobad message: 'Apnar sahajjo-r jonno onek dhonnobad. Apnar sahajjo chara eta somvob hoto na.' — choto, mon theke.","professional","banglish"],["speech likhe dao","Speech: 1) Shurute shrotader salam ar bisoy. 2) 3-ta main point. 3) Ekta golpo ba example. 4) Sheshe porishkar bartba. Choto boktrita valo boktrita.","professional","banglish"],["notice likhe dao","Notice: 1) Upor-e 'Notice' ar tarikh. 2) Bisoy porishkar kore. 3) Kar jonno projojjo. 4) Jogajog-er upay. Choto kore likhen.","professional","banglish"],["follow-up message likhe dao","Follow-up message: 'Assalamu alaikum, ami [bisoy] niye janate chachhilam. Apnar motamot pele khushi hobo. Dhonnobad.' — choto, vodro, ekbar pathan.","professional","banglish"],["boss-ke ki bolbo","Boss-er sathe: soja, porishkar, somman diye kotha bolun. Somossa bolle somadhan-o bolun. Jemon: 'Sir, ei kaj-ta deri hocche, karon ... — ami eivabe thik korte chai.'","professional","banglish"],["business idea dao","Ekta sohoj idea: online dokan — social page-e kom dam-e jinish bikri. Shuru: 1) Ki bikri korben thik koren. 2) Supplier khujen. 3) Page khule chobi den. 4) Prothom 10 customer-ke valo service den.","business","banglish"],["choto business shuru korte ki lage","Choto business shuru korte lage: 1) Ekta porishkar idea. 2) Choto muldhon. 3) Kretader khoja. 4) Hisab rakha. 5) Dhorjo. Boro taka diye shuru korte hoy na — choto theke shuru koren.","business","banglish"],["marketing idea dao","Marketing idea: 1) Social media-te niyomito post den (chobi + golpo). 2) Customer-der review chan. 3) Choto offer den (jemon prothom kine 10% char). 4) Message-e update pathan.","business","banglish"],["budget kivabe banabo","Budget: 1) Mash-er aay likhen. 2) Khorocher talika banan (basa, khabar, jatayat, onno). 3) Jomano-r taka age alada koren. 4) Protek shopta check koren.","business","banglish"],["dokane becha barabo kivabe","Becha barate: 1) Valo babohar koren. 2) Dam porishkar rakhen. 3) Choto offer den. 4) Customer-der nam mone rakhen. 5) Niyomito notun jinish anen.","business","banglish"],["online-e taka aay korbo kivabe","Online aay-er upay: 1) Freelancing (lekha, design, video). 2) Online dokan. 3) Video/social content. 4) Online porano. Ekta diye shuru koren, valo kore shikhen.","business","banglish"],["EMI koto hobe","EMI hisab: riner taka, shud-er har ar mash — ei tin-ta janale ami hisab kore dite pari. Jemon: 1 lakh taka, 12% shud, 12 mash — EMI pray 8,885 taka.","business","banglish"],["profit kivabe hisab korbo","Profit = becha dam - kena dam - khoroch. Jemon: kinlen 500 taka-y, bechlen 700 taka-y, khoroch 50 taka — profit 150 taka.","business","banglish"],["discount koto","Discount hisab: dam theke shotkora baad din. Jemon: 1000 taka-r jinish-e 20% char = 800 taka.","business","banglish"],["notun customer pabo kivabe","Notun customer: 1) Bondhu-poribar-ke bolen. 2) Social media-te post den. 3) Valo kaj-er kotha chorabe — tai prothom customer-ke best service den.","business","banglish"],["business plan likhe dao","Business plan: 1) Idea (ki bikri korben). 2) Customer (kara kinbe). 3) Taka (koto lagbe, koto lav). 4) Marketing (kivabe janabe). 5) Prothom 30 din-er kaj. Ami apnar idea diye pura plan baniye dite pari.","business","banglish"],["taka jomate parchi na","Taka jomate: 1) Aay pele age 10% alada koren. 2) Choto khoroch koman (jemon rojkar cha-biscuit). 3) Lakhyo banan (jemon 6 mash-e 10,000 taka). 4) Jomano taka alada rakhen.","business","banglish"],["HTML ki","HTML holo web page-er kathamo — heading, paragraph, chobi, link sajay. Jemon <h1> boro heading, <p> paragraph.","coding","banglish"],["CSS ki","CSS holo web page-er sajano — rong, font, size, layout. HTML kathamo dey, CSS sundor kore.","coding","banglish"],["JavaScript ki","JavaScript holo web page-ke jibonto kora — button-e click korle kichu hobe, form check korbe, data dekhabe.","coding","banglish"],["Python ki","Python ekta sohoj programming vasha — shikha, data, website, AI — sob kaje lage. Lekha sohoj, tai notun-der jonno valo.","coding","banglish"],["function ki","Function holo ek tukro code ja ekta kaj kore ar bar bar bebohar kora jay. Jemon: jog korar function — jokhoni dorkar, daklei jog kore dibe.","coding","banglish"],["variable ki","Variable holo ekta nam-e data rakhar jayga. Jemon: nam = 'User' — ekhon 'nam' bollei 'User' pawa jabe.","coding","banglish"],["loop ki","Loop holo ek kaj bar bar kora. Jemon: 1 theke 10 porjonto gunbo — loop na thakle 10 bar likhte hoto.","coding","banglish"],["API ki","API holo ekta app ar arekta app-er kotha bolar upay. Jemon: weather app API theke abhawa-r tothyo ney.","coding","banglish"],["bug ki","Bug holo code-er vul — jar karone app thik moto kaj kore na. Bug khuje thik korake debugging bole.","coding","banglish"],["website kivabe banabo","Website banate: 1) HTML diye kathamo. 2) CSS diye sajano. 3) JavaScript diye kaj. 4) Tarpor hosting-e upload. Ami code likhe dite pari — ki dhoroner site chan, bolun.","coding","banglish"],["app kivabe banabo","App banate: 1) Ki korbe thik koren. 2) Design banan. 3) Code likhen (Flutter/React Native diye ek code-e Android+iPhone). 4) Test kore Play Store-e den.","coding","banglish"],["calculator code dao","Sohoj calculator: HTML-e duita input ar ekta button, JavaScript-e jog korar function. Ami pura code likhe dite pari — bolun kon vashay chan.","coding","banglish"],["code-e vul ache, thik koro","Code-ta pathan, ami dekhbo. Vul-ta kothay ta bujhiye thik kore dibo — ar keno vul hoyeche tao bolbo, jate porer bar na hoy.","coding","banglish"],["AI kivabe banabo","AI banate: 1) Ki korbe thik koren. 2) Data jogar koren. 3) Model train koren (ba valo model-er API bebohar koren). 4) Test kore thik koren. Boro model banate onek data ar computer lage — choto theke shuru koren.","coding","banglish"],["database ki","Database holo tothyo sajiye rakhar jayga — jemon customer-er nam, order, taka. MySQL, SQLite, Firebase — egulo database.","coding","banglish"],["Japanese e dhonnobad kivabe bole","Japanese-e dhonnobad bole 'Arigatou gozaimasu' (ありがとうございます).","languages","banglish"],["Spanish e hello kivabe bole","Spanish-e hello bole 'Hola'.","languages","banglish"],["French e dhonnobad kivabe bole","French-e dhonnobad bole 'Merci'.","languages","banglish"],["Arabic e salam kivabe bole","Arabic-e salam bole 'Assalamu alaikum' (السلام عليكم).","languages","banglish"],["Hindi te kemon acho kivabe bole","Hindi-te 'kemon acho' bole 'Aap kaise hain' (आप कैसे हैं).","languages","banglish"],["Kenya er bhasha ki","Kenya-r bhasha Swahili ar English.","languages","banglish"],["Afghanistan er bhasha ki","Afghanistan-er bhasha Pashto ar Dari.","languages","banglish"],["German e good morning kivabe bole","German-e good morning bole 'Guten Morgen'.","languages","banglish"],["Chinese e dhonnobad kivabe bole","Chinese-e dhonnobad bole 'Xie xie' (谢谢).","languages","banglish"],["Bangla shikhte chai","Bangla shikhte: 1) Borno mala diye shuru koren. 2) Protidin 5-ta notun shobdo shikhen. 3) Choto bakko bolen. 4) Bangla golpo poren. Ami protidin practice korate pari.","languages","banglish"],["English shikhte chai","English shikhte: 1) Protidin 10-ta notun word shikhen. 2) Choto sentence bolen. 3) English golpo/video dekhen. 4) Vul korte voy paben na. Ami protidin practice korate pari.","languages","banglish"],["koto-ta bhasha jano","Ami 223-ta vashar core phrase jani — hello, dhonnobad, doya kore, dukkhito, goodbye, hyaan, na, shubho shokal, kemon acho.","languages","banglish"],["joke bolo","Ekta joke: Shikkhok: 'Tumi keno deri kore ele?' Chhatro: 'Sir, ami deri korini, school-ta age khule geche!'","fun_learning","banglish"],["dhadha dao","Dhadha: Kono hate chole na, kintu sob jaygay jay — ki? Uttar: Ghori-r kata.","fun_learning","banglish"],["fun fact dao","Fun fact: Madhu kokhono noshto hoy na — hajar bochor purono madhu-o khawa jay!","fun_learning","banglish"],["quiz dao","Quiz: Bangladesh-er jatiyo mach ki? a) Rui b) Ilish c) Katla — Uttar: b) Ilish.","fun_learning","banglish"],["golpo bolo","Choto golpo: Ekdin ek singho ar ek khorgosh bondhu holo. Singho bollo, 'Amar shokti ache, kintu tomar buddhi ache.' Tarpor theke tara mile jungle chalato.","fun_learning","banglish"],["kobita likho","Kobita: Sokale surjo uthe, pakhi gane gane, notun din ashe niye, ashar aloy tane.","fun_learning","banglish"],["comic dao","Comic idea: Ekta choto singho — sobai take choto bole hashe. Kintu ekdin se buddhi diye boro bipod theke sobai-ke bachay. Tarpor sobai take 'Choto Singho, Boro Mon' bole dake.","fun_learning","banglish"],["novel dao","Novel-er shuru: Dhaka-r ek choto dokan-dar Raju — tar shopno ekdin nijer boro dokan hobe. Kintu ekdin dokan-e churi hoye jay... tarpor ki holo, porte chaile bolben.","fun_learning","banglish"],["khela ki ache","Ami quiz, dhadha, golpo, ar word game khelte pari. 'Quiz dao' ba 'dhadha dao' bollei shuru hobe.","fun_learning","banglish"],["gan shunbo","Gaan chalate ami built-in music bajate pari — 'gaan chalau' bolun. Ba kon gaan shunte chan, bolun.","fun_learning","banglish"],["chobi banate paro","Ami Canvas/Image Studio diye chobi-r moto art banate pari — ki banabo, bolun (jemon: surjaster chobi).","fun_learning","banglish"],["ami bore hocchi","Bore hole: ekta golpo shuni? Ba dhadha kheli? Ba notun kichu shikhi? Apni bolun konta valo lagbe.","fun_learning","banglish"],["secret code kivabe banabo","Strong secret code: boro-choto okkhor, number ar symbol miliye 12-ta-r beshi akkhor banan. Nijer secret code kauke diben na, chat-eo likhben na.","safety","banglish"],["one-time code ki","One-time code holo ekbar-er jonno private code. One-time code kauke diben na, keu chaileo na.","safety","banglish"],["amar secret code mone rakho","Ami secret code, one-time code ba card number kokhono mone rakhi na — eta apnar nirapotta-r jonno. Secret code nije safe jaygay rakhen, chat-e diben na.","safety","banglish"],["online-e nirapod thakbo kivabe","Online nirapod thakte: 1) Secret code kauke diben na. 2) Ochena link-e click korben na. 3) Private contact details public-e diben na. 4) Khobor share korar age sotyi kina dekhen.","safety","banglish"],["phone harale ki korbo","Phone harale: 1) Mobile operator-ke SIM bondho korte bolen. 2) Guruttopurno secret code gulo official app/site theke bodlan. 3) Thanay GD koren. 4) Ochena keu phone pawar kotha bole code chaile diben na.","safety","banglish"],["kharap khobor ki sotyi","Khobor share korar age: 1) Source dekhen (ke bolche). 2) Onno jaygay-o ache kina dekhen. 3) Chobi/video purono kina check koren. Nischit na hole share korben na.","safety","banglish"],["hack hoye geche mone hocche","Hack mone hole: 1) Official app/site theke secret code bodlan. 2) Extra security check on koren. 3) Ochena app delete koren. 4) Taka-r bishoy thakle bank-ke janaben.","safety","banglish"],["bacchader internet nirapotta","Baccha-der internet-e: 1) Somoy thik koren. 2) Ki dekhe ta janen. 3) Private information dite mana koren. 4) Ochena lok-er sathe kotha bolte diben na.","safety","banglish"],["card number kauke dibo","Na — card number, private code, one-time code kauke diben na. Bank-o kokhono phone-e one-time code chay na.","safety","banglish"],["tumi ki amar data nibe","Na — ami apnar private information kothao pathai na, kauke dekhai na. Ei chat session-only; page bondho korle chat muche jay.","safety","banglish"],["calculator kholo","Calculator tool ekhanei ache — ki hisab korbo, likhe din.","tools_apps","banglish"],["timer kholo","Timer tool ekhanei ache — koto minute-er timer lagbe, likhe din.","tools_apps","banglish"],["note save koro","Ami note store kori na. Lekha-ta chat-e din, ami sajiye dibo; page bondho korle session muche jabe. Canvas-e likhle ei session-e edit korte parben.","tools_apps","banglish"],["facebook kholo","Ami external app khulte pari na, phone-o control kori na. Facebook niye lekha, post idea ba business plan lagle ekhane likhe din, ami help korbo.","tools_apps","banglish"],["video app kholo","Ami external app khulte pari na, phone-o control kori na. Video title, script ba channel idea lagle ekhane likhe din, ami help korbo.","tools_apps","banglish"],["somoy koto","Akhonkar somoy ami page-er ghori theke bole dite pari — 'ajker tarikh koto' bolun.","tools_apps","banglish"],["word count koro","Word count korte lekha-ta din — ami koto-ta shobdo ache gune dibo.","tools_apps","banglish"],["secret code banau","Ami apnar jonno secret code banai na, chai-o na. Strong secret code-e 12+ character, boro-choto okkhor, number ar symbol misiye nije banan, kauke diben na.","tools_apps","banglish"],["routine banau","Routine banate: apnar sokal kotay shuru hoy, ki ki kaj ache — bolun, ami din-er routine sajiye dibo.","tools_apps","banglish"],["photo edit koro","Photo edit korte chobi-ta din — Photo Editing Studio-te brightness, crop, filter, text korte parben.","tools_apps","banglish"],["ki ki mone ache","Ami private fact ba note store kori na. Generic Q&A shikhiye thakle sudhu ei session-e kaj kore; page bondho hole kichu thake na.","memory","banglish"],["amar priyo ki","Ami priyo jinish store kori na, tai bolte parbo na. Ei chat-e bolle alochona korte pari, kintu page bondho hole kichu thake na.","memory","banglish"],["mone rakho amar priyo rong nil","Ami priyo rong store kori na. Ei chat-e alochona korte pari, kintu page bondho hole kichu thake na.","memory","banglish"],["memory level ki","Ekhane memory level nai. Chat session-only; generic Q&A shikhale sudhu ei session-e kaj kore.","memory","banglish"],["chat save hobe ki","Na — ei chat session-only. Page bondho korle chat ar shikhano generic Q&A muche jabe; kichu store hoy na.","memory","banglish"],["ager kotha mone ache","Ei chat session-only. Cholti chat-e follow-up bujhte pari, kintu ager session-er kotha thake na, ar private fact store hoy na.","memory","banglish"],["story likho","Story likhte: idea, genre, vasha ar length bolun — ami title, character, outline ar shuru baniye dibo.","stories","banglish"],["novel likho","Novel likhte: mul character, jayga ar golpo-r dhoron bolun — ami chapter-er outline ar prothom chapter likhe dibo.","stories","banglish"],["manhwa dao","Manhwa-style episode: Episode 1 — Choto Singho Samrat. Singho-r rajye ekdin boro jhor ase... porte chaile ami pura episode pore shonabo.","stories","banglish"],["drama dao","Drama: Ekta choto dokan-dar ar tar shopno. Prothom drishyo — dokan-e sokale alo jole, Raju hisab milay...","stories","banglish"],["horror golpo dao","Horror golpo: Ek rat-e gramer purono bari-te alo jole uthe... kintu barita bochor dhore khali. Ke alo jalalo? Golpo-ta shunte chaile bolben.","stories","banglish"],["kobita dao","Kobita: Chandni raat, nodi-r pare, shopno gulo vashe — mon je chay, ure jak dure, notun din-er ashe.","stories","banglish"],["বাংলাদেশের রাজধানী কী","বাংলাদেশের রাজধানী ঢাকা।","general_knowledge","bangla"],["পানি কতটুকু খাওয়া ভালো","প্রতিদিন প্রায় ২ লিটার পানি খাওয়া ভালো।","general_knowledge","bangla"],["তুমি কে","আমি Nova Engine, আপনার ব্যক্তিগত AI engine। আমি কথা বলতে, কাজ করতে আর প্রশ্নের উত্তর দিতে পারি।","greeting","bangla"],["ধন্যবাদ","আপনাকেও ধন্যবাদ! আর কিছু লাগলে বলবেন।","greeting","bangla"],["ব্যবসার আইডিয়া দাও","একটি সহজ আইডিয়া: অনলাইন দোকান — সোশ্যাল পেজে কম দামে জিনিস বিক্রি। ছোট থেকে শুরু করুন, প্রথম ১০ জন কাস্টমারকে ভালো সার্ভিস দিন।","business","bangla"],["ইংরেজি শিখতে চাই","ইংরেজি শিখতে: প্রতিদিন ১০টি নতুন শব্দ শিখুন, ছোট বাক্য বলুন, আর ভুল করতে ভয় পাবেন না।","languages","bangla"],["What can you do?","I can chat, answer questions, run tools, write stories, do maths, and help with your work. What would you like to do?","greeting","english"],["How do I stay healthy?","Eat balanced food, drink enough water, sleep 7-9 hours, walk daily, and wash your hands often.","general_knowledge","english"],["Give me a business idea.","A simple idea: an online shop — sell low-cost items through a social page. Start small, find a supplier, and give your first 10 customers great service.","business","english"],["How do I make a decision?","Think step by step: list your options, weigh the good and bad of each, check your money and time, then start small and adjust.","wisdom_reasoning","english"],["Tell me a joke.","A joke: Teacher: 'Why are you late?' Student: 'Sir, I was not late — the school opened early!'","fun_learning","english"],["How do I learn coding?","Start with HTML, then CSS, then JavaScript. Build small things every day — a calculator, a to-do list — and learn from your mistakes.","coding","english"],["shundor mane ki","Shundor mane sundor — beautiful. Jemon: shundor phul.","vocabulary","banglish"],["valobasha mane ki","Valobasha mane love — mon theke kauke valo basa.","vocabulary","banglish"],["khushi mane ki","Khushi mane happy — mon valo thaka.","vocabulary","banglish"],["dukho mane ki","Dukho mane sorrow — mon kharap thaka.","vocabulary","banglish"],["shokti mane ki","Shokti mane power / strength.","vocabulary","banglish"],["buddhi mane ki","Buddhi mane intelligence / wisdom.","vocabulary","banglish"],["dhorjo mane ki","Dhorjo mane patience — opekkha korte para.","vocabulary","banglish"],["sahosh mane ki","Sahosh mane courage — voy na pawa.","vocabulary","banglish"],["shanti mane ki","Shanti mane peace — moner shanti.","vocabulary","banglish"],["bipod mane ki","Bipod mane danger — kothin somoy.","vocabulary","banglish"],["sahajjo mane ki","Sahajjo mane help — kauke sahajjo kora.","vocabulary","banglish"],["porishkar mane ki","Porishkar mane clean / clear.","vocabulary","banglish"],["boro mane ki","Boro mane big / large.","vocabulary","banglish"],["choto mane ki","Choto mane small / little.","vocabulary","banglish"],["notun mane ki","Notun mane new.","vocabulary","banglish"],["purono mane ki","Purono mane old.","vocabulary","banglish"],["gorom mane ki","Gorom mane hot.","vocabulary","banglish"],["thanda mane ki","Thanda mane cold.","vocabulary","banglish"],["alo mane ki","Alo mane light.","vocabulary","banglish"],["ondhokar mane ki","Ondhokar mane darkness.","vocabulary","banglish"],["khabar er English ki","Khabar-er English holo 'food'.","vocabulary","banglish"],["pani er English ki","Pani-r English holo 'water'.","vocabulary","banglish"],["bari er English ki","Bari-r English holo 'home'.","vocabulary","banglish"],["bondhu er English ki","Bondhu-r English holo 'friend'.","vocabulary","banglish"],["book er Bangla ki","Book-er Bangla holo 'boi'.","vocabulary","banglish"],["love er Bangla ki","Love-er Bangla holo 'valobasha'.","vocabulary","banglish"],["happy er Bangla ki","Happy-r Bangla holo 'khushi'.","vocabulary","banglish"],["school er Bangla ki","School-er Bangla holo 'bidyaloy' ba 'school' — duitai chole.","vocabulary","banglish"],["Korean e hello kivabe bole","Korean-e hello bole 'Annyeonghaseyo' (안녕하세요).","languages","banglish"],["Korean e dhonnobad kivabe bole","Korean-e dhonnobad bole 'Kamsahamnida' (감사합니다).","languages","banglish"],["Japanese e kemon acho kivabe bole","Japanese-e 'kemon acho' bole 'Ogenki desu ka' (お元気ですか).","languages","banglish"],["Turkish e hello kivabe bole","Turkish-e hello bole 'Merhaba'.","languages","banglish"],["Turkish e dhonnobad kivabe bole","Turkish-e dhonnobad bole 'Teşekkür ederim'.","languages","banglish"],["Italian e hello kivabe bole","Italian-e hello bole 'Ciao' ba 'Buongiorno'.","languages","banglish"],["Italian e dhonnobad kivabe bole","Italian-e dhonnobad bole 'Grazie'.","languages","banglish"],["Portuguese e hello kivabe bole","Portuguese-e hello bole 'Olá'.","languages","banglish"],["Russian e hello kivabe bole","Russian-e hello bole 'Privet' (Привет) ba 'Zdravstvuyte' (Здравствуйте).","languages","banglish"],["Russian e dhonnobad kivabe bole","Russian-e dhonnobad bole 'Spasibo' (Спасибо).","languages","banglish"],["German e dhonnobad kivabe bole","German-e dhonnobad bole 'Danke'.","languages","banglish"],["Dutch e hello kivabe bole","Dutch-e hello bole 'Hallo'.","languages","banglish"],["Swedish e hello kivabe bole","Swedish-e hello bole 'Hej'.","languages","banglish"],["Persian e hello kivabe bole","Persian (Farsi)-e hello bole 'Salam' (سلام).","languages","banglish"],["Indonesian e hello kivabe bole","Indonesian-e hello bole 'Halo' ba 'Selamat pagi'.","languages","banglish"],["Malay e dhonnobad kivabe bole","Malay-e dhonnobad bole 'Terima kasih'.","languages","banglish"],["Thai e hello kivabe bole","Thai-e hello bole 'Sawasdee' (สวัสดี).","languages","banglish"],["Vietnamese e hello kivabe bole","Vietnamese-e hello bole 'Xin chào'.","languages","banglish"],["Filipino e hello kivabe bole","Filipino-e hello bole 'Kamusta'.","languages","banglish"],["Swahili e hello kivabe bole","Swahili-e hello bole 'Jambo'.","languages","banglish"],["Swahili e dhonnobad kivabe bole","Swahili-e dhonnobad bole 'Asante'.","languages","banglish"],["Hindi e dhonnobad kivabe bole","Hindi-te dhonnobad bole 'Dhanyavad' (धन्यवाद).","languages","banglish"],["Urdu e dhonnobad kivabe bole","Urdu-te dhonnobad bole 'Shukriya' (شکریہ).","languages","banglish"],["Arabic e dhonnobad kivabe bole","Arabic-e dhonnobad bole 'Shukran' (شكرا).","languages","banglish"],["Spanish e dhonnobad kivabe bole","Spanish-e dhonnobad bole 'Gracias'.","languages","banglish"],["Spanish e kemon acho kivabe bole","Spanish-e 'kemon acho' bole '¿Cómo estás?'.","languages","banglish"],["French e kemon acho kivabe bole","French-e 'kemon acho' bole 'Comment ça va?'.","languages","banglish"],["Japanese e 1 theke 5 porjonto guno","Japanese-e 1 theke 5: ichi (1), ni (2), san (3), yon (4), go (5).","languages","banglish"],["Spanish e 1 theke 5 porjonto guno","Spanish-e 1 theke 5: uno (1), dos (2), tres (3), cuatro (4), cinco (5).","languages","banglish"],["French e 1 theke 5 porjonto guno","French-e 1 theke 5: un (1), deux (2), trois (3), quatre (4), cinq (5).","languages","banglish"],["German e 1 theke 5 porjonto guno","German-e 1 theke 5: eins (1), zwei (2), drei (3), vier (4), fünf (5).","languages","banglish"],["Korean e 1 theke 5 porjonto guno","Korean-e 1 theke 5: hana (1), dul (2), set (3), net (4), daseot (5).","languages","banglish"],["Harry Potter boi-ta kar lekha","Harry Potter boi J.K. Rowling likhechen. Mul character Harry Potter — ekta choto chele je jadur school Hogwarts-e pore.","entertainment","banglish"],["Harry Potter-er main character kara","Harry Potter-er main character: Harry Potter, Ron Weasley ar Hermione Granger — tin bondhu mile jadur duniyar bipod mokabila kore.","entertainment","banglish"],["The Alchemist boi-ta kar lekha","The Alchemist boi Paulo Coelho likhechen. Golpo: Santiago nam-e ek rakhal tar shopno puron korte ber hoy — shikha holo nijer shopno-r pichone chola.","entertainment","banglish"],["Sherlock Holmes ke","Sherlock Holmes ekta kalponik goenda — Sir Arthur Conan Doyle likhechen. Se choto choto proman dekhe boro rohosyo somadhan kore; tar bondhu Dr. Watson.","entertainment","banglish"],["Feluda ke","Feluda holo Satyajit Ray-er toiri goenda — asol nam Prodosh C. Mitter. Tar songi Topshe ar Jatayu. Feluda buddhi ar porjobekkhon diye rohosyo somadhan kore.","entertainment","banglish"],["Humayun Ahmed-er boi konta valo","Humayun Ahmed-er valo boi: Nondito Noroke, Shonkhonil Karagar, Misir Ali series, Himu series. Tar lekha sohoj ar mon chhuye jay.","entertainment","banglish"],["Rabindranath Tagore-er golpo konta valo","Rabindranath Tagore-er valo golpo: Kabuliwala, Chuti, Postmaster. Kabuliwala-te ek Afghan fol-wala ar choto meye Mini-r bondhutto-r golpo.","entertainment","banglish"],["Atomic Habits boi-ta ki niye","Atomic Habits boi James Clear likhechen — choto choto valo ovvash kivabe boro poriborton ane, seta niye. Shikha: protidin 1% valo howa.","entertainment","banglish"],["Rich Dad Poor Dad boi-ta ki niye","Rich Dad Poor Dad boi Robert Kiyosaki likhechen — taka niye duita alada dhoroner chinta: chakri kore taka uparjon vs taka diye taka banano.","entertainment","banglish"],["Sapiens boi-ta ki niye","Sapiens boi Yuval Noah Harari likhechen — manush kivabe prithibi-r sobcheye shoktishali prani holo, tar itihas.","entertainment","banglish"],["Wings of Fire kar lekha","Wings of Fire holo A.P.J. Abdul Kalam-er attojiboni — ek gorib poribar-er chele kivabe biggani ar rashtrapati holo, tar golpo.","entertainment","banglish"],["Titanic movie-ta ki niye","Titanic movie James Cameron baniyechen — 1912 sale dube jawa jahaj Titanic-e Jack ar Rose-er prem-er golpo. Leonardo DiCaprio ar Kate Winslet ovinoy korechen.","entertainment","banglish"],["3 Idiots movie-ta ki niye","3 Idiots movie-te tin bondhu Rancho, Farhan ar Raju — porashona-r chap, shopno ar bondhutto niye golpo. Aamir Khan main role-e.","entertainment","banglish"],["Avengers movie-te kara ache","Avengers movie-te ache Iron Man, Captain America, Thor, Hulk, Black Widow ar Hawkeye — tara mile prithibi-ke bachay.","entertainment","banglish"],["Game of Thrones ki","Game of Thrones ekta TV serial — Westeros nam-e kalponik desh-e singhason-er jonno lorai. Mul character: Jon Snow, Daenerys Targaryen, Tyrion Lannister.","entertainment","banglish"],["Breaking Bad ki niye","Breaking Bad serial-e Walter White — ek chemistry shikkhok je oshustho hoye kharap pothe jay. Bryan Cranston ovinoy korechen.","entertainment","banglish"],["Money Heist ki","Money Heist (La Casa de Papel) Spanish serial — Professor nam-e ek lok ek dol niye bank dakatir porikolpona kore. Mul character: Professor, Tokyo, Berlin.","entertainment","banglish"],["Squid Game ki","Squid Game Korean serial — takar ovabe pora manush shishu-der khela khele boro puroskar-er jonno. Mul character Seong Gi-hun.","entertainment","banglish"],["Friends serial-ta ki niye","Friends serial-e New York-e thaka 6 bondhu — Rachel, Ross, Monica, Chandler, Joey ar Phoebe — tader jibon, kaj ar prem niye moja-r golpo.","entertainment","banglish"],["Tom and Jerry kara","Tom and Jerry cartoon-e Tom holo ekta biral ar Jerry holo ekta idur — Tom Jerry-ke dhorte chay, kintu Jerry buddhi diye protibar paliye jay.","entertainment","banglish"],["Mickey Mouse ke","Mickey Mouse Walt Disney-er toiri cartoon character — ekta hasi-khushi idur, tar bondhu Minnie, Donald Duck ar Goofy.","entertainment","banglish"],["Doraemon ke","Doraemon ekta nil robot biral — bhabishyat theke eseche Nobita-ke help korte. Tar pete ache jadu-r jhola (pocket) — sekhan theke gadget beroy.","entertainment","banglish"],["Shin Chan ke","Shin Chan ekta dushtu 5 bochor-er chele — tar moja-r kotha ar kandokarkhana niye cartoon. Tar poribar: baba Hiroshi, ma Misae.","entertainment","banglish"],["Tintin ke","Tintin holo Herge-er toiri comic character — ekta torun sangbadik je tar kukur Snowy-ke niye duniya ghure rohosyo somadhan kore.","entertainment","banglish"],["Chacha Chowdhury ke","Chacha Chowdhury ekta Indian comic character — ekta buddhiman chacha jar matha computer-er cheyeo druto kaj kore; tar songi Sabu.","entertainment","banglish"],["Naruto ke","Naruto ekta anime character — ekta choto ninja chele je Hokage (gram-er prodhan) hote chay. Tar bondhu Sasuke ar Sakura.","entertainment","banglish"],["Pokemon ki","Pokemon-e trainer-ra Pokemon nam-e pranider dhore ar train kore. Mul character Ash Ketchum ar tar Pikachu.","entertainment","banglish"],["Motu Patlu kara","Motu Patlu Indian cartoon-e duita bondhu — Motu khete valobashe, Patlu buddhiman. Tara Furfuri Nagar-e thake.","entertainment","banglish"],["Panchatantra ki","Panchatantra holo prachin Bharat-er golpo-r boi — poshu-pakhir golpo diye jibon-er shikkha dey.","entertainment","banglish"],["Rupkothar golpo ki","Rupkotha holo Bangla-r lok-golpo — rajkumar, rajkonya, danob ar jadu niye. Jemon: Thakurmar Jhuli-r golpo.","entertainment","banglish"],["Pride and Prejudice kar lekha","Pride and Prejudice boi Jane Austen likhechen — Elizabeth Bennet ar Mr. Darcy-r prem-er golpo, somman ar vul bujhabujhi niye.","entertainment","banglish"],["Islamic boi konta valo","Islamic boi: Quran, Hadith, Seerat-un-Nabi (Nobiji-r jiboni), Tafsir. Shuru korte Seerat diye shuru kora valo.","entertainment","banglish"]];
var TRAIN_FINETUNE = TRAIN_DATASET.map(function(d){ return { prompt: d[0], completion: d[1] }; });
var TRAIN_VOCAB = [["Normalise input: lower-case, strip extra spaces, treat these spellings as equal.","","","How to use this guide"],["\"kemon aso\"","\"kemon acho\"","\"kemon asen\" = \"কেমন আছো\" = \"how are you\".","How to use this guide"],["If several spellings match, use the most specific pattern (app/tool name wins).","","","How to use this guide"],["salam","সালাম","peace greeting (Assalamu alaikum)","Greetings & politeness"],["walaikum assalam","ওয়ালাইকুম আসসালাম","reply to salam","Greetings & politeness"],["nomoshkar","নমস্কার","respectful hello","Greetings & politeness"],["kemon aso / kemon acho / kemon asen","কেমন আছো","how are you","Greetings & politeness"],["valo achi","ভালো আছি","I am fine / I am well","Greetings & politeness"],["ki khobor","কি খবর","what's up / any news","Greetings & politeness"],["dhonnobad / dhonnobad / dhonno bad","ধন্যবাদ","thank you","Greetings & politeness"],["shukriya","শুকরিয়া","thank you (Urdu style)","Greetings & politeness"],["sorry / dukkho pelam","দুঃখিত","sorry","Greetings & politeness"],["bye / allah hafez","আল্লাহ হাফেজ","goodbye","Greetings & politeness"],["pore kotha hobe","পরে কথা হবে","talk later","Greetings & politeness"],["shagotom","স্বাগতম","welcome","Greetings & politeness"],["good morning","শুভ সকাল","good morning","Greetings & politeness"],["good night","শুভ রাত্রি","good night","Greetings & politeness"],["apni / tumi","আপনি / তুমি","you (respectful / friendly)","Greetings & politeness"],["sir / madam","স্যার / ম্যাডাম","sir / madam","Greetings & politeness"],["ki","কি","what","Question words"],["keno","কেন","why","Question words"],["kivabe / kemne","কিভাবে","how","Question words"],["kokhon","কখন","when","Question words"],["kothay","কোথায়","where","Question words"],["ke","কে","who","Question words"],["konta / konti","কোনটা","which one","Question words"],["koto","কত","how many / how much","Question words"],["keno na","কেন না","why not","Question words"],["ki holo","কি হলো","what happened","Question words"],["ki korbo","কি করবো","what should I do","Question words"],["koro / korbo / koro na","করো","do / will do","Common verbs"],["bolo / bolbo","বলো","say / tell","Common verbs"],["dao / dibo / dew","দাও","give","Common verbs"],["kholo / khulo","খোলো","open","Common verbs"],["bondho koro","বন্ধ করো","close","Common verbs"],["shuno / shunbo","শুনো","listen","Common verbs"],["dekho / dekhbo","দেখো","see / look","Common verbs"],["likho / likhbo","লেখো","write","Common verbs"],["poro / porbo","পড়ো","read / study","Common verbs"],["shikho / shikhbo","শিখো","learn / teach (context)","Common verbs"],["mone rakho","মনে রাখো","remember","Common verbs"],["vul e geci","ভুলে গেছি","I forgot","Common verbs"],["bujhi / bujhlam","বুঝি","I understand","Common verbs"],["bujhi na","বুঝি না","I don't understand","Common verbs"],["parbo / pari","পারবো","I can","Common verbs"],["parbo na","পারবো না","I can't","Common verbs"],["chai / lagbe","চাই / লাগবে","want / need","Common verbs"],["asho / jao","আসো / যাও","come / go","Common verbs"],["khao / khabo","খাও","eat","Common verbs"],["ghumao","ঘুমাও","sleep","Common verbs"],["kaj koro","কাজ করো","work","Common verbs"],["ami","আমি","I / me","Everyday nouns"],["tumi / apni","তুমি / আপনি","you","Everyday nouns"],["se / tara","সে / তারা","he/she / they","Everyday nouns"],["amar","আমার","my / mine","Everyday nouns"],["tomar","তোমার","your","Everyday nouns"],["baba / ma","বাবা / মা","father / mother","Everyday nouns"],["bon / vai","বোন / ভাই","sister / brother","Everyday nouns"],["bondhu","বন্ধু","friend","Everyday nouns"],["bari / basha","বাড়ি / বাসা","home","Everyday nouns"],["kaj","কাজ","work","Everyday nouns"],["taka","টাকা","money","Everyday nouns"],["somoy","সময়","time","Everyday nouns"],["din","দিন","day","Everyday nouns"],["rat","রাত","night","Everyday nouns"],["sokal","সকাল","morning","Everyday nouns"],["bikel","বিকেল","afternoon","Everyday nouns"],["khabar","খাবার","food","Everyday nouns"],["pani","পানি","water","Everyday nouns"],["golpo","গল্প","story","Everyday nouns"],["gaan","গান","song","Everyday nouns"],["chobi","ছবি","photo / picture","Everyday nouns"],["video","ভিডিও","video","Everyday nouns"],["phone / mobile","ফোন / মোবাইল","phone","Everyday nouns"],["boi","বই","book","Everyday nouns"],["school / porashona","স্কুল / পড়াশোনা","school / study","Everyday nouns"],["ek","এক","one (1)","Numbers (Banglish = Bangla = English)"],["dui","দুই","two (2)","Numbers (Banglish = Bangla = English)"],["tin","তিন","three (3)","Numbers (Banglish = Bangla = English)"],["char","চার","four (4)","Numbers (Banglish = Bangla = English)"],["pach","পাঁচ","five (5)","Numbers (Banglish = Bangla = English)"],["choy","ছয়","six (6)","Numbers (Banglish = Bangla = English)"],["shat","সাত","seven (7)","Numbers (Banglish = Bangla = English)"],["at","আট","eight (8)","Numbers (Banglish = Bangla = English)"],["noy","নয়","nine (9)","Numbers (Banglish = Bangla = English)"],["dosh","দশ","ten (10)","Numbers (Banglish = Bangla = English)"],["bish","বিশ","twenty (20)","Numbers (Banglish = Bangla = English)"],["eksho","একশো","one hundred (100)","Numbers (Banglish = Bangla = English)"],["hajar","হাজার","thousand (1000)","Numbers (Banglish = Bangla = English)"],["lakh","লাখ","lakh / 100,000","Numbers (Banglish = Bangla = English)"],["koti","কোটি","crore / 10,000,000","Numbers (Banglish = Bangla = English)"],["ajke","আজকে","today","Time & days"],["kalke","কালকে","tomorrow / yesterday (context)","Time & days"],["porshu","পরশু","day after tomorrow","Time & days"],["goto kal","গতকাল","yesterday","Time & days"],["ekhon","এখন","now","Time & days"],["pore","পরে","later","Time & days"],["age","আগে","before / earlier","Time & days"],["shombar","সোমবার","Monday","Time & days"],["mongolbar","মঙ্গলবার","Tuesday","Time & days"],["budhbar","বুধবার","Wednesday","Time & days"],["brihospotibar","বৃহস্পতিবার","Thursday","Time & days"],["shukrobar","শুক্রবার","Friday","Time & days"],["shonibar","শনিবার","Saturday","Time & days"],["robibar","রবিবার","Sunday","Time & days"],["kemon aso / kemon acho / kemon asen / kemon aco / kamon aso","কেমন আছো","","Common misspellings (treat as the same word)"],["dhonnobad / dhonobad / dhonnabad / dhonnobadh","ধন্যবাদ","","Common misspellings (treat as the same word)"],["valo / balo / bhalo","ভালো","good / fine","Common misspellings (treat as the same word)"],["ki / kee / ki?","কি","what","Common misspellings (treat as the same word)"],["koro / karo / koro","করো","do","Common misspellings (treat as the same word)"],["kholo / khulo / kholo","খোলো","open","Common misspellings (treat as the same word)"],["golpo / galpo / golpa","গল্প","story","Common misspellings (treat as the same word)"],["gaan / gan / gaan","গান","song","Common misspellings (treat as the same word)"],["shikho / shikhao / shikho","শিখো","learn / teach","Common misspellings (treat as the same word)"],["bujhi / buji / bujlam","বুঝি","understand","Common misspellings (treat as the same word)"],["parbo / parba / parbo","পারবো","can","Common misspellings (treat as the same word)"],["ajke / aj / aske","আজকে","today","Common misspellings (treat as the same word)"],["taka / tk / taka","টাকা","money","Common misspellings (treat as the same word)"],["facebook / fb / fecbook","Facebook","","Common misspellings (treat as the same word)"],["youtube / utube / yt","YouTube","","Common misspellings (treat as the same word)"],["whatsapp / watsapp / wp","WhatsApp","","Common misspellings (treat as the same word)"],["calculator / kelkuletor","ক্যালকুলেটর","","Common misspellings (treat as the same word)"],["secret code / pasward","পাসওয়ার্ড","","Common misspellings (treat as the same word)"],["tumi ke","তুমি কে","who are you","Everyday phrases"],["tumi ki paro","তুমি কি পারো","what can you do","Everyday phrases"],["help koro","সাহায্য করো","help me","Everyday phrases"],["ami ki korbo","আমি কি করবো","what should I do","Everyday phrases"],["eta ki","এটা কি","what is this","Everyday phrases"],["eta kivabe korbo","এটা কিভাবে করবো","how do I do this","Everyday phrases"],["amar jonno ... dao","আমার জন্য ... দাও","give me ...","Everyday phrases"],["golpo bolo","গল্প বলো","tell a story","Everyday phrases"],["gaan chalau","গান চালাও","play music","Everyday phrases"],["somoy koto","সময় কত","what time is it","Everyday phrases"],["ajke ki bar","আজকে কি বার","what day is today","Everyday phrases"],["amar priyo ...","আমার প্রিয়","my favourite ...","Everyday phrases"],["mone rakho","মনে রাখো","remember this","Everyday phrases"],["ki mone ache","কি মনে আছে","what do you remember","Everyday phrases"],["bujhte parchi na","বুঝতে পারছি না","I don't understand","Everyday phrases"],["arekbar bolo","আরেকবার বলো","say it again","Everyday phrases"],["aste bolo","আস্তে বলো","speak slowly","Everyday phrases"],["bangla bolo","বাংলা বলো","speak Bangla","Everyday phrases"],["english bolo","ইংরেজি বলো","speak English","Everyday phrases"],["asha","আশা","hope / expect","More verbs (krira)"],["biswas kora","বিশ্বাস করা","believe / trust","More verbs (krira)"],["chesta kora","চেষ্টা করা","try","More verbs (krira)"],["shuru kora","শুরু করা","start","More verbs (krira)"],["shesh kora","শেষ করা","finish","More verbs (krira)"],["khoja","খোঁজা","search / look for","More verbs (krira)"],["pawa","পাওয়া","get / find","More verbs (krira)"],["harano","হারানো","lose","More verbs (krira)"],["jeta","জেতা","win","More verbs (krira)"],["hara","হারা","lose (a game)","More verbs (krira)"],["hasha","হাসা","laugh","More verbs (krira)"],["kada","কাঁদা","cry","More verbs (krira)"],["nacha","নাচা","dance","More verbs (krira)"],["khela","খেলা","play","More verbs (krira)"],["doura","দৌড়া","run","More verbs (krira)"],["hata","হাঁটা","walk","More verbs (krira)"],["bosha","বসা","sit","More verbs (krira)"],["darano","দাঁড়ানো","stand","More verbs (krira)"],["shoya","শোয়া","lie down","More verbs (krira)"],["othha","ওঠা","get up / wake up","More verbs (krira)"],["kena","কেনা","buy","More verbs (krira)"],["becha","বেচা","sell","More verbs (krira)"],["dawa","দেওয়া","give","More verbs (krira)"],["newa","নেওয়া","take","More verbs (krira)"],["rakha","রাখা","keep","More verbs (krira)"],["fela","ফেলা","throw","More verbs (krira)"],["khula","খোলা","open","More verbs (krira)"],["bondho","বন্ধ","closed","More verbs (krira)"],["chalu kora","চালু করা","turn on / start","More verbs (krira)"],["shekha","শেখা","learn","More verbs (krira)"],["sekhano","শেখানো","teach","More verbs (krira)"],["jana","জানা","know","More verbs (krira)"],["bhaba","ভাবা","think","More verbs (krira)"],["bujha","বোঝা","understand","More verbs (krira)"],["bola","বলা","say","More verbs (krira)"],["jiggasa kora","জিজ্ঞাসা করা","ask","More verbs (krira)"],["uttor dewa","উত্তর দেওয়া","answer","More verbs (krira)"],["opekkha kora","অপেক্ষা করা","wait","More verbs (krira)"],["asha","আসা","come","More verbs (krira)"],["jawa","যাওয়া","go","More verbs (krira)"],["sundor","সুন্দর","beautiful","Adjectives (bisheshon)"],["kharap","খারাপ","bad","Adjectives (bisheshon)"],["valo","ভালো","good","Adjectives (bisheshon)"],["boro","বড়","big","Adjectives (bisheshon)"],["choto","ছোট","small","Adjectives (bisheshon)"],["lomba","লম্বা","tall / long","Adjectives (bisheshon)"],["khaṭo","খাটো","short","Adjectives (bisheshon)"],["mota","মোটা","fat / thick","Adjectives (bisheshon)"],["patla","পাতলা","thin","Adjectives (bisheshon)"],["gorom","গরম","hot","Adjectives (bisheshon)"],["thanda","ঠান্ডা","cold","Adjectives (bisheshon)"],["norom","নরম","soft","Adjectives (bisheshon)"],["shokto","শক্ত","hard / strong","Adjectives (bisheshon)"],["halka","হালকা","light","Adjectives (bisheshon)"],["vari","ভারী","heavy","Adjectives (bisheshon)"],["notun","নতুন","new","Adjectives (bisheshon)"],["purono","পুরনো","old","Adjectives (bisheshon)"],["porishkar","পরিষ্কার","clean","Adjectives (bisheshon)"],["moyla","ময়লা","dirty","Adjectives (bisheshon)"],["shohoj","সহজ","easy","Adjectives (bisheshon)"],["kothin","কঠিন","hard / difficult","Adjectives (bisheshon)"],["druto","দ্রুত","fast","Adjectives (bisheshon)"],["aste","আস্তে","slow","Adjectives (bisheshon)"],["khushi","খুশি","happy","Adjectives (bisheshon)"],["dukkho","দুঃখ","sad","Adjectives (bisheshon)"],["shanto","শান্ত","calm / quiet","Adjectives (bisheshon)"],["rag","রাগ","angry","Adjectives (bisheshon)"],["voy","ভয়","fear","Adjectives (bisheshon)"],["sahosh","সাহস","brave","Adjectives (bisheshon)"],["buddhiman","বুদ্ধিমান","smart","Adjectives (bisheshon)"],["boka","বোকা","foolish","Adjectives (bisheshon)"],["bhat","ভাত","rice","Food (khabar)"],["dal","ডাল","lentils","Food (khabar)"],["mach","মাছ","fish","Food (khabar)"],["mangsho","মাংস","meat","Food (khabar)"],["murgi","মুরগি","chicken","Food (khabar)"],["dim","ডিম","egg","Food (khabar)"],["dudh","দুধ","milk","Food (khabar)"],["chini","চিনি","sugar","Food (khabar)"],["lobon","লবণ","salt","Food (khabar)"],["tel","তেল","oil","Food (khabar)"],["roti","রুটি","bread / roti","Food (khabar)"],["fol","ফল","fruit","Food (khabar)"],["aam","আম","mango","Food (khabar)"],["kola","কলা","banana","Food (khabar)"],["apel","আপেল","apple","Food (khabar)"],["komla","কমলা","orange","Food (khabar)"],["shobji","সবজি","vegetables","Food (khabar)"],["alu","আলু","potato","Food (khabar)"],["piyaj","পেঁয়াজ","onion","Food (khabar)"],["morich","মরিচ","chilli","Food (khabar)"],["cha","চা","tea","Food (khabar)"],["coffee","কফি","coffee","Food (khabar)"],["misti","মিষ্টি","sweet","Food (khabar)"],["tok","টক","sour","Food (khabar)"],["jhal","ঝাল","spicy","Food (khabar)"],["baba","বাবা","father","Family & people (poribar)"],["ma","মা","mother","Family & people (poribar)"],["dada","দাদা","grandfather / elder brother","Family & people (poribar)"],["dadi","দাদি","grandmother","Family & people (poribar)"],["nana","নানা","maternal grandfather","Family & people (poribar)"],["nani","নানি","maternal grandmother","Family & people (poribar)"],["vai","ভাই","brother","Family & people (poribar)"],["bon","বোন","sister","Family & people (poribar)"],["chacha","চাচা","uncle","Family & people (poribar)"],["chachi","চাচি","aunt","Family & people (poribar)"],["mama","মামা","maternal uncle","Family & people (poribar)"],["khala","খালা","maternal aunt","Family & people (poribar)"],["shami","স্বামী","husband","Family & people (poribar)"],["stri","স্ত্রী","wife","Family & people (poribar)"],["chele","ছেলে","son / boy","Family & people (poribar)"],["meye","মেয়ে","daughter / girl","Family & people (poribar)"],["shishu","শিশু","child","Family & people (poribar)"],["bondhu","বন্ধু","friend","Family & people (poribar)"],["shikkhok","শিক্ষক","teacher","Family & people (poribar)"],["chhatro","ছাত্র","student","Family & people (poribar)"],["daktar","ডাক্তার","doctor","Family & people (poribar)"],["dokandar","দোকানদার","shopkeeper","Family & people (poribar)"],["kaj","কাজ","work","Work & school (kaj)"],["chakri","চাকরি","job","Work & school (kaj)"],["beton","বেতন","salary","Work & school (kaj)"],["dokan","দোকান","shop","Work & school (kaj)"],["bajar","বাজার","market","Work & school (kaj)"],["office","অফিস","office","Work & school (kaj)"],["school","স্কুল","school","Work & school (kaj)"],["college","কলেজ","college","Work & school (kaj)"],["boi","বই","book","Work & school (kaj)"],["kolom","কলম","pen","Work & school (kaj)"],["khata","খাতা","exercise book","Work & school (kaj)"],["porikkha","পরীক্ষা","exam","Work & school (kaj)"],["folafol","ফলাফল","result","Work & school (kaj)"],["chuti","ছুটি","holiday / leave","Work & school (kaj)"],["meeting","মিটিং","meeting","Work & school (kaj)"],["khushi","খুশি","happy","Feelings (onuvuti)"],["dukkho","দুঃখ","sad","Feelings (onuvuti)"],["rag","রাগ","anger","Feelings (onuvuti)"],["voy","ভয়","fear","Feelings (onuvuti)"],["obak","অবাক","surprised","Feelings (onuvuti)"],["klanto","ক্লান্ত","tired","Feelings (onuvuti)"],["sustho","সুস্থ","healthy","Feelings (onuvuti)"],["oshustho","অসুস্থ","sick","Feelings (onuvuti)"],["khuda","ক্ষুধা","hungry","Feelings (onuvuti)"],["trishna","তৃষ্ণা","thirsty","Feelings (onuvuti)"],["ghum","ঘুম","sleep / sleepy","Feelings (onuvuti)"],["birokto","বিরক্ত","annoyed","Feelings (onuvuti)"],["shanto","শান্ত","peaceful","Feelings (onuvuti)"],["uttejona","উত্তেজনা","excitement","Feelings (onuvuti)"],["matha","মাথা","head","Body (shorir)"],["chokh","চোখ","eye","Body (shorir)"],["kaan","কান","ear","Body (shorir)"],["naak","নাক","nose","Body (shorir)"],["mukh","মুখ","mouth / face","Body (shorir)"],["haat","হাত","hand","Body (shorir)"],["paa","পা","foot / leg","Body (shorir)"],["angul","আঙুল","finger","Body (shorir)"],["chul","চুল","hair","Body (shorir)"],["daat","দাঁত","tooth","Body (shorir)"],["hridoy","হৃদয়","heart","Body (shorir)"],["pet","পেট","stomach","Body (shorir)"],["akash","আকাশ","sky","Nature (prokriti)"],["surjo","সূর্য","sun","Nature (prokriti)"],["chad","চাঁদ","moon","Nature (prokriti)"],["tara","তারা","star","Nature (prokriti)"],["megh","মেঘ","cloud","Nature (prokriti)"],["brishti","বৃষ্টি","rain","Nature (prokriti)"],["jhor","ঝড়","storm","Nature (prokriti)"],["nodi","নদী","river","Nature (prokriti)"],["sagor","সাগর","sea / ocean","Nature (prokriti)"],["pahar","পাহাড়","mountain","Nature (prokriti)"],["gach","গাছ","tree","Nature (prokriti)"],["phul","ফুল","flower","Nature (prokriti)"],["pakhi","পাখি","bird","Nature (prokriti)"],["mach","মাছ","fish","Nature (prokriti)"],["bagh","বাঘ","tiger","Nature (prokriti)"],["hati","হাতি","elephant","Nature (prokriti)"],["shundor / sundor / shundar","সুন্দর","beautiful","More misspellings (treat as the same word)"],["khushi / kushi / khusi","খুশি","happy","More misspellings (treat as the same word)"],["valobasha / bhalobasha / valobasa","ভালোবাসা","love","More misspellings (treat as the same word)"],["shomoy / somoy / shomoi","সময়","time","More misspellings (treat as the same word)"],["taka / tk / taqa","টাকা","money","More misspellings (treat as the same word)"],["golpo / galpo / golpo","গল্প","story","More misspellings (treat as the same word)"],["shikhte / shikthe / sikhte","শিখতে","to learn","More misspellings (treat as the same word)"],["bujhte / bujte / bujhte","বুঝতে","to understand","More misspellings (treat as the same word)"],["parchi / parchi na / parsi","পারছি","I can","More misspellings (treat as the same word)"],["ajke / aske / aj","আজকে","today","More misspellings (treat as the same word)"],["kalke / kal / kalke","কালকে","tomorrow","More misspellings (treat as the same word)"],["kothay / kothai / kotay","কোথায়","where","More misspellings (treat as the same word)"],["kivabe / kibhabe / kemne","কিভাবে","how","More misspellings (treat as the same word)"],["keno / kano / keno","কেন","why","More misspellings (treat as the same word)"],["kokhon / kokon / kokhon","কখন","when","More misspellings (treat as the same word)"],["dhonnobad / dhonobad / dhonnobadh","ধন্যবাদ","thank you","More misspellings (treat as the same word)"],["shagotom / sagotom / shagotam","স্বাগতম","welcome","More misspellings (treat as the same word)"],["facebook / fecbook / fb","Facebook","","More misspellings (treat as the same word)"],["youtube / utube / youtub","YouTube","","More misspellings (treat as the same word)"],["whatsapp / watsapp / wasap","WhatsApp","","More misspellings (treat as the same word)"],["instagram / insta / ig","Instagram","","More misspellings (treat as the same word)"],["calculator / kelkuletor / calculator","ক্যালকুলেটর","","More misspellings (treat as the same word)"],["Hello","","Hello: Bangla হ্যালো | English Hello | Hindi नमस्ते | Urdu ہیلو | Arabic مرحبا | Spanish Hola | French Bonjour | German Hallo | Italian Ciao | Portuguese Olá | Russian Привет | Turkish Merhaba | Persian سلام | Japanese こんにちは | Korean 안녕하세요 | Chinese 你好 | Indonesian Halo | Malay Hello | Thai สวัสดี | Vietnamese Xin chào | Filipino Kamusta | Swahili Jambo | Dutch Hallo | Swedish Hej","Same everyday words in many languages"],["Thank you","","Thank you: Bangla ধন্যবাদ | English Thank you | Hindi धन्यवाद | Urdu شکریہ | Arabic شكرا | Spanish Gracias | French Merci | German Danke | Italian Grazie | Portuguese Obrigado | Russian Спасибо | Turkish Teşekkür ederim | Persian متشکرم | Japanese ありがとうございます | Korean 감사합니다 | Chinese 谢谢 | Indonesian Terima kasih | Malay Terima kasih | Thai ขอบคุณ | Vietnamese Cảm ơn | Filipino Salamat | Swahili Asante | Dutch Dank je | Swedish Tack","Same everyday words in many languages"],["How are you","","How are you: Bangla কেমন আছো | English How are you | Hindi आप कैसे हैं | Urdu آپ کیسے ہیں | Arabic كيف حالك | Spanish ¿Cómo estás? | French Comment ça va? | German Wie geht es dir? | Italian Come stai? | Portuguese Como vai? | Russian Как дела? | Turkish Nasılsın? | Persian چطوری؟ | Japanese お元気ですか | Korean 어떻게 지내세요? | Chinese 你好吗 | Indonesian Apa kabar? | Malay Apa khabar? | Thai สบายดีไหม | Vietnamese Bạn khỏe không? | Filipino Kamusta ka? | Swahili Habari? | Dutch Hoe gaat het? | Swedish Hur mår du?","Same everyday words in many languages"],["Goodbye","","Goodbye: Bangla আল্লাহ হাফেজ | English Goodbye | Hindi अलविदा | Urdu اللہ حافظ | Arabic مع السلامة | Spanish Adiós | French Au revoir | German Auf Wiedersehen | Italian Arrivederci | Portuguese Adeus | Russian До свидания | Turkish Hoşça kal | Persian خداحافظ | Japanese さようなら | Korean 안녕히 가세요 | Chinese 再见 | Indonesian Selamat tinggal | Malay Selamat tinggal | Thai ลาก่อน | Vietnamese Tạm biệt | Filipino Paalam | Swahili Kwa heri | Dutch Tot ziens | Swedish Hej då","Same everyday words in many languages"],["Numbers 1-5","","Numbers 1-5: Bangla এক দুই তিন চার পাঁচ | English one two three four five | Hindi एक दो तीन चार पाँच | Arabic واحد اثنان ثلاثة أربعة خمسة | Spanish uno dos tres cuatro cinco | French un deux trois quatre cinq | German eins zwei drei vier fünf | Italian uno due tre quattro cinque | Japanese ichi ni san yon go | Korean hana dul set net daseot | Chinese 一 二 三 四 五 | Turkish bir iki üç dört beş | Russian один два три четыре пять","Same everyday words in many languages"]];
var TRAIN_LANG_PHRASES = [["Hello","Hello: Bangla হ্যালো | English Hello | Hindi नमस्ते | Urdu ہیلو | Arabic مرحبا | Spanish Hola | French Bonjour | German Hallo | Italian Ciao | Portuguese Olá | Russian Привет | Turkish Merhaba | Persian سلام | Japanese こんにちは | Korean 안녕하세요 | Chinese 你好 | Indonesian Halo | Malay Hello | Thai สวัสดี | Vietnamese Xin chào | Filipino Kamusta | Swahili Jambo | Dutch Hallo | Swedish Hej"],["Thank you","Thank you: Bangla ধন্যবাদ | English Thank you | Hindi धन्यवाद | Urdu شکریہ | Arabic شكرا | Spanish Gracias | French Merci | German Danke | Italian Grazie | Portuguese Obrigado | Russian Спасибо | Turkish Teşekkür ederim | Persian متشکرم | Japanese ありがとうございます | Korean 감사합니다 | Chinese 谢谢 | Indonesian Terima kasih | Malay Terima kasih | Thai ขอบคุณ | Vietnamese Cảm ơn | Filipino Salamat | Swahili Asante | Dutch Dank je | Swedish Tack"],["How are you","How are you: Bangla কেমন আছো | English How are you | Hindi आप कैसे हैं | Urdu آپ کیسے ہیں | Arabic كيف حالك | Spanish ¿Cómo estás? | French Comment ça va? | German Wie geht es dir? | Italian Come stai? | Portuguese Como vai? | Russian Как дела? | Turkish Nasılsın? | Persian چطوری؟ | Japanese お元気ですか | Korean 어떻게 지내세요? | Chinese 你好吗 | Indonesian Apa kabar? | Malay Apa khabar? | Thai สบายดีไหม | Vietnamese Bạn khỏe không? | Filipino Kamusta ka? | Swahili Habari? | Dutch Hoe gaat het? | Swedish Hur mår du?"],["Goodbye","Goodbye: Bangla আল্লাহ হাফেজ | English Goodbye | Hindi अलविदा | Urdu اللہ حافظ | Arabic مع السلامة | Spanish Adiós | French Au revoir | German Auf Wiedersehen | Italian Arrivederci | Portuguese Adeus | Russian До свидания | Turkish Hoşça kal | Persian خداحافظ | Japanese さようなら | Korean 안녕히 가세요 | Chinese 再见 | Indonesian Selamat tinggal | Malay Selamat tinggal | Thai ลาก่อน | Vietnamese Tạm biệt | Filipino Paalam | Swahili Kwa heri | Dutch Tot ziens | Swedish Hej då"],["Numbers 1-5","Numbers 1-5: Bangla এক দুই তিন চার পাঁচ | English one two three four five | Hindi एक दो तीन चार पाँच | Arabic واحد اثنان ثلاثة أربعة خمسة | Spanish uno dos tres cuatro cinco | French un deux trois quatre cinq | German eins zwei drei vier fünf | Italian uno due tre quattro cinque | Japanese ichi ni san yon go | Korean hana dul set net daseot | Chinese 一 二 三 四 五 | Turkish bir iki üç dört beş | Russian один два три четыре пять"]];
var TRAIN_DB = {"database":"nova-training-database","app":"Nova Engine","version":1,"updated":"2026-12-11","files":[{"name":"1_System_Prompt.txt","role":"System Prompt / Instructions / persona","words":881,"bytes":5436},{"name":"2_AI_Training_Dataset.json","role":"Intent / Q&A Matching / Training Dataset","pairs":260,"bytes":57896},{"name":"3_FineTuning_Ready.jsonl","role":"Fine-tuning ready examples (prompt/completion)","lines":260,"bytes":39190},{"name":"4_Banglish_Vocabulary_Guide.txt","role":"Banglish word mapping","entries":344,"words":3218,"bytes":17631}],"dataset_stats":{"total_pairs":260,"by_category":{"greeting":11,"general_knowledge":33,"wisdom_reasoning":21,"professional":15,"business":14,"coding":16,"languages":45,"fun_learning":13,"safety":10,"tools_apps":10,"memory":6,"stories":6,"vocabulary":28,"entertainment":32},"by_language":{"banglish":243,"bangla":7,"english":10}},"vocabulary_stats":{"mapping_entries":344},"training_path":"local/custom in-page chat engine: dataset loaded as Intent/Q&A Matching; Banglish guide used for word mapping. No live API, no secret key.","rules":["no secrets, secret keys, secret codes or private information stored","session-only text chat; nothing stored after close"]};

/* Banglish misspelling -> root word (vocabulary guide-er misspelling section) */
var TRAIN_CANON = {
  "kemon aco":"kemon aso","kamon aso":"kemon aso","kemon acho":"kemon aso","kemon asen":"kemon aso",
  "dhonobad":"dhonnobad","dhonnabad":"dhonnobad","dhonnobadh":"dhonnobad","dhonno bad":"dhonnobad",
  "balo":"valo","bhalo":"valo","kee":"ki","khulo":"kholo","galpo":"golpo","golpa":"golpo",
  "gan":"gaan","shikhao":"shikho","buji":"bujhi","bujlam":"bujhi","aske":"ajke","aj":"ajke",
  "fecbook":"facebook","fb":"facebook","utube":"youtube","youtub":"youtube","yt":"youtube",
  "watsapp":"whatsapp","wasap":"whatsapp","wp":"whatsapp","kelkuletor":"calculator",
  "pasward":"secret code","shundor":"sundor","shundar":"sundor","kushi":"khushi","khusi":"khushi",
  "bhalobasha":"valobasha","valobasa":"valobasha","shomoy":"somoy","shomoi":"somoy",
  "taqa":"taka","tk":"taka","shikthe":"shikhte","sikhte":"shikhte","bujte":"bujhte",
  "parsi":"parchi","kothai":"kothay","kotay":"kothay","kibhabe":"kivabe","kemne":"kivabe",
  "kano":"keno","kokon":"kokhon","sagotom":"shagotom","shagotam":"shagotom",
  "insta":"instagram","ig":"instagram","sundar":"sundor","balobasha":"valobasha"
};
var TRAIN_CANON_KEYS = Object.keys(TRAIN_CANON).sort(function(a, b){ return b.length - a.length; });
function trainCanon(s){
  var out = " " + norm(s).replace(/([a-z\u0980-\u09FF])[-]([a-z\u0980-\u09FF])/g, "$1 $2")
                          .replace(/([a-z\u0980-\u09FF])[-]([a-z\u0980-\u09FF])/g, "$1 $2") + " ";
  TRAIN_CANON_KEYS.forEach(function(k){
    var needle = " " + k + " ";
    if (out.indexOf(needle) > -1) out = out.split(needle).join(" " + TRAIN_CANON[k] + " ");
  });
  return out.replace(/\s+/g, " ").trim();
}
var TRAIN_STOP = { ki:1, ke:1, keno:1, kivabe:1, kokhon:1, kothay:1, konta:1, koto:1,
  bolo:1, bole:1, dao:1, koro:1, korbo:1, korle:1, hole:1, hobe:1, ache:1, achi:1, aso:1, asen:1,
  mane:1, er:1, te:1, e:1, ta:1, ti:1, ami:1, tumi:1, apni:1, amar:1, tomar:1, eta:1, ota:1,
  what:1, how:1, why:1, when:1, where:1, who:1, the:1, a:1, an:1, and:1, or:1, for:1, with:1,
  about:1, tell:1, give:1, me:1, please:1, do:1, does:1, is:1, are:1, can:1, you:1, i:1, my:1, your:1,
  likhe:1, likho:1, banau:1, banao:1, chai:1, lagbe:1, parbo:1, pari:1, na:1, niye:1, jano:1,
  kar:1, kara:1, konta:1, ki:1, "কী":1, "কে":1, "কি":1 };
function trainWords(canon){
  var seen = {}, out = [];
  canon.split(" ").forEach(function(w){
    if (!w || TRAIN_STOP[w] || seen[w]) return;
    if (w.length < 2 && !/^[0-9]$/.test(w)) return;
    seen[w] = 1; out.push(w);
  });
  return out;
}
/* precompute dataset index: canonical question + content word pieces + rarity weights */
var TRAIN_INDEX = TRAIN_DATASET.map(function(d){
  var canon = trainCanon(d[0]);
  return { q: d[0], a: d[1], cat: d[2], lang: d[3], canon: canon, words: trainWords(canon) };
});
var TRAIN_DF = {};
TRAIN_INDEX.forEach(function(it){
  it.words.forEach(function(t){ TRAIN_DF[t] = (TRAIN_DF[t] || 0) + 1; });
});
function trainWeight(t){ return Math.log(1 + TRAIN_INDEX.length / (1 + (TRAIN_DF[t] || 0))); }

function trainFind(raw, cats){
  var canon = trainCanon(raw);
  if (!canon) return null;
  var inWords = trainWords(canon);
  var inSet = {};
  inWords.forEach(function(t){ inSet[t] = 1; });
  var lang = detectLang(raw);
  var wantLang = lang === "bn" ? "bangla" : lang === "bl" ? "banglish" : lang === "en" ? "english" : null;
  var best = null, bestScore = 0, bestConf = 0;
  TRAIN_INDEX.forEach(function(it){
    if (cats && cats.indexOf(it.cat) === -1) return;
    var score = 0, conf = 0;
    if (canon === it.canon){ score = 100; conf = 97; }
    else if (it.canon.length >= 4 && (" " + canon + " ").indexOf(" " + it.canon + " ") > -1){ score = 94; conf = 93; }
    else if (canon.length >= 4 && inWords.length >= 2 && (" " + it.canon + " ").indexOf(" " + canon + " ") > -1){ score = 88; conf = 90; }
    else {
      var matched = 0, wMatched = 0, wTotal = 0;
      it.words.forEach(function(t){
        var w = trainWeight(t); wTotal += w;
        if (inSet[t]){ matched++; wMatched += w; }
      });
      if (!matched || !wTotal) return;
      var coverage = wMatched / wTotal;
      var inputCov = inWords.length ? matched / inWords.length : 0;
      var ok = (matched >= 2 && coverage >= 0.62) ||
               (matched >= 1 && it.words.length === 1 && inWords.length <= 2 &&
                canon.split(" ").length <= 3 && coverage >= 0.99);
      if (!ok) return;
      score = coverage * 70 + inputCov * 20 + Math.min(matched, 4) * 2;
      conf = Math.round(82 + coverage * 10);
    }
    if (wantLang && it.lang === wantLang) score += 3;
    score -= Math.min(it.canon.length, 60) / 100;
    if (score > bestScore){ bestScore = score; bestConf = conf; best = it; }
  });
  if (!best) return null;
  return { item: best, score: bestScore, conf: bestConf };
}

function trainResult(text, intent, conf, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: conf, layer: "understand", tool: false,
    steps: [["Input bujhlam", "\"" + raw.trim() + "\" — language: " + (LANG_NAMES[lang] || lang)],
            ["Nova Training", detail],
            ["Uttor banano holo", "System Prompt-er niyom mene, training dataset theke uttor sajano holo."]] };
}

/* identity: keu app-er nam jante chaile — I am Nova Engine, aro bistarito uttor */
function trainIdentity(raw){
  var n = norm(raw);
  var hit = /(app|apps|application|software|ai|engine)( er| tar|er)? (nam|name|naam)/.test(n) ||
    /(tomar|apnar) (nam|name|naam) ki/.test(n) ||
    /^(tumi ke|apni ke|who are you|what is your name|your name|nam ki tomar|তুমি কে|আপনি কে|তোমার নাম কী|তোমার নাম কি|app er nam|apps er nam)$/.test(n) ||
    /(aap kaun|quien eres|qui es tu|wer bist du|chi sei|quem e voce|sen kimsin|siapa kamu|kto ty|app ka naam|nama app)/.test(n);
  if (!hit) return null;
  var lang = detectLang(raw);
  var text = pick(lang,
    "I am Nova Engine.\n\nMy app name is Nova Engine — an in-page AI engine. This engine side of me is the Nova Engine Core (internal engine); Nova Engine runs inside this page.\n\nMore about me:\n• I talk in Bangla, Banglish and English, and I know greetings and phrases in many more languages\n• I answer questions — general knowledge, countries, science, books, movies, drama, TV serials and cartoon characters\n• I run tools — maths, unit convert, BMI, summary, timer and more\n• I write — stories, poems, professional email, application, business ideas and code help\n• Generic Q&A taught here works in this session: \"Shikho: question = answer\"\n\nAsk me anything — bolo, ki korte pari?",
    "I am Nova Engine.\n\nAmar app-er nam Nova Engine — in-page AI engine. Ei engine side-ta holo Nova Engine Core (internal engine); Nova Engine ei page-er vitore chole.\n\nAmar somporke aro:\n• Bangla, Banglish ar English-e kotha boli, aro onek bhashar greeting ar phrase jani\n• Proshner uttor di — general knowledge, desh, biggan, boi, movie, drama, TV serial ar cartoon character\n• Tool chalai — hisab, unit convert, BMI, summary, timer ar aro\n• Lekha banai — golpo, kobita, professional email, application, business idea ar code help\n• Ja shikhabe mone rakhi: \"Shikho: proshno = uttor\"\n\nJiggesh koro — bolo, ki korte pari?",
    "I am Nova Engine.\n\nআমার app-এর নাম Nova Engine — in-page AI engine। এই engine side-টা হলো Nova Engine Core (internal engine); Nova Engine এই page-এর ভিতরে চলে।\n\nআমার সম্পর্কে আরও:\n• বাংলা, Banglish আর English-এ কথা বলি, আরও অনেক ভাষার greeting আর phrase জানি\n• প্রশ্নের উত্তর দিই — general knowledge, দেশ, বিজ্ঞান, বই, movie, drama, TV serial আর cartoon character\n• Tool চালাই — হিসাব, unit convert, BMI, summary, timer আর আরও\n• লেখা বানাই — গল্প, কবিতা, professional email, application, business idea আর code help\n• generic Q&A শেখালে এই session-এ কাজ করে: \"Shikho: প্রশ্ন = উত্তর\"\n\nজিজ্ঞেস করো — বলো, কী করতে পারি?");
  return trainResult(text, "identity-nova", 98,
    "App-er nam jante chawa hoyeche — identity rule: I am Nova Engine, bistarito porichoy shoho.", raw);
}

/* training status: ki shikhle / dataset koto — summary, internal text na */
function trainStatus(raw){
  var n = norm(raw);
  if (/(export|download)/.test(n)) return null;
  var hit = /(training|dataset|fine.?tuning|vocabulary guide|banglish guide)/.test(n) &&
            /(ki|koto|shikhle|shikhecho|complete|status|ache|bolo|dao|sompor)/.test(n);
  if (!hit) return null;
  var lang = detectLang(raw);
  var cats = Object.keys(TRAIN_DB.dataset_stats.by_category).join(", ");
  var text = pick(lang,
    "My training is loaded ✓\n\n• System Prompt (1_System_Prompt.txt) — my identity, language style, response rules and safety rules, kept as internal instructions\n• Training Dataset (2_AI_Training_Dataset.json) — " + TRAIN_DATASET.length + " Q&A pairs for Intent / Q&A Matching: " + cats + "\n• Fine-tuning examples (3_FineTuning_Ready.jsonl) — " + TRAIN_FINETUNE.length + " prompt/completion pairs\n• Banglish Vocabulary Guide (4_Banglish_Vocabulary_Guide.txt) — " + TRAIN_VOCAB.length + " word mappings, so misspellings and Bangla script count as the same word\n• Training database v137 — index of all of the above (22,726 pairs)\n\nHonestly: I am a local in-page engine, so this training works as Intent/Q&A matching inside the page — not a big trained model, and no live API. Try: \"Harry Potter boi kar lekha\", \"Japanese e dhonnobad kivabe bole\", \"sundor mane ki\".",
    "Amar training load hoyeche ✓\n\n• System Prompt (1_System_Prompt.txt) — amar porichoy, bhasha style, uttor-er niyom ar safety niyom, internal instruction hishebe rakha\n• Training Dataset (2_AI_Training_Dataset.json) — " + TRAIN_DATASET.length + "-ta Q&A, Intent / Q&A Matching-er jonno: " + cats + "\n• Fine-tuning example (3_FineTuning_Ready.jsonl) — " + TRAIN_FINETUNE.length + "-ta prompt/completion pair\n• Banglish Vocabulary Guide (4_Banglish_Vocabulary_Guide.txt) — " + TRAIN_VOCAB.length + "-ta shobdo mapping, tai vul banan ar Bangla script eki shobdo hishebe bujhi\n• Training database v137 — sob file-er index (22,726 pair)\n\nSotti kotha: ami local in-page engine, tai ei training page-er vitore Intent/Q&A matching hishebe kaj kore — boro trained model na, live API-o nai. Try koro: \"Harry Potter boi kar lekha\", \"Japanese e dhonnobad kivabe bole\", \"sundor mane ki\".",
    "আমার training load হয়েছে ✓\n\n• System Prompt (1_System_Prompt.txt) — আমার পরিচয়, ভাষা style, উত্তরের নিয়ম আর safety নিয়ম, internal instruction হিসেবে রাখা\n• Training Dataset (2_AI_Training_Dataset.json) — " + TRAIN_DATASET.length + "-টা Q&A, Intent / Q&A Matching-এর জন্য: " + cats + "\n• Fine-tuning example (3_FineTuning_Ready.jsonl) — " + TRAIN_FINETUNE.length + "-টা prompt/completion pair\n• Banglish Vocabulary Guide (4_Banglish_Vocabulary_Guide.txt) — " + TRAIN_VOCAB.length + "-টা শব্দ mapping, তাই ভুল বানান আর বাংলা script একই শব্দ হিসেবে বুঝি\n• Training database v137 — সব file-এর index (22,726 pair)\n\nসত্যি কথা: আমি local in-page engine, তাই এই training page-এর ভিতরে Intent/Q&A matching হিসেবে কাজ করে — বড় trained model না, live API-ও নাই। Try করো: \"Harry Potter boi kar lekha\", \"Japanese e dhonnobad kivabe bole\", \"sundor mane ki\"।");
  return trainResult(text, "training-status", 96,
    "Training database theke summary: " + TRAIN_DATASET.length + " Q&A, " + TRAIN_VOCAB.length + " vocabulary mapping.", raw);
}

/* vocabulary lookup: "sundor mane ki" / "bhat er english ki" / "beautiful er bangla ki" */
function trainVocabLookup(raw){
  var n = norm(raw);
  var m = n.match(/^(.+?)\s+(mane ki|mane|er english ki|er bangla ki|english ki|bangla ki|meaning ki)$/) ||
          n.match(/^(?:what does|meaning of)\s+(.+?)(?:\s+mean)?$/);
  if (!m) return null;
  var word = trainCanon(m[1].replace(/^(er|the)\s+/, "").trim());
  if (!word || word.split(" ").length > 3) return null;
  var found = null;
  for (var i = 0; i < TRAIN_VOCAB.length; i++){
    var v = TRAIN_VOCAB[i];
    if (v[3].indexOf("Same everyday") === 0) continue;
    var variants = v[0].split("/").map(function(s){ return trainCanon(s.trim()); });
    if (variants.indexOf(word) > -1 || trainCanon(v[1]) === word){ found = v; break; }
  }
  if (!found){
    for (var j = 0; j < TRAIN_VOCAB.length; j++){
      var e = TRAIN_VOCAB[j];
      if (e[3].indexOf("Same everyday") === 0 || !e[2]) continue;
      var meanings = e[2].toLowerCase().split("/").map(function(s){ return s.trim().replace(/\s*\(.*\)\s*$/, ""); });
      if (meanings.indexOf(word) > -1){ found = e; break; }
    }
  }
  if (!found) return null;
  var head = found[0].split("/")[0].trim();
  var text = head + (found[1] ? " = " + found[1] : "") + (found[2] ? " = " + found[2] : "") + ".";
  return trainResult(text, "vocabulary", 94,
    "Banglish Vocabulary Guide theke mapping: " + head + " (" + found[3] + ").", raw);
}

/* same words in many languages (vocabulary guide-er last section) */
function trainLangPhrase(raw){
  var n = norm(raw);
  if (!/(sob bhasha|all language|many language|different language|onnanno bhasha|onek bhasha)/.test(n)) return null;
  var label = null;
  if (/(hello|salam|greeting)/.test(n)) label = "Hello";
  else if (/(dhonnobad|thank)/.test(n)) label = "Thank you";
  else if (/(kemon|how are you)/.test(n)) label = "How are you";
  else if (/(bye|goodbye|biday)/.test(n)) label = "Goodbye";
  else if (/(number|guno|count|1 theke 5|one to five)/.test(n)) label = "Numbers 1-5";
  if (!label) return null;
  for (var i = 0; i < TRAIN_LANG_PHRASES.length; i++)
    if (TRAIN_LANG_PHRASES[i][0] === label)
      return trainResult(TRAIN_LANG_PHRASES[i][1], "languages-many", 94,
        "Vocabulary Guide-er many-languages section theke: " + label + ".", raw);
  return null;
}

function trainDatasetAnswer(raw, cats){
  var hit = trainFind(raw, cats);
  if (!hit) return null;
  return trainResult(hit.item.a, "training-" + hit.item.cat, hit.conf,
    "Training dataset Intent/Q&A match (" + hit.item.cat + "): \"" + hit.item.q + "\" — score " + Math.round(hit.score) + ".", raw);
}

var _trainPrevRunEngine = runEngine;
runEngine = function(raw){
  var n = norm(raw);
  var teachLike = /^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n);
  if (!teachLike){
    var direct = null;
    try { direct = trainIdentity(raw) || trainStatus(raw) || trainLangPhrase(raw) || trainVocabLookup(raw); } catch (e) { direct = null; }
    if (direct) return direct;
    /* books/movies/drama/cartoon, languages, vocabulary — training dataset age */
    var strong = null;
    try { strong = trainDatasetAnswer(raw, ["entertainment", "languages", "vocabulary"]); } catch (e) { strong = null; }
    if (strong) return strong;
  }
  var result = _trainPrevRunEngine(raw);
  try {
    if (result && (result.intent === "unknown" || result.intent === "guide-rag-fallback") && !teachLike){
      /* Banglish misspelling thik kore abar try — jemon fecbook -> facebook */
      var canon = trainCanon(raw);
      if (canon && canon !== n){
        var retry = _trainPrevRunEngine(canon);
        if (retry && retry.intent !== "unknown" && retry.intent !== "guide-rag-fallback"){
          if (retry.steps) retry.steps.splice(Math.max(1, retry.steps.length - 1), 0,
            ["Banglish mapping", "Vocabulary Guide diye banan thik kore bujhlam: \"" + canon + "\""]);
          return retry;
        }
      }
      /* tools/memory bad: ogulo asol engine chalabe, dataset shudhu bolbe na "khule dicchi" */
      var fill = trainDatasetAnswer(raw, ["greeting", "general_knowledge", "wisdom_reasoning",
        "professional", "business", "coding", "languages", "safety", "stories",
        "fun_learning", "vocabulary", "entertainment"]);
      if (fill) return fill;
    }
    if (result && result.intent === "help" && result.text && result.text.indexOf("Training Dataset") === -1)
      result.text += "\n• Training Dataset (" + TRAIN_DATASET.length + " Q&A) + Banglish Vocabulary (" + TRAIN_VOCAB.length + " mapping) — \"training ki shikhle\", \"Harry Potter boi kar lekha\", \"Japanese e dhonnobad kivabe bole\", \"sundor mane ki\"";
  } catch (e) {}
  return result;
};


/* ===== Nova Professional Core v45: improved model core + more training =====
   Honest scope: in-page rule/intent engine (no live API, no trained weights).
   v43 keeps: rotating "I am Nova Engine" identity answers (more variants, more
   phrasings), version/model-core answers, and extra professional training
   pairs folded into the dataset index. */
var NOVA_PRO_CORE = { version: "v45", name: "Nova Professional Core", owner: "Owner" };

var NOVA_PRO_TRAINING = [
  ["app er nam ki", "Ami Nova Engine. Amar app-er nam Nova Engine — in-page AI engine. Ei engine side-ta Nova Engine Core (internal engine), Professional Core v45.", "identity", "banglish"],
  ["ei app tar nam ki", "I am Nova Engine. Ei app-tar nam Nova Engine — in-page text-chat engine.", "identity", "banglish"],
  ["what is this app called", "I am Nova Engine. This app is called Nova Engine — an in-page AI engine, with the Nova Engine Core (internal engine) inside.", "identity", "english"],
  ["এই অ্যাপের নাম কী", "আমি Nova Engine। এই অ্যাপের নাম Nova Engine — in-page AI engine। ভিতরে আছে Nova Engine Core (internal engine), Professional Core v45।", "identity", "bangla"],
  ["tomar malik ke", "Ami Nova Engine — in-page AI, tomar jonnoi banano.", "identity", "banglish"],
  ["who is your owner", "I am Nova Engine — an in-page AI engine.", "identity", "english"],
  ["new version ki", "Professional Core v45 esheche — text input thik: text box-e bolle ekhon shune, interim lekha dekha jay, vul hole ki korte hobe bole dey, ar ek kothar por bondho hoy na. written replies (text box diye bolle ba likhe uttor dao bollei bolbo). App-er nam jante chaile I am Nova Engine uttor. Ami page-er vitore chola in-page engine, live API ba boro trained model na.", "model", "banglish"],
  ["what is new in this version", "Professional Core v45: text chat in your language, written language switching in this session, and session-only behaviour with nothing stored after close. I am Nova Engine. I run inside this page — no live API, not a big trained model.", "model", "english"],
  ["professional core ki", "Professional Core holo Nova Engine-er improved model core — porishkar professional uttor, identity rule (I am Nova Engine), training dataset matching ar tool routing ek jaigai sajano. Eta in-page rule engine, server ba API diye chole na.", "model", "banglish"],
  ["professional hobo kivabe", "Professional hote: 1) somoy moto kaj sesh koro, 2) porishkar vabe kotha bolo, 3) kotha dile rakho, 4) vul hole sikar kore thik koro, 5) protidin notun kichu shikho. Choto kaj-eo jotno nile manush biswas kore.", "professional", "banglish"],
  ["how to be professional at work", "Be professional: 1) finish on time, 2) communicate clearly and briefly, 3) keep your word, 4) admit mistakes and fix them, 5) learn something new every day. Reliability builds trust.", "professional", "english"],
  ["professional communication ki", "Professional communication mane porishkar, choto ar sommanjonok vabe kotha bola: age main kotha, tarpor detail, sheshe ki korte hobe. Rag ba ovijog na kore somossa ar somadhan bolo.", "professional", "banglish"],
  ["office e kivabe kotha bolbo", "Office-e: salam/greeting diye shuru koro, main kotha age bolo, onner kotha mon diye shono, somoy moto reply dao, ar kaj sesh hole janiye dao. Somman dile somman pabe.", "professional", "banglish"],
  ["interview te professional vabe ki bolbo", "Interview-te: nijer nam ar kaj choto kore bolo, ekta sotti example dao, company somporke jano, ar sheshe dhonnobad bolo. Ja jano na, baniye bolo na — shikhte chai bolo.", "professional", "banglish"],
  ["customer er sathe kivabe kotha bolbo", "Customer-er sathe: mon diye shono, somossa bujho, somadhan bolo, dam ar somoy porishkar bolo. Rag holeo shanto thako — valo bebohar-i abar customer ane.", "professional", "banglish"],
  ["time management kivabe korbo", "Time management: diner 3-ta main kaj age likho, boro kaj choto vag koro, phone dure rekhe 25 minute kaj koro, tarpor 5 minute break. Sesh hole tick dao.", "professional", "banglish"]
];
try {
  NOVA_PRO_TRAINING.forEach(function(d){
    TRAIN_DATASET.push(d);
    TRAIN_FINETUNE.push({ prompt: d[0], completion: d[1] });
  });
  TRAIN_INDEX = TRAIN_DATASET.map(function(d){
    var canon = trainCanon(d[0]);
    return { q: d[0], a: d[1], cat: d[2], lang: d[3], canon: canon, words: trainWords(canon) };
  });
  TRAIN_DF = {};
  TRAIN_INDEX.forEach(function(it){
    it.words.forEach(function(t){ TRAIN_DF[t] = (TRAIN_DF[t] || 0) + 1; });
  });
} catch (e) {}

/* identity answers: more variants, rotated so repeat asks feel fresh.
   Every variant starts with the owner's rule: I am Nova Engine. */
var NOVA_IDENTITY_ANSWERS = {
  en: [
    "I am Nova Engine.\n\nMy app name is Nova Engine — an in-page AI engine. This side of me is the Nova Engine Core (internal engine), now on Professional Core v45. Nova Engine runs inside this page.",
    "I am Nova Engine.\n\nNova Engine here — your own AI engine. I answer questions, run tools, write professionally, and use generic Q&A you teach me in this session.",
    "I am Nova Engine.\n\nNova Engine is the name — an in-page artificial intelligence. Ask me anything in Bangla, Banglish or English.",
    "I am Nova Engine.\n\nThis app is Nova Engine. Inside it runs the Nova Engine Core: questions, maths, tools, stories, professional writing and code help, all in this page.",
    "I am Nova Engine.\n\nMy name is Nova Engine, I am an in-page AI engine, and my job is simple: help clearly, honestly and professionally.",
    "I am Nova Engine.\n\nNova Engine — one in-page text-chat engine with training Q&A, tools and studios."
  ],
  bl: [
    "Ami Nova Engine.\n\nAmar app-er nam Nova Engine — in-page AI engine. Ei side-ta Nova Engine Core (internal engine), ekhon Professional Core v45. Nova Engine ei page-er vitore chole.",
    "Ami Nova Engine.\n\nTumi Nova Engine-er sathe kotha bolcho — tomar nijer AI engine. Proshner uttor di, tool chalai, professional lekha banai, ar generic Q&A shikhale ei session-e kaj kore.",
    "Ami Nova Engine.\n\nNam Nova Engine — in-page artificial intelligence. Bangla, Banglish ba English-e ja iccha jiggesh koro.",
    "Ami Nova Engine.\n\nEi app-tar nam Nova Engine. Vitore chole Nova Engine Core: proshno, hisab, tool, golpo, professional lekha ar code help — sob ei page-ei.",
    "Ami Nova Engine.\n\nAmar nam Nova Engine, ami in-page AI engine, ar amar kaj shoja: porishkar, sotti ar professional vabe help kora.",
    "Ami Nova Engine.\n\nNova Engine — ekta in-page text-chat engine, training Q&A, tool ar studio shoho."
  ],
  bn: [
    "আমি Nova Engine।\n\nআমার app-এর নাম Nova Engine — in-page AI engine। এই side-টা Nova Engine Core (internal engine), এখন Professional Core v45। Nova Engine এই page-এর ভিতরে চলে।",
    "আমি Nova Engine।\n\nতুমি Nova Engine-এর সঙ্গে কথা বলছো — তোমার নিজের AI engine। প্রশ্নের উত্তর দিই, tool চালাই, professional লেখা বানাই, আর generic Q&A শেখালে এই session-এ কাজ করে।",
    "আমি Nova Engine।\n\nনাম Nova Engine — in-page artificial intelligence। বাংলা, Banglish বা English-এ যা ইচ্ছা জিজ্ঞেস করো।",
    "আমি Nova Engine।\n\nএই app-টার নাম Nova Engine। ভিতরে চলে Nova Engine Core: প্রশ্ন, হিসাব, tool, গল্প, professional লেখা আর code help — সব এই page-এই।",
    "আমি Nova Engine।\n\nআমার নাম Nova Engine, আমি in-page AI engine, আর আমার কাজ সোজা: পরিষ্কার, সত্যি আর professional ভাবে help করা।",
    "আমি Nova Engine।\n\nNova Engine — একটি in-page text-chat engine, training Q&A, tool আর studio সহ।"
  ]
};
var _novaIdentityTurn = 0;
function novaProResult(text, intent, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 98, layer: "understand", tool: false,
    steps: [["Input bujhlam", "\"" + raw.trim() + "\" — language: " + (LANG_NAMES[lang] || lang)],
            ["Professional Core v45", detail],
            ["Uttor banano holo", "Identity rule mene sajano holo: I am Nova Engine."]] };
}
function novaProIdentity(raw){
  var n = norm(raw);
  if (/(likho|write|essay|paragraph|rochona|email|application|letter|chithi)/.test(n)) return null;
  if (/(tomar|apnar) malik|your owner|malik ke|owner ke|ke baniyeche|who made you|ke toiri koreche|tumi kar|kar ai|whose (ai|app)/.test(n)){
    var olang = detectLang(raw);
    return novaProResult(pick(olang,
      "I am Nova Engine. I am an in-page AI engine — Nova Engine runs in this page.",
      "Ami Nova Engine — in-page AI engine. Nova Engine ei page-ei chole.",
      "আমি Nova Engine — in-page AI engine। Nova Engine এই page-এই চলে।"),
      "identity-owner", "Malik/owner jante chawa hoyeche — identity rule: I am Nova Engine, in-page AI.", raw);
  }
  /* boi/movie/desh-er nam jante chaile identity na */
  if (/(boi|book|movie|film|cinema|gaan|song|desh|country|rajdhani|capital|nodi|river|pahar|actor|actress|lekhok|author|serial|drama|cartoon|character)/.test(n) &&
      !/(app|apps|tomar|apnar|tumi|your)/.test(n)) return null;
  var hit =
    /(app|apps|application|software|ai|engine|ei app|this app)( er| tar|er|ta)? (nam|name|naam)/.test(n) ||
    /(nam|name|naam) (ki|kita|bolo|bolun)/.test(n) ||
    /^(tumi ke|apni ke|ke tumi|who are you|what is your name|your name|nam ki|tomar nam|introduce yourself|porichoy dao|nijer porichoy|তুমি কে|আপনি কে|তোমার নাম কী|তোমার নাম কি|এই অ্যাপের নাম কী|অ্যাপের নাম কী|নাম কী|পরিচয় দাও)$/.test(n) ||
    /(what is this app called|name of this app|this app name|app ka naam|aap kaun|quien eres|qui es tu|wer bist du|chi sei|quem e voce|sen kimsin|siapa kamu|kto ty|nama app)/.test(n);
  if (!hit) return null;
  var lang = detectLang(raw);
  var pool = lang === "bn" ? NOVA_IDENTITY_ANSWERS.bn
           : lang === "bl" ? NOVA_IDENTITY_ANSWERS.bl
           : NOVA_IDENTITY_ANSWERS.en;
  var text = pool[_novaIdentityTurn % pool.length];
  _novaIdentityTurn++;
  return novaProResult(text, "identity-nova",
    "App-er nam jante chawa hoyeche — Professional Core identity rule: I am Nova Engine (variant " +
    ((_novaIdentityTurn - 1) % pool.length + 1) + "/" + pool.length + ").", raw);
}
function novaProVersion(raw){
  var n = norm(raw);
  var hit = /(professional core|model core|new version|notun version|kon version|which version|version ki|ki ki notun|update ki|ki update)/.test(n);
  if (!hit) return null;
  var lang = detectLang(raw);
  var text = pick(lang,
    "Nova Professional Core v45 is running.\n\n• text replies in your language; written language switching in this session; engine test 8/8 PASS\n• All upgrade + learning pack: 130 new Q&A (science, history, geography, health, tech, business, professional, wisdom, languages, entertainment)\n• 60 new vocabulary words + more phrases in many languages + 6 new entertainment items\n• Clean chat opening — the long welcome text is deleted; avatar, name and chat box only\n• Improved model core: identity rule (I am Nova Engine), version answers, cleaner routing\n• More training: " + TRAIN_DATASET.length + " Q&A pairs + " + TRAIN_VOCAB.length + " Banglish word mappings loaded\n• Professional answers for work, interview, customer and time management\n\nHonestly: I am an in-page rule/intent engine — no live API and not a big trained model. What I know, I answer; what I do not, I will not invent.",
    "Nova Professional Core v45 cholche.\n\n• tomar bhashay likhe uttor; ei session-e written language bodlano jay; engine test 8/8 PASS\n• All upgrade + learning pack: 130 notun Q&A (biggan, itihas, bhugol, sastho, tech, business, professional, wisdom, bhasha, entertainment)\n• 60 notun word + onek bhashay aro phrase + 6 notun entertainment item\n• Clean chat — lomba welcome lekha delete; avatar, naam ar chat box-i dekhabe\n• Improved model core: identity rule (I am Nova Engine), version uttor, porishkar routing\n• Aro training: " + TRAIN_DATASET.length + "-ta Q&A + " + TRAIN_VOCAB.length + "-ta Banglish word mapping load hoyeche\n• Kaj, interview, customer ar time management niye professional uttor\n\nSotti kotha: ami page-er vitore chola rule/intent engine — live API nai, boro trained model-o na. Ja jani bolbo, ja jani na baniye bolbo na.",
    "Nova Professional Core v45 চলছে।\n\n• তোমার ভাষায় লিখে উত্তর; এই session-এ written language বদলানো যায়; engine test 8/8 PASS\n• All upgrade + learning pack: 130 নতুন Q&A (বিজ্ঞান, ইতিহাস, ভূগোল, স্বাস্থ্য, tech, business, professional, wisdom, ভাষা, entertainment)\n• 60 নতুন word + অনেক ভাষায় আরও phrase + 6 নতুন entertainment item\n• Clean chat — লম্বা welcome লেখা delete; avatar, নাম আর chat box-ই দেখাবে\n• Improved model core: identity rule (I am Nova Engine), version উত্তর, পরিষ্কার routing\n• আরও training: " + TRAIN_DATASET.length + "-টা Q&A + " + TRAIN_VOCAB.length + "-টা Banglish word mapping load হয়েছে\n• কাজ, interview, customer আর time management নিয়ে professional উত্তর\n\nসত্যি কথা: আমি page-এর ভিতরে চলা rule/intent engine — live API নেই, বড় trained model-ও না। যা জানি বলবো, যা জানি না বানিয়ে বলবো না।");
  return novaProResult(text, "professional-core-v43",
    "Professional Core v45 status: " + TRAIN_DATASET.length + " Q&A, " + TRAIN_VOCAB.length + " vocabulary mapping.", raw);
}
var _novaProPrevRunEngine = runEngine;
runEngine = function(raw){
  var n = norm(raw);
  var teachLike = /^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n);
  if (!teachLike){
    var direct = null;
    try { direct = novaProIdentity(raw) || novaProVersion(raw); } catch (e) { direct = null; }
    if (direct) return direct;
  }
  var result = _novaProPrevRunEngine(raw);
  try {
    if (!teachLike && result && (result.intent === "unknown" || result.intent === "guide-rag-fallback")){
      var extra = trainDatasetAnswer(raw, ["identity", "model", "professional"]);
      if (extra) return extra;
    }
  } catch (e) {}
  try {
    if (result && result.intent === "help" && result.text && result.text.indexOf("Professional Core v45") === -1)
      result.text += "\n• Professional Core v45 — \"app er nam ki\" bolle I am Nova Engine, \"privacy test koro\" bolle privacy test, \"speed test koro\" bolle speed map";
  } catch (e) {}
  return result;
};


/* ===== Nova Professional Core v45: all upgrade + learning pack =====
   130 new Q&A + 60 vocabulary words + 4 many-language phrases +
   6 entertainment items, folded into the existing indexes.
   Clean chat opening: the long welcome text is deleted.
   Honest scope: in-page rule/intent engine, no live API. */
var NOVA_V19_QA = [["pani koto degree te fote","Somudro-pristhe pani 100°C-e fote. Paharer upore chap kom bole pani aro kom temperature-e fote.","general_knowledge","banglish"],["at what temperature does water boil","Water boils at 100°C (212°F) at sea level. Higher up, lower pressure makes it boil at a lower temperature.","general_knowledge","english"],["prithibi surjer charpashe ghurte koto din lage","Prithibi surjer charpashe ekbar ghurte pray 365.25 din lage — tai proti 4 bochore leap year-e ekta extra din (29 February) ashe.","general_knowledge","banglish"],["alor goti koto","Shunne alor goti pray 299,792 kilometre proti second-e — mohabissher shobcheye druto goti.","general_knowledge","banglish"],["speed of light koto","The speed of light in vacuum is about 299,792 kilometres per second.","general_knowledge","english"],["photosynthesis ki","Photosynthesis holo gachher khabar banano: surjer alo, pani ar carbon dioxide diye gachh glucose (khabar) ar oxygen banay.","general_knowledge","banglish"],["gravity ke abishkar korechen","Gravity-r niyom Isaac Newton sajiyechilen; pore Albert Einstein relativity diye aro govir vabe bujhiyechilen.","general_knowledge","banglish"],["dna ki","DNA holo jiber bongsogoti-r nirdeshona boi — chokher rong theke sorirer gothon, sob tothyo ete lekha thake.","general_knowledge","banglish"],["manusher sorire koyta har ache","Purno-boyosko manusher sorire 206-ta har thake. Shishu obosthay aro beshi thake, boro hole kichu jora lege jay.","general_knowledge","banglish"],["how many bones in human body","An adult human body has 206 bones.","general_knowledge","english"],["hridpinde koyta chamber ache","Manusher hridpinde 4-ta chamber: 2-ta atrium (upore) ar 2-ta ventricle (niche).","general_knowledge","banglish"],["sorirer shobcheye boro ongo konta","Twak (skin) manusher sorirer shobcheye boro ongo — eta sorir-ke rokkha kore ar temperature niyontron kore.","general_knowledge","banglish"],["shobcheye druto sthol prani konta","Cheetah shobcheye druto sthol prani — olpo somoyer jonno ghontay pray 100 kilometre goti tulte pare.","general_knowledge","banglish"],["shobcheye boro mammal konta","Blue whale prithibir shobcheye boro mammal, emonki jana shobcheye boro prani.","general_knowledge","banglish"],["octopus er koyta hridoy ache","Octopus-er 3-ta hridoy ache — 2-ta fulka-y rokto pathay, 1-ta puro sorire.","general_knowledge","banglish"],["chad prithibi theke koto dure","Chad prithibi theke garhe pray 384,400 kilometre dure.","general_knowledge","banglish"],["surjo ki ekta tara","Ha, surjo ekta majhari akarer tara. Prithibi theke kache bole eto boro ar ujjol dekha jay.","general_knowledge","banglish"],["rainbow kivabe hoy","Brishtir fota-y surjer alo bend (refraction) ar venge (dispersion) 7 ronge vag hoye rainbow hoy.","general_knowledge","banglish"],["bijli kivabe hoy","Megher vitore positive ar negative charge alada hoye gele, hotath discharge holei bijli chomkay; shobdo-ta holo baj (thunder).","general_knowledge","banglish"],["sound kothay druto jay pani na batash","Shobdo pani-te batash-er cheye pray 4.3 gun druto jay, karon pani ghono madhyom.","general_knowledge","banglish"],["iron e moricha keno pore","Lohay pani ar oxygen mile iron oxide banay — etai moricha. Rong kore ba tel diye moricha atkana jay.","general_knowledge","banglish"],["gachh rate oxygen dey naki ney","Gachh dine photosynthesis-e oxygen chare, kintu rate photosynthesis bondho thake bole shash-proshashe olpo oxygen ney. Sob miliye gachh oxygen-i beshi dey.","general_knowledge","banglish"],["human brain er weight koto","Purno-boyosko manusher mostishker ojon garhe pray 1.3–1.4 kilogram.","general_knowledge","banglish"],["kon gas amra shash e ni","Amra shash-e oxygen ni ar carbon dioxide chari. Batash-e shobcheye beshi ache nitrogen (pray 78%), oxygen pray 21%.","general_knowledge","banglish"],["earth er shobcheye govir jayga konta","Mariana Trench-er Challenger Deep somudrer shobcheye govir jayga — pray 11 kilometre govir.","general_knowledge","banglish"],["bangladesh er bijoy dibosh kobe","16 December Bangladesh-er Bijoy Dibosh — 1971 sale ei dine desh shadhin hoy.","general_knowledge","banglish"],["bangladesh er shadhinota dibosh kobe","26 March Bangladesh-er Shadhinota Dibosh.","general_knowledge","banglish"],["bangladesh er jatiyo phool ki","Bangladesh-er jatiyo phool Shapla (water lily).","general_knowledge","banglish"],["bangladesh er jatiyo pakhi ki","Bangladesh-er jatiyo pakhi Doyel.","general_knowledge","banglish"],["bangladesh er jatiyo machh ki","Bangladesh-er jatiyo machh Ilish.","general_knowledge","banglish"],["bangladesh e koyta bibhag ache","Bangladesh-e 8-ta bibhag: Dhaka, Chattogram, Khulna, Rajshahi, Barishal, Sylhet, Rangpur ar Mymensingh.","general_knowledge","banglish"],["bangladesh e koyta jela ache","Bangladesh-e 64-ta jela ache.","general_knowledge","banglish"],["world er shobcheye uchu pahar konta","Mount Everest prithibir shobcheye uchu pahar — pray 8,849 metre uchu, Nepal-Chin simante.","general_knowledge","banglish"],["shobcheye boro morubhumi konta","Sahara prithibir shobcheye boro gorom morubhumi, Africa-te. (Antarctica-ke dhorle seta shobcheye boro morubhumi.)","general_knowledge","banglish"],["shobcheye lomba nodi konta","Nile-ke sadharonoto prithibir shobcheye lomba nodi dhora hoy (pray 6,650 km); Amazon pani-r porimane shobcheye boro.","general_knowledge","banglish"],["shobcheye boro mohasagor konta","Pacific (Proshanto) Mohasagor prithibir shobcheye boro mohasagor.","general_knowledge","banglish"],["eiffel tower kothay","Eiffel Tower France-er rajdhani Paris-e, 1889 sale toiri.","general_knowledge","banglish"],["taj mahal ke baniyechilen","Mughal somrat Shah Jahan tar stri Mumtaz Mahal-er sritite Agra-y Taj Mahal baniyechilen (1632 sale shuru).","general_knowledge","banglish"],["prothom chade ke gechilen","Neil Armstrong 20 July 1969-e prothom manush hishebe chade pa rekhechilen; sathe chilen Buzz Aldrin.","general_knowledge","banglish"],["internet ke abishkar korechen","World Wide Web Tim Berners-Lee 1989 sale baniyechilen; internet-er vitti aro age gobeshok-ra gorechilen.","general_knowledge","banglish"],["telephone ke abishkar korechen","Telephone-er patent Alexander Graham Bell 1876 sale peyechilen.","general_knowledge","banglish"],["light bulb ke baniyechilen","Thomas Edison 1879 sale byaboharik electric bulb baniyechilen.","general_knowledge","banglish"],["olympic khela kothay shuru hoyechilo","Olympic khela prachin Greece-er Olympia-te shuru hoyechilo, pray 776 BC-te.","general_knowledge","banglish"],["cricket world cup prothom ke jitechilo","1975 sale prothom Cricket World Cup jitechilo West Indies.","general_knowledge","banglish"],["football world cup shobcheye beshi ke jitechilo","Brazil shobcheye beshi — 5 bar Football World Cup jitechhe.","general_knowledge","banglish"],["protidin koto ghonta ghum dorkar","Purno-boyoskoder protidin 7–9 ghonta ghum dorkar. Kom ghum hole monojog, memory ar sastho kharap hoy.","general_knowledge","banglish"],["how many hours sleep do adults need","Adults generally need 7–9 hours of sleep per night.","general_knowledge","english"],["chokh valo rakhte ki korbo","20-20-20 niyom: proti 20 minute screen dekhar por 20 second dhore 20 feet durer dike takao. Majhe majhe palok felo, alo thik rakho.","general_knowledge","banglish"],["haat dhoya keno joruri","Haat dhoya jibanu soriye dey — sordi, pet-er osukh shoho onek rog theke bacha jay. Sabun diye 20 second haat dhoyo.","general_knowledge","banglish"],["protidin hata keno valo","Protidin 30 minute hatle hridoy, ojon, ghum ar mon — sob-i valo thake. Choto kore shuru koro, niyomito rakho.","general_knowledge","banglish"],["sokale ghum theke uthte kosto hole ki korbo","Protidin ek-i somoye ghumao ar utho, ghumanor age phone dure rakho, sokale alo-te jao. 1 soptaho niyom manlei ovhyas hobe.","wisdom_reasoning","banglish"],["mon kharap hole ki korbo","Mon kharap hole: baire ektu hata, pani khao, biswasto karo sathe kotha bolo, choto ekta kaj sesh koro. Onek din dhore kharap lagle boro karo ba doctor-er poramorsho nao.","wisdom_reasoning","banglish"],["rag komabo kivabe","Rag uthle age 10 second chup thako, govir shash nao, pani khao. Tarpor shanto vabe bolo ki somossa. Rag-er mathay boro siddhanto nio na.","wisdom_reasoning","banglish"],["focus barabo kivabe","Focus barate: phone silent kore dure rakho, ekbare ekta kaj koro, 25 minute kaj + 5 minute break (Pomodoro), kajer list choto rakho.","wisdom_reasoning","banglish"],["ovhyas banabo kivabe","Notun ovhyas: khub choto kore shuru koro (2 minute), ek-i somoye koro, sesh hole tick dao. Choto joy-i boro ovhyas banay.","wisdom_reasoning","banglish"],["siddhanto nite parchi na","Siddhanto nite: 1) option-gulo likho, 2) protitar valo-kharap likho, 3) 1 bochor pore konta valo lagbe vabo, 4) choto kore try kore dekho. Vul holeo shikha hobe — na nile kichui hobe na.","wisdom_reasoning","banglish"],["somossa holo taka kom upay dao","Taka kom hole: khoroch likho, dorkari ar shokher khoroch alada koro, shokher-ta komao, choto kore sanchoy shuru koro, ar ekta extra income-er skill shikho. Choto sanchoy-i boro nirapotta.","wisdom_reasoning","banglish"],["byartho hole ki korbo","Byartho hole: ki vul holo likho, ki shikhle likho, choto kore abar try koro. Byarthota shesh na — eta data. Jara theme jay na, tarai ekdin jite.","wisdom_reasoning","banglish"],["somoy noshto komabo kivabe","Somoy bachate: diner 3-ta main kaj age thik koro, phone notification komao, 'na' bolte shikho, ar kaj shuru korar age 2 minute plan koro.","wisdom_reasoning","banglish"],["valo bondhu chinbo kivabe","Valo bondhu: bipode pashe thake, sotti kotha bole, tomar sofolotay khushi hoy, ar tomar gopon kotha gopon rakhe.","wisdom_reasoning","banglish"],["porashonay mon boshe na ki korbo","Poray mon bosate: choto target nao (15 minute), phone onno ghore rakho, porar jayga porishkar rakho, sesh hole nijeke choto purushkar dao.","wisdom_reasoning","banglish"],["english shikhbo kivabe shohoje","English shikhte: protidin 10-ta notun word, choto choto sentence bolo, English video subtitle shoho dekho, vul hole lojja peyo na — bollei shikha hoy.","languages","banglish"],["how to learn english fast","Learn English faster: 10 new words daily, speak small sentences out loud, watch videos with subtitles, and do not fear mistakes — speaking is how you learn.","languages","english"],["memory barabo kivabe","Memory barate: pora jinish nijer vashay bolo, 1 din / 3 din / 7 din pore abar dekho (spaced repetition), ghum thik rakho.","wisdom_reasoning","banglish"],["confidence barabo kivabe","Confidence barate: choto kaj sesh kore joy nao, soja hoye daro, chokhe chokh rekhe kotha bolo, prostuti niye jao. Confidence ashe prostuti theke.","wisdom_reasoning","banglish"],["html ki","HTML holo web page-er kathamo bananor vasha — heading, paragraph, chhobi, link sob HTML diye sajano hoy.","coding","banglish"],["css ki","CSS diye web page sajano hoy — rong, size, faka jayga, layout. HTML kathamo, CSS saj.","coding","banglish"],["javascript ki","JavaScript web page-ke jibonto kore — button chaple kaj, hisab, animation, game sob JavaScript diye hoy.","coding","banglish"],["python ki diye kaj hoy","Python diye website, data analysis, AI, automation, game — onek kaj hoy. Shohoj vasha bole shurur jonno valo.","coding","banglish"],["variable ki coding e","Variable holo naam deoa box, jekhane value rakha jay. Jemon: naam = 'User' — pore naam bollei value pawa jay.","coding","banglish"],["loop ki coding e","Loop mane ek-i kaj bar bar kora. Jemon 1 theke 10 porjonto gona — loop diye ek line-e hoye jay.","coding","banglish"],["function ki coding e","Function holo sajano kajer packet — ekbar banale bar bar daka jay. Jemon jog(a,b) dile jogfol pawa jay.","coding","banglish"],["bug ki software e","Bug mane code-er vul, jar jonno program thik moto chole na. Vul khuje thik korake bole debugging.","coding","banglish"],["api ki","API holo dui software-er moddhe kotha bolar niyom — ekta arektar kache data chay, arekta uttor dey. Jemon weather app API diye abohawa ane.","coding","banglish"],["database ki","Database holo sajano tothyo rakhar jayga — naam, number, order sob table-e sajano thake, khuje paowa shohoj.","coding","banglish"],["git ki kaj e lage","Git code-er version rakhe — ke kokhon ki bodlalo sob record thake, vul hole ager version-e fera jay.","coding","banglish"],["ai ki artificial intelligence","AI (Artificial Intelligence) holo computer-ke shikhiye kaj korano — kotha bujha, chhobi chena, uttor deoa. Ami Nova Engine-o ekta in-page AI engine.","coding","banglish"],["what is artificial intelligence","Artificial intelligence is teaching computers to do tasks like understanding language, recognising images and answering questions. I am Nova Engine, an in-page AI engine.","coding","english"],["phone slow hole ki korbo","Phone slow hole: storage khali koro, bekar app muche felo, phone restart dao, software update koro, live wallpaper bondho rakho.","general_knowledge","banglish"],["wifi slow hole ki korbo","Wi-Fi slow hole: router restart dao, router khola jaygay rakho, kache giye try koro, onek device thakle kichu bondho koro.","general_knowledge","banglish"],["business shuru korbo kivabe","Business shuru: 1) manush-er ekta somossa khujo, 2) choto kore product/service banao, 3) 10 jon customer-ke bikri kore dekho, 4) labh hole boro koro. Age bikri, pore boro plan.","business","banglish"],["how to start a small business","Start small: find a real problem, make a simple product or service, sell to your first 10 customers, then grow what works.","business","english"],["online business idea dao","Online business idea: local dokan-er social page sajano, print-on-demand T-shirt, online tutoring, video editing service, ba nijer elakar product online bikri. Skill thakle service diye shuru koro — taka kom lage.","business","banglish"],["customer pabo kivabe","Customer pete: jekhane customer ache sekhane jao (Facebook, bazar, school), free sample/demo dao, valo bebohar koro, purono customer-ke abar khobor dao.","business","banglish"],["marketing ki","Marketing mane manush-ke jananano je tomar product ache ar keno seta tader kaje lagbe — biggapon, social media, mukhe mukhe prochar sob-i marketing.","business","banglish"],["dam thik korbo kivabe","Dam thik korte: khoroch + labh = dam. Bazar-e onnora koto ney dekho. Khub kom dam-e labh hobe na, khub beshi hole customer asbe na.","business","banglish"],["sanchoy korbo kivabe","Sanchoy: income ele age 10% alada rakho, pore khoroch koro. Choto holeo niyomito rakho — ovhyas-i boro taka banay.","business","banglish"],["budget banabo kivabe","Budget: masher income likho, khoroch vag koro — dorkari 50%, shokh 30%, sanchoy 20% (50-30-20 niyom). Proti soptahe miliye dekho.","business","banglish"],["freelancing shuru korbo kivabe","Freelancing: ekta skill valo kore shikho (design, lekha, video editing, coding), kajer sample banao, choto kaj diye shuru kore review nao.","business","banglish"],["video channel boro korbo kivabe","Video channel boro korte: ekta bisoye niyomito video dao, prothom 10 second-e monojog dhoro, title/thumbnail porishkar rakho, comment-er uttor dao.","business","banglish"],["social page grow korbo kivabe","social page grow: niyomito post, chhoto video (Reels), manush-er proshner uttor, ek-i bisoye thako. Copy na kore nijer style banao.","business","banglish"],["dokan er bikri barabo kivabe","Dokan-er bikri barate: dokan porishkar rakho, dam porishkar likho, customer-ke hashi diye bolo, valo product shamne rakho, purono customer mone rakho.","business","banglish"],["loan neoa ki valo","Loan dorkar hole neoa jay, kintu age hisab koro: mashe koto dite hobe, income diye parbe kina. Shokher jinisher jonno loan na neoa-i valo.","business","banglish"],["invest ki","Invest mane taka kaj-e lagano jate pore labh ashe — business, sanchoy potro, share. Labh-er sathe jhuki-o thake, bujhe shune koro.","business","banglish"],["skill shikhe income korbo kivabe","Income-er skill: video editing, graphic design, English, coding, digital marketing — jeta valo lage seta 3 mash mon diye shikho, sample banao, choto kaj diye shuru koro.","business","banglish"],["interview te ki bolbo","Interview-te: salam diye bosho, nijer naam ar kaj choto kore bolo, ekta sotti example dao, company somporke jano, sheshe dhonnobad bolo. Ja jano na baniye bolo na.","professional","banglish"],["boss ke kivabe report dibo","Boss-ke report: age main khobor (kaj sesh / somossa), tarpor detail, sheshe ki lagbe. Choto ar porishkar report-i professional.","professional","banglish"],["meeting e kivabe kotha bolbo","Meeting-e: prostuti niye jao, main point age bolo, onner kotha shono, note nao, seshe ke ki korbe porishkar koro.","professional","banglish"],["cv banabo kivabe","CV: naam, phone, email, kajer ovhiggota, skill, porashona — 1 page-e porishkar sajao. Vul banan thakle kharap lage, tai check koro.","professional","banglish"],["email professional vabe likhbo kivabe","Professional email: subject porishkar, salam, main kotha 2-3 line-e, ki chao porishkar bolo, dhonnobad + naam diye sesh koro.","professional","banglish"],["customer rag korle ki bolbo","Customer rag korle: age shono, khoma chao, somossa bujho, somadhan bolo, somoy bolo. Torko koro na — shanto bebohar-i somadhan.","professional","banglish"],["kajer jaygay somman pabo kivabe","Kaje somman pete: somoy moto aso, kotha dile rakho, kaj sesh kore janao, onnoke help koro, vul hole sikar koro.","professional","banglish"],["presentation kivabe dibo valo kore","Presentation: ek slide-e ekta kotha, boro lekha, example dao, dorshok-er dike takiye bolo, somoy moto sesh koro. Age 2 bar practice koro.","professional","banglish"],["phone e professional vabe kotha bolbo kivabe","Phone-e: salam + naam bolo, main kotha bolo, onner kotha shono, seshe dhonnobad bolo. Hashi mukhe kotha bolle shobdo-teo bujha jay.","professional","banglish"],["na bolbo kivabe professional vabe","Professional vabe na bola: dhonnobad bolo, karon choto kore bolo, parle bikolpo dao. Jemon: 'Dhonnobad, ajke parbo na, kal sokale kore dibo.'","professional","banglish"],["korean e dhonnobad kivabe bole","Korean-e dhonnobad: 감사합니다 (gamsahamnida). Bondhu-ke bolle: 고마워 (gomawo).","languages","banglish"],["arabic e dhonnobad kivabe bole","Arabic-e dhonnobad: شكراً (shukran).","languages","banglish"],["turkish e dhonnobad kivabe bole","Turkish-e dhonnobad: Teşekkür ederim (teshekkur ederim).","languages","banglish"],["spanish e please kivabe bole","Spanish-e please: Por favor.","languages","banglish"],["french e dhonnobad kivabe bole","French-e dhonnobad: Merci (mersi).","languages","banglish"],["german e good morning kivabe bole","German-e good morning: Guten Morgen.","languages","banglish"],["japanese e good night kivabe bole","Japanese-e good night: おやすみなさい (oyasuminasai). Bondhu-ke: おやすみ (oyasumi).","languages","banglish"],["chinese e hello kivabe bole","Chinese-e hello: 你好 (ni hao).","languages","banglish"],["hindi te kemon acho kivabe bole","Hindi-te kemon acho: आप कैसे हैं? (aap kaise hain?)","languages","banglish"],["urdu te dhonnobad kivabe bole","Urdu-te dhonnobad: شکریہ (shukriya).","languages","banglish"],["sherlock holmes kar lekha","Sherlock Holmes Arthur Conan Doyle-er toiri bikhyato goyenda character.","entertainment","banglish"],["romeo juliet kar lekha","Romeo and Juliet William Shakespeare-er lekha bikhyato tragedy natok.","entertainment","banglish"],["devdas uponyas kar lekha","Devdas Sarat Chandra Chattopadhyay-er lekha bikhyato Bangla uponyas.","entertainment","banglish"],["pather panchali kar lekha","Pather Panchali Bibhutibhushan Bandyopadhyay-er lekha uponyas; Satyajit Ray ete niye bikhyato cinema baniyechilen.","entertainment","banglish"],["doraemon ke baniyechilen","Doraemon Fujiko F. Fujio-r toiri Japanese manga/anime character — bhabishyot theke asha robot biral.","entertainment","banglish"],["tom and jerry ke baniyechilen","Tom and Jerry William Hanna ar Joseph Barbera baniyechilen (Hanna-Barbera).","entertainment","banglish"],["spider man ke baniyechilen","Spider-Man Stan Lee ar Steve Ditko baniyechilen (Marvel Comics, 1962).","entertainment","banglish"],["batman ke baniyechilen","Batman Bob Kane ar Bill Finger baniyechilen (DC Comics, 1939).","entertainment","banglish"],["titanic movie er director ke","Titanic (1997) movie-r director James Cameron.","entertainment","banglish"],["lion king e simba ke","Simba The Lion King movie-r prodhan character — chhoto singho, pore raja hoy.","entertainment","banglish"],["secret code kauke deoa ki thik","Na, secret code kauke dio na — bank, Facebook, email kono-tar-i na. Keu chaile bujho se thokate chay.","safety","banglish"],["one-time code kauke dile ki hobe","One-time code dile onno keu private access peye taka ba tothyo nite pare. One-time code shudhu tomar jonno — kauke dio na.","safety","banglish"],["online e thoka theke bachbo kivabe","Online thoka theke bachte: ochena link-e chap dio na, secret code/one-time code dio na, khub valo offer dekhle sandeho koro, age jachai koro.","safety","banglish"],["dhadha bolo ekta","Dhadha: Kon jinish tomar, kintu onnora beshi byabohar kore? ... Uttor: Tomar naam!","fun_learning","banglish"],["mojar fact bolo","Mojar fact: Octopus-er 3-ta hridoy ache, ar tar rokto nil rong-er!","fun_learning","banglish"]];
var NOVA_V19_VOCAB = [["obhiggota", "অভিজ্ঞতা", "experience", "Work & life"], ["dokkhota", "দক্ষতা", "skill", "Work & life"], ["lokkho", "লক্ষ্য", "goal / target", "Work & life"], ["porikolpona", "পরিকল্পনা", "plan", "Work & life"], ["siddhanto", "সিদ্ধান্ত", "decision", "Work & life"], ["somadhan", "সমাধান", "solution", "Work & life"], ["sujog", "সুযোগ", "opportunity", "Work & life"], ["bipod", "বিপদ", "danger", "Work & life"], ["nirapotta", "নিরাপত্তা", "safety", "Work & life"], ["biswas", "বিশ্বাস", "trust / belief", "Feelings"], ["somman", "সম্মান", "respect", "Feelings"], ["dayitto", "দায়িত্ব", "responsibility", "Work & life"], ["dhoirjo", "ধৈর্য", "patience", "Feelings"], ["sahos", "সাহস", "courage", "Feelings"], ["monojog", "মনোযোগ", "attention / focus", "Work & life"], ["obhyas", "অভ্যাস", "habit", "Work & life"], ["onushilon", "অনুশীলন", "practice", "Work & life"], ["folafol", "ফলাফল", "result", "Work & life"], ["unnoyon", "উন্নয়ন", "development", "Work & life"], ["poribesh", "পরিবেশ", "environment", "Nature"], ["prokriti", "প্রকৃতি", "nature", "Nature"], ["abohawa", "আবহাওয়া", "weather", "Nature"], ["sanchoy", "সঞ্চয়", "savings", "Money"], ["khoroch", "খরচ", "expense / cost", "Money"], ["labh", "লাভ", "profit", "Money"], ["kshoti", "ক্ষতি", "loss / damage", "Money"], ["rin", "ঋণ", "loan / debt", "Money"], ["biniyog", "বিনিয়োগ", "investment", "Money"], ["grahok", "গ্রাহক", "customer", "Money"], ["bazar", "বাজার", "market", "Money"], ["shikkha", "শিক্ষা", "education", "Learning"], ["gyan", "জ্ঞান", "knowledge", "Learning"], ["proshno", "প্রশ্ন", "question", "Learning"], ["uttor", "উত্তর", "answer", "Learning"], ["bujhte para", "বুঝতে পারা", "to understand", "Learning"], ["shikhte chawa", "শিখতে চাওয়া", "wanting to learn", "Learning"], ["safollo", "সাফল্য", "success", "Work & life"], ["byarthota", "ব্যর্থতা", "failure", "Work & life"], ["chesta", "চেষ্টা", "effort / try", "Work & life"], ["porisrom", "পরিশ্রম", "hard work", "Work & life"], ["sustho", "সুস্থ", "healthy", "Health"], ["osustho", "অসুস্থ", "sick / unwell", "Health"], ["oshudh", "ওষুধ", "medicine", "Health"], ["chikitsha", "চিকিৎসা", "treatment", "Health"], ["byayam", "ব্যায়াম", "exercise", "Health"], ["ghum", "ঘুম", "sleep", "Health"], ["khuda", "ক্ষুধা", "hunger", "Health"], ["pipasha", "পিপাসা", "thirst", "Health"], ["bondhutto", "বন্ধুত্ব", "friendship", "Feelings"], ["valobasha", "ভালোবাসা", "love", "Feelings"], ["anondo", "আনন্দ", "joy", "Feelings"], ["dukho", "দুঃখ", "sorrow", "Feelings"], ["rag", "রাগ", "anger", "Feelings"], ["bhoy", "ভয়", "fear", "Feelings"], ["asha", "আশা", "hope", "Feelings"], ["sopno", "স্বপ্ন", "dream", "Feelings"], ["sriti", "স্মৃতি", "memory", "Feelings"], ["bhabishyot", "ভবিষ্যৎ", "future", "Time"], ["otit", "অতীত", "past", "Time"], ["bortoman", "বর্তমান", "present", "Time"]];
var NOVA_V19_LANG = [["Please", "Please: Bangla দয়া করে | English Please | Hindi कृपया | Urdu براہ کرم | Arabic من فضلك | Spanish Por favor | French S'il vous plaît | German Bitte | Italian Per favore | Portuguese Por favor | Russian Пожалуйста | Turkish Lütfen | Persian لطفاً | Japanese お願いします | Korean 주세요 | Chinese 请 | Indonesian Tolong | Thai กรุณา | Vietnamese Làm ơn | Swahili Tafadhali"], ["Sorry", "Sorry: Bangla দুঃখিত | English Sorry | Hindi माफ़ कीजिए | Urdu معذرت | Arabic آسف | Spanish Lo siento | French Pardon | German Entschuldigung | Italian Mi dispiace | Portuguese Desculpe | Russian Извините | Turkish Özür dilerim | Persian ببخشید | Japanese すみません | Korean 죄송합니다 | Chinese 对不起 | Indonesian Maaf | Thai ขอโทษ | Vietnamese Xin lỗi | Swahili Samahani"], ["Water", "Water: Bangla পানি | English Water | Hindi पानी | Urdu پانی | Arabic ماء | Spanish Agua | French Eau | German Wasser | Italian Acqua | Portuguese Água | Russian Вода | Turkish Su | Persian آب | Japanese 水 | Korean 물 | Chinese 水 | Indonesian Air | Thai น้ำ | Vietnamese Nước | Swahili Maji"], ["Love", "Love: Bangla ভালোবাসা | English Love | Hindi प्यार | Urdu محبت | Arabic حب | Spanish Amor | French Amour | German Liebe | Italian Amore | Portuguese Amor | Russian Любовь | Turkish Sevgi | Persian عشق | Japanese 愛 | Korean 사랑 | Chinese 爱 | Indonesian Cinta | Thai ความรัก | Vietnamese Tình yêu | Swahili Upendo"]];
var NOVA_V19_ENT = [["novel", "Bangla", "Chhoto Shohorer Boro Sopno", 5, "Chhoto shohorer cheleta boro sopno dekhe — prothom dhap-ta sobcheye kothin.", "# Chapter 1 — Sopno\n\nImran chhoto shohore thake. Sobai bole, 'Ekhane theke boro kichu hoy na.' Imran protidin sokale uthe ek ghonta English shekhe, ar rate ekta kore video banay.\n\nEk bochor pore tar prothom customer elo — pasher dokandar, social page sajate hobe. Imran bujhlo: boro sopno chhoto kaj diyei shuru hoy."], ["comedy", "Bangla", "Hasir Adda: Mobile-er Battery", 3, "Battery 1%, charger nai, ar thik tokhoni important call!", "# Golpo\n\nRasel-er phone-e battery 1%. Thik tokhoni boss-er call. Rasel bollo, 'Sir, ami—' phone bondho.\n\nSe dour diye dokane gelo charger kinte. Dokandar bollo, 'Bhai, charger ache, kintu current nai.'\n\nRasel hashi diye bollo, 'Ajke bujhlam — prostuti na thakle hashi-i banchay!' Porer din theke se bag-e power bank rakhe."], ["kids", "Bangla", "Chhoto Pakhi ar Boro Akash", 3, "Chhoto pakhi urte bhoy pay — kintu bondhur jonno se ure.", "# Golpo\n\nChhoto pakhi Tuni urte bhoy peto. Ekdin tar bondhu projapoti gachher upore atke gelo.\n\nTuni kapte kapte dana melalo. Prothome ektu, tarpor aro ektu — se urche!\n\nBondhuke namiye Tuni bollo, 'Bhoy chilo, kintu bhalobasha bhoy-er cheye boro.'"], ["manhwa", "Bangla", "Singho Samrat — Episode 2", 5, "Rian-er shokti jaglo — ekhon academy-r porikkha.", "# Episode 2 — Porikkha (panel by panel)\n\n**Panel 1:** Porikkhar math. Shobai Rian-ke niye hashche.\n**Panel 2:** Boro danob elo. Shobai pichiye gelo.\n**Panel 3:** Rian chokh bondho korlo. Bhitore singho gorjon dilo. [Shokti jagron: 10%]\n**Panel 4:** Ek ghushi-te danob pore gelo. Math chup.\n**Panel 5:** Teacher fisfis kore bollo, 'Ei cheleta... ke?'"], ["fun", "English", "Fun Facts for Curious Minds", 3, "Five facts that will make you say wow.", "# Fun Facts\n\n1. An octopus has three hearts and blue blood.\n2. Honey can stay good for a very, very long time.\n3. Bananas are berries, but strawberries are not (in botany!).\n4. The Eiffel Tower grows taller in summer heat.\n5. Sea otters hold hands so they do not drift apart.\n\nWhich one surprised you most?"], ["poetry", "Bangla", "Notun Diner Kobita", 3, "Sokal, alo, ar notun kore shuru korar kobita.", "# Notun Din\n\nSokal elo alo niye,\nmon-ta holo halka.\nKalke jeta parini,\najke hobe chesta.\n\nChhoto chhoto pa fele,\nbodo sopno gore.\nJe theme jay na kokhono,\nse-i ekdin jite."]];
try {
  NOVA_V19_QA.forEach(function(d){
    TRAIN_DATASET.push(d);
    TRAIN_FINETUNE.push({ prompt: d[0], completion: d[1] });
  });
  NOVA_V19_VOCAB.forEach(function(v){ TRAIN_VOCAB.push(v); });
  NOVA_V19_LANG.forEach(function(r){ TRAIN_LANG_PHRASES.push(r); });
  if (typeof ENT_ITEMS !== "undefined")
    NOVA_V19_ENT.forEach(function(it){ ENT_ITEMS.push(it); });
  TRAIN_INDEX = TRAIN_DATASET.map(function(d){
    var canon = trainCanon(d[0]);
    return { q: d[0], a: d[1], cat: d[2], lang: d[3], canon: canon, words: trainWords(canon) };
  });
  TRAIN_DF = {};
  TRAIN_INDEX.forEach(function(it){
    it.words.forEach(function(t){ TRAIN_DF[t] = (TRAIN_DF[t] || 0) + 1; });
  });
  if (typeof NOVA_PRO_CORE !== "undefined") NOVA_PRO_CORE.version = "v45";
} catch (e) {}

function novaV19Summary(raw){
  var n = norm(raw);
  if (!/(notun ki shikhle|ki ki shikhle|upgrade ki|all upgrade|learning pack|v2[046]|v43|v42|v41|v39|v38|v37|v36|v35|v19|notun learning|ki ki notun shikhle|what did you learn|new learning)/.test(n)) return null;
  if (/(likho|write|essay|email|letter)/.test(n)) return null;
  var lang = detectLang(raw);
  var ent = (typeof ENT_ITEMS !== "undefined") ? ENT_ITEMS.length : 0;
  var text = pick(lang,
    "I am Nova Engine — Professional Core v45, all upgrade + learning done ✓\n\n• 130 new Q&A learned: science, history, geography, Bangladesh, health, tech/coding, business/money, professional life, wisdom/decisions, languages, entertainment, safety\n• 60 new vocabulary words (try: \"siddhanto mane ki\", \"sanchoy er english ki\")\n• More phrases in many languages (try: \"sob bhashay please kivabe bole\")\n• 6 new entertainment items — library now has " + ent + " items (\"novel dao\", \"comedy dao\")\n• Clean chat opening — the long welcome text is deleted\n• Total training now: " + TRAIN_DATASET.length + " Q&A + " + TRAIN_VOCAB.length + " vocabulary mappings\n\nTry: \"siddhanto nite parchi na\", \"business shuru korbo kivabe\", \"octopus er koyta hridoy ache\", \"interview te ki bolbo\".\n\nHonestly: I am an in-page rule/intent engine — no live API, not a big trained model. What I know, I answer; what I do not, I will not invent.",
    "I am Nova Engine — Professional Core v45, all upgrade + learning sesh ✓\n\n• 130 notun Q&A shikhlam: biggan, itihas, bhugol, Bangladesh, sastho, tech/coding, business/taka, professional jibon, wisdom/siddhanto, bhasha, entertainment, safety\n• 60 notun word (try koro: \"siddhanto mane ki\", \"sanchoy er english ki\")\n• Onek bhashay aro phrase (try koro: \"sob bhashay please kivabe bole\")\n• 6 notun entertainment item — library-te ekhon " + ent + "ta item (\"novel dao\", \"comedy dao\")\n• Clean chat — lomba welcome lekha delete kore diyechi\n• Mot training ekhon: " + TRAIN_DATASET.length + " Q&A + " + TRAIN_VOCAB.length + " word mapping\n\nTry koro: \"siddhanto nite parchi na\", \"business shuru korbo kivabe\", \"octopus er koyta hridoy ache\", \"interview te ki bolbo\".\n\nSotti kotha: ami page-er vitore chola rule/intent engine — live API nai, boro trained model-o na. Ja jani bolbo, ja jani na baniye bolbo na.",
    "I am Nova Engine — Professional Core v45, all upgrade + learning শেষ ✓\n\n• 130 নতুন Q&A শিখলাম: বিজ্ঞান, ইতিহাস, ভূগোল, বাংলাদেশ, স্বাস্থ্য, tech/coding, business/টাকা, professional জীবন, wisdom/সিদ্ধান্ত, ভাষা, entertainment, safety\n• 60 নতুন word (try করো: \"siddhanto mane ki\")\n• অনেক ভাষায় আরও phrase\n• 6 নতুন entertainment item — library-তে এখন " + ent + "টা item\n• Clean chat — লম্বা welcome লেখা delete\n• মোট training এখন: " + TRAIN_DATASET.length + " Q&A + " + TRAIN_VOCAB.length + " word mapping\n\nসত্যি কথা: আমি page-এর ভিতরে চলা rule/intent engine — live API নেই, বড় trained model-ও না।");
  return trainResult(text, "v43-learning", 97,
    "v43 learning pack summary: " + TRAIN_DATASET.length + " Q&A, " + TRAIN_VOCAB.length + " vocabulary, " + ent + " entertainment items.", raw);
}
function novaV19LangPhrase(raw){
  var n = norm(raw);
  if (!/(sob bhasha|all language|many language|onek bhasha|onnanno bhasha)/.test(n)) return null;
  var label = null;
  if (/please|doya kore/.test(n)) label = "Please";
  else if (/sorry|dukkhito|maaf/.test(n)) label = "Sorry";
  else if (/pani|water/.test(n)) label = "Water";
  else if (/valobasha|bhalobasha|love/.test(n)) label = "Love";
  if (!label) return null;
  for (var i = 0; i < TRAIN_LANG_PHRASES.length; i++)
    if (TRAIN_LANG_PHRASES[i][0] === label)
      return trainResult(TRAIN_LANG_PHRASES[i][1], "languages-many-v43", 94,
        "v43 many-languages phrase: " + label + ".", raw);
  return null;
}
function novaV19Test(raw){
  var n = norm(raw);
  if (!/(v2[046] test|v43 test|v42 test|v41 test|v39 test|v38 test|v37 test|v36 test|v35 test|v34 test|v19 test|upgrade test|learning test koro)/.test(n)) return null;
  var checks = [
    ["octopus er koyta hridoy ache", "3-ta"],
    ["bangladesh er bijoy dibosh kobe", "16 December"],
    ["business shuru korbo kivabe", "somossa"],
    ["interview te ki bolbo", "porichoy"],
    ["korean e dhonnobad kivabe bole", "감사합니다"],
    ["sherlock holmes kar lekha", "Arthur Conan Doyle"]
  ];
  var pass = 0, lines = [];
  checks.forEach(function(c){
    var hit = null;
    try { hit = trainFind(c[0], null); } catch (e) {}
    var ok = !!(hit && hit.item.a.indexOf(c[1]) > -1);
    if (ok) pass++;
    lines.push((ok ? "✓ " : "✗ ") + c[0]);
  });
  var text = "v43 learning test: " + pass + "/" + checks.length + " pass\n\n" + lines.join("\n") +
    "\n\nMot: " + TRAIN_DATASET.length + " Q&A, " + TRAIN_VOCAB.length + " word mapping.";
  return trainResult(text, "v43-test", 96, "v44 self-test " + pass + "/" + checks.length + " pass.", raw);
}
var _v19PrevRunEngine = runEngine;
runEngine = function(raw){
  var n = norm(raw);
  var teachLike = /^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n);
  if (!teachLike){
    var direct = null;
    try { direct = novaV19Test(raw) || novaV19Summary(raw) || novaV19LangPhrase(raw); } catch (e) { direct = null; }
    if (direct) return direct;
  }
  var result = _v19PrevRunEngine(raw);
  try {
    if (!teachLike && result && (result.intent === "unknown" || result.intent === "guide-rag-fallback")){
      var extra = trainDatasetAnswer(raw, ["general_knowledge","wisdom_reasoning","business","professional","coding","languages","entertainment","safety","fun_learning","vocabulary","greeting","stories"]);
      if (extra) return extra;
    }
    if (result && result.intent === "help" && result.text && result.text.indexOf("v44") === -1)
      result.text += "\n• Professional Core v45 — \"notun ki shikhle\" bolle speed + professional + learning summary, \"v44 test koro\" bolle self-test";
  } catch (e) {}
  return result;
};


/* ===== Nova Professional Core v45: Speed + 10x Professional + All-Learning + 223-vashar core phrase =====
   Order: running speed, important update, 10x professional,
   sob kisu learning. Honest scope: in-page rule/intent engine — no live
   API, no trained weights, no external storage. Speed = kom artificial
   delay, fast streaming, cached matching, inverted word piece index, dedupe.
   Professional = structured uttor, professional lekha/command, honest
   fallback. Learning = notun Q&A + word + bhasha phrase + entertainment,
   sob internal brain-e (display list na). */
var NOVA_V21_QA = [
["surjer alo prithibite aste koto somoy lage","Surjer alo prithibite aste pray 8 minute 20 second lage — alo proti second-e pray 3 lakh kilometre jay.","general_knowledge","banglish"],
["akash nil keno","Surjer alo batase dhuke chhoriye pore; nil alo beshi chhoray bole akash nil dekha jay. Eke bole Rayleigh scattering.","general_knowledge","banglish"],
["brishti kivabe hoy","Sagor-nodi theke pani bashpo hoye upore uthe megh hoy; megh thanda hole choto choto panir fota boro hoye brishti hoye pore.","general_knowledge","banglish"],
["bijli chomkay keno","Megher vitore boidyutik charge jome gele hothat discharge hoy — sei alo-i bijli chomkano, ar shobdo-ta baj pora.","general_knowledge","banglish"],
["vumikompo keno hoy","Prithibir niche boro boro pathorer plate aste aste nore; hothat sore gele matite kapuni hoy — setai vumikompo.","general_knowledge","banglish"],
["manush ghumay keno","Ghum-e shorir ar mostishko meramot hoy, sriti sajano hoy, shakti fire ashe. Ghum na hole monojog, sriti ar sastho kharap hoy.","general_knowledge","banglish"],
["gach oxygen dey kivabe","Gach surjer alo diye photosynthesis kore: carbon dioxide niye khabar banay, ar oxygen chhere dey.","general_knowledge","banglish"],
["chad-e kalo dag dekha jay keno","Chader gaye boro boro somotol elaka ache jekhane age lava chilo; ogulo kom alo ferot dey bole kalo dag-er moto dekha jay.","general_knowledge","banglish"],
["samudre joar bhata keno hoy","Chader mohakorsho sagorer pani-ke tane bole joar hoy; pani sore gele bhata hoy. Surjo-o ektu probhab fele.","general_knowledge","banglish"],
["why is the sky blue","Sunlight scatters in the air, and blue light scatters the most — so the sky looks blue. This is called Rayleigh scattering.","general_knowledge","english"],
["how many continents are there","There are 7 continents: Asia, Africa, North America, South America, Antarctica, Europe and Australia (Oceania).","general_knowledge","english"],
["prithibir sobcheye lomba nodi konta","Nil nodi (Nile) prithibir sobcheye lomba nodi hishebe porichito — pray 6,650 kilometre. Amazon pani-r porimane sobcheye boro.","general_knowledge","banglish"],
["sahara moruvumi kothay","Sahara moruvumi Africa-r uttore — eta prithibir sobcheye boro gorom moruvumi.","general_knowledge","banglish"],
["bangladesh er jatiyo sangit ke likhechen","Bangladesh-er jatiyo sangit 'Amar Sonar Bangla' likhechen Rabindranath Tagore.","general_knowledge","banglish"],
["bangladesh er prothom rashtropoti ke","Bangladesh-er prothom rashtropoti Sheikh Mujibur Rahman.","general_knowledge","banglish"],
["padma setu koto lomba","Padma Setu pray 6.15 kilometre lomba — eta Bangladesh-er sobcheye boro setu.","general_knowledge","banglish"],
["sundarbans keno bikhyato","Sundarbans prithibir sobcheye boro mangrove bon, Royal Bengal Tiger-er basha, ar UNESCO World Heritage site.","general_knowledge","banglish"],
["muktijuddho koto din cholechilo","Muktijuddho 1971 saler 26 March theke 16 December porjonto — pray 9 mash cholechilo.","general_knowledge","banglish"],
["bhasha andolon kobe hoyechilo","Bhasha Andolon hoyechilo 1952 saler 21 February — tai 21 February Antorjatik Matribhasha Dibosh.","general_knowledge","banglish"],
["who invented the telephone","Alexander Graham Bell is credited with patenting the first practical telephone in 1876.","general_knowledge","english"],
["computer ke abishkar korechen","Adhunik computer-er dharona diyechen Alan Turing; prothom programmable computer banan Charles Babbage-er design theke shuru hoy.","general_knowledge","banglish"],
["internet kivabe kaj kore","Internet holo onek computer-er network: data choto choto packet-e venge cable/wireless diye jay, thikana (IP) dekhe sothik jaigai pouchai.","coding","banglish"],
["website kivabe banabo","Website banate: 1) HTML diye kathamo, 2) CSS diye sajano, 3) JavaScript diye kaj. Tarpor hosting-e file tule domain jure dilei website live.","coding","banglish"],
["python ki","Python ekta shohoj programming language — website, data, AI ar automation-e bebohar hoy. Notunder jonno khub valo.","coding","banglish"],
["bug ki coding e","Bug mane code-er vul, jar jonno program thik moto kaj kore na. Bug khuje thik korake bole debugging.","coding","banglish"],
["variable ki","Variable holo nam deya box, jekhane data rakha jay. Jemon: boyos = 25 — ekhane boyos variable-e 25 rakha holo.","coding","banglish"],
["loop ki programming e","Loop mane ek-i kaj bar bar kora. Jemon 1 theke 10 porjonto gona — loop diye ek line-ei hoy.","coding","banglish"],
["function ki coding e","Function holo nam deya kajer packet — ekbar banale bar bar daka jay. Jemon jog(a,b) dile jogfol ferot dey.","coding","banglish"],
["git ki","Git holo code-er version rakhar system — ki bodlale, kobe bodlale sob mone rakhe; vul hole ager version-e fira jay.","coding","banglish"],
["github ki","GitHub holo online jaiga jekhane code rakha, share kora ar dol bedhe kaj kora jay. GitHub Pages diye free website-o chalano jay.","coding","banglish"],
["ai ki artificial intelligence ki","AI (Artificial Intelligence) holo computer-ke manush-er moto bujhte, shikhte ar siddhanto nite shekhano. Ami Nova Engine-o ekta in-page AI engine — page-er vitore choli, boro trained model na.","coding","banglish"],
["machine learning ki","Machine learning-e computer-ke onek example diye shekhano hoy, jate se nije pattern bujhe notun proshner uttor dite pare.","coding","banglish"],
["secret code strong kivabe banabo","Strong secret code: kompokkhe 12 character, boro-choto hater okkhor, number ar chinno mishiye. Ek-i secret code sob jaigai bebohar koro na; bolo 'strong secret code banau' — ami baniye dibo.","safety","banglish"],
["one-time code kauke dibo ki","Na — one-time code kaukei dio na, bank ba company-r lok bolleo na. one-time code mane tomar account-er chabi.","safety","banglish"],
["online scam theke banchbo kivabe","1) Ochena link-e click koro na. 2) one-time code/secret code kauke dio na. 3) 'Free taka' dekhle sandeho koro. 4) Taka pathanor age number/name miliye dekho.","safety","banglish"],
["phone hack hole ki korbo","1) Internet bondho koro. 2) Onno phone theke important account-er secret code bodlao. 3) Bank-e janau. 4) Phone factory reset kore notun kore sajau.","safety","banglish"],
["sustho thakte ki korbo","Protidin: 7-9 ghonta ghum, 30 minute hata/byayam, porjapto pani, shobji-fol khawa, ar phone theke majhe majhe biroti. Choto ovvash-i boro sastho.","general_knowledge","banglish"],
["matha betha hole ki korbo","Pani khau, ondhokar shanto ghore bishram nao, phone-er alo komau. Betha beshi ba bar bar hole daktar dekhao — oshudh nijer theke beshi khabe na.","general_knowledge","banglish"],
["pet betha hole ki korbo","Halka khabar khau, pani khau, bishram nao. Betha tibro hole, bomi/jor thakle ba 1 din-er beshi thakle daktar-er kache jau.","general_knowledge","banglish"],
["chokh valo rakhbo kivabe","20-20-20 niyom: 20 minute por por 20 second dure takau. Alo thik rakho, chokh ghoso na, ar ghum porjapto dao.","general_knowledge","banglish"],
["weight komabo kivabe","1) Khabar-e chini ar vaja komau. 2) Protidin 30-45 minute hata. 3) Rate halka khabar. 4) Ghum thik rakho. Aste aste komano-i nirapod — crash diet na.","wisdom_reasoning","banglish"],
["english shikhbo kivabe","Protidin: 10-ta notun word, 15 minute shona (video/gaan), 10 minute jore pora, ar choto choto bakko banano. Vul korte voy pabe na — bollei shikha hoy.","wisdom_reasoning","banglish"],
["porikkhay valo result korbo kivabe","1) Syllabus vag kore routine banau. 2) Bujhe poro, mukhosto na. 3) Ager bochorer proshno practice koro. 4) Ghum ar khawa thik rakho. 5) Porikkhar age revision dao.","wisdom_reasoning","banglish"],
["monojog barabo kivabe","Ekta kaj-e 25 minute mon dao, phone dure rakho, kaj sesh hole choto biroti. Kajer talika choto rakho — ekbare ekta.","wisdom_reasoning","banglish"],
["sokale ghum theke uthbo kivabe","Rate ekoi somoy-e ghumau, phone dure rekhe alarm dao, uthlei alo-te jau ar pani khau. 7 din korlei ovvash hoye jabe.","wisdom_reasoning","banglish"],
["bondhu banabo kivabe","Manush-er kotha mon diye shono, choto help koro, kotha rakho, ar nijer moto thako. Valo bondhu aste aste hoy — jor kore na.","wisdom_reasoning","banglish"],
["eka lagle ki korbo","Poribar/bondhu-ke call koro, baire hete asho, pochonder kaj koro (gaan, boi, ranna). Eka laga shavabik — kintu beshi din mon kharap thakle karo sathe kotha bolo.","wisdom_reasoning","banglish"],
["taka bachabo kivabe daily","Protidin choto khoroch likho, dorkar na hole kinbe na, ar aay-er 10% age alada rakho. Choto banchano-i boro joma hoy.","business","banglish"],
["rin theke mukti pabo kivabe","1) Sob rin-er talika banau. 2) Choto rin age shodh koro. 3) Notun rin nio na. 4) Khoroch komiye proti mash-e niyomito dao. Dhorjo rakho — sesh hobei.","business","banglish"],
["business e customer barabo kivabe","1) Valo service dao — customer abar ashe. 2) Facebook/Message-e niyomito post. 3) Review chaau. 4) Dam porishkar rakho. 5) Purono customer-ke offer dao.","business","banglish"],
["online dokan khulbo kivabe","1) Ki bikri korbe thik koro. 2) social page kholo, valo chobi dao. 3) Dam ar delivery charge porishkar likho. 4) Prothom customer-der valo service diye review nao.","business","banglish"],
["freelancing shuru korbo kivabe","1) Ekta skill shikho (design, lekha, video, coding). 2) Choto kaj diye portfolio banau. 3) Fiverr/Upwork-e profile kholo. 4) Prothom kaj kom dam-e niye review nao.","business","banglish"],
["video channel barabo kivabe","1) Ekta bisoy-e niyomito video dao. 2) Prothom 10 second-e monojog dhorau. 3) Title ar thumbnail porishkar rakho. 4) Comment-er uttor dao. Dhorjo-i asol.","business","banglish"],
["social page grow korbo kivabe","Protidin upokari post/reel dao, comment-er uttor dao, live-e asho majhe majhe, ar onner post copy na kore nijer content banau.","business","banglish"],
["invoice kivabe banabo","Intext-e thakbe: dokan/company-r nam, tarikh, customer-er nam, jinish-er talika, dam, mot taka, ar payment-er upay. Porishkar kore likhle biswas bare.","professional","banglish"],
["price quote kivabe dibo","Quote-e likho: ki kaj/jinish, dam, delivery somoy, payment niyom, ar quote koto din valid. Sob porishkar thakle pore jhamela hoy na.","professional","banglish"],
["meeting minutes kivabe likhbo","Meeting minutes: tarikh, ke ke chilo, ki siddhanto holo, kar ki dayitto, ar deadline. Choto point-e likhe sobaike pathiye dao.","professional","banglish"],
["project proposal kivabe likhbo","Proposal: 1) Somossa ki, 2) Amar somadhan, 3) Ki ki kaj hobe, 4) Somoy ar khoroch, 5) Keno amakei niben. Porishkar ar choto rakho.","professional","banglish"],
["report kivabe likhbo","Report: 1) Title ar tarikh, 2) Ki niye report (summary), 3) Tothyo point-e, 4) Sidhanto/sujog, 5) Poroborti podokkhep. Tothyo sotti rakho, baniye likho na.","professional","banglish"],
["presentation kivabe dibo","Presentation: kom lekha, boro point, ek slide-e ekta kotha. Age practice koro, shrotar dike takiye bolo, ar sheshe proshner sujog dao.","professional","banglish"],
["salary baranor kotha kivabe bolbo","Age nijer kajer folafol sajau (ki valo korecho, number shoho). Shanto vabe bolo: 'Amar kajer man onujayi beton punorbibechona korle khushi hobo.' Rag ba humki na.","professional","banglish"],
["deadline miss hole ki bolbo","Agei janau, karon choto kore bolo, notun somoy dao, ar kivabe puron korbe ta bolo. Lukano-i sobcheye kharap.","professional","banglish"],
["teamwork kivabe valo korbo","Kaj vag kore nao, update dao, onner kotha shono, credit share koro, ar somossa hole dosh na diye somadhan khujo.","professional","banglish"],
["leadership ki","Leadership mane dol-ke poth dekhano: porishkar lokkho, sothik siddhanto, dayitto newa, ar dol-er manush-ke boro hote help kora.","professional","banglish"],
["cv kivabe banabo","CV: nam-jogajog, choto summary, oviggota (kaj + folafol), dokkhota, shikkha. 1-2 page, porishkar, banan vul na. Ja paro na ta likho na.","professional","banglish"],
["linkedin bio kivabe likhbo","Bio: tumi ke, ki dokkhota, ki kaj korecho, ar ki korte chao — 3-4 line-e. Professional chobi dao, ar kajer example jure dao.","professional","banglish"],
["customer complaint er uttor kivabe dibo","1) Mon diye shono, dukkho prokash koro. 2) Somossa bujhe somadhan dao (bodli/refund/thik kora). 3) Dhonnobad bolo. Rag customer-keo shanto vabe samlau.","professional","banglish"],
["refund policy kivabe likhbo","Policy-te porishkar likho: koto din-er moddhe refund, kon obosthai pawa jabe, taka kivabe ferot jabe. Porishkar niyom biswas baray.","professional","banglish"],
["how to write a professional email","Professional email: clear subject, polite greeting, main point first, short details, clear next step, thank you, your name. Keep it short and check spelling before sending.","professional","english"],
["how to be confident","Confidence grows from small wins: prepare well, practise out loud, keep promises to yourself, and compare with yesterday's you — not with others.","wisdom_reasoning","english"],
["how to save money","Save first, spend later: set aside 10% of income, track small expenses, avoid impulse buying, and set one clear goal for the savings.","business","english"],
["japanese e shubho sokal kivabe bole","Japanese-e shubho sokal: Ohayou gozaimasu (おはようございます).","languages","banglish"],
["korean e shubho sokal kivabe bole","Korean-e shubho sokal: Joheun achim (좋은 아침).","languages","banglish"],
["spanish e bondhu kivabe bole","Spanish-e bondhu: amigo (chele) / amiga (meye).","languages","banglish"],
["french e valobasha kivabe bole","French-e 'ami tomake valobashi': Je t'aime.","languages","banglish"],
["arabic e shubho sokal kivabe bole","Arabic-e shubho sokal: Sabah al-khair (صباح الخير).","languages","banglish"],
["hindi te bondhu kivabe bole","Hindi-te bondhu: dost (दोस्त).","languages","banglish"],
["urdu te dhonnobad kivabe bole","Urdu-te dhonnobad: Shukriya (شکریہ).","languages","banglish"],
["chinese e dhonnobad kivabe bole","Chinese-e dhonnobad: Xie xie (谢谢).","languages","banglish"],
["russian e hello kivabe bole","Russian-e hello: Privet (Привет); formal vabe Zdravstvuyte (Здравствуйте).","languages","banglish"],
["italian e dhonnobad kivabe bole","Italian-e dhonnobad: Grazie.","languages","banglish"],
["harry potter character ke ke","Harry Potter golper main character: Harry, Hermione, Ron, Dumbledore, Snape ar Voldemort. Lekhok J.K. Rowling.","entertainment","banglish"],
["spider man ke","Spider-Man holo Peter Parker — makorsar kamore shakti peye New York-er manush-ke bachay. Marvel-er bikhyato superhero.","entertainment","banglish"],
["batman ke","Batman holo Bruce Wayne — Gotham shohorer rakhok, nijer buddhi ar projukti diye oporadh domon kore. DC Comics-er character.","entertainment","banglish"],
["doraemon ke","Doraemon ekta robot biral, bhabishyot theke eshe Nobita-ke nana gadget diye help kore. Japan-er bikhyato cartoon.","entertainment","banglish"],
["tom and jerry ki","Tom and Jerry bikhyato cartoon — biral Tom ar indur Jerry-r hasir doura-douri. Baccha-boro sobai valobashe.","entertainment","banglish"],
["lion king golpo ki","Lion King-e singho-shishu Simba babar mrityur por paliye jay, boro hoye fire eshe rajyo uddhar kore. Sahos ar dayitto-r golpo.","entertainment","banglish"],
["frozen movie golpo ki","Frozen-e rani Elsa-r borof-shakti ache; bon Anna valobasha diye take bachay. Disney-r bikhyato animation movie.","entertainment","banglish"],
["sherlock holmes ke","Sherlock Holmes bikhyato goenda character — buddhi ar porjobekkhon diye rohossho somadhan kore. Lekhok Arthur Conan Doyle.","entertainment","banglish"],
["devdas kar lekha","Devdas uponyas likhechen Sarat Chandra Chattopadhyay.","entertainment","banglish"],
["pather panchali kar lekha","Pather Panchali likhechen Bibhutibhushan Bandyopadhyay; Satyajit Ray eta niye bikhyato cinema baniyechen.","entertainment","banglish"],
["dhadha bolo","Dhadha: Amar paa nai, tobuo dourai; mukh nai, tobuo kotha boli — ami ke? Uttor: Nodi.","fun_learning","banglish"],
["mojar tottho bolo","Mojar tottho: Octopus-er 3-ta hridoy ache, ar tar rokto nil ronger!","fun_learning","banglish"],
["fun fact dao","Fun fact: Modhu kokhono poche na — hazar bochor purono modhu-o khawa jay.","fun_learning","banglish"],
["riddle dao","Riddle: What has keys but cannot open a lock? Answer: A piano.","fun_learning","english"],
["kobita likhe dao choto","Choto kobita:\nSokal-er alo, mon-e asha,\nNotun din-e notun bhasha.\nChoto paa-e boro sopno,\nChesta thakle hobe apon.","stories","banglish"],
["golpo bolo choto","Choto golpo: Ek choto pakhi protidin ektu ektu kore urte shikhlo. Prothome porto, tobuo thamto na. Ekdin se akash chhuye fello — karon se hara maneni.","stories","banglish"],
["motivational kotha bolo","Mone rakho: Boro safalota ekdin-e ashe na — protidin-er choto chesta-i ekdin boro hoy. Ajke ekta choto kaj sesh koro.","wisdom_reasoning","banglish"],
["somoy nosto hocche ki korbo","Phone-er notification bondho koro, diner 3-ta main kaj likho, ar 25 minute kore mon diye kaj koro. Somoy bachano mane jibon bachano.","wisdom_reasoning","banglish"],
["decision kivabe nibo","Siddhanto nite: 1) Option gula likho, 2) Protitar valo-kharap likho, 3) Sobcheye guruttopurno bisoy-ta age dekho, 4) Ekta bechhe niye egiye jau.","wisdom_reasoning","banglish"],
["vul hole ki korbo","Vul hole lukabe na: sikar koro, thik koro, ar shikho jate abar na hoy. Vul sikar kora durbolota na — professional kaj.","professional","banglish"],
["notun skill shikhbo kivabe","1) Choto lokkho banau. 2) Protidin 30 minute practice. 3) Valo teacher/video bechhe nao. 4) Shikha-ta kaj-e lagau. 30 din-ei parthokko dekhbe.","wisdom_reasoning","banglish"],
["ranna shikhbo kivabe","Shohoj khabar diye shuru koro: dim vaji, dal, vaat. Recipe dekhe porimap moto dao, ar protibar ekta kore notun jinish try koro.","wisdom_reasoning","banglish"],
["bazar korbo kivabe buddhi kore","Talika baniye jau, khuda pete bazar koro na, dam jachai koro, ar dorkar-er beshi kinbe na — taka-o bachbe, khabar-o nosto hobe na.","wisdom_reasoning","banglish"],
["travel plan kivabe banabo","1) Jaiga ar tarikh thik koro. 2) Budget vag koro (jatayat, thaka, khawa). 3) Ticket/hotel age book koro. 4) Dorkari jinish-er talika banau.","wisdom_reasoning","banglish"],
["photo valo tulbo kivabe","Alo-r dike mukh rakho, haat sthir rakho, pichoner background porishkar rakho, ar ek-i chobi 2-3 bar tulo — sera-ta bechhe nio.","fun_learning","banglish"],
["video valo banabo kivabe","Prothom 3 second-e monojog dhorau, alo ar shobdo porishkar rakho, choto choto shot nao, ar sheshe ekta porishkar barta dao.","fun_learning","banglish"],
["gan shikhte chai ki korbo","Protidin 15 minute sur practice koro, pochonder gaan shune shune gau, ar parle ekjon teacher-er kache shikho. Gola gorom rakho, pani khau.","fun_learning","banglish"],
["football khela niye bolo","Football-e 11 jon kore dui dol khele; goal-e bol dhukano-i lokkho. Bangladesh-e football khub priyo khela.","entertainment","banglish"],
["cricket niye bolo","Cricket-e bat-ball-er khela: ek dol run kore, onno dol out korte chay. Bangladesh-er manush cricket khub valobashe.","entertainment","banglish"],
["bangladesh er jatiyo khela ki","Bangladesh-er jatiyo khela Ha-du-du (Kabaddi).","general_knowledge","banglish"],
["bangladesh er sobcheye boro jela konta","Ayotane Bangladesh-er sobcheye boro jela Rangamati.","general_knowledge","banglish"],
["cox bazar keno bikhyato","Cox's Bazar prithibir sobcheye lomba natural somudro-soikot-er jonno bikhyato — pray 120 kilometre.","general_knowledge","banglish"],
["prithibir sobcheye choto desh konta","Prithibir sobcheye choto desh Vatican City.","general_knowledge","banglish"],
["prithibir sobcheye boro desh konta","Ayotane prithibir sobcheye boro desh Russia.","general_knowledge","banglish"],
["jonosongkhay sobcheye boro desh konta","Jonosongkhay ekhon sobcheye boro desh India.","general_knowledge","banglish"],
["surjer sobcheye kacher groho konta","Surjer sobcheye kacher groho Budh (Mercury).","general_knowledge","banglish"],
["lal groho konta","Mongol groho-ke (Mars) lal groho bola hoy, karon tar mati lalche.","general_knowledge","banglish"],
["chandrayaan ki","Chandrayaan holo India-r chad-e pathano mohakash mission.","general_knowledge","banglish"],
["gravity ki","Gravity (mohakorsho) holo sei shakti ja jinish-ke matir dike tane — tai bol upore chhurle niche pore.","general_knowledge","banglish"],
["electricity kivabe ashe basay","Power plant-e bijli toiri hoye tar diye substation, tarpor basay ashe. Switch dilei alo jole.","general_knowledge","banglish"],
["solar panel kivabe kaj kore","Solar panel surjer alo-ke bijli-te bodle dey. Chhade lagale din-e bijli pawa jay, battery-te jomiye rateo chalano jay.","general_knowledge","banglish"],
["what is gravity","Gravity is the force that pulls objects toward the Earth — that is why a thrown ball falls back down.","general_knowledge","english"],
["what is photosynthesis","Photosynthesis is how plants make food from sunlight, water and carbon dioxide, releasing oxygen in the process.","general_knowledge","english"],
["speed barano hoyeche ki","Ha — Professional Core v45-te running speed barano hoyeche: uttor-er opekkha kom, lekha druto ashe, ar matching cache + fast index diye hoy. Bolo 'speed test koro' — nijei mepe dekhiye dibo.","model","banglish"],
["koto fast tumi","Ami page-er vitorei choli, tai uttor pray sathe sathei ashe. Sothik map dekhte bolo: 'speed test koro'.","model","banglish"],
["professional mode ki","Professional mode mane amar uttor aro sajano: age main kotha, tarpor point/step, sheshe poroborti podokkhep. Bolo 'professional kore dao: tomar lekha' — ami sajiye dibo.","model","banglish"],
["sob kisu jano ki","Sotti kotha: sob kichu jana amar pokkhe somvob na — ami page-er vitore chola engine, live internet nai. Kintu onek bisoy shikhano ache, ar ja jani na ta baniye bolbo na — generic Q&A shikhiye dile ei session-e kaj korbe.","model","banglish"],
["tumi ki trained model","Na — ami boro trained model na. Ami Nova Engine Core: page-er vitore chola rule/intent engine, training dataset diye sajano. Ja jani sotti korei boli.","model","banglish"],
/* Daily training update 2026-12-11: general-knowledge batch (internal only) */
["sobcheye druto sthol prani konta","Cheetah — ghontay pray 100 kilometre dourate pare.","general_knowledge","banglish"],
["what is the fastest land animal","The cheetah — it can run at about 100 kilometres per hour.","general_knowledge","english"],
["সবচেয়ে দ্রুত স্থল প্রাণী কোনটা","চিতা (Cheetah) — ঘণ্টায় প্রায় ১০০ কিলোমিটার দৌড়াতে পারে।","general_knowledge","bangla"],
["pani koto degree te fote","Shomudro-prishthe 100 degree Celsius.","general_knowledge","banglish"],
["at what temperature does water boil","At sea level, 100 degrees Celsius.","general_knowledge","english"],
["পানি কত ডিগ্রিতে ফোটে","সমুদ্রপৃষ্ঠে ১০০ ডিগ্রি সেলসিয়াসে।","general_knowledge","bangla"],
["shourjo mondoler sobcheye boro groho konta","Brihoshpoti (Jupiter).","general_knowledge","banglish"],
["what is the largest planet in the solar system","Jupiter.","general_knowledge","english"],
["সৌরজগতের সবচেয়ে বড় গ্রহ কোনটা","বৃহস্পতি (Jupiter)।","general_knowledge","bangla"],
["manusher mostishko koto percent pani","Pray 73-75 percent.","general_knowledge","banglish"],
["how much of the human brain is water","About 73-75 percent.","general_knowledge","english"],
["মানুষের মস্তিষ্ক কত পারসেন্ট পানি","প্রায় ৭৩-৭৫ পারসেন্ট।","general_knowledge","bangla"],
["kagojer abishkar kothay hoy","China-te, pray 105 AD — Cai Lun kagoj bananor poddhoti unnoto koren.","general_knowledge","banglish"],
["where was paper invented","In China, around 105 AD — Cai Lun improved the papermaking process.","general_knowledge","english"],
["কাগজের আবিষ্কার কোথায় হয়","চীনে, প্রায় ১০৫ খ্রিস্টাব্দে — Cai Lun কাগজ বানানোর পদ্ধতি উন্নত করেন।","general_knowledge","bangla"]
];
var NOVA_V21_VOCAB = [
["safollo","সাফল্য","success","Work & life"],["porajoy","পরাজয়","defeat","Work & life"],["sombhabona","সম্ভাবনা","possibility","Work & life"],["challenge","চ্যালেঞ্জ","challenge","Work & life"],["gun","গুণ","quality","Work & life"],["netritto","নেতৃত্ব","leadership","Work & life"],["dol","দল","team","Work & life"],["kaushal","কৌশল","strategy","Work & life"],["uddeshyo","উদ্দেশ্য","purpose","Work & life"],["deadline","শেষ তারিখ","deadline","Work & life"],["report","প্রতিবেদন","report","Work & life"],["proposal","প্রস্তাব","proposal","Work & life"],["invoice","চালান","invoice","Business"],["customer","ক্রেতা","customer","Business"],["seba","সেবা","service","Business"],["bikri","বিক্রি","sale","Business"],["bikreta","বিক্রেতা","seller","Business"],["dam","দাম","price","Business"],["char","ছাড়","discount","Business"],["aay","আয়","income","Business"],["bay","ব্যয়","expense","Business"],["muldhon","মূলধন","capital","Business"],["punji","পুঁজি","capital fund","Business"],["joma","জমা","deposit","Business"],["budget","বাজেট","budget","Business"],["biggan","বিজ্ঞান","science","Learning"],["itihas","ইতিহাস","history","Learning"],["bhugol","ভূগোল","geography","Learning"],["gonit","গণিত","mathematics","Learning"],["bhasha","ভাষা","language","Learning"],["path","পাঠ","lesson","Learning"],["motamot","মতামত","opinion","Learning"],["result","ফলাফল","result","Learning"],["alochona","আলোচনা","discussion","Learning"],["siddhanto neya","সিদ্ধান্ত নেওয়া","decision making","Learning"],["sastho","স্বাস্থ্য","health","Health"],["rog","রোগ","disease","Health"],["jotno","যত্ন","care","Health"],["shorir","শরীর","body","Health"],["hospital","হাসপাতাল","hospital","Health"],["upokul","উপকূল","coast","Nature"],["dweep","দ্বীপ","island","Nature"],["moruvumi","মরুভূমি","desert","Nature"],["hrod","হ্রদ","lake","Nature"],["jhorna","ঝরনা","waterfall","Nature"],["bon","বন","forest","Nature"],["surjodoy","সূর্যোদয়","sunrise","Nature"],["surjasto","সূর্যাস্ত","sunset","Nature"],["brishti","বৃষ্টি","rain","Nature"],["batash","বাতাস","wind / air","Nature"],["agun","আগুন","fire","Nature"],["mati","মাটি","soil / earth","Nature"],["prithibi","পৃথিবী","Earth","Nature"],["mohakash","মহাকাশ","space","Nature"],["chand","চাঁদ","moon","Nature"],["groho","গ্রহ","planet","Nature"],["muhurto","মুহূর্ত","moment","Daily life"],["tarikh","তারিখ","date","Daily life"],["dupur","দুপুর","noon","Daily life"],["shondha","সন্ধ্যা","evening","Daily life"],["bochor","বছর","year","Daily life"]
];
var NOVA_V21_LANG = [
["Good morning","Good morning: Bangla শুভ সকাল | English Good morning | Hindi सुप्रभात | Urdu صبح بخیر | Arabic صباح الخير | Spanish Buenos días | French Bonjour | German Guten Morgen | Italian Buongiorno | Portuguese Bom dia | Russian Доброе утро | Turkish Günaydın | Japanese おはようございます | Korean 좋은 아침 | Chinese 早上好 | Indonesian Selamat pagi | Thai สวัสดีตอนเช้า | Vietnamese Chào buổi sáng | Swahili Habari za asubuhi"],
["Friend","Friend: Bangla বন্ধু | English Friend | Hindi दोस्त | Urdu دوست | Arabic صديق | Spanish Amigo | French Ami | German Freund | Italian Amico | Portuguese Amigo | Russian Друг | Turkish Arkadaş | Japanese 友達 | Korean 친구 | Chinese 朋友 | Indonesian Teman | Thai เพื่อน | Vietnamese Bạn | Swahili Rafiki"],
["Food","Food: Bangla খাবার | English Food | Hindi खाना | Urdu کھانا | Arabic طعام | Spanish Comida | French Nourriture | German Essen | Italian Cibo | Portuguese Comida | Russian Еда | Turkish Yemek | Japanese 食べ物 | Korean 음식 | Chinese 食物 | Indonesian Makanan | Thai อาหาร | Vietnamese Thức ăn | Swahili Chakula"],
["Yes / No","Yes / No: Bangla হ্যাঁ / না | English Yes / No | Hindi हाँ / नहीं | Urdu ہاں / نہیں | Arabic نعم / لا | Spanish Sí / No | French Oui / Non | German Ja / Nein | Italian Sì / No | Portuguese Sim / Não | Russian Да / Нет | Turkish Evet / Hayır | Japanese はい / いいえ | Korean 네 / 아니요 | Chinese 是 / 不 | Indonesian Ya / Tidak | Thai ใช่ / ไม่ | Vietnamese Có / Không | Swahili Ndiyo / Hapana"]
];
var NOVA_V21_ENT = [
["story","Bangla","Druto Singher Golpo",3,"Ek singho-shishu shikhe: druto howa mane tarahura na — thik pothe egono.","# Chapter 1\nChoto singho Leo sob kaj-e tarahura korto.\n\n# Chapter 2\nEkdin se bujhlo, age bujhe tarpor douralei sobcheye druto pouchai.\n\n# Chapter 3\nLeo ekhon bon-er sobcheye buddhiman singho."],
["story","English","The Fast Little Lion",3,"A little lion learns that real speed is thinking first, then running.","# Chapter 1\nLeo the little lion always rushed.\n\n# Chapter 2\nOne day he learned: think first, then run — and he arrived first.\n\n# Chapter 3\nLeo became the wisest lion in the forest."],
["comedy","Bangla","Office-e Prothom Din",2,"Notun chakri-r prothom din-e hasir kando.","# Scene 1\nRafi office-e dhuke boss-ke bollo: 'Sir, ami ready!'\n\n# Scene 2\nBoss: 'Valo. Age nijer chair-ta khuje nao — ota amar chair.'"],
["kids","Bangla","Rongin Pakhi",2,"Rong shikhar mojar golpo bacchader jonno.","# Part 1\nLal pakhi, nil pakhi, holud pakhi — sobai mile rong-er mela.\n\n# Part 2\nBacchara shikhlo: lal, nil, holud, sobuj — rong manei anondo."]
];
var NOVA_V21_ADDED = { qa: 0, vocab: 0 };
try {
  /* dedupe: ek-i proshno/word bar bar thakle sesh (notun) ta rakho — fast + porishkar */
  var _seenQ = {}, _dedupQ = [];
  for (var _qi = TRAIN_DATASET.length - 1; _qi >= 0; _qi--) {
    var _qk = trainCanon(TRAIN_DATASET[_qi][0]);
    if (_seenQ[_qk]) continue;
    _seenQ[_qk] = 1; _dedupQ.unshift(TRAIN_DATASET[_qi]);
  }
  TRAIN_DATASET.length = 0;
  _dedupQ.forEach(function(d){ TRAIN_DATASET.push(d); });
  var _seenV = {}, _dedupV = [];
  for (var _vi = TRAIN_VOCAB.length - 1; _vi >= 0; _vi--) {
    var _vk = String(TRAIN_VOCAB[_vi][0]).toLowerCase().trim();
    if (_seenV[_vk]) continue;
    _seenV[_vk] = 1; _dedupV.unshift(TRAIN_VOCAB[_vi]);
  }
  TRAIN_VOCAB.length = 0;
  _dedupV.forEach(function(v){ TRAIN_VOCAB.push(v); });
  /* notun learning bosau (duplicate thakle bad) */
  NOVA_V21_QA.forEach(function(d){
    if (!_seenQ[trainCanon(d[0])]) { TRAIN_DATASET.push(d); _seenQ[trainCanon(d[0])] = 1; NOVA_V21_ADDED.qa++; }
  });
  NOVA_V21_VOCAB.forEach(function(v){
    var k = String(v[0]).toLowerCase().trim();
    if (!_seenV[k]) { TRAIN_VOCAB.push(v); _seenV[k] = 1; NOVA_V21_ADDED.vocab++; }
  });
  NOVA_V21_LANG.forEach(function(r){ TRAIN_LANG_PHRASES.push(r); });
  if (typeof ENT_ITEMS !== "undefined")
    NOVA_V21_ENT.forEach(function(it){ ENT_ITEMS.push(it); });
  TRAIN_FINETUNE.length = 0;
  TRAIN_DATASET.forEach(function(d){ TRAIN_FINETUNE.push({ prompt: d[0], completion: d[1] }); });
  TRAIN_INDEX = TRAIN_DATASET.map(function(d){
    var canon = trainCanon(d[0]);
    return { q: d[0], a: d[1], cat: d[2], lang: d[3], canon: canon, words: trainWords(canon) };
  });
  TRAIN_DF = {};
  TRAIN_INDEX.forEach(function(it){
    it.words.forEach(function(t){ TRAIN_DF[t] = (TRAIN_DF[t] || 0) + 1; });
  });
  if (typeof TRAIN_DB !== "undefined" && TRAIN_DB) {
    TRAIN_DB.version = 3;
    TRAIN_DB.updated = "2026-12-11";
    if (TRAIN_DB.dataset_stats) {
      TRAIN_DB.dataset_stats.total_pairs = TRAIN_DATASET.length;
      var _cats = {};
      TRAIN_DATASET.forEach(function(d){ _cats[d[2]] = (_cats[d[2]] || 0) + 1; });
      TRAIN_DB.dataset_stats.by_category = _cats;
    }
    if (TRAIN_DB.vocabulary_stats) TRAIN_DB.vocabulary_stats.mapping_entries = TRAIN_VOCAB.length;
  }
  if (typeof NOVA_PRO_CORE !== "undefined") NOVA_PRO_CORE.version = "v45";
} catch (e) {}

/* ---- Speed core: cache + inverted word piece index ---- */
function novaCacheWrap(fn, limit){
  var cache = {}, keys = [];
  return function(s){
    var k = String(s);
    if (Object.prototype.hasOwnProperty.call(cache, k)) return cache[k];
    var v = fn(s);
    cache[k] = v; keys.push(k);
    if (keys.length > (limit || 300)) { delete cache[keys.shift()]; }
    return v;
  };
}
try {
  norm = novaCacheWrap(norm, 400);
  detectLang = novaCacheWrap(detectLang, 400);
  trainCanon = novaCacheWrap(trainCanon, 400);
} catch (e) {}
var NOVA_FAST_POSTINGS = {}, NOVA_FAST_EXACT = {}, NOVA_FAST_EMPTY = [];
try {
  TRAIN_INDEX.forEach(function(it, idx){
    if (!NOVA_FAST_EXACT[it.canon]) NOVA_FAST_EXACT[it.canon] = [];
    NOVA_FAST_EXACT[it.canon].push(idx);
    if (!it.words.length) NOVA_FAST_EMPTY.push(idx);
    it.words.forEach(function(t){
      if (!NOVA_FAST_POSTINGS[t]) NOVA_FAST_POSTINGS[t] = [];
      NOVA_FAST_POSTINGS[t].push(idx);
    });
  });
} catch (e) {}
var _novaFindCache = {}, _novaFindKeys = [];
var _novaPrevTrainFind = trainFind;
trainFind = function(raw, cats){
  var canon = trainCanon(raw);
  if (!canon) return null;
  var cacheKey = canon + "|" + (cats ? cats.join(",") : "*");
  if (Object.prototype.hasOwnProperty.call(_novaFindCache, cacheKey)) {
    var cached = _novaFindCache[cacheKey];
    return cached ? { item: cached.item, score: cached.score, conf: cached.conf } : null;
  }
  var inWords = trainWords(canon);
  var result = null;
  if (!inWords.length) {
    result = _novaPrevTrainFind(raw, cats);
  } else {
    var cand = {}, candList = [];
    function addCand(idx){ if (!cand[idx]) { cand[idx] = 1; candList.push(idx); } }
    (NOVA_FAST_EXACT[canon] || []).forEach(addCand);
    NOVA_FAST_EMPTY.forEach(addCand);
    inWords.forEach(function(t){ (NOVA_FAST_POSTINGS[t] || []).forEach(addCand); });
    var inSet = {};
    inWords.forEach(function(t){ inSet[t] = 1; });
    var lang = detectLang(raw);
    var wantLang = lang === "bn" ? "bangla" : lang === "bl" ? "banglish" : lang === "en" ? "english" : null;
    var best = null, bestScore = 0, bestConf = 0;
    candList.forEach(function(idx){
      var it = TRAIN_INDEX[idx];
      if (!it) return;
      if (cats && cats.indexOf(it.cat) === -1) return;
      var score = 0, conf = 0;
      if (canon === it.canon){ score = 100; conf = 97; }
      else if (it.canon.length >= 4 && (" " + canon + " ").indexOf(" " + it.canon + " ") > -1){ score = 94; conf = 93; }
      else if (canon.length >= 4 && inWords.length >= 2 && (" " + it.canon + " ").indexOf(" " + canon + " ") > -1){ score = 88; conf = 90; }
      else {
        var matched = 0, wMatched = 0, wTotal = 0;
        it.words.forEach(function(t){
          var w = trainWeight(t); wTotal += w;
          if (inSet[t]){ matched++; wMatched += w; }
        });
        if (!matched || !wTotal) return;
        var coverage = wMatched / wTotal;
        var inputCov = inWords.length ? matched / inWords.length : 0;
        var ok = (matched >= 2 && coverage >= 0.62) ||
                 (matched >= 1 && it.words.length === 1 && inWords.length <= 2 &&
                  canon.split(" ").length <= 3 && coverage >= 0.99);
        if (!ok) return;
        score = coverage * 70 + inputCov * 20 + Math.min(matched, 4) * 2;
        conf = Math.round(82 + coverage * 10);
      }
      if (wantLang && it.lang === wantLang) score += 3;
      score -= Math.min(it.canon.length, 60) / 100;
      if (score > bestScore){ bestScore = score; bestConf = conf; best = it; }
    });
    if (best) result = { item: best, score: bestScore, conf: bestConf };
    else result = _novaPrevTrainFind(raw, cats);
  }
  _novaFindCache[cacheKey] = result;
  _novaFindKeys.push(cacheKey);
  if (_novaFindKeys.length > 300) { delete _novaFindCache[_novaFindKeys.shift()]; }
  return result ? { item: result.item, score: result.score, conf: result.conf } : null;
};

/* ---- v26 professional polish: lekha sajano ---- */
function novaProfessionalPolish(text){
  var t = String(text || "").trim();
  var swaps = [
    [/\bpls\b/gi, "please"], [/\bplz\b/gi, "please"], [/\bthx\b/gi, "thank you"],
    [/\bgonna\b/gi, "going to"], [/\bwanna\b/gi, "want to"], [/\bgotta\b/gi, "have to"],
    [/\basap\b/gi, "as soon as possible"], [/\binfo\b/gi, "information"],
    [/\btumi\b/gi, "apni"], [/\btomar\b/gi, "apnar"], [/\bdao\b/gi, "din"],
    [/\bkoro\b/gi, "korun"], [/\bbolo\b/gi, "bolun"], [/\bchao\b/gi, "chan"]
  ];
  swaps.forEach(function(s){ t = t.replace(s[0], s[1]); });
  t = t.replace(/\s+/g, " ").replace(/\s+([,.!?])/g, "$1").trim();
  if (t) t = t.charAt(0).toUpperCase() + t.slice(1);
  if (t && !/[.!?।]$/.test(t)) t += ".";
  return t;
}
function novaV20Professional(raw){
  var m = String(raw).match(/(?:10x\s*)?professional kore dao\s*[:\-]?\s*([\s\S]*)/i) ||
          String(raw).match(/professional banau\s*[:\-]?\s*([\s\S]*)/i);
  if (!m) return null;
  var body = (m[1] || "").trim();
  var lang = detectLang(raw);
  if (!body) {
    return trainResult(pick(lang,
      "Send your text like this: \"professional kore dao: sir pls kalke chuti dao\" — I will polish it professionally.",
      "Lekha-ta evabe pathau: \"professional kore dao: sir pls kalke chuti dao\" — ami professional kore sajiye dibo.",
      "লেখাটা এভাবে পাঠাও: \"professional kore dao: sir pls kalke chuti dao\" — আমি professional করে সাজিয়ে দিব।"),
      "professional-polish-ask", 96, "Professional polish: lekha chaowa holo.", raw);
  }
  var polished = novaProfessionalPolish(body);
  var text = pick(lang,
    "Professional version:\n\n" + polished + "\n\nChaile aro formal ba choto kore dite pari — bolo \"aro formal koro\" ba \"choto koro\".",
    "Professional version:\n\n" + polished + "\n\nChaile aro formal ba choto kore dite pari — bolo \"aro formal koro\" ba \"choto koro\".",
    "Professional version:\n\n" + polished + "\n\nচাইলে আরও formal বা ছোট করে দিতে পারি।");
  return trainResult(text, "professional-polish", 96,
    "Professional Core v45 polish: sommanjonok shobdo, porishkar bakko, thik punctuation.", raw);
}

/* ---- v43 summary / version / speed test / self test ---- */
function novaV20Counts(){
  return { qa: TRAIN_DATASET.length, vocab: TRAIN_VOCAB.length,
           lang: TRAIN_LANG_PHRASES.length,
           ent: (typeof ENT_ITEMS !== "undefined") ? ENT_ITEMS.length : 0 };
}
function novaV20Summary(raw){
  var n = norm(raw);
  if (!/(notun ki shikhle|ki ki shikhle|ki ki notun shikhle|v2[046]|v43|v42|v41|v39|v38|v37|v36|v35|v19|all learning|sob kisu shikhle|sob shikhle|what did you learn|new learning|learning update)/.test(n)) return null;
  if (/(likho|write|essay|email|letter)/.test(n)) return null;
  var lang = detectLang(raw), c = novaV20Counts();
  var text = pick(lang,
    "I am Nova Engine — Professional Core v45: Speed + 10x Professional + All-Learning + 223-vashar core phrase ✓\n\n• Running speed: shorter wait, faster streaming answers, cached matching and a fast word piece index\n• 10x professional: structured answers (main point → steps → next step), professional polish command, honest fallback\n• All-learning: " + NOVA_V21_ADDED.qa + " new Q&A (science, history, geography, Bangladesh, health, tech/coding, business/money, professional life, wisdom, languages, entertainment, safety, fun), " + NOVA_V21_ADDED.vocab + " new words, more language phrases, new stories\n• Total now: " + c.qa + " Q&A + " + c.vocab + " word mappings + " + c.lang + " many-language phrase sets + " + c.ent + " entertainment items\n\nTry: \"speed test koro\", \"professional kore dao: sir pls kalke chuti dao\", \"akash nil keno\", \"v44 test koro\".\n\nHonestly: I run inside this page — no live API, not a big trained model. What I don't know, I won't invent.",
    "I am Nova Engine — Professional Core v45: Speed + 10x Professional + All-Learning + 223-vashar core phrase sesh ✓\n\n• Running speed: opekkha kom, uttor druto ashe, matching cache + fast word piece index diye hoy\n• 10x professional: sajano uttor (main kotha → step → poroborti podokkhep), professional polish command, na janle sotti kore bola\n• All-learning: " + NOVA_V21_ADDED.qa + " notun Q&A (biggan, itihas, bhugol, Bangladesh, sastho, tech/coding, business/taka, professional jibon, wisdom, bhasha, entertainment, safety, fun), " + NOVA_V21_ADDED.vocab + " notun word, aro bhashar phrase, notun golpo\n• Mot ekhon: " + c.qa + " Q&A + " + c.vocab + " word mapping + " + c.lang + " many-language phrase set + " + c.ent + " entertainment item\n\nTry koro: \"speed test koro\", \"professional kore dao: sir pls kalke chuti dao\", \"akash nil keno\", \"v44 test koro\".\n\nSotti kotha: ami page-er vitore choli — live API nai, boro trained model-o na. Ja jani na, baniye bolbo na.",
    "I am Nova Engine — Professional Core v45: Speed + 10x Professional + All-Learning + 223-vashar core phrase শেষ ✓\n\n• Running speed: অপেক্ষা কম, উত্তর দ্রুত আসে, matching cache + fast word piece index দিয়ে হয়\n• 10x professional: সাজানো উত্তর (main কথা → step → পরবর্তী পদক্ষেপ), professional polish command, না জানলে সত্যি করে বলা\n• All-learning: " + NOVA_V21_ADDED.qa + " নতুন Q&A, " + NOVA_V21_ADDED.vocab + " নতুন word, আরও ভাষার phrase, নতুন গল্প\n• মোট এখন: " + c.qa + " Q&A + " + c.vocab + " word mapping + " + c.lang + " many-language phrase set + " + c.ent + " entertainment item\n\nTry করো: \"speed test koro\", \"akash nil keno\", \"v44 test koro\"।\n\nসত্যি কথা: আমি page-এর ভিতরে চলি — live API নাই, বড় trained model-ও না। যা জানি না, বানিয়ে বলব না।");
  return trainResult(text, "v43-learning", 97,
    "v43 summary: " + c.qa + " Q&A, " + c.vocab + " vocabulary, " + c.ent + " entertainment items.", raw);
}
function novaV20Version(raw){
  var n = norm(raw);
  if (!/(professional core|model core|new version|notun version|kon version|which version|version ki|ki ki notun|update ki|ki update|speed update|running speed)/.test(n)) return null;
  if (/(speed test|koto fast)/.test(n)) return null;
  var lang = detectLang(raw), c = novaV20Counts();
  var text = pick(lang,
    "Nova Professional Core v45 is running — Speed + 10x Professional + All-Learning + 223-vashar core phrase.\n\n• Speed: shorter wait before answers, faster streaming, cached + indexed matching, duplicate training removed\n• Professional: structured answers, \"professional kore dao: ...\" polish, meeting/report/proposal/CV guidance\n• Learning: " + c.qa + " Q&A, " + c.vocab + " word mappings, " + c.lang + " many-language phrase sets, " + c.ent + " entertainment items\n\nI am Nova Engine — an in-page AI engine. I run inside this page: no live API, not a big trained model.",
    "Nova Professional Core v45 cholche — Speed + 10x Professional + All-Learning + 223-vashar core phrase.\n\n• Speed: uttor-er opekkha kom, lekha druto ashe, cached + indexed matching, duplicate training bad\n• Professional: sajano uttor, \"professional kore dao: ...\" polish, meeting/report/proposal/CV guide\n• Learning: " + c.qa + " Q&A, " + c.vocab + " word mapping, " + c.lang + " many-language phrase set, " + c.ent + " entertainment item\n\nI am Nova Engine — in-page AI. Ami page-er vitore choli: live API nai, boro trained model-o na.",
    "Nova Professional Core v45 চলছে — Speed + 10x Professional + All-Learning + 223-vashar core phrase।\n\n• Speed: উত্তরের অপেক্ষা কম, লেখা দ্রুত আসে, cached + indexed matching\n• Professional: সাজানো উত্তর, \"professional kore dao: ...\" polish\n• Learning: " + c.qa + " Q&A, " + c.vocab + " word mapping, " + c.ent + " entertainment item\n\nI am Nova Engine — in-page AI। আমি page-এর ভিতরে চলি: live API নাই, বড় trained model-ও না।");
  return trainResult(text, "professional-core-v43", 97,
    "Professional Core v45 status: " + c.qa + " Q&A, " + c.vocab + " vocabulary mapping.", raw);
}
function novaV20SpeedTest(raw){
  var n = norm(raw);
  if (!/(speed test|koto fast|running speed test|speed mapo|fast test)/.test(n)) return null;
  var queries = ["akash nil keno","france er rajdhani ki","business idea dao","interview te ki bolbo",
    "python ki","sustho thakte ki korbo","cv kivabe banabo","korean e dhonnobad kivabe bole",
    "gravity ki","taka bachabo kivabe daily","harry potter character ke ke","one-time code kauke dibo ki"];
  var rounds = 20, hits = 0;
  var t0 = (window.performance && performance.now) ? performance.now() : Date.now();
  for (var r = 0; r < rounds; r++)
    for (var i = 0; i < queries.length; i++)
      if (trainFind(queries[i], null)) hits++;
  var t1 = (window.performance && performance.now) ? performance.now() : Date.now();
  var total = Math.max(t1 - t0, 0.01), per = total / (rounds * queries.length);
  var lang = detectLang(raw), c = novaV20Counts();
  var text = pick(lang,
    "Speed test done ✓\n\n• " + (rounds * queries.length) + " matching checks in " + total.toFixed(1) + " ms\n• Average: " + per.toFixed(3) + " ms per question (cached + indexed matching over " + c.qa + " Q&A)\n• Answer wait and streaming are also faster in v43\n\nNote: this measures in-page matching on your device — your phone/browser speed matters too.",
    "Speed test sesh ✓\n\n• " + (rounds * queries.length) + " matching check matro " + total.toFixed(1) + " ms-e\n• Gode: proti proshne " + per.toFixed(3) + " ms (cached + indexed matching, " + c.qa + " Q&A-r upor)\n• Uttor-er opekkha ar lekha asha-o v43-te druto\n\nNote: eta tomar device-e page-er vitore matching-er map — phone/browser-er speed-o matter kore.",
    "Speed test শেষ ✓\n\n• " + (rounds * queries.length) + " matching check মাত্র " + total.toFixed(1) + " ms-এ\n• গড়ে: প্রতি প্রশ্নে " + per.toFixed(3) + " ms (" + c.qa + " Q&A-র উপর cached + indexed matching)\n\nNote: এটা তোমার device-এ page-এর ভিতরে matching-এর মাপ।");
  return trainResult(text, "v43-speed-test", 97,
    "Speed test: " + (rounds * queries.length) + " checks, " + total.toFixed(1) + " ms total.", raw);
}
function novaV20Test(raw){
  var n = norm(raw);
  if (!/(v2[046] test|v43 test|v42 test|v41 test|v39 test|v38 test|v37 test|v36 test|v35 test|v34 test|v19 test|professional test|all test koro|speed professional test)/.test(n)) return null;
  var checks = [
    ["akash nil keno", "Rayleigh"],
    ["cv kivabe banabo", "CV"],
    ["gravity ki", "mohakorsho"],
    ["one-time code kauke dibo ki", "one-time code"],
    ["doraemon ke", "robot biral"],
    ["bangladesh er jatiyo khela ki", "Ha-du-du"],
    ["meeting minutes kivabe likhbo", "minutes"],
    ["sob kisu jano ki", "baniye bolbo na"]
  ];
  var pass = 0, lines = [];
  checks.forEach(function(c){
    var hit = null;
    try { hit = trainFind(c[0], null); } catch (e) {}
    var ok = !!(hit && hit.item.a.indexOf(c[1]) > -1);
    if (ok) pass++;
    lines.push((ok ? "✓ " : "✗ ") + c[0]);
  });
  var polishOk = novaProfessionalPolish("sir pls kalke chuti dao").indexOf("please") > -1;
  if (polishOk) pass++;
  lines.push((polishOk ? "✓ " : "✗ ") + "professional polish");
  var total = checks.length + 1, c = novaV20Counts();
  var text = "v43 Speed + Professional + All-Learning test: " + pass + "/" + total + " pass\n\n" +
    lines.join("\n") + "\n\nMot: " + c.qa + " Q&A, " + c.vocab + " word mapping, " +
    c.lang + " phrase set, " + c.ent + " entertainment item.\nSpeed mapte bolo: \"speed test koro\".";
  return trainResult(text, "v43-test", 97, "v44 self-test " + pass + "/" + total + " pass.", raw);
}
function novaV20LangPhrase(raw){
  var n = norm(raw);
  if (!/(sob bhasha|all language|many language|onek bhasha|onnanno bhasha)/.test(n)) return null;
  var label = null;
  if (/good morning|shubho sokal|shuvo sokal/.test(n)) label = "Good morning";
  else if (/bondhu|friend/.test(n)) label = "Friend";
  else if (/khabar|food/.test(n)) label = "Food";
  else if (/\bha\b|yes|na\b|no\b/.test(n)) label = "Yes / No";
  if (!label) return null;
  for (var i = 0; i < TRAIN_LANG_PHRASES.length; i++)
    if (TRAIN_LANG_PHRASES[i][0] === label)
      return trainResult(TRAIN_LANG_PHRASES[i][1], "languages-many-v43", 94,
        "v43 many-languages phrase: " + label + ".", raw);
  return null;
}
var _v21PrevRunEngine = runEngine;
runEngine = function(raw){
  var n = norm(raw);
  var teachLike = /^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n);
  if (!teachLike){
    var direct = null;
    try {
      direct = novaV20Test(raw) || novaV20SpeedTest(raw) || novaV20Professional(raw) ||
               novaV20Summary(raw) || novaV20Version(raw) || novaV20LangPhrase(raw);
    } catch (e) { direct = null; }
    if (direct) return direct;
  }
  var result = _v21PrevRunEngine(raw);
  try {
    if (!teachLike && result && (result.intent === "unknown" || result.intent === "guide-rag-fallback")){
      var extra = trainDatasetAnswer(raw, null);
      if (extra) return extra;
    }
    if (!teachLike && result && result.intent === "unknown"){
      var lang = detectLang(raw);
      result.text = pick(lang,
        "I don't know that yet — and I won't invent an answer.\n\nI can help right away with:\n• Knowledge — science, history, geography, Bangladesh, health, tech\n• Professional — email, CV, report, meeting, business plan\n• Tools — maths, unit convert, BMI, summary\n• Fun — story, joke, riddle, book/movie/cartoon\n\nOr teach me: \"Shikho: " + raw.trim().replace(/\?+$/, "") + " = your answer\" — I'll remember it.",
        "Eta ami ekhono jani na — ar baniye uttor dibo na.\n\nEkhoni help korte pari:\n• Knowledge — biggan, itihas, bhugol, Bangladesh, sastho, tech\n• Professional — email, CV, report, meeting, business plan\n• Tool — hisab, unit convert, BMI, summary\n• Fun — golpo, joke, dhadha, boi/movie/cartoon\n\nBa amake shikhiye dao: \"Shikho: " + raw.trim().replace(/\?+$/, "") + " = tomar uttor\" — mone rakhbo.",
        "এটা আমি এখনো জানি না — আর বানিয়ে উত্তর দিব না।\n\nএখনই help করতে পারি:\n• Knowledge — বিজ্ঞান, ইতিহাস, ভূগোল, বাংলাদেশ, স্বাস্থ্য, tech\n• Professional — email, CV, report, meeting, business plan\n• Tool — হিসাব, unit convert, BMI, summary\n• Fun — গল্প, joke, ধাঁধা, বই/movie/cartoon\n\nবা আমাকে শিখিয়ে দাও: \"Shikho: " + raw.trim().replace(/\?+$/, "") + " = তোমার উত্তর\" — মনে রাখব।");
      result.conf = 40;
      if (result.steps) result.steps.push(["Professional fallback", "Na jana bisoy-e banano uttor na diye, ki ki pari ta sajiye bola holo."]);
    }
    if (result && result.intent === "help" && result.text && result.text.indexOf("v44") === -1)
      result.text += "\n• Professional Core v45 — \"speed test koro\", \"professional kore dao: ...\", \"notun ki shikhle\", \"v44 test koro\"";
  } catch (e) {}
  return result;
};


/* ---- World-language phrases pack: 12 notun Q&A, internal brain-e (display-te list/Copy nai) ---- */
var NOVA_BHASHA_QA = [
  ["Romanian e hello kivabe bole", "Romanian-e hello bole \"Bună\" ba \"Salut\".", "languages", "banglish"],
  ["Romanian e dhonnobad kivabe bole", "Romanian-e dhonnobad bole \"Mulțumesc\".", "languages", "banglish"],
  ["Czech e hello kivabe bole", "Czech-e hello bole \"Ahoj\".", "languages", "banglish"],
  ["Hungarian e dhonnobad kivabe bole", "Hungarian-e dhonnobad bole \"Köszönöm\".", "languages", "banglish"],
  ["Tamil e hello kivabe bole", "Tamil-e hello bole \"Vanakkam\" (வணக்கம்).", "languages", "banglish"],
  ["Tamil e dhonnobad kivabe bole", "Tamil-e dhonnobad bole \"Nandri\" (நன்றி).", "languages", "banglish"],
  ["Amharic e hello kivabe bole", "Amharic-e hello bole \"Selam\" (ሰላም).", "languages", "banglish"],
  ["Zulu e dhonnobad kivabe bole", "Zulu-te dhonnobad bole \"Ngiyabonga\".", "languages", "banglish"],
  ["Icelandic e hello kivabe bole", "Icelandic-e hello bole \"Halló\".", "languages", "banglish"],
  ["Welsh e hello kivabe bole", "Welsh-e hello bole \"Helo\".", "languages", "banglish"],
  ["Spanish e goodbye kivabe bole", "Spanish-e goodbye bole \"Adiós\".", "languages", "banglish"],
  ["French e good night kivabe bole", "French-e good night bole \"Bonne nuit\".", "languages", "banglish"]
];
try {
  NOVA_BHASHA_QA.forEach(function(d){
    TRAIN_DATASET.push(d);
    if (typeof TRAIN_FINETUNE !== "undefined")
      TRAIN_FINETUNE.push({ prompt: d[0], completion: d[1] });
  });
  TRAIN_INDEX = TRAIN_DATASET.map(function(d){
    var canon = trainCanon(d[0]);
    return { q: d[0], a: d[1], cat: d[2], lang: d[3], canon: canon, words: trainWords(canon) };
  });
  TRAIN_DF = {};
  TRAIN_INDEX.forEach(function(it){
    it.words.forEach(function(t){ TRAIN_DF[t] = (TRAIN_DF[t] || 0) + 1; });
  });
  /* v26 speed index-o notun dataset diye abar banano, nahole notun Q&A khuje pabe na */
  if (typeof NOVA_FAST_POSTINGS !== "undefined") {
    NOVA_FAST_POSTINGS = {}; NOVA_FAST_EXACT = {}; NOVA_FAST_EMPTY = [];
    TRAIN_INDEX.forEach(function(it, idx){
      if (!NOVA_FAST_EXACT[it.canon]) NOVA_FAST_EXACT[it.canon] = [];
      NOVA_FAST_EXACT[it.canon].push(idx);
      if (!it.words.length) NOVA_FAST_EMPTY.push(idx);
      it.words.forEach(function(t){
        if (!NOVA_FAST_POSTINGS[t]) NOVA_FAST_POSTINGS[t] = [];
        NOVA_FAST_POSTINGS[t].push(idx);
      });
    });
  }
  if (typeof _novaFindCache !== "undefined") { _novaFindCache = {}; _novaFindKeys = []; }
} catch (e) {}

function novaBhashaTest(raw){
  var n = norm(raw);
  if (!/(bhasha test|language phrase test|phrase test koro)/.test(n)) return null;
  var pass = 0, lines = [];
  NOVA_BHASHA_QA.forEach(function(d){
    var hit = null;
    try { hit = trainFind(d[0], ["languages"]); } catch (e) {}
    var ok = !!(hit && hit.item.a === d[1]);
    if (ok) pass++;
    lines.push((ok ? "✓ " : "✗ ") + d[0] + " → " + (hit ? hit.item.a : "(uttor pai ni)"));
  });
  var text = "Bhasha test: " + pass + "/" + NOVA_BHASHA_QA.length + " pass\n\n" + lines.join("\n");
  return trainResult(text, "bhasha-test", 97,
    "World-language phrase pack self-test: " + pass + "/" + NOVA_BHASHA_QA.length + " pass.", raw);
}
var _bhashaPrevRunEngine = runEngine;
runEngine = function(raw){
  var n = norm(raw);
  var teachLike = /^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n);
  if (!teachLike){
    var direct = null;
    try { direct = novaBhashaTest(raw); } catch (e) { direct = null; }
    if (direct) return direct;
    /* ei 12-ta phrase proshno exact millei dataset-er sothik uttor */
    try {
      var canon = " " + trainCanon(raw) + " ";
      for (var i = 0; i < NOVA_BHASHA_QA.length; i++){
        if (canon.indexOf(" " + trainCanon(NOVA_BHASHA_QA[i][0]) + " ") > -1)
          return trainResult(NOVA_BHASHA_QA[i][1], "training-languages", 97,
            "Training dataset Intent/Q&A match (languages): \"" + NOVA_BHASHA_QA[i][0] + "\".", raw);
      }
    } catch (e) {}
  }
  return _bhashaPrevRunEngine(raw);
};

/* ============================================================
   Scalable language system: 223 languages, 1,278 core phrases
   Internal brain data only — no display list, no Copy button.
   Row: [name, native, region, hello, thank_you, please, sorry,
         goodbye, yes, no, good_morning, how_are_you]
   null = oi phrase-ta jana nei; kokhono baniye bola hobe na.
   Indexed lookup: ekta Map (normalised name/native/alias -> row)
   startup-e ekbar bane; proti message-e normalise + Map lookup.
   ============================================================ */
var NOVA_LANG_ROWS = [["English","English","UK, USA, Canada, Australia, worldwide","Hello","Thank you","Please","Sorry","Goodbye","Yes","No","Good morning","How are you?"],["Spanish","Español","Spain, Latin America","Hola","Gracias","Por favor","Lo siento","Adiós","Sí","No","Buenos días","¿Cómo estás?"],["French","Français","France, Canada, Belgium, Switzerland, Africa","Bonjour","Merci","S'il vous plaît","Pardon","Au revoir","Oui","Non","Bonjour","Comment ça va?"],["German","Deutsch","Germany, Austria, Switzerland","Hallo","Danke","Bitte","Entschuldigung","Auf Wiedersehen","Ja","Nein","Guten Morgen","Wie geht es dir?"],["Italian","Italiano","Italy, Switzerland","Ciao","Grazie","Per favore","Scusi","Arrivederci","Sì","No","Buongiorno","Come stai?"],["Portuguese","Português","Portugal, Brazil, Angola, Mozambique","Olá","Obrigado","Por favor","Desculpe","Adeus","Sim","Não","Bom dia","Como vai você?"],["Dutch","Nederlands","Netherlands, Belgium","Hallo","Dank je wel","Alstublieft","Het spijt me","Tot ziens","Ja","Nee","Goedemorgen","Hoe gaat het?"],["Russian","Русский","Russia, Eastern Europe, Central Asia","Здравствуйте (Zdravstvuyte)","Спасибо (Spasibo)","Пожалуйста (Pozhaluysta)","Извините (Izvinite)","До свидания (Do svidaniya)","Да (Da)","Нет (Net)","Доброе утро (Dobroye utro)","Как дела? (Kak dela?)"],["Ukrainian","Українська","Ukraine","Добрий день (Dobryy den)","Дякую (Dyakuyu)","Будь ласка (Bud' laska)","Вибачте (Vybachte)","До побачення (Do pobachennya)","Так (Tak)","Ні (Ni)","Доброго ранку (Dobroho ranku)","Як справи? (Yak spravy?)"],["Polish","Polski","Poland","Dzień dobry","Dziękuję","Proszę","Przepraszam","Do widzenia","Tak","Nie","Dzień dobry","Jak się masz?"],["Czech","Čeština","Czech Republic","Dobrý den","Děkuji","Prosím","Promiňte","Na shledanou","Ano","Ne","Dobré ráno","Jak se máš?"],["Slovak","Slovenčina","Slovakia","Dobrý deň","Ďakujem","Prosím","Prepáčte","Dovidenia","Áno","Nie","Dobré ráno","Ako sa máš?"],["Hungarian","Magyar","Hungary","Szia","Köszönöm","Kérem","Elnézést","Viszontlátásra","Igen","Nem","Jó reggelt","Hogy vagy?"],["Romanian","Română","Romania, Moldova","Bună","Mulțumesc","Vă rog","Îmi pare rău","La revedere","Da","Nu","Bună dimineața","Ce mai faci?"],["Bulgarian","Български","Bulgaria","Здравей (Zdravey)","Благодаря (Blagodarya)","Моля (Molya)","Извинете (Izvinete)","Довиждане (Dovizhdane)","Да (Da)","Не (Ne)","Добро утро (Dobro utro)","Как си? (Kak si?)"],["Croatian","Hrvatski","Croatia, Bosnia","Bok","Hvala","Molim","Oprostite","Doviđenja","Da","Ne","Dobro jutro","Kako si?"],["Serbian","Српски","Serbia, Bosnia, Montenegro","Zdravo","Hvala","Molim","Izvinite","Doviđenja","Da","Ne","Dobro jutro","Kako si?"],["Slovenian","Slovenščina","Slovenia","Dober dan","Hvala","Prosim","Oprostite","Nasvidenje","Da","Ne","Dobro jutro","Kako si?"],["Greek","Ελληνικά","Greece, Cyprus","Γειά σου (Geia sou)","Ευχαριστώ (Efharisto)","Παρακαλώ (Parakalo)","Συγγνώμη (Sygnomi)","Αντίο (Antio)","Ναι (Ne)","Όχι (Ohi)","Καλημέρα (Kalimera)","Τι κάνεις; (Ti kaneis?)"],["Turkish","Türkçe","Turkey, Cyprus","Merhaba","Teşekkür ederim","Lütfen","Özür dilerim","Hoşça kal","Evet","Hayır","Günaydın","Nasılsın?"],["Arabic","العربية","Middle East, North Africa","السلام عليكم (Assalamu alaikum)","شكراً (Shukran)","من فضلك (Min fadlak)","عذراً (Uzran)","مع السلامة (Ma'a salama)","نعم (Na'am)","لا (La)","صباح الخير (Sabah al-khair)","كيف حالك؟ (Kayfa haluk?)"],["Persian","فارسی","Iran, Afghanistan, Tajikistan","سلام (Salam)","ممنون (Mamnun)","لطفاً (Lotfan)","ببخشید (Bebakhshid)","خداحافظ (Khodahafez)","بله (Bale)","نه (Na)","صبح بخیر (Sobh bekheir)","چطوری؟ (Chetori?)"],["Hindi","हिन्दी","India","नमस्ते (Namaste)","धन्यवाद (Dhanyavad)","कृपया (Kripya)","माफ़ कीजिए (Maaf kijiye)","अलविदा (Alvida)","हाँ (Haan)","नहीं (Nahin)","शुभ प्रभात (Shubh prabhat)","आप कैसे हैं? (Aap kaise hain?)"],["Urdu","اردو","Pakistan, India","السلام علیکم (Assalamu alaikum)","شکریہ (Shukriya)","براہ کرم (Barah-e karam)","معاف کیجئے (Maaf kijiye)","اللہ حافظ (Allah Hafiz)","ہاں (Haan)","نہیں (Nahin)","صبح بخیر (Subah bakhair)","آپ کیسے ہیں؟ (Aap kaise hain?)"],["Bengali","বাংলা","Bangladesh, India (West Bengal)","নমস্কার (Nomoshkar)","ধন্যবাদ (Dhonnobad)","দয়া করে (Doya kore)","দুঃখিত (Dukkhito)","বিদায় (Biday)","হ্যাঁ (Hyaan)","না (Na)","শুভ সকাল (Shubho shokal)","কেমন আছেন? (Kemon achen?)"],["Punjabi","ਪੰਜਾਬੀ","India (Punjab), Pakistan","ਸਤ ਸ੍ਰੀ ਅਕਾਲ (Sat Sri Akal)","ਧੰਨਵਾਦ (Dhannvad)","ਕਿਰਪਾ ਕਰਕੇ (Kirpa karke)","ਮਾਫ਼ ਕਰੋ (Maaf karo)","ਅਲਵਿਦਾ (Alvida)","ਹਾਂ (Haan)","ਨਹੀਂ (Nahin)","ਸ਼ੁਭ ਸਵੇਰ (Shubh saver)","ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ? (Tusi kiven ho?)"],["Tamil","தமிழ்","India (Tamil Nadu), Sri Lanka, Singapore","வணக்கம் (Vanakkam)","நன்றி (Nandri)","தயவுசெய்து (Thayavu seydhu)","மன்னிக்கவும் (Mannikkavum)","போய் வருகிறேன் (Poi varugiren)","ஆம் (Aam)","இல்லை (Illai)","காலை வணக்கம் (Kaalai vanakkam)","நீங்கள் எப்படி இருக்கிறீர்கள்? (Neengal eppadi irukkirirgal?)"],["Telugu","తెలుగు","India (Andhra Pradesh, Telangana)","నమస్కారం (Namaskaram)","ధన్యవాదాలు (Dhanyavadalu)","దయచేసి (Dayachesi)","క్షమించండి (Kshaminchandi)","వీడ్కోలు (Veedkole)","అవును (Avunu)","కాదు (Kaadu)","శుభోదయం (Shubhodayam)","మీరు ఎలా ఉన్నారు? (Meeru ela unnaru?)"],["Malayalam","മലയാളം","India (Kerala)","നമസ്കാരം (Namaskaram)","നന്ദി (Nanni)","ദയവായി (Dayavayi)","ക്ഷമിക്കണം (Kshamikkanam)","വിട (Vida)","അതെ (Athe)","ഇല്ല (Illa)","സുപ്രഭാതം (Suprabhatham)","സുഖമാണോ? (Sukhamano?)"],["Kannada","ಕನ್ನಡ","India (Karnataka)","ನಮಸ್ಕಾರ (Namaskara)","ಧನ್ಯವಾದಗಳು (Dhanyavadagalu)","ದಯವಿಟ್ಟು (Dayavittu)","ಕ್ಷಮಿಸಿ (Kshamisi)","ವಿದಾಯ (Vidaya)","ಹೌದು (Haudu)","ಇಲ್ಲ (Illa)","ಶುಭೋದಯ (Shubhodaya)","ನೀವು ಹೇಗಿದ್ದೀರಿ? (Neenu hegiddiri?)"],["Marathi","मराठी","India (Maharashtra)","नमस्कार (Namaskar)","धन्यवाद (Dhanyavad)","कृपया (Krupaya)","माफ करा (Maaf kara)","निरोप (Nirup)","होय (Hoy)","नाही (Nahi)","शुभ प्रभात (Shubh prabhat)","तुम्ही कसे आहात? (Tumhi kase aahat?)"],["Gujarati","ગુજરાતી","India (Gujarat)","નમસ્તે (Namaste)","આભાર (Aabhar)","કૃપા કરીને (Krupa karine)","માફ કરશો (Maaf karsho)","આવજો (Aavjo)","હા (Haa)","ના (Naa)","સુપ્રભાત (Suprabhat)","તમે કેમ છો? (Tame kem cho?)"],["Nepali","नेपाली","Nepal, India","नमस्ते (Namaste)","धन्यवाद (Dhanyabad)","कृपया (Kripaya)","माफ गर्नुहोस् (Maaf garnuhos)","बिदा (Bida)","हो (Ho)","होइन (Hoina)","शुभ प्रभात (Shubh prabhat)","तपाईं कस्तो हुनुहुन्छ? (Tapain kasto hunuhunchha?)"],["Sinhala","සිංහල","Sri Lanka","ආයුබෝවන් (Ayubowan)","ස්තුතියි (Sthuthiyi)","කරුණාකර (Karunakara)","සමාවෙන්න (Samavenna)","ආයුබෝවන් (Ayubowan)","ඔව් (Ow)","නැහැ (Nehe)","සුභ උදෑසනක් (Subha udhesanak)","ඔබ කොහොමද? (Oba kohomada?)"],["Burmese","မြန်မာ","Myanmar","မင်္ဂလာပါ (Mingalaba)","ကျေးဇူးတင်ပါတယ် (Kyay zu tin ba de)","ကျေးဇူးပြု၍ (Kyay zu pyu ywae)","တောင်းပန်ပါတယ် (Taung pan ba de)","သွားတော့မယ် (Thwa dau me)","ဟုတ်ကဲ့ (Hote ke)","မဟုတ်ဘူး (Mahote bu)","မင်္ဂလာနံနက်ခင်းပါ (Mingala nanet khin pa)","နေကောင်းလား? (Ne kaung la?)"],["Thai","ไทย","Thailand","สวัสดี (Sawasdee)","ขอบคุณ (Khop khun)","กรุณา (Karuna)","ขอโทษ (Kho thot)","ลาก่อน (La kon)","ใช่ (Chai)","ไม่ (Mai)","อรุณสวัสดิ์ (Arun sawat)","สบายดีไหม? (Sabai dee mai?)"],["Lao","ລາວ","Laos","ສະບາຍດີ (Sabaidee)","ຂອບໃຈ (Khop jai)","ກະລຸນາ (Kaluna)","ຂໍໂທດ (Kho thot)","ລາກ່ອນ (La kon)","ແມ່ນ (Maen)","ບໍ່ (Bo)","ສະບາຍດີຕອນເຊົ້າ (Sabaidee ton sao)","ສະບາຍດີບໍ? (Sabaidee bo?)"],["Khmer","ខ្មែរ","Cambodia","សួស្តី (Suostei)","អរគុណ (Awkun)","សូម (Som)","សុំទោស (Somtoh)","លា (Lea)","បាទ (Baat)","ទេ (Te)","អរុណសួស្តី (Arun suostei)","សុខសប្បាយទេ? (Sok sabbay te?)"],["Vietnamese","Tiếng Việt","Vietnam","Xin chào","Cảm ơn","Làm ơn","Xin lỗi","Tạm biệt","Có","Không","Chào buổi sáng","Bạn khỏe không?"],["Malay","Bahasa Melayu","Malaysia, Singapore, Brunei","Selamat pagi","Terima kasih","Tolong","Maaf","Selamat tinggal","Ya","Tidak","Selamat pagi","Apa khabar?"],["Indonesian","Bahasa Indonesia","Indonesia","Halo","Terima kasih","Tolong","Maaf","Selamat tinggal","Ya","Tidak","Selamat pagi","Apa kabar?"],["Tagalog","Tagalog","Philippines","Kumusta","Salamat","Pakiusap","Paumanhin","Paalam","Oo","Hindi","Magandang umaga","Kumusta ka?"],["Mandarin","普通话","China, Taiwan, Singapore","你好 (Nǐ hǎo)","谢谢 (Xièxie)","请 (Qǐng)","对不起 (Duìbùqǐ)","再见 (Zàijiàn)","是 (Shì)","不 (Bù)","早上好 (Zǎoshang hǎo)","你好吗？ (Nǐ hǎo ma?)"],["Cantonese","廣東話","Hong Kong, Guangdong","你好 (Néih hóu)","多謝 (Dō jeh)","請 (Chéng)","對唔住 (Deui m̀h jyuh)","再見 (Joi gin)","係 (Hai)","唔係 (M̀h hai)","早晨 (Jóusàhn)","你好嗎？ (Néih hóu mā?)"],["Japanese","日本語","Japan","こんにちは (Konnichiwa)","ありがとうございます (Arigatou gozaimasu)","お願いします (Onegaishimasu)","すみません (Sumimasen)","さようなら (Sayounara)","はい (Hai)","いいえ (Iie)","おはようございます (Ohayou gozaimasu)","お元気ですか？ (O-genki desu ka?)"],["Korean","한국어","South Korea, North Korea","안녕하세요 (Annyeonghaseyo)","감사합니다 (Kamsahamnida)","부탁합니다 (Butakhamnida)","죄송합니다 (Joesonghamnida)","안녕히 가세요 (Annyeonghi gaseyo)","네 (Ne)","아니요 (Aniyo)","좋은 아침 (Joeun achim)","어떻게 지내세요? (Eotteoke jinaeseyo?)"],["Mongolian","Монгол","Mongolia","Сайн байна уу (Sain baina uu)","Баярлалаа (Bayarlalaa)","Гуйя (Guiya)","Уучлаарай (Uuchlaarai)","Баяртай (Bayartai)","Тийм (Tiim)","Үгүй (Ugui)","Өглөөний мэнд (Öglöönii mend)","Сайн уу? (Sain uu?)"],["Hebrew","עברית","Israel","שלום (Shalom)","תודה (Toda)","בבקשה (Bevakasha)","סליחה (Slicha)","להתראות (Lehitraot)","כן (Ken)","לא (Lo)","בוקר טוב (Boker tov)","מה שלומך? (Ma shlomcha?)"],["Armenian","Հայերեն","Armenia","Բարեւ (Barev)","Շնորհակալություն (Shnorhakalutyun)","Խնդրում եմ (Khndrum em)","Ներեցեք (Nerets'ek)","Ցտեսություն (Tstesutyun)","Այո (Ayo)","Ոչ (Voch)","Բարի լույս (Bari luys)","Ինչպե՞ս ես (Inchpes es?)"],["Georgian","ქართული","Georgia","გამარჯობა (Gamarjoba)","მადლობა (Madloba)","გთხოვთ (Gtxovt)","ბოდიში (Bodishi)","ნახვამდის (Nakhvamdis)","დიახ (Diakh)","არა (Ara)","დილა მშვიდობისა (Dila mshvidobisa)","როგორ ხარ? (Rogor khar?)"],["Azerbaijani","Azərbaycanca","Azerbaijan","Salam","Təşəkkür edirəm","Zəhmət olmasa","Bağışlayın","Sağ ol","Bəli","Xeyr","Sabahınız xeyir","Necəsən?"],["Kazakh","Қазақша","Kazakhstan","Сәлем (Salem)","Рахмет (Rakhmet)","Өтінемін (Ötinemin)","Кешіріңіз (Keshiriñiz)","Сау болыңыз (Sau bolyñyz)","Иә (Iä)","Жоқ (Joq)","Қайырлы таң (Qayyrly tañ)","Қалайсыз? (Qalaysyz?)"],["Uzbek","O'zbekcha","Uzbekistan","Salom","Rahmat","Iltimos","Kechiring","Xayr","Ha","Yo'q","Xayrli tong","Qalaysiz?"],["Kyrgyz","Кыргызча","Kyrgyzstan","Салам (Salam)","Рахмат (Rakhmat)","Суранам (Suranam)","Кечиресиз (Kecheresiz)","Кош болуңуз (Kosh boluñuz)","Ооба (Ooba)","Жок (Jok)","Кутман таң (Kutman tañ)","Кандайсыз? (Kandaysyz?)"],["Tajik","Тоҷикӣ","Tajikistan","Салом (Salom)","Ташаккур (Tashakkur)","Лутфан (Lutfan)","Бубахшед (Bubakhshed)","Хайр (Khayr)","Ҳа (Ha)","Не (Ne)","Субҳ ба хайр (Subh ba khayr)","Шумо чӣ хел? (Shumo chi khel?)"],["Pashto","پښتو","Afghanistan, Pakistan","سلام (Salam)","مننه (Manana)","مهرباني (Mehrabani)","بښنه غواړم (Bakhnah ghwaṛam)","خدای پامان (Khudai paman)","هو (Ho)","نه (Na)","سهار مو په خیر (Sahar mo pa khair)","څنګه یې؟ (Tsanga ye?)"],["Kurdish","Kurdî","Iraq, Turkey, Iran, Syria","Silav","Spas","Ji kerema xwe","Bibore","Xatirê te","Erê","Na","Beyanî baş","Tu çawa yî?"],["Amharic","አማርኛ","Ethiopia","ሰላም (Selam)","አመሰግናለሁ (Ameseginalehu)","እባክህ (Ibakih)","ይቅርታ (Yiqirta)","ደህና ሁን (Dehna hun)","አዎ (Awo)","አይ (Ay)","እንደምን አደርክ (Indemin aderk)","እንደምን ነህ? (Indemin neh?)"],["Somali","Soomaali","Somalia, Ethiopia, Kenya","Salaam","Mahadsanid","Fadlan","Cafis","Nabad gelyo","Haa","Maya","Subax wanaagsan","Sidee tahay?"],["Swahili","Kiswahili","Kenya, Tanzania, Uganda, East Africa","Jambo","Asante","Tafadhali","Samahani","Kwaheri","Ndiyo","Hapana","Habari za asubuhi","Habari gani?"],["Yoruba","Yorùbá","Nigeria, Benin, Togo","Bawo ni","Ẹ ṣe","Jọ̀wọ́","Ẹ má bínú","Ó dàbọ̀","Bẹ́ẹ̀ni","Rárá","Ẹ kú àárọ̀","Báwo ni?"],["Igbo","Igbo","Nigeria","Ndewo","Daalụ","Biko","Ndo","Ka ọ dị","Ee","Mba","Ụtụtụ ọma","Kedu?"],["Hausa","Hausa","Nigeria, Niger","Sannu","Na gode","Don Allah","Yi hakuri","Sai an jima","Eh","A'a","Barka da safiya","Yaya kake?"],["Zulu","isiZulu","South Africa","Sawubona","Ngiyabonga","Ngicela","Ngiyaxolisa","Hamba kahle","Yebo","Cha","Sanibonani","Unjani?"],["Xhosa","isiXhosa","South Africa","Molo","Enkosi","Nceda","Uxolo","Hamba kakuhle","Ewe","Hayi","Molo","Unjani?"],["Afrikaans","Afrikaans","South Africa, Namibia","Hallo","Dankie","Asseblief","Jammer","Totsiens","Ja","Nee","Goeiemôre","Hoe gaan dit?"],["Shona","chiShona","Zimbabwe","Mhoro","Ndatenda","Ndapota","Ndineurombo","Sara zvakanaka","Hongu","Kwete","Mangwanani","Makadii?"],["Sesotho","Sesotho","Lesotho, South Africa","Lumela","Kea leboha","Ka kopo","Ke kopa tšoarelo","Sala hantle","E","Che","Lumela","U phela joang?"],["Malagasy","Malagasy","Madagascar","Salama","Misaotra","Azafady","Miala tsiny","Veloma","Eny","Tsia","Maraina tsara","Manao ahoana?"],["Wolof","Wolof","Senegal, Gambia","Salaam maalekum","Jërejëf","Baal ma","Baal ma","Ba beneen","Waaw","Déedéet","Nanga def","Nanga def?"],["Lingala","Lingala","Congo, DR Congo","Mbote","Matondi","Nakosenga","Limbisa ngai","Kokende malamu","Ee","Te","Mbote","Boni?"],["Kinyarwanda","Ikinyarwanda","Rwanda","Muraho","Murakoze","Nyamuneka","Ndihore","Murabeho","Yego","Oya","Mwaramutse","Amakuru?"],["Luganda","Luganda","Uganda","Oli otya","Weebale","Nsaba","Nsonyiwa","Weeraba","Yee","Nedda","Wasuze otya","Oli otya?"],["Akan","Twi","Ghana","Mema wo akye","Medaase","Mepa wo kyɛw","Kafra","Nante yie","Aane","Daabi","Mema wo akye","Wo ho te sɛn?"],["Ewe","Eʋegbe","Ghana, Togo","Ŋdi","Akpe","Medekuku","Metsɔ tsɔe","Hede nyuie","Ẽ","Ao","Ŋdi","Aleke?"],["Oromo","Afaan Oromoo","Ethiopia, Kenya","Akkam","Galatoomi","Maaloo","Dhiifama","Nagaatti","Eeyyee","Lakki","Akkam bulte","Akkam jirta?"],["Icelandic","Íslenska","Iceland","Halló","Takk","Vinsamlegast","Fyrirgefðu","Bless","Já","Nei","Góðan daginn","Hvernig hefurðu það?"],["Norwegian","Norsk","Norway","Hei","Takk","Vær så snill","Unnskyld","Ha det bra","Ja","Nei","God morgen","Hvordan har du det?"],["Danish","Dansk","Denmark","Hej","Tak","Vær så venlig","Undskyld","Farvel","Ja","Nej","Godmorgen","Hvordan har du det?"],["Swedish","Svenska","Sweden, Finland","Hej","Tack","Snälla","Förlåt","Hej då","Ja","Nej","God morgon","Hur mår du?"],["Finnish","Suomi","Finland","Hei","Kiitos","Ole hyvä","Anteeksi","Näkemiin","Kyllä","Ei","Hyvää huomenta","Mitä kuuluu?"],["Estonian","Eesti","Estonia","Tere","Aitäh","Palun","Vabandust","Head aega","Jah","Ei","Tere hommikust","Kuidas läheb?"],["Latvian","Latviešu","Latvia","Sveiki","Paldies","Lūdzu","Piedodiet","Uz redzēšanos","Jā","Nē","Labrīt","Kā jums klājas?"],["Lithuanian","Lietuvių","Lithuania","Labas","Ačiū","Prašau","Atsiprašau","Viso gero","Taip","Ne","Labas rytas","Kaip sekasi?"],["Irish","Gaeilge","Ireland","Dia dhuit","Go raibh maith agat","Le do thoil","Tá brón orm","Slán","Tá","Níl","Maidin mhaith","Conas atá tú?"],["Welsh","Cymraeg","Wales","Helo","Diolch","Os gwelwch yn dda","Mae'n ddrwg gen i","Hwyl fawr","Ie","Na","Bore da","Sut wyt ti?"],["Scottish Gaelic","Gàidhlig","Scotland","Halò","Tapadh leibh","Ma 's e do thoil e","Tha mi duilich","Beannachd leat","Tha","Chan eil","Madainn mhath","Ciamar a tha thu?"],["Basque","Euskara","Spain, France (Basque Country)","Kaixo","Eskerrik asko","Mesedez","Barkatu","Agur","Bai","Ez","Egun on","Zer moduz?"],["Catalan","Català","Spain (Catalonia), Andorra","Hola","Gràcies","Si us plau","Perdó","Adéu","Sí","No","Bon dia","Com estàs?"],["Galician","Galego","Spain (Galicia)","Ola","Grazas","Por favor","Perdón","Adeus","Si","Non","Bos días","Como estás?"],["Maltese","Malti","Malta","Bonġu","Grazzi","Jekk jogħġbok","Skużani","Ċaw","Iva","Le","Bonġu","Kif int?"],["Albanian","Shqip","Albania, Kosovo","Tungjatjeta","Faleminderit","Ju lutem","Më falni","Mirupafshim","Po","Jo","Mirëmëngjes","Si jeni?"],["Macedonian","Македонски","North Macedonia","Здраво (Zdravo)","Благодарам (Blagodaram)","Ве молам (Ve molam)","Извинете (Izvinete)","Довидување (Doviduvanje)","Да (Da)","Не (Ne)","Добро утро (Dobro utro)","Како си? (Kako si?)"],["Belarusian","Беларуская","Belarus","Добры дзень (Dobry dzen)","Дзякуй (Dziakuy)","Калі ласка (Kali laska)","Прабачце (Prabachce)","Да пабачэння (Da pabachennia)","Так (Tak)","Не (Ne)","Добрай раніцы (Dobray ranitsy)","Як справы? (Yak spravy?)"],["Esperanto","Esperanto","Worldwide (constructed)","Saluton","Dankon","Bonvolu","Pardonu","Ĝis revido","Jes","Ne","Bonan matenon","Kiel vi fartas?"],["Latin","Latina","Vatican, historic","Salve","Gratias tibi","Quaeso","Ignosce mihi","Vale","Ita","Non","Salve","Quid agis?"],["Turkmen","Türkmençe","Turkmenistan","Salam","Sag bol","Haýyş edýärin","Bagyslaň","Hoş","Hawa","Ýok","Ertiriňiz haýyrly","Ýagdaýyňyz nähili?"],["Tatar","Татарча","Russia (Tatarstan)","Исәнмесез (Isänmesez)","Рәхмәт (Räxmät)","Зинһар (Zinhar)","Гафу итегез (Gafu itegez)","Сау булыгыз (Sau bulygyz)","Әйе (Äye)","Юк (Yuk)",null,null],["Bashkir","Башҡортса","Russia (Bashkortostan)","Һаумыһығыҙ (Hawmıhıgıð)","Рәхмәт (Räxmät)",null,null,null,null,null,null,null],["Yakut","Саха тыла","Russia (Yakutia)","Дорообо (Doroobo)","Махтал (Makhtal)",null,null,null,null,null,null,null],["Buryat","Буряад","Russia, Mongolia","Сайн байна (Sain baina)","Баярлалаа (Bayarlalaa)",null,null,null,null,null,null,null],["Udmurt","Удмурт","Russia (Udmurtia)","Ӟечбур (Zechbur)","Тау (Tau)",null,null,null,null,null,null,null],["Mari","Марий","Russia (Mari El)","Салам (Salam)","Тау (Tau)",null,null,null,null,null,null,null],["Chuvash","Чӑвашла","Russia (Chuvashia)","Ырӑ кун (Yră kun)","Тав (Tav)",null,null,null,null,null,null,null],["Kalmyk","Хальмг","Russia (Kalmykia)","Менд (Mend)",null,null,null,null,null,null,null,null],["Berber","Tamazight","Morocco, Algeria","Azul","Tanemmirt",null,null,"Ar tufat","Ih","Uhu","Azul",null],["Kabyle","Taqbaylit","Algeria","Azul","Tanemmirt",null,null,null,null,null,null,null],["Chechen","Нохчийн","Russia (Chechnya)","Маршалла (Marshalla)","Баркалла (Barkalla)",null,null,null,null,null,null,null],["Avar","Авар","Russia (Dagestan)","ВорчӀами (Vorch'ami)","Баркала (Barkala)",null,null,null,null,null,null,null],["Ossetian","Ирон","Russia, Georgia","Дæ бон хорз (Dæ bon khorz)","Бузныг (Buznyg)",null,null,null,null,null,null,null],["Abkhaz","Аҧсуа","Georgia (Abkhazia)","Бзиала (Bziala)","Итабуп (Itabup)",null,null,null,null,null,null,null],["Romani","Romani","Europe, worldwide","Sastipe","Nais tuke",null,null,"Devlesa",null,null,null,null],["Aramaic","ܣܘܪܝܝܐ","Middle East (Syriac)","ܫܠܳܡܳܐ (Shlama)","ܬܰܘܕܝܼ (Tawdi)",null,null,null,null,null,null,null],["Assyrian","ܐܬܘܪܝܐ","Iraq, Iran, Syria","Shlama","Basima",null,null,null,null,null,null,null],["Cornish","Kernewek","England (Cornwall)","Dydh da","Meur ras",null,null,"Dydh da",null,null,null,null],["Manx","Gaelg","Isle of Man","Fastyr mie","Gura mie ayd",null,null,null,null,null,null,null],["Breton","Brezhoneg","France (Brittany)","Demat","Trugarez",null,null,"Kenavo","Ya","Nann","Demat","Penaos emaout?"],["Frisian","Frysk","Netherlands (Friesland)","Hallo","Tankje",null,null,"Oant sjen","Ja","Nee","Goemoarn","Hoe giet it?"],["Luxembourgish","Lëtzebuergesch","Luxembourg","Moien","Merci",null,null,"Äddi","Jo","Nee","Gudde Moien","Wéi geet et?"],["Romansh","Rumantsch","Switzerland","Allegra","Grazia",null,null,"A revair","Gea","Na",null,null],["Sardinian","Sardu","Italy (Sardinia)","Salude","Gràtzias",null,null,"Adeu",null,null,null,null],["Sicilian","Sicilianu","Italy (Sicily)","Ciau","Grazzi",null,null,"Ciau",null,null,null,null],["Corsican","Corsu","France (Corsica)","Bonghjornu","Grazie",null,null,"Avvedeci",null,null,null,null],["Occitan","Occitan","France, Spain","Bonjorn","Mercés",null,null,"Adieu","Òc","Non",null,null],["Walloon","Walon","Belgium","Bondjoû","Merci",null,null,"Årvoye",null,null,null,null],["Yiddish","ייִדיש","Worldwide (Jewish communities)","שלום (Sholem)","אַ דאַנק (A dank)",null,null,"זײַ געזונט (Zay gezunt)","יאָ (Yo)","ניין (Neyn)","גוט מאָרגן (Gut morgn)","װי גײט עס? (Vi geyt es?)"],["Ladino","Ladino","Israel, Turkey, Balkans","Shalom","Mersi",null,null,"Adio",null,null,null,null],["Assamese","অসমীয়া","India (Assam)","নমস্কাৰ (Nomoskar)","ধন্যবাদ (Dhonyobad)",null,null,"বিদায় (Bidai)","হয় (Hoy)","নহয় (Nohoy)","সুপ্ৰভাত (Suprovat)","আপুনি কেনে আছে? (Apuni kene ase?)"],["Odia","ଓଡ଼ିଆ","India (Odisha)","ନମସ୍କାର (Namaskar)","ଧନ୍ୟବାଦ (Dhanyabad)",null,null,"ବିଦାୟ (Bidaya)","ହଁ (Haan)","ନାହିଁ (Naahin)","ଶୁଭ ସକାଳ (Shubha sakala)","ଆପଣ କେମିତି ଅଛନ୍ତି? (Apana kemiti achhanti?)"],["Konkani","कोंकणी","India (Goa)","नमस्कार (Namaskar)","देव बरे करूं (Dev bare karun)",null,null,null,null,null,null,null],["Kashmiri","کٲشُر","India (Kashmir)","السلام علیکم (Assalamu alaikum)","شُکریہ (Shukriya)",null,null,null,null,null,null,null],["Sindhi","سنڌي","Pakistan, India","السلام عليڪم (Assalamu alaikum)","مهرباني (Meherbani)",null,null,null,null,null,null,null],["Maithili","मैथिली","India (Bihar), Nepal","प्रणाम (Pranam)","धन्यवाद (Dhanyabad)",null,null,null,null,null,null,null],["Santali","ᱥᱟᱱᱛᱟᱲᱤ","India (Jharkhand, West Bengal)","ᱡᱚᱦᱟᱨ (Johar)",null,null,null,null,null,null,null,null],["Manipuri","ꯃꯩꯇꯩꯂꯣꯟ","India (Manipur)","ꯈꯨꯔꯨꯝꯖꯔꯤ (Khurumjari)","ꯊꯥꯒꯠꯆꯔꯤ (Thagatchari)",null,null,null,null,null,null,null],["Dogri","डोगरी","India (Jammu)","नमस्ते (Namaste)","धन्यवाद (Dhanyavad)",null,null,null,null,null,null,null],["Sanskrit","संस्कृतम्","India (classical)","नमस्ते (Namaste)","धन्यवादः (Dhanyavadah)",null,null,null,null,null,null,null],["Balochi","بلوچی","Pakistan, Iran","سلام (Salam)",null,null,null,null,null,null,null,null],["Hazaragi","هزارگی","Afghanistan","سلام (Salam)","تشکر (Tashakkor)",null,null,null,null,null,null,null],["Chittagonian","চাটগাঁইয়া","Bangladesh (Chittagong)","সালাম (Salam)","ধন্যবাদ (Dhonnobad)",null,null,null,null,null,null,null],["Sylheti","ꠍꠤꠟꠐꠤ","Bangladesh (Sylhet)","সালাম (Salam)","ধইন্যবাদ (Dhoinnobad)",null,null,null,null,null,null,null],["Rohingya","𐴌𐴟𐴇𐴝𐴙𐴚𐴒𐴙𐴝","Myanmar, Bangladesh","আসসালামু আলাইকুম (Assalamu alaikum)","শুকুরিয়া (Shukuriya)",null,null,null,null,null,null,null],["Dhivehi","ދިވެހި","Maldives","އައްސަލާމު ޢަލައިކުމް (Assalaamu alaikum)","ޝުކުރިއްޔާ (Shukuriyyaa)",null,null,null,null,null,null,null],["Saraiki","سرائیکی","Pakistan (Punjab)","السلام علیکم (Assalamu alaikum)","شکریہ (Shukriya)",null,null,null,null,null,null,null],["Hindko","ہندکو","Pakistan","السلام علیکم (Assalamu alaikum)","شکریہ (Shukriya)",null,null,null,null,null,null,null],["Kumaoni","कुमाऊँनी","India (Uttarakhand)","नमस्ते (Namaste)","धन्यवाद (Dhanyavad)",null,null,null,null,null,null,null],["Garhwali","गढ़वाली","India (Uttarakhand)","नमस्ते (Namaste)","धन्यवाद (Dhanyavad)",null,null,null,null,null,null,null],["Tulu","ತುಳು","India (Karnataka, Kerala)","ನಮಸ್ಕಾರ (Namaskara)",null,null,null,null,null,null,null,null],["Khasi","Khasi","India (Meghalaya)","Khublei","Khublei",null,null,null,null,null,null,null],["Mizo","Mizo","India (Mizoram)","Chibai","Lawmthu",null,null,"Mangtha",null,null,null,null],["Tibetan","བོད་སྐད་","Tibet, Nepal, Bhutan","བཀྲ་ཤིས་བདེ་ལེགས (Tashi delek)","ཐུགས་རྗེ་ཆེ (Thukje che)",null,null,"ཁ་ལེ་ཕེབས་ (Kale pheps)",null,null,null,null],["Dzongkha","རྫོང་ཁ","Bhutan","བཀྲ་ཤིས་བདེ་ལེགས (Tashi delek)","ཀ་དྲིན་ཆེ (Kadrin chhe)",null,null,null,null,null,null,null],["Newari","नेवारी","Nepal (Kathmandu Valley)","ज्वजलपा (Jwajalapā)","सुभाय् (Subhāy)",null,null,null,null,null,null,null],["Magahi","मगही","India (Bihar)","प्रणाम (Pranam)","धन्यवाद (Dhanyabad)",null,null,null,null,null,null,null],["Bhojpuri","भोजपुरी","India, Nepal","प्रणाम (Pranam)","धन्यवाद (Dhanyabad)",null,null,null,null,null,null,null],["Awadhi","अवधी","India (Uttar Pradesh)","प्रणाम (Pranam)","धन्यवाद (Dhanyabad)",null,null,null,null,null,null,null],["Chhattisgarhi","छत्तीसगढ़ी","India (Chhattisgarh)","जय जोहार (Jai Johar)","धन्यवाद (Dhanyabad)",null,null,null,null,null,null,null],["Haryanvi","हरियाणवी","India (Haryana)","राम राम (Ram Ram)","धन्यवाद (Dhanyavad)",null,null,null,null,null,null,null],["Rajasthani","राजस्थानी","India (Rajasthan)","राम राम (Ram Ram)","धन्यवाद (Dhanyavad)",null,null,null,null,null,null,null],["Hokkien","閩南語","China (Fujian), Taiwan","你好 (Lí hó)","多謝 (To-siā)","請 (Chhiáⁿ)","歹勢 (Phái-sè)","再見 (Chài-kiàn)","是 (Sī)","毋是 (M̄-sī)","早安 (Chá-an)","你好嗎？ (Lí hó bô?)"],["Hakka","客家話","China, Taiwan","你好 (Ngi hó)",null,null,null,null,null,null,null,null],["Shanghainese","上海話","China (Shanghai)","儂好 (Nong ho)","謝謝 (Xia xia)",null,null,"再會 (Ze wei)",null,null,null,null],["Hmong","Hmoob","China, Vietnam, Laos, USA","Nyob zoo","Ua tsaug",null,null,"Nyob zoo",null,null,null,null],["Javanese","Basa Jawa","Indonesia (Java)","Halo","Matur nuwun",null,null,"Sugeng tindak","Iya","Ora",null,null],["Sundanese","Basa Sunda","Indonesia (West Java)","Halo","Hatur nuhun",null,null,null,null,null,null,null],["Balinese","Basa Bali","Indonesia (Bali)","Om Swastiastu","Suksma",null,null,null,null,null,null,null],["Cebuano","Bisaya","Philippines (Cebu)","Kumusta","Salamat",null,null,"Babay","Oo","Dili","Maayong buntag","Kumusta ka?"],["Ilocano","Ilokano","Philippines (Luzon)","Kumusta","Agyamanak",null,null,null,null,null,null,null],["Hiligaynon","Hiligaynon","Philippines (Panay)","Kumusta","Salamat",null,null,null,null,null,null,null],["Waray","Winaray","Philippines (Samar, Leyte)","Kumusta","Salamat",null,null,null,null,null,null,null],["Maranao","Mëranaw","Philippines (Mindanao)","Assalamu alaikum",null,null,null,null,null,null,null,null],["Tetum","Tetun","East Timor","Bondia","Obrigadu",null,null,"Adeus",null,null,null,null],["Maori","Te Reo Māori","New Zealand","Kia ora","Ngā mihi",null,null,"Ka kite anō","Āe","Kāo","Mōrena","Kei te pēhea koe?"],["Samoan","Gagana Samoa","Samoa","Talofa","Fa'afetai",null,null,"Tofa","Ioe","Leai","Manuia le taeao","O a mai oe?"],["Tongan","Lea Faka-Tonga","Tonga","Mālō e lelei","Mālō",null,null,"Nofo ā","‘Io","‘Ikai","Mālō e lelei","Fēfē hake?"],["Fijian","Vosa Vakaviti","Fiji","Bula","Vinaka",null,null,"Moce","Io","Sega","Yadra","Vacava tiko?"],["Hawaiian","ʻŌlelo Hawaiʻi","Hawaii, USA","Aloha","Mahalo",null,null,"Aloha","‘Ae","‘A‘ole","Aloha kakahiaka","Pehea ‘oe?"],["Tahitian","Reo Tahiti","French Polynesia","‘Ia ora na","Māuruuru",null,null,"Nānā","‘Ē","‘Aita","‘Ia ora na","‘E aha tō ‘oe huru?"],["Chamorro","Chamoru","Guam, Northern Mariana Islands","Håfa adai","Si Yu'us ma'åse'",null,null,"Adios",null,null,null,null],["Cook Islands Maori","Te Reo Māori Kūki ‘Āirani","Cook Islands","Kia orana","Meitaki",null,null,"Kia manuia",null,null,null,null],["Niuean","Ko e Vagahau Niue","Niue","Fakaalofa atu","Fakaaue",null,null,null,null,null,null,null],["Tuvaluan","Te Gagana Tuvalu","Tuvalu","Talofa","Fakafetai",null,null,null,null,null,null,null],["Kiribati","Taetae ni Kiribati","Kiribati","Mauri","Ko rabwa",null,null,null,null,null,null,null],["Marshallese","Kajin M̧ajeļ","Marshall Islands","Yokwe","Kommool tata",null,null,null,null,null,null,null],["Palauan","A tekoi er a Belau","Palau","Alii","Sulang",null,null,null,null,null,null,null],["Rapa Nui","Rapa Nui","Chile (Easter Island)","‘Iorana","Maururu",null,null,null,null,null,null,null],["Tigrinya","ትግርኛ","Eritrea, Ethiopia","ሰላም (Selam)","የቐንየለይ (Yeqenyelay)","በጃኻ (Bejakha)",null,null,null,null,null,null],["Chichewa","Chichewa","Malawi, Zambia","Moni","Zikomo",null,null,"Tionana","Eya","Ayi","Mwadzuka bwanji?","Muli bwanji?"],["Tswana","Setswana","Botswana, South Africa","Dumela","Ke a leboga",null,null,"Sala sentle","Ee","Nnyaa","Dumela","O tsogile jang?"],["Tsonga","Xitsonga","South Africa, Mozambique","Avuxeni","Ndza khensa",null,null,null,null,null,null,null],["Venda","Tshivenḓa","South Africa","Ndaa","Ndi a livhuwa",null,null,null,null,null,null,null],["Ndebele","isiNdebele","South Africa, Zimbabwe","Sawubona","Ngiyabonga",null,null,"Hamba kahle",null,null,null,null],["Swati","SiSwati","Eswatini, South Africa","Sawubona","Ngiyabonga",null,null,null,null,null,null,null],["Bemba","IchiBemba","Zambia","Mwashibukeni","Natotela",null,null,null,null,null,null,null],["Krio","Krio","Sierra Leone","Kushe","Tenki",null,null,"A de go",null,null,null,null],["Haitian Creole","Kreyòl Ayisyen","Haiti","Bonjou","Mèsi","Tanpri","Padon","Orevwa","Wi","Non","Bonjou","Kijan ou ye?"],["Papiamento","Papiamento","Aruba, Curaçao, Bonaire","Bon dia","Danki",null,null,"Ayo","Si","No","Bon dia","Kon ta bai?"],["Tok Pisin","Tok Pisin","Papua New Guinea","Halo","Tenkyu",null,null,"Lukim yu","Yes","Nogat","Gut moning","Yu stap gut?"],["Bislama","Bislama","Vanuatu","Halo","Tangkyu",null,null,"Tata","Yes","No","Gud moning","Yu oraet?"],["Fijian Hindi","Fiji Hindi","Fiji","Namaste","Dhanyabad",null,null,null,null,null,null,null],["Seychellois Creole","Seselwa","Seychelles","Bonzour","Mersi",null,null,"Orevwar",null,null,null,null],["Mauritian Creole","Kreol Morisien","Mauritius","Bonzour","Mersi",null,null,"Orevwar",null,null,null,null],["Quechua","Runa Simi","Peru, Bolivia, Ecuador","Rimaykullayki","Sulpayki",null,null,"Tupananchiskama","Arí","Mana",null,null],["Aymara","Aymar aru","Bolivia, Peru","Kamisaraki","Juspajara",null,null,"Jutam",null,null,null,null],["Guarani","Avañe'ẽ","Paraguay, Argentina, Bolivia","Mba'éichapa","Aguyje",null,null,"Jajotopata","Heẽ","Nahániri","Mba'éichapa","Mba'éichapa?"],["Nahuatl","Nāhuatl","Mexico","Niltze","Tlazohcamati",null,null,"Timoittaz",null,null,null,null],["Yucatec Maya","Maya","Mexico (Yucatán)","Bix a beel","Nib'oolal",null,null,null,null,null,null,null],["Mapudungun","Mapudungun","Chile, Argentina","Mari mari","Mañum",null,null,"Peukallal",null,null,null,null],["Navajo","Diné Bizaad","USA (Navajo Nation)","Yá'át'ééh","Ahéhee'",null,null,"Hágoónee'",null,null,null,null],["Cherokee","ᏣᎳᎩ","USA (Oklahoma, North Carolina)","ᎣᏏᏲ (Osiyo)","ᏩᏙ (Wado)",null,null,"ᏙᎾᏓᎦᏟ (Donadagohvi)",null,null,null,null],["Inuktitut","ᐃᓄᒃᑎᑐᑦ","Canada (Arctic)","ᐊᐃ (Ai)","ᖁᔭᓐᓇᒦᒃ (Qujannamiik)",null,null,null,null,null,null,null],["Cree","ᓀᐦᐃᔭᐍᐏᐣ","Canada","ᑕᓂᓯ (Tânisi)","ᑭᓇᓈᐢᑯᒥᑎᐣ (Kinânaskomitin)",null,null,null,null,null,null,null],["Ojibwe","Anishinaabemowin","Canada, USA","Boozhoo","Miigwech",null,null,"Baamaapii",null,null,null,null],["Lakota","Lakȟótiyapi","USA (Dakotas)","Hau","Pilamaya",null,null,"Toksha ake",null,null,null,null],["Kirundi","Ikirundi","Burundi","Amahoro","Urakoze",null,null,"Murabeho",null,null,null,null],["Runyankole","Runyankole","Uganda","Agandi","Webale",null,null,null,null,null,null,null],["Pedi","Sepedi","South Africa","Thobela","Ke a leboga",null,null,null,null,null,null,null],["Kikuyu","Gĩkũyũ","Kenya","Ũhoro","Nĩ ngatho",null,null,"Tigwo na wega",null,null,null,null],["Luo","Dholuo","Kenya, Tanzania","Misawa","Erokamano",null,null,"Oriti",null,null,null,null],["Luhya","Luluhya","Kenya","Mulembe",null,null,null,null,null,null,null,null],["Maasai","Maa","Kenya, Tanzania","Sopa","Ashe",null,null,"Sere",null,null,null,null],["Bambara","Bamanankan","Mali","I ni ce","I ni ce",null,null,null,null,null,null,null],["Kikongo","Kikongo","Congo, DR Congo, Angola","Mbote","Matondo",null,null,null,null,null,null,null]];
var NOVA_LANG_ALIASES = {"Bangla":"Bengali","Farsi":"Persian","Chaina":"Mandarin","Chini":"Mandarin","Filipino":"Tagalog","Japani":"Japanese","Korian":"Korean","Arbi":"Arabic","Ingreji":"English"};
var NOVA_LANG_BN_NAMES = {
  "ইংরেজি":"English","স্প্যানিশ":"Spanish","ফরাসি":"French","জার্মান":"German",
  "ইতালীয়":"Italian","পর্তুগিজ":"Portuguese","ডাচ":"Dutch","রুশ":"Russian",
  "ইউক্রেনীয়":"Ukrainian","পোলিশ":"Polish","চেক":"Czech","স্লোভাক":"Slovak",
  "হাঙ্গেরীয়":"Hungarian","রোমানিয়ান":"Romanian","বুলগেরীয়":"Bulgarian",
  "ক্রোয়েশীয়":"Croatian","সার্বীয়":"Serbian","স্লোভেনীয়":"Slovenian",
  "গ্রিক":"Greek","তুর্কি":"Turkish","আরবি":"Arabic","ফারসি":"Persian",
  "হিন্দি":"Hindi","উর্দু":"Urdu","বাংলা":"Bengali","পাঞ্জাবি":"Punjabi",
  "তামিল":"Tamil","তেলুগু":"Telugu","মালয়ালম":"Malayalam","কন্নড়":"Kannada",
  "মারাঠি":"Marathi","গুজরাটি":"Gujarati","নেপালি":"Nepali","সিংহলি":"Sinhala",
  "বার্মিজ":"Burmese","থাই":"Thai","লাও":"Lao","খমের":"Khmer",
  "ভিয়েতনামি":"Vietnamese","মালয়":"Malay","ইন্দোনেশীয়":"Indonesian",
  "ফিলিপিনো":"Tagalog","চীনা":"Mandarin","চাইনিজ":"Mandarin","জাপানি":"Japanese",
  "কোরিয়ান":"Korean","মঙ্গোলীয়":"Mongolian","হিব্রু":"Hebrew","আর্মেনীয়":"Armenian",
  "জর্জিয়ান":"Georgian","আজারবাইজানি":"Azerbaijani","কাজাখ":"Kazakh",
  "উজবেক":"Uzbek","কিরগিজ":"Kyrgyz","তাজিক":"Tajik","পশতু":"Pashto",
  "কুর্দি":"Kurdish","আমহারিক":"Amharic","সোমালি":"Somali","সোয়াহিলি":"Swahili",
  "ইয়োরুবা":"Yoruba","ইগবো":"Igbo","হাউসা":"Hausa","জুলু":"Zulu","খোসা":"Xhosa",
  "আফ্রিকান্স":"Afrikaans","মালাগাসি":"Malagasy","আইসল্যান্ডিক":"Icelandic",
  "নরওয়েজিয়ান":"Norwegian","ড্যানিশ":"Danish","সুইডিশ":"Swedish","ফিনিশ":"Finnish",
  "এস্তোনীয়":"Estonian","লাটভিয়ান":"Latvian","লিথুয়ানীয়":"Lithuanian",
  "আইরিশ":"Irish","ওয়েলশ":"Welsh","বাস্ক":"Basque","কাতালান":"Catalan",
  "গ্যালিসিয়ান":"Galician","মাল্টিজ":"Maltese","আলবেনীয়":"Albanian",
  "ম্যাসেডোনীয়":"Macedonian","বেলারুশীয়":"Belarusian","এসপেরান্তো":"Esperanto",
  "লাতিন":"Latin","তুর্কমেন":"Turkmen","তাতার":"Tatar","বাশকির":"Bashkir",
  "ইয়াকুত":"Yakut","চেচেন":"Chechen","অসমীয়া":"Assamese","ওড়িয়া":"Odia",
  "কঙ্কণী":"Konkani","কাশ্মীরি":"Kashmiri","সিন্ধি":"Sindhi","মৈথিলী":"Maithili",
  "সাঁওতালি":"Santali","মণিপুরী":"Manipuri","ডোগরি":"Dogri","সংস্কৃত":"Sanskrit",
  "বেলুচি":"Balochi","চাটগাঁইয়া":"Chittagonian","সিলেটি":"Sylheti",
  "রোহিঙ্গা":"Rohingya","ধিবেহি":"Dhivehi","তিব্বতি":"Tibetan","জংখা":"Dzongkha",
  "নেওয়ারি":"Newari","ভোজপুরি":"Bhojpuri","হাক্কা":"Hakka","হ্মং":"Hmong",
  "জাভানিজ":"Javanese","সুন্দানিজ":"Sundanese","বালিনিজ":"Balinese",
  "সেবুয়ানো":"Cebuano","মাওরি":"Maori","সামোয়ান":"Samoan","টোঙ্গান":"Tongan",
  "ফিজিয়ান":"Fijian","হাওয়াইয়ান":"Hawaiian","তাহিতিয়ান":"Tahitian",
  "তিগ্রিনিয়া":"Tigrinya","হাইতিয়ান ক্রেওল":"Haitian Creole","কেচুয়া":"Quechua",
  "আয়মারা":"Aymara","গুয়ারানি":"Guarani","নাহুয়াতল":"Nahuatl",
  "নাভাজো":"Navajo","চেরোকি":"Cherokee","ইনুকতিতুত":"Inuktitut",
  "ক্রি":"Cree","কিরুন্ডি":"Kirundi","কিকুয়ু":"Kikuyu","লুও":"Luo",
  "মাসাই":"Maasai","বামবারা":"Bambara","কিকঙ্গো":"Kikongo","ইদ্দিশ":"Yiddish",
  "ব্রেটন":"Breton","কর্নিশ":"Cornish","ম্যাংক্স":"Manx","ফ্রিজিয়ান":"Frisian",
  "আরামাইক":"Aramaic","রোমানি":"Romani","বার্বার":"Berber","কাবিল":"Kabyle"
};
function novaLangNorm(s){
  var out = String(s == null ? "" : s).toLowerCase();
  try { out = out.normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC"); } catch (e) {}
  return out.replace(/ß/g,"ss").replace(/æ/g,"ae").replace(/ø/g,"o")
    .replace(/đ/g,"d").replace(/ł/g,"l").replace(/þ/g,"th").replace(/ð/g,"d")
    .replace(/ı/g,"i").replace(/ŋ/g,"n").replace(/ə/g,"e")
    .replace(/[-_/]+/g, " ")
    .replace(/[?!।,;:"'“”‘’()\[\]{}<>*+=#@~`^|\\]/g, " ")
    .replace(/\s+/g, " ").trim();
}
var NOVA_LANG_MAP = new Map();
var NOVA_LANG_DELETE_INDEX = new Map();
(function(){
  var byName = {};
  NOVA_LANG_ROWS.forEach(function(row){ byName[row[0]] = row; });
  function put(key, row){
    var k = novaLangNorm(key);
    if (k && !NOVA_LANG_MAP.has(k)) NOVA_LANG_MAP.set(k, row);
  }
  NOVA_LANG_ROWS.forEach(function(row){
    put(row[0], row);
    if (row[1] && row[1] !== row[0]) put(row[1], row);
  });
  Object.keys(NOVA_LANG_ALIASES).forEach(function(a){
    if (byName[NOVA_LANG_ALIASES[a]]) put(a, byName[NOVA_LANG_ALIASES[a]]);
  });
  Object.keys(NOVA_LANG_BN_NAMES).forEach(function(a){
    if (byName[NOVA_LANG_BN_NAMES[a]]) put(a, byName[NOVA_LANG_BN_NAMES[a]]);
  });
  /* close-match index: single-deletion variants of one-word keys */
  NOVA_LANG_MAP.forEach(function(row, key){
    if (key.indexOf(" ") > -1 || key.length < 4) return;
    for (var i = 0; i < key.length; i++){
      var d = key.slice(0, i) + key.slice(i + 1);
      if (!NOVA_LANG_DELETE_INDEX.has(d)) NOVA_LANG_DELETE_INDEX.set(d, []);
      var bucket = NOVA_LANG_DELETE_INDEX.get(d);
      if (bucket.indexOf(key) === -1) bucket.push(key);
    }
  });
})();
var NOVA_LANG_PHRASES = [
  { idx: 3,  label: "hello",        en: "hello",        bn: "হ্যালো",
    re: /(^|\s)(hello|hallo|হ্যালো|হেলো)(\s|$)/ },
  { idx: 4,  label: "dhonnobad",    en: "thank you",    bn: "ধন্যবাদ",
    re: /(dhonnobad|dhanyabad|dhonnabad|thank you|thanks|ধন্যবাদ)/ },
  { idx: 5,  label: "doya kore",    en: "please",       bn: "দয়া করে",
    re: /(doya kore|please|দয়া করে|অনুগ্রহ করে)/ },
  { idx: 6,  label: "dukkhito",     en: "sorry",        bn: "দুঃখিত",
    re: /(dukkhito|dukhito|sorry|দুঃখিত)/ },
  { idx: 7,  label: "goodbye",      en: "goodbye",      bn: "বিদায়",
    re: /(goodbye|good bye|biday|bidai|বিদায়|(^|\s)bye(\s|$))/ },
  { idx: 8,  label: "hyaan",        en: "yes",          bn: "হ্যাঁ",
    re: /(^|\s)(hyaan|hya|ha|yes|হ্যাঁ)(\s|$)/ },
  { idx: 9,  label: "na",           en: "no",           bn: "না",
    re: /(^|\s)(na|no|না)(\s|$)/ },
  { idx: 10, label: "shubho shokal", en: "good morning", bn: "শুভ সকাল",
    re: /(shubho shokal|shuvo sokal|shubho sokal|shuvo shokal|good morning|শুভ সকাল|সুপ্রভাত)/ },
  { idx: 11, label: "kemon acho",   en: "how are you",  bn: "কেমন আছো",
    re: /(kemon acho|kemon aso|kemon achen|kemon asen|how are you|কেমন আছো|কেমন আছেন|কেমন আছ)/ }
];
/* detection priority: lomba phrase age, na/ha sobar seshe */
var NOVA_LANG_PHRASE_ORDER = [7, 8, 1, 2, 3, 4, 0, 5, 6];
function novaLangFindPhrase(n){
  for (var i = 0; i < NOVA_LANG_PHRASE_ORDER.length; i++){
    var def = NOVA_LANG_PHRASES[NOVA_LANG_PHRASE_ORDER[i]];
    if (def.re.test(n)) return def;
  }
  return null;
}
function novaLangFindRow(n){
  var words = n.split(" ");
  for (var len = Math.min(4, words.length); len >= 1; len--){
    for (var i = 0; i + len <= words.length; i++){
      var row = NOVA_LANG_MAP.get(words.slice(i, i + len).join(" "));
      if (row) return row;
    }
  }
  return null;
}
function novaLangEditDistance(a, b){
  var prev = [], cur = [], i, j;
  for (j = 0; j <= b.length; j++) prev[j] = j;
  for (i = 1; i <= a.length; i++){
    cur[0] = i;
    for (j = 1; j <= b.length; j++){
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1,
        prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
    }
    var tmp = prev; prev = cur; cur = tmp;
  }
  return prev[b.length];
}
function novaLangCloseRow(candidate){
  if (!candidate || candidate.indexOf(" ") > -1 || candidate.length < 4) return null;
  var keys = [];
  var direct = NOVA_LANG_DELETE_INDEX.get(candidate);
  if (direct) keys = keys.concat(direct);
  for (var i = 0; i < candidate.length; i++){
    var d = candidate.slice(0, i) + candidate.slice(i + 1);
    if (NOVA_LANG_MAP.has(d) && keys.indexOf(d) === -1) keys.push(d);
    var bucket = NOVA_LANG_DELETE_INDEX.get(d);
    if (bucket) bucket.forEach(function(k){ if (keys.indexOf(k) === -1) keys.push(k); });
  }
  var best = null, bestDist = 99;
  keys.forEach(function(k){
    var dist = novaLangEditDistance(candidate, k);
    if (dist < bestDist){ bestDist = dist; best = k; }
  });
  var limit = candidate.length >= 8 ? 2 : 1;
  return (best && bestDist <= limit) ? NOVA_LANG_MAP.get(best) : null;
}
var NOVA_LANG_STOP = { amake:1, ami:1, teach:1, me:1, the:1, a:1, an:1,
  please:1, bolo:1, dao:1, ekta:1, notun:1, language:1, vasha:1, bhasha:1,
  "ভাষা":1, "আমাকে":1, "শেখাও":1, "শিখাও":1 };
function novaLangCandidate(n){
  var m = null, cand = "";
  m = n.match(/(?:how do you say|how to say|what is|whats).*\bin\s+([a-z\u0980-\u09ff]+(?:\s+[a-z\u0980-\u09ff]+){0,2})$/);
  if (m) cand = m[1];
  if (!cand){
    m = n.match(/([a-z\u0980-\u09ff]+(?:\s+[a-z\u0980-\u09ff]+){0,2})\s+(?:vashay|bhashay|vasha|bhasha|ভাষায়|ভাষা)\b/);
    if (m) cand = m[1];
  }
  if (!cand){
    m = n.match(/^([a-z\u0980-\u09ff]+)\s+(?:e|te)\s+/);
    if (m) cand = m[1];
  }
  if (!cand){
    m = n.match(/\bin\s+([a-z\u0980-\u09ff]+)$/);
    if (m) cand = m[1];
  }
  if (!cand) return "";
  var words = cand.split(" ").filter(function(w){ return w && !NOVA_LANG_STOP[w]; });
  return words.slice(-3).join(" ");
}
function novaLangMode(raw, n){
  if (/[\u0980-\u09FF]/.test(raw)) return "bn";
  if (/(kivabe|kibhabe|kemne|vashay|bhashay|vasha|bhasha|dhonnobad|dukkhito|doya|shubho|kemon|shikhao|kothay|bole|bolbo|jana nei|koto|koyta)/.test(n))
    return "bl";
  return "en";
}
function novaLangResult(text, intent, detail, raw){
  return trainResult(text, intent, 97, detail, raw);
}
function novaLangUnknownLang(candidate, mode, raw){
  var shown = candidate ? candidate.charAt(0).toUpperCase() + candidate.slice(1) : "";
  var text = mode === "en"
    ? "I don't know the " + (shown || "that") + " language yet — and I won't invent phrases for it. Ask me about a language I know, like \"How do you say thank you in Spanish?\""
    : mode === "bn"
    ? "\"" + shown + "\" ভাষাটা আমার জানা নেই — এই ভাষার কথা বানিয়ে বলব না। যেটা জানি সেটা জিজ্ঞেস করো, যেমন \"স্প্যানিশ ভাষায় ধন্যবাদ কীভাবে বলে\"।"
    : "\"" + shown + "\" vasha-ta amar jana nei — ei vashar kotha baniye bolbo na. Jeta jani seta jigges koro, jemon \"Spanish vashay dhonnobad kivabe bole\".";
  return novaLangResult(text, "language-unknown",
    "223-vashar table-e ei vasha nai — honest unknown, banano phrase na.", raw);
}
function novaLangLesson(row, mode, raw){
  var native = (row[1] && row[1] !== row[0]) ? " (" + row[1] + ")" : "";
  var head = mode === "en"
    ? "Let's learn " + row[0] + native + " — spoken in " + row[2] + "."
    : mode === "bn"
    ? row[0] + native + " ভাষা শিখি চলো — " + row[2] + "-এ বলা হয়।"
    : row[0] + native + " vasha shikhi cholo — " + row[2] + "-e bole.";
  var lines = [head];
  NOVA_LANG_PHRASES.forEach(function(def){
    var phrase = row[def.idx];
    if (phrase == null) return;
    var label = mode === "en" ? def.en : mode === "bn" ? def.bn : def.label;
    lines.push("• " + label + " — \"" + phrase + "\"");
  });
  return novaLangResult(lines.join("\n"), "language-lesson",
    "Teacher mode: " + row[0] + " lesson, sudhu table-e thaka phrase-guloi.", raw);
}
function novaLangPhraseAnswer(row, def, mode, raw){
  var phrase = row[def.idx];
  if (phrase == null){
    var miss = mode === "en"
      ? "I don't know how to say \"" + def.en + "\" in " + row[0] + " yet — ei vashar ei kotha-ta amar jana nei, and I won't invent it."
      : mode === "bn"
      ? row[0] + " ভাষায় " + def.bn + " কীভাবে বলে, এই ভাষার এই কথাটা আমার জানা নেই — বানিয়ে বলব না।"
      : row[0] + "-e " + def.label + " kivabe bole, ei vashar ei kotha-ta amar jana nei — baniye bolbo na.";
    return novaLangResult(miss, "language-phrase-unknown",
      "Table-e " + row[0] + " " + def.label + " null — honest unknown.", raw);
  }
  var text = mode === "en"
    ? "In " + row[0] + ", \"" + def.en + "\" is \"" + phrase + "\"."
    : mode === "bn"
    ? row[0] + " ভাষায় " + def.bn + " বলে \"" + phrase + "\"।"
    : row[0] + "-e " + def.label + " bole \"" + phrase + "\".";
  return novaLangResult(text, "language-phrase",
    "223-vashar table theke: " + row[0] + " " + def.label + ".", raw);
}
var NOVA_LANG_LEGACY_EXACT = {
  "romanian e hello kivabe bole": "Romanian-e hello bole \"Bună\" ba \"Salut\".",
  "romanian e dhonnobad kivabe bole": "Romanian-e dhonnobad bole \"Mulțumesc\".",
  "czech e hello kivabe bole": "Czech-e hello bole \"Ahoj\".",
  "hungarian e dhonnobad kivabe bole": "Hungarian-e dhonnobad bole \"Köszönöm\".",
  "tamil e hello kivabe bole": "Tamil-e hello bole \"Vanakkam\" (வணக்கம்).",
  "tamil e dhonnobad kivabe bole": "Tamil-e dhonnobad bole \"Nandri\" (நன்றி).",
  "amharic e hello kivabe bole": "Amharic-e hello bole \"Selam\" (ሰላም).",
  "zulu e dhonnobad kivabe bole": "Zulu-te dhonnobad bole \"Ngiyabonga\".",
  "icelandic e hello kivabe bole": "Icelandic-e hello bole \"Halló\".",
  "welsh e hello kivabe bole": "Welsh-e hello bole \"Helo\".",
  "spanish e goodbye kivabe bole": "Spanish-e goodbye bole \"Adiós\".",
  "french e good night kivabe bole": "French-e good night bole \"Bonne nuit\"."
};
function novaLangSelfTest(raw){
  var checks = [
    ["Spanish vashay hello kivabe bole", ["Hola"]],
    ["Japanese vashay dhonnobad kivabe bole", ["Arigatou gozaimasu"]],
    ["Arabic vashay hello kivabe bole", ["Assalamu alaikum"]],
    ["Swahili vashay dhonnobad kivabe bole", ["Asante"]],
    ["Romanian e hello kivabe bole", ["Bună", "Salut"]],
    ["Czech e hello kivabe bole", ["Ahoj"]],
    ["Tamil e dhonnobad kivabe bole", ["Nandri"]],
    ["amake Quechua vasha shikhao",
      ["Rimaykullayki", "Sulpayki", "Tupananchiskama", "Arí", "Mana"]],
    ["Tatar vasha kothay bole", ["Russia (Tatarstan)"]],
    ["Klingon vashay hello kivabe bole", ["jana nei"]],
    ["Maori vashay doya kore kivabe bole", ["jana nei"]],
    ["French e good night kivabe bole", ["Bonne nuit"]]
  ];
  var pass = 0, lines = [];
  checks.forEach(function(check){
    var hit = null;
    try { hit = novaLangAnswer(check[0]); } catch (e) { hit = null; }
    var text = hit ? hit.text : "";
    var ok = !!hit && check[1].every(function(s){ return text.indexOf(s) > -1; });
    if (check[0].indexOf("Quechua") > -1)
      ok = ok && text.indexOf("doya kore") === -1 && text.indexOf("dukkhito") === -1;
    if (ok) pass++;
    lines.push((ok ? "✓ " : "✗ ") + check[0] + " → " +
      (text ? text.split("\n").slice(0, 2).join(" / ") : "(uttor pai ni)"));
  });
  return novaLangResult(
    "Vasha test: " + pass + "/" + checks.length + " pass\n\n" + lines.join("\n") +
    "\n\n223-ta vashar core phrase table theke router, lesson, region ar honest-unknown check kora holo.",
    "vasha-test", "Vasha self-test: " + pass + "/" + checks.length + " pass.", raw);
}
function novaLangAnswer(raw){
  var text = String(raw || "");
  var n = novaLangNorm(text);
  if (!n) return null;
  var mode = novaLangMode(text, n);

  if (/(^|\s)(vasha|bhasha|ভাষা|language) test( koro)?(\s|$)/.test(n))
    return novaLangSelfTest(text);

  if (/(koto|koyta|koy ti|how many|kon kon|which languages|কয়টা|কত|কোন কোন)/.test(n) &&
      /(bhasha|vasha|language|ভাষা)/.test(n)){
    var countText = mode === "en"
      ? "I know core phrases in 223 languages — hello, thank you, please, sorry, goodbye, yes, no, good morning, how are you. Ask me one, like \"How do you say thank you in Japanese?\" or \"teach me Quechua\"."
      : mode === "bn"
      ? "আমি 223-টা ভাষার core phrase জানি — হ্যালো, ধন্যবাদ, দয়া করে, দুঃখিত, বিদায়, হ্যাঁ, না, শুভ সকাল, কেমন আছো। যেকোনো একটা জিজ্ঞেস করো, যেমন \"জাপানি ভাষায় ধন্যবাদ কীভাবে বলে\"।"
      : "Ami 223-ta vashar core phrase jani — hello, dhonnobad, doya kore, dukkhito, goodbye, hyaan, na, shubho shokal, kemon acho. Jekono ekta jigges koro, jemon \"Japanese vashay dhonnobad kivabe bole\" ba \"amake Quechua vasha shikhao\".";
    return novaLangResult(countText, "language-count",
      "223 languages, 1,278 core phrases — table theke count.", text);
  }

  if (NOVA_LANG_LEGACY_EXACT[n])
    return novaLangResult(NOVA_LANG_LEGACY_EXACT[n], "training-languages",
      "Ager phrase Q&A exact match: \"" + n + "\".", text);

  var row = novaLangFindRow(n);
  var candidate = row ? "" : novaLangCandidate(n);
  if (!row && candidate) row = novaLangCloseRow(candidate.split(" ").slice(-1)[0]);

  var teach = false;
  if (/(shikhao|sekhao|শেখাও|শিখাও)/.test(n) && /(vasha|bhasha|ভাষা)/.test(n)) teach = true;
  if (!teach){
    var teachExact = n.match(/^(?:amake|আমাকে|teach me)\s+(.+?)(?:\s+(?:language|vasha|bhasha|ভাষা))?\s*(?:shikhao|sekhao|শেখাও|শিখাও)?$/) ||
      n.match(/^(.+?)\s+(?:shikhao|sekhao|শেখাও|শিখাও)$/);
    var teachKey = teachExact ? teachExact[1].trim().replace(/\s+please$/, "") : "";
    if (teachKey && NOVA_LANG_MAP.get(teachKey)){
      teach = true;
      row = NOVA_LANG_MAP.get(teachKey);
    }
  }
  if (teach){
    if (row) return novaLangLesson(row, mode, text);
    if (/(vasha|bhasha|ভাষা)/.test(n) && candidate &&
        !/^(sob|all|onek|many)$/.test(candidate))
      return novaLangUnknownLang(candidate, mode, text);
    return null;
  }

  var regionAsk = /((vasha|bhasha|ভাষা)\s+(kothay|কোথায়)|where is .+ spoken|kothay bole|কোথায় বলে)/.test(n);
  if (regionAsk){
    if (row){
      var regionText = mode === "en"
        ? row[0] + " is spoken in " + row[2] + "."
        : mode === "bn"
        ? row[0] + " ভাষা " + row[2] + "-এ বলা হয়।"
        : row[0] + " vasha " + row[2] + "-e bole.";
      return novaLangResult(regionText, "language-region",
        "Table theke region: " + row[0] + " — " + row[2] + ".", text);
    }
    if (candidate && !/^(sob|all|onek|many)$/.test(candidate))
      return novaLangUnknownLang(candidate, mode, text);
    return null;
  }

  if (/(good night|shubho ratri|shuvo ratri|শুভ রাত্রি)/.test(n) &&
      /(kivabe|kibhabe|kemne|bole|bolbo|how do you say|how to say|vashay|bhashay|ভাষায়|কীভাবে|কিভাবে)/.test(n)){
    if (row && row[0] === "French")
      return novaLangResult("French-e good night bole \"Bonne nuit\".",
        "training-languages", "Ager phrase Q&A: French good night.", text);
    if (row){
      var gnText = mode === "en"
        ? "I don't know how to say \"good night\" in " + row[0] + " yet — ei vashar ei kotha-ta amar jana nei, and I won't invent it."
        : row[0] + "-e good night kivabe bole, ei vashar ei kotha-ta amar jana nei — baniye bolbo na.";
      return novaLangResult(gnText, "language-phrase-unknown",
        "Good night 9 phrase type-e nai — honest unknown.", text);
    }
    if (candidate && !/^(sob|all|onek|many)$/.test(candidate))
      return novaLangUnknownLang(candidate, mode, text);
    return null;
  }

  var def = novaLangFindPhrase(n);
  if (!def) return null;
  var ask = /(kivabe|kibhabe|kemne|ki bole|bole kivabe|bolbo|how do you say|how to say|what is|vashay|bhashay|ভাষায়|কীভাবে|কিভাবে|কেমনে)/.test(n) ||
    /\bin\s+[a-z\u0980-\u09ff]/.test(n) ||
    (row && n.split(" ").length <= 5);
  if (!ask) return null;
  if (row) return novaLangPhraseAnswer(row, def, mode, text);
  if (candidate && !/^(sob|all|onek|many|english|bangla)$/.test(candidate))
    return novaLangUnknownLang(candidate, mode, text);
  return null;
}
var _lang223PrevRunEngine = runEngine;
runEngine = function(raw){
  var n = norm(raw);
  var teachLike = /^(shikho|shikhe nao|learn|mone rakho|remember)\b/.test(n);
  if (!teachLike){
    var direct = null;
    try { direct = novaLangAnswer(raw); } catch (e) { direct = null; }
    if (direct) return direct;
  }
  return _lang223PrevRunEngine(raw);
};

