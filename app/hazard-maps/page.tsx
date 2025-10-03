"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "@/components/bottom-nav"
import { MapPin, ChevronLeft, Download, ZoomIn, AlertTriangle, Info } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HazardMapsPage() {
  const [selectedMap, setSelectedMap] = useState<string | null>(null)

  const hazardMaps = [
    {
      id: "fault-lines",
      title: "Active Fault Lines",
      description: "Known active fault lines in Bogo City and surrounding areas",
      severity: "high",
      imageUrl: "/geological-fault-lines-map-cebu.jpg",
    },
    {
      id: "liquefaction",
      title: "Liquefaction Susceptibility",
      description: "Areas prone to soil liquefaction during earthquakes",
      severity: "medium",
      imageUrl: "/liquefaction-hazard-map.jpg",
    },
    {
      id: "ground-shaking",
      title: "Ground Shaking Intensity",
      description: "Expected ground shaking intensity zones",
      severity: "high",
      imageUrl: "/earthquake-intensity-zones-map.jpg",
    },
    {
      id: "tsunami",
      title: "Tsunami Inundation",
      description: "Potential tsunami inundation zones for coastal areas",
      severity: "medium",
      imageUrl: "/tsunami-hazard-zone-map.jpg",
    },
  ]

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="container flex h-16 items-center gap-4 px-4">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            <h1 className="text-lg font-bold">Hazard Maps</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container px-4 py-6 space-y-6">
        {/* Hero */}
        <Card className="border-primary/20 bg-gradient-to-br from-card to-card/50">
          <CardHeader>
            <CardTitle className="text-xl text-balance">Local Hazard Maps</CardTitle>
            <CardDescription className="text-pretty">
              Preloaded hazard maps for Bogo City, Cebu. All maps are available offline for emergency reference.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-start gap-2 p-3 rounded-lg bg-muted/50">
              <Info className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
              <p className="text-sm text-muted-foreground leading-relaxed">
                These maps are based on PHIVOLCS data and show areas at risk during earthquakes. Use them to plan
                evacuation routes and understand local hazards.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Maps Grid */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Available Maps</h2>
          <div className="grid gap-4">
            {hazardMaps.map((map) => (
              <Card key={map.id} className="overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <CardTitle className="text-base">{map.title}</CardTitle>
                      <CardDescription className="text-sm mt-1">{map.description}</CardDescription>
                    </div>
                    <Badge variant={map.severity === "high" ? "destructive" : "secondary"} className="shrink-0">
                      {map.severity === "high" ? "High Risk" : "Medium Risk"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
                    <Image
                      src={map.imageUrl || "/placeholder.svg"}
                      alt={map.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 600px"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 bg-transparent"
                      onClick={() => setSelectedMap(map.id === selectedMap ? null : map.id)}
                    >
                      <ZoomIn className="h-4 w-4 mr-2" />
                      {selectedMap === map.id ? "Close" : "View Full"}
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Legend */}
        <Card className="bg-muted/50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-primary" />
              Understanding Hazard Maps
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <div className="space-y-2">
              <p className="font-medium text-foreground">Color Coding:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Red zones: Highest risk areas, avoid if possible</li>
                <li>Orange zones: High risk, take extra precautions</li>
                <li>Yellow zones: Moderate risk, stay alert</li>
                <li>Green zones: Lower risk, but still prepare</li>
              </ul>
            </div>
            <div className="space-y-2">
              <p className="font-medium text-foreground">How to Use:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Identify your home and workplace on the maps</li>
                <li>Plan evacuation routes avoiding high-risk zones</li>
                <li>Share maps with family and neighbors</li>
                <li>Review maps regularly to stay prepared</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Data Source */}
        <Card className="bg-muted/50">
          <CardContent className="pt-6 text-center text-sm text-muted-foreground">
            <p className="text-balance">
              Maps provided by PHIVOLCS (Philippine Institute of Volcanology and Seismology)
            </p>
            <p className="mt-2 text-xs">Last updated: October 2025</p>
          </CardContent>
        </Card>
      </main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  )
}
