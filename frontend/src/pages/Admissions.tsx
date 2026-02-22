import { Layout } from '@/components/layout/Layout';
import { PageHeader } from '@/components/layout/PageHeader';
import { useLanguage } from '@/contexts/LanguageContext';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Admissions() {
  const { t } = useLanguage();
  const admissionImageUrl = `${API_BASE.replace('/api', '')}/uploads/GALLERY/frontend/admission.jpeg`;
  const applicationBgImage = `${API_BASE.replace('/api', '')}/uploads/GALLERY/background/10.jpeg`;
  const procedureBgImage = `${API_BASE.replace('/api', '')}/uploads/GALLERY/background/9.jpg`;

  return (
    <Layout>
      <PageHeader
        label={t('nav.admissions')}
        title={t('admissions.title') || 'Admission'}
        subtitle={t('admissions.subtitle') || 'Kurikulum Komprehensif untuk Kecemerlangan'}
      />

      {/* Application Form Section - 50/50 Split, NO cards, NO shadows */}
      <section className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Column - Text Panel */}
          <div 
            className="flex flex-col justify-center items-center md:items-start text-center md:text-left px-8 md:px-12 lg:px-16 py-16 md:py-20"
            style={{
              backgroundImage: `url(${applicationBgImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              position: 'relative',
              imageRendering: 'high-quality'
            }}
          >
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-white/85 backdrop-blur-sm" />
            
            {/* Content */}
            <div className="relative z-10 max-w-lg">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 leading-tight">
                Application Form
            </h2>
              <a 
                href="https://docs.google.com/forms/d/e/1FAIpQLSccrWU7hnnDuwGql4cJ5r4N0LXCYRjSWeQVZ0U2pYamhvuWkQ/viewform" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block mb-8"
              >
                <button 
                  className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-10 py-4 text-lg font-semibold rounded-lg transition-transform transition-shadow transition-colors duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02]"
                >
                  APPLICATION FORM
                </button>
              </a>
              <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                This application form is designed to record data of enquiry from parents to Pondok Pengajian Ummatul Ihsan.
                </p>
              </div>
          </div>

          {/* Right Column - Image Panel */}
          <div className="w-full" style={{ minHeight: '500px' }}>
            <img 
              src={admissionImageUrl} 
              alt="Students studying in classroom" 
              className="w-full h-full object-cover"
              style={{ minHeight: '500px' }}
            />
          </div>
        </div>
      </section>

      {/* Procedure Section - Clone RIZQ with custom background */}
      <section 
        className="py-20 md:py-24 relative overflow-hidden"
        style={{
          backgroundImage: `url(${procedureBgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          imageRendering: 'high-quality'
        }}
      >
        {/* Beautiful warm overlay with bokeh effect */}
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 20% 30%, rgba(255, 200, 100, 0.5) 0%, transparent 60%),
              radial-gradient(ellipse at 80% 50%, rgba(255, 180, 80, 0.4) 0%, transparent 60%),
              radial-gradient(ellipse at 50% 80%, rgba(255, 160, 60, 0.35) 0%, transparent 60%),
              radial-gradient(ellipse at 10% 70%, rgba(255, 220, 120, 0.3) 0%, transparent 50%),
              radial-gradient(ellipse at 90% 20%, rgba(255, 190, 90, 0.25) 0%, transparent 50%),
              linear-gradient(to bottom, rgba(255, 250, 240, 0.6) 0%, rgba(255, 248, 235, 0.4) 50%, rgba(248, 249, 250, 0.3) 100%)
            `
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          {/* Section Title */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-16 md:mb-20 uppercase text-gray-900 tracking-tight leading-tight">
            PROCEDURE
          </h2>

          {/* Procedure Cards - 3 equal width/height */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
            {/* Card 1 - SOEL AND SEND (RIZQ Style) */}
            <div 
              className="bg-[#B0D4D1] rounded-lg p-8 md:p-10 flex flex-col items-center text-center shadow-lg"
              style={{ minHeight: '500px' }}
            >
              {/* Premium Icon Box */}
              <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center mb-8 shadow-lg transform transition-transform hover:scale-105" style={{ boxShadow: '0 8px 20px rgba(0,0,0,0.15)' }}>
                <svg className="w-12 h-12 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              
              {/* Title */}
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 uppercase tracking-wide leading-tight">
                SOEL AND SEND
              </h3>
              
              {/* Description */}
              <p className="text-gray-700 mb-8 flex-grow text-base md:text-lg leading-relaxed font-medium">
                Please contact us for consultation and assessment.
              </p>
              
              {/* Premium Button */}
              <button 
                className="bg-[#3b82f6] hover:bg-[#2563eb] text-white px-10 py-3.5 rounded-lg font-semibold transition-transform transition-shadow transition-colors duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02] mt-auto"
                style={{ boxShadow: '0 4px 12px rgba(59, 130, 246, 0.4)' }}
                onClick={() => {
                  const footer = document.querySelector('footer');
                  footer?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Contact us
              </button>
            </div>

            {/* Card 2 - gfgfg (RIZQ Style) */}
            <div 
              className="bg-[#B0D4D1] rounded-lg p-8 md:p-10 flex flex-col items-center text-center shadow-lg"
              style={{ minHeight: '500px' }}
            >
              {/* Premium Icon Box */}
              <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center mb-8 shadow-lg transform transition-transform hover:scale-105" style={{ boxShadow: '0 8px 20px rgba(0,0,0,0.15)' }}>
                <svg className="w-12 h-12 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              
              {/* Title */}
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 uppercase tracking-wide leading-tight">
                gfgfg
              </h3>
              
              {/* Steps List */}
              <ol className="text-left text-gray-700 space-y-3.5 flex-grow text-base md:text-lg list-decimal list-inside w-full px-4 mb-4 leading-relaxed">
                <li className="font-medium">Register via Online Application form or Register Manually at School.</li>
                <li className="font-medium">Make payment for booking.</li>
                <li className="font-medium">Get Admission Form & Offer Letter.</li>
                <li className="font-medium">Make payment for Deposit, Yearly Fees, Uniform & Term Fees 1 week after received Offer Letter.</li>
              </ol>
              
              {/* Notes Section */}
              <div className="text-left text-gray-700 text-sm md:text-base w-full px-4 mt-auto leading-relaxed">
                <p className="font-semibold mb-1">Notes:</p>
                <p className="text-gray-600">
                  The payment of the registration fees (RM500) is only valid as duration stated in the offer letter. The registration fee paid is <span className="font-bold text-gray-900">NON-REFUNDABLE</span>.
                </p>
              </div>
            </div>

            {/* Card 3 - RIZQ PRIMARY (RIZQ Style) */}
            <div 
              className="bg-[#B0D4D1] rounded-lg p-8 md:p-10 flex flex-col items-center text-center shadow-lg"
              style={{ minHeight: '500px' }}
            >
              {/* Premium Icon Box */}
              <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center mb-8 shadow-lg transform transition-transform hover:scale-105" style={{ boxShadow: '0 8px 20px rgba(0,0,0,0.15)' }}>
                <svg className="w-12 h-12 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>

              {/* Title */}
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 uppercase tracking-wide leading-tight">
                RIZQ PRIMARY
              </h3>
              
              {/* Steps List */}
              <ol className="text-left text-gray-700 space-y-3.5 flex-grow text-base md:text-lg list-decimal list-inside w-full px-4 mb-4 leading-relaxed">
                <li className="font-medium">Register via Online Application form or Register Manually at School.</li>
                <li className="font-medium">Make payment for booking.</li>
                <li className="font-medium">Assessment Test - please contact us to book date for the test. Get the result immediately after finishing the assessment.</li>
                <li className="font-medium">If pass, get Admission Form and Offer Letter.</li>
                <li className="font-medium">Make payment for Registration Fees, Yearly Fees, Uniform and Deposit within 1 week after received Offer Letter.</li>
                <li className="font-medium">Make payment for Tuition Fees and Cafe Fees.</li>
              </ol>
              
              {/* Notes Section */}
              <div className="text-left text-gray-700 text-sm md:text-base w-full px-4 mt-auto leading-relaxed">
                <p className="font-semibold mb-1">Notes:</p>
                <p className="text-gray-600">
                  The payment of Booking fee is only valid for 2 months. Please proceed for entrance exam within the duration given. The fee is <span className="font-bold text-gray-900">NON-REFUNDABLE</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </Layout>
  );
}
