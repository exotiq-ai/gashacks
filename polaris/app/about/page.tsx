import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';

export const metadata = {
  title: 'About | Polaris Real Estate',
  description: 'Learn about Polaris\'s mission to revolutionize UHNW real estate with transparent pricing, AI technology, and white-glove service.',
};

export default function About() {
  const differentiators = [
    {
      title: 'UHNW-Specific',
      description: 'Built exclusively for $10M+ transactions',
      detail: 'Not mass-market retrofitted',
    },
    {
      title: 'Technology + Human',
      description: 'Human expertise amplified by AI',
      detail: 'Never self-service only',
    },
    {
      title: 'Transparent Pricing',
      description: 'Smart pricing: $50K-$250K',
      detail: 'Matched to your service needs',
    },
    {
      title: 'National Platform',
      description: '15 luxury markets from Day 1',
      detail: 'Not a regional player',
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
              <span className="text-polaris-gold text-sm uppercase tracking-widest font-semibold">About Polaris</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-playfair font-bold mb-6 md:mb-8 text-white">
              Guiding UHNW Real Estate with Intelligence and Integrity
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-8">
              We're building the North Star of luxury real estate—combining human expertise with AI-powered efficiency to save ultra-high-net-worth clients $1M+ per transaction.
            </p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-12">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-polaris-gold mb-2">$10M+</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Property Focus</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-polaris-gold mb-2">15+</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Luxury Markets</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-polaris-gold mb-2">$2M</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">E&O Insurance</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <Section background="white" padding="lg">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-polaris-navy mb-10">
            Why We Exist
          </h2>

          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              The luxury real estate industry has operated the same way for decades: opaque practices,
              misaligned incentives, and exorbitant fees that provide minimal value to clients. For
              ultra-high-net-worth individuals transacting properties valued at $10M-$100M, traditional
              commissions represent an absurd tax on wealth—often $600K to $3M per transaction.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              We believe there's a better way.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Polaris combines sophisticated artificial intelligence with white-glove human service to
              deliver exceptional outcomes at a fraction of traditional costs. We're not here to disrupt
              for disruption's sake. We're here to elevate the entire UHNW real estate experience.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Our platform leverages AI for what technology does best—data analysis, market insights,
              document processing, and efficiency—while our dedicated advisors provide what only humans
              can: judgment, negotiation expertise, relationship building, and truly personalized service.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed">
              This is luxury real estate reimagined. This is your North Star.
            </p>
          </div>

          {/* Pull Quote */}
          <div className="my-16 py-10 border-t border-b border-polaris-gold/30">
            <blockquote className="text-3xl md:text-4xl font-playfair text-center text-polaris-gold italic">
              "Intelligence. Integrity. Excellence."
            </blockquote>
          </div>
        </div>
      </Section>

      {/* What Sets Us Apart */}
      <Section background="sky" padding="lg">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-polaris-navy mb-6">
            What Sets Polaris Apart
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {differentiators.map((item, index) => (
            <Card key={index} padding="lg" className="text-center">
              <h3 className="text-2xl font-semibold text-polaris-navy mb-4">
                {item.title}
              </h3>
              <p className="text-base text-gray-700 mb-3 leading-relaxed">
                {item.description}
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.detail}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Team Section */}
      <Section background="white" padding="lg">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-polaris-navy mb-8">
            Led by Industry Veterans
          </h2>

          <Card padding="lg">
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              We're assembling a world-class team of real estate, technology, and luxury service experts.
              Our leadership will bring decades of combined experience from top-tier firms in proptech,
              private equity, and ultra-high-net-worth services.
            </p>
            <p className="text-polaris-blue font-semibold text-lg mb-4">
              Interested in joining Polaris? We're hiring exceptional talent.
            </p>
            <a
              href="mailto:founders@polaris.estate"
              className="inline-block text-polaris-blue hover:text-polaris-blue-dark underline text-base font-medium"
            >
              View Opportunities →
            </a>
          </Card>
        </div>
      </Section>

      {/* Investors & Advisors */}
      <Section background="gray" padding="lg">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-polaris-navy mb-8">
            Backed by Leading Investors
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            We're raising a $5M seed round to launch our national platform and establish Polaris as the
            premier UHNW real estate solution. Our vision is backed by strategic advisors from leading
            proptech companies, luxury brands, and venture capital firms.
          </p>

          <p className="text-base text-gray-600 leading-relaxed">
            Interested investors can reach out to:{' '}
            <a
              href="mailto:founders@polaris.estate"
              className="text-polaris-blue hover:text-polaris-blue-dark font-semibold"
            >
              founders@polaris.estate
            </a>
          </p>
        </div>
      </Section>

      {/* Regulatory Compliance & Licensing */}
      <Section background="white" padding="lg">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-polaris-navy mb-8 text-center">
            Licensed, Insured, and Compliant
          </h2>

          <Card padding="lg" className="mb-8">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-6">
                Polaris Real Estate operates as a fully licensed Florida real estate brokerage under the supervision of <strong>[Qualifying Broker Name]</strong>, Florida Broker License #<strong>[LICENSE NUMBER]</strong>. All Polaris advisors hold active Florida real estate licenses and adhere to the highest standards of professional conduct.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div>
                  <h3 className="text-lg font-semibold text-polaris-navy mb-3">Regulatory Information</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1">✓</span>
                      <span><strong>Florida Real Estate Brokerage</strong><br/>License #[TO BE OBTAINED]</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1">✓</span>
                      <span><strong>Qualifying Broker:</strong><br/>[Name], License #[NUMBER]</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1">✓</span>
                      <span><strong>Errors & Omissions Insurance:</strong><br/>$2M coverage</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-polaris-navy mb-3">Professional Affiliations</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-polaris-blue mr-2 mt-1">•</span>
                      <span>Miami Association of Realtors</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-polaris-blue mr-2 mt-1">•</span>
                      <span>Florida Realtors</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-polaris-blue mr-2 mt-1">•</span>
                      <span>National Association of Realtors</span>
                    </li>
                  </ul>

                  <h3 className="text-lg font-semibold text-polaris-navy mb-3 mt-6">Compliance</h3>
                  <p className="text-sm text-gray-600">
                    All transactions comply with Florida real estate law and NAR Code of Ethics
                  </p>
                </div>
              </div>

              <div className="mt-8 p-6 bg-polaris-sky rounded-lg">
                <h3 className="text-lg font-semibold text-polaris-navy mb-3">Trust & Security</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                  <div className="flex items-start">
                    <span className="text-green-500 mr-2 mt-0.5">✓</span>
                    <span>Client funds held in FDIC-insured escrow accounts</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-green-500 mr-2 mt-0.5">✓</span>
                    <span>Transaction data encrypted and secure (SOC 2 compliant)</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-green-500 mr-2 mt-0.5">✓</span>
                    <span>Privacy policy compliant with GDPR and CCPA</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-green-500 mr-2 mt-0.5">✓</span>
                    <span>$2M Errors & Omissions protection on every transaction</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      <Footer />
    </main>
  );
}
