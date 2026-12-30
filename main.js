let canvas;
let ctx;
let video;
let textarea;
let CURRENT_POSITION;
let lat;
let lon;
let actualDistanceMiles;
let actualDistanceKilo;
let lat1Data;
let lat2Data;
let lon1Data;
let lon2Data;
let counter = 0;
let stopWatching = 0;
let stats;

function main() {
    textarea = document.getElementById("myTextArea");

    const imageURLData = localStorage.getItem("geo-pic");

    const textAreaData = localStorage.getItem("text-data");

    const dateLocalData = localStorage.getItem("date-data");

    const locationData = localStorage.getItem("coords-data");

    const lat1Info = localStorage.getItem("lat-1-save");

    const lat2Info = localStorage.getItem("lat-2-save");

    const lon1Info = localStorage.getItem("lon-1-save");

    const lon2Info = localStorage.getItem("lon-2-save");

    const distanceInfo = localStorage.getItem("distanceData");

    const KiloInfo = localStorage.getItem("distanceDataKilo");

    const themeData = localStorage.getItem("themeCounter");

    if(themeData % 2 == 0) {
        document.body.style.backgroundColor = "Midnightblue"
        document.body.style.color = "White";
        document.getElementById("changeColors").innerHTML = "Theme: Dark"
    } else {
        document.body.style.backgroundColor = "White"
        document.body.style.color = "Black";
        document.getElementById("changeColors").innerHTML = "Theme: Light";
    }

    document.getElementById("myPic").setAttribute("src", imageURLData);
    document.getElementById("locationOutput").textContent = locationData;
    document.getElementById("lat1").value = lat1Info;
    document.getElementById("lat2").value = lat2Info;
    document.getElementById("lon1").value = lon1Info;
    document.getElementById("lon2").value = lon2Info;
    document.getElementById("distanceOutput").textContent = "Distance: "+distanceInfo+" Miles | "+KiloInfo+" Kilometers";
    textarea.innerHTML = dateLocalData+": "+textAreaData;
    if(textarea.value == "null: null") {
        textarea.innerHTML = "";
    }
    if(document.getElementById("distanceOutput").textContent == "Distance: null Miles | null Kilometers") {
        document.getElementById("distanceOutput").textContent = "";
    }
}

function startVideo() {
    navigator.mediaDevices.getUserMedia({video: {
        audio: false,
        facingMode: 'environment'
    }}) .then((stream) => {
        video = document.querySelector("video");
        video.srcObject = stream;
        document.getElementById("videoStatus").style.color = "Lightgreen";
        document.getElementById("videoStatus").style.fontSize = "large";
        document.getElementById("videoStatus").textContent = "Success";
        video.play();
    }) .catch((error) => {
        document.getElementById("videoStatus").style.color = "Red";
        document.getElementById("videoStatus").style.fontSize = "large";
        document.getElementById("videoStatus").textContent = "Error";
        alert(error);
    })
}

function snapPhoto() {
    canvas = document.getElementById("myCanvas");
    ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageURL = canvas.toDataURL(); // converts to base64 string
    localStorage.setItem("geo-pic", imageURL);
}

function deletePhoto() {
    localStorage.removeItem("geo-pic");
    document.getElementById("myPic").setAttribute("src", "")
}

function deleteSessionPhoto() {
    localStorage.removeItem("geo-pic");
    canvas.remove(video);
}

function saveText() {
    textarea = document.getElementById("myTextArea");
    const date = document.getElementById("dateInput");
    localStorage.setItem("text-data", textarea.value);
    localStorage.setItem("date-data", date.value);
}

function deleteText() {

    localStorage.removeItem("text-data");

    localStorage.removeItem("date-data");

    textarea.innerHTML = "";
}

