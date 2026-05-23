"use client"

import { Copy, CheckCircle2, Lock } from "lucide-react"
import { useState } from "react"

export function DigitalSignatureBanner() {
  const [copied, setCopied] = useState(false)

  const hashValue = "9f83a4c1e2b7d4f5a1c3e8b9d2f4a5c7e9b1d3f5"

  const handleCopy = () => {
    navigator.clipboard.writeText(hashValue)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="mt-6 rounded-lg border border-emerald-200/30 bg-gradient-to-r from-emerald-50 to-emerald-50/50 p-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-100">
            <Lock className="size-5 text-emerald-700" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold text-emerald-900">
                Digital Signature Hash
              </p>
              <div className="flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5">
                <CheckCircle2 className="size-3 text-emerald-600" />
                <span className="text-xs font-medium text-emerald-600">
                  Verified
                </span>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <p className="font-mono text-xs text-emerald-800">
                SHA-256: {hashValue}...
              </p>
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-100/50 transition-colors"
                title="Copy to clipboard"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="size-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <p className="mt-2 text-xs text-emerald-700">
              Verified by <span className="font-semibold">CarbonLedger AI</span> • Cryptographically signed and tamper-proof
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
