import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export const metadata = {
  title: 'Smart Pricing for Luxury Real Estate | Polaris',
  description: 'Save $1.45M-$1.75M compared to traditional 6% compensation. Transparent tiered pricing: $50K/$150K/$250K with competitive buyer agent cooperation. Licensed Florida brokerage.',
};

export default function Pricing() {
  const transactionTiers = [
    {
      name: 'Self-Service',
      price: '$50,000',
      propertyRange: 'Any Value',
      polarisFee: '$50K',
      buyerAgentComp: 'Seller pays separately (typically 2% = $800K on $40M)',
      totalCost: '$850K',
      savingsVsTraditional: '$1.55M (65%)',
      traditional: '$2.4M',
      description: 'Sophisticated sellers comfortable managing their own transaction',
      color: 'border-gray-400',
      features: [
        'MLS listing with professional photography',
        'AI-assisted property valuation',
        'Digital marketing package (website, social media, email)',
        'Access to Polaris platform and tools',
        'Transaction coordination support',
      ],
      notIncluded: [
        'Dedicated luxury advisor',
        'Premium marketing (print, events, international exposure)',
        'Staging consultation',
        'Negotiation support',
      ],
      bestFor: 'Experienced sellers comfortable with DIY approach',
      ctaText: 'Learn More',
    },
    {
      name: 'Assisted Service',
      price: '$150,000',
      propertyRange: '$10M+',
      polarisFee: '$150K',
      buyerAgentComp: 'Polaris facilitates 2% co-op ($800K on $40M)',
      totalCost: '$950K',
      savingsVsTraditional: '$1.45M (60%)',
      traditional: '$2.4M',
      description: 'Expert guidance with smart pricing',
      color: 'border-polaris-blue',
      popular: true,
      features: [
        'Everything in Self-Service PLUS:',
        'Dedicated licensed luxury advisor',
        'Professional photography, videography, and staging consultation',
        '$25K marketing budget (digital, print, luxury publications)',
        'AI-powered buyer matching and qualification',
        'Full-service transaction support and negotiation',
        'Market positioning strategy',
        'Pricing optimization',
      ],
      whyPopular: '60-70% of Polaris clients choose Assisted Service because it combines expert human guidance with AI-powered efficiency at a fraction of traditional costs.',
      bestFor: 'Most UHNW sellers seeking expert guidance with smart pricing',
      ctaText: 'Schedule Consultation',
    },
    {
      name: 'Full-Service Hybrid',
      price: '$250,000',
      propertyRange: '$10M+',
      polarisFee: '$250K',
      buyerAgentComp: 'Polaris pays 1% ($400K on $40M)',
      totalCost: '$650K',
      savingsVsTraditional: '$1.75M (73%)',
      traditional: '$2.4M',
      description: 'White-glove service with smarter pricing',
      color: 'border-gray-900',
      features: [
        'Everything in Assisted Service PLUS:',
        '$50K+ premium marketing budget',
        'International buyer exposure (Asia, Europe, Latin America)',
        'Luxury publication features (Robb Report, duPont Registry)',
        'Exclusive events and private showings',
        'White-glove concierge services',
        'Polaris handles all buyer agent compensation (seller pays nothing additional)',
      ],
      whyChoose: 'Maximum savings with zero hassle. Polaris manages every aspect of the transaction including buyer agent compensation.',
      bestFor: 'Sellers who want white-glove service with maximum convenience',
      ctaText: 'Schedule Consultation',
    },
    {
      name: 'Portfolio Management',
      price: '$200K-$500K/year',
      propertyRange: '4+ Properties',
      annualRetainer: '$200K-$500K based on portfolio size',
      transactionFees: 'Included in retainer',
      savingsAnnual: '$2M+ annually for owners with 5+ luxury properties',
      description: 'For family offices and multi-property UHNW owners',
      color: 'border-polaris-gold',
      features: [
        'Multi-property portfolio oversight across markets',
        'Dedicated relationship manager',
        'Market intelligence and analytics',
        'Acquisition and disposition strategy',
        'Priority access to off-market deals',
        '1031 exchange and entity structuring support',
        'Quarterly portfolio reviews',
      ],
      whyChoose: 'For clients managing multiple luxury properties, the annual retainer model provides unlimited transaction support, strategic guidance, and significant savings compared to paying traditional compensation on each transaction.',
      bestFor: 'Family offices managing multiple luxury properties',
      ctaText: 'Request Proposal',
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
              <span className="text-polaris-gold text-sm uppercase tracking-widest font-semibold">Transparent Pricing</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-playfair font-bold mb-6 md:mb-8 text-white">
              Smart Pricing for Luxury Real Estate
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
              Save $1.45M-$1.75M compared to traditional 6% compensation while ensuring your property receives full market exposure.
            </p>
          </div>
        </div>
      </section>

      {/* Transaction Pricing */}
      <Section background="white" padding="lg">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-polaris-navy mb-6">
            Transaction Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Four service tiers designed to maximize your savings while ensuring buyer agents are properly compensated
          </p>
        </div>

        {/* First Row: Main 3 tiers */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto mb-16">
          {transactionTiers.slice(0, 3).map((tier, index) => (
            <Card
              key={index}
              hover
              padding="lg"
              className={`
                border-2 ${tier.color}
                ${tier.popular ? 'ring-4 ring-polaris-blue/50 scale-105 bg-gradient-to-b from-blue-50 to-white' : 'bg-white'}
                relative flex flex-col shadow-luxury-lg
              `}
            >
              {tier.popular && (
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="bg-gradient-to-r from-polaris-blue to-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap shadow-luxury-lg uppercase tracking-wide">
                    ⭐ MOST POPULAR
                  </span>
                </div>
              )}

              {/* Tier Name */}
              <h3 className="text-3xl font-bold text-polaris-navy mb-2 text-center pt-2">
                {tier.name}
              </h3>

              {/* Property Range */}
              <p className="text-sm text-gray-500 text-center mb-6 uppercase tracking-wide">
                {tier.name === 'Portfolio Management' ? tier.propertyRange : `${tier.propertyRange}`}
              </p>

              {/* Price */}
              <div className="text-center mb-8 py-6 bg-gradient-to-br from-polaris-sky to-blue-50 rounded-2xl">
                <div className="text-sm text-gray-500 mb-2 uppercase tracking-wide font-semibold">Starting at</div>
                <p className="text-5xl font-bold text-polaris-blue mb-2">{tier.price}</p>
                <p className="text-sm text-gray-600 italic px-4">{tier.description}</p>
              </div>

              {/* Pricing Breakdown for Transaction Tiers */}
              {tier.polarisFee && (
                <div className="mb-8">
                  <div className="bg-white border-2 border-polaris-blue/20 rounded-2xl p-6 space-y-4">
                    <div className="text-center pb-3 border-b-2 border-gray-200">
                      <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">On $40M Property</div>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium">Polaris Fee:</span>
                      <span className="font-bold text-polaris-navy text-lg">{tier.polarisFee}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium">Buyer Agent:</span>
                      <span className="font-bold text-polaris-navy text-lg">{tier.buyerAgentComp.split('(')[0]}</span>
                    </div>

                    <div className="bg-gradient-to-r from-polaris-blue/10 to-blue-100/50 rounded-xl p-4 mt-4">
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-bold text-gray-900">Total Cost:</span>
                        <span className="font-bold text-polaris-blue text-2xl">{tier.totalCost}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">vs. Traditional:</span>
                        <span className="text-gray-500 line-through">{tier.traditional}</span>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-200">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-green-800">💰 You Save:</span>
                        <span className="font-bold text-green-600 text-2xl">{tier.savingsVsTraditional}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Portfolio Management Breakdown */}
              {tier.annualRetainer && (
                <div className="bg-polaris-sky rounded-xl p-6 mb-6">
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Annual Retainer:</span>
                      <span className="font-semibold text-polaris-navy">{tier.annualRetainer}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Transaction Fees:</span>
                      <span className="font-semibold text-polaris-navy">{tier.transactionFees}</span>
                    </div>
                    <div className="flex justify-between pt-3 border-t border-gray-300">
                      <span className="font-semibold text-green-700">Annual Savings:</span>
                      <span className="font-bold text-green-600">{tier.savingsAnnual}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Features - Top 5 Only */}
              <div className="mb-8 flex-1">
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                  <p className="font-bold text-polaris-navy mb-4 text-base uppercase tracking-wide">Key Features</p>
                  <ul className="space-y-3">
                    {tier.features.slice(0, 5).map((feature, idx) => (
                      <li key={idx} className={`flex items-start text-sm leading-relaxed ${feature.includes('PLUS') || feature.includes('Everything') ? 'font-bold text-polaris-blue pb-2 border-b border-gray-300' : 'text-gray-700'}`}>
                        {!feature.includes('PLUS') && !feature.includes('Everything') && (
                          <span className="text-green-500 mr-3 flex-shrink-0 text-lg font-bold">✓</span>
                        )}
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  {tier.features.length > 5 && (
                    <p className="text-xs text-gray-500 mt-3 text-center">+ {tier.features.length - 5} more features</p>
                  )}
                </div>

                {/* Why Popular/Why Choose - Prominent */}
                {(tier.whyPopular || tier.whyChoose) && (
                  <div className="mt-6 bg-blue-50 border-l-4 border-polaris-blue rounded-r-xl p-5">
                    <div className="flex items-start">
                      <span className="text-2xl mr-3">💡</span>
                      <p className="text-sm text-gray-800 leading-relaxed italic">
                        {tier.whyPopular || tier.whyChoose}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Best For - More Prominent */}
              <div className="mt-auto pt-6 border-t-2 border-gray-200">
                <div className="text-center bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 mb-4">
                  <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider font-semibold">Perfect For</p>
                  <p className="text-base text-gray-900 font-bold">{tier.bestFor}</p>
                </div>
              </div>

              {/* CTA */}
              <Button
                href={tier.ctaText === 'Learn More' ? '/contact' : 'https://calendly.com/hello-exotiq/30min?back=1&month=2025-10'}
                variant={tier.popular ? 'primary' : 'secondary'}
                size="lg"
                fullWidth
                className="mt-4 shadow-luxury-md hover:shadow-luxury-lg"
              >
                {tier.ctaText}
              </Button>
            </Card>
          ))}
        </div>

        {/* Portfolio Management - Featured Full Width Card */}
        <div className="max-w-5xl mx-auto mb-20 mt-24">
          {transactionTiers.slice(3, 4).map((tier, index) => (
            <div key={index} className="relative">
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 z-20">
                <span className="bg-gradient-to-r from-amber-600 to-yellow-600 text-white px-8 py-3 rounded-full text-base font-bold whitespace-nowrap shadow-luxury-xl uppercase tracking-wide">
                  👑 FOR FAMILY OFFICES
                </span>
              </div>

              <Card
                hover
                padding="lg"
                className="border-4 border-polaris-gold bg-gradient-to-br from-amber-50 via-yellow-50 to-white relative shadow-luxury-xl pt-12"
              >
                <div className="grid md:grid-cols-2 gap-12 px-4">
                {/* Left Column */}
                <div className="text-center md:text-left">
                  <h3 className="text-4xl font-bold text-polaris-navy mb-4">{tier.name}</h3>
                  <p className="text-base text-gray-600 mb-8 uppercase tracking-wide font-semibold">{tier.propertyRange}</p>

                  <div className="bg-gradient-to-br from-polaris-sky to-blue-50 rounded-2xl p-8 mb-8">
                    <div className="text-sm text-gray-500 mb-3 uppercase tracking-wide font-semibold">Annual Investment</div>
                    <p className="text-5xl font-bold text-polaris-blue mb-4">{tier.price}</p>
                    <p className="text-base text-gray-700 italic">{tier.description}</p>
                  </div>

                  {tier.annualRetainer && (
                    <div className="bg-white border-2 border-polaris-gold/30 rounded-2xl p-8 space-y-5">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700 font-medium">Annual Retainer:</span>
                        <span className="font-bold text-polaris-navy text-lg">{tier.annualRetainer}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700 font-medium">Transaction Fees:</span>
                        <span className="font-bold text-polaris-navy text-lg">{tier.transactionFees}</span>
                      </div>
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-200 mt-2">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-green-800">💰 Annual Savings:</span>
                          <span className="font-bold text-green-600 text-xl">{tier.savingsAnnual}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Column */}
                <div>
                  <div className="bg-gray-50 rounded-xl p-8 border border-gray-200 mb-8">
                    <p className="font-bold text-polaris-navy mb-5 text-base uppercase tracking-wide">Key Benefits</p>
                    <ul className="space-y-4">
                      {tier.features.slice(0, 7).map((feature, idx) => (
                        <li key={idx} className="flex items-start text-sm leading-relaxed text-gray-700">
                          <span className="text-polaris-gold mr-3 flex-shrink-0 text-lg font-bold">★</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {tier.whyChoose && (
                    <div className="bg-amber-50 border-l-4 border-polaris-gold rounded-r-xl p-6 mb-8">
                      <div className="flex items-start">
                        <span className="text-2xl mr-3">💡</span>
                        <p className="text-sm text-gray-800 leading-relaxed italic">{tier.whyChoose}</p>
                      </div>
                    </div>
                  )}

                  <div className="text-center bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-5 mb-8">
                    <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider font-semibold">Perfect For</p>
                    <p className="text-base text-gray-900 font-bold">{tier.bestFor}</p>
                  </div>

                  <Button
                    href="https://calendly.com/hello-exotiq/30min?back=1&month=2025-10"
                    variant="secondary"
                    size="lg"
                    fullWidth
                    className="shadow-luxury-md hover:shadow-luxury-lg"
                  >
                    {tier.ctaText}
                  </Button>
                </div>
              </div>
              </Card>
            </div>
          ))}
        </div>

        {/* Example Comparison on $40M Property */}
        <div className="max-w-6xl mx-auto mb-20">
          <h3 className="text-3xl md:text-4xl font-playfair font-bold text-polaris-navy mb-8 text-center">Example: $40M Miami Waterfront Estate</h3>
          <div className="overflow-x-auto">
            <table className="w-full bg-white shadow-luxury-lg rounded-2xl overflow-hidden">
              <thead className="bg-polaris-navy text-white">
                <tr>
                  <th className="px-6 py-5 text-left font-semibold text-base">Model</th>
                  <th className="px-6 py-5 text-right font-semibold text-base">Listing Side</th>
                  <th className="px-6 py-5 text-right font-semibold text-base">Buyer Side</th>
                  <th className="px-6 py-5 text-right font-semibold text-base">Total</th>
                  <th className="px-6 py-5 text-right font-semibold text-base">Seller Savings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-5 font-medium text-sm">Traditional</td>
                  <td className="px-6 py-5 text-right text-red-600 text-sm">$1.2M (3%)</td>
                  <td className="px-6 py-5 text-right text-red-600 text-sm">$1.2M (3%)</td>
                  <td className="px-6 py-5 text-right font-bold text-red-600">$2.4M</td>
                  <td className="px-6 py-5 text-right">-</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-yellow-50 transition-colors">
                  <td className="px-6 py-5 font-medium text-sm">Low-Commission Competitors</td>
                  <td className="px-6 py-5 text-right text-sm">$50K</td>
                  <td className="px-6 py-5 text-right text-sm">$50K</td>
                  <td className="px-6 py-5 text-right font-bold">$100K</td>
                  <td className="px-6 py-5 text-right text-sm">
                    $2.3M*<br/>
                    <span className="text-xs text-red-600">*Properties often don't sell</span>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50 bg-green-50 ring-2 ring-green-500 transition-colors">
                  <td className="px-6 py-5 font-medium text-sm">Polaris (Assisted Service)</td>
                  <td className="px-6 py-5 text-right text-polaris-blue font-semibold text-sm">$150K</td>
                  <td className="px-6 py-5 text-right text-polaris-blue font-semibold text-sm">$800K (2%)</td>
                  <td className="px-6 py-5 text-right font-bold text-polaris-blue">$950K</td>
                  <td className="px-6 py-5 text-right font-bold text-green-600">$1.45M (60%)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-base text-gray-600 mt-6 text-center italic leading-relaxed">
            * Low-compensation properties often don't sell because buyer's agents refuse to show them.
          </p>
        </div>
      </Section>

      {/* Why Buyer's Agents Love Polaris */}
      <Section background="sky" padding="lg">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-polaris-navy mb-8 text-center">
            Why Buyer's Agents Show Polaris Properties
          </h2>
          <p className="text-xl text-gray-700 mb-12 text-center leading-relaxed max-w-4xl mx-auto">
            Unlike low-compensation competitors whose listings get avoided, Polaris properties receive full market exposure because buyer's agents earn competitive 2% compensation. On a $40M property, that's $800K—the same as they'd earn with traditional brokerages.
          </p>

          <Card padding="lg" className="bg-white">
            <div className="grid md:grid-cols-2 gap-10">
              <div>
                <h3 className="text-2xl font-semibold text-polaris-navy mb-6">The Polaris Insight:</h3>
                <p className="text-base text-gray-700 mb-5 leading-relaxed">
                  Polaris competes on the <strong>listing side</strong> (where we deliver superior value through AI-powered efficiency) while cooperating on the <strong>buyer side</strong> (ensuring properties get shown and sold).
                </p>
                <p className="text-base text-gray-700 leading-relaxed">
                  This is our key competitive advantage: compete where we have advantage, cooperate where necessary.
                </p>
              </div>
              <div className="bg-polaris-sky p-8 rounded-xl">
                <h4 className="font-semibold text-polaris-navy mb-6 text-lg">Buyer Agent Earnings on $40M Property:</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 text-sm">Traditional Brokerage:</span>
                    <span className="font-bold text-xl">$1.2M (3%)</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 text-sm">Polaris (Assisted):</span>
                    <span className="font-bold text-xl text-polaris-blue">$800K (2%)</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 text-sm">Low-Cost Competitor:</span>
                    <span className="font-bold text-xl text-red-600">$50K</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-6 italic leading-relaxed">
                  Polaris pays competitive compensation. Your property gets shown.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section background="white" padding="lg">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-polaris-navy mb-12 text-center">
            Pricing Questions
          </h2>

          <div className="space-y-6">
            <details className="group bg-white rounded-2xl shadow-luxury border border-gray-100 overflow-hidden transition-all">
              <summary className="flex justify-between items-center cursor-pointer p-8 hover:bg-gray-50 transition-colors">
                <h3 className="text-xl font-semibold text-polaris-navy pr-4">
                  How do you ensure buyer's agents will show Polaris listings?
                </h3>
                <svg className="w-7 h-7 text-polaris-blue transform group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-8 pb-8">
                <p className="text-base text-gray-700 leading-relaxed">
                  Buyer's agents earn competitive 2% compensation ($800K on a $40M property), the same as they'd earn with traditional brokerages. This ensures Polaris properties receive full market exposure. Unlike low-compensation competitors whose listings get avoided, Polaris properties are actively shown because agents are properly compensated. Polaris competes on the listing side (where we deliver superior value) while cooperating on the buyer side (ensuring properties get shown and sold).
                </p>
              </div>
            </details>

            <details className="group bg-white rounded-2xl shadow-luxury border border-gray-100 overflow-hidden transition-all">
              <summary className="flex justify-between items-center cursor-pointer p-8 hover:bg-gray-50 transition-colors">
                <h3 className="text-xl font-semibold text-polaris-navy pr-4">
                  How do I know which tier is right for me?
                </h3>
                <svg className="w-7 h-7 text-polaris-blue transform group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-8 pb-8">
                <p className="text-base text-gray-700 leading-relaxed">
                  Tiers are based on your service needs and how much buyer agent compensation you want Polaris to handle. During your complimentary consultation, we'll recommend the right tier based on your property, timeline, and goals. Most clients (60-70%) choose Assisted Service for the optimal balance of expert guidance and cost savings.
                </p>
              </div>
            </details>

            <details className="group bg-white rounded-2xl shadow-luxury border border-gray-100 overflow-hidden transition-all">
              <summary className="flex justify-between items-center cursor-pointer p-8 hover:bg-gray-50 transition-colors">
                <h3 className="text-xl font-semibold text-polaris-navy pr-4">
                  Why tiered pricing instead of one flat fee?
                </h3>
                <svg className="w-7 h-7 text-polaris-blue transform group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-8 pb-8">
                <p className="text-base text-gray-700 leading-relaxed">
                  Different sellers have different needs. Some want full white-glove service, others prefer DIY with platform access. Our tiered approach lets you choose exactly the service level you need while still saving 60-85% vs. traditional compensation. Every tier ensures buyer agents are properly compensated so your property gets shown.
                </p>
              </div>
            </details>

            <details className="group bg-white rounded-2xl shadow-luxury border border-gray-100 overflow-hidden transition-all">
              <summary className="flex justify-between items-center cursor-pointer p-8 hover:bg-gray-50 transition-colors">
                <h3 className="text-xl font-semibold text-polaris-navy pr-4">
                  What's the difference between Polaris and low-cost competitors?
                </h3>
                <svg className="w-7 h-7 text-polaris-blue transform group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-8 pb-8">
                <p className="text-base text-gray-700 leading-relaxed">
                  Low-cost competitors offer minimal fees ($50K total) but their properties often don't sell because buyer's agents refuse to show them—why would an agent show a property where they earn $50K when they can show a traditional listing and earn $1.2M? Polaris offers smart pricing (not the absolute lowest) while ensuring competitive buyer agent compensation. Result: your property actually sells, and you still save $1.45M.
                </p>
              </div>
            </details>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section background="navy" padding="xl">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold mb-8">
            Schedule Your Private Consultation
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed">
            Polaris serves a select number of ultra-high-net-worth clients with $10M+ properties in Miami, Palm Beach, and Naples. Schedule a confidential consultation to discuss your real estate goals and learn how Polaris can save you $1M+ on your next transaction.
          </p>
          <Button
            href="https://calendly.com/hello-exotiq/30min?back=1&month=2025-10"
            variant="outline"
            size="lg"
            className="mb-8"
          >
            Schedule Consultation
          </Button>
          <p className="text-base text-gray-400 leading-relaxed">
            No obligation. Just intelligent conversation about your real estate goals.
          </p>
        </div>
      </Section>

      <Footer />
    </main>
  );
}
