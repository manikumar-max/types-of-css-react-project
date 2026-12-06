import React from "react";
import ReactDom from "react-dom/client";
import './index.css'
import morning from './assets/dawid-zawila--G3rw6Y02D0-unsplash.jpg'
import evening from './assets/image_1015f5c9.jpg'
import afternoon from './assets/victor-he-bVXvntN75zY-unsplash.jpg'
let message = ''
let greet = ''
let imgstyle = {};
let cardClass = '';

let date = new Date(2026,10,28,6,30,25)
let hour = date.getHours()
if(hour>=5&&hour<12){
    message = "Every morning is a fresh canvas. Paint today with focus and purpose."
    greet = "Good Morning"
    imgstyle = { backgroundImage: `url(${morning})` }
    cardClass = "light-glass"
}else if(hour>=12&& hour<19){
    message = "Half the day is yours to celebrate; the other half is yours to conquer."
    greet = "Good AfterNoon"
    imgstyle = { backgroundImage: `url(${afternoon})` }
    cardClass = "light-glass"
}else if(hour>=19 && hour <25 || hour>=1&&hour<5){
    message = "Stars can't shine without darkness. Rest well and recharge."
    greet = "Good Evening"
    imgstyle = { backgroundImage: `url(${evening})` }
}
ReactDom.createRoot(document.getElementById('root')).render(
    <>
     <div id="bg-img" style={imgstyle}>
        <p id="side-text">MY DAY.</p>
    <div id="container" className={cardClass}>
        <p id="top-heading">A MESSAGE JUST FOR YOU</p>
        <p id="greeting">{greet}</p>
        <p id="msg-quote">{message}</p>
        <div id="second-div">
            <p id="date-heading">DATE</p>
            <p id="time-heading">TIME</p>
            <p id="real-date">{date.getDate()}/{date.getMonth()+1}/{date.getFullYear()}</p>
            <p id="real-time">{date.getHours()}:{date.getMinutes()}</p>
        </div>
        <button>MAKE TODAY AMAZING</button>
    </div>
     </div>
    </>
)