import { createElement, createImg } from "./functions";
import thomas from "../images/thomas.jpg";


export function renderContactMe(){
  const contactDiv = createElement('div', 'contact');

  const contactMe = createElement('div', 'contactMe');
  const contactTitle = createElement('H1', 'contactTitle');
  contactTitle.textContent = "Contact me";
  const contactText = createElement('p', 'contactText');
  contactText.textContent = "If your business is serious, speak. I respond only to matters of strategy, loyalty and legacy. No empty words. No wasted time.";
  const address = createElement('p', 'address');
  address.textContent = "Address: The Garrison Pub, Small Heath, Birmingham, England.";
  const phone = createElement('p', 'phone');
  phone.textContent = "+44 0121 555 1919";
  const email = createElement('p', 'email');
  email.textContent = "thomas.shelby@peakyblinders.co.uk";
  const peakyBlinders = createElement('H3', 'peakyBlinders');
  peakyBlinders.textContent = "By order of the Peaky Blinders!";

  contactMe.append(contactTitle, contactText, address, phone, email, peakyBlinders);

  const contactImgDiv = createElement('div', 'contactImgDiv');
  const contactImg = createImg(thomas, "Thomas Shelby");
  contactImgDiv.append(contactImg);

  contactDiv.append(contactMe, contactImgDiv);

  return contactDiv;

}