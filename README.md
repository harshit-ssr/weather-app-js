# 🌤️ Weather App

A weather application that fetches real-time weather data from the OpenWeatherMap API and displays city weather information.

## What It Does

Type a city name, submit the form, and the app fetches weather data from the OpenWeatherMap API — displaying the city name, temperature (converted from Kelvin to Celsius), humidity, weather description, and a weather emoji. Includes error handling for invalid cities.

## What I Learned

- **`async/await` & `fetch()`** — Making asynchronous HTTP requests to an external API and waiting for the response. This was my first time working with async JavaScript!
- **API Integration** — Using the OpenWeatherMap API with query parameters (`q=city`, `appid=key`).
- **JSON Parsing** — Calling `.json()` on the fetch response to convert raw data into usable JavaScript objects.
- **Destructuring** — Pulling out nested properties from the API response using object destructuring: `const {name: city, main: [temp, humidity], weather: [{description, id}]} = data`.
- **Dynamic DOM Creation** — Using `document.createElement()` and `appendChild()` to build the weather card entirely in JavaScript instead of pre-writing HTML.
- **`event.preventDefault()`** — Preventing the form's default submit behavior so the page doesn't reload.
- **Error Handling** — Using `try/catch` and `throw new Error()` for graceful error handling when the city isn't found.

## What I Did Differently

- **Kelvin to Celsius conversion** — The API returns temperature in Kelvin. I added the conversion `(temp - 273.15).toFixed(1)` to show Celsius with one decimal place.
- **Card-based display** — Instead of updating static text, I clear the card and dynamically create new elements each time, keeping the UI fresh.
- **CSS classes via JavaScript** — Added classes like `cityDisplay`, `tempDisplay`, etc. programmatically to style each piece of info differently.
- **Separate error display function** — Created a dedicated `displayError()` function that renders errors inside the same card area, not as browser alerts.

> **Note:** The `getWeatherEmoji()` function is defined but not yet implemented — it was planned to map weather condition IDs to emoji icons.

## Tech Stack

- HTML (Forms)
- CSS
- JavaScript (`async/await`, `fetch`, DOM creation, API integration)

## Getting a Free API Key

This app requires an API key from OpenWeatherMap to fetch live weather data. Follow these steps to get one for free:

1. Go to the [OpenWeatherMap website](https://openweathermap.org/) and sign up for a free account.
2. Once logged in, navigate to the **API keys** tab on your member dashboard page.
3. You will see a default key generated for you, or you can generate a new one by giving it a name.
4. Copy the API key.
5. Open `index.js` in your editor and locate the line:
   ```javascript
   const apikey = ""; // Enter your OpenWeatherMap API key here
   ```
6. Paste your copied API key inside the quotes:
   ```javascript
   const apikey = "YOUR_API_KEY_HERE";
   ```

> ⚠️ **Note:** It can take up to **10 to 20 minutes** for a brand new API key to be activated by OpenWeatherMap. If you receive a `401 Unauthorized` or "city not found" error immediately after signing up, wait a few minutes and try again.

## How to Run

1. Configure your API key in `index.js` as described above.
2. Open `index.html` directly in any web browser.
3. Enter a city name (e.g., "Delhi", "New York") and click **Get Weather**.

## Troubleshooting & CORS Issues

### Does this project have CORS issues?
The OpenWeatherMap API natively supports **Cross-Origin Resource Sharing (CORS)** with `Access-Control-Allow-Origin: *`. This means you can run the project directly by double-clicking the `index.html` file (`file://` protocol) in your web browser without encountering CORS blockages.

### Potential Issues and Solutions

* **Network / CORS Errors:**
  * **Ad-blockers & Privacy Extensions:** Some strict extensions (like uBlock Origin, Privacy Badger, or Brave browser's shields) block external API connections. If the request fails, try disabling shields or pausing ad-blockers for this page.
  * **Corporate Firewalls / Proxies:** If you are on a restricted network (like school or office Wi-Fi), external API requests might be blocked. Try switching networks.
  * **Running on a Local Server:** If your browser has extremely strict local file origin policies, you can run a lightweight local development server instead of opening the file directly. You can run one using:
    * **VS Code:** Install the "Live Server" extension and click "Go Live".
    * **Python:** Run `python3 -m http.server 8000` in the directory, then visit `http://localhost:8000`.
    * **Node.js:** Run `npx serve` in the directory.
* **401 Unauthorized Error:**
  * Verify that you copied the key exactly and that it has been at least 15 minutes since your key was created.
