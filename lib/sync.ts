import { getAllItems, updateItem, addItem, type Bulletin, type EarthquakeReport } from "./db"

// Sync bulletins from PHIVOLCS API
export async function syncBulletins(): Promise<{ success: boolean; count: number; error?: string }> {
  try {
    const response = await fetch("/api/sync/bulletins")
    const result = await response.json()

    if (!result.success) {
      return { success: false, count: 0, error: result.error }
    }

    // Get existing bulletins to avoid duplicates
    const existingBulletins = await getAllItems<Bulletin>("bulletins")
    const existingIds = new Set(existingBulletins.map((b) => b.id))

    // Add new bulletins to IndexedDB
    let newCount = 0
    for (const bulletin of result.data) {
      if (!existingIds.has(bulletin.id)) {
        await addItem("bulletins", bulletin)
        newCount++
      }
    }

    return { success: true, count: newCount }
  } catch (error) {
    console.error("Error syncing bulletins:", error)
    return { success: false, count: 0, error: "Network error" }
  }
}

// Sync local earthquake reports to PHIVOLCS
export async function syncReports(): Promise<{ success: boolean; count: number; error?: string }> {
  try {
    // Get all unsynced reports
    const allReports = await getAllItems<EarthquakeReport>("earthquakeReports")
    const unsyncedReports = allReports.filter((report) => !report.synced)

    if (unsyncedReports.length === 0) {
      return { success: true, count: 0 }
    }

    // Send reports to API
    const response = await fetch("/api/sync/reports", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(unsyncedReports),
    })

    const result = await response.json()

    if (!result.success) {
      return { success: false, count: 0, error: result.error }
    }

    // Update reports as synced in IndexedDB
    for (const report of result.data.reports) {
      await updateItem("earthquakeReports", report.id, report)
    }

    return { success: true, count: result.data.synced }
  } catch (error) {
    console.error("Error syncing reports:", error)
    return { success: false, count: 0, error: "Network error" }
  }
}

// Sync all data (bulletins and reports)
export async function syncAll(): Promise<{
  bulletins: { success: boolean; count: number; error?: string }
  reports: { success: boolean; count: number; error?: string }
}> {
  const [bulletinsResult, reportsResult] = await Promise.all([syncBulletins(), syncReports()])

  return {
    bulletins: bulletinsResult,
    reports: reportsResult,
  }
}

// Check if online and auto-sync
export function setupAutoSync(intervalMinutes = 15) {
  // Initial sync when online
  if (navigator.onLine) {
    syncAll().then((result) => {
      console.log("[v0] Initial sync completed:", result)
    })
  }

  // Listen for online event
  window.addEventListener("online", () => {
    console.log("[v0] Device is online, syncing data...")
    syncAll().then((result) => {
      console.log("[v0] Online sync completed:", result)
    })
  })

  // Periodic sync when online
  setInterval(
    () => {
      if (navigator.onLine) {
        syncAll().then((result) => {
          console.log("[v0] Periodic sync completed:", result)
        })
      }
    },
    intervalMinutes * 60 * 1000,
  )
}
