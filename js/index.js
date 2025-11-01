

var cityName;
var weatherArray=[];

   async function getWeatherData(city = "London"){
   var response= await fetch(`https://api.weatherapi.com/v1/forecast.json?key=c228ca9d942447d89f9194651252910&q=${city}&days=3`);
   var data = await response.json();
   weatherArray = data.forecast.forecastday; 
   cityName = data.location.name;

   console.log(weatherArray);

console.log(Array.isArray(weatherArray));
  
getWeather();


}
getWeatherData();

function getWeather(){
   var cartonaaa=''
   for(var i=0 ; i<weatherArray.length;i++){
      var day = weatherArray[i];
      cartonaaa+=`<div class="col-sm-12 col-md-6 col-lg-4 mt-4">
                    <div class="card">
                        <div class="weather-date text-white d-flex justify-content-between mx-2 mt-2">
                            <div class="day  ">
                                <h6>${getDayName(day.date)}</h6>
                                
                            </div>
                            <div class="date">
                                <h6>${day.date}</h6>
                            </div>
                        </div>
                        <div class="icon-weather mx-auto mt-5 fs-2 ">
                            <img src="https:${day.day.condition.icon} " alt="">
                            <h6 class=" text-white mb-1 mx-auto">${cityName}</h6>
                        </div>
                        <div class="temprature mx-auto mt-1 text-white">
                            <h3>${day.day.avgtemp_c}°C</h3>
                        </div>

                        <div class="humidty mt-5 d-flex  mx-auto">
                            <div class="hu-icon mt-2">
                                <i class="fa-solid fa-umbrella text-white fs-3  "></i>
                            </div>
                            <div class="hu-info text-white ms-1">
                                <h6> ${day.day.avghumidity}% <br> Humidity</h6></h6>
                              
                            </div>

                            <div class="hu-icon mt-2 ms-5">
                                <i class="fa-solid fa-wind text-white fs-3 "></i>
                            </div>
                            <div class="hu-info text-white ms-1">
                                <h6> ${day.day.maxwind_kph}  <br>km/h Wind</h6>
                              
                            </div>
                        </div>
                         
                    </div>
                </div>`
   }
   document.querySelector('.row').innerHTML=cartonaaa;
}

function getDayName(dateString) {
   var date = new Date(dateString);
   var options = { weekday: 'long' }; 
   return date.toLocaleDateString('en-US', options);
 }
 


document.getElementById("searchBtn").addEventListener("click", function () {
  var city = document.getElementById("searchInput").value.trim();
  console.log(city);
   if (city !== "") {
     getWeatherData(encodeURIComponent(city));
   } 
 });

 document.getElementById("searchInput").addEventListener("keypress", function (e) {
   if (e.key === "Enter") {
     const city = this.value.trim();
     if (city !== "") {
       getWeatherData(encodeURIComponent(city));
     }
   }
 });
 

 var navToggle=document.querySelector('.menu-icon');
 navToggle.addEventListener('click',function(){
    document.querySelector('.list_toggle').classList.toggle('d-none');
 });