'use client';

import React from 'react';
import { useTranslations } from 'next-intl';

const packs = [
  { id: 'discovery', monthly: false, popular: false },
  { id: 'vitrine', monthly: false, popular: false },
  { id: 'reservation', monthly: false, popular: true },
  { id: 'mvp', monthly: false, popular: false },
  { id: 'maintenance', monthly: true, popular: false },
] as const;

const Pricing = () => {
  const t = useTranslations('pricing');

  return (
    <section className="py-24 bg-gradient-to-b from-[#0a0a1a] to-[#0d1525] relative overflow-hidden" id="pricing">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-4">
            {t('badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t('title')}</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">{t('description')}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {packs.map(({ id, monthly, popular }) => {
            const features = t.raw(`packs.${id}.features`) as string[];
            return (
              <div
                key={id}
                className={`relative flex flex-col p-8 rounded-3xl bg-white/5 border transition-colors hover:border-cyan-500/40 ${
                  popular ? 'border-cyan-500/60 shadow-lg shadow-cyan-500/10' : 'border-white/10'
                }`}
              >
                {popular && (
                  <span className="absolute -top-3 left-8 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-primary text-white text-xs font-semibold">
                    {t('popular')}
                  </span>
                )}
                <h3 className="text-xl font-bold text-white mb-1">{t(`packs.${id}.name`)}</h3>
                <p className="text-gray-400 text-sm mb-6">{t(`packs.${id}.description`)}</p>
                <div className="mb-1 text-gray-400 text-sm">{t('from')}</div>
                <div className="mb-1">
                  <span className="text-4xl font-bold text-white">{t(`packs.${id}.price`)}</span>
                  {monthly && <span className="text-gray-400 ml-1">{t('perMonth')}</span>}
                </div>
                <div className="text-cyan-400 text-sm mb-6">{t(`packs.${id}.duration`)}</div>
                <ul className="space-y-2 mb-6 flex-1">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-gray-300 text-sm">
                      <span className="text-cyan-400 mt-0.5">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                {id === 'discovery' && (
                  <p className="text-xs text-gray-400 mb-4">{t('packs.discovery.note')}</p>
                )}
                <a
                  href="#contact"
                  className={`block text-center py-3 rounded-xl font-semibold text-white transition-all ${
                    popular
                      ? 'bg-gradient-to-r from-cyan-500 to-primary hover:shadow-lg hover:shadow-cyan-500/25'
                      : 'bg-white/10 hover:bg-white/15'
                  }`}
                >
                  {t('cta')}
                </a>
              </div>
            );
          })}
        </div>

        <p className="text-center text-gray-400 text-sm mt-10">{t('footer')}</p>
      </div>
    </section>
  );
};

export default Pricing;
