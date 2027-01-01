# odin-etch-a-sketch
This is my solution to the following [odin project assignment](https://www.theodinproject.com/lessons/foundations-etch-a-sketch). This README file will serve as my own set of notes as I create my solution, for my own reference and so others can see my thought process.

## 0. Initial 
`index.html` is an empty webpage bar one `<div>` container, it links `styles.css` and `sketch.js`, I set the JavaScript to defer, so the code loads after the page. I styled the container to be a square box of size `800px` with a black border and centered it within the body. I added a darker background so my eyes don't get cooked.

## 1. Making the grid
I need to create a 16x16 grid of square `<div>`s that fits inside the container, and this should be done entirely in `sketch.js`. Obviously I'm not going to write 256 lines of js for each div.

I will make an empty array, and append 256 div objects to it with a loop. I'll give each div a class `'pixel'`. I style divs with this class in `styles.css` (making them flex objects and giving them a red border for visibility).

By default the pixels are displayed inline, I need them to break into a new line every 16 pixels. 

### Idea:
- `flex-direction: column;` for `.container`

- use nested divs, pixelArray contains 16 divs, each of those divs contains 16 more.

- parent divs display block, the child divs inline.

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
By inspection, it is obvious that I can make the grid have arbitrary size by replacing each instance of `16` in the above code with `N` and above this section define `const N = 16`. Since I know we are going to be using larger grids later on I decided to implement this now.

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

Since everything is going well, I'll merge with the main branch and continue working in there. 

## 3. Add more user features
Now we want to add a button to the page, clicking it prompts the user to enter a dimension for the grid. After the prompt is answered, remove the current grid and replace it with a fresh one with the specified dimension. 

I've already formatted my code in a way that should make implementing this easy. The container will always be on the page, instead of defining `N` as a `const` in the code, it will be given as the input of a `prompt`. The rest of the code I've already written will be wrapped in a function that takes argument `N`, and is called when the prompt is answered. 

I need to make sure that when the function is called, any grid elements that already exist on the page are removed, before the new grid is created. I can remove children from a container with
```js
parentNode.removeChild(child)
```
But I need to test if calling this on `container` will remove all `pixelChild` or just the `pixelParent` div that contains them.

I tested this by passing 
```js
container.removeChild(pixelArray[0])
```
in this console with `N=5` for visibility. It does indeed remove the pixels. So I can loop over `pixelArray` to clear the grid. This can be done in one line:
```js
for (let node of pixelArray) {container.removeChild(node);}
```
There is a less convoluted way, simply pass
```js
container.replaceChildren()
```

The prompt is easy to construct
```js
let dimension = prompt("How many pixels? [1-100]", "16")
```
`dimension` is then to be passed into the grid construction.

We also need to create the button, we will append this to the DOM at the start of the script using 
```js
parentNode.insertBefore(newNode, referenceNode)
```

### Combining everything
The script now proceeds in this order:

- Define variables `body` and `container` and define a variable `dimension` with default value 16
- Inject a button before `container`, upon clicking the user is prompted to enter a dimension for the grid, their input is assigned to `dimension`.
- Define a function `buildGrid(N)` that clears the contents of `container` and then creates an N by N grid of squares that highlight when the mouse enters them

Now we need to call `buildGrid(dimension)` whenever the user answers the prompt. We should be able to do this by adding that function call to the callback of the `startButton` behaviour.

That works, before we call `buildGrid()`, we need to check for valid inputs, if invalid do nothing, the conditional we need is 
```js
( Number.isInteger(dimension) && 0 < dimension && dimension <= 100 )
```
this doesn't check for floats, but that doesn't matter since the for loops that build the grid behave the same as if someone entered `Math.floor(dimension)`.

Two notes on that conditional, we have to use two conditions to check `0 < dimension` and `dimension <= 100` since JavaScript doesn't allow nested conditions. Also, when we defined `dimension` as the value passed from `prompt()` we have to make it a number since it is a string by default.

Implementing this, the assignment is complete, bar any extra credit.

## 4. Extra credit
For the sake of it, lets check out the extra credit tasks. They involve applying different colours. Right now, the code works by assigning a specific color (black) to each pixel, which gets activated when `mouseenter` occurs. How can we make the color change depending on how many pixels have already been activated?

I can replace the line
```js
node.setAttribute('style', 'background-color: black');
```
with
```js
node.style.backgroundColor = customColor();
```
Where `customColor()` is a callback, passed as an additional argument into `buildGrid(N)`. Then if write into my code 
```js
function customColor() {
    return "black";
}
```
The behaviour should be unchanged and I can mess around with this new function.

### Ideas
Tested, this works. What can we do with this customColor() function? It would be easy to make it return a random RGB color.

I could also create a parameter that is initialised to zero when the grid is created, have the function increment it, and use it to change the opacity of the returned color upon iteration. 

Theoretically this would solve both extra credit problems.

The generic argb color is given by 
```css
rgba(81, 69, 92, 0.767)
```
We can use Math.random() to randomise this, or define another function to play with the opacity (or both)!

It would also be useful to create an easy keybind to clear the grid once it's been built.

Lets start with the random RGB values, which can be implemented with
```js
function random255() {
    return Math.floor(255*Math.random());
}

function randomColor() {
    return ( 'rgba(' + random255() + ', ' + random255() + ', ' + random255() + ', ' + Math.random().toFixed(3) + ')' );
}
```

I've realised a problem here, `randomColor()` just gets called once, when we call `buildGrid()`, but we need it to get called on every time a pixel is highlighted. I will scrap the previous method where `buildGrid()` takes a function as an argument, and put `randomColor()` directly into the styling of `node` in the `draw()` function.

That solved the issue.

### Extra-extra credit idea
I felt the need to modify the logic so that the divs only change colour when I'm also holding mouse1 down. I'm implementing this specific change with AI assistance, which I note for transparancy. I will modify the event listener as follows. Where I previously had
```js
node.addEventListener('mouseenter', () => {
    node.style.backgroundColor = fn;
});
```
I will replace that with 
```js
function draw(event) {
    if (event.buttons & 1) {
        node.style.backgroundColor = fn;
    }
}

node.addEventListener('mousedown', draw);
node.addEventListener('mouseenter', draw);
```

This accomplishes exactly what I wanted. I understand how it works and this is a good place to make a point of learning. We define an explicit callback function for colouring a node, then we use `addEventListener()` twice on the relevant node, so that node "listens" to both `mouseenter` events and `mousedown` events. Furthermore, the if statement within the function `draw()` requires mouse1 to be pressed in order for the node to be styled. 

I also want to create an event listener that clears any drawing when the user presses the X key. We can remove an applied `background-color` from a DOM element with `element.style.backgroundColor = ''`. The syntax to listen to a press of the X key is given by 
```js
element.addEventListener('keydown', (event) => {
    if (event.key.toLowerCase() === 'x') {
        // ...
    }
});
```

I'll try and include this into the loop over `pixels`. This does not work: keyboard events are only dispatched to the currently focused element. We can fix this by adding an event listener to the whole document, and select any currently existing nodes with the class of `.pixelChild`. 

```js
document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'x') {
        const pixels = document.querySelectorAll('.pixelChild');
        for (const node of pixels) {
            node.style.backgroundColor = '';
        }
    }
});
```

### user-select error
There was an issue with the user making a browser selection inside container, fixed by adding this to the css
```css
.container {
    user-select: none;
}
```