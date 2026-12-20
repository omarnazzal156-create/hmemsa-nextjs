import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "الفينيل كيتونوريا (PKU) | HMEMSA",
  description:
    "صفحة الفينيل كيتونوريا بالعربية: فيديوهات، قصة فتيحة، المقابلة الكاملة مع الترجمة، وأسئلة شائعة للعائلات.",
};

export default function PkuArabicPage() {
  return (
    <div className="container py-16" dir="rtl" lang="ar">
      <div className="relative mx-auto mt-8 max-w-5xl text-center">
        <Image
          src="/programs/pku/hmemsa-logo.jpg"
          alt="شعار HMEMSA"
          width={56}
          height={56}
          className="absolute left-0 top-0 rounded-full ring-2 ring-[#87CEEB]"
        />
        <p className="pt-4 text-sm font-semibold uppercase tracking-wide text-[#1B4F72]">
          HMEMSA • المغرب
        </p>
        <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-[#1B4F72] sm:text-5xl">
          الفينيل كيتونوريا — PKU
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-justify text-lg text-muted-foreground">
          الفينيل كيتونوريا مرض وراثي نادر لا يستطيع فيه الجسم تكسير
          الفينيل ألانين، وهو لبنة من لبنات البروتين. عندما يُكتشف المرض
          مبكرًا ويُعالج كل يوم، يمكن حماية الأطفال من أذى خطير.
        </p>
        <div className="mt-6">
          <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
            <Link href="/programs/pku">English</Link>
          </Button>
        </div>
      </div>
      <nav aria-label="قائمة الفينيل كيتونوريا" className="sticky top-20 z-20 mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl bg-[#1B4F72] shadow-2xl ring-1 ring-[#87CEEB] lg:top-24">
        <p className="px-5 pt-4 text-sm font-bold text-[#87CEEB]">قائمة الفينيل كيتونوريا</p>
        <ul className="mt-2 flex flex-wrap gap-1 px-3 pb-4">
          {[["الفيديو","#video"],["قصة فتيحة","#story"],["المقابلة الكاملة","#interview"],["الرعاية","#care"],["الفينيل كيتونوريا في المغرب","#morocco"],["الأسئلة","#faq"],["التواصل","#contact"],["English","/programs/pku"]].map(([label,href])=>(
            <li key={href}><a href={href} className="block rounded-lg px-3 py-2 text-sm font-semibold text-white hover:bg-white/15">{label}</a></li>
          ))}
        </ul>
        <div className="border-t border-white/20 px-5 py-3">
          <p className="text-xs font-bold text-[#87CEEB]">تنزيل الترجمات</p>
          <ul className="mt-1 flex flex-wrap gap-1">
            {[["ترجمة المقابلة","/programs/pku/pku-interview-ar.vtt"],["ترجمة المؤتمر","/programs/pku/pku-conference-ar.vtt"],["ترجمة القصة","/programs/pku/pku-story-ar.vtt"]].map(([label,href])=>(
              <li key={href}><a href={href} download className="block rounded-lg px-3 py-1.5 text-sm font-medium text-white hover:bg-white/15">{label}</a></li>
            ))}
          </ul>
        </div>
      </nav>


      <section id="video" className="mx-auto mt-14 max-w-4xl scroll-mt-24">
        <h2 className="text-center text-3xl font-bold text-[#1B4F72]">فيديو الفينيل كيتونوريا بالعربية</h2>
        <div className="mt-6 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-[#87CEEB]">
          <video className="aspect-video w-full" controls poster="/programs/pku/pku-video-arabic-poster.png" src="/programs/pku/pku-video-arabic.mp4" />
        </div>
        <div className="mt-4 rounded-2xl bg-[#1B4F72] p-5 text-white shadow-2xl ring-1 ring-[#87CEEB]">
          <p className="text-sm leading-relaxed">
            يشرح هذا الفيديو مرض الفينيل كيتونوريا بكلمات بسيطة: ماذا يفعل
            الفينيل ألانين بالدماغ، ولماذا يهم فحص كعب القدم في الأيام
            الأولى، وكيف تسمح التركيبة الخاصة والحمية قليلة البروتين للطفل
            بأن ينمو بصحة جيدة.
          </p>
        </div>
      </section>

      <section id="story" className="mx-auto mt-14 max-w-4xl scroll-mt-24">
        <h2 className="text-center text-3xl font-bold text-[#1B4F72]">أقوياء، مستقلون، يخدمون غيرهم</h2>
        <div className="mt-6 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-[#87CEEB]">
          <video className="aspect-video w-full" controls poster="/programs/pku/pku-story-poster.png">
            <source src="/programs/pku/pku-story-arabic.mp4" type="video/mp4" />
            <track kind="captions" srcLang="ar" label="العربية" src="/programs/pku/pku-story-ar.vtt" default />
            <track kind="captions" srcLang="en" label="English" src="/programs/pku/pku-story-en.vtt" />
          </video>
        </div>
        <div className="mt-4 rounded-2xl bg-[#1B4F72] p-5 text-white shadow-2xl ring-1 ring-[#87CEEB]">
          <p className="text-sm leading-relaxed">
            قصة فتيحة في دقيقتين: ابنتها نجت بفضل فحص المواليد في أمريكا،
            وهي الآن تناضل من أجل الفحص البسيط نفسه لكل مولود في المغرب —
            ليكون الأطفال أقوياء ومستقلين ويخدمون غيرهم.
          </p>
        </div>
      </section>

      <section id="interview" className="mx-auto mt-14 max-w-4xl scroll-mt-24">
        <h2 className="text-center text-3xl font-bold text-[#1B4F72]">المقابلة الكاملة لفتيحة</h2>
        <div className="mt-6 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-[#87CEEB]">
          <div className="aspect-video w-full">
            <iframe
              src="https://www.youtube-nocookie.com/embed/koRtGUw68tU?rel=0"
              title="مقابلة فتيحة عبد الرازق حول الفينيل كيتونوريا"
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
        <div className="mt-4 rounded-2xl bg-[#1B4F72] p-5 text-white shadow-2xl ring-1 ring-[#87CEEB]">
          <p className="text-sm leading-relaxed">
            المقابلة الكاملة: التشخيص، وقاعدة البيضة الواحدة، والأطفال
            الذين بدأوا يمشون، والتركيبة كدواء، وفحص العشرين درهمًا الذي
            ينقذ مستقبل طفل. الترجمة العربية متوفرة للتنزيل من القائمة.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-[#1B4F72]">
              <a href="/programs/pku/pku-interview-ar.vtt" download>ترجمة المقابلة</a>
            </Button>
            <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-[#1B4F72]">
              <a href="/programs/pku/pku-conference-ar.vtt" download>ترجمة المؤتمر</a>
            </Button>
          </div>
        </div>
      </section>

      
      <section id="care" className="mx-auto mt-14 max-w-4xl scroll-mt-24">
        <h2 className="text-center text-3xl font-bold text-[#1B4F72]">فحص مبكر. رعاية يومية. دعم مدى الحياة.</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[["يُكتشف مبكرًا","يمكن اكتشاف الفينيل كيتونوريا بتحليل دم بسيط للمولود. النتيجة الإيجابية تحتاج تحليلًا تأكيديًا حتى يبدأ العلاج دون تأخير."],["يُعالج كل يوم","تشمل الرعاية تركيبة خاصة قليلة الفينيل ألانين أو غذاءً طبيًا، وأطعمة محسوبة بعناية، وتحاليل دم منتظمة مع متابعة الطبيب وأخصائي التغذية."],["مدعوم مدى الحياة","تيسّر المنظمة تبادل الخبرة بين الأطباء المغاربة والأمريكيين، وتناصر مرضى الفينيل كيتونوريا وعائلاتهم."]].map(([t,d])=>(
            <div key={t} className="rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
              <h3 className="text-xl font-bold text-[#1B4F72]">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="morocco" className="mx-auto mt-14 max-w-4xl scroll-mt-24">
        <h2 className="text-center text-3xl font-bold text-[#1B4F72]">الفينيل كيتونوريا في المغرب</h2>
        <p className="mx-auto mt-4 max-w-2xl text-justify text-muted-foreground">تيسّر المنظمة تبادل الخبرة بين الأطباء المغاربة والأمريكيين، وتناصر مرضى الفينيل كيتونوريا وتدعمهم. عداد أثر المنظمة يذكر 136 مستفيدًا من مرضى الفينيل كيتونوريا. قصص الفينيل كيتونوريا وتغطية المؤتمرات وأخبار العائلات من شريكنا جمعية SOS PKU Maroc.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild className="bg-[#1B4F72] text-white hover:bg-[#1B4F72]/90"><a href="https://www.facebook.com/SOSPKUMaroc" target="_blank" rel="noopener noreferrer">جمعية SOS PKU Maroc على فيسبوك</a></Button>
          <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white"><a href="/donate">تبرع</a></Button>
        </div>
      </section>

      <section id="faq" className="mx-auto mt-14 max-w-3xl scroll-mt-24">
        <h2 className="text-center text-3xl font-bold text-[#1B4F72]">أسئلة شائعة من العائلات</h2>
        <div className="mt-8 grid gap-4">
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">هل يمكن للطفل المصاب بـ PKU أن يرضع من أمه؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">نعم. يمكن للأطفال المصابين بـ PKU الرضاعة الطبيعية بأمان مع تركيبة طبية خالية من الفينيل ألانين ومتابعة دقيقة…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">نعم. يمكن للأطفال المصابين بـ PKU الرضاعة الطبيعية بأمان مع تركيبة طبية خالية من الفينيل ألانين ومتابعة دقيقة لمستويات الفينيل ألانين في الدم. حليب الأم يحتوي على الفينيل ألانين، لذلك تُخطَّط الكمية مع الفريق الطبي المختص — وغالبًا تُعطى كمية محسوبة من التركيبة الخالية من الفينيل ألانين ضمن تغذية اليوم — وتُفحص مستويات الدم باستمرار لإبقائها ضمن النطاق المستهدف، وهو عادةً 120–360 ميكرومول/لتر في الطفولة. لا ينبغي للأم إيقاف الرضاعة أو تقدير الكميات بنفسها؛ الطبيب وأخصائي التغذية يحددان التوازن المناسب لكل طفل.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">ما الأطعمة الغنية بالفينيل ألانين؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">الفينيل ألانين جزء من البروتين، لذلك الأطعمة الغنية بالبروتين هي الأعلى فيه: اللحوم والدواجن والأسماك…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">الفينيل ألانين جزء من البروتين، لذلك الأطعمة الغنية بالبروتين هي الأعلى فيه: اللحوم والدواجن والأسماك والمأكولات البحرية والبيض والحليب والجبن والزبادي والصويا والتوفو والفاصوليا والعدس والبازلاء والمكسرات والبذور وزبدة الفول السوداني. الخبز والمعكرونة والأرز والحبوب العادية تحتوي أيضًا على الفينيل ألانين وتُحسب كمياتها. أما مُحلّي الأسبارتام — الموجود في المشروبات الغازية الدايت والعلكة الخالية من السكر وبعض الأدوية والفيتامينات — فيتحلل إلى فينيل ألانين ويجب تجنبه، لذلك قراءة الملصقات مهمة. المصابون بـ PKU ما زالوا يحتاجون كمية صغيرة محسوبة من الفينيل ألانين للنمو؛ والكمية الآمنة تختلف من شخص لآخر ويحددها الطبيب وأخصائي التغذية. كثير من الفواكه والخضروات، والأطعمة الخاصة قليلة البروتين، يمكن أن تدخل في الخطة، غالبًا بكميات محسوبة.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">هل يمكن إزالة الفينيل ألانين من الطعام أو الحليب في المنزل؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">لا. الفينيل ألانين جزء من البروتين نفسه، لذلك الغسل أو النقع أو السلق أو التصفية في المنزل لا يمكن أن تزيله…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">لا. الفينيل ألانين جزء من البروتين نفسه، لذلك الغسل أو النقع أو السلق أو التصفية في المنزل لا يمكن أن تزيله بطريقة موثوقة. التركيبة الخالية من الفينيل ألانين تُصنع في المصانع بطرق مخبرية — يُفكَّك البروتين ويُصفّى الفينيل ألانين منه في ظروف مضبوطة، أو تُبنى التركيبة من أحماض أمينية بدون فينيل ألانين من الأساس. سلق بعض الخضروات في ماء كثير قد يقلل الفينيل ألانين فيها قليلًا، لكن الكمية المتبقية غير متوقعة، ولا يجعل اللحم أو الحليب أو البيض أو الحليب العادي آمنًا أبدًا. يُدار الفينيل ألانين باختيار الأطعمة وحساب كمياتها مع التركيبة الطبية — وليس بمحاولة إزالته في المنزل. فحص الدم هو الدليل الوحيد على كمية الفينيل ألانين التي وصلت إلى الطفل فعلًا.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">هل تناول الفحم المنشط يزيل الفينيل ألانين؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">لا. تناول الفحم المنشط عن طريق الفم لا يزيل الفينيل ألانين من الجسم وليس علاجًا لـ PKU. ظهر الفحم في تاريخ…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">لا. تناول الفحم المنشط عن طريق الفم لا يزيل الفينيل ألانين من الجسم وليس علاجًا لـ PKU. ظهر الفحم في تاريخ تركيبة PKU لأن العلماء مرّروا بروتين الحليب المفكك عبر مرشحات فحم في المختبر لاستخراج الفينيل ألانين قبل صنع التركيبة — الطفل لم يتناول الفحم أبدًا. أما تناوله بالفم فيمكن أن يمتص بعض المواد في المعدة، لكن الفينيل ألانين يُمتص بسرعة أثناء الهضم الطبيعي ولا يستطيع الفحم سحبه من الدم. كما يمكن أن يرتبط بالأدوية والعناصر الغذائية، بما فيها عناصر التركيبة الطبية، ويسبب الإمساك. لذلك لا يُعطى الفحم المنشط لطفل مصاب بـ PKU لهذا الغرض.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">هل فحوصات الدم مكلفة؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">فحص الدم نفسه من الأجزاء الأقل تكلفة في رعاية PKU. يستخدم قطرات دم قليلة تُجفف على بطاقة وتُرسل إلى المختبر.…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">فحص الدم نفسه من الأجزاء الأقل تكلفة في رعاية PKU. يستخدم قطرات دم قليلة تُجفف على بطاقة وتُرسل إلى المختبر. تختلف الأسعار حسب البلد: أحد المختبرات الأمريكية يعرض فحص المتابعة بسعر 108.90 دولار عند الدفع الذاتي، مع أن التأمين وبرامج الولايات تغطيه غالبًا، وفحص حديثي الولادة في الهند يكلف حوالي 450 روبية (نحو 5 دولارات). ولأن الأطفال المصابين بـ PKU يحتاجون الفحص كثيرًا — أسبوعيًا في السنة الأولى حسب كثير من الإرشادات — تتراكم التكلفة مع الوقت عندما تدفع العائلة من جيبها. في المغرب لا يوجد بعد برنامج وطني شامل لفحص حديثي الولادة، فالعائلات التي تفحص تفعل ذلك عبر مختبرات خاصة على نفقتها. والتكلفة الأثقل على معظم العائلات هي التركيبة الطبية الخالية من الفينيل ألانين والمتابعة مدى الحياة: علبة الحليب الخاص بـ PKU في المغرب تكلف حوالي 500 درهم (نحو 48 دولارًا) وقد يصعب العثور عليها.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">في أي عمر يمكن للمصاب بـ PKU أن يأكل بشكل طبيعي؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">لا يوجد عمر يصبح عنده PKU الكلاسيكي آمنًا بدون علاج — الحمية قليلة الفينيل ألانين والمتابعة تستمر مدى الحياة.…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">لا يوجد عمر يصبح عنده PKU الكلاسيكي آمنًا بدون علاج — الحمية قليلة الفينيل ألانين والمتابعة تستمر مدى الحياة. الدماغ أكثر حساسية في السنوات الأولى من العمر، لذلك يبدأ العلاج في الأيام الأولى ويكون التحكم أشد في الطفولة (يُحافَظ عادة على فينيل ألانين الدم بين 120–360 ميكرومول/لتر حتى عمر 12 سنة؛ والإرشادات الأوروبية تسمح بـ 120–600 ميكرومول/لتر بعد 12 سنة، بينما الإرشادات الأمريكية تُبقي حد 360 مدى الحياة). ارتفاع الفينيل ألانين عند المراهقين والبالغين ما زال يسبب ضررًا — مشاكل في الانتباه والذاكرة والتخطيط والمزاج والسلوك — بعضها يتحسن عندما تنخفض المستويات، وبعضها قد لا يزول تمامًا. النساء المصابات بـ PKU يجب أن يحافظن على تحكم دقيق قبل الحمل وأثناءه، لأن ارتفاع الفينيل ألانين يؤذي دماغ الجنين وقلبه الناميين حتى لو شعرت الأم أنها بخير. المصابون بأشكال أخف قد يتحملون بروتينًا طبيعيًا أكثر، وبعض الأدوية قد تخفف الحمية لمرضى معينين — لكن دائمًا تحت إشراف مختص مع استمرار فحوصات الدم، وليس بإيقاف العلاج عند عمر معين.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">هل يمكن الشفاء من PKU؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">لا يوجد علاج شافٍ حتى الآن، لكن PKU قابل للعلاج بدرجة كبيرة. الحمية قليلة الفينيل ألانين مع التركيبة الطبية…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">لا يوجد علاج شافٍ حتى الآن، لكن PKU قابل للعلاج بدرجة كبيرة. الحمية قليلة الفينيل ألانين مع التركيبة الطبية الخالية منه، إذا بدأت في الأيام الأولى من العمر، تمنع تلف الدماغ الذي كان سيسببه المرض. بعض الأدوية قد تساعد مرضى معينين، والعلاج الجيني ما زال في مرحلة البحث وليس علاجًا متاحًا بعد. بالعلاج المبكر والمنتظم يستطيع المصابون بـ PKU عيش حياة صحية وكاملة.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">هل أنا سبب إصابة طفلي؟ هل المرض وراثي؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">لا أحد من الوالدين يسبب PKU، ولا شيء أكلته الأم أو فعلته أثناء الحمل يسببه. المرض وراثي: يصاب الطفل عندما…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">لا أحد من الوالدين يسبب PKU، ولا شيء أكلته الأم أو فعلته أثناء الحمل يسببه. المرض وراثي: يصاب الطفل عندما يحمل كلا الوالدين نسخة متغيرة من جين PAH وينقلانها معًا. الحاملون للجين أصحاء ولا يعرفون عادة. عندما يكون الوالدان حاملين، كل طفل لديه احتمال 1 من 4 (25٪) للإصابة، و2 من 4 لأن يكون حاملًا سليمًا، و1 من 4 لأن لا يكون أيًا منهما.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">هل سيصاب أطفالي الآخرون؟ هل يجب فحصهم؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">كل طفل لوالدين حاملين لديه الاحتمال نفسه 1 من 4 مهما حدث مع الإخوة السابقين. إخوة وأخوات الطفل المصاب يجب…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">كل طفل لوالدين حاملين لديه الاحتمال نفسه 1 من 4 مهما حدث مع الإخوة السابقين. إخوة وأخوات الطفل المصاب يجب فحصهم — بفحص حديثي الولادة حيث يتوفر، أو بفحص فينيل ألانين الدم — لأن العلاج المبكر لا ينجح إلا إذا اكتُشف المرض مبكرًا. الإخوة الأكبر الذين لم يُفحصوا أبدًا يجب فحصهم أيضًا، لأن PKU غير المعالج قد يختبئ خلف صعوبات في التعلم أو السلوك.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">إذا عولج مبكرًا، هل سينمو طفلي بشكل طبيعي؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">نعم — هذا هو هدف فحص حديثي الولادة والحمية المبكرة. الأطفال الذين يُعالجون من الأيام الأولى ويُحافَظ على…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">نعم — هذا هو هدف فحص حديثي الولادة والحمية المبكرة. الأطفال الذين يُعالجون من الأيام الأولى ويُحافَظ على فينيل ألانين دمهم ضمن النطاق ينمون ويتعلمون ضمن الطبيعي، ويمكنهم الذهاب إلى مدرسة عادية وممارسة الرياضة وعيش حياة كاملة. التحكم اليومي ما زال مهمًا: المستويات المستقرة تحمي الانتباه والذاكرة والمزاج، والفريق الطبي يتابع النمو والتطور في زيارات منتظمة.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">ماذا يحدث إذا أكل طفلي طعامًا ممنوعًا مرة واحدة؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">خطأ واحد لا يسبب ضررًا دائمًا بحد ذاته. يرتفع فينيل ألانين الدم لفترة ثم ينخفض من جديد مع عودة الحمية…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">خطأ واحد لا يسبب ضررًا دائمًا بحد ذاته. يرتفع فينيل ألانين الدم لفترة ثم ينخفض من جديد مع عودة الحمية والتركيبة المعتادة. المهم هو النمط عبر الأسابيع وليس طعامًا واحدًا. سجّلوا ما حدث، وعودوا إلى الخطة المعتادة، وأخبروا أخصائي التغذية عند أقرب تواصل — قد يطلب الفريق فحصًا أقرب. المرض مع الحمى قد يرفع المستويات أيضًا دون طعام ممنوع، لأن الجسم يفكك بروتينه الخاص؛ أثناء المرض استمروا في التركيبة والسوائل وتواصلوا مع الفريق الطبي.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">لماذا يحتاج طفلي بعض الفينيل ألانين أصلًا؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">الفينيل ألانين عنصر أساسي: الجسم لا يستطيع صنعه، وهو لازم لبناء البروتين والنمو. قلّته الشديدة ضارة أيضًا —…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">الفينيل ألانين عنصر أساسي: الجسم لا يستطيع صنعه، وهو لازم لبناء البروتين والنمو. قلّته الشديدة ضارة أيضًا — قد تبطئ النمو وتسبب طفحًا جلديًا وتساقط شعر وضعف تطور. لذلك الحمية محسوبة وليست صفرًا: أخصائي التغذية يحدد كمية البروتين الطبيعي التي تُبقي مستويات الدم ضمن النطاق وتوفر ما يحتاجه النمو، والتركيبة الخالية من الفينيل ألانين توفر بقية البروتين الذي يحتاجه الجسم.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">ما الأطعمة التي يستطيع طفلي أكلها بحرية؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">معظم الفواكه وكثير من الخضروات تحتوي فينيل ألانين قليلًا جدًا ويمكن أكلها بحرية أو بكميات سخية — مثل التفاح…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">معظم الفواكه وكثير من الخضروات تحتوي فينيل ألانين قليلًا جدًا ويمكن أكلها بحرية أو بكميات سخية — مثل التفاح والموز والتوت والخوخ والملفوف والجزر والخيار والخس والبصل والطماطم. السكريات والزيوت وكثير من المنتجات الخاصة قليلة البروتين (خبز ومعكرونة وخلطات خبز مصنوعة لـ PKU) تناسب أيضًا عندما تؤكد ملصقاتها أنها قليلة الفينيل ألانين. بعض الخضروات والنشويات — البطاطس والذرة والبازلاء والبروكلي والسبانخ والأفوكادو — تحتوي أكثر وتُحسب عادة. أخصائي التغذية يعطي كل عائلة قائمتها الخاصة لأن التحمل يختلف من طفل لآخر.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">كم مرة تُجرى فحوصات الدم وكيف؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">الفحص المعتاد قطرات دم قليلة من وخزة كعب أو إصبع تُجفف على بطاقة خاصة وتُرسل إلى المختبر؛ وتستطيع العائلات…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">الفحص المعتاد قطرات دم قليلة من وخزة كعب أو إصبع تُجفف على بطاقة خاصة وتُرسل إلى المختبر؛ وتستطيع العائلات تعلم جمعها في المنزل. الرضع يُفحصون أكثر — عادة كل أسبوع في السنة الأولى — ثم كل أسبوعين في الطفولة المبكرة وشهريًا مع نمو الأطفال، مع فحوصات إضافية أثناء المرض أو تغيير الحمية. البالغون يُفحصون أقل، لكن المتابعة لا تتوقف أبدًا لأن مستوى الدم هو ما يخبر الفريق أن الحمية صحيحة.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">ما فحص حديثي الولادة (فحص غوثري)؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">هو فحص الدم بوخزة الكعب في الأيام الأولى من العمر — عادة عند عمر 3 إلى 4 أيام — الذي يكتشف PKU قبل ظهور أي…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">هو فحص الدم بوخزة الكعب في الأيام الأولى من العمر — عادة عند عمر 3 إلى 4 أيام — الذي يكتشف PKU قبل ظهور أي أعراض. تُجمع قطرات دم قليلة على ورق نشاف وتُفحص لارتفاع الفينيل ألانين. سُمّي الفحص باسم الدكتور روبرت غوثري الذي طوره في الستينيات. النتيجة الإيجابية ليست تشخيصًا نهائيًا: يُرسل الرضيع بسرعة لفحوصات دم تأكيدية، وإذا تأكد PKU تبدأ الحمية الخاصة في الأيام الأولى — وهو التوقيت الذي يحمي الدماغ.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">هل تستطيع المرأة المصابة بـ PKU إنجاب طفل سليم؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">نعم، مع التخطيط. تستطيع المرأة المصابة إنجاب طفل سليم، لكن فينيل ألانين دمها يجب أن يكون مضبوطًا بدقة قبل…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">نعم، مع التخطيط. تستطيع المرأة المصابة إنجاب طفل سليم، لكن فينيل ألانين دمها يجب أن يكون مضبوطًا بدقة قبل الحمل وطوال الحمل — المستويات العالية عند الأم تؤذي دماغ الجنين وقلبه الناميين حتى لو شعرت الأم أنها بخير. هذا يسمى متلازمة PKU الأمومية وهو قابل للوقاية: الفريق الطبي يعدّل الحمية ويزيد المتابعة ويتابع الحمل عن قرب. على النساء المصابات التواصل مع فريقهن الطبي قبل إيقاف منع الحمل.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">هل تستطيع الأم المصابة بـ PKU إرضاع طفلها؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">عادة نعم، مع الإرشاد. الأم المصابة التي تُبقي فينيل ألانين دمها ضمن النطاق تستطيع عمومًا الإرضاع؛ كمية…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">عادة نعم، مع الإرشاد. الأم المصابة التي تُبقي فينيل ألانين دمها ضمن النطاق تستطيع عمومًا الإرضاع؛ كمية الفينيل ألانين في حليبها تعكس مستوى دمها، وهو سبب إضافي لأهمية تحكمها بعد الولادة. إذا لم يكن الطفل مصابًا، تُشجَّع الرضاعة كأي أم. وإذا كان الطفل مصابًا أيضًا، تتبع التغذية خطة الطفل الخاصة مع التركيبة الخالية والمتابعة. الفريق الطبي ينصح كل أم على حدة.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">هل توجد أدوية غير الحمية؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">لبعض المرضى نعم. السابروبتيرين (والسيبيابتيرين الأحدث) قد يخفض الفينيل ألانين عند من يستجيبون له، وأحيانًا…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">لبعض المرضى نعم. السابروبتيرين (والسيبيابتيرين الأحدث) قد يخفض الفينيل ألانين عند من يستجيبون له، وأحيانًا يسمح ببروتين طبيعي أكثر — لكن بعد فحص استجابة فقط، مع استمرار الحمية والمتابعة. البيغفالياز علاج بالحقن للبالغين (16 سنة فأكثر في بعض البلدان) ذوي المستويات غير المضبوطة؛ وقد يخفف الحمية كثيرًا عند المستجيبين تحت إشراف مختص. توفر هذه الأدوية في المغرب محدود حاليًا، فعلى العائلات سؤال مركزها الطبي عما هو متاح.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">هل يمكن فحص PKU قبل الولادة أو فحص الحاملين؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">نعم. الفحص الجيني لجين PAH يستطيع تحديد الحاملين في العائلة بعد معرفة تغيرات الجين لديها، والفحص قبل الولادة…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">نعم. الفحص الجيني لجين PAH يستطيع تحديد الحاملين في العائلة بعد معرفة تغيرات الجين لديها، والفحص قبل الولادة أثناء الحمل ممكن في مراكز متخصصة. الفحص أفيد للعائلات التي لديها طفل مصاب أو تعرف أنها حاملة، ويُقرن دائمًا باستشارة وراثية حتى يفهم الوالدان النتائج وخياراتهما. فحص حديثي الولادة يبقى ضروريًا لكل طفل مهما كان تاريخ العائلة.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">لماذا يسبب PKU غير المعالج رائحة عفنة وبشرة وشعرًا أفتح؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">عندما يتراكم الفينيل ألانين يحوّل الجسم بعضه إلى مواد أخرى منها حمض الفينيل أسيتيك، الذي يعطي البول والعرق…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">عندما يتراكم الفينيل ألانين يحوّل الجسم بعضه إلى مواد أخرى منها حمض الفينيل أسيتيك، الذي يعطي البول والعرق رائحة عفنة — إحدى العلامات الكلاسيكية التي كان الأطباء يبحثون عنها قبل وجود الفحص. الفينيل ألانين العالي يعيق أيضًا صنع الميلانين، صبغة الجلد والشعر، فالأطفال غير المعالجين غالبًا أفتح بشرة وشعرًا وعيونًا من عائلاتهم. العلامتان تختفيان مع العلاج، وبفحص حديثي الولادة يُعالج معظم الأطفال اليوم قبل ظهورهما أصلًا.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">هل يستطيع طفلي الصيام في رمضان؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">هذا يحتاج نصيحة طبية فردية، وعلى العائلات سؤال فريقها الطبي قبل رمضان بوقت كافٍ. الصيام خطر على كثير من…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">هذا يحتاج نصيحة طبية فردية، وعلى العائلات سؤال فريقها الطبي قبل رمضان بوقت كافٍ. الصيام خطر على كثير من المصابين: ساعات طويلة دون طعام أو تركيبة قد ترفع فينيل ألانين الدم لأن الجسم الجائع يفكك بروتينه الخاص، والتركيبة الطبية تحتاج أن تتوزع على اليوم. الأطفال المصابون يُنصحون عمومًا بعدم الصيام. بعض البالغين المستقرين يناقشون خططًا معدّلة مع فريقهم — مثل التركيبة والطعام المحسوب بين المغرب والفجر مع متابعة دم أقرب — لكن لا أحد يصوم بالتخمين. حماية الدماغ أولًا، والشريعة نفسها تعذر من يضره الصيام.</p>
          </details>
<details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm" dir="rtl" lang="ar">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">أين نجد التركيبة الخاصة والأطعمة قليلة البروتين في المغرب؟ وهل توجد مساعدة في التكلفة؟</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">الوصول في المغرب ما زال صعبًا: التركيبة الخالية من الفينيل ألانين والأطعمة قليلة البروتين لا تتوفر بانتظام،…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">اقرأ المزيد</span><span className="hidden group-open:inline">إظهار أقل</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">الوصول في المغرب ما زال صعبًا: التركيبة الخالية من الفينيل ألانين والأطعمة قليلة البروتين لا تتوفر بانتظام، وعلبة حليب PKU الخاص تكلف حوالي 500 درهم (نحو 48 دولارًا). العائلات تحصل عادة على الإمدادات عبر المراكز الطبية ومراكز طب الأطفال في المدن الكبيرة وصيدليات المستشفيات وجمعيات المرضى، وبعضها يعتمد على إمدادات تُجلب من الخارج. المغرب لا يملك بعد فحصًا شاملًا لحديثي الولادة ولا تعويضًا روتينيًا عن تغذية PKU، ولهذا تهم المناصرة: HMEMSA تدعم تبادل الخبرة بين الأطباء المغاربة والأمريكيين وتناصر مرضى PKU وعائلاتهم. على العائلات البقاء على تواصل مع مركزها الطبي وجمعيات المرضى لآخر معلومات الإمداد والدعم.</p>
          </details>
        </div>
      </section>

      <section id="contact" className="mx-auto mt-14 max-w-3xl scroll-mt-24 text-center">
        <h2 className="text-3xl font-bold text-[#1B4F72]">وسائل التواصل والاتصال</h2>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button asChild className="bg-[#1B4F72] text-white hover:bg-[#1B4F72]/90">
            <a href="https://www.facebook.com/SOSPKUMaroc" target="_blank" rel="noopener noreferrer">SOS PKU Maroc على فيسبوك</a>
          </Button>
          <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
            <a href="mailto:contact@hmemsa.org">contact@hmemsa.org</a>
          </Button>
          <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
            <a href="tel:+12022946196">+1 202-294-6196</a>
          </Button>
        </div>
      </section>
    </div>
  );
}
