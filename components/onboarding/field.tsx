'use client'

import { useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Upload, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const checkPop = {
  initial: { scale: 0, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  exit: { scale: 0, opacity: 0 },
  transition: { type: 'spring' as const, stiffness: 500, damping: 22 },
}

/* ---------------- Question shell ---------------- */

export function QuestionShell({
  prompt,
  hint,
  error,
  errorMessage,
  children,
}: {
  prompt: string
  hint?: string
  error?: boolean
  errorMessage?: string
  children: React.ReactNode
}) {
  return (
    <fieldset className="flex flex-col gap-4">
      <legend className="flex flex-col gap-1.5">
        <span className="text-pretty text-lg font-semibold text-foreground sm:text-xl">
          {prompt}
        </span>
        {hint ? <span className="text-pretty text-sm text-muted-foreground">{hint}</span> : null}
      </legend>
      {children}
      {error && errorMessage ? (
        <p className="text-sm font-medium text-destructive">{errorMessage}</p>
      ) : null}
    </fieldset>
  )
}

/* ---------------- Text primitives ---------------- */

export function TextField({
  id,
  label,
  placeholder,
  optional,
  value,
  onChange,
  error,
  requiredMessage,
  type = 'text',
}: {
  id: string
  label?: string
  placeholder?: string
  optional?: string
  value: string
  onChange: (v: string) => void
  error?: boolean
  requiredMessage?: string
  type?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      {label ? <Label htmlFor={id} label={label} optional={optional} /> : null}
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.stopPropagation()}
        onKeyUp={(e) => e.stopPropagation()}
        aria-invalid={error || undefined}
        className={cn(
          'w-full rounded-2xl border border-border bg-secondary/40 px-5 py-3.5 text-base text-foreground shadow-sm transition-all duration-200 outline-none placeholder:text-muted-foreground/60',
          'focus:border-brand/60 focus:bg-background focus:ring-4 focus:ring-brand/15',
          error && 'border-destructive/60 focus:border-destructive/60 focus:ring-destructive/15',
        )}
      />
      {error && requiredMessage ? (
        <p className="text-sm text-destructive">{requiredMessage}</p>
      ) : null}
    </div>
  )
}

export function TextArea({
  id,
  placeholder,
  value,
  onChange,
  autoFocus,
}: {
  id: string
  placeholder?: string
  value: string
  onChange: (v: string) => void
  autoFocus?: boolean
}) {
  return (
    <textarea
      id={id}
      value={value}
      rows={4}
      autoFocus={autoFocus}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={cn(
        'w-full resize-none rounded-2xl border border-border bg-secondary/40 px-5 py-4 text-base leading-relaxed text-foreground shadow-sm transition-all duration-200 outline-none placeholder:text-muted-foreground/60',
        'focus:border-brand/60 focus:bg-background focus:ring-4 focus:ring-brand/15',
      )}
    />
  )
}

function Label({
  htmlFor,
  label,
  optional,
}: {
  htmlFor: string
  label: string
  optional?: string
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="flex items-baseline gap-2 pl-1 text-sm font-medium text-foreground"
    >
      {label}
      {optional ? (
        <span className="text-xs font-normal text-muted-foreground">{optional}</span>
      ) : null}
    </label>
  )
}

/* ---------------- Selectable option card ---------------- */

function OptionCard({
  selected,
  disabled,
  shape,
  label,
  onClick,
}: {
  selected: boolean
  disabled?: boolean
  shape: 'square' | 'circle'
  label: string
  onClick: () => void
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={cn(
        'group flex w-full items-center gap-3.5 rounded-2xl border px-5 py-4 text-left transition-colors duration-200',
        selected
          ? 'border-brand bg-brand/5 shadow-sm ring-1 ring-brand/30'
          : 'border-border bg-secondary/40 hover:border-brand/40 hover:bg-secondary',
        disabled && 'cursor-not-allowed opacity-45 hover:border-border hover:bg-secondary/40',
      )}
    >
      <span
        className={cn(
          'flex size-6 shrink-0 items-center justify-center border transition-colors duration-200',
          shape === 'circle' ? 'rounded-full' : 'rounded-md',
          selected ? 'border-brand bg-brand text-brand-foreground' : 'border-muted-foreground/40 bg-background',
        )}
      >
        <AnimatePresence>
          {selected ? (
            <motion.span key="c" {...checkPop} style={{ display: 'inline-flex' }}>
              <Check className="size-4" strokeWidth={3} />
            </motion.span>
          ) : null}
        </AnimatePresence>
      </span>
      <span
        className={cn(
          'text-base font-medium transition-colors',
          selected ? 'text-foreground' : 'text-foreground/80',
        )}
      >
        {label}
      </span>
    </motion.button>
  )
}

/* ---------------- Checkbox group (multi-select) ---------------- */

export function CheckboxGroup({
  options,
  values,
  onToggle,
  allowOther,
  otherLabel,
  otherValue,
  onOtherChange,
  otherPlaceholder,
}: {
  options: { id: string; label: string }[]
  values: string[]
  onToggle: (id: string) => void
  allowOther?: boolean
  otherLabel?: string
  otherValue?: string
  onOtherChange?: (v: string) => void
  otherPlaceholder?: string
}) {
  const otherActive = values.includes('other')
  return (
    <div className="flex flex-col gap-2.5">
      {options.map((o) => (
        <OptionCard
          key={o.id}
          shape="square"
          selected={values.includes(o.id)}
          label={o.label}
          onClick={() => onToggle(o.id)}
        />
      ))}
      {allowOther ? (
        <OtherRow
          shape="square"
          active={otherActive}
          label={otherLabel!}
          value={otherValue ?? ''}
          onToggle={() => onToggle('other')}
          onChange={onOtherChange!}
          placeholder={otherPlaceholder}
        />
      ) : null}
    </div>
  )
}

/* ---------------- Radio group (single select) ---------------- */

export function RadioGroup({
  options,
  value,
  onSelect,
  allowOther,
  otherLabel,
  otherValue,
  onOtherChange,
  otherPlaceholder,
}: {
  options: { id: string; label: string }[]
  value?: string
  onSelect: (id: string) => void
  allowOther?: boolean
  otherLabel?: string
  otherValue?: string
  onOtherChange?: (v: string) => void
  otherPlaceholder?: string
}) {
  return (
    <div className="flex flex-col gap-2.5">
      {options.map((o) => (
        <OptionCard
          key={o.id}
          shape="circle"
          selected={value === o.id}
          label={o.label}
          onClick={() => onSelect(o.id)}
        />
      ))}
      {allowOther ? (
        <OtherRow
          shape="circle"
          active={value === 'other'}
          label={otherLabel!}
          value={otherValue ?? ''}
          onToggle={() => onSelect('other')}
          onChange={onOtherChange!}
          placeholder={otherPlaceholder}
        />
      ) : null}
    </div>
  )
}

function OtherRow({
  shape,
  active,
  label,
  value,
  onToggle,
  onChange,
  placeholder,
}: {
  shape: 'square' | 'circle'
  active: boolean
  label: string
  value: string
  onToggle: () => void
  onChange: (v: string) => void
  placeholder?: string
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-0 overflow-hidden rounded-2xl border transition-all duration-200',
        active ? 'border-brand bg-brand/5 ring-1 ring-brand/30' : 'border-border bg-secondary/40',
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={active}
        className="flex items-center gap-3.5 px-5 py-4 text-left"
      >
        <span
          className={cn(
            'flex size-6 shrink-0 items-center justify-center border transition-all duration-200',
            shape === 'circle' ? 'rounded-full' : 'rounded-md',
            active ? 'border-brand bg-brand text-brand-foreground' : 'border-muted-foreground/40 bg-background',
          )}
        >
          {active ? <Check className="size-4" strokeWidth={3} /> : null}
        </span>
        <span className="text-base font-medium text-foreground/80">{label}</span>
      </button>
      <AnimatePresence initial={false}>
        {active ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            style={{ overflow: 'hidden' }}
          >
            <div className="px-5 pb-4">
              <input
                autoFocus
                value={value}
                placeholder={placeholder}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={(e) => e.stopPropagation()}
                onKeyUp={(e) => e.stopPropagation()}
                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-base text-foreground outline-none transition-all placeholder:text-muted-foreground/60 focus:border-brand/60 focus:ring-4 focus:ring-brand/15"
              />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

/* ---------------- Chip group (max N) ---------------- */

export function ChipGroup({
  options,
  values,
  max,
  onToggle,
}: {
  options: { id: string; label: string }[]
  values: string[]
  max: number
  onToggle: (id: string) => void
}) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {options.map((o) => {
        const selected = values.includes(o.id)
        const locked = !selected && values.length >= max
        return (
          <motion.button
            key={o.id}
            type="button"
            onClick={() => onToggle(o.id)}
            disabled={locked}
            aria-pressed={selected}
            whileTap={{ scale: locked ? 1 : 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors duration-200',
              selected
                ? 'border-brand bg-brand text-brand-foreground shadow-sm shadow-brand/25'
                : 'border-border bg-secondary/40 text-foreground/80 hover:border-brand/40 hover:bg-secondary',
              locked && 'cursor-not-allowed opacity-40',
            )}
          >
            <AnimatePresence initial={false}>
              {selected ? (
                <motion.span
                  key="c"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 'auto', opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  style={{ display: 'inline-flex', overflow: 'hidden' }}
                >
                  <Check className="size-4" strokeWidth={3} />
                </motion.span>
              ) : null}
            </AnimatePresence>
            {o.label}
          </motion.button>
        )
      })}
    </div>
  )
}

/* ---------------- Toggle group (on/off switches) ---------------- */

export function ToggleGroup({
  options,
  values,
  onToggle,
}: {
  options: { id: string; label: string }[]
  values: string[]
  onToggle: (id: string) => void
}) {
  return (
    <div className="flex flex-col gap-2.5">
      {options.map((o) => {
        const on = values.includes(o.id)
        return (
          <motion.button
            key={o.id}
            type="button"
            role="switch"
            aria-checked={on}
            onClick={() => onToggle(o.id)}
            whileTap={{ scale: 0.99 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className={cn(
              'flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition-colors duration-200',
              on ? 'border-brand/50 bg-brand/5' : 'border-border bg-secondary/40 hover:bg-secondary',
            )}
          >
            <span className="text-base font-medium text-foreground">{o.label}</span>
            <span
              className={cn(
                'relative flex h-6 w-11 shrink-0 items-center rounded-full px-0.5 transition-colors duration-200',
                on ? 'justify-end bg-brand' : 'justify-start bg-muted-foreground/30',
              )}
            >
              <motion.span
                layout
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="size-5 rounded-full bg-background shadow"
              />
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}

/* ---------------- Golden circle (two inputs) ---------------- */

export function GoldenCircle({
  prefix1,
  ph1,
  value1,
  onChange1,
  prefix2,
  ph2,
  value2,
  onChange2,
  error,
  errorMessage,
}: {
  prefix1: string
  ph1: string
  value1: string
  onChange1: (v: string) => void
  prefix2: string
  ph2: string
  value2: string
  onChange2: (v: string) => void
  error?: boolean
  errorMessage?: string
}) {
  return (
    <div className="flex flex-col gap-3">
      <GoldenRow prefix={prefix1} placeholder={ph1} value={value1} onChange={onChange1} />
      <GoldenRow prefix={prefix2} placeholder={ph2} value={value2} onChange={onChange2} />
      {error && errorMessage ? (
        <p className="text-sm font-medium text-destructive">{errorMessage}</p>
      ) : null}
    </div>
  )
}

function GoldenRow({
  prefix,
  placeholder,
  value,
  onChange,
}: {
  prefix: string
  placeholder: string
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div className="rounded-2xl border border-border bg-secondary/40 p-4">
      <p className="mb-1.5 pl-1 text-sm font-medium text-brand">{prefix}</p>
      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.stopPropagation()}
        onKeyUp={(e) => e.stopPropagation()}
        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground outline-none transition-all placeholder:text-muted-foreground/60 focus:border-brand/60 focus:ring-4 focus:ring-brand/15"
      />
    </div>
  )
}

/* ---------------- File upload ---------------- */

export function FileUpload({
  buttonLabel,
  hint,
  fileName,
  onFile,
  onClear,
  error,
  errorMessage,
}: {
  buttonLabel: string
  hint?: string
  fileName?: string
  onFile: (name: string) => void
  onClear: () => void
  error?: boolean
  errorMessage?: string
}) {
  const inputRef = useRef<HTMLInputElement>(null)

  if (fileName) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-brand/40 bg-brand/5 px-5 py-4">
        <span className="flex items-center gap-2.5 truncate text-base font-medium text-foreground">
          <Check className="size-5 shrink-0 text-brand" strokeWidth={2.5} />
          <span className="truncate">{fileName}</span>
        </span>
        <button
          type="button"
          onClick={onClear}
          className="shrink-0 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Remove file"
        >
          <X className="size-4" />
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className={cn(
          'flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-colors',
          error
            ? 'border-destructive/50 bg-destructive/5'
            : 'border-border bg-secondary/40 hover:border-brand/50 hover:bg-secondary',
        )}
      >
        <span className="flex size-11 items-center justify-center rounded-full bg-brand/10 text-brand">
          <Upload className="size-5" />
        </span>
        <span className="text-base font-medium text-foreground">{buttonLabel}</span>
        {hint ? <span className="text-sm text-muted-foreground">{hint}</span> : null}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept=".png,.jpg,.jpeg,.svg,image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0]
          if (f) onFile(f.name)
        }}
      />
      {error && errorMessage ? (
        <p className="text-sm font-medium text-destructive">{errorMessage}</p>
      ) : null}
    </div>
  )
}
