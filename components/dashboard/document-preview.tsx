'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  FileText, 
  Shield, 
  Building2,
  MapPin,
  Calendar,
  Hash,
  Eye
} from 'lucide-react'

const emissionsData = [
  { source: 'Mobile Combustion', scope: 'Scope 1', tco2: '1,847.32', percentage: '64.9%' },
  { source: 'Stationary Sources', scope: 'Scope 1', tco2: '623.18', percentage: '21.9%' },
  { source: 'Electricity Usage', scope: 'Scope 2', tco2: '312.45', percentage: '11.0%' },
  { source: 'Fugitive Emissions', scope: 'Scope 1', tco2: '64.05', percentage: '2.2%' },
]

// Simple QR Code SVG Pattern
function QRCodeMockup() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full">
      {/* QR Code Pattern */}
      <rect x="0" y="0" width="64" height="64" fill="white" />
      
      {/* Position markers - top left */}
      <rect x="4" y="4" width="14" height="14" fill="#1e293b" />
      <rect x="6" y="6" width="10" height="10" fill="white" />
      <rect x="8" y="8" width="6" height="6" fill="#1e293b" />
      
      {/* Position marker - top right */}
      <rect x="46" y="4" width="14" height="14" fill="#1e293b" />
      <rect x="48" y="6" width="10" height="10" fill="white" />
      <rect x="50" y="8" width="6" height="6" fill="#1e293b" />
      
      {/* Position marker - bottom left */}
      <rect x="4" y="46" width="14" height="14" fill="#1e293b" />
      <rect x="6" y="48" width="10" height="10" fill="white" />
      <rect x="8" y="50" width="6" height="6" fill="#1e293b" />
      
      {/* Data modules - randomized pattern */}
      <rect x="22" y="4" width="4" height="4" fill="#1e293b" />
      <rect x="30" y="4" width="4" height="4" fill="#1e293b" />
      <rect x="38" y="4" width="4" height="4" fill="#1e293b" />
      <rect x="22" y="10" width="4" height="4" fill="#1e293b" />
      <rect x="34" y="10" width="4" height="4" fill="#1e293b" />
      
      <rect x="4" y="22" width="4" height="4" fill="#1e293b" />
      <rect x="12" y="22" width="4" height="4" fill="#1e293b" />
      <rect x="22" y="22" width="4" height="4" fill="#1e293b" />
      <rect x="30" y="22" width="4" height="4" fill="#1e293b" />
      <rect x="38" y="22" width="4" height="4" fill="#1e293b" />
      <rect x="46" y="22" width="4" height="4" fill="#1e293b" />
      <rect x="54" y="22" width="4" height="4" fill="#1e293b" />
      
      <rect x="22" y="30" width="4" height="4" fill="#1e293b" />
      <rect x="34" y="30" width="4" height="4" fill="#1e293b" />
      <rect x="46" y="30" width="4" height="4" fill="#1e293b" />
      <rect x="56" y="30" width="4" height="4" fill="#1e293b" />
      
      <rect x="4" y="38" width="4" height="4" fill="#1e293b" />
      <rect x="14" y="38" width="4" height="4" fill="#1e293b" />
      <rect x="22" y="38" width="4" height="4" fill="#1e293b" />
      <rect x="30" y="38" width="4" height="4" fill="#1e293b" />
      <rect x="42" y="38" width="4" height="4" fill="#1e293b" />
      <rect x="54" y="38" width="4" height="4" fill="#1e293b" />
      
      <rect x="22" y="46" width="4" height="4" fill="#1e293b" />
      <rect x="30" y="46" width="4" height="4" fill="#1e293b" />
      <rect x="38" y="46" width="4" height="4" fill="#1e293b" />
      <rect x="50" y="46" width="4" height="4" fill="#1e293b" />
      
      <rect x="22" y="54" width="4" height="4" fill="#1e293b" />
      <rect x="34" y="54" width="4" height="4" fill="#1e293b" />
      <rect x="46" y="54" width="4" height="4" fill="#1e293b" />
      <rect x="56" y="54" width="4" height="4" fill="#1e293b" />
    </svg>
  )
}

