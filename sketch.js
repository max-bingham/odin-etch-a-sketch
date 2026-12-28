const container = document.querySelector('.container');
// I know we're going to increase dimension later, so lets define it here first and change N later
const N = 100
// Create 16 parent divs stored in an array
// Create 16 child divs stored in each parent div
const pixelArray = [];
for (let i = 0; i < N; i++) {
    pixelArray[i] = document.createElement('div');
    pixelArray[i].setAttribute('class', 'pixelParent');
    for (let j = 0; j < N; j++) {
        let pixel = document.createElement('div');
        pixel.setAttribute('class', 'pixelChild');
        pixelArray[i].appendChild(pixel);
    }
    container.appendChild(pixelArray[i]);
}
// Set pixelChild background color to black on mouseenter
const pixels = document.querySelectorAll('.pixelChild');
for (const node of pixels) {
    node.addEventListener('mouseenter', () => {
        node.setAttribute('style', 'background-color: black');
    });
}