import dotenv from 'dotenv';
dotenv.config();

// Load API key from environment variable
const API_KEY = process.env.WEATHER_API_KEY;

if (!API_KEY) {
    console.error("❌ Error: WEATHER_API_KEY environment variable is not set");
    process.exit(1);
}

const BASE_URL = "https://api.openweathermap.org/data/2.5";

const CITIES = [
    "Nairobi",
    "Mombasa",
    "Kisumu",
    "Eldoret",
    "Nakuru"
];


// Task 1: Fetch weather for one city
const fetchWeather = async (city) => {
    try {

        const response = await fetch(
            `${BASE_URL}/weather?q=${city},KE&appid=${API_KEY}&units=metric`
        );

        // Check if request failed
        if (!response.ok) {
            throw new Error(
                `Failed to fetch weather for ${city} (${response.status})`
            );
        }

        const data = await response.json();

        return data;

    } catch (error) {
        throw new Error(`Weather fetch error for ${city}: ${error.message}`);
    }
};


// Task 2: Parse weather data
const parseWeather = (data) => {
    return {
        city: data.name,
        country: data.sys.country,
        temp: Math.round(data.main.temp),
        humidity: data.main.humidity,
        description: data.weather[0].description
    };
};


// Task 3: Run report
const runReport = async () => {

    try {

        console.log("\n🌤️  Kenyan Cities Weather Report\n");

        // Fetch all cities simultaneously
        const results = await Promise.allSettled(
            CITIES.map(city => fetchWeather(city))
        );

        // Successful weather data
        const successful = [];

        // Process results
        results.forEach((result, index) => {

            if (result.status === "fulfilled") {

                successful.push(
                    parseWeather(result.value)
                );

            } else {

                console.log(
                    `❌ Skipping ${CITIES[index]}: ${result.reason.message}`
                );
            }
        });

        // Sort hottest to coolest
        successful.sort((a, b) => b.temp - a.temp);

        // Print city report
        successful.forEach((city, index) => {

            console.log(
                `${index + 1}. ${city.city}, ${city.country} | ` +
                `${city.temp}°C | ` +
                `${city.humidity}% humidity | ` +
                `${city.description}`
            );
        });

        // Summary
        if (successful.length > 0) {

            const hottest = successful[0];
            const coolest = successful[successful.length - 1];

            console.log("\n==============================");

            console.log(
                `Hottest : ${hottest.city} at ${hottest.temp}°C`
            );

            console.log(
                `Coolest : ${coolest.city} at ${coolest.temp}°C`
            );
        }

    } catch (error) {

        console.error(
            "❌ Report generation failed:",
            error.message
        );
    }
};


// Run the report
runReport();