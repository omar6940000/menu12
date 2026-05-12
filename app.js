/* ============================================================
   LUXE ARABIC MENU — app.js
   Vue.js Application + GSAP + Swiper Integration
   ============================================================ */

'use strict';

/* ── Data Layer (ready for PHP JSON injection) ── */
const MENU_DATA = {

  /* ── Hero Slides ── */
  heroSlides: [
    {
      id: 1,
      title: 'تجربة طعام استثنائية',
      desc: 'نقدّم لك أرقى الأطباق العربية الأصيلة بلمسة عصرية راقية، صُنعت بشغف وإبداع لأجل أذواق متميزة.',
      tag: 'مطعم لوكس',
      cta: 'اكتشف القائمة',
      bg: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=85&fit=crop',
      floatStat: '٤.٩',
      floatLabel: 'تقييم العملاء',
    },
    {
      id: 2,
      title: 'مشويات فاخرة\nعلى الفحم',
      desc: 'أجود اللحوم المختارة، متبّلة بعناية واحترافية، على الجمر مباشرة لتقديم نكهة لا تُنسى.',
      tag: 'مشويات مميزة',
      cta: 'اطلب الآن',
      bg: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1600&q=85&fit=crop',
      floatStat: '+٢٠٠',
      floatLabel: 'طبق يومياً',
    },
    {
      id: 3,
      title: 'حلويات شرقية\nبأسلوب رفيع',
      desc: 'عوالم من الحلاوة الشرقية الأصيلة، تُقدَّم بأناقة وذوق عصري يجمع بين التراث والحداثة.',
      tag: 'حلويات فاخرة',
      cta: 'استكشف',
      bg: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1600&q=85&fit=crop',
      floatStat: '٣٠+',
      floatLabel: 'صنف حلوى',
    },
    {
      id: 4,
      title: 'مقبلات وسلطات\nفريدة',
      desc: 'تشكيلة واسعة من المقبلات الطازجة المُعدّة يومياً من أجود المكونات المختارة بدقة واهتمام.',
      tag: 'مقبلات طازجة',
      cta: 'اكتشف القائمة',
      bg: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1600&q=85&fit=crop',
      floatStat: '١٥+',
      floatLabel: 'مقبلة طازجة',
    },
  ],

  /* ── Categories ── */
  categories: [
    { id: 'all',       label: 'الكل',        icon: 'grid',    count: 24 },
    { id: 'starters',  label: 'مقبلات',      icon: 'leaf',    count: 6  },
    { id: 'grills',    label: 'مشويات',      icon: 'fire',    count: 7  },
    { id: 'rice',      label: 'أطباق أرز',   icon: 'bowl',    count: 4  },
    { id: 'seafood',   label: 'مأكولات بحرية',icon: 'wave',   count: 3  },
    { id: 'salads',    label: 'سلطات',       icon: 'salad',   count: 4  },
  ],

  /* ── Menu Items ── */
  menuItems: [
    /* Starters */
    {
      id: 1, category: 'starters', name: 'حمص بالطحينة', nameEn: 'Hummus',
      desc: 'حمص كريمي محضّر يومياً بزيت الزيتون والطحينة الأصيلة وعصير الليمون الطازج.',
      price: '٢٨', rating: 4.9, reviews: 312,
      badge: 'الأكثر طلباً', badgeType: 'top',
      img: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=600&q=80&fit=crop',
      tags: ['نباتي', 'خالي من الغلوتين', 'صحي'],
      longDesc: 'حمص كريمي محضّر يومياً من الحمص المطبوخ ببطء، مخلوط بالطحينة الأصيلة، وزيت الزيتون البكر، وعصير الليمون الطازج، مع رشة من البابريكا المدخنة فوقه. يُقدَّم مع خبز عربي طازج.',
      isFav: false,
    },
    {
      id: 2, category: 'starters', name: 'متبل بالدخان', nameEn: 'Smoked Mutabbal',
      desc: 'باذنجان مشوي على الجمر ممزوج بالطحينة والثوم المحمر بنكهة دخانية فريدة.',
      price: '٣٢', rating: 4.8, reviews: 228,
      badge: 'جديد', badgeType: 'new',
      img: 'https://images.unsplash.com/photo-1564671165093-20688ff1fffa?w=600&q=80&fit=crop',
      tags: ['نباتي', 'مدخن', 'شرقي'],
      longDesc: 'باذنجان أسمر مشوي مباشرة على الجمر حتى ينضج تماماً، ثم يُقشر ويُهرس مع الطحينة، الثوم المحمر، والليمون. يُزيّن بزيت الزيتون والبقدونس. طعم دخاني لا يُقاوم.',
      isFav: false,
    },
    {
      id: 3, category: 'starters', name: 'فلافل مقرمشة', nameEn: 'Crispy Falafel',
      desc: 'فلافل طازجة مقرمشة من الخارج ناعمة من الداخل، مُحضّرة من الفول والحمص الأخضر.',
      price: '٢٢', rating: 4.7, reviews: 176,
      badge: 'نباتي', badgeType: 'veg',
      img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80&fit=crop',
      tags: ['نباتي', 'كلاسيكي', 'مقرمش'],
      longDesc: 'خليط من الحمص والفول الأخضر المنقوع، ممزوج بالأعشاب الطازجة والبهارات العربية، تُقلى حتى تصبح ذهبية مقرمشة. تُقدَّم مع صلصة الطحينة وسلطة البقدونس.',
      isFav: false,
    },
    {
      id: 4, category: 'starters', name: 'ورق عنب بالأرز', nameEn: 'Stuffed Vine Leaves',
      desc: 'ورق عنب طري محشو بالأرز والأعشاب العطرية، مطهو ببطء بالليمون وزيت الزيتون.',
      price: '٣٥', rating: 4.6, reviews: 143,
      badge: '', badgeType: '',
      img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80&fit=crop',
      tags: ['تراثي', 'بيتي', 'نباتي'],
      longDesc: 'ورق عنب طري مُختار يدوياً، محشو بمزيج من الأرز، الأعشاب الطازجة، والبهارات الشرقية. يُطهى ببطء في مرق الليمون وزيت الزيتون لتتشرب النكهات بشكل متقن.',
      isFav: false,
    },
    {
      id: 5, category: 'starters', name: 'كبة مقلية', nameEn: 'Fried Kibbeh',
      desc: 'كبة مقرمشة محشوة باللحم المفروم والبصل المحمر والصنوبر، بوصفة تراثية أصيلة.',
      price: '٣٨', rating: 4.8, reviews: 198,
      badge: 'عرض', badgeType: 'offer',
      img: 'https://images.unsplash.com/photo-1535473895227-bdecb20fb157?w=600&q=80&fit=crop',
      tags: ['تراثي', 'حلال', 'لحم'],
      longDesc: 'كبة برغل مقرمشة محشوة بفيلينج غني من اللحم المفروم المُتبّل، البصل المحمر، الصنوبر المحمص. تُقلى بزيت نباتي نظيف حتى تحمر من الخارج مع قلب طري من الداخل.',
      isFav: false,
    },
    {
      id: 6, category: 'starters', name: 'مشاوي مشكل صغير', nameEn: 'Mixed Grill Starter',
      desc: 'طبق مشاوي مصغر مثالي للبداية، يشمل كفتة وشيش طاووق ومشوي دجاج.',
      price: '٥٥', rating: 4.9, reviews: 267,
      badge: 'الأفضل', badgeType: 'top',
      img: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=600&q=80&fit=crop',
      tags: ['مشاوي', 'مشكل', 'دجاج ولحم'],
      longDesc: 'تشكيلة رائعة من أجود المشاوي المصغرة، تشمل كفتة اللحم المتبلة، شيش طاووق الدجاج المتبل بالثوم والليمون، مع مشوي الدجاج الكامل. تُقدَّم مع الأرز والسلطات.',
      isFav: false,
    },

    /* Grills */
    {
      id: 7, category: 'grills', name: 'شيش طاووق فاخر', nameEn: 'Shish Tawook',
      desc: 'قطع دجاج طرية متبلة بالثوم والليمون والتوابل العطرية، مشوية على الفحم الطبيعي.',
      price: '٦٥', rating: 4.9, reviews: 421,
      badge: 'الأكثر طلباً', badgeType: 'top',
      img: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=600&q=80&fit=crop',
      tags: ['حلال', 'مشوي', 'دجاج'],
      longDesc: 'قطع دجاج فيليه طرية مُنقّعة لمدة ٢٤ ساعة في تتبيلة سرية من الثوم الطازج، الليمون، الزيت، والبهارات العطرية. تُشوى على فحم طبيعي لتكتسب نكهة دخانية رائعة.',
      isFav: false,
    },
    {
      id: 8, category: 'grills', name: 'كباب ملكي', nameEn: 'Royal Kebab',
      desc: 'لحم عجل مفروم ممزوج بالبهارات الشرقية والبصل، مشوي على الفحم بلمسة ملكية.',
      price: '٧٨', rating: 4.8, reviews: 315,
      badge: 'جديد', badgeType: 'new',
      img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80&fit=crop',
      tags: ['لحم عجل', 'فحم طبيعي', 'حلال'],
      longDesc: 'لحم عجل طازج مفروم ناعم ممزوج بخليط سري من البهارات الشرقية والبصل المبشور. يُشكّل يدوياً ويُشوى على فحم طبيعي متقد. يُقدَّم مع أرز بسمتي والسلطات.',
      isFav: false,
    },
    {
      id: 9, category: 'grills', name: 'ريش لحم الضأن', nameEn: 'Lamb Ribs',
      desc: 'ريش ضأن نيوزيلندي طرية متبلة بأعشاب البحر المتوسط، مشوية حتى الكمال.',
      price: '١١٥', rating: 5.0, reviews: 198,
      badge: 'فاخر', badgeType: 'top',
      img: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=600&q=80&fit=crop',
      tags: ['ضأن', 'فاخر', 'مشوي'],
      longDesc: 'ريش ضأن نيوزيلندي مستوردة عالية الجودة، مُنقّعة بزيت الزيتون وأعشاب البحر المتوسط الطازجة. تُشوى ببطء على حرارة منضبطة لتبقى طرية من الداخل ومقرمشة من الخارج.',
      isFav: false,
    },
    {
      id: 10, category: 'grills', name: 'كفتة الدجاج', nameEn: 'Chicken Kofta',
      desc: 'كفتة دجاج فاخرة بنكهة البهارات الشرقية، مشوية على أعواد الخشب العطري.',
      price: '٥٨', rating: 4.7, reviews: 254,
      badge: '', badgeType: '',
      img: 'https://images.unsplash.com/photo-1515516969-d4008cc6241a?w=600&q=80&fit=crop',
      tags: ['دجاج', 'صحي', 'فحم'],
      longDesc: 'دجاج مفروم ناعم ممزوج بالبهارات والأعشاب الطازجة، مُشكّل على أعواد الخشب العطري. يُشوى حتى يكتسب لوناً ذهبياً جميلاً مع نكهة دخانية خفيفة.',
      isFav: false,
    },
    {
      id: 11, category: 'grills', name: 'سيخ الخضروات الفاخر', nameEn: 'Premium Veggie Skewers',
      desc: 'أسياخ خضروات موسمية ملوّنة، متبلة بالأعشاب وزيت الزيتون، مشوية على الفحم.',
      price: '٤٢', rating: 4.6, reviews: 132,
      badge: 'نباتي', badgeType: 'veg',
      img: 'https://images.unsplash.com/photo-1586511925558-a4134d4c869a?w=600&q=80&fit=crop',
      tags: ['نباتي', 'صحي', 'موسمي'],
      longDesc: 'تشكيلة من أجود الخضروات الطازجة الموسمية — فليفلة ملوّنة، كوسة، بصل، طماطم كرزية — متبلة بزيت الزيتون والأعشاب، مشوية على الفحم لتحمر بشكل مثالي.',
      isFav: false,
    },
    {
      id: 12, category: 'grills', name: 'مشاوي مشكلة', nameEn: 'Mixed BBQ Platter',
      desc: 'طبق مشاوي ملكي يجمع أفضل تشكيلة من الكباب والكفتة والشيش طاووق والأسياخ.',
      price: '١٣٥', rating: 4.9, reviews: 387,
      badge: 'الأفضل', badgeType: 'top',
      img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80&fit=crop',
      tags: ['مشكل', 'عائلي', 'فاخر'],
      longDesc: 'طبق ملكي يجمع كل ما هو رائع في عالم المشاوي: كباب اللحم، كفتة الدجاج، شيش طاووق، ريش لحم، وأسياخ الخضروات. يُقدَّم على صينية خشبية فاخرة مع أرز وسلطات.',
      isFav: false,
    },

    /* Rice */
    {
      id: 13, category: 'rice', name: 'رز كابسة ملكية', nameEn: 'Kabsa Rice',
      desc: 'كابسة ملكية بلحم الضأن والأرز البسمتي المُتبّل بالبهارات الخليجية الأصيلة.',
      price: '٩٨', rating: 4.9, reviews: 512,
      badge: 'الأكثر طلباً', badgeType: 'top',
      img: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&q=80&fit=crop',
      tags: ['خليجي', 'ضأن', 'تراثي'],
      longDesc: 'كابسة خليجية أصيلة بلحم ضأن طري مطهو ببطء في مرق عطري غني، مع أرز بسمتي طويل الحبة مُتبّل بمزيج فريد من البهارات الخليجية. تُزيّن بالزبيب واللوز المحمص.',
      isFav: false,
    },
    {
      id: 14, category: 'rice', name: 'أرز بالدجاج والزعفران', nameEn: 'Saffron Chicken Rice',
      desc: 'أرز بسمتي مُعطّر بالزعفران الأصيل مع دجاج طري وبهارات فاخرة.',
      price: '٧٥', rating: 4.8, reviews: 298,
      badge: 'جديد', badgeType: 'new',
      img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80&fit=crop',
      tags: ['زعفران', 'فاخر', 'دجاج'],
      longDesc: 'أرز بسمتي هندي فاخر مُعطّر بخيوط الزعفران الإيراني الأصيل، مطهو مع دجاج طري وبهارات مختارة. يُزيّن بالصنوبر والزبيب والبرشومان.',
      isFav: false,
    },
    {
      id: 15, category: 'rice', name: 'مجبوس لحم', nameEn: 'Machboos',
      desc: 'مجبوس خليجي أصيل بلحم الماعز المطهو ببطء مع أرز بسمتي والبهارات.',
      price: '٨٨', rating: 4.7, reviews: 189,
      badge: '', badgeType: '',
      img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80&fit=crop',
      tags: ['خليجي', 'ماعز', 'تراثي'],
      longDesc: 'طبق مجبوس خليجي أصيل يحتوي على قطع لحم ماعز طرية مطهوة ببطء في مرق عطري، مع أرز بسمتي مُتبّل بمزيج البهارات الخليجية والزعفران.',
      isFav: false,
    },
    {
      id: 16, category: 'rice', name: 'أرز المطبق', nameEn: 'Mutabbaq Rice',
      desc: 'أرز يمني أصيل بطبقات اللحم والبيض والبهارات العطرية، مطهو بالطريقة التقليدية.',
      price: '٨٢', rating: 4.8, reviews: 221,
      badge: 'عرض', badgeType: 'offer',
      img: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&q=80&fit=crop',
      tags: ['يمني', 'تراثي', 'بيض ولحم'],
      longDesc: 'طبق يمني تراثي فريد يتكون من طبقات رقيقة من العجين المحشو باللحم المفروم والبيض والبهارات العطرية. يُطهى في الفرن حتى يصبح ذهبياً من الخارج.',
      isFav: false,
    },

    /* Seafood */
    {
      id: 17, category: 'seafood', name: 'سمك هامور مشوي', nameEn: 'Grilled Hammour',
      desc: 'سمك هامور طازج مشوي كامل مع الليمون والثوم وأعشاب البحر المتوسط.',
      price: '١٢٥', rating: 4.9, reviews: 267,
      badge: 'فاخر', badgeType: 'top',
      img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&q=80&fit=crop',
      tags: ['بحري', 'طازج', 'مشوي'],
      longDesc: 'سمك هامور طازج بالكامل، يُنقّع بزيت الزيتون، الثوم الطازج، الليمون، وأعشاب البحر المتوسط لمدة ساعتين. ثم يُشوى على الفحم لنكهة دخانية رائعة.',
      isFav: false,
    },
    {
      id: 18, category: 'seafood', name: 'روبيان على الفحم', nameEn: 'Charcoal Shrimp',
      desc: 'روبيان ملكي كبير الحجم متبّل بالثوم والليمون والفلفل، مشوي على الجمر.',
      price: '١١٠', rating: 4.8, reviews: 198,
      badge: 'جديد', badgeType: 'new',
      img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80&fit=crop',
      tags: ['روبيان', 'بحري', 'فاخر'],
      longDesc: 'روبيان ملكي ضخم طازج، مُنقّع بتتبيلة غنية من الثوم المفروم، الليمون الطازج، الفلفل الأحمر، وزيت الزيتون. يُشوى على الجمر لنكهة بحرية دخانية استثنائية.',
      isFav: false,
    },
    {
      id: 19, category: 'seafood', name: 'أسماك مشكّلة', nameEn: 'Mixed Seafood',
      desc: 'تشكيلة بحرية فاخرة تجمع الهامور والسمك الأبيض والروبيان والحبار المشوي.',
      price: '١٤٥', rating: 4.9, reviews: 156,
      badge: 'الأفضل', badgeType: 'top',
      img: 'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=600&q=80&fit=crop',
      tags: ['مشكل', 'بحري', 'فاخر'],
      longDesc: 'طبق بحري ملكي يجمع أفضل ما في البحر — قطع هامور طرية، فيليه سمك أبيض، روبيان ملكي، وحبار مشوي — كلها مطهوة بالفحم مع أعشاب البحر المتوسط.',
      isFav: false,
    },

    /* Salads */
    {
      id: 20, category: 'salads', name: 'سلطة فتوش', nameEn: 'Fattoush Salad',
      desc: 'سلطة فتوش طازجة بالخضروات الموسمية وقطع الخبز المقرمشة وصلصة الرمان.',
      price: '٢٥', rating: 4.7, reviews: 289,
      badge: 'نباتي', badgeType: 'veg',
      img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80&fit=crop',
      tags: ['نباتي', 'طازج', 'صحي'],
      longDesc: 'خليط من الخضروات الطازجة الموسمية — طماطم، خيار، فجل، بصل أخضر، نعناع — مع قطع خبز عربي مقرمش. يُتبّل بصلصة الرمان وزيت الزيتون.',
      isFav: false,
    },
    {
      id: 21, category: 'salads', name: 'سلطة تبولة', nameEn: 'Tabbouleh',
      desc: 'تبولة أصيلة بالبقدونس الطازج والبرغل والطماطم وعصير الليمون وزيت الزيتون.',
      price: '٢٢', rating: 4.8, reviews: 334,
      badge: 'نباتي', badgeType: 'veg',
      img: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=600&q=80&fit=crop',
      tags: ['لبناني', 'نباتي', 'صحي'],
      longDesc: 'تبولة لبنانية كلاسيكية بكميات وافرة من البقدونس الطازج والنعناع، مع برغل ناعم، طماطم مقطّعة، وبصل أخضر. تُتبّل بعصير الليمون الطازج وزيت الزيتون البكر.',
      isFav: false,
    },
    {
      id: 22, category: 'salads', name: 'سلطة السيزر العربية', nameEn: 'Arabian Caesar',
      desc: 'سلطة سيزر بلمسة عربية، بالخس الروماني وصلصة الطحينة والخبز المحمص والجبن.',
      price: '٣٢', rating: 4.6, reviews: 187,
      badge: 'جديد', badgeType: 'new',
      img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80&fit=crop',
      tags: ['مبتكر', 'كريمي', 'لبنية'],
      longDesc: 'خس روماني طازج مع صلصة الطحينة المبتكرة، قطع الخبز العربي المحمص المقرمش، جبن البارميزان المبشور، وشرائح الدجاج المشوي. لمسة عربية راقية على الكلاسيكي.',
      isFav: false,
    },
    {
      id: 23, category: 'salads', name: 'سلطة الروكا والتين', nameEn: 'Arugula & Fig',
      desc: 'سلطة فاخرة بأوراق الروكا الطازجة والتين الطازج والجوز وصلصة العسل والخردل.',
      price: '٣٨', rating: 4.8, reviews: 142,
      badge: 'فاخر', badgeType: 'top',
      img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80&fit=crop',
      tags: ['فاخر', 'موسمي', 'صحي'],
      longDesc: 'سلطة راقية وعصرية تجمع أوراق الروكا الحارة مع شرائح التين الطازج، جوز كسّرة، جبن الماعز، وصلصة العسل والخردل الديجون. تجربة ذوق استثنائية.',
      isFav: false,
    },
    {
      id: 24, category: 'salads', name: 'سلطة البطيخ والجبن', nameEn: 'Watermelon & Feta',
      desc: 'سلطة منعشة بمكعبات البطيخ وجبن الفيتا والنعناع وزيت الزيتون.',
      price: '٢٨', rating: 4.5, reviews: 198,
      badge: '', badgeType: '',
      img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80&fit=crop',
      tags: ['منعش', 'صيفي', 'خفيف'],
      longDesc: 'مكعبات بطيخ طازجة باردة مع فتات جبن الفيتا المالح، أوراق نعناع طازجة، وقطرات من زيت الزيتون البكر. سلطة منعشة خفيفة مثالية للأجواء الحارة.',
      isFav: false,
    },
  ],

  /* ── Drinks ── */
  drinks: [
    {
      id: 'd1', name: 'عصير مانجو طازج', desc: 'مانجو أصفر حلو معصور طازج', price: '١٨',
      img: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=300&q=80&fit=crop',
    },
    {
      id: 'd2', name: 'ليموناضة النعناع', desc: 'ليمون طازج مع نعناع وبردة', price: '١٥',
      img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&q=80&fit=crop',
    },
    {
      id: 'd3', name: 'شاي الكرك', desc: 'شاي هندي بالحليب والهيل', price: '١٢',
      img: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=300&q=80&fit=crop',
    },
    {
      id: 'd4', name: 'قهوة عربية', desc: 'قهوة خليجية بالهيل والزعفران', price: '١٤',
      img: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=300&q=80&fit=crop',
    },
    {
      id: 'd5', name: 'عصير رمان', desc: 'رمان طازج ١٠٠٪ بدون سكر مضاف', price: '٢٢',
      img: 'https://images.unsplash.com/photo-1585144860106-3b2c2caa6d79?w=300&q=80&fit=crop',
    },
    {
      id: 'd6', name: 'ماء جوز الهند', desc: 'ماء جوز هند طبيعي منعش', price: '٢٠',
      img: 'https://images.unsplash.com/photo-1585909695284-32d2985ac9c0?w=300&q=80&fit=crop',
    },
    {
      id: 'd7', name: 'لاتيه بالقرفة', desc: 'قهوة لاتيه بالقرفة والعسل الطبيعي', price: '٢٢',
      img: 'https://images.unsplash.com/photo-1561882468-9110d70ac5b2?w=300&q=80&fit=crop',
    },
    {
      id: 'd8', name: 'سموذي الفراولة', desc: 'فراولة طازجة بالموز والحليب المثلج', price: '٢٥',
      img: 'https://images.unsplash.com/photo-1553530666-ba11a90a3dc1?w=300&q=80&fit=crop',
    },
  ],

  /* ── Desserts ── */
  desserts: [
    {
      id: 'ds1', name: 'كنافة نابلسية', desc: 'كنافة جبن طرية بالشيرة والفستق الحلبي', price: '٣٥',
      img: 'https://images.unsplash.com/photo-1574085733277-851d9d856a3a?w=400&q=80&fit=crop',
    },
    {
      id: 'ds2', name: 'مهلبية الزعفران', desc: 'مهلبية كريمية ناعمة بالزعفران والماء الزهر', price: '٢٨',
      img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&q=80&fit=crop',
    },
    {
      id: 'ds3', name: 'قطايف رمضاني', desc: 'قطايف محشو بالقشطة والعسل والجوز', price: '٣٢',
      img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80&fit=crop',
    },
    {
      id: 'ds4', name: 'أم علي فاخرة', desc: 'بودينج خبز شرقي بالمكسرات والقشطة الطازجة', price: '٣٨',
      img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&q=80&fit=crop',
    },
    {
      id: 'ds5', name: 'بقلاوة بالمكسرات', desc: 'بقلاوة مقرمشة بالجوز والفستق والعسل', price: '٣٠',
      img: 'https://images.unsplash.com/photo-1571167530149-c1105da4b4fc?w=400&q=80&fit=crop',
    },
    {
      id: 'ds6', name: 'تشيزكيك شرقي', desc: 'تشيزكيك كريمي بصلصة المشمش وماء الزهر', price: '٤٢',
      img: 'https://images.unsplash.com/photo-1567327613485-fbc7bf196198?w=400&q=80&fit=crop',
    },
  ],

  /* ── Offers ── */
  offers: [
    {
      id: 'o1', name: 'طبق العائلة الملكي', desc: 'مشاوي مشكلة + أرز كابسة + مقبلات + مشروبات لـ٤ أشخاص',
      tag: 'الأوفر', oldPrice: '٢٨٠', newPrice: '١٩٩',
      img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80&fit=crop',
    },
    {
      id: 'o2', name: 'كومبو الغداء السريع', desc: 'وجبة رئيسية + سلطة + مشروب + حلوى بسعر مخفوض',
      tag: 'عرض محدود', oldPrice: '١١٠', newPrice: '٧٥',
      img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80&fit=crop',
    },
    {
      id: 'o3', name: 'باقة البحر الملكية', desc: 'أسماك مشكلة + روبيان + أرز + سلطات + مشروبات',
      tag: 'بحري فاخر', oldPrice: '٣٢٠', newPrice: '٢٣٥',
      img: 'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=800&q=80&fit=crop',
    },
    {
      id: 'o4', name: 'ليلة النكهات', desc: 'مقبلات + طبق رئيسي + حلوى شرقية + قهوة عربية',
      tag: 'عشاء رومانسي', oldPrice: '١٦٠', newPrice: '١١٥',
      img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80&fit=crop',
    },
  ],

  /* ── Featured Items ── */
  featured: [7, 13, 17, 1, 12, 3],
};


