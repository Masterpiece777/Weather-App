import { useState } from "react";
import SearchBox from "./SearchBox.jsx";
import InfoBox from "./infoBox.jsx";
import "./SearchBox.css";

function App() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        feelsLike: 24.84,
        temp: 25.05,
        tempMin: 25.05,
        tempMax: 25.04,
        humidity: 47,
    });

    const updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    };

    return (
        <div className="App">
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} />
        </div>
    );
}

export default App;

