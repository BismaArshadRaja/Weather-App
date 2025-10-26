let apiKey = 'c5b31f8d64c5046022de105fc8a6a826';

let cityName = document.querySelector('#city figcaption');
let form = document.querySelector("#form");
let temperature = document.querySelector('.temperature');
let description = document.querySelector('#description');
let valueSearch = document.getElementById('valueSearch');
let clouds = document.getElementById('cloud');
let humidity = document.getElementById('Humidity');
let pressure = document.getElementById('Pressure');
let main = document.querySelector('main');
let flag = document.querySelector('#city img');

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (valueSearch.value.trim() !== '') {
    searchWeather(valueSearch.value);
  }
});

const searchWeather = (city) => {
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => response.json())
    .then(data => {
      if (data.cod == 200) {
        cityName.innerText = data.name;
        flag.src = `https://flagsapi.com/${data.sys.country}/shiny/32.png`;
        temperature.querySelector('img').src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
        temperature.querySelector('span').innerText = Math.round(data.main.temp);
        description.innerText = data.weather[0].description;
        clouds.innerText = data.clouds.all;
        humidity.innerText = data.main.humidity;
        pressure.innerText = data.main.pressure;
      } else {
        main.classList.add('error');
        setTimeout(() => main.classList.remove('error'), 1000);
      }
      valueSearch.value = '';
    })
    .catch(error => {
      console.error('Error fetching data:', error);
      main.classList.add('error');
      setTimeout(() => main.classList.remove('error'), 1000);
    });
};

// Default city when page loads
const initApp = () => {
  searchWeather('London');
};

initApp();
