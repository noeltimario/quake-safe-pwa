"use client"

import { cn } from "@/lib/utils"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "@/components/bottom-nav"
import { AlertTriangle, BookOpen, MapPin, Phone, FileText, Radio, Shield, Wifi, WifiOff } from "lucide-react"
import { registerServiceWorker } from "@/lib/service-worker-registration"
import { initDB } from "@/lib/db"
import { setupAutoSync } from "@/lib/sync"

export default function HomePage() {
  const [isOnline, setIsOnline] = useState(true)
  const [isInstalled, setIsInstalled] = useState(false)

  useEffect(() => {
    // Register service worker
    registerServiceWorker()

    // Initialize IndexedDB
    initDB()

    setupAutoSync(15)

    // Check online status
    setIsOnline(navigator.onLine)

    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    // Check if app is installed
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsInstalled(true)
    }

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  const features = [
    {
      title: "Safety Guide",
      description: "Before, during, and after earthquake instructions",
      icon: BookOpen,
      href: "/safety-guide",
      color: "text-primary",
    },
    {
      title: "Hazard Maps",
      description: "View local earthquake hazard zones",
      icon: MapPin,
      href: "/hazard-maps",
      color: "text-chart-2",
    },
    {
      title: "Evacuation Centers",
      description: "Find nearest shelters and relief hubs",
      icon: MapPin,
      href: "/evacuation",
      color: "text-accent",
    },
    {
      title: "Emergency SOS",
      description: "Quick access to emergency contacts",
      icon: Phone,
      href: "/emergency",
      color: "text-destructive",
    },
    {
      title: "Report Earthquake",
      description: "Log felt earthquakes and damage",
      icon: FileText,
      href: "/report",
      color: "text-chart-4",
    },
    {
      title: "PHIVOLCS Updates",
      description: "Latest bulletins and advisories",
      icon: Radio,
      href: "/bulletins",
      color: "text-chart-5",
    },
  ]

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">QuakeSafe</h1>
          </div>
          <Badge variant={isOnline ? "default" : "secondary"} className="gap-1">
            {isOnline ? (
              <>
                <Wifi className="h-3 w-3" />
                Online
              </>
            ) : (
              <>
                <WifiOff className="h-3 w-3" />
                Offline
              </>
            )}
          </Badge>
        </div>
      </header>

      {/* Main Content */}
      <main className="container px-4 py-6 space-y-6">
        {/* Hero Section */}
        <Card className="border-primary/20 bg-gradient-to-br from-card to-card/50">
          <CardHeader className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <AlertTriangle className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-2xl text-balance">Offline Earthquake Info & Alerts</CardTitle>
                <CardDescription className="text-base mt-2 text-pretty">
                  Access safety guides, hazard maps, and emergency contacts even without internet connection.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="gap-1">
                <Shield className="h-3 w-3" />
                Offline-First
              </Badge>
              <Badge variant="outline">Bogo City, Cebu</Badge>
              <Badge variant="outline">PHIVOLCS Data</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Installation Prompt */}
        {!isInstalled && (
          <Card className="border-accent/20 bg-accent/5">
            <CardHeader>
              <CardTitle className="text-lg">Install QuakeSafe</CardTitle>
              <CardDescription>
                Install this app on your device for quick access during emergencies, even offline.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full bg-transparent" size="sm">
                Add to Home Screen
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Features Grid */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Quick Access</h2>
          <div className="grid gap-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Link key={feature.href} href={feature.href}>
                  <Card className="transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
                    <CardHeader className="pb-3">
                      <div className="flex items-start gap-3">
                        <div className={cn("p-2 rounded-lg bg-secondary", feature.color)}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-base">{feature.title}</CardTitle>
                          <CardDescription className="text-sm mt-1">{feature.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Footer Info */}
        <Card className="bg-muted/50">
          <CardContent className="pt-6 text-center text-sm text-muted-foreground">
            <p className="text-balance">
              All data is stored locally on your device for offline access. Syncs automatically when online.
            </p>
            <p className="mt-2 text-xs">All rights reserved @Noel Timario</p>
          </CardContent>
        </Card>
      </main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  )
}
