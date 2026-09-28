import "./InfoBox.css";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";

export default function InfoBox({ info }) {
    const INIT_URL =
        "https://plus.unsplash.com/premium_photo-1729600377083-bbe558d8b7a6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";


    const HOT_URL="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80";
    const COLD_URL= "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=800&q=80";
    const RAIN_URL= "https://images.unsplash.com/photo-1519692933481-e162a57d6721?auto=format&fit=crop&w=800&q=80";
    const CLOUD_URL =  "https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=800&q=80";

    return (
        <div className="InfoBox">
            <h1>Weather Information</h1>

            <Card className="weather-card">
                <CardMedia
                    sx={{ height: 180 }}
                    image={
                        info.humidity > 80
                            ? RAIN_URL
                            : info.temp >= 30
                            ? HOT_URL
                            : info.temp >= 20
                            ? CLOUD_URL
                            : COLD_URL
                    }
                    title="Weather"
                />

                <CardContent>
                    <Typography
                        gutterBottom
                        variant="h4"
                        component="div"
                        className="city-name"
                    >
                        {info.city}
                    </Typography>


                    <div className="weather-details">
                        <p>
                            🌡️ Temperature: <b>{info.temp}°C</b>
                        </p>

                        <p>
                            💧 Humidity: <b>{info.humidity}%</b>
                        </p>

                        <p>
                            🔽 Minimum Temperature:{" "}
                            <b>{info.tempMin}°C</b>
                        </p>

                        <p>
                            🔼 Maximum Temperature:{" "}
                            <b>{info.tempMax}°C</b>
                        </p>

                        <p>
                            🤗 Feels Like: <b>{info.feelsLike}°C</b>
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

