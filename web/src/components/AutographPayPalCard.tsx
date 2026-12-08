'use client'

import * as React from 'react'
import Image from 'next/image'
import { PenTool } from 'lucide-react'
import { portraitUrl } from '@/data/portfolio'

const HOSTED_BUTTON_ID = 'TTTNJB35Q3B9W'
const PAYPAL_PAYMENT_URL = `https://www.paypal.com/ncp/payment/${HOSTED_BUTTON_ID}`

declare global {
  interface Window {
    paypal?: {
      HostedButtons?: (opts: { hostedButtonId: string }) => {
        render: (selector: string) => Promise<void> | void
      }
    }
  }
}

export function AutographPayPalCard() {
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID?.trim() || ''
  const [sdkReady, setSdkReady] = React.useState(false)
  const containerId = `paypal-container-${HOSTED_BUTTON_ID}`

  React.useEffect(() => {
    if (!clientId) return

    let cancelled = false
    const renderHosted = () => {
      if (cancelled || !window.paypal?.HostedButtons) return
      const el = document.getElementById(containerId)
      if (!el) return
      el.innerHTML = ''
      window.paypal.HostedButtons({ hostedButtonId: HOSTED_BUTTON_ID }).render(`#${containerId}`)
      setSdkReady(true)
    }

    if (window.paypal?.HostedButtons) {
      renderHosted()
      return () => {
        cancelled = true
      }
    }

    const existing = document.querySelector<HTMLScriptElement>('script[data-paypal-hosted="true"]')
    if (existing) {
      existing.addEventListener('load', renderHosted)
      return () => {
        cancelled = true
        existing.removeEventListener('load', renderHosted)
      }
    }

    const script = document.createElement('script')
    script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(clientId)}&components=hosted-buttons&enable-funding=venmo&currency=USD`
    script.crossOrigin = 'anonymous'
    script.async = true
    script.dataset.paypalHosted = 'true'
    script.addEventListener('load', renderHosted)
    document.head.appendChild(script)

    return () => {
      cancelled = true
      script.removeEventListener('load', renderHosted)
    }
  }, [clientId, containerId])

  return (
    <div className="mt-8 border border-hairline bg-white p-6 sm:p-7">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        {/* Signed Portrait Preview */}
        <div className="relative h-32 w-24 shrink-0 overflow-hidden border border-hairline bg-paper sm:h-36 sm:w-28">
          <Image
            src={portraitUrl('image1.jpg')}
            alt="Mizuo Peck Autographed Portrait"
            fill
            sizes="112px"
            className="object-cover object-top"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.22em] text-vermilion uppercase">
            <PenTool className="h-3.5 w-3.5" />
            <span>Official Autographed Portrait</span>
          </div>
          <h2 className="mt-1.5 font-serif text-2xl text-ink">Order a Signed Photo</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate">
            Order an autographed photo mailed directly to you. Please include your full name,
            mailing address, and any personalization note during checkout (or send a follow-up
            message below).
          </p>

          {/* Optional inline PayPal Stacked Buttons SDK mount when full client ID is configured */}
          {clientId && <div id={containerId} className="mt-4 max-w-xs" />}

          {/* Official PayPal Hosted Payment Link Form (works immediately with Hosted Button ID TTTNJB35Q3B9W) */}
          {(!clientId || !sdkReady) && (
            <form
              action={PAYPAL_PAYMENT_URL}
              method="post"
              target="_blank"
              className="mt-4 inline-flex flex-col items-start gap-2.5"
            >
              <button
                type="submit"
                className="inline-flex h-11 min-w-[210px] cursor-pointer items-center justify-center rounded border-0 bg-[#FFD140] px-7 font-sans text-sm font-bold tracking-wide text-[#000000] transition-colors hover:bg-[#f2c433]"
              >
                Buy Now
              </button>
              <div className="flex flex-wrap items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://www.paypalobjects.com/images/Debit_Credit_APM.svg"
                  alt="PayPal, Debit and Credit Cards"
                  className="h-5 w-auto"
                />
                <span className="inline-flex items-center gap-1.5 text-[11px] text-slate">
                  Powered by
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://www.paypalobjects.com/paypal-ui/logos/svg/paypal-wordmark-color.svg"
                    alt="PayPal"
                    className="h-3.5 w-auto"
                  />
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
