"use strict";

let name = "namee";

// function range(num1Index, num2Index, step) {    
//     let nums = [0,1,2,3,4,5,6,7,8,9,10,11];
//     let stepedNums = [];
//     step === undefined ? step = 1 : step;
//     for(i = num1Index ; step < 0 ? i >= num2Index : i <= num2Index ; i+=step) {
//         stepedNums.push(nums[i]);
//     }
//     // console.log(...nums);
//     return stepedNums;
// }

// console.log(array(2, 11));

// function restParameters(numsArr) {
//     return numsArr.join(' ');
// }

// // console.log(restParameters(nums));

// [numberOne, numberTwo, numberThree] = array();

// console.log(numberOne);

// let {name} = {name: "Faraji", age: 23};
// // console.log(name);

// const city = (object) => object.address.city;

// console.log(city({address: {city: "Toronto"}}));
// // → Toronto
// console.log(city({name: "Vera"}));
// → undefined
    
// let number = 1;

// number.forEach(element => {
//     console.log(element) ;
// });


// const range = (num1Index, num2Index) => array().slice(num1Index, num2Index).concat(num1Index);

// // console.log(range(1, 10));

// const sum = (numsArr) => numsArr.reduce((accumulator, currentValue) => accumulator + currentValue);

// console.log(sum(range(1, 10)));

// const reverseArray = (array, reversedArray = []) => {
//     for(i = array.length-1 ; i >= 0 ; i--) {
//         reversedArray.push(array[i]);
//     }
//     return reversedArray;
// }

// const reverseArray = (array, reversedArray = []) => array.forEach(element => reversedArray.unshift(element));

const reverseArray = (array, reversedArray = []) => {
    array.forEach(element => reversedArray.unshift(element));
    return reversedArray;
};
  
// console.log(reverseArray([1,2,3]));

// const reverseArrayInPlace = (array) => {
//     for(i = array.length-2 ; i >= 0 ; i--) {
//         array.push(array[i]);
//         array.splice(i,1)    
//     }
//     return array;
// }
 
const reverseArrayInPlace = (array) => {
    let start = 0;
    let end = array.length - 1
    while (start < end) {
        [array[start++], array[end--]] = [array[end], array[start]];
    };
    return array;
}
 
// console.log(reverseArrayInPlace([1,2,3]));

//arraytolist problem
let array = [];

const listToArray = (list) => {
    array.push(list.value);
    if(list.rest === null) return array;
    return listToArray(list.rest);
}

// console.log(listToArray({value: 10, rest: {value: 20, rest: null}}));

const prepend = (value, rest) => {return {value, rest};}

// console.log(prepend(10, prepend(20, null)));


// function deepEqual(value1, value2) {
//     if(value1 === value2) return true;
//     let obj1Keys = Object.keys(value1);
//     let obj2Keys =  Object.keys(value2); 

//     if(obj1Keys.length !== obj2Keys.length) return false;
//     for(let key of obj1Keys) {
//         if(value1[key] !== value2[key]) return false;
//     }
//     return true;

//     // if(Object.keys(value1) || Object.keys(value2) === undefined) return false;
//     // deepEqual(obj1Keys[], obj2Keys);
// }

// let obj = {here: "an", object: 2};

// console.log(deepEqual(obj, {object: 2, here: "an"}));
let ct = 0;
function nth(list, index) {
    if (ct === index) return list.value;
    ct++;
    return nth(list.rest, index);
}

// console.log(nth({value: 10, rest: {value: 20, rest: null}}, 1))

const flat = () => arrays.reduce((acc, currentValue) => acc.concat(currentValue));

let arrays = [[1, 2, 3], [4, 5], [6]];

// console.log(flat(arrays))

function loop(value, test, update, body) {
    for(;test(value); value = update(value)){
        body(value);
    }
}

// loop(3, n => n > 0, n => n - 1, console.log);

//1st project

var roads = [
    "Alice's House-Bob's House",   "Alice's House-Cabin",
    "Alice's House-Post Office",   "Bob's House-Town Hall",
    "Daria's House-Ernie's House", "Daria's House-Town Hall",
    "Ernie's House-Grete's House", "Grete's House-Farm",
    "Grete's House-Shop",          "Marketplace-Farm",
    "Marketplace-Post Office",     "Marketplace-Shop",
    "Marketplace-Town Hall",       "Shop-Town Hall"
];
  
