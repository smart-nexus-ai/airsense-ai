// src/app/terms/page.tsx
import React from 'react';
import SectionLabel from '@/components/ui/SectionLabel';
import SectionHeading from '@/components/ui/SectionHeading';

const TermsPage = () => {
  return (
    <main className="min-h-screen pt-32 pb-24 px-6 relative bg-bg-base overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-brand-primary/[0.03] rounded-full blur-[100px] pointer-events-none -translate-x-1/2" />
      
      <div className="container mx-auto max-w-4xl relative z-10">
        <SectionLabel label="Effective Date: October 2023" />
        <SectionHeading subtitle="Legal outlines of our relationship and service usage parameters.">
          Terms & <span className="text-brand-primary drop-shadow-[0_0_8px_rgba(0,212,255,0.3)]">Conditions</span>
        </SectionHeading>

        <div className="mt-12 space-y-8 text-white/70 leading-relaxed font-sans prose prose-invert max-w-none">
          <section>
             <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
             <p>By accessing the AirSense AI website, purchasing hardware, or downloading the companion applications (Android), you agree to be bound by these Terms and Conditions. If you disagree, do not use the services.</p>
          </section>

          <section>
             <h2 className="text-2xl font-bold text-white mb-4">2. Hardware Liability</h2>
             <p>AirSense AI devices (Starter, Standard, Popular) are designed for environmental monitoring and generalized smart-home automation. They are NOT certified life-safety equipment or medical devices.</p>
             <ul className="list-disc pl-6 mt-4 space-y-2">
                <li><strong className="text-white/90">No Medical Advice:</strong> The Braz-AI insights are informational recommendations, not medical diagnoses. Consult a health professional for severe respiratory concerns.</li>
                <li><strong className="text-white/90">Automated Relays:</strong> The use of automated exhauster and fan combinations is at the user&apos;s risk. Ensure connected devices handle the relay&apos;s amperage limits (max 10A). AirSense AI is not liable for electrical damages caused by improper wiring.</li>
             </ul>
          </section>

          <section>
             <h2 className="text-2xl font-bold text-white mb-4">3. Software Operations</h2>
             <p>The companion Android application connects to the ESP32 hardware via WiFi and Firebase.</p>
             <ul className="list-disc pl-6 mt-4 space-y-2">
                <li><strong className="text-white/90">Uptime & Availability:</strong> Real-time dashboard access relies on your local ISP connection and Google Firebase uptime. We do not guarantee 100% uninterrupted data syncing.</li>
                <li><strong className="text-white/90">Account Security:</strong> You are responsible for maintaining the confidentiality of your app credentials.</li>
             </ul>
          </section>

          <section>
             <h2 className="text-2xl font-bold text-white mb-4">4. Warranties & Returns</h2>
             <p>AirSense AI Pro/Lite devices come with a 1-year limited hardware warranty covering manufacturing defects. It does not cover water damage, electrical surges, or tampering. Custom firmware flashes void this warranty.</p>
          </section>

          <section>
             <h2 className="text-2xl font-bold text-white mb-4">5. Revisions</h2>
             <p>AirSense AI may revise these Terms at any time without prior notice. By using the service, you agree to be bound by the current version.</p>
          </section>
        </div>
      </div>
    </main>
  );
};

export default TermsPage;