export function DocumentPreview() {
  return (
    <Card className="h-full border-slate-200 bg-white shadow-sm">
      <CardHeader className="border-b border-slate-100 pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold text-slate-800">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100">
              <Eye className="h-4 w-4 text-slate-600" />
            </div>
            Live SRUK Report Preview
          </CardTitle>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
              <Shield className="h-3 w-3" />
              Tamper-Proof
            </span>
            <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-500">A4 Format</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        {/* Paper Preview Container with shadow to lift from background */}
        <div className="mx-auto aspect-[1/1.414] max-h-[720px] overflow-hidden rounded-sm bg-white shadow-[0_4px_40px_rgba(0,0,0,0.12)]">
          {/* Paper Content */}
          <div className="flex h-full flex-col p-8">
            {/* Official Letterhead */}
            <div className="border-b-2 border-blue-900 pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  {/* Company Logo Placeholder */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br from-blue-900 to-blue-700 shadow-md">
                    <Building2 className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold tracking-tight text-blue-900">
                      Sistem Registri Unit Karbon
                    </h1>
                    <p className="text-xs font-medium text-slate-500">SRUK - Carbon Unit Registry System</p>
                    <p className="mt-0.5 text-[10px] text-slate-400">Ministry of Environment and Forestry</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Report ID</p>
                  <p className="font-mono text-sm font-bold text-blue-900">SRUK-2026-05-00847</p>
                  <p className="mt-1 text-[10px] text-slate-400">Classification: Official</p>
                </div>
              </div>
            </div>

            {/* Document Title */}
            <div className="mt-5 rounded-lg bg-gradient-to-r from-slate-50 to-slate-100 p-4 text-center ring-1 ring-slate-200">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-800">
                Monthly Carbon Emission Report
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Perpres No. 110/2025 Compliance Document
              </p>
            </div>

            {/* Meta Information Grid */}
            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
                <Calendar className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-[10px] font-medium uppercase text-slate-400">Reporting Period</p>
                  <p className="text-sm font-semibold text-slate-800">May 2026</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
                <MapPin className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-[10px] font-medium uppercase text-slate-400">Mining Site</p>
                  <p className="text-sm font-semibold text-slate-800">Site A - North Sector</p>
                </div>
              </div>
            </div>

            {/* Emissions Summary Table */}
            <div className="mt-5 flex-1">
              <div className="mb-3 flex items-center gap-2">
                <Hash className="h-4 w-4 text-slate-400" />
                <h3 className="text-xs font-bold uppercase tracking-wide text-slate-700">
                  Monthly Emissions Summary
                </h3>
              </div>
              <div className="overflow-hidden rounded-lg border border-slate-200">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="px-3 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
                        Emission Source
                      </th>
                      <th className="px-3 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
                        Scope
                      </th>
                      <th className="px-3 py-2 text-right text-[10px] font-bold uppercase tracking-wide text-slate-600">
                        tCO2eq
                      </th>
                      <th className="px-3 py-2 text-right text-[10px] font-bold uppercase tracking-wide text-slate-600">
                        Share
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {emissionsData.map((row, index) => (
                      <tr
                        key={index}
                        className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}
                      >
                        <td className="px-3 py-2.5 text-xs text-slate-800">
                          {row.source}
                        </td>
                        <td className="px-3 py-2.5">
                          <span className="rounded bg-blue-100 px-2 py-0.5 text-[10px] font-semibold text-blue-800">
                            {row.scope}
                          </span>
                        </td>
                        <td className="px-3 py-2.5 text-right font-mono text-xs font-semibold text-slate-800">
                          {row.tco2}
                        </td>
                        <td className="px-3 py-2.5 text-right text-xs text-slate-600">
                          {row.percentage}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-blue-900 bg-blue-50">
                      <td
                        colSpan={2}
                        className="px-3 py-2.5 text-xs font-bold text-blue-900"
                      >
                        TOTAL EMISSIONS
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono text-sm font-bold text-blue-900">
                        2,847.00
                      </td>
                      <td className="px-3 py-2.5 text-right text-xs font-semibold text-blue-700">
                        100%
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Digital Signature Section - distinct styling */}
            <div className="mt-5 flex items-end justify-between border-t border-slate-200 pt-4">
              <div className="flex-1">
                <p className="text-[9px] font-bold uppercase tracking-wide text-slate-500">
                  Authorized Digital Signature
                </p>
                <div className="mt-2 h-14 w-36 rounded border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-1.5">
                  <div className="flex h-full items-center justify-center">
                    <svg
                      viewBox="0 0 120 35"
                      className="h-full w-full text-blue-900/70"
                    >
                      <path
                        d="M5,25 Q15,5 30,18 T55,12 Q70,28 85,15 T110,22"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M10,28 L25,28"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>
                <p className="mt-1.5 text-[10px] font-medium text-slate-700">
                  Dr. Ahmad Wijaya
                </p>
                <p className="text-[9px] text-slate-500">Environmental Compliance Officer</p>
              </div>
              
              {/* QR Code and Cryptographic Hash */}
              <div className="text-right">
                <p className="text-[9px] font-bold uppercase tracking-wide text-slate-500">
                  Verification QR
                </p>
                <div className="mt-2 h-20 w-20 overflow-hidden rounded border border-slate-200 bg-white p-1">
                  <QRCodeMockup />
                </div>
                <div className="mt-2 rounded bg-slate-100 px-2 py-1">
                  <p className="text-[8px] font-medium text-slate-500">Cryptographic Signature</p>
                  <p className="font-mono text-[9px] font-bold text-slate-700">
                    Sign: 6db8a4f...2f1
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-4 rounded-md bg-gradient-to-r from-slate-100 to-slate-50 px-4 py-3 text-center ring-1 ring-slate-200">
              <p className="text-[10px] font-medium text-slate-600">
                Generated via <span className="font-bold text-blue-900">CarbonLedger AI</span> - Perpres 110/2025 Compliant
              </p>
              <p className="mt-1 font-mono text-[8px] text-slate-500">
                Hash: a3f8c2d4e6b8f1a2c3d4e5f6...9f1e2d3c4b5a | Timestamp: 2026-05-21T14:32:18Z
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
