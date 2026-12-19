"use client";

import { useEffect, useRef, useState } from "react";

// Fatiha interview subtitles (English + Arabic), prepared Dec 19, 2026.
// YouTube does not allow attaching captions to another channel's video,
// so these render as readable, tappable subtitle lines under the embed.
// The same cues are saved as WebVTT (pku-interview-en.vtt / -ar.vtt) so a
// hosted player can use them as real CC tracks later.
const VIDEO_ID = "koRtGUw68tU";

const english: [number, string, string][] = [
  [34, "0:34", "My name is Fatiha Abd al-Razzaq."],
  [34, "0:34", "I am a mother of two girls, living in the United States."],
  [40, "0:40", "I work in social services, with people who have disabilities or chronic diseases."],
  [49, "0:49", "When my daughter was born, I was surprised that the hospital took a blood test from her"],
  [57, "0:57", "heel."],
  [65, "1:05", "They told me it was a routine check-up."],
  [73, "1:13", "My first daughter's test had been normal."],
  [80, "1:20", "I asked what would happen if I refused."],
  [88, "1:28", "They said the state requires every hospital to do these early-diagnosis tests for"],
  [95, "1:35", "newborns, and the hospital would be held responsible if it skipped them."],
  [104, "1:44", "After the test, hospitals in Boston and Children's National in Washington called us"],
  [114, "1:54", "urgently: pack your bags, bring the baby and your husband, and arrange care for your"],
  [122, "2:02", "other daughter."],
  [131, "2:11", "The reception was frightening, and I cried."],
  [139, "2:19", "The hospital director told me she would cry with me, and she did."],
  [148, "2:28", "Then she said the sentence: your daughter has a rare disease."],
  [155, "2:35", "It affects about 1 in 10,000 children in America, and your daughter is one of them."],
  [162, "2:42", "Because it is genetic, I was told I must stop working or studying and be trained to"],
  [169, "2:49", "become my daughter's own doctor."],
  [177, "2:57", "I would manage her diet at home, because caregivers cannot be trusted with the precise"],
  [185, "3:05", "feeding her developing brain needs in the first five years."],
  [194, "3:14", "The disease is phenylketonuria, PKU."],
  [194, "3:14", "An enzyme in the liver fails to break down phenylalanine into tyrosine, which the brain"],
  [203, "3:23", "needs for normal intelligence."],
  [211, "3:31", "If she eats ordinary protein, like meat or fish, phenylalanine builds up and causes"],
  [220, "3:40", "intellectual disability."],
  [227, "3:47", "There is no cure."],
  [234, "3:54", "Management is a diet that replaces natural protein with an amino-acid formula."],
  [241, "4:01", "PKU has three types."],
  [241, "4:01", "My daughter has the classic form, with almost no enzyme activity."],
  [248, "4:08", "She is limited to about 4 grams of phenylalanine-bearing protein."],
  [256, "4:16", "If she eats one egg, she may eat nothing else for 24 hours."],
  [264, "4:24", "The formula gives her all the protein she needs, with concentrated tyrosine and only a"],
  [272, "4:32", "tiny amount of phenylalanine, which must stay under about 200 milligrams a day, to"],
  [281, "4:41", "support her growth."],
  [289, "4:49", "We took training courses, and the baby responded well."],
  [297, "4:57", "In the newborn period we tested her blood three times a week."],
  [304, "5:04", "We measured everything she ate and sent a report to the hospital every night."],
  [312, "5:12", "Travelling to Morocco became a problem."],
  [319, "5:19", "I had worked in aviation, so I knew luggage can be lost or damaged, and her formula"],
  [327, "5:27", "travels in my suitcase."],
  [336, "5:36", "In Rabat in 2014, hospital staff did not know the disease or the test."],
  [343, "5:43", "After that difficult trip, I decided not to return to Morocco until I understood what"],
  [351, "5:51", "support existed there."],
  [367, "6:07", "I began searching for PKU patients in Morocco."],
  [367, "6:07", "I asked hospitals whether they had such cases."],
  [376, "6:16", "I carried formula and low-protein food, and I approached embassies for help."],
  [383, "6:23", "In November 2019, I was contacted about a mother whose husband had left her with three"],
  [391, "6:31", "completely disabled children, children who should have been healthy."],
  [399, "6:39", "I sent amino acids immediately for the children, aged about 4, 8 and 15."],
  [406, "6:46", "I trained the mother, who speaks only Tamazight, in the diet."],
  [415, "6:55", "Two months later she called me in tears and turned on her camera."],
  [423, "7:03", "The children were walking."],
  [431, "7:11", "They were no longer in wheelchairs."],
  [440, "7:20", "I rushed to the embassies and joined an association already working in this field."],
  [448, "7:28", "Its president welcomed my project and put me in charge of it."],
  [455, "7:35", "The children's recoveries felt like miracles."],
  [461, "7:41", "Children who could not speak, because protein was damaging their brains, began talking,"],
  [471, "7:51", "attending school, and becoming normal children."],
  [488, "8:08", "Our families became like one family."],
  [495, "8:15", "The U.S."],
  [504, "8:24", "embassy helped us greatly, with interventions and meetings with the health minister and"],
  [514, "8:34", "the administrations concerned, while we waited for official recognition and coverage of"],
  [522, "8:42", "the disease."],
  [545, "9:05", "Recognition proved difficult, but the state responded strongly, moved by the"],
  [551, "9:11", "before-and-after testimonies."],
  [560, "9:20", "At our first meeting with the health minister, in 2020 and 2021, he asked us to prepare a"],
  [568, "9:28", "file, and doctors to produce a scientific report as the basis for recognition."],
  [574, "9:34", "We hold annual conferences, a families' meeting and a doctors' meeting, for awareness,"],
  [582, "9:42", "diagnosis and follow-up."],
  [591, "9:51", "Recognition is now close."],
  [599, "9:59", "Two obstacles remain: the population directorate must launch newborn screening, and the"],
  [600, "10:00", "pharmacy directorate must register amino acids as medicines."],
  [608, "10:08", "Officials first classed the formula as a food supplement."],
  [615, "10:15", "But for these children it is their medicine."],
  [625, "10:25", "With it, a child is normal."],
  [631, "10:31", "Without it, disabled, with consequences for the whole family."],
  [640, "10:40", "Investing in the child produces a healthy citizen, a doctor, a teacher, not a burden."],
  [655, "10:55", "In America there is no helplessness."],
  [655, "10:55", "Strong psychological and practical support surrounds the parents and the child."],
  [663, "11:03", "Thanks to early diagnosis, my daughter needed no psychological, speech or movement"],
  [670, "11:10", "therapy."],
  [679, "11:19", "On the strict diet she is entirely normal: school, swimming, ordinary activities."],
  [686, "11:26", "Nobody would guess anything is different."],
  [693, "11:33", "My suffering came from the Moroccan children."],
  [702, "11:42", "At five or six, my daughter began resisting the formula."],
  [710, "11:50", "She asked why God made her this way, and begged for just one egg, which we could not give"],
  [716, "11:56", "her."],
  [724, "12:04", "But after attending the first conference in Morocco in 2022, and seeing the condition of"],
  [731, "12:11", "untreated children, she committed to the diet."],
  [740, "12:20", "Now she asks me to find solutions for those children."],
  [747, "12:27", "My message to mothers: PKU is not the only such disease."],
  [755, "12:35", "In America, some 87 nutrition-related conditions are screened for, and children kept on"],
  [763, "12:43", "the right diet are normal."],
  [772, "12:52", "In Morocco, families have disabled children without knowing why."],
  [779, "12:59", "The testing available in America is not available the same way in Morocco."],
  [795, "13:15", "If a disability has a solution, why condemn children to it?"],
  [802, "13:22", "A professor working with us found the screening test could be done at the University of"],
  [809, "13:29", "Oujda for about 20 dirhams."],
  [818, "13:38", "Twenty dirhams to save many people."],
  [826, "13:46", "But the project is still under study, and it needs the state's combined efforts."],
  [841, "14:01", "My life changed."],
  [841, "14:01", "I devoted my time to these children, and God placed helpers in my path as the project"],
  [848, "14:08", "grew."],
  [857, "14:17", "There is no feeling like changing a child from disabled to normal."],
  [865, "14:25", "But some children died."],
  [873, "14:33", "They were diagnosed and put on a diet with no product available, and rural families"],
  [873, "14:33", "imposed severe diets that caused deaths."],
  [882, "14:42", "In 2023, visiting doctors intervened in catastrophic cases, with immediate hospital"],
  [891, "14:51", "admissions."],
  [897, "14:57", "Our annual scientific conference brings specialists from Europe, America and Arab"],
  [904, "15:04", "countries to discuss diagnosis and treatment."],
  [904, "15:04", "A second day is a camp offering consultations."],
  [913, "15:13", "Sometimes the diagnosis is wrong."],
  [919, "15:19", "I currently have three cases treated wrongly for PKU who in fact have other diseases."],
  [928, "15:28", "The camp corrects their treatment, with speech and other specialist sessions for mothers"],
  [936, "15:36", "and children."],
  [952, "15:52", "Children's National Hospital instructed its specialists to follow up any complicated case"],
  [960, "16:00", "emailed from Morocco."],
  [969, "16:09", "This is the duty of Moroccans living abroad: having crossed the sea to a better life, we"],
  [985, "16:25", "should bring that good back home."],
  [992, "16:32", "My daughter attends PKU camps in America."],
  [1000, "16:40", "There, children who feel singled out by their condition meet others like themselves."],
  [1013, "16:53", "They take cooking classes, taste foods, play games, and spend a weekend together."],
  [1023, "17:03", "The bonds they form make children who were not following the diet stick to it, and"],
  [1030, "17:10", "psychologists' sessions give them strength."],
  [1046, "17:26", "American PKU associations now also organize efforts to support Moroccan children, and"],
  [1053, "17:33", "that encourages me to keep going."],
  [1068, "17:48", "My final messages."],
  [1076, "17:56", "To mothers: there is hope."],
  [1085, "18:05", "Follow the diet seriously, and do not give in out of pity, because the child who resists"],
  [1092, "18:12", "today will live a normal life tomorrow."],
  [1100, "18:20", "And to the state: please start early diagnosis nationwide to save these children, and"],
  [1108, "18:28", "make the products available."],
  [1117, "18:37", "We succeeded in bringing the products in and registering them, but they are still"],
  [1126, "18:46", "classified as food supplements, not medicines."]
];

