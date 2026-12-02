let lightboxImages = [];
let lightboxIndex = 0;
let activeFullscreenGallery = null;
let robotMediaIndex = 0;

function openImage(src, gallery = null) {
  activeFullscreenGallery = null;
  const lightbox = document.getElementById("imageLightbox");
  const lightboxImage = document.getElementById("lightboxImage");

  if (gallery && gallery.length > 0) {
    lightboxImages = gallery;
    lightboxIndex = gallery.indexOf(src);

    if (lightboxIndex === -1) {
      lightboxIndex = 0;
    }
  } else {
    lightboxImages = [src];
    lightboxIndex = 0;
  }

  lightboxImage.src = lightboxImages[lightboxIndex];


  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeImage() {
  activeFullscreenGallery = null;
  const lightbox = document.getElementById("imageLightbox");

  lightbox.classList.remove("active");
  document.body.style.overflow = "";
}

function changeLightboxImage(direction) {

  if (activeFullscreenGallery === "robotic") {
    changeRobotMedia(direction);
    return;
  }

  if (lightboxImages.length === 0) return;

  lightboxIndex =
    (lightboxIndex + direction + lightboxImages.length) %
    lightboxImages.length;

  document.getElementById("lightboxImage").src =
    lightboxImages[lightboxIndex];
}

function openVideo(src) {
  const lightbox = document.getElementById("videoLightbox");
  const video = document.getElementById("lightboxVideo");

  video.src = src;

  video.muted = true;
  video.volume = 0;

  lightbox.classList.add("active");
  video.play();
}

function closeVideo() {
  activeFullscreenGallery = null;
  const lightbox = document.getElementById("videoLightbox");
  const video = document.getElementById("lightboxVideo");

  video.pause();
  video.currentTime = 0;
  video.src = "";
  lightbox.classList.remove("active");
}
function openRobotMedia(index) {
  const gallery = document.getElementById("roboticGallery");

  const items = Array.from(
    gallery.querySelectorAll(".showcase-image")
  );

  robotMediaIndex =
    (index + items.length) % items.length;

  const targetItem = items[robotMediaIndex];

  const imageLightbox =
    document.getElementById("imageLightbox");

  const videoLightbox =
    document.getElementById("videoLightbox");

  const image =
    document.getElementById("lightboxImage");

  const video =
    document.getElementById("lightboxVideo");

  activeFullscreenGallery = "robotic";

  // Hide both first
  imageLightbox.classList.remove("active");
  videoLightbox.classList.remove("active");

  // Stop previous video
  video.pause();
  video.currentTime = 0;
  video.src = "";

  if (targetItem.dataset.type === "video") {

    video.src = targetItem.dataset.src;
    video.muted = true;
    video.volume = 0;

    videoLightbox.classList.add("active");
    video.play();

  } else {

    image.src = targetItem.src;
    imageLightbox.classList.add("active");

  }

  document.body.style.overflow = "hidden";
}


function changeRobotMedia(direction) {
  openRobotMedia(robotMediaIndex + direction);
}
function openContactForm() {
  const modal = document.getElementById("contactModal");
  const contactForm = document.getElementById("contact-form");

  const successMessage = contactForm.querySelector(".form-success-message");

  if (successMessage) {
    successMessage.remove();
  }

  contactForm.reset();

  const formGroups = contactForm.querySelectorAll(".form-group");

  formGroups.forEach(function (group) {
    group.style.display = "flex";
  });

  const submitButton = contactForm.querySelector(".message-submit-btn");

  submitButton.style.display = "block";
  submitButton.disabled = false;
  submitButton.textContent = "Send Message →";

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeContactForm() {
  const modal = document.getElementById("contactModal");

  modal.classList.remove("active");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeContactForm();
  }
});

