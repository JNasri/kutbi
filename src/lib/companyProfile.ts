export const profileSlides = [
  {
    page: '02',
    title: { en: 'About us', ar: 'من نحن' },
    shortTitle: { en: 'Our story', ar: 'حكايتنا' },
    text: {
      en: 'Al Kutbi Group has been known for years for actively serving visitors to Makkah and Al-Madinah. The Al Kutbi name became known when Muhammad Makki Al Marzouqi Al Kutbi began serving groups of pilgrims. The company was founded by Eng. Abdul Razzaq Badie Muhammad Makki Al Kutbi, and expanded to become one of the five largest Umrah companies in Saudi Arabia. The page also features Dr. Badie Muhammad Makki Al Kutbi.',
      ar: 'مجموعة الكتبي شركة لها باع طويل في خدمة زوار مكة المكرمة والمدينة المنورة. عُرف اسم الكتبي منذ أن بدأ السيد محمد مكي المرزوقي الكتبي العمل على خدمة الحجاج. تأسست الشركة على يد المهندس عبدالرزاق بديع محمد مكي الكتبي، ونمت وتوسعت حتى احتلت مركزًا متميزًا بين أكبر خمس شركات عمرة في المملكة العربية السعودية. وتضم الصفحة أيضًا صورة الدكتور بديع محمد مكي الكتبي.',
    },
  },
  {
    page: '03',
    title: { en: "Chairman's message", ar: 'كلمة رئيس مجلس الإدارة' },
    shortTitle: { en: 'Our chairman', ar: 'كلمة الرئيس' },
    text: {
      en: 'Eng. Abdul Razzaq Badie Muhammad Makki Al Kutbi: We have been blessed to achieve pioneering accomplishments in serving visitors to the Holy Mosque, through the dedication of our team and under the Kingdom’s wise leadership and ambitious vision. We look forward to new chapters of excellence, greater goals and a mission worthy of this honourable service. With steady steps, we move closer to a higher purpose.',
      ar: 'المهندس عبدالرزاق بديع محمد مكي الكتبي: لقد شرّفنا الله عز وجل بتحقيق إنجازات رائدة في خدمة زوار بيت الله الحرام، والتي كانت ثمرة لتفاني فريقنا الدؤوب وتحت قيادة المملكة الحكيمة ورؤيتها الطموحة. ونحن الآن على أعتاب فصول جديدة من التميز، نطمح خلالها إلى مواصلة تحقيق أهداف أسمى ورسالة تليق بشرف هذه الخدمة الجليلة. نمضي بخطى ثابتة نحو هدف أسمى.',
    },
  },
  {
    page: '04',
    title: { en: 'Our vision', ar: 'رؤيتنا' },
    shortTitle: { en: 'Our vision', ar: 'رؤيتنا' },
    text: {
      en: 'At Al Kutbi Group, we seek to be among the pioneers of positive change in the Kingdom of Saudi Arabia and its continuous development in the field of serving pilgrims and Umrah performers. We look forward to having an effective and influential role in raising the level of services provided to the visitors of the Holy Mosque.',
      ar: 'نسعى في مجموعة الكتبي لنكون من رواد التغيير الإيجابي الملموس في نهضة المملكة العربية السعودية وتطورها المستمر في مجال خدمة الحجاج والمعتمرين. نتطلع ليكون دورنا فعّالًا ومؤثرًا في رفع مستوى الخدمات المقدمة لزوار بيت الله الحرام.',
    },
  },
  {
    page: '05',
    title: { en: 'Our mission', ar: 'رسالتنا' },
    shortTitle: { en: 'Our mission', ar: 'رسالتنا' },
    text: {
      en: 'We aim to improve service for the largest possible number of pilgrims coming to perform Umrah, and to be a reliable company in facing their challenges. We provide comfort, ensure smooth arrival and departure, and offer the best ground services during their stay in the Kingdom.',
      ar: 'نهدف إلى الارتقاء بخدمة أكبر شريحة ممكنة من المعتمرين القادمين لأداء مناسك العمرة، وأن تكون شركتنا الأكثر موثوقية في مواجهة تحدياتهم، من خلال توفير سبل الراحة وضمان دخولهم البلاد وخروجهم منها بسهولة ويسر، وتقديم أفضل الخدمات الأرضية خلال وجودهم في المملكة.',
    },
  },
] as const;

export const profileImage = (page: string, small = false) => `/images/company-profile/2026-page-${page}${small ? '-1200' : ''}.webp`;
