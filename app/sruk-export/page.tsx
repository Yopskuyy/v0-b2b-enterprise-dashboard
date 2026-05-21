import { Sidebar } from '@/components/dashboard/sidebar'
import { ReportParameters } from '@/components/dashboard/report-parameters'
import { DocumentPreview } from '@/components/dashboard/document-preview'
import { 
  FileOutput, 
  Shield, 
  CheckCircle2,
  Clock,
  Building2
} from 'lucide-react'

export default function SRUKExportPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      {/* Main Content - Light Mode Override */}
      <main className="ml-64 flex-1 bg-slate-50">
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
                    Emission Audit Trail
                  </h1>
                  <p className="mt-0.5 text-sm text-slate-500">
                    Cryptographically secured logs for regulatory compliance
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
            <ReportParameters />
          </div>

          {/* Right Column - Document Preview */}
          <div className="overflow-hidden">
            <DocumentPreview />
          </div>
        </div>
      </main>
    </div>
  )
}
