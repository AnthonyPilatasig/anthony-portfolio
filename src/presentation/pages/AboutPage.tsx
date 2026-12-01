import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  FiArrowRight, FiCompass, FiGitPullRequest, FiFeather, FiFileText, FiGithub, FiLinkedin, FiMapPin,
} from 'react-icons/fi';
import { SiTwitch } from 'react-icons/si';
import { getPortfolioData } from '@application/useCases/portfolio/getPortfolioData';
import { AudioVisualizer } from '@presentation/features/about/AudioVisualizer';
import { GithubActivity } from '@presentation/features/about/GithubActivity';
import { LiveClock } from '@presentation/components/ui/LiveClock';
import { SEO } from '@presentation/components/ui/SEO';

const musicTasteSearchTerms = ['lofi hip hop', 'synthwave'];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 90, damping: 18 } },
};

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

// One icon per "how I work" item, in the same order as aboutPage.how in the locale files.
const HOW_ICONS = [FiCompass, FiGitPullRequest, FiFeather, FiFileText];

interface TitledItem { title: string; desc: string }
interface TimelineItem { period: string; title: string; place: string; desc: string }

export const AboutPage: React.FC = () => {
  const { t } = useTranslation();
  const { personal } = getPortfolioData();
  const list = <T,>(key: string) => t(key, { returnObjects: true }) as unknown as T[];

  const story = list<string>('aboutPage.story');
  const how = list<TitledItem>('aboutPage.how');
  const timeline = list<TimelineItem>('aboutPage.timeline');
  const interests = list<string>('aboutPage.interests');

  const facts: Array<[string, React.ReactNode]> = [
    [t('aboutPage.facts.location'), (
      <span className="flex items-center gap-1">
        <FiMapPin className="w-3.5 h-3.5 text-[var(--theme-accent)]" /> Quito, Ecuador
      </span>
    )],
    [t('aboutPage.facts.localTime'), <LiveClock timeZone="America/Guayaquil" utcLabel="UTC-5" />],
    [t('aboutPage.facts.role'), t('aboutPage.facts.roleValue')],
    [t('aboutPage.facts.languages'), t('aboutPage.facts.languagesValue')],
    [t('aboutPage.facts.education'), t('aboutPage.facts.educationValue')],
    [t('aboutPage.facts.openTo'), t('aboutPage.facts.openToValue')],
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-28 md:pt-36 pb-24">
      <SEO title={t('aboutPage.seoTitle')} description={t('aboutPage.seoDesc')} />

      {/* ─── Header ─── */}
      <motion.header initial="hidden" animate="show" variants={stagger} className="max-w-3xl mb-14">
        <motion.span variants={fadeUp} className="section-index">{t('aboutPage.badge')}</motion.span>
        <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-semibold tracking-tight text-[var(--theme-ink)]">
          {t('aboutPage.title')}
        </motion.h1>
        <motion.p variants={fadeUp} className="mt-4 text-base md:text-lg text-[var(--theme-ink-muted)] leading-relaxed">
          {t('aboutPage.lead')}
        </motion.p>
      </motion.header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start mb-20">
        {/* ─── Story, how I work, outside of code ─── */}
        <div className="md:col-span-8 space-y-14">
          <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} variants={fadeUp}>
            <h2 className="text-2xl font-semibold text-[var(--theme-ink)] mb-5">{t('aboutPage.storyTitle')}</h2>
            <div className="space-y-4 text-[15px] text-[var(--theme-ink-muted)] leading-relaxed">
              {story.map((p) => <p key={p}>{p}</p>)}
            </div>
          </motion.section>

          <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-2xl font-semibold text-[var(--theme-ink)] mb-5">
              {t('aboutPage.howTitle')}
            </motion.h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {how.map((item, i) => {
                const Icon = HOW_ICONS[i % HOW_ICONS.length];
                return (
                  <motion.div key={item.title} variants={fadeUp} className="glass-card p-5 space-y-2">
                    <Icon className="w-5 h-5 text-[var(--theme-accent)]" aria-hidden="true" />
                    <h3 className="text-base font-semibold text-[var(--theme-ink)]">{item.title}</h3>
                    <p className="text-sm text-[var(--theme-ink-muted)] leading-relaxed">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.section>

          <motion.section
            initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} variants={fadeUp}
            className="glass-card p-6 space-y-4"
          >
            <div className="flex items-start gap-5">
              <img
                src={`${import.meta.env.BASE_URL}assets/brand/personaje-pixel.webp`}
                alt={t('aboutPage.pixelAlt')}
                width={112}
                height={112}
                loading="lazy"
                decoding="async"
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover shrink-0 border border-[var(--theme-border-strong)] [image-rendering:pixelated]"
              />
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-[var(--theme-ink)]">{t('aboutPage.outsideTitle')}</h2>
                <p className="text-sm text-[var(--theme-ink-muted)] leading-relaxed">{t('aboutPage.outside')}</p>
              </div>
            </div>
            <ul className="flex flex-wrap gap-1.5" aria-label={t('aboutPage.outsideTitle')}>
              {interests.map((i) => <li key={i} className="badge text-[11px]">{i}</li>)}
            </ul>
            <a
              href={personal.twitch}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#9146FF] hover:underline"
            >
              <SiTwitch className="w-4 h-4" aria-hidden="true" /> {t('aboutPage.twitchCta')}
            </a>
          </motion.section>
        </div>

        {/* ─── Sidebar ─── */}
        <motion.aside
          initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} variants={stagger}
          className="md:col-span-4 space-y-6"
        >
          <motion.div variants={fadeUp} className="editorial-card p-4 rounded-2xl border border-[var(--theme-border-strong)] space-y-4">
            <div className="rounded-xl overflow-hidden aspect-square bg-[var(--theme-bg)] border border-[var(--theme-border)]">
              <img
                src={personal.avatar}
                alt={personal.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <dl className="text-xs text-[var(--theme-ink)] divide-y divide-[var(--theme-border)]">
              {facts.map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-3 py-2">
                  <dt className="text-[var(--theme-ink-muted)] font-mono shrink-0">{label}</dt>
                  <dd className="text-right">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="pt-2 border-t border-[var(--theme-border)] grid grid-cols-3 gap-2 text-center text-xs font-mono">
              {[
                { href: personal.github, label: 'GitHub', icon: <FiGithub className="w-4 h-4" /> },
                { href: personal.linkedin, label: 'LinkedIn', icon: <FiLinkedin className="w-4 h-4" /> },
                { href: personal.twitch, label: 'Twitch', icon: <SiTwitch className="w-4 h-4 text-[#9146FF]" /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-[var(--theme-bg)] hover:bg-[var(--theme-border)] transition-colors flex flex-col items-center gap-1 text-[var(--theme-ink)]"
                >
                  {s.icon}
                  <span className="text-[10px]">{s.label}</span>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp}>
            <GithubActivity username="AnthonyPilatasig" />
          </motion.div>

          <motion.div variants={fadeUp}>
            <AudioVisualizer searchTerms={musicTasteSearchTerms} />
          </motion.div>
        </motion.aside>
      </div>

      {/* ─── Timeline ─── */}
      <motion.section
        initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} variants={stagger}
        className="mb-20 max-w-3xl"
      >
        <motion.h2 variants={fadeUp} className="text-2xl font-semibold text-[var(--theme-ink)] mb-6">
          {t('aboutPage.timelineTitle')}
        </motion.h2>
        <ol className="relative border-l border-[var(--theme-border-strong)] ml-2 space-y-8">
          {timeline.map((item) => (
            <motion.li key={item.title} variants={fadeUp} className="pl-6 relative">
              <span
                className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[var(--theme-accent)]"
                aria-hidden="true"
              />
              <p className="font-mono text-xs text-[var(--theme-accent)]">{item.period}</p>
              <h3 className="text-base font-semibold text-[var(--theme-ink)] mt-1">
                {item.title} <span className="font-normal text-[var(--theme-ink-muted)]">· {item.place}</span>
              </h3>
              <p className="text-sm text-[var(--theme-ink-muted)] leading-relaxed mt-1">{item.desc}</p>
            </motion.li>
          ))}
        </ol>
      </motion.section>

      {/* ─── CTA ─── */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="glass-card p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <h2 className="text-2xl font-semibold text-[var(--theme-ink)]">{t('aboutPage.ctaTitle')}</h2>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link to="/proyectos" className="btn-primary">
            {t('aboutPage.ctaProjects')} <FiArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link to="/contacto" className="btn-secondary">
            {t('aboutPage.ctaContact')}
          </Link>
        </div>
      </motion.section>
    </div>
  );
};
