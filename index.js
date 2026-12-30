/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/about.js"
/*!**********************!*\
  !*** ./src/about.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   renderAbout: () => (/* binding */ renderAbout)\n/* harmony export */ });\n\n\nfunction renderAbout(){\n    const body = document.querySelector(\"body\");\n    const content = document.createElement(\"div\");\n    content.id = \"content\";\n    const header = document.querySelector(\"header\");\n    const heading = document.createElement(\"h1\");\n    heading.textContent = \"About us\";\n    header.append(heading);\n\n    const section = document.createElement(\"section\");\n    const h2 = document.createElement(\"h2\");\n    h2.textContent = \"Our Story\";\n    const p1 = document.createElement(\"p\");\n    p1.textContent = \"The Copper Pot is a family restaurant built around home cooking. We prepare every meal to order using fresh local ingredients\";\n    const p2 = document.createElement(\"p\");\n    p2.textContent = \"Whether it’s a quick lunch or a long family dinner, we want you to feel at home.\";\n    section.append(h2,p1,p2);\n    content.append(section);\n    body.append(content);\n    \n}\n\n//# sourceURL=webpack://restaurant-page/./src/about.js?\n}");

/***/ },

/***/ "./src/home.js"
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   renderHome: () => (/* binding */ renderHome)\n/* harmony export */ });\n\nfunction renderHome(){\n const h1 = document.createElement(\"h1\");\n const p = document.createElement(\"p\");\n h1.textContent = \"Home Cooking, served warm\";\n p.textContent = \"Fresh local ingredients, plates and a table ready for you\";\n const header = document.querySelector(\"header\");\n header.append(h1,p)\n}\n\n//# sourceURL=webpack://restaurant-page/./src/home.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home.js */ \"./src/home.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _about_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./about.js */ \"./src/about.js\");\n\n\n\n\nconst home = document.querySelector(\"#home\");\nconst menu = document.querySelector(\"#menu\");\nconst about = document.querySelector(\"#about\");\n\n\nhome.addEventListener(\"click\",()=>{\ndocument.querySelector(\"#content\")?.remove();\ndocument.querySelector(\"h1\")?.remove();\ndocument.querySelector(\"p\")?.remove();\n(0,_home_js__WEBPACK_IMPORTED_MODULE_0__.renderHome)();\n})\n\nmenu.addEventListener(\"click\",()=>{\ndocument.querySelector(\"#content\")?.remove();\ndocument.querySelector(\"h1\")?.remove();\ndocument.querySelector(\"p\")?.remove();\n    (0,_menu_js__WEBPACK_IMPORTED_MODULE_1__.rendermenu)();\n})\n\nabout.addEventListener(\"click\", ()=>{\ndocument.querySelector(\"#content\")?.remove();\ndocument.querySelector(\"h1\")?.remove();\ndocument.querySelector(\"p\")?.remove();\n    (0,_about_js__WEBPACK_IMPORTED_MODULE_2__.renderAbout)();\n})\n\n\n//# sourceURL=webpack://restaurant-page/./src/index.js?\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   rendermenu: () => (/* binding */ rendermenu)\n/* harmony export */ });\n\n\nfunction rendermenu(){\n    const body = document.querySelector(\"body\");\n    const content = document.createElement(\"div\");\n    content.id = \"content\";\n    const ourMH = document.createElement(\"h1\");\n    ourMH.textContent = \"Our Menu\";\n    const header = document.querySelector(\"header\");\n    header.append(ourMH);\n    //Section 1\n    //div 1\n    const section1 = document.createElement(\"section\");\n    const startersH = document.createElement(\"h2\");\n    startersH.textContent = \"Starters\";\n    const div10 = document.createElement(\"div\");\n    const span10 = document.createElement(\"span\");\n    span10.textContent = \"Soup of the day\";\n    const strong10 = document.createElement(\"strong\");\n    strong10.textContent = \"K60\";\n    div10.classList.add(\"dish\");\n    div10.append(span10,strong10); \n    //div12\n    const div12 = document.createElement(\"div\");\n    const span12 = document.createElement(\"span\");\n    span12.textContent = \"Chicken Wings\";\n    const strong12 = document.createElement(\"strong\");\n    strong12.textContent =\"k90\";\n    div12.classList.add(\"dish\");\n    div12.append(span12,strong12);\n    section1.append(startersH,div10,div12);\n    \n    //Section 2\n    //div20\n    const section2 = document.createElement(\"section\");\n    const Mainsheader = document.createElement(\"h2\");\n    Mainsheader.textContent = \"Mains\";\n    const div20 = document.createElement(\"div\");\n    const span20 = document.createElement(\"span\");\n    div20.classList.add(\"dish\");\n    const strong20 = document.createElement(\"strong\");\n    div20.append(span20,strong20);\n    // div21\n    const div21 = document.createElement(\"div\");\n    const span21 = document.createElement(\"span\");\n    span21.textContent = \"Grilled beans with Nshima and beans\";\n    const strong21 = document.createElement(\"strong\");\n    strong21.textContent = \"K180\";\n    div21.classList.add(\"dish\");\n    div21.append(span21,strong21);\n    //DIV22\n    const div22 = document.createElement(\"div\");\n    const span22 = document.createElement(\"span\");\n    span22.textContent = \"Village chicken stew\";\n    const strong22 = document.createElement(\"strong\");\n    strong22.textContent = \"K160\";\n    div22.classList.add(\"dish\");\n    div22.append(span22,strong22);\n    //DIV23\n    const div23 = document.createElement(\"div\");\n    const span23 = document.createElement(\"span\");\n    span23.textContent = \"Beef T-bone with chips\";\n    const strong23 = document.createElement(\"strong\");\n    strong23.textContent = \"K220\";\n    div23.classList.add(\"dish\");\n    div23.append(span23,strong23);\n    //DIV24\n    const div24 = document.createElement(\"div\");\n    const span24 = document.createElement(\"span\");\n    span24.textContent = \"Vegetable and groundnut bowl\";\n    const strong24 = document.createElement(\"strong\");\n    strong24.textContent = \"K110\";\n    div24.classList.add(\"dish\");\n    div24.append(span24,strong24);\n    \n    section2.append(Mainsheader,div20,div21,div22,div23,div24); \n    //SECTION3\n    //DIV30\n    const section3 = document.createElement(\"section\");\n    const drinksH = document.createElement(\"h2\");\n    drinksH.textContent = \"Drinks and desserts\";\n    const div30 = document.createElement(\"div\");\n    const span30 = document.createElement(\"span\");\n    const strong30 = document.createElement(\"strong\");\n    div30.classList.add(\"dish\");\n    span30.textContent = \"Fresh juice\";\n    strong30.textContent = \"K45\";\n    div30.append(span30,strong30);\n    //DIV31\n    const div31 = document.createElement('div');\n    const span31 = document.createElement(\"span\");\n    span31.textContent = \"Munkoyo\";\n    const strong31 = document.createElement(\"strong\");\n    strong31.textContent = \"K30\";\n    div31.append(span31,strong31);\n    div31.classList.add(\"dish\");\n    //DIV32\n    const div32 = document.createElement(\"div\");\n    const strong32 = document.createElement(\"strong\");\n    const span32 = document.createElement(\"span\");\n    strong32.textContent = \"K55\";\n    span32.textContent = \"Fruit Salad\";\n    div32.classList.add(\"dish\");\n    div32.append(span32,strong32);\n    section3.append(drinksH,div30,div31,div32);\n    \n    content.append(section1,section2,section3);\n    body.append(content);\n}\n\n//# sourceURL=webpack://restaurant-page/./src/menu.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;