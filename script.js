const apikey =  "5ac35839ebac813fe2b97c7038ed9af2";
const apiurl = "https://api.openweathermap.org/data/2.5/weather? units=metric&q=";
const searchbox = document.querySelector('.search input');
const searchbtn = document.querySelector('.search button');



async function checkWeather(){
        let response = await fetch(apiurl + city + `&appid=${apikey}`)
        let data = await response.json()
        console.log(data);
         
        document.querySelector('.city').innerHTML = data.name;
        document .querySelector('.temp').innerHTML = Math.round(data.main.temp)+ "°C";
        document.querySelector('.humidity').innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";
}
checkWeather()
searchbtn.addEventListener('click', ()=>{
    checkWeather(searchbox.value)
})