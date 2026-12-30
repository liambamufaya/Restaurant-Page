import "./styles.css"
export function renderHome(){
 const h1 = document.createElement("h1");
 const p = document.createElement("p");
 h1.textContent = "Home Cooking, served warm";
 p.textContent = "Fresh local ingredients, plates and a table ready for you";
 const header = document.querySelector("header");
 header.append(h1,p)
}