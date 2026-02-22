import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'bm' | 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

const translations: Record<Language, Record<string, string>> = {
  bm: {
    // Navigation
    'nav.home': 'Laman Utama',
    'nav.about': 'Tentang Kami',
    'nav.programs': 'Program',
    'nav.admissions': 'Kemasukan',
    'nav.gallery': 'Galeri',
    'nav.contact': 'Hubungi',
    
    // Hero
    'hero.tagline': 'Pondok Pengajian Ummatul Ihsan',
    'hero.title': 'Membentuk Generasi Qurani',
    'hero.subtitle': 'Pendidikan Islam berkualiti yang menggabungkan ilmu Al-Quran, akademik, dan pembangunan akhlak untuk melahirkan hafiz yang cemerlang.',
    'hero.cta.apply': 'Daftar Sekarang',
    'hero.cta.learn': 'Ketahui Lebih Lanjut',
    
    // Stats
    'stats.students': 'Pelajar',
    'stats.hafiz': 'Hafiz Graduan',
    'stats.teachers': 'Guru Bertauliah',
    'stats.years': 'Tahun Pengalaman',
    
    // About

    'about.title': 'Tentang Pondok Pengajian Ummatul Ihsan (PPAI)',
    'about.subtitle': 'Menerajui Pendidikan Islam Berasaskan Al-Quran & As-Sunnah',
    'about.description': 'Idea penubuhan Pondok Pengajian Al-Ihsan dicetuskan oleh Tuan Guru Muhamad Saleh Bin Hamzah. Madrasah Al-Ihsan menjadi lokasi rasmi kuliah tauhid dan tasauf sekitar Batu Pahat dan Johor Bahru. Penubuhan madrasah ini diluluskan di sebuah tanah wakaf (Lot 3740, Kampung Parit Lapis Simis, Seri Medan, Batu Pahat, Johor), dan majlis pelancaran pembinaan serta bacaan doa selamat telah disempurnakan oleh Abuya Syekh H. Amran Waly Al-Khalidi pada 10 Oktober 2020.',
    'about.mission.title': 'Matlamat Kami',
    'about.mission.text': 'Membentuk para penuntut dengan adab dan akhlak mulia melalui pemahaman tauhid serta tasauf yang sempurna, untuk meneruskan tradisi menyebarkan ilmu Al-Quran dan As-Sunnah.',
    'about.vision.title': 'Aspirasi Kami',
    'about.vision.text': 'Mengintegrasikan ilmu, tingkah laku, akhlak sufi dan adab sufi dalam kehidupan seharian sehingga tercapai martabat Al-Ihsan.',
    'about.values.title': 'Asas Nilai',
    'about.values.text': 'Al-Quran, Sunnah, Ijma’ Ulama dan Qias sebagai teras pendidikan berterusan.',

    
    // Programs
    'programs.title': 'Program Kami',
    'programs.subtitle': 'Kurikulum Komprehensif untuk Kecemerlangan',
    'programs.tahfiz.title': 'Program Tahfiz',
    'programs.tahfiz.desc': 'Hafazan Al-Quran 30 juzuk dengan tajwid dan tafsir.',
    'programs.academic.title': 'Akademik',
    'programs.academic.desc': 'Kurikulum KSSM dengan penekanan sains dan matematik.',
    'programs.tarbiyah.title': 'Tarbiyah',
    'programs.tarbiyah.desc': 'Pembangunan akhlak dan kerohanian pelajar.',
    'programs.skills.title': 'Kemahiran',
    'programs.skills.desc': 'Kepimpinan, komunikasi, dan kemahiran hidup.',
    
    // CTA
    'cta.title': 'Sertai Keluarga Pondok Pengajian Ummatul Ihsan',
    'cta.subtitle': 'Pendaftaran dibuka untuk sesi 2025/2026',
    'cta.button': 'Mohon Sekarang',
    
    // Admissions
    'admissions.title': 'Kemasukan',
    'admissions.subtitle': 'Langkah Pendaftaran',
    'admissions.step1.title': 'Permohonan Online',
    'admissions.step1.desc': 'Isi borang permohonan secara dalam talian.',
    'admissions.step2.title': 'Ujian Saringan',
    'admissions.step2.desc': 'Sesi ujian bacaan Al-Quran dan akademik.',
    'admissions.step3.title': 'Temuduga',
    'admissions.step3.desc': 'Sesi temuduga bersama pelajar dan waris.',
    'admissions.step4.title': 'Pengesahan',
    'admissions.step4.desc': 'Terima surat tawaran dan daftar.',
    'admissions.requirements': 'Syarat Kemasukan',
    'admissions.req1': 'Warganegara Malaysia',
    'admissions.req2': 'Berumur 12-15 tahun',
    'admissions.req3': 'Lulus UPSR/UASA',
    'admissions.req4': 'Boleh membaca Al-Quran',
    
    // Gallery
    'gallery.title': 'Galeri',
    'gallery.subtitle': 'Kenangan Indah di Pondok Pengajian Ummatul Ihsan',
    
    // Contact
    'contact.title': 'Hubungi Kami',
    'contact.subtitle': 'Kami sedia membantu anda',
    'contact.address': 'Alamat',
    'contact.phone': 'Telefon',
    'contact.email': 'E-mel',
    'contact.hours': 'Waktu Operasi',
    'contact.hours.value': 'Monday - Friday: 8:00 Am - 5:00 Pm',
    'contact.form.name': 'Nama Penuh',
    'contact.form.email': 'Alamat E-mel',
    'contact.form.phone': 'No. Telefon',
    'contact.form.message': 'Mesej',
    'contact.form.submit': 'Hantar Mesej',
    
    // Staff
    'staff.title': 'Kenali Staf Kami',
    'staff.subtitle': 'Pendidik yang berdedikasi membimbing pelajar kami dengan ilmu dan adab.',
    'staff.viewProfile': 'Lihat Profil',
    'staff.bio': 'Biografi',
    'staff.department': 'Jabatan',
    'staff.experience': 'Pengalaman',
    'staff.email': 'E-mel',
    'staff.whatsapp': 'Chat di WhatsApp',
    
    // Footer
    'footer.about': 'Pondok Pengajian Ummatul Ihsan komited dalam melahirkan generasi hafiz yang cemerlang.',
    'footer.links': 'Pautan Pantas',
    'footer.contact': 'Hubungi Kami',
    'footer.rights': 'Hak Cipta Terpelihara',
  },
  
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.programs': 'Programs',
    'nav.admissions': 'Admissions',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.tagline': 'Pondok Pengajian Ummatul Ihsan',
    'hero.title': 'Shaping the Quranic Generation',
    'hero.subtitle': 'Quality Islamic education combining Quranic studies, academics, and character development to produce excellent huffaz.',
    'hero.cta.apply': 'Apply Now',
    'hero.cta.learn': 'Learn More',
    
    // Stats
    'stats.students': 'Students',
    'stats.hafiz': 'Hafiz Graduates',
    'stats.teachers': 'Certified Teachers',
    'stats.years': 'Years of Excellence',
    
    // About
'about.title': 'Pondok Pengajian Ummatul Ihsan (PPUI)',
'about.subtitle': 'Quality Islamic Education Based on the Qur’an & Sunnah',
'about.description': 'The establishment idea of Pusat Pengajian Al-Ihsan was initiated by Tuan Guru Muhamad Saleh Bin Hamzah. Madrasah Al-Ihsan serves as an official center for tauhid and tasawwuf lessons around Batu Pahat and Johor Bahru. The committee approved the madrasah on waqf land (Lot 3740, Kampung Parit Lapis Simis, Seri Medan, Batu Pahat, Johor), and the construction launch and doa selamat ceremony were officiated by Abuya Syekh H. Amran Waly Al-Khalidi on 10 October 2020.',
'about.mission.title': 'Our Mission',
'about.mission.text': 'To nurture students with noble adab and character through sound understanding of tauhid and tasawwuf, continuing the tradition of spreading knowledge of the Qur’an and Sunnah.',
'about.vision.title': 'Our Aspiration',
'about.vision.text': 'To continuously integrate knowledge, conduct, sufi character, and sufi etiquette into daily life until the level of Al-Ihsan is achieved.',
'about.values.title': 'Core Principles',
'about.values.text': 'The Qur’an, Sunnah, Ijma’ of scholars, and Qiyas as the foundation of continuous education.',

    
    // Programs
    'programs.title': 'Our Programs',
    'programs.subtitle': 'Comprehensive Curriculum for Excellence',
    'programs.tahfiz.title': 'Tahfiz Program',
    'programs.tahfiz.desc': 'Memorization of 30 juz with tajweed and tafsir.',
    'programs.academic.title': 'Academics',
    'programs.academic.desc': 'KSSM curriculum with emphasis on science and mathematics.',
    'programs.tarbiyah.title': 'Tarbiyah',
    'programs.tarbiyah.desc': 'Character and spiritual development of students.',
    'programs.skills.title': 'Life Skills',
    'programs.skills.desc': 'Leadership, communication, and life skills.',
    
    // CTA
    'cta.title': 'Join the Pondok Pengajian Ummatul Ihsan Family',
    'cta.subtitle': 'Registration open for 2025/2026 session',
    'cta.button': 'Apply Now',
    
    // Admissions
    'admissions.title': 'Admissions',
    'admissions.subtitle': 'Application Steps',
    'admissions.step1.title': 'Online Application',
    'admissions.step1.desc': 'Fill in the application form online.',
    'admissions.step2.title': 'Screening Test',
    'admissions.step2.desc': 'Quran recitation and academic assessment.',
    'admissions.step3.title': 'Interview',
    'admissions.step3.desc': 'Interview session with student and guardian.',
    'admissions.step4.title': 'Confirmation',
    'admissions.step4.desc': 'Receive offer letter and register.',
    'admissions.requirements': 'Entry Requirements',
    'admissions.req1': 'Malaysian citizen',
    'admissions.req2': 'Age 12-15 years old',
    'admissions.req3': 'Passed UPSR/UASA',
    'admissions.req4': 'Able to read Al-Quran',
    
    // Gallery
    'gallery.title': 'Gallery',
    'gallery.subtitle': 'Beautiful Memories at Pondok Pengajian Ummatul Ihsan',
    
    // Contact
    'contact.title': 'Contact Us',
    'contact.subtitle': 'We are here to help you',
    'contact.address': 'Address',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'contact.hours': 'Operating Hours',
    'contact.hours.value': 'Sunday - Thursday: 8:00 AM - 5:00 PM',
    'contact.form.name': 'Full Name',
    'contact.form.email': 'Email Address',
    'contact.form.phone': 'Phone Number',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Send Message',
    
    // Staff
    'staff.title': 'Meet Our Staff',
    'staff.subtitle': 'Dedicated educators guiding our students with knowledge and adab.',
    'staff.viewProfile': 'View Profile',
    'staff.bio': 'Biography',
    'staff.department': 'Department',
    'staff.experience': 'Experience',
    'staff.email': 'Email',
    'staff.whatsapp': 'Chat on WhatsApp',
    
    // Footer
    'footer.about': 'Pondok Pengajian Ummatul Ihsan is committed to producing excellent hafiz graduates.',
    'footer.links': 'Quick Links',
    'footer.contact': 'Contact Us',
    'footer.rights': 'All Rights Reserved',
  },
  
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.programs': 'البرامج',
    'nav.admissions': 'القبول',
    'nav.gallery': 'المعرض',
    'nav.contact': 'اتصل بنا',
    
    // Hero
    'hero.tagline': 'مركز الإحسان للدراسات',
    'hero.title': 'تكوين الجيل القرآني',
    'hero.subtitle': 'تعليم إسلامي عالي الجودة يجمع بين الدراسات القرآنية والأكاديمية وتنمية الشخصية لتخريج حفاظ متميزين.',
    'hero.cta.apply': 'سجل الآن',
    'hero.cta.learn': 'اعرف المزيد',
    
    // Stats
    'stats.students': 'طالب',
    'stats.hafiz': 'حافظ متخرج',
    'stats.teachers': 'معلم معتمد',
    'stats.years': 'سنة من التميز',
    
