'use client';

import React, { useState } from 'react';
import Section from '../ui/Section';
import Button from '../ui/Button';

const SavingsCalculator: React.FC = () => {
  const [propertyValue, setPropertyValue] = useState(40000000); // $40M default

  // Most customers choose Assisted Service ($150K) - showing this as default
  const tierInfo = {
    name: 'Assisted Service',
    polarisFee: 150000,
    buyerAgentComp: propertyValue * 0.02, // 2% buyer agent compensation
    description: 'Expert guidance with smart pricing',
    color: 'bg-blue-50 border-blue-600',
    textColor: 'text-blue-600'
  };

  const traditionalTotal = propertyValue * 0.06; // 6% traditional (3% listing + 3% buyer agent)
  const polarisTotal = tierInfo.polarisFee + tierInfo.buyerAgentComp; // Polaris fee + buyer agent co-op
  const savings = traditionalTotal - polarisTotal;
  const savingsPercent = ((savings / traditionalTotal) * 100).toFixed(0);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatShortCurrency = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    }
    return formatCurrency(value);
  };

  return (
    <Section background="white" padding="lg" className="scroll-mt-20" id="calculator">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-polaris-navy mb-4">
          See Your Potential Savings
        </h2>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Slider */}
        <div className="mb-12">
          <label className="block text-center mb-4">
            <span className="text-lg font-semibold text-gray-700">Property Value</span>
            <span className="block text-3xl md:text-4xl font-bold text-polaris-blue mt-2">
              {formatCurrency(propertyValue)}
            </span>
          </label>

          <div className="relative">
            <input
              type="range"
              min="10000000"
              max="100000000"
              step="5000000"
              value={propertyValue}
              onChange={(e) => setPropertyValue(Number(e.target.value))}
              className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #1a73e8 0%, #1a73e8 ${((propertyValue - 10000000) / 90000000) * 100}%, #e5e7eb ${((propertyValue - 10000000) / 90000000) * 100}%, #e5e7eb 100%)`
              }}
            />
            <div className="flex justify-between text-sm text-gray-500 mt-2">
              <span>$10M</span>
              <span>$100M</span>
            </div>
          </div>
        </div>

        {/* Comparison Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Traditional */}
          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
            <p className="text-sm text-gray-600 mb-3 text-center font-semibold">Traditional (6%)</p>
            <div className="space-y-2 text-sm mb-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Listing Agent (3%):</span>
                <span className="font-semibold">{formatShortCurrency(propertyValue * 0.03)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Buyer Agent (3%):</span>
                <span className="font-semibold">{formatShortCurrency(propertyValue * 0.03)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-red-200">
                <span className="font-bold text-gray-900">Total:</span>
                <span className="text-2xl font-bold text-red-600">{formatShortCurrency(traditionalTotal)}</span>
              </div>
            </div>
          </div>

          {/* Polaris */}
          <div className={`${tierInfo.color} border-2 rounded-xl p-6`}>
            <p className="text-sm text-gray-600 mb-3 text-center font-semibold">Polaris {tierInfo.name}</p>
            <div className="space-y-2 text-sm mb-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Polaris Fee:</span>
                <span className="font-semibold text-polaris-blue">{formatShortCurrency(tierInfo.polarisFee)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Buyer Agent (2%):</span>
                <span className="font-semibold text-polaris-blue">{formatShortCurrency(tierInfo.buyerAgentComp)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-blue-200">
                <span className="font-bold text-gray-900">Total:</span>
                <span className={`text-2xl font-bold ${tierInfo.textColor}`}>{formatShortCurrency(polarisTotal)}</span>
              </div>
            </div>
            <p className="text-xs text-gray-600 italic text-center mt-2">
              Buyer agents properly compensated, your property gets shown
            </p>
          </div>
        </div>

        {/* Savings Display */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-8 text-center text-white shadow-xl">
          <p className="text-lg md:text-xl font-semibold mb-2">YOUR SAVINGS</p>
          <p className="text-5xl md:text-6xl font-bold mb-3">
            {formatShortCurrency(savings)}
          </p>
          <p className="text-lg md:text-xl opacity-90">
            That's {savingsPercent}% less than traditional
          </p>
        </div>

        {/* Service Options */}
        <div className="mt-8 p-6 bg-polaris-sky rounded-xl border-2 border-polaris-blue">
          <p className="text-sm font-semibold text-center text-polaris-navy mb-4">Choose Your Service Level:</p>
          <div className="grid md:grid-cols-4 gap-3 text-center text-xs">
            <div className="text-gray-700">
              <p className="font-semibold text-sm">Self-Service</p>
              <p className="text-xs mt-1">$50K Polaris fee</p>
              <p className="text-xs text-gray-500">+ Buyer agent (you pay)</p>
            </div>
            <div className="bg-white rounded-lg p-3 ring-2 ring-polaris-blue">
              <p className="font-semibold text-sm text-polaris-blue">Assisted Service</p>
              <p className="text-xs mt-1">$150K Polaris fee</p>
              <p className="text-xs text-gray-500">+ 2% buyer agent</p>
              <span className="inline-block mt-1 px-2 py-0.5 bg-polaris-blue text-white rounded text-xs font-semibold">MOST POPULAR</span>
            </div>
            <div className="text-gray-700">
              <p className="font-semibold text-sm">Full-Service</p>
              <p className="text-xs mt-1">$250K total</p>
              <p className="text-xs text-gray-500">Polaris pays buyer agent</p>
            </div>
            <div className="text-gray-700">
              <p className="font-semibold text-sm">Portfolio</p>
              <p className="text-xs mt-1">$200K-$500K/year</p>
              <p className="text-xs text-gray-500">4+ properties</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-8">
          <Button
            href="https://calendly.com/hello-exotiq/30min?back=1&month=2025-10"
            variant="primary"
            size="lg"
          >
            Schedule Your Consultation
          </Button>
          <p className="text-sm text-gray-500 mt-4">
            <a href="/pricing" className="text-polaris-blue hover:underline">
              View complete pricing details →
            </a>
          </p>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #1a73e8;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(26, 115, 232, 0.3);
        }

        .slider::-moz-range-thumb {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #1a73e8;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 8px rgba(26, 115, 232, 0.3);
        }
      `}</style>
    </Section>
  );
};

export default SavingsCalculator;
