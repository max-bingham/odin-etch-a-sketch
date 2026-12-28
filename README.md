# odin-etch-a-sketch
This is my solution to the following [odin project assignment](https://www.theodinproject.com/lessons/foundations-etch-a-sketch). This README file will serve as my own set of notes as I create my solution, for my own reference and so others can see my thought process.

## 0. Initial 
`index.html` is an empty webpage bar one `<div>` container, it links `styles.css` and `sketch.js`, I set the JavaScript to defer, so the code loads after the page. I styled the container to be a square box of size `800px` with a black border and centered it within the body. I added a darker background so my eyes don't get cooked.

## 1. Making the grid
I need to create a 16x16 grid of square `<div>`s that fits inside the container, and this should be done entirely in `sketch.js`. Obviously I'm not going to write 256 lines of js for each div.

I will make an empty array, and append 256 div objects to it with a loop. I'll give each div a class `'pixel'`. I style divs with this class in `styles.css` (making them flex objects and giving them a red border for visibility).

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

## 2. Manipulate pixel colour on hover

I start working on a new git branch. The objective now is to assign a behaviour to each `<div>` with class `'pixelChild'`. The behaviour is to change colour when my mouse goes over one, and to keep that colour afterwards.

To do this I'll look into the event methods [detailed here](https://www.javascripttutorial.net/javascript-dom/javascript-mouse-events/). From this article, I believe the relevent event is `mouseenter`. We need each pixel to change colour when the `mouseenter` event fires on it.

I will also need to use 
```js
element.querySelectorAll(selectors)
```
Since we'll be applying a behaviour to *every* `<div>` with class `pixelChild`. 

`querySelectorAll('.pixelChild')` returns a NodeList object, each of its elements are javaScript variables corresponding to the `pixelChild` divs. I'll create this NodeList, and loop over it to assign the desired behaviour to each node.

We assign the behaviour to each node with
```js
addEventListener('mouseenter', callback)
``` 
the callback function needs to have the action of assigning style to the div node. We can do that with
```js
node.setAttribute('style', 'background-color: black;')
```
we can define this action as a global function that acts on nodes. 

I did this, then reduced it with a simple arrow function

```js
const pixels = document.querySelectorAll('.pixelChild');
for (const node of pixels) {
    node.addEventListener('mouseenter', () => {
        node.setAttribute('style', 'background-color: black');
    });
}
```

Which works perfectly. To test, I set N to 100 and it performs very efficiently.