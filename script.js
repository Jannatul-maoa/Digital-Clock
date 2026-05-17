function updateClock(){

let now=new Date();

let time=now.toLocaleTimeString();

document.getElementById("time").innerHTML=time;

}

setInterval(updateClock,1000);

updateClock();