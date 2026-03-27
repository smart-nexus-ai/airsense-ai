// src/app/privacy/page.tsx
import React from 'react';
import SectionLabel from '@/components/ui/SectionLabel';
import SectionHeading from '@/components/ui/SectionHeading';

const PrivacyPolicyPage = () => {
  return (
    <main className="min-h-screen pt-32 pb-24 px-6 relative bg-bg-base overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/[0.03] rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto max-w-4xl relative z-10">
        <SectionLabel label="Last Updated: October 2023" />
        <SectionHeading subtitle="Your data belongs to you. Not us, not advertisers. Learn how we protect your information.">
          Privacy <span className="text-brand-primary drop-shadow-[0_0_8px_rgba(0,212,255,0.3)]">Policy</span>
        </SectionHeading>

        <div className="mt-12 space-y-8 text-white/70 leading-relaxed font-sans prose prose-invert max-w-none">
          <section>
             <h2 className="text-2xl font-bold text-white mb-4">1. Collection of Data</h2>
             <p>When you use AirSense AI hardware and applications, we collect specific data points to provide and improve our services.</p>
             <ul className="list-disc pl-6 mt-4 space-y-2">
                <li><strong className="text-white/90">Environmental Data:</strong> Sensor telemetry (PM2.5, CO2, Humidity, etc.) is transmitted directly to your personal Firebase instance if configured, or our secure cloud.</li>
                <li><strong className="text-white/90">Account Information:</strong> Name, email address, and authentication tokens if you register for an AirSense Cloud account.</li>
                <li><strong className="text-white/90">Device Diagnostics:</strong> Firmware versions, uptime, and Wi-Fi signal strength for troubleshooting purposes.</li>
             </ul>
          </section>

          <section>
             <h2 className="text-2xl font-bold text-white mb-4">2. Usage of Data</h2>
             <p>We do not sell your personal or environmental data. Information collected is used exclusively for:</p>
             <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Displaying real-time dashboards and historical trends.</li>
                <li>Running the Braz-AI health insight models to provide you with actionable recommendations.</li>
                <li>Triggering automated hardware routines (e.g., Exhauster/Fan control).</li>
                <li>Sending push notifications for critical air quality alerts.</li>
             </ul>
          </section>

          <section>
             <h2 className="text-2xl font-bold text-white mb-4">3. Data Security & Storage</h2>
             <p>All data transmitted between the AirSense ESP32 hardware, the Android app, and Firebase uses industry-standard TLS encryption. You retain the right to request a complete wipe of your historical telemetry data at any time via the mobile app settings.</p>
          </section>

          <section>
             <h2 className="text-2xl font-bold text-white mb-4">4. Third-Party Integrations</h2>
             <p>AirSense AI integrates with Google Firebase for real-time database capabilities and authentication. Please refer to Google&apos;s privacy policy for details on how Firebase handles data at the infrastructure level.</p>
          </section>

          <section>
             <h2 className="text-2xl font-bold text-white mb-4">5. Contact Us</h2>
             <p>If you have any questions or concerns regarding this privacy policy, please contact our Data Protection Officer at:</p>
             <p className="mt-2 text-brand-primary font-bold">smartnexus.co@gmail.com</p>
          </section>
        </div>
      </div>
    </main>
  );
};

export default PrivacyPolicyPage;
