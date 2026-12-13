setInterval(function () {
    document.querySelector("#time").innerHTML = new Date().toLocaleString();
}, 1000);

function dragElement(element) {
    var initialX = 0;
    var initialY = 0;
    var handle = document.getElementById("header");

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

dragElement(document.getElementById("welcome"));


let welcomeScreen = document.querySelector("#welcome")

function closeWindow(element) {
    element.style.display = "none"
}

function openWindow(element) {
    element.style.display = "block"
}

let welcomeclose = document.querySelector("#close")

let welcomeopen = document.querySelector("#open")

welcomeclose.addEventListener("click", function() {
    closeWindow(welcomeScreen);
});

welcomeopen.addEventListener("click", function() {
    openWindow(welcomeScreen);
});