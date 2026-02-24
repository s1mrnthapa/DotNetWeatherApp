async function getWeather() {
  try {
    const response = await fetch("http://localhost:5033/WeatherForecast");
    const data = await response.json();

    const container = document.getElementById("weatherContainer");
    container.innerHTML = "";

    data.forEach((item) => {
      const card = document.createElement("div");
      card.classList.add("weather-card");

      const date = new Date(item.date);
      const dayName = date.toLocaleDateString(undefined, { weekday: "short" });
      const icon = getIconForSummary(item.summary);

      card.innerHTML = `
          <div class="card-title"><div class="date">${dayName}</div></div>
          <div class="icon">${icon}</div>
          <div class="temp">${item.temperatureC}°</div>
          <div class="summary">${item.summary}</div>
          <div class="days">
            <div class="d"><span>Today</span><span>${item.temperatureC}°</span></div>
            <div class="d"><span>Tomorrow</span><span>${item.temperatureC}°</span></div>
            <div class="d"><span>Next</span><span>${item.temperatureC}°</span></div>
          </div>
        `;
      container.appendChild(card);
    });
  } catch (error) {
    console.error("Error fetching weather data: ", error);
  }
}
window.addEventListener("DOMContentLoaded", getWeather);

function getIconForSummary(summary) {
  if (!summary) return "🌤";
  const s = summary.toLowerCase();
  if (s.includes("sun") || s.includes("clear")) return "☀️";
  if (s.includes("cloud")) return "☁️";
  if (s.includes("rain") || s.includes("shower")) return "🌧️";
  if (s.includes("snow")) return "❄️";
  if (s.includes("wind")) return "🌬️";
  if (s.includes("thunder")) return "⛈️";
  return "🌤";
}
