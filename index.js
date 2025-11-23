let url="https://api.openweathermap.org/data/2.5/weather?appid=a1b457415096a04bc6b50d4824d6f812&units=metric&q="

const inpt=document.querySelector(".search input");
const btn=document.querySelector(".search button");
const weatherIcon=document.querySelector(".weather-icon")

async function getData(city){
    let p= await fetch(url + city);
    let data=await p.json();
    console.log(data);

    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=Math.round(data.main.temp) +"°c";
    document.querySelector(".humidity").innerHTML=data.main.humidity + "%";
    document.querySelector(".wind").innerHTML=data.wind.speed + "km/h";

    if(data.weather[0].main ==="Clouds"){
        weatherIcon.src="clouds.jpg"
    }
    else if(data.weather[0].main ==="Clear"){
        weatherIcon.src="clear.jpg"
    }
    else if(data.weather[0].main ==="Rain"){
        weatherIcon.src="rain.webp"
    }
    else if(data.weather[0].main ==="Deizzle"){
        weatherIcon.src="drizzle.png"
    }
    else if(data.weather[0].main ==="Mist"){
        weatherIcon.src="mist.png"
    }
    else if(data.weather[0].main ==="Snow"){
        weatherIcon.src="snow.jpg"
    }
}
btn.addEventListener("click", ()=>{
    getData(inpt.value);
});
