import React from 'react';
import Image from 'next/image';
import { Plus } from 'lucide-react';

const Hero = () => {
  return (
    <section className="wrapper pt-28 mb-10 md:mb-16">
      <div className="library-hero-card">
        <div className="flex flex-col items-center justify-between gap-12 lg:flex-row">
          {/* Left Part */}
          <div className="z-10 flex-1 space-y-6 text-left">
            <h1 className="font-serif text-5xl font-bold leading-tight text-[var(--text-primary)] md:text-6xl">
              Your Library
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-[var(--text-secondary)]">
              Convert your books into interactive AI conversations. Listen, learn, and discuss your favorite reads.
            </p>
            <button className="flex items-center gap-2 rounded-xl bg-[var(--bg-card)] px-6 py-4 font-bold text-[var(--text-primary)] shadow-soft transition-all hover:bg-white/90 cursor-pointer">
              <Plus className="h-5 w-5" />
              Add new book
            </button>
          </div>

          {/* Center Part - Illustration */}
          <div className="relative flex flex-1 items-center justify-center">
            <Image
              src="/assets/hero-illustration.png"
              alt="Vintage books and a globe"
              width={500}
              height={400}
              className="object-contain"
              priority
            />
          </div>

          {/* Right Part - Steps Card */}
          <div className="z-10 flex flex-1 justify-center lg:justify-end">
            <div className="w-full max-w-[280px] rounded-2xl bg-[var(--bg-card)] p-6 shadow-soft-lg">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] text-lg font-medium">
                    1
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--text-primary)]">Upload PDF</h3>
                    <p className="text-sm text-[var(--text-secondary)]">Add your book file</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] text-lg font-medium">
                    2
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--text-primary)]">AI Processing</h3>
                    <p className="text-sm text-[var(--text-secondary)]">We analyze the content</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] text-lg font-medium">
                    3
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--text-primary)]">Voice Chat</h3>
                    <p className="text-sm text-[var(--text-secondary)]">Discuss with AI</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
