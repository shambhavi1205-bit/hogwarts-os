setInterval(function () {
    document.querySelector("#time").innerHTML = new Date().toLocaleString();
}, 1000);

function dragElement(element) {
    var initialX = 0;
    var initialY = 0;
    var handle = element.querySelector(".header");

    handle.onmousedown = startDragging;

    function startDragging(e) {
        e.preventDefault();
        initialX = e.clientX;
        initialY = e.clientY;
        document.onmousemove = moveElement;
        document.onmouseup = stopDragging;
    }

function moveElement(e) {
    e = e || window.event;
    e.preventDefault();
    currentX = initialX - e.clientX;
    currentY = initialY - e.clientY;
    initialX = e.clientX;
    initialY = e.clientY;
    element.style.top = (element.offsetTop - currentY) + "px";
    element.style.left = (element.offsetLeft - currentX) + "px";
}

    function stopDragging() {
        document.onmousemove = null;
        document.onmouseup = null;
    }
}

//dragging the welcome window and opening and closing it
dragElement(document.getElementById("welcome"));

let welcomeScreen = document.querySelector("#welcome")

function closeWindow(element) {
    element.style.display = "none"
}

function openWindow(element) {
    element.style.display = "block"
}

let welcomeclose = document.querySelector("#welcomeclose")

let welcomeopen = document.querySelector("#welcomeopen")

welcomeclose.addEventListener("click", function() {
    closeWindow(welcomeScreen);
});

welcomeopen.addEventListener("click", function() {
    openWindow(welcomeScreen);
});


//dragging the notes window and opening and closing it
dragElement(document.getElementById("notes"));

let notesScreen = document.querySelector("#notes")

function closeWindow(element) {
    element.style.display = "none"
}

function openWindow(element) {
    element.style.display = "block"
}

let notesclose = document.querySelector("#notesclose")

let notesopen = document.querySelector("#notesopen")

notesclose.addEventListener("click", function() {
    closeWindow(notesScreen);
});

notesopen.addEventListener("click", function() {
    openWindow(notesScreen);
});

//window on top
let biggestIndix = 1;

function addWindowTapHandling(element) {
    element.addEventListener("mousedown", () =>
        handleWindowTap(element)
    )
}

function handleWindowTap(element) {
    biggestIndix++;
    element.style.zIndex = biggestIndix;
}

function openWindow(element) {
    element.style.display = "block";
    biggestIndix++;
    element.style.zIndex = biggestIndix;
}

var topBar = document.querySelector("#top");

function openWindow(element) {
    element.style.display = "block";
    biggestIndix++;
    element.style.zIndex = biggestIndix;
    topBar.style.zIndex = biggestIndix + 1;
}

function handleWindowTap(element) {
    biggestIndix++;
    element.style.zIndex = biggestIndix;
    topBar.style.zIndex = biggestIndix + 1;
    deselectIcon(selectedIcon);
}

//notes 