function buildGraph(edges) {
    let graph = Object.create(null);
    function addEdge(from, to) {
        if (from in graph) {
            graph[from].push(to);
        } else {
            graph[from] = [to];
        }
    }

    for (let [from, to] of edges.map(r => r.split("-"))) {
        addEdge(from, to);
        addEdge(to, from);
    }

    console.log(graph);
}

var roadGraph = buildGraph(roads);

var VillageState = class VillageState {
constructor(place, parcels) {
    this.place = place;
    this.parcels = parcels;
}

move(destination) {
    if (!roadGraph[this.place].includes(destination)) {
    return this;
    } else {
    let parcels = this.parcels.map(p => {
        if (p.place != this.place) return p;
        return {place: destination, address: p.address};
    }).filter(p => p.place != p.address);
    return new VillageState(destination, parcels);
    }
}
}

function runRobot(state, robot, memory) {
    for (let turn = 0;; turn++) {
        if (state.parcels.length == 0) {
        console.log(`Done in ${turn} turns`);
        break;
        }
        let action = robot(state, memory);
        state = state.move(action.direction);
        memory = action.memory;
        console.log(`Moved to ${action.direction}`);
    }
}

function randomPick(array) {
let choice = Math.floor(Math.random() * array.length);
return array[choice];
}

function randomRobot(state) {
return {direction: randomPick(roadGraph[state.place])};
}

VillageState.random = function(parcelCount = 5) {
let parcels = [];
for (let i = 0; i < parcelCount; i++) {
    let address = randomPick(Object.keys(roadGraph));
    let place;
    do {
    place = randomPick(Object.keys(roadGraph));
    } while (place == address);
    parcels.push({place, address});
}
return new VillageState("Post Office", parcels);
};

var mailRoute = [
"Alice's House", "Cabin", "Alice's House", "Bob's House",
"Town Hall", "Daria's House", "Ernie's House",
"Grete's House", "Shop", "Grete's House", "Farm",
"Marketplace", "Post Office"
];

function routeRobot(state, memory) {
if (memory.length == 0) {
    memory = mailRoute;
}
return {direction: memory[0], memory: memory.slice(1)};
}

function findRoute(graph, from, to) {
let work = [{at: from, route: []}];
for (let i = 0; i < work.length; i++) {
    let {at, route} = work[i];
    for (let place of graph[at]) {
    if (place == to) return route.concat(place);
    if (!work.some(w => w.at == place)) {
        work.push({at: place, route: route.concat(place)});
    }
    }
}
}

function goalOrientedRobot({place, parcels}, route) {
if (route.length == 0) {
    let parcel = parcels[0];
    if (parcel.place != place) {
    route = findRoute(roadGraph, place, parcel.place);
    } else {
    route = findRoute(roadGraph, place, parcel.address);
    }
}
return {direction: route[0], memory: route.slice(1)};
}


  // test: no

