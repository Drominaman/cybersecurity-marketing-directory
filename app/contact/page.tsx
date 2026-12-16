import type { Metadata } from 'next';
import { Suspense } from 'react';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import ContactForm from './ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us - Cybersecurity Marketing Agencies',
  description: 'Report a correction, ask about a listing tier, or get in touch with the team behind the cybersecurity marketing agencies directory.',
  alternates: {
    canonical: 'https://cybersecuritymarketingagencies.com/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteNav />

      <header className="bg-band border-b border-line relative">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <nav className="mb-6 text-xs">
            <a href="/" className="text-neutral-600 hover:text-accent transition-colors">Home</a>
            <span className="text-neutral-500 mx-2">&gt;</span>
            <span className="text-ink">Contact</span>
          </nav>
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-ink mb-4">
            Contact
          </h1>
          <p className="text-neutral-800 text-lg max-w-2xl">
            Report a data correction, ask about a Verified or Featured listing, or get in touch
            for any other reason. We reply within a few business days.
          </p>
        </div>
      </header>

      <main id="main-content" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Suspense fallback={<div className="text-ink text-center py-12">Loading form...</div>}>
          <ContactForm />
        </Suspense>
      </main>

      <SiteFooter />
    </div>
  );
}
