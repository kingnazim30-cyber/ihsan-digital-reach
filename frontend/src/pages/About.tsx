import { useState, useEffect } from 'react';
import { Target, Eye, Heart, CheckCircle, Users, Award, BookOpen, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Layout } from '@/components/layout/Layout';
import { PageHeader } from '@/components/layout/PageHeader';
import api from '@/lib/api';

interface SiteContent {
  key: string;
  value: string;
}

export default function About() {
  const { t } = useLanguage();
  const [content, setContent] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchContent() {
      try {
        const response = await api.get('/content');
        const contentMap: Record<string, string> = {};
        response.data.forEach((item: SiteContent) => {
          contentMap[item.key] = item.value;
        });
        setContent(contentMap);
      } catch (error) {
        console.error('Failed to fetch content:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchContent();
  }, []);

  const getContent = (key: string, fallback: string) => content[key] || fallback;

  const values = [
    { icon: Award, title: t('about.mission.title'), text: t('about.mission.text') },
    { icon: Eye, title: t('about.vision.title'), text: t('about.vision.text') },
    { icon: Heart, title: t('about.values.title'), text: t('about.values.text') },
  ];

  const features = [
    { icon: BookOpen, title: 'Kurikulum Bersepadu', desc: 'Gabungan terbaik antara pengajian Al-Quran dan akademik' },
    { icon: Users, title: 'Guru Bertauliah', desc: 'Tenaga pengajar yang berpengalaman dan berkelayakan' },
    { icon: Globe, title: 'Kemudahan Moden', desc: 'Infrastruktur dan teknologi pembelajaran terkini' },
    { icon: Award, title: 'Pencapaian Cemerlang', desc: 'Rekod prestasi pelajar yang membanggakan' },
  ];

  return (
    <Layout>
      <PageHeader
        label={t('nav.about')}
        title={t('about.title')}
        subtitle={t('about.subtitle')}
      />

      {/* About Content */}
      <section className="py-12 md:py-16 bg-background mt-8">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6 gold-underline pb-4">
                {getContent('about.historyTitle', 'Sejarah & Latar Belakang')}
              </h2>
              <div className="text-muted-foreground text-lg leading-relaxed mb-6 whitespace-pre-line">
                {getContent('about.description', t('about.description'))}
              </div>
              <div className="text-muted-foreground leading-relaxed mb-6 whitespace-pre-line">
                {getContent('about.history', 'Pondok Pengajian Al-Ihsan diasaskan atas cetusan Tuan Guru Muhamad Saleh Bin Hamzah sebagai pusat pengajian Islam berteraskan Al-Quran dan As-Sunnah, dengan fokus kepada pengajian tauhid dan tasauf.')}
              </div>
              <div className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {getContent('about.missionDetail', 'Madrasah ini terletak di tanah wakaf Kampung Parit Lapis Simis, Seri Medan, Batu Pahat, Johor, dan telah dilancarkan secara rasmi oleh Abuya Syekh H. Amran Waly Al-Khalidi pada 10 Oktober 2020, dengan matlamat membentuk penuntut yang beradab, berakhlak mulia, dan berilmu.')}
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <div className="relative">
                <img
                  src={`${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000'}/uploads/GALLERY/MAIN.jpeg`}
                  alt="Campus"
                  className="rounded-2xl shadow-card w-full h-[400px] object-cover"
                />
                <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-secondary/20 rounded-full blur-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((item, index) => (
              <div
                key={item.title}
                className="bg-card rounded-2xl p-8 shadow-soft text-center card-hover"
              >
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-4">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Mengapa Pilih Pondok Pengajian Ummatul Ihsan?
            </h2>
            <div className="section-divider" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group p-6 bg-muted rounded-xl hover:bg-primary transition-colors duration-300"
              >
                <div className="w-12 h-12 bg-primary group-hover:bg-secondary rounded-xl flex items-center justify-center mb-4 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary-foreground group-hover:text-secondary-foreground" />
                </div>
                <h4 className="font-display font-semibold text-foreground group-hover:text-primary-foreground mb-2 transition-colors">
                  {feature.title}
                </h4>
                <p className="text-muted-foreground group-hover:text-primary-foreground/80 text-sm transition-colors">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================= */}
      {/* Section: Fasiliti & Kemudahan */}
      {/* ============================= */}
      <section className="facility-section">
        <div className="facility-container">
          <h2 className="facility-title">
            Fasiliti & Kemudahan Pondok
          </h2>

          <p className="facility-subtitle">
            Pondok Pengajian Ummatul Ihsan menyediakan kemudahan lengkap seperti
            surau, asrama pelajar, tandas, rumah guru dan kawasan wakaf untuk
            keselesaan para pelajar.
          </p>

          <div className="facility-image-wrapper">
            <img
              src={`${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000'}/uploads/GALLERY/campus-plan.jpg`}
              alt="Pelan Kemudahan Pondok Pengajian Ummatul Ihsan"
              className="facility-image"
            />
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={`${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000'}/uploads/GALLERY/about/2.jpeg`}
                alt="Students studying"
                className="rounded-2xl shadow-card w-full h-[400px] object-cover"
              />
            </div>
            <div>
              <h2 className="approach-title font-display text-3xl font-bold text-foreground mb-6">
                Timeline Pembangunan Pondok
              </h2>
              <ul className="approach-list space-y-4">
                {[
                  'Pembangunan dijalankan secara berperingkat dari April 2022 hingga April 2023',
                  'Fasa awal melibatkan pembinaan surau dan kemudahan asas seperti tandas',
                  'Rumah guru dibina bagi memastikan pengurusan dan bimbingan pelajar berjalan lancar',
                  'Pembinaan asrama lelaki dan perempuan sebagai keutamaan untuk keselesaan pelajar',
                  'Pondok wakaf pelajar dewasa turut disediakan untuk menyokong perkembangan institusi',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
