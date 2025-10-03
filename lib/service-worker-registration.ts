// Service Worker registration utility
export async function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    try {
      const registration = await navigator.serviceWorker.register("/sw.js", {
        scope: "/",
      })

      console.log("[QuakeSafe] Service Worker registered:", registration.scope)

      // Check for updates
      registration.addEventListener("updatefound", () => {
        const newWorker = registration.installing
        if (newWorker) {
          newWorker.addEventListener("statechange", () => {
            if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
              console.log("[QuakeSafe] New content available, please refresh.")
              // You can show a notification to the user here
            }
          })
        }
      })

      return registration
    } catch (error) {
      console.error("[QuakeSafe] Service Worker registration failed:", error)
    }
  }
}

export async function unregisterServiceWorker() {
  if ("serviceWorker" in navigator) {
    const registration = await navigator.serviceWorker.ready
    await registration.unregister()
  }
}
