import React, { useState } from 'react';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <section className="w-full bg-white py-20 sm:py-28 lg:py-36 px-[2.8vw] border-b border-black/20">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row md:items-end justify-between gap-10">
        {/* Left Titles */}
        <div className="space-y-2">
          <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-[-0.03em] text-black">
            Be the first to know what's new
          </h3>
          <p className="text-xs sm:text-sm font-light uppercase tracking-wider text-neutral-600">
            Subscribe to our newsletter
          </p>
        </div>

        {/* Right Form / Success Message */}
        <div className="w-full md:w-[420px] lg:w-[480px]">
          {isSubmitted ? (
            <div className="p-4 bg-neutral-100 border border-neutral-300 text-xs uppercase tracking-wider text-black">
              Thank you! Your submission has been received!
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-mail"
                className="flex-1 bg-transparent border-b border-black/60 focus:border-black outline-none px-2 py-2 text-xs sm:text-sm font-light tracking-wide transition-colors"
              />
              <button
                type="submit"
                disabled={loading}
                className="border border-black px-6 py-2 text-xs uppercase tracking-widest font-normal hover:bg-black hover:text-white transition-all cursor-pointer disabled:opacity-50"
              >
                {loading ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
