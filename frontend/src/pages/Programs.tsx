import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, GraduationCap, Users, Lightbulb, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Layout } from '@/components/layout/Layout';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/button';
import api from '@/lib/api';
import quranClass from '@/assets/quran-class.jpg';
import studentsStudying from '@/assets/students-studying.jpg';
import campus from '@/assets/campus.jpg';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface Program {
  id: string;
  title: string;
  description: string;
  imageUrl?: string | null;
}

const iconMap: Record<string, typeof BookOpen> = {
  tahfiz: BookOpen,
  academic: GraduationCap,
  tarbiyah: Users,
  skills: Lightbulb,
};

const defaultImages = [quranClass, studentsStudying, campus, studentsStudying];

export default function Programs() {
  const { t } = useLanguage();
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPrograms() {
      try {
        const response = await api.get('/programs');
        setPrograms(response.data);
      } catch (error) {
        console.error('Failed to fetch programs:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchPrograms();
  }, []);

  const getImageUrl = (imageUrl: string | null | undefined, index: number) => {
    if (imageUrl) {
      return imageUrl.startsWith('http') ? imageUrl : `${API_BASE.replace('/api', '')}${imageUrl}`;
    }
    return defaultImages[index % defaultImages.length];
  };

  if (loading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <p>Loading programs...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <PageHeader
        label={t('nav.programs')}
        title={t('programs.title')}
        subtitle={t('programs.subtitle')}
      />

      {/* Programs Grid */}
      <section className="py-12 md:py-16 bg-background mt-8">
        <div className="container mx-auto px-4">
          {programs.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No programs available at the moment.</p>
            </div>
          ) : (
            <div className="space-y-20">
              {programs.map((program, index) => {
                const Icon = iconMap[program.title.toLowerCase().split(' ')[0]] || BookOpen;
                return (
                  <div
                    key={program.id}
                    className={`grid lg:grid-cols-2 gap-12 items-center ${
                      index % 2 === 1 ? 'lg:grid-flow-dense' : ''
                    }`}
                  >
                    <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                      <div className="relative">
                        <img
                          src={getImageUrl(program.imageUrl, index)}
                          alt={program.title}
                          className="rounded-2xl shadow-card w-full h-[400px] object-cover"
                        />
                      </div>
                    </div>

                    <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center">
                          <Icon className="w-7 h-7 text-primary-foreground" />
                        </div>
                        <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                          {program.title}
                        </h2>
                      </div>

                      <p className="text-muted-foreground text-lg mb-8 leading-relaxed whitespace-pre-line">
                        {program.description}
                      </p>

                      <Button variant="outline" asChild>
                        <Link to="/admissions">
                          Mohon Sekarang
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary islamic-pattern">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            {t('cta.title')}
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-10 max-w-2xl mx-auto">
            {t('cta.subtitle')}
          </p>
          <Button variant="hero" size="lg" asChild>
            <Link to="/admissions">
              {t('cta.button')}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
