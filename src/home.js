import "./styles.css"
export function renderHome(content = "#content"){
    const div = document.querySelector(content);
    if (!div) return;

    const h1 = document.createElement("h1");
    h1.textContent = "Home cooking, served warm";

    const p = document.createElement("p");
    p.textContent = "Fresh local gredients, generous plates and a table ready for you.";
    div.append(h1,p);
}