const slider = document.querySelector(".slider__input");
 const image = document.querySelector(".slider__image");
function changeImageSize(event) {
   image.style.width = `${event.target.value}%`
  }
document.addEventListener(
   "input", 
   _.debounce(changeImageSize, 300) );