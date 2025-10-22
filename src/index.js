import "./styles.css";
import { renderAboutMe } from "../pages/about";


document.addEventListener('DOMContentLoaded', ()=>{
  const bodyTag = document.body;
  bodyTag.appendChild(renderAboutMe());
});