/* ============================================================
   LOADING SCREEN
   ============================================================ */
window.addEventListener('DOMContentLoaded', () => {
  const loadingScreen = document.getElementById('loading-screen');
  setTimeout(() => {
    if (loadingScreen) {
      loadingScreen.classList.add('fade-out');
      setTimeout(() => {
        loadingScreen.style.display = 'none';
        initApp();
      }, 900);
    }
  }, 3400);
});


/* ============================================================
   MAIN APP INIT
   ============================================================ */
function initApp() {
  initNavbar();
  initHeroSwiper();
  initAOS();
  initVueApp();
  initGSAP();
}


/* ============================================================
   NAVBAR
   ============================================================ */
function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('nav-hamburger');
  const drawer    = document.getElementById('nav-drawer');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  // Scroll behavior
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // Mobile menu toggle
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    drawer.classList.toggle('open');
    document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
  });

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      drawer.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}


/* ============================================================
   HERO SWIPER
   ============================================================ */
function initHeroSwiper() {
  const heroSwiper = new Swiper('.hero-swiper', {
    loop: true,
    speed: 1100,
    autoplay: { delay: 5500, disableOnInteraction: false },
    effect: 'fade',
    fadeEffect: { crossFade: true },
    allowTouchMove: true,
    on: {
      slideChangeTransitionStart() {
        updateHeroDots(this.realIndex);
      },
    },
  });

  // Custom dots
  const dots = document.querySelectorAll('.hero-dot');
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => heroSwiper.slideToLoop(i));
  });

  function updateHeroDots(index) {
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
  }

  // Custom arrows
  document.getElementById('hero-prev')?.addEventListener('click', () => heroSwiper.slidePrev());
  document.getElementById('hero-next')?.addEventListener('click', () => heroSwiper.slideNext());
}


