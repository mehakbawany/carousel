
var bmwcar = [
    "https://www.shutterstock.com/image-photo/bmw-i7-may-29th-2023-600nw-2544331671.jpg",
    "https://w0.peakpx.com/wallpaper/387/955/HD-wallpaper-2023-bmw-7-series-sedan-turbo-v12-car.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7tEGpMI9ghbjvz2qx2p0TYZxHQNQJSv8iXGFxDbyH&s",
];
var index = 0;

function next() {
    var bmw = document.getElementById("bmw");
    if (index == bmwcar.length - 1) {
        index = 0;
    } else {
        index++;
    }
    bmw.src = bmwcar[index];
}
function previous() {
    var bmw = document.getElementById("bmw");
    if (index == 0) {
        index = bmwcar.length - 1;
    } else {
        index--;
    }
    bmw.src = bmwcar[index];
}