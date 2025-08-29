// Filtering
var filterBtns = document.getElementsByClassName("filter-btn");
var cards = document.getElementsByClassName("card");

for (var i = 0; i < filterBtns.length; i++) {
  filterBtns[i].onclick = function () {
    // Remove "active" from all buttons
    for (var j = 0; j < filterBtns.length; j++) {
      filterBtns[j].classList.remove("active");
    }
    this.classList.add("active");

    var category = this.getAttribute("data-filter");

    for (var k = 0; k < cards.length; k++) {
      if (category === "all" || cards[k].getAttribute("data-category") === category) {
        cards[k].style.display = "block";
      } else {
        cards[k].style.display = "none";
      }
    }
  };
}

// Lightbox
var lightbox = document.getElementById("lightbox");
var lightboxVideo = document.getElementById("lightbox-video");
var closeBtn = document.getElementsByClassName("close")[0];

for (var m = 0; m < cards.length; m++) {
  cards[m].onclick = function () {
    var video = this.getElementsByTagName("video")[0].getAttribute("src");
    lightboxVideo.setAttribute("src", video);
    lightbox.style.display = "flex";
    lightboxVideo.play();
  };
}

closeBtn.onclick = function () {
  lightbox.style.display = "none";
  lightboxVideo.pause();
  lightboxVideo.removeAttribute("src");
};

