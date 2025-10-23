import "./styles.css";
import { renderAboutMe } from "../pages/about";
import { renderGallery } from "../pages/gallery";


document.addEventListener('DOMContentLoaded', ()=>{
  const bodyTag = document.body;
  bodyTag.appendChild(renderAboutMe());
  bodyTag.appendChild(renderGallery());
});