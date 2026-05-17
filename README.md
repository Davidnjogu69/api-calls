# 🌤️ City Weather Comparator

A Node.js application that fetches live weather data for Kenyan cities using the OpenWeatherMap API and displays a ranked temperature report.

## 🚀 Features

- Fetch live weather data
- Compare temperatures across cities
- Sort cities from hottest to coolest
- Handle failed API requests gracefully
- Display humidity and weather conditions

## 🛠️ Technologies

- JavaScript (ES6+)
- Node.js
- OpenWeatherMap API
- async/await
- Promise.allSettled()

## ▶️ Run the Project

```bash
npm install
node challenge.js
```

## 🔑 API Key

Replace:

```javascript
const API_KEY = "your_api_key_here";
```

With your OpenWeatherMap API key.

## 📊 Example Output

```text
1. Mombasa, KE | 31°C | 78% humidity | light rain
2. Nairobi, KE | 22°C | 65% humidity | few clouds

Hottest : Mombasa at 31°C
Coolest : Eldoret at 18°C
```
