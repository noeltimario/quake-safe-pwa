"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "@/components/bottom-nav"
import { Radio, ChevronLeft, RefreshCw, AlertTriangle, Clock, MapPin, Activity } from "lucide-react"
import Link from "next/link"
import { initDB, getAllItems, addItem, type Bulletin } from "@/lib/db"
import { SAMPLE_BULLETINS } from "@/lib/seed-data"
import { syncBulletins } from "@/lib/sync"

export default function BulletinsPage() {
  const [bulletins, setBulletins] = useState<Bulletin[]>([])
  const [loading, setLoading] = useState(true)
  const [syncing, setSyncing] = useState(false)
  const [isOnline, setIsOnline] = useState(true)
  const [lastSyncTime, setLastSyncTime] = useState<Date | null>(null)
  const [syncMessage, setSyncMessage] = useState<string | null>(null)

  useEffect(() => {
    loadBulletins()

    // Check online status
    setIsOnline(navigator.onLine)
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)
    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  async function loadBulletins() {
    try {
      await initDB()

      // Check if bulletins exist, if not seed them
      const existingBulletins = await getAllItems<Bulletin>("bulletins")
      if (existingBulletins.length === 0) {
        // Seed the database
        for (const bulletin of SAMPLE_BULLETINS) {
          await addItem("bulletins", bulletin)
        }
        setBulletins(SAMPLE_BULLETINS)
      } else {
        setBulletins(
          existingBulletins.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()),
        )
      }
    } catch (error) {
      console.error("Error loading bulletins:", error)
    } finally {
      setLoading(false)
    }
  }

  async function handleSync() {
    setSyncing(true)
    setSyncMessage(null)

    const result = await syncBulletins()

    if (result.success) {
      setSyncMessage(result.count > 0 ? `${result.count} new bulletins synced` : "No new bulletins")
      setLastSyncTime(new Date())
      // Reload bulletins from database
      await loadBulletins()
    } else {
      setSyncMessage(`Sync failed: ${result.error}`)
    }

    setSyncing(false)

    // Clear message after 3 seconds
    setTimeout(() => setSyncMessage(null), 3000)
  }

  function formatDate(timestamp: string): string {
    const date = new Date(timestamp)
    return date.toLocaleDateString("en-PH", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  function formatLastSync(): string {
    if (!lastSyncTime) return "Never"
    const now = new Date()
    const diff = now.getTime() - lastSyncTime.getTime()
    const minutes = Math.floor(diff / 60000)
    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    return lastSyncTime.toLocaleDateString()
  }

  function getSeverityColor(severity: string): string {
    switch (severity) {
      case "critical":
        return "destructive"
      case "high":
        return "default"
      case "medium":
        return "secondary"
      default:
        return "outline"
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen pb-20 flex items-center justify-center">
        <div className="text-center space-y-2">
          <Radio className="h-12 w-12 text-chart-5 mx-auto animate-pulse" />
          <p className="text-muted-foreground">Loading bulletins...</p>
        </div>
      </div>
    )
  }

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
          <div className="flex items-center gap-2 flex-1">
            <Radio className="h-5 w-5 text-chart-5" />
            <h1 className="text-lg font-bold">PHIVOLCS Updates</h1>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSync}
            disabled={!isOnline || syncing}
            className={syncing ? "animate-spin" : ""}
          >
            <RefreshCw className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container px-4 py-6 space-y-6">
        {/* Hero */}
        <Card className="border-chart-5/20 bg-gradient-to-br from-card to-card/50">
          <CardHeader>
            <CardTitle className="text-xl text-balance">Latest Earthquake Bulletins</CardTitle>
            <CardDescription className="text-pretty">
              Official updates and advisories from PHIVOLCS. All bulletins are cached for offline viewing.
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Sync Status */}
        {!isOnline && (
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Offline Mode</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Showing cached bulletins. Connect to internet to sync latest updates.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {syncMessage && (
          <Card className="border-accent/20 bg-accent/5">
            <CardContent className="pt-6">
              <p className="text-sm text-center">{syncMessage}</p>
            </CardContent>
          </Card>
        )}

        {/* Bulletins List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">{bulletins.length} Bulletins</h2>
            {isOnline && (
              <Badge variant="outline" className="gap-1">
                <Clock className="h-3 w-3" />
                Last synced: {formatLastSync()}
              </Badge>
            )}
          </div>

          {bulletins.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center text-muted-foreground">
                <Radio className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No bulletins available.</p>
                <p className="text-sm mt-1">Check back later for updates from PHIVOLCS.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {bulletins.map((bulletin) => (
                <Card key={bulletin.id} className="overflow-hidden">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <Badge variant={getSeverityColor(bulletin.severity) as any} className="shrink-0">
                        {bulletin.severity.toUpperCase()}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{formatDate(bulletin.timestamp)}</span>
                    </div>
                    <CardTitle className="text-base text-balance">{bulletin.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground leading-relaxed text-pretty">{bulletin.content}</p>

                    {bulletin.magnitude && (
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Activity className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">Magnitude {bulletin.magnitude}</span>
                        </div>
                        {bulletin.depth && <span className="text-muted-foreground">Depth: {bulletin.depth}km</span>}
                      </div>
                    )}

                    {bulletin.location && (
                      <div className="flex items-start gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                        <span>{bulletin.location}</span>
                      </div>
                    )}

                    <div className="pt-2 border-t border-border">
                      <p className="text-xs text-muted-foreground">Source: PHIVOLCS</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Info Card */}
        <Card className="bg-muted/50">
          <CardHeader>
            <CardTitle className="text-base">About PHIVOLCS Bulletins</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>
              • Bulletins are issued by the Philippine Institute of Volcanology and Seismology (PHIVOLCS) for
              significant seismic events
            </p>
            <p>• Critical bulletins require immediate attention and action</p>
            <p>• All bulletins are automatically cached for offline access</p>
            <p>• Pull to refresh or tap the sync button to get latest updates</p>
          </CardContent>
        </Card>
      </main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  )
}