(function() {
    "use strict"
  
    let active = null
  
    const places = {
      "Alice's House": {x: 279, y: 100},
      "Bob's House": {x: 295, y: 203},
      "Cabin": {x: 372, y: 67},
      "Daria's House": {x: 183, y: 285},
      "Ernie's House": {x: 50, y: 283},
      "Farm": {x: 36, y: 118},
      "Grete's House": {x: 35, y: 187},
      "Marketplace": {x: 162, y: 110},
      "Post Office": {x: 205, y: 57},
      "Shop": {x: 137, y: 212},
      "Town Hall": {x: 202, y: 213}
    }
    const placeKeys = Object.keys(places)
  
    const speed = 2
  
    class Animation {
      constructor(worldState, robot, robotState) {
        this.worldState = worldState
        this.robot = robot
        this.robotState = robotState
        this.turn = 0
  
        let outer = (window.__sandbox ? window.__sandbox.output.div : document.body), doc = outer.ownerDocument
        this.node = outer.appendChild(doc.createElement("div"))
        this.node.style.cssText = "position: relative; line-height: 0.1; margin-left: 10px"
        this.map = this.node.appendChild(doc.createElement("img"))
        let imgPath = "img/"
        if (/\/code($|\/)/.test(outer.ownerDocument.defaultView.location)) imgPath = "../" + imgPath
        console.log(outer.ownerDocument.defaultView.location.toString(), /\/code($|\/)/.test(outer.ownerDocument.defaultView.localation), imgPath)
        this.map.src = imgPath + "village2x.png"
        this.map.style.cssText = "vertical-align: -8px"
        this.robotElt = this.node.appendChild(doc.createElement("div"))
        this.robotElt.style.cssText = `position: absolute; transition: left ${0.8 / speed}s, top ${0.8 / speed}s;`
        let robotPic = this.robotElt.appendChild(doc.createElement("img"))
        robotPic.src = imgPath + "robot_moving2x.gif"
        this.parcels = []
  
        this.text = this.node.appendChild(doc.createElement("span"))
        this.button = this.node.appendChild(doc.createElement("button"))
        this.button.style.cssText = "color: white; background: #28b; border: none; border-radius: 2px; padding: 2px 5px; line-height: 1.1; font-family: sans-serif; font-size: 80%"
        this.button.textContent = "Stop"
  
        this.button.addEventListener("click", () => this.clicked())
        this.schedule()
  
        this.updateView()
        this.updateParcels()
  
        this.robotElt.addEventListener("transitionend", () => this.updateParcels())
      }
  
  
      updateView() {
        let pos = places[this.worldState.place]
        this.robotElt.style.top = (pos.y - 38) + "px"
        this.robotElt.style.left = (pos.x - 16) + "px"
  
        this.text.textContent = ` Turn ${this.turn} `
      }
  
      updateParcels() {
        while (this.parcels.length) this.parcels.pop().remove()
        let heights = {}
        for (let {place, address} of this.worldState.parcels) {
          let height = heights[place] || (heights[place] = 0)
          heights[place] += 14
          let node = document.createElement("div")
          let offset = placeKeys.indexOf(address) * 16
          node.style.cssText = "position: absolute; height: 16px; width: 16px; background-image: url(img/parcel2x.png); background-position: 0 -" + offset + "px";
          if (place == this.worldState.place) {
            node.style.left = "25px"
            node.style.bottom = (20 + height) + "px"
            this.robotElt.appendChild(node)
          } else {
            let pos = places[place]
            node.style.left = (pos.x - 5) + "px"
            node.style.top = (pos.y - 10 - height) + "px"
            this.node.appendChild(node)
          }
          this.parcels.push(node)
        }
      }
  
      tick() {
        let {direction, memory} = this.robot(this.worldState, this.robotState)
        this.worldState = this.worldState.move(direction)
        this.robotState = memory
        this.turn++
        this.updateView()
        if (this.worldState.parcels.length == 0) {
          this.button.remove()
          this.text.textContent = ` Finished after ${this.turn} turns`
          this.robotElt.firstChild.src = "img/robot_idle2x.png"
        } else {
          this.schedule()
        }
      }
  
      schedule() {
        this.timeout = setTimeout(() => this.tick(), 1000 / speed)
      }
  
      clicked() {
        if (this.timeout == null) {
          this.schedule()
          this.button.textContent = "Stop"
          this.robotElt.firstChild.src = "img/robot_moving2x.gif"
        } else {
          clearTimeout(this.timeout)
          this.timeout = null
          this.button.textContent = "Start"
          this.robotElt.firstChild.src = "img/robot_idle2x.png"
        }
      }
    }
  
    window.runRobotAnimation = function(worldState, robot, robotState) {
      if (active && active.timeout != null)
        clearTimeout(active.timeout)
      active = new Animation(worldState, robot, robotState)
    }
  })()

//   runRobotAnimation(VillageState.random(),
//                   goalOrientedRobot, []);


function canYouSpotTheProblem() {
    "use strict";
    for (let counter = 0; counter < 10; counter++) {
    console.log("Happy happy");
    }
    }
    
    canYouSpotTheProblem();


    