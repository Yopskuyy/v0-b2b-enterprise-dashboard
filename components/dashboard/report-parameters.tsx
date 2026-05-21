'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { 
  FileText, 
  Code, 
  Calendar, 
  MapPin, 
  Truck,
  CheckCircle2,
  Download,
  Loader2
} from 'lucide-react'

const complianceItems = [
  { id: 'data-integrity', label: 'Data Integrity Verified', required: true },
  { id: 'scope-1', label: 'Scope 1 Emissions Calculated', required: true },
  { id: 'scope-2', label: 'Scope 2 Emissions Calculated', required: true },
  { id: 'gps-mapping', label: 'GPS Coordinate Mapping Included', required: true },
  { id: 'fuel-records', label: 'Fuel Consumption Records Attached', required: true },
  { id: 'vehicle-registry', label: 'Vehicle Registry Updated', required: true },
]

export function ReportParameters() {
  const [period, setPeriod] = useState('may-2026')
  const [pitArea, setPitArea] = useState('pit-a')
  const [fleet, setFleet] = useState('all')
  const [isExportingPdf, setIsExportingPdf] = useState(false)
  const [isExportingJson, setIsExportingJson] = useState(false)

  const handleExportPdf = () => {
    setIsExportingPdf(true)
    setTimeout(() => setIsExportingPdf(false), 2000)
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
                <SelectItem value="pit-a" className="text-slate-800">Pit Area A - North Sector</SelectItem>
                <SelectItem value="pit-b" className="text-slate-800">Pit Area B - South Sector</SelectItem>
                <SelectItem value="pit-c" className="text-slate-800">Pit Area C - East Sector</SelectItem>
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
                <SelectItem value="all" className="text-slate-800">All Vehicles (47 units)</SelectItem>
                <SelectItem value="dump-trucks" className="text-slate-800">Dump Trucks (23 units)</SelectItem>
                <SelectItem value="haulers" className="text-slate-800">Haulers (12 units)</SelectItem>
                <SelectItem value="excavators" className="text-slate-800">Excavators (8 units)</SelectItem>
                <SelectItem value="support" className="text-slate-800">Support Vehicles (4 units)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Compliance Checklist Card */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold text-slate-800">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <div>
              <span>Compliance Checklist</span>
              <span className="ml-2 text-xs font-normal text-slate-500">(Perpres 110/2025)</span>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {complianceItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-lg border border-emerald-100 bg-emerald-50/50 px-3 py-2.5"
              >
                <Checkbox
                  id={item.id}
                  checked={true}
                  className="border-emerald-300 data-[state=checked]:border-emerald-500 data-[state=checked]:bg-emerald-500"
                />
                <label
                  htmlFor={item.id}
                  className="flex-1 text-sm font-medium text-slate-700"
                >
                  {item.label}
                </label>
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-2">
            <span className="text-sm font-medium text-emerald-700">All Requirements Met</span>
            <span className="text-xs text-emerald-600">6/6 Verified</span>
          </div>
        </CardContent>
      </Card>

      {/* Export Actions */}
      <div className="flex flex-col gap-3">
        <Button
          onClick={handleExportPdf}
          disabled={isExportingPdf}
          className="h-12 w-full bg-blue-900 text-white hover:bg-blue-800 disabled:opacity-70"
        >
          {isExportingPdf ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Generating PDF...
            </>
          ) : (
            <>
              <FileText className="mr-2 h-5 w-5" />
              Export Official PDF Report
            </>
          )}
        </Button>
        <Button
          onClick={handleExportJson}
          disabled={isExportingJson}
          variant="outline"
          className="h-12 w-full border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-70"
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