window.submitContactForm = async function (event) {
  event.preventDefault();

  const contactForm = document.getElementById("contact-form");
  const submitButton = contactForm.querySelector(".message-submit-btn");
  const formData = new FormData(contactForm);

  submitButton.disabled = true;
  submitButton.textContent = "Sending...";

  try {
    const response = await fetch("https://formspree.io/f/maewoyaj", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json"
      }
    });

    if (!response.ok) {
      throw new Error("Submission failed");
    }

    contactForm.reset();

    const formGroups = contactForm.querySelectorAll(".form-group");

    formGroups.forEach(function (group) {
      group.style.display = "none";
    });

    submitButton.style.display = "none";

    const oldMessage = contactForm.querySelector(".form-success-message");

    if (oldMessage) {
      oldMessage.remove();
    }

    const successMessage = document.createElement("p");
    successMessage.className = "form-success-message";
    successMessage.textContent =
      "Message sent successfully! I'll get back to you as soon as I can.";

    contactForm.prepend(successMessage);

  } catch (error) {
    alert("Sorry, your message could not be sent. Please try again.");
    console.error(error);

    submitButton.disabled = false;
    submitButton.textContent = "Send Message →";
  }
};
window.addEventListener("load", function () {
  if (window.location.hash) {
    history.replaceState(null, null, window.location.pathname);
  }

  window.scrollTo(0, 0);
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach(function (link) {
link.addEventListener("click", function () {
  navLinks.classList.remove("active");
});
});

function selectProjectImage(galleryId, clickedIndex) {
  const gallery = document.getElementById(galleryId);
  const images = Array.from(gallery.querySelectorAll(".showcase-image"));

  const centerIndex = images.findIndex(img =>
    img.classList.contains("showcase-center")
  );

  // If center image is clicked, open full preview
  if (clickedIndex === centerIndex) {
  const galleryImages = images.map(img => img.src);

  openImage(
    images[clickedIndex].src,
    galleryImages
  );

  return;
}

  // Remove current positions
  images.forEach(img => {
    img.classList.remove(
      "showcase-left",
      "showcase-center",
      "showcase-right"
    );
  });

  // Put clicked image in center
  const leftIndex =
    (clickedIndex - 1 + images.length) % images.length;

  const rightIndex =
    (clickedIndex + 1) % images.length;

  images[leftIndex].classList.add("showcase-left");
  images[clickedIndex].classList.add("showcase-center");
  images[rightIndex].classList.add("showcase-right");
}
function selectProjectMedia(galleryId, clickedIndex) {
  const gallery = document.getElementById(galleryId);
  const items = Array.from(gallery.querySelectorAll(".showcase-image"));

  const centerIndex = items.findIndex(item =>
    item.classList.contains("showcase-center")
  );

  // If center item is clicked, open it
  if (clickedIndex === centerIndex) {
  openRobotMedia(clickedIndex);
  return;
}

  // Remove current positions
  items.forEach(item => {
    item.classList.remove(
      "showcase-left",
      "showcase-center",
      "showcase-right"
    );
  });

  const leftIndex =
    (clickedIndex - 1 + items.length) % items.length;

  const rightIndex =
    (clickedIndex + 1) % items.length;

  items[leftIndex].classList.add("showcase-left");
  items[clickedIndex].classList.add("showcase-center");
  items[rightIndex].classList.add("showcase-right");
}
document.querySelectorAll(".project-showcase").forEach(gallery => {
  let startX = 0;
  let endX = 0;
  let didSwipe = false;

  gallery.addEventListener("pointerdown", function (e) {
    // Swipe behavior only on mobile/tablet
    if (window.innerWidth > 1100) return;

    startX = e.clientX;
    endX = e.clientX;
    didSwipe = false;
  });

  gallery.addEventListener("pointermove", function (e) {
    if (window.innerWidth > 1100) return;

    endX = e.clientX;

    if (Math.abs(endX - startX) > 15) {
      didSwipe = true;
    }
  });

  gallery.addEventListener("pointerup", function (e) {
    if (window.innerWidth > 1100) return;

    endX = e.clientX;

    const distance = endX - startX;

    // Normal tap — let existing onclick open/change image
    if (Math.abs(distance) < 45) {
      didSwipe = false;
      return;
    }

    didSwipe = true;

    const items = Array.from(
      gallery.querySelectorAll(".showcase-image")
    );

    const centerIndex = items.findIndex(item =>
      item.classList.contains("showcase-center")
    );

    if (centerIndex === -1) return;

    let nextIndex;

    // Swipe LEFT = next
    if (distance < 0) {
      nextIndex = (centerIndex + 1) % items.length;
    }

    // Swipe RIGHT = previous
    else {
      nextIndex =
        (centerIndex - 1 + items.length) % items.length;
    }

    if (gallery.id === "roboticGallery") {
      selectProjectMedia(gallery.id, nextIndex);
    } else {
      selectProjectImage(gallery.id, nextIndex);
    }
  });

  // Stop the browser-generated click after a swipe
  gallery.addEventListener(
    "click",
    function (e) {
      if (window.innerWidth > 1100) return;

      if (didSwipe) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();

        didSwipe = false;
      }
    },
    true
  );
});
document.querySelectorAll(".network-icon").forEach((icon) => {
  icon.addEventListener("click", () => {
    icon.classList.remove("bubble-pop");

    void icon.offsetWidth;

    icon.classList.add("bubble-pop");

    setTimeout(() => {
      icon.classList.remove("bubble-pop");
    }, 550);
  });
});
document.querySelectorAll(".tour-slider").forEach((slider) => {
  const images = Array.from(slider.querySelectorAll("img"));

  let currentIndex = 0;
  let startX = 0;
  let currentX = 0;
  let isDragging = false;

  function updateTourSlider() {
    images.forEach((img) => {
      img.classList.remove(
        "tour-active",
        "tour-prev",
        "tour-next"
      );
    });

    const prevIndex =
      (currentIndex - 1 + images.length) % images.length;

    const nextIndex =
      (currentIndex + 1) % images.length;

    images[currentIndex].classList.add("tour-active");
    images[prevIndex].classList.add("tour-prev");
    images[nextIndex].classList.add("tour-next");
  }

  function finishSwipe() {
    if (!isDragging) return;

    const distance = currentX - startX;

    // drag left = next image
    if (distance < -40) {
      currentIndex =
        (currentIndex + 1) % images.length;
    }

    // drag right = previous image
    else if (distance > 40) {
      currentIndex =
        (currentIndex - 1 + images.length) % images.length;
    }

    isDragging = false;
    slider.classList.remove("dragging");

    updateTourSlider();
  }

  slider.addEventListener("pointerdown", (e) => {
    isDragging = true;

    startX = e.clientX;
    currentX = e.clientX;

    slider.classList.add("dragging");
  });

  slider.addEventListener("pointermove", (e) => {
    if (!isDragging) return;

    currentX = e.clientX;
  });

  slider.addEventListener("pointerup", (e) => {
  currentX = e.clientX;

  const distance = currentX - startX;

  // Normal click/tap = open fullscreen
  if (Math.abs(distance) < 10) {
    isDragging = false;
    slider.classList.remove("dragging");

    const galleryImages = images.map(img => img.src);

    openImage(
      images[currentIndex].src,
      galleryImages
    );

    return;
  }

  // Swipe = change photo
  finishSwipe();
});

  slider.addEventListener("pointerleave", () => {
    finishSwipe();
  });

  slider.addEventListener("dragstart", (e) => {
    e.preventDefault();
  });

  updateTourSlider();
});
