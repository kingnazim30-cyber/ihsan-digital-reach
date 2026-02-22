import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Users, Award, Star, Send } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { toast } from '@/hooks/use-toast';
import api from '@/lib/api';
import studentsStudying from '@/assets/students-studying.jpg';
import campus from '@/assets/campus.jpg';
import quranClass from '@/assets/quran-class.jpg';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface Program {
  id: string;
  title: string;
  description: string;
  imageUrl?: string | null;
}

interface SiteContent {
  key: string;
  value: string;
}

interface StaffMember {
  id: string;
  name: string;
  roleTitle: string;
  photoUrl?: string | null;
  whatsapp?: string | null;
  shortBio?: string | null;
  fullBio?: string | null;
}

export default function Home() {
  const { t } = useLanguage();
  const [programs, setPrograms] = useState<Program[]>([]);
  const [content, setContent] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [staffMembers, setStaffMembers] = useState<StaffMember[]>([]);
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [feedbackFormData, setFeedbackFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submittingFeedback, setSubmittingFeedback] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const [programsRes, contentRes, staffRes] = await Promise.all([
          api.get('/programs'),
          api.get('/content'),
          api.get('/staff').catch(() => ({ data: [] })), // Fallback to empty array if fails
        ]);
        setPrograms(programsRes.data.slice(0, 3));
        setStaffMembers(staffRes.data || []);
        
        const contentMap: Record<string, string> = {};
        contentRes.data.forEach((item: SiteContent) => {
          contentMap[item.key] = item.value;
        });
        setContent(contentMap);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const getContent = (key: string, fallback: string) => content[key] || fallback;
  const getImageUrl = (imageUrl: string | null | undefined, defaultImg: string) => {
    if (imageUrl) {
      return imageUrl.startsWith('http') ? imageUrl : `${API_BASE.replace('/api', '')}${imageUrl}`;
    }
    return defaultImg;
  };

  const getStaffImageUrl = (imagePath: string) => {
    // Handle server uploads path
    if (imagePath.startsWith('/uploads/')) {
      return `${API_BASE.replace('/api', '')}${imagePath}`;
    }
    // Handle full URLs
    if (imagePath.startsWith('http')) {
      return imagePath;
    }
    // Handle relative paths (public folder)
    return imagePath.startsWith('/') ? imagePath : `/staff/${imagePath}`;
  };

  const stats = [
    { number: '10+', label: t('stats.students'), icon: Users },
    { number: '3+', label: t('stats.hafiz'), icon: Award },
    { number: '2+', label: t('stats.teachers'), icon: BookOpen },
    { number: '1+', label: t('stats.years'), icon: Star },
  ];

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingFeedback(true);
    
    try {
      await api.post('/feedback', feedbackFormData);
      toast({
        title: "Mesej Dihantar!",
        description: "Terima kasih. Kami akan menghubungi anda secepat mungkin.",
      });
      setFeedbackFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error: any) {
      toast({
        title: "Ralat",
        description: error.response?.data?.error || "Gagal menghantar mesej. Sila cuba lagi.",
        variant: "destructive",
      });
    } finally {
      setSubmittingFeedback(false);
    }
  };

  const handleStaffClick = (staff: StaffMember) => {
    setSelectedStaff(staff);
    setIsModalOpen(true);
  };

  const formatWhatsAppNumber = (phone: string) => {
    // Remove all non-digit characters, then remove leading + if present
    // Convert +60123456789 → 60123456789 for wa.me
    return phone.replace(/[^\d]/g, '').replace(/^\+/, '');
  };

  const getWhatsAppUrl = (phone: string) => {
    const cleanNumber = formatWhatsAppNumber(phone);
    const message = encodeURIComponent('Assalamu alaikum, I would like to ask about admission.');
    return `https://wa.me/${cleanNumber}?text=${message}`;
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={`${API_BASE.replace('/api', '')}/uploads/GALLERY/MAIN.jpeg`}
            alt="Pondok Pengajian Ummatul Ihsan Campus"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-overlay" />
          <div className="absolute inset-0 islamic-pattern opacity-30" />
        </div>

        {/* Content */}
        <div className="relative container mx-auto px-4 py-20 text-center">
          <div className="max-w-4xl mx-auto">
            <p className="text-secondary font-medium tracking-wider uppercase mb-4 animate-fade-in-up opacity-0 stagger-1">
              {t('hero.tagline')}
            </p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold text-primary-foreground mb-6 animate-fade-in-up opacity-0 stagger-2 leading-tight">
              {getContent('home.heroTitle', t('hero.title'))}
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto animate-fade-in-up opacity-0 stagger-3 leading-relaxed">
              {getContent('home.heroSubtitle', t('hero.subtitle'))}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up opacity-0 stagger-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/admissions">
                  {t('hero.cta.apply')}
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <Link to="/about">
                  {t('hero.cta.learn')}
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-secondary rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary islamic-pattern">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-fade-in-up opacity-0"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-secondary" />
                </div>
                <p className="stat-number">{stat.number}</p>
                <p className="text-primary-foreground/80 font-medium mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-secondary font-semibold tracking-wider uppercase mb-3">
                {t('nav.about')}
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 gold-underline pb-4">
                {getContent('home.aboutTitle', t('about.title'))}
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8 whitespace-pre-line">
                {getContent('home.aboutDescription', t('about.description'))}
              </p>
              
              <div className="grid sm:grid-cols-3 gap-6 mb-8">
                <div className="p-4 bg-muted rounded-xl">
                  <h4 className="font-display font-semibold text-foreground mb-2">{t('about.mission.title')}</h4>
                  <p className="text-muted-foreground text-sm">{t('about.mission.text')}</p>
                </div>
                <div className="p-4 bg-muted rounded-xl">
                  <h4 className="font-display font-semibold text-foreground mb-2">{t('about.vision.title')}</h4>
                  <p className="text-muted-foreground text-sm">{t('about.vision.text')}</p>
                </div>
                <div className="p-4 bg-muted rounded-xl">
                  <h4 className="font-display font-semibold text-foreground mb-2">{t('about.values.title')}</h4>
                  <p className="text-muted-foreground text-sm">{t('about.values.text')}</p>
                </div>
              </div>

              <Button variant="outline" asChild>
                <Link to="/about">
                  {t('hero.cta.learn')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-card">
                <img
                  src={`${API_BASE.replace('/api', '')}/uploads/GALLERY/MAIN.jpeg`}
                  alt="Pondok Pengajian Ummatul Ihsan Campus"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent" />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-card rounded-xl p-6 shadow-card max-w-xs">
                <p className="font-arabic text-2xl text-secondary mb-2 text-right">بسم الله الرحمن الرحيم</p>
                <p className="text-muted-foreground text-sm italic">"In the name of Allah, the Most Gracious, the Most Merciful"</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-secondary font-semibold tracking-wider uppercase mb-3">
              {t('nav.programs')}
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t('programs.title')}
            </h2>
            <div className="section-divider" />
            <p className="text-muted-foreground text-lg mt-6 max-w-2xl mx-auto">
              {t('programs.subtitle')}
            </p>
          </div>

          {loading ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground">Loading programs...</p>
            </div>
          ) : programs.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No programs available at the moment.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {programs.map((program, index) => {
                const defaultImages = [quranClass, studentsStudying, campus];
                return (
                  <div
                    key={program.id}
                    className="group bg-card rounded-2xl overflow-hidden shadow-soft card-hover"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={getImageUrl(program.imageUrl, defaultImages[index % defaultImages.length])}
                        alt={program.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 w-12 h-12 bg-secondary rounded-xl flex items-center justify-center">
                        <BookOpen className="w-6 h-6 text-secondary-foreground" />
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-xl font-bold text-foreground mb-3">
                        {program.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed line-clamp-3">
                        {program.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="text-center mt-12">
            <Button variant="gold" size="lg" asChild>
              <Link to="/programs">
                {t('hero.cta.learn')}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Meet Our Staff Section */}
      <section 
        className="py-20 relative"
        style={{
          background: 'radial-gradient(1200px 600px at 10% 0%, rgba(16, 107, 60, 0.08), transparent 50%), radial-gradient(1200px 600px at 90% 20%, rgba(200, 155, 40, 0.10), transparent 55%), #fff'
        }}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-secondary font-semibold tracking-wider uppercase mb-3">
              {t('nav.about')}
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t('staff.title')}
            </h2>
            <div className="section-divider" />
            <p className="text-muted-foreground text-lg mt-6 max-w-2xl mx-auto">
              {t('staff.subtitle')}
            </p>
          </div>

          {staffMembers.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              No staff members available at the moment.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {staffMembers.map((staff, index) => (
                <div
                  key={staff.id}
                  onClick={() => handleStaffClick(staff)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleStaffClick(staff);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`View profile of ${staff.name}, ${staff.roleTitle}`}
                  className="group h-full flex flex-col bg-white rounded-[18px] overflow-hidden border border-black/6 shadow-[0_10px_30px_rgba(0,0,0,0.06)] cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.10)] focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Image Container - Fixed Aspect Ratio */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#f3f3f3]">
                    <img
                      src={getStaffImageUrl(staff.photoUrl || '')}
                      alt={staff.name}
                      className="w-full h-full object-cover block transition-transform duration-500 group-hover:scale-110"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/placeholder.svg';
                      }}
                    />
                    {/* Subtle gradient overlay for readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  
                  {/* Card Body - Flex Layout */}
                  <div className="flex flex-col flex-1 p-[18px] gap-[10px]">
                    {/* Name - 2 line clamp */}
                    <h3 className="text-lg leading-[1.25] font-bold text-[#0f2a1c] line-clamp-2 min-h-[2.5em]">
                      {staff.name}
                    </h3>
                    
                    {/* Role Badge */}
                    <div className="inline-flex items-center">
                      <span className="text-sm font-semibold text-secondary whitespace-nowrap overflow-hidden text-ellipsis">
                        {staff.roleTitle}
                      </span>
                    </div>
                    
                    {/* Action Row - Compact, Horizontal (stacks on mobile) */}
                    <div className="mt-auto pt-[6px] flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
                      {/* View Profile Button - Compact Outline */}
                      <button className="inline-flex items-center gap-1.5 py-2 px-[14px] text-[13px] font-semibold rounded-full border-[1.6px] border-[#0f6b3c] bg-transparent text-[#0f6b3c] whitespace-nowrap transition-all duration-150 hover:bg-[#0f6b3c] hover:text-white">
                        {t('staff.viewProfile')}
                      </button>
                      {/* WhatsApp Chip - Only if exists */}
                      {staff.whatsapp && staff.whatsapp.trim() && (
                        <a
                          href={getWhatsAppUrl(staff.whatsapp)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 py-[7px] px-3 text-[12.5px] font-semibold rounded-full bg-[rgba(37,211,102,0.12)] hover:bg-[rgba(37,211,102,0.18)] text-[#0f6b3c] border border-[rgba(37,211,102,0.35)] whitespace-nowrap transition-all duration-150 no-underline"
                        >
                          <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                          <span>WhatsApp</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact/Feedback Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-secondary font-semibold tracking-wider uppercase mb-3">
                {t('nav.contact')}
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                {t('contact.title')}
              </h2>
              <div className="section-divider" />
              <p className="text-muted-foreground text-lg mt-6">
                {t('contact.subtitle')}
              </p>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-soft">
              <form onSubmit={handleFeedbackSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="feedback-name" className="block text-sm font-medium text-foreground mb-2">
                      {t('contact.form.name')}
                    </label>
                    <input
                      type="text"
                      id="feedback-name"
                      value={feedbackFormData.name}
                      onChange={(e) => setFeedbackFormData({ ...feedbackFormData, name: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-secondary focus:border-transparent transition-all outline-none"
                      placeholder="Ahmad bin Abdullah"
                    />
                  </div>

                  <div>
                    <label htmlFor="feedback-email" className="block text-sm font-medium text-foreground mb-2">
                      {t('contact.form.email')}
                    </label>
                    <input
                      type="email"
                      id="feedback-email"
                      value={feedbackFormData.email}
                      onChange={(e) => setFeedbackFormData({ ...feedbackFormData, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-secondary focus:border-transparent transition-all outline-none"
                      placeholder="ahmad@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="feedback-subject" className="block text-sm font-medium text-foreground mb-2">
                    Subjek (Pilihan)
                  </label>
                  <input
                    type="text"
                    id="feedback-subject"
                    value={feedbackFormData.subject}
                    onChange={(e) => setFeedbackFormData({ ...feedbackFormData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-secondary focus:border-transparent transition-all outline-none"
                    placeholder="Subjek mesej"
                  />
                </div>

                <div>
                  <label htmlFor="feedback-message" className="block text-sm font-medium text-foreground mb-2">
                    {t('contact.form.message')}
                  </label>
                  <textarea
                    id="feedback-message"
                    rows={5}
                    value={feedbackFormData.message}
                    onChange={(e) => setFeedbackFormData({ ...feedbackFormData, message: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-secondary focus:border-transparent transition-all outline-none resize-none"
                    placeholder="Tulis mesej anda di sini..."
                  />
                </div>

                <Button type="submit" variant="gold" size="lg" className="w-full" disabled={submittingFeedback}>
                  <Send className="w-5 h-5" />
                  {submittingFeedback ? 'Menghantar...' : t('contact.form.submit')}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary islamic-pattern relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              {t('cta.title')}
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-10">
              {t('cta.subtitle')}
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/admissions">
                {t('cta.button')}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Staff Modal - Board of Directors Style */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-[20px] p-0 [&>button]:hidden">
          {selectedStaff && (
            <div className="relative">
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute right-4 top-4 z-10 rounded-full p-2 hover:bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-secondary"
                aria-label="Close"
              >
                <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Two Column Layout */}
              <div className="flex flex-col lg:flex-row">
                {/* Left Column - Large Portrait */}
                <div className="lg:w-2/5 flex items-center justify-center p-8 lg:p-12 bg-gradient-to-br from-[#f8f8f8] to-[#f0f0f0]">
                  <div className="relative w-full max-w-[280px] aspect-square">
                    {/* Circular/Oval Background */}
                    <div className="absolute inset-0 rounded-full bg-[#f5f5f5] shadow-[0_8px_24px_rgba(0,0,0,0.12)]" />
                    {/* Image */}
                    <div className="relative w-full h-full rounded-full overflow-hidden">
                      <img
                        src={getStaffImageUrl(selectedStaff.photoUrl || '')}
                        alt={selectedStaff.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = '/placeholder.svg';
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Right Column - Text Content */}
                <div className="lg:w-3/5 p-8 lg:p-12 flex flex-col justify-center">
                  {/* Optional Label */}
                  <p className="text-xs font-semibold tracking-wider uppercase text-secondary mb-4">
                    STAFF PROFILE
                  </p>

                  {/* Name */}
                  <h2 className="text-3xl md:text-4xl font-bold text-[#0f2a1c] mb-3 leading-tight">
                    {selectedStaff.name.toUpperCase()}
                  </h2>

                  {/* Role */}
                  <p className="text-xl font-semibold text-secondary mb-2">
                    {selectedStaff.roleTitle}
                  </p>

                  {/* Bio - Only show if exists */}
                  {selectedStaff.shortBio && selectedStaff.shortBio.trim() && (
                    <div className="mb-6">
                      <p className="text-muted-foreground leading-relaxed text-base max-w-[520px]" style={{ lineHeight: '1.6' }}>
                        {selectedStaff.shortBio}
                      </p>
                    </div>
                  )}
                  
                  {selectedStaff.fullBio && selectedStaff.fullBio.trim() && (
                    <div className="mb-6">
                      <p className="text-muted-foreground leading-relaxed text-base max-w-[520px]" style={{ lineHeight: '1.6' }}>
                        {selectedStaff.fullBio}
                      </p>
                    </div>
                  )}

                  {/* WhatsApp Button - Only show if exists */}
                  {selectedStaff.whatsapp && selectedStaff.whatsapp.trim() && (
                    <div className="mt-auto pt-4">
                      <a
                        href={getWhatsAppUrl(selectedStaff.whatsapp)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full font-medium transition-colors duration-200 shadow-md hover:shadow-lg"
                      >
                        <WhatsAppIcon className="w-5 h-5 text-white" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
