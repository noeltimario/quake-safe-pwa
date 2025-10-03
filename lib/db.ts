// IndexedDB utilities for offline storage
export interface EarthquakeReport {
  id: string
  intensity: "I" | "II" | "III" | "IV" | "V" | "VI" | "VII" | "VIII" | "IX" | "X"
  location: string
  description: string
  damageType: string[]
  timestamp: string
  synced: boolean
  syncedAt?: string
}

export interface EvacuationCenter {
  id: string
  name: string
  address: string
  latitude: number
  longitude: number
  capacity: number
  facilities: string[]
  contactNumber?: string
  type: "shelter" | "medical" | "relief"
}

export interface EmergencyContact {
  id: string
  name: string
  number: string
  type: "hotline" | "personal" | "family"
  priority: number
}

export interface SafetyGuide {
  id: string
  title: string
  phase: "before" | "during" | "after"
  content: string
  order: number
}

export interface PHIVOLCSBulletin {
  id: string
  title: string
  content: string
  timestamp: number
  severity: "info" | "advisory" | "warning" | "critical"
}

const DB_NAME = "quakesafe-db"
const DB_VERSION = 1

let db: IDBDatabase | null = null

export async function initDB(): Promise<IDBDatabase> {
  if (db) return db

  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onerror = () => reject(request.error)
    request.onsuccess = () => {
      db = request.result
      resolve(db)
    }

    request.onupgradeneeded = (event) => {
      const database = (event.target as IDBOpenDBRequest).result

      // Create object stores
      if (!database.objectStoreNames.contains("reports")) {
        const reportStore = database.createObjectStore("reports", { keyPath: "id" })
        reportStore.createIndex("synced", "synced", { unique: false })
        reportStore.createIndex("timestamp", "timestamp", { unique: false })
        reportStore.createIndex("syncedAt", "syncedAt", { unique: false })
      }

      if (!database.objectStoreNames.contains("evacuationCenters")) {
        database.createObjectStore("evacuationCenters", { keyPath: "id" })
      }

      if (!database.objectStoreNames.contains("emergencyContacts")) {
        const contactStore = database.createObjectStore("emergencyContacts", { keyPath: "id" })
        contactStore.createIndex("priority", "priority", { unique: false })
      }

      if (!database.objectStoreNames.contains("safetyGuides")) {
        const guideStore = database.createObjectStore("safetyGuides", { keyPath: "id" })
        guideStore.createIndex("phase", "phase", { unique: false })
        guideStore.createIndex("order", "order", { unique: false })
      }

      if (!database.objectStoreNames.contains("bulletins")) {
        const bulletinStore = database.createObjectStore("bulletins", { keyPath: "id" })
        bulletinStore.createIndex("timestamp", "timestamp", { unique: false })
      }
    }
  })
}

// Generic CRUD operations
export async function addItem<T>(storeName: string, item: T): Promise<void> {
  const database = await initDB()
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(storeName, "readwrite")
    const store = transaction.objectStore(storeName)
    const request = store.add(item)

    request.onsuccess = () => resolve()
    request.onerror = () => reject(request.error)
  })
}

export async function updateItem<T>(storeName: string, item: T): Promise<void> {
  const database = await initDB()
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(storeName, "readwrite")
    const store = transaction.objectStore(storeName)
    const request = store.put(item)

    request.onsuccess = () => resolve()
    request.onerror = () => reject(request.error)
  })
}

export async function getItem<T>(storeName: string, id: string): Promise<T | undefined> {
  const database = await initDB()
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(storeName, "readonly")
    const store = transaction.objectStore(storeName)
    const request = store.get(id)

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function getAllItems<T>(storeName: string): Promise<T[]> {
  const database = await initDB()
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(storeName, "readonly")
    const store = transaction.objectStore(storeName)
    const request = store.getAll()

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function deleteItem(storeName: string, id: string): Promise<void> {
  const database = await initDB()
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(storeName, "readwrite")
    const store = transaction.objectStore(storeName)
    const request = store.delete(id)

    request.onsuccess = () => resolve()
    request.onerror = () => reject(request.error)
  })
}

// Specific helper functions
export async function getUnsyncedReports(): Promise<EarthquakeReport[]> {
  const database = await initDB()
  return new Promise((resolve, reject) => {
    const transaction = database.transaction("reports", "readonly")
    const store = transaction.objectStore("reports")
    const index = store.index("synced")
    const request = index.getAll(false)

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function getSafetyGuidesByPhase(phase: "before" | "during" | "after"): Promise<SafetyGuide[]> {
  const database = await initDB()
  return new Promise((resolve, reject) => {
    const transaction = database.transaction("safetyGuides", "readonly")
    const store = transaction.objectStore("safetyGuides")
    const index = store.index("phase")
    const request = index.getAll(phase)

    request.onsuccess = () => {
      const guides = request.result as SafetyGuide[]
      resolve(guides.sort((a, b) => a.order - b.order))
    }
    request.onerror = () => reject(request.error)
  })
}
