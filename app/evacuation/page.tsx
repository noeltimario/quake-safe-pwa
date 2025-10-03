"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { BottomNav } from "@/components/bottom-nav"
import {
  MapPin,
  ChevronLeft,
  Navigation,
  Phone,
  Users,
  Building2,
  Heart,
  Package,
  Search,
  AlertCircle,
} from "lucide-react"
import Link from "next/link"
import { initDB, getAllItems, addItem, type EvacuationCenter } from "@/lib/db"
import { EVACUATION_CENTERS } from "@/lib/seed-data"
import { cn } from "@/lib/utils"

export default function EvacuationPage() {
  const [centers, setCenters] = useState<EvacuationCenter[]>([])
  const [filteredCenters, setFilteredCenters] = useState<EvacuationCenter[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState<"all" | "shelter" | "medical" | "relief">("all")
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null)

  useEffect(() => {
    async function loadCenters() {
      try {
        await initDB()

        // Check if centers exist, if not seed them
        const existingCenters = await getAllItems<EvacuationCenter>("evacuationCenters")
        if (existingCenters.length === 0) {
          // Seed the database
          for (const center of EVACUATION_CENTERS) {
            await addItem("evacuationCenters", center)
          }
          setCenters(EVACUATION_CENTERS)
          setFilteredCenters(EVACUATION_CENTERS)
        } else {
          setCenters(existingCenters)
          setFilteredCenters(existingCenters)
        }
      } catch (error) {
        console.error("Error loading evacuation centers:", error)
      } finally {
        setLoading(false)
      }
    }

    loadCenters()

    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          })
        },
        (error) => {
          console.log("Location access denied:", error)
        },
      )
    }
  }, [])

  useEffect(() => {
    let filtered = centers

    // Filter by type
    if (selectedType !== "all") {
      filtered = filtered.filter((center) => center.type === selectedType)
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (center) =>
          center.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          center.address.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Sort by distance if user location is available
    if (userLocation) {
      filtered = filtered.sort((a, b) => {
        const distA = calculateDistance(userLocation.latitude, userLocation.longitude, a.latitude, a.longitude)
        const distB = calculateDistance(userLocation.latitude, userLocation.longitude, b.latitude, b.longitude)
        return distA - distB
      })
    }

    setFilteredCenters(filtered)
  }, [centers, selectedType, searchQuery, userLocation])

  function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371 // Radius of the Earth in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180
    const dLon = ((lon2 - lon1) * Math.PI) / 180
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    return R * c
  }

  function getDistance(center: EvacuationCenter): string | null {
    if (!userLocation) return null
    const distance = calculateDistance(userLocation.latitude, userLocation.longitude, center.latitude, center.longitude)
    return distance < 1 ? `${Math.round(distance * 1000)}m` : `${distance.toFixed(1)}km`
  }

  function openInMaps(center: EvacuationCenter) {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${center.latitude},${center.longitude}`
    window.open(url, "_blank")
  }

  const typeIcons = {
    shelter: Building2,
    medical: Heart,
    relief: Package,
  }

  const typeColors = {
    shelter: "text-accent",
    medical: "text-destructive",
    relief: "text-primary",
  }

  if (loading) {
    return (
      <div className="min-h-screen pb-20 flex items-center justify-center">
        <div className="text-center space-y-2">
          <MapPin className="h-12 w-12 text-primary mx-auto animate-pulse" />
          <p className="text-muted-foreground">Loading evacuation centers...</p>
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
            <MapPin className="h-5 w-5 text-accent" />
            <h1 className="text-lg font-bold">Evacuation Centers</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container px-4 py-6 space-y-6">
        {/* Hero */}
        <Card className="border-accent/20 bg-gradient-to-br from-card to-card/50">
          <CardHeader>
            <CardTitle className="text-xl text-balance">Find Nearest Evacuation Centers</CardTitle>
            <CardDescription className="text-pretty">
              Locate shelters, medical stations, and relief hubs in Bogo City. All locations are cached for offline
              access.
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Search and Filters */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            <Button
              variant={selectedType === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType("all")}
              className={selectedType !== "all" ? "bg-transparent" : ""}
            >
              All Centers
            </Button>
            <Button
              variant={selectedType === "shelter" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType("shelter")}
              className={cn("gap-1", selectedType !== "shelter" && "bg-transparent")}
            >
              <Building2 className="h-4 w-4" />
              Shelters
            </Button>
            <Button
              variant={selectedType === "medical" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType("medical")}
              className={cn("gap-1", selectedType !== "medical" && "bg-transparent")}
            >
              <Heart className="h-4 w-4" />
              Medical
            </Button>
            <Button
              variant={selectedType === "relief" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType("relief")}
              className={cn("gap-1", selectedType !== "relief" && "bg-transparent")}
            >
              <Package className="h-4 w-4" />
              Relief
            </Button>
          </div>
        </div>

        {/* Location Status */}
        {!userLocation && (
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="flex-1 space-y-2">
                  <p className="text-sm font-medium">Enable location for distance sorting</p>
                  <p className="text-sm text-muted-foreground">
                    Allow location access to see distances and get directions to evacuation centers.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Centers List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">
              {filteredCenters.length} {filteredCenters.length === 1 ? "Center" : "Centers"} Found
            </h2>
            {userLocation && <Badge variant="outline">Sorted by distance</Badge>}
          </div>

          {filteredCenters.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center text-muted-foreground">
                <MapPin className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No evacuation centers found matching your search.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-3">
              {filteredCenters.map((center) => {
                const TypeIcon = typeIcons[center.type]
                const distance = getDistance(center)

                return (
                  <Card key={center.id} className="overflow-hidden">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 flex-1">
                          <div className={cn("p-2 rounded-lg bg-secondary", typeColors[center.type])}>
                            <TypeIcon className="h-5 w-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <CardTitle className="text-base">{center.name}</CardTitle>
                            <CardDescription className="text-sm mt-1">{center.address}</CardDescription>
                          </div>
                        </div>
                        {distance && (
                          <Badge variant="secondary" className="shrink-0">
                            {distance}
                          </Badge>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="gap-1">
                          <Users className="h-3 w-3" />
                          {center.capacity} capacity
                        </Badge>
                        <Badge variant="outline" className="capitalize">
                          {center.type}
                        </Badge>
                      </div>

                      {center.facilities.length > 0 && (
                        <div className="space-y-1">
                          <p className="text-xs font-medium text-muted-foreground">Facilities:</p>
                          <div className="flex flex-wrap gap-1">
                            {center.facilities.map((facility) => (
                              <Badge key={facility} variant="secondary" className="text-xs">
                                {facility}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {center.contactNumber && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Phone className="h-4 w-4" />
                          <a href={`tel:${center.contactNumber}`} className="hover:text-foreground">
                            {center.contactNumber}
                          </a>
                        </div>
                      )}

                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full bg-transparent"
                        onClick={() => openInMaps(center)}
                      >
                        <Navigation className="h-4 w-4 mr-2" />
                        Get Directions
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </div>

        {/* Info Card */}
        <Card className="bg-muted/50">
          <CardHeader>
            <CardTitle className="text-base">Important Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• Call ahead to confirm availability and current capacity</p>
            <p>• Bring your emergency kit and important documents</p>
            <p>• Follow instructions from evacuation center staff</p>
            <p>• Register upon arrival for accountability</p>
          </CardContent>
        </Card>
      </main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  )
}
