import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiArrowRight, FiBookOpen, FiCheckCircle, FiCpu, FiGithub } from 'react-icons/fi';
import { SEO } from '@presentation/components/ui/SEO';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 90, damping: 18 } },
};

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

// Public class repositories on Anthony's GitHub, in the same order as teachingPage.repos.
const CLASS_REPO_URLS = [
  'https://github.com/AnthonyPilatasig/fundamentos_programacion_ISTPET_25-26',
  'https://github.com/AnthonyPilatasig/Programacion_Orienta_Objetos',
  'https://github.com/AnthonyPilatasig/ExamenPractico_POO',
];

interface Stat { value: string; label: string }
interface Period { period: string; subject: string; desc: string; tags: string[] }
interface TitledItem { title: string; desc: string }
interface Repo { name: string; desc: string }
interface Course { name: string; org: string; period: string; desc: string; tags: string[] }

const inView = { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-60px' } } as const;

export const TeachingPage: React.FC = () => {
  const { t } = useTranslation();
  const list = <T,>(key: string) => t(key, { returnObjects: true }) as unknown as T[];

  const stats = list<Stat>('teachingPage.stats');
  const periods = list<Period>('teachingPage.periods');
  const flow = list<TitledItem>('teachingPage.flow');
  const criteria = list<string>('teachingPage.evalCriteria');
  const repos = list<Repo>('teachingPage.repos');
  const course = t('teachingPage.course', { returnObjects: true }) as unknown as Course;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-28 md:pt-36 pb-24">
      <SEO title={t('teachingPage.seoTitle')} description={t('teachingPage.seoDesc')} />

      {/* ─── Header + key figures ─── */}
      <motion.header initial="hidden" animate="show" variants={stagger} className="mb-20">
        <div className="max-w-3xl">
          <motion.span variants={fadeUp} className="section-index">{t('teachingPage.badge')}</motion.span>
          <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-semibold tracking-tight text-[var(--theme-ink)]">
            {t('teachingPage.title')}
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-4 text-base md:text-lg text-[var(--theme-ink-muted)] leading-relaxed">
            {t('teachingPage.lead')}
          </motion.p>
        </div>
        <motion.dl variants={fadeUp} className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
          {stats.map((s) => (
            <div key={s.label} className="glass-card p-5">
              <dd className="text-3xl font-semibold text-[var(--theme-ink)] tracking-tight">{s.value}</dd>
              <dt className="text-xs font-mono uppercase text-[var(--theme-ink-muted)] mt-1">{s.label}</dt>
            </div>
          ))}
        </motion.dl>
      </motion.header>

      {/* ─── Subjects by term ─── */}
      <motion.section {...inView} variants={stagger} className="mb-20">
        <motion.h2 variants={fadeUp} className="text-2xl font-semibold text-[var(--theme-ink)] mb-2">
          {t('teachingPage.periodsTitle')}
        </motion.h2>
        <motion.p variants={fadeUp} className="text-sm text-[var(--theme-ink-muted)] mb-6 max-w-2xl">
          {t('teachingPage.periodsIntro')}
        </motion.p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {periods.map((p) => (
            <motion.article key={p.subject} variants={fadeUp} className="glass-card p-6 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-[var(--theme-accent)]">
                <FiBookOpen className="w-4 h-4" aria-hidden="true" />
                <span className="font-mono text-[11px] font-semibold uppercase">{p.period}</span>
              </div>
              <h3 className="text-lg font-semibold text-[var(--theme-ink)]">{p.subject}</h3>
              <p className="text-sm text-[var(--theme-ink-muted)] leading-relaxed flex-1">{p.desc}</p>
              <ul className="flex flex-wrap gap-1.5">
                {p.tags.map((tag) => <li key={tag} className="badge text-[11px]">{tag}</li>)}
              </ul>
            </motion.article>
          ))}
        </div>
      </motion.section>

      {/* ─── Continuing education: AI course ─── */}
      <motion.section {...inView} variants={fadeUp} className="mb-20">
        <h2 className="text-2xl font-semibold text-[var(--theme-ink)] mb-6">{t('teachingPage.courseTitle')}</h2>
        <article className="glass-card p-6 md:p-8">
          <div className="space-y-3">
            <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase text-[var(--theme-accent)]">
              <FiCpu className="w-4 h-4" aria-hidden="true" /> {course.period}
            </p>
            <h3 className="text-xl font-semibold text-[var(--theme-ink)]">{course.name}</h3>
            <p className="text-sm font-medium text-[var(--theme-ink)]">{course.org}</p>
            <p className="text-sm text-[var(--theme-ink-muted)] leading-relaxed max-w-3xl">{course.desc}</p>
            <ul className="flex flex-wrap gap-1.5">
              {course.tags.map((tag) => <li key={tag} className="badge text-[11px]">{tag}</li>)}
            </ul>
          </div>
        </article>
      </motion.section>

      {/* ─── A typical class ─── */}
      <motion.section {...inView} variants={stagger} className="mb-20">
        <motion.h2 variants={fadeUp} className="text-2xl font-semibold text-[var(--theme-ink)] mb-6">
          {t('teachingPage.flowTitle')}
        </motion.h2>
        <ol className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {flow.map((s, i) => (
            <motion.li key={s.title} variants={fadeUp} className="glass-card p-5 space-y-2">
              <span className="font-mono text-xs font-semibold text-[var(--theme-accent)]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="text-sm font-semibold text-[var(--theme-ink)]">{s.title}</h3>
              <p className="text-sm text-[var(--theme-ink-muted)] leading-relaxed">{s.desc}</p>
            </motion.li>
          ))}
        </ol>
      </motion.section>

      {/* ─── Evaluation ─── */}
      <motion.section {...inView} variants={stagger} className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <motion.div variants={fadeUp}>
          <h2 className="text-2xl font-semibold text-[var(--theme-ink)] mb-4">{t('teachingPage.evalTitle')}</h2>
          <p className="text-sm text-[var(--theme-ink-muted)] leading-relaxed">{t('teachingPage.evalIntro')}</p>
        </motion.div>
        <motion.ul variants={fadeUp} className="glass-card p-6 space-y-3">
          {criteria.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-[var(--theme-ink)]">
              <FiCheckCircle className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </motion.ul>
      </motion.section>

      {/* ─── Class repositories ─── */}
      <motion.section {...inView} variants={stagger} className="mb-20">
        <motion.h2 variants={fadeUp} className="text-2xl font-semibold text-[var(--theme-ink)] mb-2">
          {t('teachingPage.reposTitle')}
        </motion.h2>
        <motion.p variants={fadeUp} className="text-sm text-[var(--theme-ink-muted)] mb-6 max-w-2xl">
          {t('teachingPage.reposIntro')}
        </motion.p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {repos.map((r, i) => (
            <motion.a
              key={r.name}
              variants={fadeUp}
              href={CLASS_REPO_URLS[i]}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group p-6 flex flex-col gap-2"
            >
              <FiGithub className="w-5 h-5 text-[var(--theme-ink)]" aria-hidden="true" />
              <h3 className="text-base font-semibold text-[var(--theme-ink)] group-hover:text-[var(--theme-accent)] transition-colors">
                {r.name}
              </h3>
              <p className="text-sm text-[var(--theme-ink-muted)] leading-relaxed">{r.desc}</p>
            </motion.a>
          ))}
        </div>
      </motion.section>

      {/* ─── CTA ─── */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="glass-card p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div>
          <h2 className="text-2xl font-semibold text-[var(--theme-ink)]">{t('teachingPage.ctaTitle')}</h2>
          <p className="text-sm text-[var(--theme-ink-muted)] mt-2 max-w-xl">{t('teachingPage.ctaDesc')}</p>
        </div>
        <Link to="/contacto" className="btn-primary shrink-0">
          {t('teachingPage.ctaButton')} <FiArrowRight className="w-3.5 h-3.5" />
        </Link>
      </motion.section>
    </div>
  );
};
