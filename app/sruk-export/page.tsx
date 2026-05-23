'use client'

import { useState, useEffect } from 'react'
import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { ReportParameters } from '@/components/dashboard/report-parameters'
import { DocumentPreview } from '@/components/dashboard/document-preview'
import { DigitalSignatureBanner } from '@/components/dashboard/digital-signature-banner'
import { 
  FileOutput, 
  Shield, 
  CheckCircle2,
  Clock,
  Building2,
  X
} from 'lucide-react'

function ToastNotification({ 
  show, 
  onClose 
}: { 
  show: boolean
  onClose: () => void 
}) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 5000)
      return () => clearTimeout(timer)
    }
  }, [show, onClose])

  if (!show) return null

  return (
    <div className="fixed bottom-6 left-72 z-50 animate-in slide-in-from-bottom-4 fade-in duration-300">
      <div className="flex items-center gap-3 rounded-lg border border-emerald-200 bg-white px-4 py-3 shadow-lg">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-800">SRUK Report Successfully Generated</p>
          <p className="text-xs text-slate-500">Cryptographically signed and ready for download</p>
        </div>
        <button 
          onClick={onClose}
          className="ml-4 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

export default function SRUKExportPage() {
  const [showToast, setShowToast] = useState(false)

  const handleExportSuccess = () => {
    setShowToast(true)
  }

  return (
    <DashboardLayout>
      {/* Main Content - Light Mode Override */}
      <main className="flex-1 bg-slate-50">
        {/* Header */}
        <header className="border-b border-slate-200 bg-white px-8 py-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-900">
                  <FileOutput className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">
                    SRUK Regulatory Compliance & Export
                  </h1>
                  <p className="mt-0.5 text-sm text-slate-500">
                    Generate compliant carbon emission reports for regulatory submission
                  </p>
                </div>
              </div>
            </div>

            {/* Status Indicators */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
                <Clock className="h-4 w-4 text-slate-400" />
                <div>
                  <p className="text-[10px] font-medium uppercase text-slate-400">Last Export</p>
                  <p className="text-xs font-medium text-slate-700">May 15, 2026</p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <div>
                  <p className="text-[10px] font-medium uppercase text-emerald-600">Status</p>
                  <p className="text-xs font-medium text-emerald-700">Compliance Ready</p>
                </div>
              </div>
            </div>
          </div>

          {/* Regulatory Info Banner */}
          <div className="mt-6 flex items-center justify-between rounded-lg border border-blue-100 bg-blue-50 px-4 py-3">
            <div className="flex items-center gap-3">
              <Building2 className="h-5 w-5 text-blue-700" />
              <div>
                <p className="text-sm font-medium text-blue-900">
                  KLHK Regulatory Framework
                </p>
                <p className="text-xs text-blue-700">
                  Kementerian Lingkungan Hidup dan Kehutanan - Carbon Reporting Standards
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-1 text-xs font-medium text-blue-800">
                <Shield className="h-3 w-3" />
                Perpres 110/2025
              </span>
              <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-800">
                <CheckCircle2 className="h-3 w-3" />
                NDC Aligned
              </span>
            </div>
          </div>
        </header>

        {/* Two Column Layout */}
        <div className="grid h-[calc(100vh-180px)] grid-cols-[400px_1fr] gap-6 p-6">
          {/* Left Column - Export Controls */}
          <div className="overflow-y-auto pr-2">
            <ReportParameters onExportSuccess={handleExportSuccess} />
          </div>

          {/* Right Column - Document Preview */}
          <div className="flex flex-col gap-4 overflow-hidden">
            <div className="flex-1 overflow-auto">
              <DocumentPreview />
            </div>
            <DigitalSignatureBanner />
          </div>
        </div>
      </main>

      {/* Toast Notification */}
      <ToastNotification 
        show={showToast} 
        onClose={() => setShowToast(false)} 
      />
    </DashboardLayout>
  )
}
