// Seed data for offline-first functionality
import type { SafetyGuide, EvacuationCenter, EmergencyContact, Bulletin } from "./db"

export const SAFETY_GUIDES: SafetyGuide[] = [
  // Before Earthquake
  {
    id: "before-1",
    title: "Prepare an Emergency Kit",
    phase: "before",
    content:
      "Assemble a disaster supply kit with water (1 gallon per person per day for 3 days), non-perishable food, flashlight, battery-powered radio, first aid kit, medications, and important documents in waterproof container.",
    order: 1,
  },
  {
    id: "before-2",
    title: "Secure Your Home",
    phase: "before",
    content:
      "Secure heavy furniture and appliances to walls. Store breakable items in low, closed cabinets. Identify safe spots in each room (under sturdy tables, against interior walls).",
    order: 2,
  },
  {
    id: "before-3",
    title: "Create a Family Emergency Plan",
    phase: "before",
    content:
      "Establish a meeting place and communication plan. Ensure all family members know how to Drop, Cover, and Hold On. Practice earthquake drills regularly.",
    order: 3,
  },
  {
    id: "before-4",
    title: "Know Your Evacuation Routes",
    phase: "before",
    content:
      "Identify evacuation centers near your home and workplace. Plan multiple routes to reach them. Keep a map in your emergency kit.",
    order: 4,
  },

  // During Earthquake
  {
    id: "during-1",
    title: "Drop, Cover, and Hold On",
    phase: "during",
    content:
      "DROP to your hands and knees. Take COVER under a sturdy desk or table. HOLD ON to your shelter and be prepared to move with it until shaking stops.",
    order: 1,
  },
  {
    id: "during-2",
    title: "If Indoors",
    phase: "during",
    content:
      "Stay inside. Do NOT run outside. Stay away from windows, mirrors, and heavy objects that could fall. If in bed, stay there and cover your head with a pillow.",
    order: 2,
  },
  {
    id: "during-3",
    title: "If Outdoors",
    phase: "during",
    content:
      "Move away from buildings, streetlights, and utility wires. Once in the open, Drop, Cover, and Hold On. Stay there until shaking stops.",
    order: 3,
  },
  {
    id: "during-4",
    title: "If in a Vehicle",
    phase: "during",
    content:
      "Pull over to a safe location away from buildings, trees, overpasses, and utility wires. Stay inside with seatbelt fastened. Do not attempt to drive until shaking stops.",
    order: 4,
  },

  // After Earthquake
  {
    id: "after-1",
    title: "Check for Injuries",
    phase: "after",
    content:
      "Check yourself and others for injuries. Provide first aid if trained. Do not move seriously injured persons unless they are in immediate danger.",
    order: 1,
  },
  {
    id: "after-2",
    title: "Inspect Your Home",
    phase: "after",
    content:
      "Check for structural damage, gas leaks, and electrical damage. If you smell gas or suspect a leak, turn off the main valve and leave immediately. Do not use matches or lighters.",
    order: 2,
  },
  {
    id: "after-3",
    title: "Expect Aftershocks",
    phase: "after",
    content:
      "Aftershocks can occur minutes, days, or even months after the main quake. Be ready to Drop, Cover, and Hold On if you feel shaking.",
    order: 3,
  },
  {
    id: "after-4",
    title: "Stay Informed",
    phase: "after",
    content:
      "Listen to battery-powered radio for emergency information and instructions. Check PHIVOLCS bulletins for updates. Follow instructions from local authorities.",
    order: 4,
  },
  {
    id: "after-5",
    title: "Help Your Community",
    phase: "after",
    content:
      "Report damage and urgent needs through QuakeSafe. Check on neighbors, especially elderly or disabled persons. Volunteer at evacuation centers if able.",
    order: 5,
  },
]

