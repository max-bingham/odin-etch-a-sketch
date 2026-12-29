const body = document.querySelector('body')
const container = document.querySelector('.container');
let dimension = 16;

// Clear a drawing by tapping the x key
document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'x') {
        const pixels = document.querySelectorAll('.pixelChild');
        for (const node of pixels) {
            node.style.backgroundColor = '';
        }
    }
});

// When called, destroys any grid and builds a new one
function buildGrid(N) {
    // Remove old grid
    container.replaceChildren()
    // Create new grid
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
        function draw(event) {
            if (event.buttons & 1) {
                node.style.backgroundColor = blackColor();
            }
        }

        node.addEventListener('mousedown', draw);
        node.addEventListener('mouseenter', draw);

        node.addEventListener('keydown', (e) => {
            if (e.key.toLowerCase() === 'x') {
                console.log(e.key);
                node.style.backgroundColor = '';
            }
        });
    }
}

// Replace randomColor() in draw() with blackColor() to make the drawing black.
function blackColor() {
    return "black";
}

function random255() {
    return Math.floor(255*Math.random());
}

function randomColor() {
    return ( 'rgba(' + random255() + ', ' + random255() + ', ' + random255() + ', ' + Math.random().toFixed(3) + ')' );
}

// Create a button to prompt a user to assign a value to dimension
const startButton = document.createElement('button');
startButton.setAttribute('class', 'startButton');
startButton.textContent = "Set resolution";
body.insertBefore(startButton, container);
startButton.addEventListener('click', () => {
    dimension = Number(prompt("How many pixels? [1-100]", "16"));
    if ( Number.isInteger(dimension) && 0 < dimension && dimension <= 100 ) {
        buildGrid(dimension);
    } else {
        // This alert doesn't appear, I'm not sure why
        alert("Invalid input, try again");
    }
})