import { NextResponse } from "next/server"

// PHIVOLCS API endpoint (mock for demonstration)
// In production, this would connect to the actual PHIVOLCS API
const PHIVOLCS_API_URL = "https://earthquake.phivolcs.dost.gov.ph/api"

export async function GET() {
  try {
    // In a real implementation, this would fetch from PHIVOLCS API
    // For now, we'll return mock data that simulates the API response

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Mock PHIVOLCS earthquake data
    const mockBulletins = [
      {
        id: `phivolcs-${Date.now()}-1`,
        title: "Magnitude 4.8 Earthquake - Cebu Province",
        content:
          "A magnitude 4.8 earthquake occurred at 3:45 PM today, 32 km southeast of Bogo City. The earthquake was felt at Intensity III in Bogo City. No damage expected. This is a tectonic earthquake with a depth of 18 kilometers.",
        severity: "medium",
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 minutes ago
        magnitude: 4.8,
        depth: 18,
        location: "32km SE of Bogo City, Cebu",
      },
      {
        id: `phivolcs-${Date.now()}-2`,
        title: "Weekly Seismic Summary - Northern Cebu",
        content:
          "PHIVOLCS recorded 8 earthquakes in Northern Cebu this week, ranging from M2.1 to M4.8. All earthquakes were of tectonic origin. The seismic activity is within normal levels. Residents are reminded to maintain earthquake preparedness.",
        severity: "low",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
        location: "Northern Cebu Region",
      },
    ]

    return NextResponse.json({
      success: true,
      data: mockBulletins,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error fetching PHIVOLCS bulletins:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch bulletins from PHIVOLCS",
      },
      { status: 500 },
    )
  }
}
