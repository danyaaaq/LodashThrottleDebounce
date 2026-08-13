const slider = document.querySelector(".slider__input")
const image = document.querySelector(".slider__image")

function changeImageSize() {
  image.style.width = `${slider.value}%`
}

function debounce(callback, delay) {
  let timer

  return function () {
    clearTimeout(timer)

    timer = setTimeout(() => {
      callback()
    }, delay)
  }
}

const debouncedChangeImageSize = debounce(changeImageSize, 300)

slider.addEventListener("input", debouncedChangeImageSize)