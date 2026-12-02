const URL = "https://api.open-meteo.com/v1/forecast";
export async function recupererMeteo(latitude,longitude){

 const response = await axios.get(URL, {
  params: {
    latitude: latitude,
    longitude: longitude,
    current: "temperature_2m,wind_speed_10m,precipitation,is_day,relative_humidity_2m,apparent_temperature",
    

}});

    
    return response.data
}

