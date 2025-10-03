"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BottomNav } from "@/components/bottom-nav"
import { AlertTriangle, CheckCircle2, Clock, Shield, ChevronLeft } from "lucide-react"
import { initDB, getSafetyGuidesByPhase, addItem, type SafetyGuide } from "@/lib/db"
import { SAFETY_GUIDES } from "@/lib/seed-data"
import Link from "next/link"

export default function SafetyGuidePage() {
  const [beforeGuides, setBeforeGuides] = useState<SafetyGuide[]>([])
  const [duringGuides, setDuringGuides] = useState<SafetyGuide[]>([])
  const [afterGuides, setAfterGuides] = useState<SafetyGuide[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadGuides() {
      try {
        await initDB()

        // Check if guides exist, if not seed them
        const existingBefore = await getSafetyGuidesByPhase("before")
        if (existingBefore.length === 0) {
          // Seed the database
          for (const guide of SAFETY_GUIDES) {
            await addItem("safetyGuides", guide)
          }
        }

        // Load all guides
        const before = await getSafetyGuidesByPhase("before")
        const during = await getSafetyGuidesByPhase("during")
        const after = await getSafetyGuidesByPhase("after")

        setBeforeGuides(before)
        setDuringGuides(during)
        setAfterGuides(after)
      } catch (error) {
        console.error("Error loading safety guides:", error)
      } finally {
        setLoading(false)
      }
    }

    loadGuides()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen pb-20 flex items-center justify-center">
        <div className="text-center space-y-2">
          <Shield className="h-12 w-12 text-primary mx-auto animate-pulse" />
          <p className="text-muted-foreground">Loading safety guides...</p>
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
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            <h1 className="text-lg font-bold">Earthquake Safety Guide</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container px-4 py-6 space-y-6">
        {/* Hero */}
        <Card className="border-primary/20 bg-gradient-to-br from-card to-card/50">
          <CardHeader>
            <CardTitle className="text-xl text-balance">Stay Safe During Earthquakes</CardTitle>
            <CardDescription className="text-pretty">
              Essential safety information for before, during, and after an earthquake. All guides are available
              offline.
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="before" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="before" className="gap-1">
              <Clock className="h-4 w-4" />
              Before
            </TabsTrigger>
            <TabsTrigger value="during" className="gap-1">
              <AlertTriangle className="h-4 w-4" />
              During
            </TabsTrigger>
            <TabsTrigger value="after" className="gap-1">
              <CheckCircle2 className="h-4 w-4" />
              After
            </TabsTrigger>
          </TabsList>

          <TabsContent value="before" className="space-y-4 mt-6">
            <div className="flex items-center gap-2 mb-4">
              <Badge variant="outline" className="gap-1">
                <Clock className="h-3 w-3" />
                Preparation Phase
              </Badge>
            </div>
            {beforeGuides.map((guide, index) => (
              <Card key={guide.id}>
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-base">{guide.title}</CardTitle>
                      <CardDescription className="mt-2 text-sm leading-relaxed text-pretty">
                        {guide.content}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="during" className="space-y-4 mt-6">
            <div className="flex items-center gap-2 mb-4">
              <Badge variant="destructive" className="gap-1">
                <AlertTriangle className="h-3 w-3" />
                Active Emergency
              </Badge>
            </div>
            <Card className="border-destructive/50 bg-destructive/5">
              <CardHeader>
                <CardTitle className="text-lg text-destructive">Critical: Drop, Cover, Hold On</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  This is the single most important action during an earthquake. Practice this regularly with your
                  family.
                </CardDescription>
              </CardHeader>
            </Card>
            {duringGuides.map((guide, index) => (
              <Card key={guide.id}>
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive font-semibold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-base">{guide.title}</CardTitle>
                      <CardDescription className="mt-2 text-sm leading-relaxed text-pretty">
                        {guide.content}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="after" className="space-y-4 mt-6">
            <div className="flex items-center gap-2 mb-4">
              <Badge variant="outline" className="gap-1 border-accent text-accent">
                <CheckCircle2 className="h-3 w-3" />
                Recovery Phase
              </Badge>
            </div>
            {afterGuides.map((guide, index) => (
              <Card key={guide.id}>
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent font-semibold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-base">{guide.title}</CardTitle>
                      <CardDescription className="mt-2 text-sm leading-relaxed text-pretty">
                        {guide.content}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </TabsContent>
        </Tabs>

        {/* Additional Resources */}
        <Card className="bg-muted/50">
          <CardHeader>
            <CardTitle className="text-base">Need More Help?</CardTitle>
            <CardDescription className="text-sm">
              Access hazard maps, find evacuation centers, or contact emergency services from the home screen.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex gap-2">
            <Link href="/evacuation" className="flex-1">
              <Button variant="outline" className="w-full bg-transparent" size="sm">
                Find Evacuation Centers
              </Button>
            </Link>
            <Link href="/emergency" className="flex-1">
              <Button variant="outline" className="w-full bg-transparent" size="sm">
                Emergency Contacts
              </Button>
            </Link>
          </CardContent>
        </Card>
      </main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  )
}
