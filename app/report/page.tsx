"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { BottomNav } from "@/components/bottom-nav"
import { FileText, ChevronLeft, MapPin, Camera, Send, CheckCircle2, AlertCircle } from "lucide-react"
import Link from "next/link"
import { initDB, addItem, type EarthquakeReport } from "@/lib/db"

type IntensityLevel = "I" | "II" | "III" | "IV" | "V" | "VI" | "VII" | "VIII" | "IX" | "X"

export default function ReportPage() {
  const [formData, setFormData] = useState({
    intensity: "" as IntensityLevel | "",
    location: "",
    description: "",
    damageType: [] as string[],
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [locationError, setLocationError] = useState<string | null>(null)

  const intensityLevels: { value: IntensityLevel; label: string; description: string }[] = [
    { value: "I", label: "I - Scarcely Perceptible", description: "Felt by very few people" },
    { value: "II", label: "II - Slightly Felt", description: "Felt by few people at rest" },
    { value: "III", label: "III - Weak", description: "Felt by many indoors" },
    { value: "IV", label: "IV - Moderately Strong", description: "Felt by most people, some awakened" },
    { value: "V", label: "V - Strong", description: "Generally felt, sleeping people awakened" },
    { value: "VI", label: "VI - Very Strong", description: "Many frightened, difficult to stand" },
    { value: "VII", label: "VII - Destructive", description: "Most people frightened, damage to buildings" },
    { value: "VIII", label: "VIII - Very Destructive", description: "Considerable damage to buildings" },
    { value: "IX", label: "IX - Devastating", description: "Most buildings destroyed" },
    { value: "X", label: "X - Completely Devastating", description: "Total destruction" },
  ]

  const damageTypes = [
    "Cracks in walls",
    "Fallen objects",
    "Broken windows",
    "Structural damage",
    "Road damage",
    "Landslide",
    "Power outage",
    "Water disruption",
    "No visible damage",
  ]

  function getCurrentLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData({
            ...formData,
            location: `${position.coords.latitude.toFixed(6)}, ${position.coords.longitude.toFixed(6)}`,
          })
          setLocationError(null)
        },
        (error) => {
          setLocationError("Unable to get location. Please enter manually.")
          console.error("Location error:", error)
        },
      )
    } else {
      setLocationError("Geolocation is not supported by your browser.")
    }
  }

  function toggleDamageType(type: string) {
    setFormData({
      ...formData,
      damageType: formData.damageType.includes(type)
        ? formData.damageType.filter((t) => t !== type)
        : [...formData.damageType, type],
    })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await initDB()

      const report: EarthquakeReport = {
        id: `report-${Date.now()}`,
        intensity: formData.intensity as IntensityLevel,
        location: formData.location,
        description: formData.description,
        damageType: formData.damageType,
        timestamp: new Date().toISOString(),
        synced: false,
      }

      await addItem("earthquakeReports", report)

      // Simulate sync attempt (would normally sync to server when online)
      console.log("[v0] Report saved locally:", report)

      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({
          intensity: "",
          location: "",
          description: "",
          damageType: [],
        })
      }, 3000)
    } catch (error) {
      console.error("Error submitting report:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen pb-20 flex items-center justify-center">
        <Card className="max-w-md mx-4 border-accent/20">
          <CardContent className="pt-6 text-center space-y-4">
            <div className="flex justify-center">
              <div className="p-3 rounded-full bg-accent/10">
                <CheckCircle2 className="h-12 w-12 text-accent" />
              </div>
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-bold">Report Submitted</h2>
              <p className="text-muted-foreground text-balance">
                Your earthquake report has been saved locally and will sync with PHIVOLCS when you're online.
              </p>
            </div>
            <Link href="/">
              <Button className="w-full">Return to Home</Button>
            </Link>
          </CardContent>
        </Card>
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
            <FileText className="h-5 w-5 text-chart-4" />
            <h1 className="text-lg font-bold">Report Earthquake</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container px-4 py-6 space-y-6">
        {/* Hero */}
        <Card className="border-chart-4/20 bg-gradient-to-br from-card to-card/50">
          <CardHeader>
            <CardTitle className="text-xl text-balance">Community Earthquake Reporting</CardTitle>
            <CardDescription className="text-pretty">
              Help PHIVOLCS by reporting felt earthquakes and damage in your area. Your report will be saved offline and
              synced when connected.
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Intensity Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Earthquake Intensity</CardTitle>
              <CardDescription>How strong did you feel the earthquake?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {intensityLevels.map((level) => (
                <button
                  key={level.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, intensity: level.value })}
                  className={`w-full text-left p-3 rounded-lg border transition-all ${
                    formData.intensity === level.value
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="font-medium">{level.label}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">{level.description}</p>
                    </div>
                    {formData.intensity === level.value && <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />}
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>

          {/* Location */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Location</CardTitle>
              <CardDescription>Where did you feel the earthquake?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <Label htmlFor="location">Address or Coordinates</Label>
                <Input
                  id="location"
                  placeholder="Enter location or use GPS"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                />
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="w-full bg-transparent"
                onClick={getCurrentLocation}
              >
                <MapPin className="h-4 w-4 mr-2" />
                Use Current Location
              </Button>
              {locationError && (
                <div className="flex items-start gap-2 p-2 rounded-lg bg-destructive/5 text-destructive text-sm">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <p>{locationError}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Damage Type */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Observed Damage</CardTitle>
              <CardDescription>Select all that apply</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {damageTypes.map((type) => (
                  <Badge
                    key={type}
                    variant={formData.damageType.includes(type) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleDamageType(type)}
                  >
                    {type}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Additional Details</CardTitle>
              <CardDescription>Describe what you experienced (optional)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Textarea
                placeholder="Describe the shaking, duration, sounds, or any other observations..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
              />
              <Button type="button" variant="outline" size="sm" className="w-full bg-transparent">
                <Camera className="h-4 w-4 mr-2" />
                Add Photos (Coming Soon)
              </Button>
            </CardContent>
          </Card>

          {/* Submit */}
          <Card className="bg-muted/50">
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <p>
                  Your report will be saved locally and automatically synced to PHIVOLCS when you have an internet
                  connection.
                </p>
              </div>
              <Button
                type="submit"
                className="w-full"
                disabled={!formData.intensity || !formData.location || isSubmitting}
              >
                <Send className="h-4 w-4 mr-2" />
                {isSubmitting ? "Submitting..." : "Submit Report"}
              </Button>
            </CardContent>
          </Card>
        </form>

        {/* Info */}
        <Card className="bg-muted/50">
          <CardHeader>
            <CardTitle className="text-base">Why Report?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• Helps PHIVOLCS map earthquake intensity distribution</p>
            <p>• Assists in damage assessment and response planning</p>
            <p>• Contributes to earthquake research and preparedness</p>
            <p>• Provides real-time community data for emergency response</p>
          </CardContent>
        </Card>
      </main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  )
}
