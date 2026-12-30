import "./styles.css";

export function renderAbout(){
    const body = document.querySelector("body");
    const content = document.createElement("div");
    content.id = "content";
    const header = document.querySelector("header");
    const heading = document.createElement("h1");
    heading.textContent = "About us";
    header.append(heading);

    const section = document.createElement("section");
    const h2 = document.createElement("h2");
    h2.textContent = "Our Story";
    const p1 = document.createElement("p");
    p1.textContent = "The Copper Pot is a family restaurant built around home cooking. We prepare every meal to order using fresh local ingredients";
    const p2 = document.createElement("p");
    p2.textContent = "Whether it’s a quick lunch or a long family dinner, we want you to feel at home.";
    section.append(h2,p1,p2);
    content.append(section);
    body.append(content);
    
}