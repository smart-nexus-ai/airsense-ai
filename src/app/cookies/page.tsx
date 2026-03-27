// src/app/cookies/page.tsx
import React from 'react';
import SectionLabel from '@/components/ui/SectionLabel';
import SectionHeading from '@/components/ui/SectionHeading';

const CookiesPage = () => {
  return (
    <main className="min-h-screen pt-32 pb-24 px-6 relative bg-bg-base overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-brand-primary/[0.03] rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
      
      <div className="container mx-auto max-w-4xl relative z-10">
        <SectionLabel label="Cookie Policy" />
        <SectionHeading subtitle="Transparency in how we handle tracking and session management.">
          Cookie <span className="text-brand-primary drop-shadow-[0_0_8px_rgba(0,212,255,0.3)]">Policy</span>
        </SectionHeading>

        <div className="mt-12 space-y-8 text-white/70 leading-relaxed font-sans prose prose-invert max-w-none">
          <section>
             <h2 className="text-2xl font-bold text-white mb-4">What Are Cookies?</h2>
             <p>Cookies are small pieces of data stored on your device when you browse our website. Standard practice across modern apps ensures authentication states, themes, and personalized data load efficiently on return visits.</p>
          </section>

          <section>
             <h2 className="text-2xl font-bold text-white mb-4">How AirSense AI Uses Cookies</h2>
             <ul className="list-disc pl-6 space-y-2">
                <li><strong className="text-white/90">Authentication (Essential):</strong> Issued by Firebase to keep you logged into the web dashboard without re-entering credentials.</li>
                <li><strong className="text-white/90">Preferences:</strong> Storing local UI choices (e.g., metric vs imperial units for temperature, dark mode enforcement).</li>
                <li><strong className="text-white/90">Analytics (Optional):</strong> Basic pageview tracking to help us understand which product features are most exciting to our returning users. We do not use third-party advertising cookies.</li>
             </ul>
          </section>

          <section>
             <h2 className="text-2xl font-bold text-white mb-4">Managing Your Cookies</h2>
             <p>You have full control over cookie storage in your browser settings. Blocking essential cookies will disrupt Firebase Authentication, limiting your access to live sensor dashboards. Preference cookies can be safely cleared at any time.</p>
          </section>
        </div>
      </div>
    </main>
  );
};

export default CookiesPage;
