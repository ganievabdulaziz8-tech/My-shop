'use client'

import { openConsultation, type ConsultPrefill } from './consultation-modal'

type Props = {
  className?: string
  children: React.ReactNode
  prefill?: ConsultPrefill
}

export function ConsultTrigger({ className, children, prefill }: Props) {
  return (
    <button
      type="button"
      onClick={() => openConsultation(prefill)}
      className={className}
    >
      {children}
    </button>
  )
}
