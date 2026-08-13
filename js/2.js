const box = document.querySelector("#box")
function moveBox(event) {
  box.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`
}
const debouncedMove = _.debounce(moveBox, 100)
document.addEventListener("mousemove", debouncedMove)