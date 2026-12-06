import React, { useEffect, useRef, useState } from 'react';
import { Crown, Layers, Users, Sparkles } from 'lucide-react';
import { statisticsConfig, type StatItemConfig } from '../data/portfolio';

const renderStatIcon = (icon: StatItemConfig['icon']) => {
  const cls = 'w-5 h-5 stroke-[1.9] shrink-0';
  switch (icon) {
    case 'experience':
      return <Crown className={cls} />;
    case 'projects':
      return <Layers className={cls} />;
    case 'clients':
      return <Users className={cls} />;
    case 'industries':
      return <Sparkles className={cls} />;
  }
};

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const AnimatedStatNumber: React.FC<{ target: number; suffix?: string; active: boolean }> = ({
  target,
  suffix = '',
  active,
}) => {
  const [count, setCount] = useState(active ? target : 0);
  const [finished, setFinished] = useState(active && prefersReducedMotion());

  useEffect(() => {
    if (!active) return;

    if (prefersReducedMotion()) {
      setCount(target);
      setFinished(true);
      return;
    }

    let frameId: number;
    const duration = 1500;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setFinished(true);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  return (
    <span>
      {count.toLocaleString()}
      {finished ? suffix : null}
    </span>
  );
};

export const StatisticsSection: React.FC = () => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  // Mark that JS actually ran — CSS only hides the pre-animation start state
  // once this class is present, so the bar stays visible if script fails.
  useEffect(() => {
    document.documentElement.classList.add('js');
  }, []);

  // Trigger once via IntersectionObserver at ~30% visibility.
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scroll parallax: card drifts up slightly as the page scrolls.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = cardRef.current;
    if (!el) return;

    let ticking = false;
    const apply = () => {
      ticking = false;
      const y = window.scrollY;
      const translate = Math.max(-14, -y * 0.03);
      el.style.transform = `translateY(${translate}px)`;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section aria-label="Portfolio Statistics" className="relative pb-4 sm:pb-6">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <div ref={cardRef} className={`hero-stats-card ${inView ? 'in' : ''}`}>
          <div className="hero-stats-sweep" aria-hidden="true" />
          <div className="hero-stats-grid">
            {statisticsConfig.map((stat) => (
              <div key={stat.id} className="hero-stats-item">
                <div className="hero-stats-icon">{renderStatIcon(stat.icon)}</div>
                <div className="min-w-0">
                  <div className="hero-stats-number">
                    {typeof stat.target === 'number' ? (
                      <AnimatedStatNumber target={stat.target} suffix={stat.suffix} active={inView} />
                    ) : (
                      <span>{stat.textValue}</span>
                    )}
                  </div>
                  <div className="hero-stats-label truncate">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
