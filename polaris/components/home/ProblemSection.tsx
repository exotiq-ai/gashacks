'use client';

import React from 'react';
import Section from '../ui/Section';

const ProblemSection: React.FC = () => {
  return (
    <Section background="white" padding="lg">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-polaris-navy mb-6">
          The Traditional Model Is Broken
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Outdated pricing that doesn't serve modern luxury sellers
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
        {/* OLD WAY */}
        <div className="relative">
          {/* Image */}
          <div className="relative h-64 md:h-80 rounded-xl overflow-hidden mb-6">
            <div
              className="absolute inset-0 bg-cover bg-center grayscale"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop')`,
              }}
            />
            <div className="absolute inset-0 bg-red-900/20" />
            {/* X Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-red-500/90 flex items-center justify-center">
                <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
            </div>
          </div>

          {/* Content */}
          <h3 className="text-3xl font-semibold text-gray-700 mb-6">The Traditional Way</h3>
          <ul className="space-y-4 mb-8">
            {[
              '6% total compensation ($2.4M on $40M property)',
              'Opaque pricing and hidden costs',
              'Misaligned incentives',
              'Limited transparency',
              'Outdated processes',
            ].map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-red-500 mr-3 text-2xl flex-shrink-0">❌</span>
                <span className="text-gray-700 text-base leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          {/* Stat Callout */}
          <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-xl">
            <p className="text-base text-gray-600 mb-2">Total Compensation on $40M Property</p>
            <p className="text-4xl font-bold text-red-600">$2.4M</p>
            <p className="text-sm text-gray-600 mt-2">3% listing + 3% buyer = 6% total</p>
          </div>
        </div>

        {/* POLARIS WAY */}
        <div className="relative">
          {/* Image */}
          <div className="relative h-64 md:h-80 rounded-xl overflow-hidden mb-6">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop')`,
              }}
            />
            <div className="absolute inset-0 bg-polaris-blue/20" />
            {/* Checkmark Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-green-500/90 flex items-center justify-center">
                <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Content */}
          <h3 className="text-3xl font-semibold text-polaris-blue mb-6">The Polaris Way</h3>
          <ul className="space-y-4 mb-8">
            {[
              'Smart pricing: $50K-$250K (matched to service level)',
              '60-85% savings vs. traditional compensation',
              'Human expertise amplified by AI',
              'Competitive buyer agent compensation (2%)',
              'Full transparency and modern experience',
            ].map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-green-500 mr-3 text-2xl flex-shrink-0">✓</span>
                <span className="text-gray-700 text-base leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          {/* Stat Callout */}
          <div className="bg-polaris-sky border-l-4 border-polaris-blue p-6 rounded-xl">
            <p className="text-base text-gray-600 mb-2">Assisted Service on $40M Property</p>
            <p className="text-4xl font-bold text-polaris-blue">$950K</p>
            <p className="text-base text-gray-600 mt-1">$150K Polaris + $800K buyer agent (2%)</p>
            <p className="text-xl font-semibold text-green-600 mt-4">
              SAVE $1.45M (60%)
            </p>
            <p className="text-sm text-gray-600 mt-3 leading-relaxed">
              Your property gets shown because buyer agents earn competitive compensation
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default ProblemSection;
