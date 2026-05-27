
const weatherForm = document.querySelector(".weatherForm");
const cityName = document.querySelector(".cityName");
const card= document.querySelector(".card");
const apikey = ""; // Enter your OpenWeatherMap API key here

weatherForm.addEventListener("submit", async event =>{

    event.preventDefault();
    const city = cityName.value;
   
    if(city){
        try{
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);
        }
        catch(error){
            console.error(error);
            displayError(error);
        }
    }
    else{
        displayError("Please Enter a valid City");
    }
});

async function getWeatherData(city){
    if (!apikey) {
        throw new Error("API key is missing. Please add your OpenWeatherMap API key in index.js");
    }
    const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;
    const response = await fetch(apiurl);

    if(!response.ok){
        throw new Error("Couldn't find city data");
    }
    return await response.json();
}

function displayWeatherInfo(data){

    const {name: city,
        main: {temp, humidity},
        weather: [{description, id}]
    } = data;
    card.textContent="";
    card.style.display ="flex";

    const cityDisplay =document.createElement("h1");
    const tempDisplay =document.createElement("p");
    const humidityDisplay =document.createElement("p");
    const descriptionDisplay =document.createElement("p");
    const weatherEmoji =document.createElement("p");

    cityDisplay.textContent = city;
    tempDisplay.textContent = `${(temp-273.15).toFixed(1)}°C`;
    humidityDisplay.textContent =`${humidity}%`;
    descriptionDisplay.textContent =description;
    weatherEmoji.textContent = getWeatherEmoji(id);

    cityDisplay.classList.add("cityDisplay");
    tempDisplay.classList.add("tempDisplay");
    humidityDisplay.classList.add("humidityDisplay");
    descriptionDisplay.classList.add("descriptionDisplay");
    weatherEmoji.classList.add("weatherEmoji");

    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descriptionDisplay);
    card.appendChild(weatherEmoji);
    

}

function getWeatherEmoji(weatherId){
    switch(true){
        case (weatherId >= 200 && weatherId < 300):
            return "⛈️";
        case (weatherId >= 300 && weatherId < 400):
            return "🌧️";
        case (weatherId >= 500 && weatherId < 600):
            return "🌧️";
        case (weatherId >= 600 && weatherId < 700):
            return "❄️";
        case (weatherId >= 700 && weatherId < 800):
            return "🌫️";
        case (weatherId === 800):
            return "☀️";
        case (weatherId > 800 && weatherId < 900):
            return "☁️";
        default:
            return "❓";
    }
}

function displayError(message){
    const errorDisplay= document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");

    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errorDisplay);
}