const images = [
    "./imagess/image1.jpg",
    "./imagess/image2.jpg",
    "./imagess/image3.png",
    "./imagess/image4.png",
    "./imagess/image5.png"
];

let currentIndex = 0;

function showImage(index) {
    document.getElementById('sliderImage').src = images[index];
}

function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
}

function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
}

window.onload = function() {
    showImage(currentIndex);
};