// About
'about.title': 'نبذة عن مركز الإحسان للدراسات (PPAI)',
'about.subtitle': 'تعليم إسلامي راسخ على أساس القرآن والسنة',
'about.description': 'انبثقت فكرة تأسيس مركز الإحسان للدراسات على يد الشيخ محمد صالح بن حمزة. وتُعد مدرسة الإحسان مركزًا رسميًا لدروس التوحيد والتصوف في محيط باتو باهات وجوهور بهرو. وقد أُقرت المدرسة على أرض وقف (قطعة رقم 3740، كامبونغ باريس لابيس سيميس، سِري مدان، باتو باهات، جوهور)، وتم تدشين بدء البناء مع قراءة دعاء السلامة على يد الشيخ أبويا سيدنا عمران والي الخالدي بتاريخ 10 أكتوبر 2020.',
'about.mission.title': 'رسالتنا',
'about.mission.text': 'تربية الطلاب على الأدب والأخلاق الكريمة عبر فهم صحيح للتوحيد والتصوف، ومواصلة نشر علوم القرآن والسنة.',
'about.vision.title': 'طموحنا',
'about.vision.text': 'الاستمرار في دمج العلم والسلوك والأخلاق الصوفية وآدابها في الحياة اليومية حتى بلوغ مرتبة الإحسان.',
'about.values.title': 'الأصول والقيم',
'about.values.text': 'القرآن والسنة وإجماع العلماء والقياس كأساس للتعليم المستمر.',

    
    // Programs
    'programs.title': 'برامجنا',
    'programs.subtitle': 'منهج شامل للتميز',
    'programs.tahfiz.title': 'برنامج التحفيظ',
    'programs.tahfiz.desc': 'حفظ 30 جزءاً مع التجويد والتفسير.',
    'programs.academic.title': 'الأكاديمي',
    'programs.academic.desc': 'منهج وطني مع التركيز على العلوم والرياضيات.',
    'programs.tarbiyah.title': 'التربية',
    'programs.tarbiyah.desc': 'تطوير الشخصية والروحانية للطلاب.',
    'programs.skills.title': 'المهارات',
    'programs.skills.desc': 'القيادة والتواصل ومهارات الحياة.',
    
    // CTA
    'cta.title': 'انضم إلى عائلة الإحسان',
    'cta.subtitle': 'التسجيل مفتوح للعام الدراسي 2025/2026',
    'cta.button': 'قدم الآن',
    
    // Admissions
    'admissions.title': 'القبول',
    'admissions.subtitle': 'خطوات التقديم',
    'admissions.step1.title': 'التقديم الإلكتروني',
    'admissions.step1.desc': 'ملء استمارة التقديم عبر الإنترنت.',
    'admissions.step2.title': 'اختبار القبول',
    'admissions.step2.desc': 'تقييم القراءة القرآنية والأكاديمية.',
    'admissions.step3.title': 'المقابلة',
    'admissions.step3.desc': 'جلسة مقابلة مع الطالب وولي الأمر.',
    'admissions.step4.title': 'التأكيد',
    'admissions.step4.desc': 'استلام خطاب القبول والتسجيل.',
    'admissions.requirements': 'شروط القبول',
    'admissions.req1': 'مواطن ماليزي',
    'admissions.req2': 'العمر 12-15 سنة',
    'admissions.req3': 'اجتياز UPSR/UASA',
    'admissions.req4': 'القدرة على قراءة القرآن',
    
    // Gallery
    'gallery.title': 'المعرض',
    'gallery.subtitle': 'ذكريات جميلة في الإحسان',
    
    // Contact
    'contact.title': 'اتصل بنا',
    'contact.subtitle': 'نحن هنا لمساعدتك',
    'contact.address': 'العنوان',
    'contact.phone': 'الهاتف',
    'contact.email': 'البريد الإلكتروني',
    'contact.hours': 'ساعات العمل',
    'contact.hours.value': 'الأحد - الخميس: 8:00 ص - 5:00 م',
    'contact.form.name': 'الاسم الكامل',
    'contact.form.email': 'البريد الإلكتروني',
    'contact.form.phone': 'رقم الهاتف',
    'contact.form.message': 'الرسالة',
    'contact.form.submit': 'إرسال الرسالة',
    
    // Staff
    'staff.title': 'تعرف على فريقنا',
    'staff.subtitle': 'معلمون مخلصون يوجهون طلابنا بالعلم والأدب.',
    'staff.viewProfile': 'عرض الملف الشخصي',
    'staff.bio': 'السيرة الذاتية',
    'staff.department': 'القسم',
    'staff.experience': 'الخبرة',
    'staff.email': 'البريد الإلكتروني',
    'staff.whatsapp': 'الدردشة على واتساب',
    
    // Footer
    'footer.about': 'مركز الإحسان للدراسات ملتزم بتخريج حفاظ متميزين.',
    'footer.links': 'روابط سريعة',
    'footer.contact': 'اتصل بنا',
    'footer.rights': 'جميع الحقوق محفوظة',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('bm');
  
  const dir = language === 'ar' ? 'rtl' : 'ltr';
  
  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = language === 'bm' ? 'ms' : language;
    
    if (language === 'ar') {
      document.documentElement.classList.add('font-arabic');
    } else {
      document.documentElement.classList.remove('font-arabic');
    }
  }, [language, dir]);
  
  const t = (key: string): string => {
    return translations[language][key] || key;
  };
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