const arabic: [number, string, string][] = [
  [34, "0:34", "اسمي فتيحة عبد الرازق، أم لطفلتين مقيمة بالولايات المتحدة."],
  [40, "0:40", "أشتغل في الخدمات الاجتماعية مع ذوي الإعاقات والأمراض المزمنة."],
  [57, "0:57", "بعد ولادة ابنتي فوجئت بأن المستشفى أجرى لها تحليلًا من كعب القدم."],
  [65, "1:05", "قالوا لي إنه فحص روتيني، وتحليل ابنتي الأولى كان سليمًا."],
  [80, "1:20", "سألت ماذا سيحدث إن رفضت، فقالوا إن الدولة تُلزم كل مستشفى بتحاليل التشخيص المبكر للمواليد"],
  [88, "1:28", "الجدد، والمستشفى يتحمل المسؤولية إن تخطاها."],
  [104, "1:44", "بعد التحليل اتصل بنا مستشفى في بوسطن ومستشفى الأطفال الوطني بواشنطن وطلبا حضورنا فورًا مع"],
  [114, "1:54", "الرضيعة وزوجي وترتيب رعاية لابنتنا الأخرى."],
  [122, "2:02", "كان الاستقبال مخيفًا وبكيت، وقالت لي مديرة المستشفى إنها ستبكي معي، وفعلت."],
  [139, "2:19", "ثم قالت الجملة: ابنتك مصابة بمرض نادر يصيب واحدًا من كل عشرة آلاف طفل في أمريكا، وابنتك"],
  [148, "2:28", "واحدة منهم."],
  [155, "2:35", "ولأنه مرض وراثي، قيل لي إن عليّ ترك العمل أو الدراسة وتلقي تكوين لأصبح طبيبة ابنتي وأدير"],
  [169, "2:49", "حميتها في البيت، لأن السنوات الخمس الأولى حاسمة لنمو الدماغ ولا يمكن الوثوق بمقدمي"],
  [177, "2:57", "الرعاية في التغذية الدقيقة."],
  [194, "3:14", "المرض هو الفينيل كيتونوريا، PKU."],
  [203, "3:23", "إنزيم في الكبد لا يحوّل الفينيل ألانين إلى تيروزين الذي يحتاجه الدماغ لذكاء طبيعي."],
  [211, "3:31", "إن أكلت بروتينًا عاديًا كاللحم أو السمك يتراكم الفينيل ألانين ويسبب إعاقة ذهنية."],
  [220, "3:40", "لا يوجد علاج شافٍ؛ التدبير هو حمية تعوّض البروتين الطبيعي بتركيبة أحماض أمينية."],
  [234, "3:54", "للمرض ثلاثة أنواع، وابنتي من النوع الكلاسيكي بلا نشاط إنزيمي تقريبًا."],
  [241, "4:01", "حدّها نحو 4 غرامات من البروتين الحامل للفينيل ألانين؛ بيضة واحدة تعني منع أي طعام آخر"],
  [248, "4:08", "لمدة 24 ساعة."],
  [264, "4:24", "التركيبة تعطيها كل البروتين الذي تحتاجه مع تيروزين مركز وكمية ضئيلة فقط من الفينيل ألانين"],
  [272, "4:32", "يجب أن تبقى تحت نحو 200 ملغ يوميًا لدعم نموها."],
  [281, "4:41", "تلقينا تكوينًا واستجابت الطفلة جيدًا."],
  [297, "4:57", "في فترة حديثي الولادة كنا نجري التحاليل ثلاث مرات في الأسبوع، ونقيس كل ما تأكله، ونرسل"],
  [304, "5:04", "تقريرًا كل ليلة إلى المستشفى."],
  [312, "5:12", "السفر إلى المغرب أصبح مشكلة؛ كنت أشتغل في الطيران وأعرف أن الحقائب قد تضيع أو تتلف،"],
  [327, "5:27", "وتركيبتها تسافر في حقيبتي."],
  [336, "5:36", "في الرباط سنة 2014 لم يكن المستشفى يعرف المرض ولا التحليل."],
  [343, "5:43", "بعد تلك الرحلة الصعبة قررت ألا أعود إلى المغرب حتى أفهم ما الدعم الموجود هناك."],
  [367, "6:07", "بدأت أبحث عن مرضى PKU في المغرب، أسأل المستشفيات إن كانت لديها حالات، وأحمل التركيبة"],
  [376, "6:16", "والطعام قليل البروتين، وأقصد السفارات طلبًا للمساعدة."],
  [383, "6:23", "في نوفمبر 2019 وصلتني حالة أم تركها زوجها مع ثلاثة أطفال معاقين تمامًا، أطفال كان ينبغي"],
  [391, "6:31", "أن يكونوا أصحاء."],
  [406, "6:46", "أرسلت الأحماض الأمينية فورًا للأطفال، أعمارهم نحو 4 و8 و15 سنة، ودرّبت الأم، التي تتكلم"],
  [415, "6:55", "الأمازيغية فقط، على الحمية."],
  [423, "7:03", "بعد شهرين اتصلت بي باكية وشغّلت الكاميرا: الأطفال أصبحوا يمشون وتركوا الكراسي المتحركة."],
  [440, "7:20", "أسرعت إلى السفارات والتحقت بجمعية عاملة في الميدان، فرحّب رئيسها بمشروعي وجعلني مسؤولة"],
  [448, "7:28", "عنه."],
  [461, "7:41", "تعافي الأطفال بدا كالمعجزات: أطفال لم يكونوا يتكلمون لأن البروتين كان يؤذي أدمغتهم بدأوا"],
  [478, "7:58", "يتكلمون ويدرسون وأصبحوا طبيعيين."],
  [488, "8:08", "أصبحت عائلاتنا كعائلة واحدة."],
  [504, "8:24", "السفارة الأمريكية ساعدتنا كثيرًا بتدخلات ولقاءات مع وزير الصحة والإدارات المعنية، في"],
  [522, "8:42", "انتظار الاعتراف الرسمي بالمرض والتكفل به."],
  [545, "9:05", "الاعتراف كان صعبًا، لكن الدولة تجاوبت بقوة متأثرة بشهادات قبل وبعد."],
  [551, "9:11", "في أول لقاء مع وزير الصحة سنتي 2020 و2021 طلب إعداد ملف وتقرير علمي من الأطباء أساسًا"],
  [568, "9:28", "للاعتراف."],
  [582, "9:42", "ننظم مؤتمرات سنوية، لقاءً للأسر ولقاءً للأطباء، للتوعية والتشخيص والمتابعة."],
  [591, "9:51", "الاعتراف قريب الآن، ويبقى عائقان: مديرية السكان يجب أن تطلق تشخيص المواليد الجدد، ومديرية"],
  [600, "10:00", "الصيدلة يجب أن تسجل الأحماض الأمينية أدوية."],
  [615, "10:15", "المسؤولون صنفوها أولًا مكملات غذائية، لكنها عند هؤلاء الأطفال دواؤهم: بها يكون الطفل"],
  [625, "10:25", "طبيعيًا وبدونها معاقًا، بعواقب على العائلة كلها."],
  [640, "10:40", "الاستثمار في الطفل ينتج مواطنًا سليمًا، طبيبًا، معلمًا، لا عبئًا."],
  [655, "10:55", "في أمريكا لا يوجد عجز؛ دعم نفسي وعملي قوي يحيط بالوالدين والطفل."],
  [663, "11:03", "بفضل التشخيص المبكر لم تحتج ابنتي أي علاج نفسي أو نطقي أو حركي."],
  [670, "11:10", "بالحمية الصارمة هي طبيعية تمامًا: مدرسة وسباحة وأنشطة عادية، ولا أحد يخمن أن شيئًا"],
  [686, "11:26", "مختلفًا."],
  [693, "11:33", "معاناتي جاءت من أطفال المغرب."],
  [702, "11:42", "في الخامسة أو السادسة بدأت ابنتي ترفض التركيبة وتسأل لماذا خلقها الله هكذا وتطلب بيضة"],
  [716, "11:56", "واحدة فقط لم نستطع إعطاءها إياها."],
  [724, "12:04", "لكن بعد حضور المؤتمر الأول في المغرب سنة 2022 ورؤية حال الأطفال غير المعالجين التزمت"],
  [731, "12:11", "بالحمية، والآن تطلب مني إيجاد حلول لهؤلاء الأطفال."],
  [747, "12:27", "رسالتي للأمهات: ليست PKU وحدها؛ في أمريكا 87 مرضًا مرتبطًا بالتغذية يُشخَّص مبكرًا"],
  [763, "12:43", "وأطفاله طبيعيون بالحمية الصحيحة، بينما في المغرب أسر لديها أطفال معاقون دون معرفة السبب."],
  [779, "12:59", "التحاليل المتوفرة في أمريكا ليست متوفرة بالطريقة نفسها في المغرب."],
  [795, "13:15", "إن كانت الإعاقة لها حل فلماذا نحكم على الأطفال بها؟"],
  [809, "13:29", "أستاذ يعمل معنا وجد أن تحليل التشخيص يمكن إجراؤه بجامعة وجدة بنحو 20 درهمًا فقط."],
  [826, "13:46", "عشرون درهمًا لإنقاذ كثيرين، لكن المشروع ما زال قيد الدراسة ويحتاج تضافر جهود الدولة."],
  [841, "14:01", "تغيرت حياتي؛ كرّست وقتي لهؤلاء الأطفال ووضع الله مساعدين في طريقي مع نمو المشروع."],
  [848, "14:08", "لا شعور يشبه تحويل طفل من معاق إلى طبيعي."],
  [857, "14:17", "لكن بعض الأطفال ماتوا: شُخّصوا ووُضعت لهم حمية دون توفر المنتوج، ففرضت أسر قروية حميات"],
  [873, "14:33", "قاسية سببت وفيات."],
  [882, "14:42", "في 2023 تدخل أطباء زائرون في حالات كارثية بإدخالات فورية للمستشفى."],
  [897, "14:57", "مؤتمرنا العلمي السنوي يجمع مختصين من أوروبا وأمريكا والدول العربية لمناقشة التشخيص"],
  [904, "15:04", "والعلاج، واليوم الثاني مخيم للفحوصات."],
  [919, "15:19", "أحيانًا يكون التشخيص خاطئًا؛ لديّ حاليًا ثلاث حالات عولجت خطأً على أنها PKU وهي أمراض"],
  [928, "15:28", "أخرى، والمخيم يصحح علاجها مع جلسات نطق ومختصين آخرين للأمهات والأطفال."],
  [952, "15:52", "مستشفى الأطفال الوطني وجّه مختصيه لمتابعة أي حالة معقدة تُرسل من المغرب."],
  [969, "16:09", "هذا واجب المغاربة المقيمين بالخارج: بعد عبور البحر إلى حياة أفضل علينا أن نعيد ذلك الخير"],
  [985, "16:25", "إلى الوطن."],
  [1000, "16:40", "ابنتي تحضر مخيمات PKU في أمريكا حيث يلتقي الأطفال الذين يشعرون أنهم وحدهم بأمثالهم،"],
  [1013, "16:53", "يأخذون دروس طبخ ويتذوقون الأطعمة ويلعبون ويمضون عطلة نهاية أسبوع معًا."],
  [1030, "17:10", "الروابط التي تتكون تجعل غير الملتزمين بالحمية يلتزمون بها، وجلسات النفسانيين تمنحهم القوة."],
  [1046, "17:26", "جمعيات PKU الأمريكية بدأت أيضًا تنظم جهودًا لدعم أطفال المغرب، وهذا يشجعني على الاستمرار."],
  [1068, "17:48", "رسالتي الأخيرة."],
  [1076, "17:56", "للأمهات: هناك أمل."],
  [1085, "18:05", "التزموا بالحمية بجدية ولا تحنّوا على الأطفال بدافع الشفقة، لأن الطفل الذي يرفض اليوم"],
  [1100, "18:20", "سيعيش حياة طبيعية غدًا."],
  [1108, "18:28", "وللدولة: ابدأوا التشخيص المبكر على الصعيد الوطني لإنقاذ هؤلاء الأطفال ووفّروا المنتوجات."],
  [1117, "18:37", "نجحنا في إدخال المنتوجات وتسجيلها، لكنها ما تزال تُصنف مكملات غذائية لا أدوية."]
];

