// src/components/sections/ContactSection.tsx
'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Mail, MapPin, Globe, ArrowRight, Loader2, CheckCircle } from 'lucide-react';
import SectionLabel from '../ui/SectionLabel';
import SectionHeading from '../ui/SectionHeading';
import { cn } from '@/lib/utils';
import GlowButton from '../ui/GlowButton';

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setIsSuccess(true);
        reset();
      } else {
        const result = await res.json();
        setErrorMsg(result.error || 'Failed to send message.');
      }
    } catch {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-[#060B14] overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute bottom-0 left-0 w-full h-[600px] bg-gradient-to-t from-brand-primary/[0.04] to-transparent pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-6 relative z-10 grid lg:grid-cols-2 gap-16 lg:gap-24">
        
        {/* Left Column (Info) */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center"
        >
          <SectionLabel label="Get In Touch" />
          <SectionHeading subtitle="Questions, partnerships, bulk orders, or feedback — we read every message.">
             We&apos;d Love To Hear <span className="text-brand-primary drop-shadow-[0_0_8px_rgba(0,212,255,0.3)]">From You</span>
          </SectionHeading>

          <div className="flex flex-col gap-8 mt-6">
            <div className="flex items-center gap-4 group cursor-pointer">
               <div className="w-12 h-12 rounded-2xl bg-bg-elevated/80 border border-white/5 flex items-center justify-center group-hover:bg-brand-primary/10 group-hover:border-brand-primary/30 transition-all duration-300">
                  <Mail className="w-5 h-5 text-brand-primary/80 group-hover:text-brand-primary transition-colors" />
               </div>
               <div>
                 <p className="text-xs font-bold uppercase tracking-[0.15em] text-white/30 mb-1">Email</p>
                 <a href="mailto:smartnexus.co@gmail.com" className="text-lg font-bold text-white hover:text-brand-primary transition-colors hover:underline underline-offset-4">
                   smartnexus.co@gmail.com
                 </a>
               </div>
            </div>

            <div className="flex items-center gap-4 group">
               <div className="w-12 h-12 rounded-2xl bg-bg-elevated/80 border border-white/5 flex items-center justify-center group-hover:bg-brand-primary/10 group-hover:border-brand-primary/30 transition-all duration-300">
                  <Globe className="w-5 h-5 text-brand-primary/80 group-hover:text-brand-primary transition-colors" />
               </div>
               <div>
                 <p className="text-xs font-bold uppercase tracking-[0.15em] text-white/30 mb-1">Portfolio</p>
                 <a href="https://firdous-rahaman.vercel.app/" target="_blank" rel="noreferrer" className="text-lg font-bold text-white hover:text-brand-primary transition-colors hover:underline underline-offset-4">
                   firdous-rahaman.vercel.app
                 </a>
               </div>
            </div>

            <div className="flex items-center gap-4 group">
               <div className="w-12 h-12 rounded-2xl bg-bg-elevated/80 border border-white/5 flex items-center justify-center group-hover:bg-brand-primary/10 group-hover:border-brand-primary/30 transition-all duration-300">
                  <MapPin className="w-5 h-5 text-brand-primary/80 group-hover:text-brand-primary transition-colors" />
               </div>
               <div>
                 <p className="text-xs font-bold uppercase tracking-[0.15em] text-white/30 mb-1">Location</p>
                 <p className="text-lg font-bold text-white">CGEC, Coochbehar, WB, India</p>
               </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/5 flex gap-4">
             <a href="https://github.com/firdous-rahaman" target="_blank" rel="noreferrer" className="px-6 py-2 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-primary/10 hover:border-brand-primary/30 hover:text-brand-primary transition-all text-white/50 text-sm font-medium">
               GitHub
             </a>
             <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="px-6 py-2 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-primary/10 hover:border-brand-primary/30 hover:text-brand-primary transition-all text-white/50 text-sm font-medium">
               LinkedIn
             </a>
          </div>
        </motion.div>

        {/* Right Column (Form) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-[#111827] rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 border border-brand-primary/20 shadow-glow-teal-lg relative overflow-hidden"
        >
          <div className="absolute -inset-1 z-0 bg-gradient-to-r from-brand-primary/10 to-transparent blur-2xl opacity-40 rounded-[3rem] pointer-events-none" />

          {isSuccess ? (
             <div className="relative z-10 h-full flex flex-col items-center justify-center text-center py-20 min-h-[400px]">
                <div className="w-20 h-20 rounded-full bg-green-500/10 border-2 border-green-500/30 flex items-center justify-center mb-6">
                   <CheckCircle className="w-10 h-10 text-green-500" />
                </div>
                <h3 className="text-3xl font-heading font-bold text-white mb-4">Message Sent!</h3>
                <p className="text-white/60 mb-8 max-w-sm">Thank you for reaching out to AirSense AI. We will get back to you within 24 hours.</p>
                <GlowButton variant="outline" onClick={() => setIsSuccess(false)}>
                   Send Another Message
                </GlowButton>
             </div>
          ) : (
             <form onSubmit={handleSubmit(onSubmit)} className="relative z-10 flex flex-col gap-6">
                <div>
                   <label htmlFor="name" className="text-[10px] font-bold text-white/40 uppercase tracking-[0.15em] mb-2 block">Your Name</label>
                   <input
                     id="name"
                     type="text"
                     {...register('name', { required: 'Name is required' })}
                     placeholder="John Doe"
                     className={cn(
                       "w-full bg-[#1A2235] border rounded-xl px-5 py-3.5 text-white placeholder-white/20 focus:outline-none transition-all duration-300",
                       errors.name ? "border-red-500 focus:border-red-500" : "border-white/5 focus:border-brand-primary/50 focus:shadow-glow-teal bg-[#1A2235]/80"
                     )}
                   />
                   {errors.name && <p className="text-red-500 text-xs mt-1 font-medium">{errors.name.message}</p>}
                </div>

                <div>
                   <label htmlFor="email" className="text-[10px] font-bold text-white/40 uppercase tracking-[0.15em] mb-2 block">Email Address</label>
                   <input
                     id="email"
                     type="email"
                     {...register('email', { 
                       required: 'Email is required',
                       pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                     })}
                     placeholder="john@example.com"
                     className={cn(
                       "w-full bg-[#1A2235] border rounded-xl px-5 py-3.5 text-white placeholder-white/20 focus:outline-none transition-all duration-300",
                       errors.email ? "border-red-500 focus:border-red-500" : "border-white/5 focus:border-brand-primary/50 focus:shadow-glow-teal bg-[#1A2235]/80"
                     )}
                   />
                   {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email.message}</p>}
                </div>

                <div>
                   <label htmlFor="subject" className="text-[10px] font-bold text-white/40 uppercase tracking-[0.15em] mb-2 block">Subject / Inquiry Type</label>
                   <select
                     id="subject"
                     {...register('subject', { required: 'Subject is required' })}
                     className={cn(
                       "w-full bg-[#1A2235] border rounded-xl px-5 py-3.5 text-white focus:outline-none transition-all duration-300 appearance-none",
                       errors.subject ? "border-red-500 focus:border-red-500" : "border-white/5 focus:border-brand-primary/50 focus:shadow-glow-teal bg-[#1A2235]/80"
                     )}
                   >
                     <option value="" disabled className="text-white/50">Select an option...</option>
                     <option value="general">General Inquiry</option>
                     <option value="partnership">Partnership</option>
                     <option value="bulk_order">Bulk Order for Lab/Office</option>
                     <option value="bug_report">Bug Report / Support</option>
                     <option value="other">Other</option>
                   </select>
                   {errors.subject && <p className="text-red-500 text-xs mt-1 font-medium">{errors.subject.message}</p>}
                </div>

                <div>
                   <label htmlFor="message" className="text-[10px] font-bold text-white/40 uppercase tracking-[0.15em] mb-2 block">Message</label>
                   <textarea
                     id="message"
                     rows={4}
                     {...register('message', { required: 'Message is required' })}
                     placeholder="Tell us what you need..."
                     className={cn(
                       "w-full bg-[#1A2235] border rounded-xl px-5 py-3.5 text-white placeholder-white/20 focus:outline-none transition-all duration-300 resize-none",
                       errors.message ? "border-red-500 focus:border-red-500" : "border-white/5 focus:border-brand-primary/50 focus:shadow-glow-teal bg-[#1A2235]/80"
                     )}
                   />
                   {errors.message && <p className="text-red-500 text-xs mt-1 font-medium">{errors.message.message}</p>}
                </div>

                {errorMsg && <p className="text-red-500 text-sm font-medium">{errorMsg}</p>}

                <GlowButton 
                   variant="filled" 
                   type="submit" 
                   disabled={isSubmitting}
                   className="w-full flex justify-center items-center gap-2 h-14 mt-4"
                >
                   {isSubmitting ? (
                     <Loader2 className="w-5 h-5 animate-spin" />
                   ) : (
                     <>
                       Send Message
                       <ArrowRight className="w-5 h-5 ml-1" />
                     </>
                   )}
                </GlowButton>
             </form>
          )}
        </motion.div>

      </div>
    </section>
  );
};

export default ContactSection;