function getLocation() {
    function successCall(position) {
        lat = position.coords.latitude;
        lon = position.coords.longitude;
        CURRENT_POSITION = lat+", "+lon;
        document.getElementById("locationStatus").style.color = "Lightgreen";
        document.getElementById("locationStatus").style.fontSize = "large";
        document.getElementById("locationStatus").textContent = "";
        document.getElementById("locationOutput").textContent = CURRENT_POSITION;
    }
    
    function errorCall(error) {
        document.getElementById("locationStatus").style.color = "Red";
        document.getElementById("locationStatus").style.fontSize = "large";
        document.getElementById("locationStatus").textContent = "";
    }

    stats = navigator.geolocation.watchPosition(successCall, errorCall, {
        enableHighAccuracy: true
    });
}

function saveLocation() {
    localStorage.setItem("coords-data", CURRENT_POSITION);
}

function deleteLocation() {
    localStorage.removeItem("coords-data");

    document.getElementById("locationOutput").textContent = "";
}

function readText() {
    const readText = textarea.value;
    const utterance = new SpeechSynthesisUtterance(readText);
    speechSynthesis.speak(utterance);
}

function getDistance() {

    let lat1 = degToRadians(document.getElementById("lat1").value);
    let lon1 = degToRadians(document.getElementById("lon1").value);
    let lat2 = degToRadians(document.getElementById("lat2").value);
    let lon2 = degToRadians(document.getElementById("lon2").value);

    const radius = 3958.8;

    actualDistanceMiles = 2 * radius * Math.asin(Math.sqrt((1 - Math.cos(lat2 - lat1) + Math.cos(lat1) * Math.cos(lat2) * (1 - Math.cos(lon2 - lon1))) / 2));

    actualDistanceKilo = null;


    document.getElementById("distanceOutput").textContent = "Distance: "+actualDistanceMiles.toFixed(2)+" Miles";

}

function degToRadians(degree) {
    return degree * Math.PI/180 // expects sthe degrees in radians
}

function distanceKilo() {
    if(actualDistanceKilo == null) {
        actualDistanceKilo = actualDistanceMiles * 1.609;
        document.getElementById("distanceOutput").textContent = "Distance: "+actualDistanceKilo.toFixed(2)+" Kilometers";
    }
}

function distanceMiles() {
    
    if(actualDistanceKilo != null) {
        actualDistanceMiles = actualDistanceKilo / 1.609
        document.getElementById("distanceOutput").textContent = "Distance: "+actualDistanceMiles.toFixed(2)+" Miles";
        actualDistanceKilo = null;
    }
}

function saveDistance() {

    lat1Data = document.getElementById("lat1").value;
    lat2Data = document.getElementById("lat2").value;
    lon1Data = document.getElementById("lon1").value;
    lon2Data = document.getElementById("lon2").value;

    localStorage.setItem("lat-1-save", lat1Data);

    localStorage.setItem("lat-2-save", lat2Data);

    localStorage.setItem("lon-1-save", lon1Data);

    localStorage.setItem("lon-2-save", lon2Data);


    localStorage.setItem("distanceData", actualDistanceMiles);
    localStorage.setItem("distanceDataKilo", actualDistanceKilo);
}

function deleteDistance() {

    localStorage.removeItem("lat-1-save");
    localStorage.removeItem("lat-2-save");
    localStorage.removeItem("lon-1-save");
    localStorage.removeItem("lon-2-save");
    localStorage.removeItem("distanceData");
    localStorage.removeItem("distanceDataKilo");

    document.getElementById("lat1").value = "";

    document.getElementById("lat2").value = "";

    document.getElementById("lon1").value = "";

    document.getElementById("lon2").value = "";

    document.getElementById("distanceOutput").textContent = "";
}

function changeTheme() {
    if(counter % 2 == 0) {
        document.body.style.backgroundColor = "White"
        document.body.style.color = "Black";
        document.getElementById("changeColors").innerHTML = "Theme: Light";
    } else {
        document.body.style.backgroundColor = "Midnightblue"
        document.body.style.color = "White";
        document.getElementById("changeColors").innerHTML = "Theme: Dark"
    }
    counter++

    localStorage.setItem("themeCounter", counter);
}

function stopLocationWatching() {
    stopWatching++;
    if(stopWatching != 0) {
        navigator.geolocation.clearWatch(stats);
    }
}