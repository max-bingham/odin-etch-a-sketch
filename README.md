# odin-etch-a-sketch
This is my solution to the following [odin project assignment](https://www.theodinproject.com/lessons/foundations-etch-a-sketch). This README file will serve as my own set of notes as I create my solution, for my own reference and so others can see my thought process.

## 0. Initial 
`index.html` is an empty webpage bar one `<div>` container, it links `styles.css` and `sketch.js`, I set the JavaScript to defer, so the code loads after the page. I styled the container to be a square box of size `800px` with a black border and centered it within the body. I added a darker background so my eyes don't get cooked.

## 1. First step
I need to create a 16x16 grid of square `<div>`s that fits inside the container, and this should be done entirely in `sketch.js`. Obviously I'm not going to write 64 lines of js for each div.

I will make an empty array, and append 64 div objects to it with a loop. I'll give each div a class `'pixel'`. I style divs with this class in `styles.css` (making them flex objects and giving them a red border for visibility).

By default the pixels are displayed inline, I need them to break into a new line every 16 pixels. 

### Idea:

-`flex-direction: column;` for `.container`

-use nested divs, pixelArray contains 16 divs, each of those divs contains 16 more.

-parent divs display block, the child divs inline.

It works perfectly! I did this as follows 

```js 
const pixelArray = [];
for (let i = 0; i < 16; i++) {
    pixelArray[i] = document.createElement('div');
    pixelArray[i].setAttribute('class', 'pixelParent');
    for (let j = 0; j < 16; j++) {
        let pixel = document.createElement('div');
        pixel.setAttribute('class', 'pixelChild');
        pixelArray[i].appendChild(pixel);
    }
    container.appendChild(pixelArray[i]);
}
```
The divs with class `pixelChild` are the actual pixels, I give them equal size with the following CSS

```css
.pixelParent {
    display: flex;
    flex: 1;
}

.pixelChild {
    border: 1px solid red;
    flex: 1;
}
```

Importantly, every individual "pixel" is an identical div with one shared class.