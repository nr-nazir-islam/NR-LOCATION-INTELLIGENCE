# NR LOCATION INTELLIGENCE + SECURITY TEST LAB

A consent-based IP-location research dashboard and browser/device security check page.

## Vercel deployment
1. Import this repository into Vercel.
2. Set the project root to `dashboard`.
3. Deploy as a static site.
4. Security checks are available at `/security.html`.

## Location dashboard
The main page uses IP geolocation for an approximate network location. It is not GPS and may show an ISP, mobile carrier gateway, or VPN exit point.

## Security Test Lab
The `/security.html` page runs real, non-invasive checks in the current browser session:
- HTTPS and secure-context status
- Non-prompting permission-state queries where supported
- Notification permission state without requesting access
- Public IP lookup and approximate IP region

Browser restrictions mean a website cannot inspect system DNS configuration, all installed apps, other apps' permissions, local open ports, or private files. Such checks require appropriate OS-level tooling and explicit authorization. No bypass/exploit functionality is included.

## Android companion
The Android WebView wrapper uses the normal INTERNET manifest permission only. Replace the placeholder Vercel URL in `android/app/src/main/java/com/nr/locationintelligence/MainActivity.kt` after deployment. The app displays the site only while open; it is not a background tracker.

## Privacy
No device ID, pairing token, account, or persistent location history is stored by this project. The IP geolocation provider receives the request IP when a lookup is run. Map tiles are supplied by OpenStreetMap contributors through Leaflet.
