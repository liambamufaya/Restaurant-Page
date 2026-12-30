import { renderHome } from "./home.js";
import {rendermenu} from "./menu.js";
import { renderAbout } from "./about.js";

const home = document.querySelector("#home");
const menu = document.querySelector("#menu");
const about = document.querySelector("#about");


home.addEventListener("click",()=>{
document.querySelector("#content")?.remove();
document.querySelector("h1")?.remove();
document.querySelector("p")?.remove();
renderHome();
})

menu.addEventListener("click",()=>{
document.querySelector("#content")?.remove();
document.querySelector("h1")?.remove();
document.querySelector("p")?.remove();
    rendermenu();
})

about.addEventListener("click", ()=>{
document.querySelector("#content")?.remove();
document.querySelector("h1")?.remove();
document.querySelector("p")?.remove();
    renderAbout();
})
