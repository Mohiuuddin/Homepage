import { createElement, createImg } from "./functions";
import aboutImgSrc from "../images/thomas-shelby-1587469753.jpeg";

export function renderAboutMe(){
const aboutDiv =  createElement('div', 'about');
const aboutImgDiv = createElement('div', 'aboutImgDiv');
const aboutImg = createImg(aboutImgSrc, 'Thomas Shelby');
aboutImg.classList.add('aboutImg');
const name = createElement('p', 'name');
name.textContent = "Thomas Shelby";
aboutImgDiv.appendChild(aboutImg);
aboutImgDiv.appendChild(name);

const aboutTextDiv = createElement('div', 'aboutTextDiv');
const aboutTextTitle = createElement('H1', 'aboutTitle');
const aboutText =createElement('p', 'aboutText');
aboutTextTitle.textContent = "About me";
aboutText.textContent = "My name is Thomas Shelby, leader of the Peaky Blinders and a man who built an empire from the ashes of war. I make calculated decisions, never gambles, and every move I make serves purpose and legacy. I value loyalty above everything and I protect my family with both mind and firepower. I don't make threats I make promises and I always keep them."

aboutTextDiv.appendChild(aboutTextTitle);
aboutTextDiv.appendChild(aboutText);

aboutDiv.appendChild(aboutImgDiv);
aboutDiv.appendChild(aboutTextDiv);

return aboutDiv;
}