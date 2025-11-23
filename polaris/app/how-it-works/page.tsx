import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';

export const metadata = {
  title: 'How It Works | Polaris Real Estate',
  description: 'Learn how Polaris combines AI-powered technology with white-glove service to deliver exceptional UHNW real estate outcomes. Transparent process from discovery to closing.',
};

export default function HowItWorks() {
  const processSteps = [
    {
      number: '01',
      title: 'Discovery Call',
      timeline: 'Week 1 | 30 Minutes',
      description: 'During your complimentary consultation, we\'ll discuss your property goals, timeline, and unique requirements. We\'ll provide an initial market overview and answer all your questions.',
      details: [
        '30-minute video or phone call',
        'Property overview and valuation estimate',
        'Custom strategy discussion',
        'Timeline planning',
        'Q&A session',
      ],
    },
    {
      number: '02',
      title: 'AI Valuation & Strategy',
      timeline: 'Week 1-2',
      description: 'Our AI platform analyzes millions of data points to provide an accurate property valuation and optimal pricing strategy tailored to current market conditions.',
      details: [
        'Comprehensive market analysis',
        'AI-powered pricing guidance',
        'Transaction structuring',
        'Marketing plan development',
        'Timeline optimization',
      ],
    },
    {
      number: '03',
      title: 'Launch & Marketing',
      timeline: 'Week 2-3',
      description: 'We execute a sophisticated marketing campaign designed to reach qualified UHNW buyers through exclusive channels and networks.',
      details: [
        'Professional photography/staging coordination',
        'Listing creation across platforms',
        'Targeted UHNW buyer outreach',
        'Private showing coordination',
        'Buyer qualification process',
      ],
    },
    {
      number: '04',
      title: 'Buyer Qualification & Negotiation',
      timeline: 'Week 3-8',
      description: 'We pre-qualify all buyers to ensure serious interest and financial capability, then skillfully negotiate on your behalf to maximize value.',
      details: [
        'Serious buyer vetting',
        'Private showings management',
        'Offer negotiation and optimization',
        'Due diligence support',
        'Contract review and structuring',
      ],
    },
    {
      number: '05',
      title: 'Close with Confidence',
      timeline: 'Week 8-12',
      description: 'Our team manages every detail of the closing process, coordinating with attorneys, CPAs, and all parties to ensure a seamless transaction.',
      details: [
        'Legal review & coordination',
        'Escrow management',
        'Complex entity structuring',
        'International buyer facilitation',
        'Post-close support and optimization',
      ],
    },
  ];

  const faqs = [
    {
      question: 'How does your pricing work?',
      answer: 'We use a transparent tiered pricing model based on property value: Essential ($35K for $10M-$25M properties), Premier ($75K for $25M-$75M properties), and Elite ($150K for $75M+ properties). Each tier is designed to match the complexity and marketing requirements of properties in that range, while delivering 94-99% savings versus traditional 5-6% commissions.',
    },
    {
      question: 'What if I own multiple properties across markets?',
      answer: 'Our Portfolio Management service is designed exactly for this. You\'ll have a single dedicated advisor managing all your properties, with a unified dashboard for tracking performance, market values, and opportunities across your entire portfolio. Portfolio Management starts at $200K annually for 4-6 properties.',
    },
    {
      question: 'How do you coordinate with my existing advisors?',
      answer: 'We work seamlessly with your attorney, CPA, wealth manager, and family office. Our platform facilitates secure document sharing and communication, and our advisors are experienced in complex transaction structures involving trusts, LLCs, and international entities.',
    },
    {
      question: 'What\'s included in each pricing tier?',
      answer: 'All tiers include a dedicated UHNW advisor, AI-powered valuation, MLS listing, buyer vetting, negotiation, and closing coordination. Premier adds premium photography, international marketing, and 24/7 support. Elite includes everything in Premier plus complete discretion protocols, dedicated transaction team, priority scheduling, and white-glove concierge services. View complete details at polaris.estate/pricing.',
    },
    {
      question: 'How quickly can we close?',
      answer: 'Timeline depends on the complexity of your transaction and buyer readiness. Typical UHNW transactions close in 60-90 days, though we\'ve facilitated closes as fast as 30 days for motivated buyers with strong financing.',
    },
    {
      question: 'Do you work with international buyers?',
      answer: 'Absolutely. We facilitate cross-border transactions regularly and provide support for international wire transfers, currency exchange, visa considerations, and remote closing coordination. Our team includes multilingual advisors.',
    },
  ];

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="bg-polaris-navy py-16 md:py-20 lg:py-24">
        <div className="container-polaris">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-6">
              <span className="text-polaris-gold text-sm uppercase tracking-widest font-semibold">The Polaris Process</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-playfair font-bold mb-6 md:mb-8 text-white">
              Luxury Real Estate. Reimagined.
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-8">
              Save $1.45M-$1.75M compared to traditional 6% compensation while ensuring your property receives full market exposure.
            </p>
            <div className="flex flex-wrap justify-center gap-6 md:gap-12">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-polaris-gold mb-2">5</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Simple Steps</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-polaris-gold mb-2">8-12</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Week Timeline</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-polaris-gold mb-2">60-85%</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Cost Savings</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <Section background="white" padding="lg">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-polaris-navy mb-4">
            The Polaris Process
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From discovery to closing, every step is designed for excellence
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
          {processSteps.map((step, index) => (
            <div key={index} className="flex gap-6 md:gap-8">
              {/* Number Badge */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-polaris-blue text-white flex items-center justify-center">
                  <span className="text-2xl md:text-3xl font-bold">{step.number}</span>
                </div>
              </div>

              {/* Content */}
              <Card hover padding="lg" className="flex-1">
                <div className="mb-4">
                  <h3 className="text-2xl md:text-3xl font-semibold text-polaris-navy mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-500">{step.timeline}</p>
                </div>

                <p className="text-gray-700 mb-6">
                  {step.description}
                </p>

                <div>
                  <p className="font-semibold text-polaris-navy mb-3">What happens:</p>
                  <ul className="space-y-2">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start text-gray-600">
                        <span className="text-polaris-blue mr-2">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQs */}
      <Section background="sky" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-polaris-navy mb-4">
            Common Questions
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group bg-white rounded-lg shadow-md overflow-hidden"
            >
              <summary className="flex justify-between items-center cursor-pointer p-6 hover:bg-gray-50 transition-colors">
                <h3 className="text-lg font-semibold text-polaris-navy pr-8">
                  {faq.question}
                </h3>
                <svg
                  className="w-6 h-6 text-polaris-blue flex-shrink-0 transform group-open:rotate-180 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-6 pb-6">
                <p className="text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </Section>

      <Footer />
    </main>
  );
}
