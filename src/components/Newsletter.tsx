import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { SplitText } from './ui/SplitText';
import { MagneticButton } from './ui/MagneticButton';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed || !emailPattern.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="py-20 md:py-28 bg-[#FFF9F2]">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <p className="text-xs tracking-[0.22em] uppercase text-[#87977A] font-medium mb-4">
          Atelier Dispatch
        </p>

        <SplitText
          as="h2"
          text="Stay in Bloom"
          triggerOnScroll
          className="font-serif-display text-[clamp(2.4rem,4.4vw,3.9rem)] leading-[1.04] font-medium text-[#292522]"
        />

        <p className="mt-4 text-base md:text-lg text-[#544A43] max-w-xl mx-auto leading-relaxed">
          Get inspired by beautiful flowers, seasonal collections, and special surprises.
        </p>

        {subscribed ? (
          <div
            role="status"
            className="mt-9 inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-[#F4DCE1]/55 border border-[#642E3A]/20 text-[#292522] text-sm font-medium"
          >
            <Check className="w-4 h-4 text-[#642E3A]" />
            <span>Welcome to Fresh Flowers. Our seasonal floral notes are on their way.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-9 max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-1.5 rounded-2xl sm:rounded-full bg-[#FFFDF9] border border-[#292522]/15 focus-within:border-[#642E3A] transition-colors">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter your email address"
                aria-invalid={Boolean(error)}
                className="flex-1 bg-transparent px-5 py-3 text-sm text-[#292522] placeholder:text-[#6C625B]/75 focus:outline-none min-h-[44px]"
              />
              <MagneticButton
                type="submit"
                className="px-6 py-3 min-h-[44px] rounded-xl sm:rounded-full bg-[#642E3A] text-[#FFF9F2] text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#4F222D]"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </div>
            {error && (
              <p role="alert" className="mt-3 text-xs text-[#642E3A] font-medium">
                {error}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
