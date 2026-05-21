'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  FileText, 
  Shield, 
  QrCode,
  Building2,
  MapPin,
  Calendar,
  Hash
} from 'lucide-react'

const emissionsData = [
  { source: 'Mobile Combustion', scope: 'Scope 1', tco2: '1,847.32', percentage: '64.9%' },
  { source: 'Stationary Sources', scope: 'Scope 1', tco2: '623.18', percentage: '21.9%' },
  { source: 'Electricity Usage', scope: 'Scope 2', tco2: '312.45', percentage: '11.0%' },
  { source: 'Fugitive Emissions', scope: 'Scope 1', tco2: '64.05', percentage: '2.2%' },
]

export function DocumentPreview() {
  return (
    <Card className="h-full border-slate-200 bg-white shadow-sm">
      <CardHeader className="border-b border-slate-100 pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold text-slate-800">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100">
              <FileText className="h-4 w-4 text-slate-600" />
            </div>
            Document Preview
          </CardTitle>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
              <Shield className="h-3 w-3" />
              Verified
            </span>
            <span className="text-xs text-slate-500">A4 Format</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        {/* Paper Preview Container */}
        <div className="mx-auto aspect-[1/1.414] max-h-[680px] overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
          {/* Paper Content */}
          <div className="flex h-full flex-col p-6">
            {/* Letterhead */}
            <div className="border-b-2 border-blue-900 pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-900">
                    <Building2 className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-lg font-bold text-blue-900">
                      Sistem Registri Unit Karbon
                    </h1>
                    <p className="text-xs text-slate-600">SRUK - Carbon Unit Registry System</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-slate-800">Report ID</p>
                  <p className="font-mono text-xs text-slate-600">SRUK-2026-05-00847</p>
                </div>
              </div>
            </div>

            {/* Document Title */}
            <div className="mt-4 rounded-lg bg-slate-50 p-3 text-center">
              <h2 className="text-sm font-bold uppercase tracking-wide text-slate-800">
                Monthly Carbon Emission Report
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Perpres No. 110/2025 Compliance Document
              </p>
            </div>

            {/* Meta Information */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 rounded-md bg-slate-50 px-3 py-2">
                <Calendar className="h-4 w-4 text-slate-400" />
                <div>
                  <p className="text-[10px] text-slate-500">Reporting Period</p>
                  <p className="text-xs font-medium text-slate-800">May 2026</p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-md bg-slate-50 px-3 py-2">
                <MapPin className="h-4 w-4 text-slate-400" />
                <div>
                  <p className="text-[10px] text-slate-500">Mining Site</p>
                  <p className="text-xs font-medium text-slate-800">Pit Area A - North</p>
                </div>
              </div>
            </div>

            {/* Emissions Summary Table */}
            <div className="mt-4 flex-1">
              <div className="mb-2 flex items-center gap-2">
                <Hash className="h-3 w-3 text-slate-400" />
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-700">
                  Monthly Emissions Summary
                </h3>
              </div>
              <div className="overflow-hidden rounded-lg border border-slate-200">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="px-2 py-1.5 text-left text-[10px] font-semibold uppercase text-slate-600">
                        Source
                      </th>
                      <th className="px-2 py-1.5 text-left text-[10px] font-semibold uppercase text-slate-600">
                        Scope
                      </th>
                      <th className="px-2 py-1.5 text-right text-[10px] font-semibold uppercase text-slate-600">
                        tCO2eq
                      </th>
                      <th className="px-2 py-1.5 text-right text-[10px] font-semibold uppercase text-slate-600">
                        Share
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {emissionsData.map((row, index) => (
                      <tr
                        key={index}
                        className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}
                      >
                        <td className="px-2 py-1.5 text-[10px] text-slate-800">
                          {row.source}
                        </td>
                        <td className="px-2 py-1.5">
                          <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[9px] font-medium text-blue-700">
                            {row.scope}
                          </span>
                        </td>
                        <td className="px-2 py-1.5 text-right font-mono text-[10px] font-medium text-slate-800">
                          {row.tco2}
                        </td>
                        <td className="px-2 py-1.5 text-right text-[10px] text-slate-600">
                          {row.percentage}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-slate-300 bg-blue-50">
                      <td
                        colSpan={2}
                        className="px-2 py-2 text-[10px] font-bold text-blue-900"
                      >
                        TOTAL EMISSIONS
                      </td>
                      <td className="px-2 py-2 text-right font-mono text-xs font-bold text-blue-900">
                        2,847.00
                      </td>
                      <td className="px-2 py-2 text-right text-[10px] font-medium text-blue-700">
                        100%
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Signature and QR Section */}
            <div className="mt-4 flex items-end justify-between border-t border-slate-200 pt-4">
              <div className="flex-1">
                <p className="text-[9px] font-medium uppercase text-slate-500">
                  Authorized Digital Signature
                </p>
                <div className="mt-2 h-12 w-32 rounded border border-dashed border-slate-300 bg-slate-50 p-1">
                  <div className="flex h-full items-center justify-center">
                    <svg
                      viewBox="0 0 100 30"
                      className="h-full w-full text-blue-900/60"
                    >
                      <path
                        d="M5,20 Q15,5 25,15 T45,10 Q55,25 65,15 T85,20 Q90,10 95,15"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>
                <p className="mt-1 text-[9px] text-slate-600">
                  Dr. Ahmad Wijaya, Environmental Officer
                </p>
              </div>
              <div className="text-right">
                <p className="text-[9px] font-medium uppercase text-slate-500">
                  Verification QR
                </p>
                <div className="mt-2 flex h-16 w-16 items-center justify-center rounded border border-slate-200 bg-white">
                  <QrCode className="h-12 w-12 text-slate-800" />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-4 rounded-md bg-slate-100 px-3 py-2 text-center">
              <p className="text-[9px] text-slate-600">
                Generated via <span className="font-semibold text-blue-900">CarbonLedger AI</span> - Cryptographically Signed
              </p>
              <p className="mt-0.5 font-mono text-[8px] text-slate-500">
                Hash: a3f8c2d4e6b8...9f1e2d3c4b5a | Timestamp: 2026-05-21T14:32:18Z
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
