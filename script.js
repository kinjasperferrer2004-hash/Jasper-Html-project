// Replace with your own images inside "images/" folder
const pictures = [
  "file:///C:/Users/geils/Downloads/7.jpg",
  "C:/Users/geils/Downloads/9.jpg",
  "file:///C:/Users/geils/Downloads/15.jpg",
  "file:///C:/Users/geils/Downloads/11.jpg",
  "file:///C:/Users/geils/Downloads/8.jpg",
  ];

function createFloatingPic() {
  const img = document.createElement("img");
  img.src = pictures[Math.floor(Math.random() * pictures.length)];
  img.classList.add("floating-pic");

  // Random horizontal position
  img.style.left = Math.random() * window.innerWidth + "px";
  img.style.width = Math.random() * 50 + 60 + "px"; // random sizes
  img.style.height = img.style.width;

  document.body.appendChild(img);

  setTimeout(() => {
    img.remove();
  }, 15000); // remove after animation
}

// Generate a new floating picture every 2 seconds
setInterval(createFloatingPic, 1000);
