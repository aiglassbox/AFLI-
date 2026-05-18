'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Mail, Download } from 'lucide-react';
import { FrostedCard } from '@/components/ui/FrostedCard';
import { MonthReport } from '@/lib/types';

interface ClosingCtaProps {
  data: MonthReport;
}

export function ClosingCta({ data }: ClosingCtaProps) {
  const [message, setMessage] = useState('');

  const handlePrint = () => {
    window.print();
  };

  const handleSendEmail = () => {
    const subject = encodeURIComponent(`Re: ${data.meta.month} ${data.meta.year} report`);
    const body = encodeURIComponent(message);
    window.open(`mailto:reports@theglassbox.co?subject=${subject}&body=${body}`, '_blank');
  };

  const fadeUp = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  };

  return (
    <section className="py-24 px-6 bg-ageas-purple-deep">
      <div className="max-w-[1280px] mx-auto">
        {/* Hero Text */}
        <motion.h2
          {...fadeUp}
          className="text-section-headline font-serif italic text-ageas-orange text-center mb-16"
        >
          Ready to break glass
        </motion.h2>

        {/* CTA Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Schedule Debrief */}
          <motion.div {...fadeUp} transition={{ delay: 0.1 }}>
            <div className="frosted-glass rounded-2xl p-6 h-full hover:bg-white/70 dark:hover:bg-surface/70 transition-colors border border-white/20 hover:border-ageas-orange/30">
              <Calendar className="text-ageas-purple-deep mb-4" size={32} />
              <h3 className="text-lg font-semibold text-ageas-purple-deep mb-2">
                Schedule the debrief
              </h3>
              <p className="text-sm text-text-secondary mb-4">
                Book a 30-minute readout with the Glassbox team.
              </p>
              <a
                href="https://cal.com/glassbox"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-ageas-purple-deep text-white text-sm font-medium hover:bg-ageas-purple transition-colors"
              >
                Open calendar
              </a>
            </div>
          </motion.div>

          {/* Reply to Report */}
          <motion.div {...fadeUp} transition={{ delay: 0.2 }}>
            <div className="frosted-glass rounded-2xl p-6 h-full hover:bg-white/70 dark:hover:bg-surface/70 transition-colors border border-white/20 hover:border-ageas-orange/30">
              <Mail className="text-ageas-purple-deep mb-4" size={32} />
              <h3 className="text-lg font-semibold text-ageas-purple-deep mb-2">
                Reply to this report
              </h3>
              <p className="text-sm text-text-secondary mb-4">
                Question or comment? Send it to us.
              </p>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your message..."
                className="w-full h-20 p-3 rounded-lg border border-border-subtle bg-surface/50 text-text-primary placeholder:text-text-secondary text-sm resize-none mb-3 focus:outline-none focus:ring-2 focus:ring-ageas-purple-soft"
              />
              <button
                onClick={handleSendEmail}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-ageas-purple-deep text-white text-sm font-medium hover:bg-ageas-purple transition-colors"
              >
                Send
              </button>
            </div>
          </motion.div>

          {/* Download PDF */}
          <motion.div {...fadeUp} transition={{ delay: 0.3 }}>
            <div className="frosted-glass rounded-2xl p-6 h-full hover:bg-white/70 dark:hover:bg-surface/70 transition-colors border border-white/20 hover:border-ageas-orange/30">
              <Download className="text-ageas-purple-deep mb-4" size={32} />
              <h3 className="text-lg font-semibold text-ageas-purple-deep mb-2">
                Download PDF
              </h3>
              <p className="text-sm text-text-secondary mb-4">
                Need a copy you can attach?
              </p>
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-ageas-purple-deep text-white text-sm font-medium hover:bg-ageas-purple transition-colors"
              >
                Print this page
              </button>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          {...fadeUp}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-sm font-medium tracking-wide text-ageas-orange">
              GLASSBOX
            </span>
            <span className="text-white/70/50">×</span>
            <span className="text-sm font-medium tracking-wide text-white">
              ageas life
            </span>
            <span className="text-xs text-ageas-orange uppercase tracking-widest ml-1">
              FEDERAL
            </span>
          </div>
          <p className="text-sm text-white/70/70 italic mb-4">
            Ideas led transformation
          </p>
          <p className="text-xs text-white/70/50">
            © {data.meta.year} Glassbox Ventures. All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