function SubtitleList({
  cues,
  dir,
}: {
  cues: [number, string, string][];
  dir?: "rtl";
}) {
  return (
    <div dir={dir} className="max-h-72 overflow-y-auto pr-1">
      <ul className="space-y-2">
        {cues.map(([seconds, label, text]) => (
          <li key={seconds} className="flex gap-3 text-sm leading-relaxed text-white">
            <a
              href={`https://www.youtube.com/watch?v=${VIDEO_ID}&t=${seconds}s`}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 font-semibold text-[#87CEEB] underline underline-offset-2"
            >
              {label}
            </a>
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const menuLinks: [string, string, string][] = [
  ["PKU Video", "فيديو الفينيل كيتونوريا", "#video"],
  ["Arabic Video", "الفيديو بالعربية", "#video-arabic"],
  ["Fatiha's Story", "قصة فتيحة", "#story"],
  ["Full Interview", "المقابلة الكاملة", "#interview"],
  ["Questions", "الأسئلة", "#faq"],
  ["Social Media", "وسائل التواصل", "#social"],
  ["Contact", "تواصل معنا", "#contact"],
];

export function InterviewSubtitles() {
  const anchorRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);

  // Keep the PKU menu visible for the whole page: once the sidebar's
  // natural spot scrolls up to the header line, pin it in place so it
  // stays on screen all the way down (including past the page end).
  useEffect(() => {
    const onScroll = () => {
      const anchor = anchorRef.current;
      if (!anchor) return;
      setPinned(anchor.getBoundingClientRect().top <= 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={anchorRef} className="relative">
    <div
      className={
        pinned
          ? "space-y-4 fixed top-20 z-40 max-h-[calc(100vh-6rem)] w-[118px] overflow-y-auto pr-1 left-[max(1rem,calc((100vw_-_80rem)/2_+_1rem))] sm:left-[max(1.5rem,calc((100vw_-_80rem)/2_+_1.5rem))] lg:top-24 lg:w-[300px] lg:left-[max(2rem,calc((100vw_-_80rem)/2_+_2rem))]"
          : "space-y-4 max-h-[calc(100vh-6rem)] overflow-y-auto pr-1"
      }
    >
      <nav
        aria-label="PKU menu"
        className="overflow-hidden rounded-2xl bg-[#1B4F72] shadow-2xl ring-1 ring-[#87CEEB]"
      >
        <p className="px-3 pt-4 text-xs font-bold uppercase tracking-[0.15em] text-[#87CEEB] lg:px-5 lg:pt-5 lg:text-sm lg:tracking-[0.2em]">
          PKU Menu · قائمة الفينيل كيتونوريا
        </p>
        <ul className="mt-2 pb-3">
          {menuLinks.map(([label, labelAr, href]) => (
            <li key={href}>
              <a
                href={href}
                className="block px-3 py-2 text-white hover:bg-white/15 lg:px-5 lg:py-2.5"
              >
                <span className="block text-[11px] font-semibold uppercase tracking-wide lg:text-sm">{label}</span>
                <span className="block text-[11px] font-semibold lg:text-sm" dir="rtl" lang="ar">{labelAr}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <section className="rounded-2xl bg-[#1B4F72] p-3 text-white shadow-2xl ring-1 ring-[#87CEEB] lg:p-5">
        <h3 className="text-base font-bold uppercase tracking-wide">
          English subtitles
        </h3>
        <p className="mt-1 text-sm text-white/80">
          Read while you watch. Tap any time to jump to that moment.
        </p>
        <div className="mt-3">
          <SubtitleList cues={english} />
        </div>
      </section>
      <section className="rounded-2xl bg-[#1B4F72] p-5 text-white shadow-2xl ring-1 ring-[#87CEEB]">
        <h3 className="text-base font-bold" dir="rtl" lang="ar">
          الترجمة العربية
        </h3>
        <p className="mt-1 text-sm text-white/80" dir="rtl" lang="ar">
          اقرأ أثناء المشاهدة. اضغط أي وقت للانتقال إلى تلك اللحظة.
        </p>
        <div className="mt-3">
          <SubtitleList cues={arabic} dir="rtl" />
        </div>
      </section>
    </div>

      <section className="rounded-2xl bg-[#1B4F72] p-3 text-white shadow-2xl ring-1 ring-[#87CEEB] lg:p-5">
        <h3 className="text-base font-bold uppercase tracking-wide">
          All subtitles
        </h3>
        <p className="mt-1 text-sm text-white/80" dir="rtl" lang="ar">
          كل الترجمات
        </p>
        <ul className="mt-3 space-y-1 text-sm">
          {[
            ["Fatiha interview — English", "/programs/pku/pku-interview-en.vtt"],
            ["Fatiha interview — العربية", "/programs/pku/pku-interview-ar.vtt"],
            ["Story — English", "/programs/pku/pku-story-en.vtt"],
            ["Story — العربية", "/programs/pku/pku-story-ar.vtt"],
            ["Story — Français", "/programs/pku/pku-story-fr.vtt"],
            ["Story — Español", "/programs/pku/pku-story-es.vtt"],
            ["Story — اردو", "/programs/pku/pku-story-ur.vtt"],
            ["Conference — English", "/programs/pku/pku-conference-en.vtt"],
            ["Conference — العربية", "/programs/pku/pku-conference-ar.vtt"],
          ].map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                download
                className="block rounded-lg px-3 py-2 font-medium text-white hover:bg-white/15"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl bg-[#1B4F72] p-3 text-white shadow-2xl ring-1 ring-[#87CEEB] lg:p-5">
        <h3 className="text-base font-bold" dir="rtl" lang="ar">
          الموارد العربية
        </h3>
        <ul className="mt-3 space-y-1 text-sm" dir="rtl" lang="ar">
          {[
            ["فيديو الفينيل كيتونوريا بالعربية", "#video-arabic"],
            ["قصة فتيحة بالعربية", "#story"],
            ["ترجمة مقابلة فتيحة", "/programs/pku/pku-interview-ar.vtt"],
            ["ترجمة القصة", "/programs/pku/pku-story-ar.vtt"],
            ["ترجمة المؤتمر", "/programs/pku/pku-conference-ar.vtt"],
            ["أسئلة شائعة بالعربية", "#faq"],
            ["الفينيل كيتونوريا في المغرب", "#morocco"],
            ["SOS PKU Maroc على فيسبوك", "https://www.facebook.com/SOSPKUMaroc"],
          ].map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="block rounded-lg px-3 py-2 font-medium text-white hover:bg-white/15"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
