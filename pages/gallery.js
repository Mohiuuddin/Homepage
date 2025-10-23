import { createElement, createImg } from "./functions"
import aurtherImg from "../images/Arthur Shelby.webp";
import johnImg from "../images/John Shelby.webp";
import finnImg from "../images/Finn Shelby.webp";
import pollyImfg from "../images/Polly Gray.webp";
import graceImg from "../images/Grace Shelby.webp";
import adaImg from "../images/Ada Throne.webp";

export function renderGallery(){
  const gallery = createElement('div', 'gallery');

  const galleryTitle = createElement('H1', 'galleryTitle');
  galleryTitle.textContent = "My Gang";

  const galleryGrid = createElement('div', 'galleryGrid');

  const gridItem1 = createElement('div', 'gridItem');
  const memberImg1 = createImg(aurtherImg, 'Arthur Shelby');
  const meberName1 = createElement('H1', 'meberName');
  meberName1.textContent = "Arthur Shelby";
  const memberText1 = createElement('p', 'memberText1');
  memberText1.textContent = "Arthur Shelby is Tommy Shelby's volatile older brother in Peaky Blinders half enforcer, half tormented soul. He's fiercely loyal but constantly at war with his own violence, faith, and addiction."
  gridItem1.append(memberImg1, meberName1, memberText1);

  const gridItem2 = createElement('div', 'gridItem');
  const memberImg2 = createImg(johnImg, 'John Shelby');
  const meberName2 = createElement('H1', 'meberName');
  meberName2.textContent = "John Shelby";
  const memberText2 = createElement('p', 'memberText1');
  memberText2.textContent = "John Shelby is a fearless Peaky Blinder with a sharp tongue and reckless edge, a devoted family man who masks his pain with swagger and fire."
  gridItem2.append(memberImg2, meberName2, memberText2);

  const gridItem3 = createElement('div', 'gridItem');
  const memberImg3 = createImg(finnImg, 'Finn Shelby');
  const meberName3 = createElement('H1', 'meberName');
  meberName3.textContent = "Finn Shelby";
  const memberText3 = createElement('p', 'memberText1');
  memberText3.textContent = "Finn Shelby is the youngest of the Shelby brothers, eager to prove himself but dangerously naive, pulled too early into a world of blood and power."
  gridItem3.append(memberImg3, meberName3, memberText3);

  const gridItem4 = createElement('div', 'gridItem');
  const memberImg4 = createImg(pollyImfg, 'Polly Gray');
  const meberName4 = createElement('H1', 'meberName');
  meberName4.textContent = "Polly Gray";
  const memberText4 = createElement('p', 'memberText1');
  memberText4.textContent = "Polly Gray is the iron-willed matriarch of the Peaky Blinders, equal parts ruthless strategist and wounded mother, deadly with both love and judgment."
  gridItem4.append(memberImg4, meberName4, memberText4);

  const gridItem5 = createElement('div', 'gridItem');
  const memberImg5 = createImg(graceImg, 'Grace Shelby');
  const meberName5 = createElement('H1', 'meberName');
  meberName5.textContent = "Grace Shelby";
  const memberText5 = createElement('p', 'memberText1');
  memberText5.textContent = "Grace Shelby is an undercover agent turned forbidden love, torn between duty and desire, a haunting presence who reshapes Tommy’s fate forever."
  gridItem5.append(memberImg5, meberName5, memberText5);

  const gridItem6 = createElement('div', 'gridItem');
  const memberImg6 = createImg(adaImg, 'Ada Throne');
  const meberName6 = createElement('H1', 'meberName');
  meberName6.textContent = "Ada Throne";
  const memberText6 = createElement('p', 'memberText1');
  memberText6.textContent = "Ada Thorne is the only Shelby who fights for peace not power, a fierce idealist caught between loyalty to her family and resistance to their bloody empire."
  gridItem6.append(memberImg6, meberName6, memberText6);

  galleryGrid.append(gridItem1, gridItem2, gridItem3, gridItem4, gridItem5, gridItem6);
  gallery.append(galleryTitle, galleryGrid);

  return gallery;

}