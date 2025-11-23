'use client';

import React from 'react';
import Logo from '../Logo';
import Button from '../ui/Button';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[600px] md:min-h-[700px] lg:min-h-[750px] flex items-start pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop')`,
          }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-polaris-navy/60 via-polaris-navy/50 to-polaris-navy/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-polaris text-center w-full">
        {/* Logo */}
        <div className="flex justify-center mb-6 md:mb-8">
          <Logo variant="light" size="xl" />
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-playfair font-bold text-white mb-4 md:mb-6 leading-tight tracking-tight">
          Save $1.45M on Your Next
          <br />
          Luxury Home Sale
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-4 md:mb-5 max-w-3xl mx-auto leading-relaxed">
          Human expertise amplified by AI. Licensed Florida brokerage serving ultra-high-net-worth clients with $10M+ properties.
        </p>

        {/* Trust Badge */}
        <div className="flex justify-center mb-4 md:mb-6">
          <span className="px-4 md:px-5 py-2 md:py-2.5 bg-white/10 backdrop-blur-md rounded-full text-sm text-white/90 border border-white/20">
            Licensed Florida Real Estate Brokerage
          </span>
        </div>

        {/* Value Proposition */}
        <p className="text-lg md:text-xl text-polaris-gold font-semibold mb-8 md:mb-10">
          60-85% savings compared to traditional compensation
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            href="https://calendly.com/hello-exotiq/30min?back=1&month=2025-10"
            variant="primary"
            size="lg"
          >
            Schedule Consultation
          </Button>
          <Button
            href="#how-it-works"
            variant="outline"
            size="lg"
          >
            How It Works
          </Button>
        </div>

        {/* Scroll Indicator - positioned relative to content */}
        <div className="mt-12 md:mt-16 animate-bounce">
          <svg
            className="w-6 h-6 text-white/70 mx-auto"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
