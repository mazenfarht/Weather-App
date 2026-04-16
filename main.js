let inputCity = document.getElementById("inputCity");
let btnSearch = document.getElementById("btn");
let weatherView = document.getElementById("label-box");

const apiKey = "f7cd0101c119c6fccb0fb33ff720f693";

btnSearch.addEventListener("click", async () => {
  const city = inputCity.value.trim();

  // ❌ لو فاضي
  if (city === "") {
    weatherView.innerHTML = "<p>Please enter a city name...</p>";
    return;
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    // ❌ لو المدينة مش موجودة
    if (data.cod !== 200) {
      weatherView.innerHTML = "<p>City not found...!</p>";
      return;
    }

    // ✔ عرض البيانات
    weatherView.innerHTML = `
      <h2>${data.name}</h2>
      <p>🌡 Temp: ${data.main.temp}°C</p>
      <p>☁ Weather: ${data.weather[0].description}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
    `;
  } catch (error) {
    weatherView.innerHTML = "<p>Error fetching data</p>";
    console.log(error);
  }
});
