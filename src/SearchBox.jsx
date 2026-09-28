
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";

export default function SearchBox({ updateInfo }) {
    const [city, setCity] = useState("");

    const API_URL =
        "https://api.openweathermap.org/data/2.5/weather";

    const API_KEY =
        "4622bb8ce31b12cd28b52b6dc729d6db";

    const getWeatherInfo = async () => {
        try {
            let response = await fetch(
                `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
            );

            let jsonResponse = await response.json();

            if (!response.ok) {
                alert(jsonResponse.message || "City not found");
                return;
            }

            let result = {
                city: jsonResponse.name,
                temp: jsonResponse.main.temp,
                tempMin: jsonResponse.main.temp_min,
                tempMax: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feelsLike: jsonResponse.main.feels_like,
            };

            updateInfo(result);
        } catch (error) {
            console.log(error);
            alert("Something went wrong. Please try again.");
        }
    };

    const handleChange = (event) => {
        setCity(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (city.trim() === "") {
            return;
        }

        getWeatherInfo();
        setCity("");
    };

    return (
        <div className="SearchBox">
            <h2>🌦️ Weather App</h2>

            <h3>Search for the weather</h3>

            <form onSubmit={handleSubmit}>
                <TextField
                    id="city"
                    label="City name"
                    variant="outlined"
                    required
                    value={city}
                    onChange={handleChange}
                    className="city-input"
                />

                <Button
                    variant="contained"
                    type="submit"
                    className="search-button"
                >
                    Search
                </Button>
            </form>
        </div>
    );
}