export const EVACUATION_CENTERS: EvacuationCenter[] = [
  {
    id: "evac-1",
    name: "Bogo City Sports Complex",
    address: "Poblacion, Bogo City, Cebu",
    latitude: 11.0486,
    longitude: 124.0064,
    capacity: 500,
    facilities: ["Medical Station", "Food Distribution", "Sleeping Area", "Sanitation"],
    contactNumber: "(032) 251-1234",
    type: "shelter",
  },
  {
    id: "evac-2",
    name: "Bogo City Central School",
    address: "Bungtod, Bogo City, Cebu",
    latitude: 11.0512,
    longitude: 124.0089,
    capacity: 300,
    facilities: ["Sleeping Area", "Sanitation", "Water Supply"],
    contactNumber: "(032) 251-2345",
    type: "shelter",
  },
  {
    id: "evac-3",
    name: "Bogo District Hospital",
    address: "Cogon, Bogo City, Cebu",
    latitude: 11.0445,
    longitude: 124.0123,
    capacity: 150,
    facilities: ["Emergency Room", "Medical Supplies", "Ambulance"],
    contactNumber: "(032) 251-3456",
    type: "medical",
  },
  {
    id: "evac-4",
    name: "Barangay Taytayan Covered Court",
    address: "Taytayan, Bogo City, Cebu",
    latitude: 11.0567,
    longitude: 124.0145,
    capacity: 200,
    facilities: ["Sleeping Area", "Food Distribution", "Sanitation"],
    contactNumber: "(032) 251-4567",
    type: "shelter",
  },
  {
    id: "evac-5",
    name: "Bogo City Relief Operations Center",
    address: "City Hall Compound, Bogo City, Cebu",
    latitude: 11.0498,
    longitude: 124.0078,
    capacity: 100,
    facilities: ["Relief Goods", "Information Desk", "Communication Center"],
    contactNumber: "(032) 251-5678",
    type: "relief",
  },
]

export const EMERGENCY_CONTACTS: EmergencyContact[] = [
  {
    id: "hotline-1",
    name: "PHIVOLCS Hotline",
    number: "(02) 8426-1468",
    type: "hotline",
    priority: 1,
  },
  {
    id: "hotline-2",
    name: "National Emergency Hotline",
    number: "911",
    type: "hotline",
    priority: 2,
  },
  {
    id: "hotline-3",
    name: "Bogo City Disaster Risk Reduction",
    number: "(032) 251-1000",
    type: "hotline",
    priority: 3,
  },
  {
    id: "hotline-4",
    name: "Philippine Red Cross - Cebu",
    number: "(032) 255-5000",
    type: "hotline",
    priority: 4,
  },
  {
    id: "hotline-5",
    name: "Bogo City Police Station",
    number: "(032) 251-2000",
    type: "hotline",
    priority: 5,
  },
  {
    id: "hotline-6",
    name: "Bogo Fire Station",
    number: "(032) 251-3000",
    type: "hotline",
    priority: 6,
  },
]

export const SAMPLE_BULLETINS: Bulletin[] = [
  {
    id: "bulletin-1",
    title: "Magnitude 5.2 Earthquake - Bohol Sea",
    content:
      "A magnitude 5.2 earthquake occurred at 2:34 PM today in the Bohol Sea, approximately 45 km northeast of Bogo City. The earthquake was felt at Intensity IV in Bogo City and surrounding areas. No tsunami threat. Aftershocks are expected. Stay alert and follow safety protocols.",
    severity: "high",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    magnitude: 5.2,
    depth: 15,
    location: "Bohol Sea, 45km NE of Bogo City",
  },
  {
    id: "bulletin-2",
    title: "Aftershock Advisory - Bohol Sea Earthquake",
    content:
      "Following the M5.2 earthquake earlier today, several aftershocks have been recorded. The strongest aftershock measured M3.8. Residents are advised to remain vigilant and be prepared for additional aftershocks in the coming days. Inspect buildings for damage before re-entry.",
    severity: "medium",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
    magnitude: 3.8,
    location: "Bohol Sea region",
  },
  {
    id: "bulletin-3",
    title: "Earthquake Drill Reminder - October 2025",
    content:
      "PHIVOLCS reminds all residents to participate in the nationwide earthquake drill scheduled for October 15, 2025 at 10:00 AM. Practice Drop, Cover, and Hold On. Review your family emergency plan and check your emergency kit supplies.",
    severity: "low",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
  },
  {
    id: "bulletin-4",
    title: "Seismic Activity Update - Cebu Region",
    content:
      "PHIVOLCS has recorded increased seismic activity in the Cebu region over the past week. A total of 12 minor earthquakes (M2.0-M3.5) have been detected. This is within normal background seismicity. No immediate threat, but residents should maintain earthquake preparedness.",
    severity: "low",
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    location: "Cebu Region",
  },
]
