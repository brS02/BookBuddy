'use client';

import { Loader2 } from 'lucide-react';

const LoadingOverlay = () => {
  return (
    <div className="loading-wrapper">
      <div className="loading-shadow-wrapper bg-[var(--bg-tertiary)] shadow-soft-lg">
        <div className="loading-shadow">
          <Loader2 className="loading-animation w-12 h-12 text-[var(--color-brand)]" />
          <h2 className="loading-title">Synthesizing Your Book...</h2>
          <div className="loading-progress">
            <div className="loading-progress-item">
              <div className="loading-progress-status" />
              <p className="text-[var(--text-secondary)] font-medium">Analyzing literary content</p>
            </div>
            <p className="text-center text-[var(--text-muted)] text-xs mt-4">
              This may take a few moments as we prepare your reading experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingOverlay;
