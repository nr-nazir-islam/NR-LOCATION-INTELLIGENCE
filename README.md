# NR LOCATION INTELLIGENCE

A consent-based IP-location research dashboard. It does **not** request Android location permission and cannot obtain GPS-grade coordinates. IP geolocation is approximate and may identify an ISP gateway or VPN exit.

## Deploy dashboard to Vercel
1. Import this repository into Vercel.
2. Set the project root to `dashboard`.
3. Deploy. No build command is required; output is the static files in `dashboard`.
4. Open the deployed URL on your phone.

## Android companion
The `android` folder contains a minimal WebView wrapper. It requests only the normal `INTERNET` permission and opens the dashboard URL. Replace `https://YOUR-PROJECT.vercel.app/` in `MainActivity.kt` with your deployed URL.

Build with Android Studio (JDK 17, Android Gradle Plugin 8.5.2). The app only displays the dashboard while open; it is not a hidden/background tracker.

## Data and privacy
- The dashboard asks `ipwho.is` for approximate IP geolocation when opened and refreshes every 60 seconds.
- No account, device ID, pairing token, or persistent location history is included.
- The IP geolocation provider necessarily receives the request IP.
- Map tiles are provided by OpenStreetMap contributors through Leaflet.
- Never interpret IP coordinates as a precise device location.
