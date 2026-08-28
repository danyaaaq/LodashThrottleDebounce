const box = document.querySelector("#box");
function moveBox(event) {
   box.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`
   }
document.addEventListener( 
  "mousemove",
   _.debounce(moveBox, 100) )