'use client'
import { useEffect, useState } from 'react'
import { nuInAmsterdam, dagVan } from '../lib/datum'
import type { Openingstijden } from '../lib/types'
import { status, type Status } from '../lib/uren'

/** The page itself is cached, so "open now" is worked out in the visitor's browser, every half minute. */
function useNu() {
  const [nu, zet] = useState<ReturnType<typeof nuInAmsterdam> | null>(null)
  useEffect(() => {
    const tik = () => zet(nuInAmsterdam())
    tik()
    const t = setInterval(tik, 30_000)
    return () => clearInterval(t)
  }, [])
  return nu
}

export function NuOpen({ uren, rust, className = 'nu-open' }: { uren: Openingstijden; rust: string; className?: string }) {
  const nu = useNu()
  const s: Status | null = nu ? status(uren, nu) : null
  return <p className={className} data-open={s ? s.open : undefined}>{s?.tekst ?? rust}</p>
}

/** Marks today's row in the week table. */
export function Vandaag({ dag }: { dag: string }) {
  const nu = useNu()
  return nu && dagVan(nu.datum) === dag ? <span className="vandaag">vandaag</span> : null
}
