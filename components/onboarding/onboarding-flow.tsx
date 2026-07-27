'use client'

import type { Variants } from 'framer-motion'
import { useCallback, useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { ArrowLeft, ArrowRight, CalendarCheck, CalendarClock, Check, Loader2, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { dictionaries, phases, type Locale, type Question } from '@/lib/i18n'
import { LanguageSwitcher } from './language-switcher'
import { PhaseAnimation } from './phase-animation'
import {
  CheckboxGroup,
  ChipGroup,
  FileUpload,
  GoldenCircle,
  QuestionShell,
  RadioGroup,
  TextArea,
  TextField,
  ToggleGroup,
} from './field'

const TOTAL = phases.length
const OPTIONAL_FIELDS = new Set(['address'])
const BOOKING_URL = 'https://calendar.app.google/3oMsYfL2PjZJeU669'

type Screen = 'intro' | 'form' | 'schedule' | 'success'
type Values = Record<string, string | string[]>
type Errors = Record<string, string>

export function OnboardingFlow() {
  const [locale, setLocale] = useState<Locale>('es')
  const [screen, setScreen] = useState<Screen>('intro')
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [values, setValues] = useState<Values>({})
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)

  const t = dictionaries[locale]
  const phase = phases[phaseIndex]

  // Reset scroll to the top whenever the screen or phase changes so the
  // title is always visible at the start of each step.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [phaseIndex, screen])

  const progress = useMemo(() => {
    if (screen === 'intro') return 0
    if (screen === 'schedule' || screen === 'success') return 1
    return (phaseIndex + 1) / TOTAL
  }, [screen, phaseIndex])

  const str = (key: string) => (values[key] as string) ?? ''
  const arr = (key: string) => (values[key] as string[]) ?? []

  const setStr = useCallback((key: string, value: string) => {
    setValues((v) => ({ ...v, [key]: value }))
    setErrors((e) => (e[key] ? { ...e, [key]: '' } : e))
  }, [])

  const toggleIn = useCallback((key: string, id: string, max?: number) => {
    setValues((v) => {
      const current = (v[key] as string[]) ?? []
      const has = current.includes(id)
      if (!has && max && current.length >= max) return v
      return { ...v, [key]: has ? current.filter((x) => x !== id) : [...current, id] }
    })
    setErrors((e) => (e[key] ? { ...e, [key]: '' } : e))
  }, [])

  const selectRadio = useCallback((key: string, id: string) => {
    setValues((v) => ({ ...v, [key]: id }))
    setErrors((e) => (e[key] ? { ...e, [key]: '' } : e))
  }, [])

  const validatePhase = useCallback((): boolean => {
    const e: Errors = {}
    for (const q of phase.questions) {
      switch (q.type) {
        case 'checkbox': {
          const sel = arr(q.id)
          if (sel.length === 0) e[q.id] = t.errors.pickOne
          else if (sel.includes('other') && !str(`${q.id}Other`).trim()) e[q.id] = t.errors.other
          break
        }
        case 'radio': {
          const v = str(q.id)
          if (!v) e[q.id] = t.errors.pickOne
          else if (v === 'other' && !str(`${q.id}Other`).trim()) e[q.id] = t.errors.other
          break
        }
        case 'chips': {
          if (arr(q.id).length === 0) e[q.id] = t.errors.pickOne
          break
        }
        case 'golden': {
          if (!str('goldenPurpose').trim() || !str('goldenDiff').trim())
            e.golden = t.errors.required
          break
        }
        case 'area': {
          if (!str(q.id).trim()) e[q.id] = t.errors.required
          break
        }
        case 'file': {
          if (!str('imagen')) e.logo = t.errors.required
          break
        }
        case 'group': {
          if (!q.optional)
            for (const f of q.fields)
              if (!OPTIONAL_FIELDS.has(f) && !str(f).trim()) e[f] = t.errors.required
          break
        }
      }
    }
    setErrors(e)
    return Object.values(e).every((v) => !v)
  }, [phase, values, t])

  const celebrate = useCallback(() => {
    const end = Date.now() + 1000
    const colors = ['#2f6fd6', '#f47b1f', '#ffffff']
      ; (function frame() {
        confetti({ particleCount: 4, angle: 60, spread: 60, origin: { x: 0 }, colors })
        confetti({ particleCount: 4, angle: 120, spread: 60, origin: { x: 1 }, colors })
        if (Date.now() < end) requestAnimationFrame(frame)
      })()
    confetti({ particleCount: 140, spread: 90, origin: { y: 0.6 }, colors })
  }, [])

  const handleSubmit = useCallback(async () => {
    setSubmitting(true)
    try {
      await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, locale }),
      })
    } catch (err) {
      console.log('[v0] submit error:', err)
    } finally {
      setSubmitting(false)
      setScreen('schedule')
    }
  }, [values, locale])

  const finishScheduling = useCallback(() => {
    setScreen('success')
    setTimeout(celebrate, 250)
  }, [celebrate])

  const goNext = useCallback(() => {
    if (!validatePhase()) return
    setDirection(1)
    if (phaseIndex < TOTAL - 1) setPhaseIndex((p) => p + 1)
    else void handleSubmit()
  }, [validatePhase, phaseIndex, handleSubmit])

  const goBack = useCallback(() => {
    setDirection(-1)
    if (phaseIndex === 0) setScreen('intro')
    else setPhaseIndex((p) => p - 1)
  }, [phaseIndex])

  const restart = useCallback(() => {
    setValues({})
    setErrors({})
    setPhaseIndex(0)
    setDirection(1)
    setScreen('intro')
  }, [])

  const renderQuestion = (q: Question) => {
    const copy = t.q[q.id]
    switch (q.type) {
      case 'checkbox':
        return (
          <QuestionShell key={q.id} prompt={copy.prompt} error={!!errors[q.id]} errorMessage={errors[q.id]}>
            <CheckboxGroup
              options={q.options.map((id) => ({ id, label: t.opt[q.id][id] }))}
              values={arr(q.id)}
              onToggle={(id) => toggleIn(q.id, id)}
              allowOther={q.allowOther}
              otherLabel={t.otherLabel}
              otherValue={str(`${q.id}Other`)}
              onOtherChange={(v) => setStr(`${q.id}Other`, v)}
              otherPlaceholder={copy.otherPlaceholder}
            />
          </QuestionShell>
        )
      case 'radio':
        return (
          <QuestionShell key={q.id} prompt={copy.prompt} error={!!errors[q.id]} errorMessage={errors[q.id]}>
            <RadioGroup
              options={q.options.map((id) => ({ id, label: t.opt[q.id][id] }))}
              value={str(q.id)}
              onSelect={(id) => selectRadio(q.id, id)}
              allowOther={q.allowOther}
              otherLabel={t.otherLabel}
              otherValue={str(`${q.id}Other`)}
              onOtherChange={(v) => setStr(`${q.id}Other`, v)}
              otherPlaceholder={copy.otherPlaceholder}
            />
          </QuestionShell>
        )
      case 'chips':
        return (
          <QuestionShell key={q.id} prompt={copy.prompt} hint={copy.hint} error={!!errors[q.id]} errorMessage={errors[q.id]}>
            <ChipGroup
              options={q.options.map((id) => ({ id, label: t.opt[q.id][id] }))}
              values={arr(q.id)}
              max={q.max}
              onToggle={(id) => toggleIn(q.id, id, q.max)}
            />
          </QuestionShell>
        )
      case 'toggles':
        return (
          <QuestionShell key={q.id} prompt={copy.prompt}>
            <ToggleGroup
              options={q.options.map((id) => ({ id, label: t.opt[q.id][id] }))}
              values={arr(q.id)}
              onToggle={(id) => toggleIn(q.id, id)}
            />
          </QuestionShell>
        )
      case 'golden':
        return (
          <QuestionShell key={q.id} prompt={copy.prompt}>
            <GoldenCircle
              prefix1={copy.prefix1!}
              ph1={copy.ph1!}
              value1={str('goldenPurpose')}
              onChange1={(v) => setStr('goldenPurpose', v)}
              prefix2={copy.prefix2!}
              ph2={copy.ph2!}
              value2={str('goldenDiff')}
              onChange2={(v) => setStr('goldenDiff', v)}
              error={!!errors.golden}
              errorMessage={errors.golden}
            />
          </QuestionShell>
        )
      case 'area':
        return (
          <QuestionShell key={q.id} prompt={copy.prompt} hint={copy.hint} error={!!errors[q.id]} errorMessage={errors[q.id]}>
            <TextArea id={q.id} placeholder={copy.placeholder} value={str(q.id)} onChange={(v) => setStr(q.id, v)} />
          </QuestionShell>
        )
      case 'file':
        return (
          <QuestionShell key={q.id} prompt={copy.prompt}>
            <FileUpload
              buttonLabel={copy.button!}
              hint={copy.hint}
              fileName={str('imagen')}
              onFile={(name) => setStr('imagen', name)}
              onClear={() => setStr('imagen', '')}
              error={!!errors.logo}
              errorMessage={errors.logo}
            />
          </QuestionShell>
        )
      case 'group':
        return (
          <QuestionShell key={q.id} prompt={copy.prompt} hint={copy.hint}>
            <div className="flex flex-col gap-3.5">
              {q.fields.map((f) => (
                <TextField
                  key={f}
                  id={f}
                  label={t.q[f].prompt}
                  optional={q.optional || OPTIONAL_FIELDS.has(f) ? t.optional : undefined}
                  placeholder={t.q[f].placeholder}
                  value={str(f)}
                  onChange={(v) => setStr(f, v)}
                  error={!!errors[f]}
                  requiredMessage={errors[f]}
                />
              ))}
            </div>
          </QuestionShell>
        )
    }
  }

  return (
    <div className="grain relative flex min-h-dvh flex-col bg-background">
      <div aria-hidden className="aurora pointer-events-none fixed inset-0 -z-10" />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(120%_120%_at_50%_0%,transparent_55%,color-mix(in_oklch,var(--background)_100%,transparent)_100%)]"
      />
      <header className="sticky top-0 z-40 border-b border-border/50 bg-background/70 backdrop-blur-2xl backdrop-saturate-150">
        <div className="mx-auto flex w-full max-w-2xl items-center justify-between px-5 py-3.5 sm:px-8">
          <Image src="/logo-bt.png" alt="Better Technologies" width={128} height={64} priority className="h-8 w-auto" />
          <LanguageSwitcher locale={locale} onChange={setLocale} />
        </div>
        <div className="relative h-1 w-full overflow-hidden bg-secondary">
          <motion.div
            className="progress-sheen relative h-full overflow-hidden rounded-r-full bg-gradient-to-r from-brand to-accent-orange"
            initial={false}
            animate={{ width: `${progress * 100}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 22 }}
          />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-5 py-8 sm:px-8 sm:py-12">
        <AnimatePresence mode="wait" custom={direction}>
          {screen === 'intro' ? (
            <Intro key="intro" t={t} onBegin={() => setScreen('form')} />
          ) : screen === 'schedule' ? (
            <Schedule
              key="schedule"
              t={t}
              onConfirm={finishScheduling}
              onBack={() => {
                setDirection(-1)
                setScreen('form')
              }}
            />
          ) : screen === 'success' ? (
            <Success key="success" t={t} onRestart={restart} />
          ) : (
            <motion.div
              key={phaseIndex}
              custom={direction}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-1 flex-col"
            >
              <motion.div variants={revealContainer} initial="hidden" animate="show" className="flex flex-1 flex-col">
                <motion.div variants={revealItem}>
                  <PhaseAnimation anim={phase.anim} />
                </motion.div>
                <motion.p
                  variants={revealItem}
                  className="mt-5 text-sm font-medium tracking-wide text-brand"
                >
                  {t.phaseOf(phaseIndex + 1, TOTAL)} · {t.phases[phase.id].label}
                </motion.p>
                <motion.h1
                  variants={revealItem}
                  className="mt-1.5 text-pretty bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-3xl font-semibold tracking-tight text-transparent sm:text-4xl"
                >
                  {t.phases[phase.id].title}
                </motion.h1>
                {t.phases[phase.id].subtitle ? (
                  <motion.p
                    variants={revealItem}
                    className="mt-2.5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
                  >
                    {t.phases[phase.id].subtitle}
                  </motion.p>
                ) : null}

                <div className="mt-9 flex flex-col gap-9">
                  {phase.questions.map((q) => (
                    <motion.div key={q.id} variants={revealItem}>
                      {renderQuestion(q)}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {screen === 'form' ? (
          <div className="mt-10 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={goBack}
              disabled={submitting}
              className="inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-3 text-base font-medium text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40"
            >
              <ArrowLeft className="size-4" />
              {t.nav.back}
            </button>

            <PrimaryButton onClick={goNext} disabled={submitting} wide={phaseIndex === TOTAL - 1}>
              {phaseIndex === TOTAL - 1 ? (
                submitting ? (
                  <>
                    <Loader2 className="size-5 animate-spin" />
                    {t.nav.submitting}
                  </>
                ) : (
                  <span className="text-balance text-center">{t.nav.submit}</span>
                )
              ) : (
                <>
                  {t.nav.next}
                  <ArrowRight className="size-5" />
                </>
              )}
            </PrimaryButton>
          </div>
        ) : null}
      </main>
    </div>
  )
}

const stepVariants: Variants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? 40 : -40,
    filter: 'blur(4px)',
  }),
  center: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? -40 : 40,
    filter: 'blur(4px)',
  }),
}

const revealContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } },
}

const revealItem: Variants = {
  hidden: { opacity: 0, y: 14, filter: 'blur(3px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.5,
      ease: 'easeOut'
    },
  },
}

function PrimaryButton({
  children,
  onClick,
  disabled,
  wide,
}: {
  children: React.ReactNode
  onClick: () => void
  disabled?: boolean
  wide?: boolean
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={cn(
        'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-brand px-7 py-4 text-base font-semibold text-brand-foreground shadow-lg shadow-brand/30 transition-shadow',
        'hover:shadow-xl hover:shadow-brand/35 disabled:cursor-not-allowed disabled:opacity-70 disabled:shadow-none',
        wide && 'flex-1',
      )}
    >
      <span
        aria-hidden
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative inline-flex items-center justify-center gap-2">{children}</span>
    </motion.button>
  )
}

function Intro({ t, onBegin }: { t: (typeof dictionaries)[Locale]; onBegin: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-1 flex-col items-center justify-center py-10 text-center"
    >
      <motion.div
        initial={{ scale: 0, rotate: -30, y: 10 }}
        animate={{ scale: 1, rotate: 0, y: 0 }}
        transition={{ delay: 0.1, type: 'spring', stiffness: 180, damping: 14 }}
        className="relative mb-8 flex size-16 items-center justify-center rounded-3xl bg-brand text-brand-foreground shadow-xl shadow-brand/40"
      >
        <span aria-hidden className="absolute -inset-4 -z-10 rounded-full bg-brand/25 blur-2xl" />
        <motion.span
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ display: 'inline-flex' }}
        >
          <Sparkles className="size-8" />
        </motion.span>
      </motion.div>
      <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 px-4 py-1.5 text-sm font-medium text-muted-foreground shadow-sm backdrop-blur-sm">
        <Sparkles className="size-4 text-accent-orange" />
        {t.intro.badge}
      </span>
      <h1 className="mt-7 max-w-2xl text-balance bg-gradient-to-br from-foreground via-foreground to-brand/80 bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl">
        {t.intro.title}
      </h1>
      <p className="mt-5 max-w-xl text-balance text-lg leading-relaxed text-muted-foreground">
        {t.intro.subtitle}
      </p>
      <div className="mt-10">
        <PrimaryButton onClick={onBegin}>
          {t.intro.begin}
          <ArrowRight className="size-5" />
        </PrimaryButton>
      </div>
    </motion.div>
  )
}

function Schedule({
  t,
  onConfirm,
  onBack,
}: {
  t: (typeof dictionaries)[Locale]
  onConfirm: () => void
  onBack: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-1 flex-col"
    >
      <motion.div variants={revealContainer} initial="hidden" animate="show" className="flex flex-1 flex-col">
        <motion.div variants={revealItem} className="flex flex-col items-center text-center">
          <div className="relative mb-6 flex size-16 items-center justify-center rounded-3xl bg-brand text-brand-foreground shadow-xl shadow-brand/40">
            <span aria-hidden className="absolute -inset-4 -z-10 rounded-full bg-brand/25 blur-2xl" />
            <CalendarClock className="size-8" />
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 px-4 py-1.5 text-sm font-medium text-muted-foreground shadow-sm backdrop-blur-sm">
            <Sparkles className="size-4 text-accent-orange" />
            {t.schedule.badge}
          </span>
          <h1 className="mt-6 max-w-xl text-balance bg-gradient-to-br from-foreground via-foreground to-brand/80 bg-clip-text text-3xl font-semibold tracking-tight text-transparent sm:text-4xl">
            {t.schedule.title}
          </h1>
          <p className="mt-3 max-w-xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t.schedule.subtitle}
          </p>
        </motion.div>

        <motion.div
          variants={revealItem}
          className="mt-8 flex flex-col gap-3 rounded-3xl border border-border/70 bg-card p-6 shadow-lg shadow-brand/5"
        >
          <p className="flex items-center gap-2.5 text-sm font-medium text-foreground/80">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-semibold text-brand-foreground">
              1
            </span>
            {t.schedule.step1}
          </p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-2xl border border-brand/30 bg-brand/5 px-6 py-5 text-base font-semibold text-brand transition-colors hover:bg-brand/10"
          >
            <span
              aria-hidden
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-brand/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
            <CalendarClock className="size-5" />
            {t.schedule.open}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </motion.div>

        <motion.div variants={revealItem} className="mt-6 flex flex-col gap-4">
          <p className="flex items-center gap-2.5 text-sm font-medium text-foreground/80">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-semibold text-brand-foreground">
              2
            </span>
            {t.schedule.step2}
          </p>
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-3 text-base font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              {t.schedule.back}
            </button>
            <PrimaryButton onClick={onConfirm} wide>
              <CalendarCheck className="size-5" />
              {t.schedule.confirm}
            </PrimaryButton>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

function Success({ t, onRestart }: { t: (typeof dictionaries)[Locale]; onRestart: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-1 flex-col items-center justify-center py-10 text-center"
    >
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.15, type: 'spring', stiffness: 200, damping: 15 }}
        className="relative flex size-20 items-center justify-center rounded-full bg-brand text-brand-foreground shadow-xl shadow-brand/40"
      >
        <span aria-hidden className="absolute -inset-5 -z-10 rounded-full bg-brand/25 blur-2xl" />
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full border-2 border-brand/40"
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 1.6, opacity: 0 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
        />
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.35, type: 'spring', stiffness: 300, damping: 14 }}
          style={{ display: 'inline-flex' }}
        >
          <Check className="size-10" strokeWidth={2.5} />
        </motion.span>
      </motion.div>
      <h1 className="mt-8 text-balance bg-gradient-to-br from-foreground via-foreground to-brand/80 bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl">
        {t.success.title}
      </h1>
      <p className="mt-4 max-w-md text-balance text-lg leading-relaxed text-muted-foreground">
        {t.success.body}
      </p>
      <button
        type="button"
        onClick={onRestart}
        className="mt-9 text-base font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        {t.success.restart}
      </button>
    </motion.div>
  )
}
