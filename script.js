/* Falling Flowers */

const flowers=document.getElementById("flowers");

for(let i=0;i<45;i++){

const flower=document.createElement("div");

flower.className="flower";

const size=Math.random()*25+18;

flower.style.width=size+"px";

flower.style.height=size+"px";

flower.style.left=Math.random()*100+"vw";

flower.style.animationDuration=Math.random()*10+10+"s";

flower.style.animationDelay=Math.random()*8+"s";

flower.style.transform=`rotate(${Math.random()*360}deg)`;

flowers.appendChild(flower);

}
/* ===========================
COUNTDOWN
=========================== */

const weddingDate = new Date("2026-08-30T00:00:00").getTime();

setInterval(function(){

const now = new Date().getTime();

const distance = weddingDate - now;

document.getElementById("days").innerHTML =
Math.floor(distance/(1000*60*60*24));

document.getElementById("hours").innerHTML =
Math.floor((distance%(1000*60*60*24))/(1000*60*60));

document.getElementById("minutes").innerHTML =
Math.floor((distance%(1000*60*60))/(1000*60));

document.getElementById("seconds").innerHTML =
Math.floor((distance%(1000*60))/1000);

},1000);
/* ==========================
Gallery Slider
========================== */

const galleryTrack = document.querySelector(".gallery-track");

document.querySelector(".right").onclick = () => {

    galleryTrack.scrollBy({

        left:350,

        behavior:"smooth"

    });

}

document.querySelector(".left").onclick = () => {

    galleryTrack.scrollBy({

        left:-350,

        behavior:"smooth"

    });

}


/* Auto Slide */

setInterval(()=>{

galleryTrack.scrollBy({

left:350,

behavior:"smooth"

});

if(

galleryTrack.scrollLeft + galleryTrack.clientWidth

>= galleryTrack.scrollWidth-5

){

galleryTrack.scrollTo({

left:0,

behavior:"smooth"

});

}

},3500);



/* Lightbox */

const images=document.querySelectorAll(".gallery-track img");

const lightbox=document.querySelector(".lightbox");

const lightboxImage=document.querySelector(".lightbox-image");

const close=document.querySelector(".close");

images.forEach(img=>{

img.onclick=()=>{

lightbox.style.display="flex";

lightboxImage.src=img.src;

}

});

close.onclick=()=>{

lightbox.style.display="none";

}

lightbox.onclick=(e)=>{

if(e.target===lightbox){

lightbox.style.display="none";

}

};
/* =======================
Back To Top
======================= */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};



/* Contact Number - digits only, max 10 */

const contactInput = document.getElementById("contactNumber");

contactInput.addEventListener("input",()=>{

contactInput.value = contactInput.value.replace(/\D/g,"").slice(0,10);

});

/* RSVP */

/*document.getElementById("rsvpForm")

.addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! Your RSVP has been received.");

this.reset();

});
*/

const scriptURL="https://script.google.com/macros/s/AKfycbwYPA_nSNqmF3VU2Dj5sOG1RLvzCUaXnm_XKyx3Y-0ns9t0KNnVT7TXgkB0gfChkMPJ/exec";

document.getElementById("rsvpForm")
.addEventListener("submit",e=>{

e.preventDefault();

const number = contactInput.value.trim();

if(!/^[0-9]{10}$/.test(number)){

alert("Please enter a valid 10 digit contact number.");

contactInput.focus();

return;

}

fetch(scriptURL,{

method:"POST",

body:new FormData(e.target)

})
.then(()=>{

alert("Thank you! Your RSVP has been submitted.");

e.target.reset();

})
.catch(()=>{

alert("Something went wrong.");

});

});

/* Scroll Reveal */

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

document.querySelectorAll("section").forEach(section=>{

section.style.opacity="0";

section.style.transform="translateY(70px)";

section.style.transition="1s";

observer.observe(section);

});
window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").style.display="none";

},1200);

});
const menu=document.querySelector(".menu-toggle");

const nav=document.querySelector(".nav-links");

menu.onclick=()=>{

nav.classList.toggle("show");

}
window.addEventListener("scroll",()=>{

let total=document.documentElement.scrollHeight-window.innerHeight;

let progress=(window.scrollY/total)*100;

document.getElementById("progressBar").style.width=progress+"%";

});
