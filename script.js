function saveReminder(){

let medicine=document.getElementById("medicine").value;

let time=document.getElementById("time").value;

document.getElementById("output").innerHTML=
"Medicine: "+medicine+"<br>Time: "+time;

alert("Reminder Saved Successfully");

}