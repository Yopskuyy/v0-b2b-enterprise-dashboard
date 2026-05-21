'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { 
  FileText, 
  Code, 
  Calendar, 
  MapPin, 
  Truck,
  CheckCircle2,
  Loader2,
  Check
} from 'lucide-react'

const complianceItems = [
  { id: 'data-integrity', label: 'Data Integrity Verified via SHA-256', delay: 0 },
  { id: 'scope-1', label: 'Scope 1 Emissions Calculated', delay: 200 },
  { id: 'gps-mapping', label: 'GPS Coordinate Mapping Included', delay: 400 },
]

function AnimatedCheckmark({ delay }: { delay: number }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  return (
    <div className={`relative flex h-5 w-5 items-center justify-center transition-all duration-500 ${isVisible ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
      <div className="absolute inset-0 rounded-full bg-emerald-500" />
      <Check className="relative h-3 w-3 text-white" strokeWidth={3} />
      {isVisible && (
        <div className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-75" style={{ animationDuration: '1.5s', animationIterationCount: '1' }} />
      )}
    </div>
  )
}

interface ReportParametersProps {
  onExportSuccess?: () => void
}

export function ReportParameters({ onExportSuccess }: ReportParametersProps) {
  const [period, setPeriod] = useState('may-2026')
  const [pitArea, setPitArea] = useState('pit-a')
  const [fleet, setFleet] = useState('all')
  const [isExportingPdf, setIsExportingPdf] = useState(false)
  const [isExportingJson, setIsExportingJson] = useState(false)

  const handleExportPdf = () => {
    setIsExportingPdf(true)
    setTimeout(() => {
      setIsExportingPdf(false)
      onExportSuccess?.()
    }, 2500)
  }

  const handleExportJson = () => {
    setIsExportingJson(true)
    setTimeout(() => setIsExportingJson(false), 2000)
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Report Parameters Card */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold text-slate-800">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50">
              <FileText className="h-4 w-4 text-blue-600" />
            </div>
            Report Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Reporting Period */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <Calendar className="h-4 w-4 text-slate-400" />
              Reporting Period
            </label>
            <Select value={period} onValueChange={setPeriod}>
              <SelectTrigger className="w-full border-slate-200 bg-white text-slate-800 hover:bg-slate-50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="border-slate-200 bg-white">
                <SelectItem value="may-2026" className="text-slate-800">May 2026</SelectItem>
                <SelectItem value="apr-2026" className="text-slate-800">April 2026</SelectItem>
                <SelectItem value="mar-2026" className="text-slate-800">March 2026</SelectItem>
                <SelectItem value="q1-2026" className="text-slate-800">Q1 2026</SelectItem>
                <SelectItem value="q2-2026" className="text-slate-800">Q2 2026</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Mining Pit Area */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <MapPin className="h-4 w-4 text-slate-400" />
              Mining Pit Area
            </label>
            <Select value={pitArea} onValueChange={setPitArea}>
              <SelectTrigger className="w-full border-slate-200 bg-white text-slate-800 hover:bg-slate-50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="border-slate-200 bg-white">
                <SelectItem value="pit-a" className="text-slate-800">Site A - North Sector</SelectItem>
                <SelectItem value="pit-b" className="text-slate-800">Site B - South Sector</SelectItem>
                <SelectItem value="pit-c" className="text-slate-800">Site C - East Sector</SelectItem>
                <SelectItem value="all-pits" className="text-slate-800">All Mining Areas</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Fleet Selection */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <Truck className="h-4 w-4 text-slate-400" />
              Fleet Selection
            </label>
            <Select value={fleet} onValueChange={setFleet}>
              <SelectTrigger className="w-full border-slate-200 bg-white text-slate-800 hover:bg-slate-50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="border-slate-200 bg-white">
                <SelectItem value="all" className="text-slate-800">All Heavy Machinery (47 units)</SelectItem>
                <SelectItem value="dump-trucks" className="text-slate-800">Dump Trucks (23 units)</SelectItem>
                <SelectItem value="haulers" className="text-slate-800">Haulers (12 units)</SelectItem>
                <SelectItem value="excavators" className="text-slate-800">Excavators (8 units)</SelectItem>
                <SelectItem value="support" className="text-slate-800">Support Vehicles (4 units)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Compliance Validation Checklist Card */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold text-slate-800">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            Compliance Validation Checklist
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {complianceItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-lg border border-emerald-100 bg-gradient-to-r from-emerald-50/80 to-emerald-50/30 px-4 py-3 transition-all hover:shadow-sm"
              >
                <AnimatedCheckmark delay={item.delay} />
                <span className="flex-1 text-sm font-medium text-slate-700">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between rounded-lg bg-emerald-50 px-4 py-2.5 ring-1 ring-emerald-100">
            <span className="text-sm font-semibold text-emerald-700">All Requirements Validated</span>
            <span className="flex items-center gap-1 rounded-full bg-emerald-500 px-2 py-0.5 text-xs font-medium text-white">
              <Check className="h-3 w-3" />
              3/3
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Interactive Export Actions */}
      <div className="flex flex-col gap-3">
        <Button
          onClick={handleExportPdf}
          disabled={isExportingPdf}
          className="h-14 w-full bg-blue-900 text-base font-semibold text-white shadow-lg shadow-blue-900/20 transition-all hover:bg-blue-800 hover:shadow-xl hover:shadow-blue-900/30 disabled:opacity-80"
        >
          {isExportingPdf ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              <span className="flex flex-col items-start">
                <span>Compiling Report...</span>
                <span className="text-xs font-normal text-blue-200">Applying cryptographic signature</span>
              </span>
            </>
          ) : (
            <>
              <FileText className="mr-2 h-5 w-5" />
              Generate & Export Official PDF
            </>
          )}
        </Button>
        <Button
          onClick={handleExportJson}
          disabled={isExportingJson}
          variant="outline"
          className="h-12 w-full border-slate-300 bg-white text-slate-700 transition-all hover:bg-slate-50 hover:border-slate-400 disabled:opacity-70"
        >
          {isExportingJson ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Preparing Schema...
            </>
          ) : (
            <>
              <Code className="mr-2 h-5 w-5" />
              Download SRUK JSON Schema
            </>
          )}
        </Button>
        <p className="text-center text-xs text-slate-500">
          Reports are generated in compliance with KLHK standards
        </p>
      </div>
    </div>
  )
}
