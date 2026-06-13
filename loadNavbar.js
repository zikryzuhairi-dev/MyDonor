async function loadNavbar(){

const navbar =
document.getElementById(
"navbar"
);

if(!navbar)
return;

const response =
await fetch(
"navbar.html"
);

navbar.innerHTML =
await response.text();

}

function toggleNavbar(){

const menu =

document
.getElementById(
"navMenu"
);

menu.classList
.toggle(
"show"
);

}

loadNavbar();