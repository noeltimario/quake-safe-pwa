"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { BottomNav } from "@/components/bottom-nav"
import { Phone, ChevronLeft, Plus, Trash2, AlertCircle, PhoneCall } from "lucide-react"
import Link from "next/link"
import { initDB, getAllItems, addItem, deleteItem, type EmergencyContact } from "@/lib/db"
import { EMERGENCY_CONTACTS } from "@/lib/seed-data"

export default function EmergencyPage() {
  const [contacts, setContacts] = useState<EmergencyContact[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newContact, setNewContact] = useState({ name: "", number: "" })

  useEffect(() => {
    loadContacts()
  }, [])

  async function loadContacts() {
    try {
      await initDB()

      // Check if contacts exist, if not seed them
      const existingContacts = await getAllItems<EmergencyContact>("emergencyContacts")
      if (existingContacts.length === 0) {
        // Seed the database
        for (const contact of EMERGENCY_CONTACTS) {
          await addItem("emergencyContacts", contact)
        }
        setContacts(EMERGENCY_CONTACTS)
      } else {
        setContacts(existingContacts.sort((a, b) => a.priority - b.priority))
      }
    } catch (error) {
      console.error("Error loading emergency contacts:", error)
    } finally {
      setLoading(false)
    }
  }

  async function handleAddContact() {
    if (!newContact.name || !newContact.number) return

    try {
      const contact: EmergencyContact = {
        id: `personal-${Date.now()}`,
        name: newContact.name,
        number: newContact.number,
        type: "personal",
        priority: 999,
      }

      await addItem("emergencyContacts", contact)
      setContacts([...contacts, contact])
      setNewContact({ name: "", number: "" })
      setShowAddForm(false)
    } catch (error) {
      console.error("Error adding contact:", error)
    }
  }

  async function handleDeleteContact(id: string) {
    try {
      await deleteItem("emergencyContacts", id)
      setContacts(contacts.filter((c) => c.id !== id))
    } catch (error) {
      console.error("Error deleting contact:", error)
    }
  }

  function makeCall(number: string) {
    window.location.href = `tel:${number}`
  }

  const hotlines = contacts.filter((c) => c.type === "hotline")
  const personalContacts = contacts.filter((c) => c.type === "personal" || c.type === "family")

  if (loading) {
    return (
      <div className="min-h-screen pb-20 flex items-center justify-center">
        <div className="text-center space-y-2">
          <Phone className="h-12 w-12 text-destructive mx-auto animate-pulse" />
          <p className="text-muted-foreground">Loading emergency contacts...</p>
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
            <Phone className="h-5 w-5 text-destructive" />
            <h1 className="text-lg font-bold">Emergency SOS</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container px-4 py-6 space-y-6">
        {/* Hero */}
        <Card className="border-destructive/20 bg-gradient-to-br from-card to-card/50">
          <CardHeader>
            <CardTitle className="text-xl text-balance">Emergency Contacts</CardTitle>
            <CardDescription className="text-pretty">
              Quick access to emergency hotlines and personal contacts. All numbers are available offline.
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Emergency Alert */}
        <Card className="border-destructive/50 bg-destructive/5">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
              <div className="flex-1 space-y-2">
                <p className="text-sm font-medium text-destructive">In case of immediate danger</p>
                <p className="text-sm text-muted-foreground">
                  Call 911 for immediate emergency response. Stay calm and provide your location clearly.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Emergency Hotlines */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Emergency Hotlines</h2>
          <div className="grid gap-3">
            {hotlines.map((contact) => (
              <Card key={contact.id} className="overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <CardTitle className="text-base">{contact.name}</CardTitle>
                      <CardDescription className="text-lg font-mono mt-1">{contact.number}</CardDescription>
                    </div>
                    <Badge variant="outline" className="shrink-0">
                      Hotline
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button
                    variant="default"
                    size="sm"
                    className="w-full bg-destructive hover:bg-destructive/90"
                    onClick={() => makeCall(contact.number)}
                  >
                    <PhoneCall className="h-4 w-4 mr-2" />
                    Call Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Personal Contacts */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Personal Contacts</h2>
            <Button variant="outline" size="sm" onClick={() => setShowAddForm(!showAddForm)} className="gap-1">
              <Plus className="h-4 w-4" />
              Add
            </Button>
          </div>

          {showAddForm && (
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-base">Add Personal Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="Contact name"
                    value={newContact.name}
                    onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="number">Phone Number</Label>
                  <Input
                    id="number"
                    type="tel"
                    placeholder="+63 XXX XXX XXXX"
                    value={newContact.number}
                    onChange={(e) => setNewContact({ ...newContact, number: e.target.value })}
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleAddContact} className="flex-1">
                    Save Contact
                  </Button>
                  <Button variant="outline" onClick={() => setShowAddForm(false)} className="flex-1 bg-transparent">
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {personalContacts.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center text-muted-foreground">
                <Phone className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No personal contacts added yet.</p>
                <p className="text-sm mt-1">Add family and emergency contacts for quick access.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-3">
              {personalContacts.map((contact) => (
                <Card key={contact.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <CardTitle className="text-base">{contact.name}</CardTitle>
                        <CardDescription className="text-lg font-mono mt-1">{contact.number}</CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="shrink-0 text-destructive hover:text-destructive"
                        onClick={() => handleDeleteContact(contact.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full bg-transparent"
                      onClick={() => makeCall(contact.number)}
                    >
                      <PhoneCall className="h-4 w-4 mr-2" />
                      Call
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Info Card */}
        <Card className="bg-muted/50">
          <CardHeader>
            <CardTitle className="text-base">Emergency Call Tips</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• Stay calm and speak clearly</p>
            <p>• Provide your exact location and landmarks</p>
            <p>• Describe the emergency situation</p>
            <p>• Follow the operator's instructions</p>
            <p>• Don't hang up until told to do so</p>
          </CardContent>
        </Card>
      </main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  )
}
