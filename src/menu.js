import "./styles.css"

export function rendermenu(){
    const body = document.querySelector("body");
    const content = document.createElement("div");
    content.id = "content";
    const ourMH = document.createElement("h1");
    ourMH.textContent = "Our Menu";
    const header = document.querySelector("header");
    header.append(ourMH);
    //Section 1
    //div 1
    const section1 = document.createElement("section");
    const startersH = document.createElement("h2");
    startersH.textContent = "Starters";
    const div10 = document.createElement("div");
    const span10 = document.createElement("span");
    span10.textContent = "Soup of the day";
    const strong10 = document.createElement("strong");
    strong10.textContent = "K60";
    div10.classList.add("dish");
    div10.append(span10,strong10); 
    //div12
    const div12 = document.createElement("div");
    const span12 = document.createElement("span");
    span12.textContent = "Chicken Wings";
    const strong12 = document.createElement("strong");
    strong12.textContent ="k90";
    div12.classList.add("dish");
    div12.append(span12,strong12);
    section1.append(startersH,div10,div12);
    
    //Section 2
    //div20
    const section2 = document.createElement("section");
    const Mainsheader = document.createElement("h2");
    Mainsheader.textContent = "Mains";
    const div20 = document.createElement("div");
    const span20 = document.createElement("span");
    div20.classList.add("dish");
    const strong20 = document.createElement("strong");
    div20.append(span20,strong20);
    // div21
    const div21 = document.createElement("div");
    const span21 = document.createElement("span");
    span21.textContent = "Grilled beans with Nshima and beans";
    const strong21 = document.createElement("strong");
    strong21.textContent = "K180";
    div21.classList.add("dish");
    div21.append(span21,strong21);
    //DIV22
    const div22 = document.createElement("div");
    const span22 = document.createElement("span");
    span22.textContent = "Village chicken stew";
    const strong22 = document.createElement("strong");
    strong22.textContent = "K160";
    div22.classList.add("dish");
    div22.append(span22,strong22);
    //DIV23
    const div23 = document.createElement("div");
    const span23 = document.createElement("span");
    span23.textContent = "Beef T-bone with chips";
    const strong23 = document.createElement("strong");
    strong23.textContent = "K220";
    div23.classList.add("dish");
    div23.append(span23,strong23);
    //DIV24
    const div24 = document.createElement("div");
    const span24 = document.createElement("span");
    span24.textContent = "Vegetable and groundnut bowl";
    const strong24 = document.createElement("strong");
    strong24.textContent = "K110";
    div24.classList.add("dish");
    div24.append(span24,strong24);
    
    section2.append(Mainsheader,div20,div21,div22,div23,div24); 
    //SECTION3
    //DIV30
    const section3 = document.createElement("section");
    const drinksH = document.createElement("h2");
    drinksH.textContent = "Drinks and desserts";
    const div30 = document.createElement("div");
    const span30 = document.createElement("span");
    const strong30 = document.createElement("strong");
    div30.classList.add("dish");
    span30.textContent = "Fresh juice";
    strong30.textContent = "K45";
    div30.append(span30,strong30);
    //DIV31
    const div31 = document.createElement('div');
    const span31 = document.createElement("span");
    span31.textContent = "Munkoyo";
    const strong31 = document.createElement("strong");
    strong31.textContent = "K30";
    div31.append(span31,strong31);
    div31.classList.add("dish");
    //DIV32
    const div32 = document.createElement("div");
    const strong32 = document.createElement("strong");
    const span32 = document.createElement("span");
    strong32.textContent = "K55";
    span32.textContent = "Fruit Salad";
    div32.classList.add("dish");
    div32.append(span32,strong32);
    section3.append(drinksH,div30,div31,div32);
    
    content.append(section1,section2,section3);
    body.append(content);
}