/* ============================================================
   AOS INIT
   ============================================================ */
function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      once: true,
      offset: 80,
      delay: 0,
    });
  }
}


/* ============================================================
   GSAP ANIMATIONS
   ============================================================ */
function initGSAP() {
  if (typeof gsap === 'undefined') return;
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Navbar logo entrance
  gsap.from('.nav-logo', { y: -20, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.2 });
  gsap.from('.nav-link', { y: -16, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'power2.out', delay: 0.3 });
  gsap.from('.nav-actions', { y: -16, opacity: 0, duration: 0.6, ease: 'power2.out', delay: 0.6 });

  // Section headers
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.utils.toArray('.section-header').forEach(el => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        y: 40, opacity: 0, duration: 0.9, ease: 'power3.out',
      });
    });

    // Offer cards stagger
    gsap.utils.toArray('.offer-card').forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: { trigger: card, start: 'top 88%', once: true },
        y: 50, opacity: 0, duration: 0.8, delay: i * 0.15, ease: 'power3.out',
      });
    });
  }
}


/* ============================================================
   VUE.JS APPLICATION
   ============================================================ */
function initVueApp() {
  const { createApp, ref, computed, reactive } = Vue;

  createApp({

    setup() {
      /* ── State ── */
      const activeCategory  = ref('all');
      const searchQuery     = ref('');
      const modal           = reactive({ open: false, item: null, qty: 1 });
      const favorites       = reactive(new Set());
      const cart            = reactive([]);
      const searchInputEl   = ref(null);

      /* ── Computed: filtered items ── */
      const filteredItems = computed(() => {
        let items = MENU_DATA.menuItems;

        // Category filter
        if (activeCategory.value !== 'all') {
          items = items.filter(i => i.category === activeCategory.value);
        }

        // Search filter
        const q = searchQuery.value.trim().toLowerCase();
        if (q) {
          items = items.filter(i =>
            i.name.toLowerCase().includes(q) ||
            i.desc.toLowerCase().includes(q) ||
            i.nameEn.toLowerCase().includes(q)
          );
        }

        return items;
      });

      const resultCount = computed(() => {
        const q = searchQuery.value.trim();
        if (!q && activeCategory.value === 'all') return '';
        return `${filteredItems.value.length} نتيجة`;
      });

      /* ── Featured items ── */
      const featuredItems = computed(() =>
        MENU_DATA.featured.map(id => MENU_DATA.menuItems.find(i => i.id === id)).filter(Boolean)
      );

      /* ── Methods ── */
      function setCategory(id) {
        activeCategory.value = id;
        searchQuery.value = '';
        // Scroll to grid
        setTimeout(() => {
          document.getElementById('menu-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }

      function openModal(item) {
        modal.item = item;
        modal.qty  = 1;
        modal.open = true;
        document.body.style.overflow = 'hidden';
      }

      function closeModal() {
        modal.open = false;
        document.body.style.overflow = '';
      }

      function incrementQty() { modal.qty = Math.min(modal.qty + 1, 20); }
      function decrementQty() { modal.qty = Math.max(modal.qty - 1, 1); }

      function toggleFav(itemId, event) {
        event?.stopPropagation();
        if (favorites.has(itemId)) favorites.delete(itemId);
        else favorites.add(itemId);
      }

      function isFav(itemId) { return favorites.has(itemId); }

      function addToCart() {
        const existing = cart.find(c => c.id === modal.item.id);
        if (existing) existing.qty += modal.qty;
        else cart.push({ ...modal.item, qty: modal.qty });
        closeModal();
        showToast(`تمت الإضافة إلى السلة — ${modal.item.name}`);
      }

      function addQuick(item, event) {
        event?.stopPropagation();
        const existing = cart.find(c => c.id === item.id);
        if (existing) existing.qty += 1;
        else cart.push({ ...item, qty: 1 });
        showToast(`تمت الإضافة — ${item.name}`);
      }

      function showToast(msg) {
        const toast = document.createElement('div');
        toast.className = 'lux-toast';
        toast.textContent = msg;
        document.body.appendChild(toast);
        requestAnimationFrame(() => toast.classList.add('show'));
        setTimeout(() => {
          toast.classList.remove('show');
          setTimeout(() => toast.remove(), 400);
        }, 2800);
      }

      function renderStars(rating) {
        const full  = Math.floor(rating);
        const half  = rating % 1 >= 0.5;
        const empty = 5 - full - (half ? 1 : 0);
        return { full, half, empty };
      }

      function handleOverlayClick(e) {
        if (e.target === e.currentTarget) closeModal();
      }

      /* ── Featured Swiper init ── */
      function onMounted() {
        setTimeout(() => {
          new Swiper('.featured-swiper', {
            slidesPerView: 1.2,
            spaceBetween: 20,
            centeredSlides: false,
            pagination: { el: '.featured-pagination', clickable: true, dynamicBullets: true },
            breakpoints: {
              640:  { slidesPerView: 2.1, spaceBetween: 20 },
              1024: { slidesPerView: 3.1, spaceBetween: 24 },
            },
          });

          new Swiper('.desserts-swiper', {
            slidesPerView: 1.3,
            spaceBetween: 18,
            pagination: { el: '.desserts-pagination', clickable: true, dynamicBullets: true },
            breakpoints: {
              480:  { slidesPerView: 2.1, spaceBetween: 18 },
              768:  { slidesPerView: 2.8, spaceBetween: 20 },
              1024: { slidesPerView: 3.5, spaceBetween: 22 },
            },
          });
        }, 200);
      }

      return {
        // Data
        categories: MENU_DATA.categories,
        drinks:     MENU_DATA.drinks,
        offers:     MENU_DATA.offers,
        // State
        activeCategory, searchQuery, modal, favorites, cart,
        // Computed
        filteredItems, resultCount, featuredItems,
        // Methods
        setCategory, openModal, closeModal,
        incrementQty, decrementQty,
        toggleFav, isFav, addToCart, addQuick,
        renderStars, handleOverlayClick, onMounted,
      };
    },

    mounted() {
      this.onMounted();
    },

  }).mount('#app');
}
