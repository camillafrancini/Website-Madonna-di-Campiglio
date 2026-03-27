/* the js works only once the html is fully loaded */
document.addEventListener("DOMContentLoaded", function () {
  /*  the js takes all the elements with the class .hero-slide (all the images)*/
  const slides = document.querySelectorAll(".hero-slide");
  const nextBtn = document.querySelector(".hero-btn.next");
  const prevBtn = document.querySelector(".hero-btn.prev");

  /* 0 because it starts from the first image */
  let current = 0;

  /* it shows just that slide */
  function showSlide(index) {
    /* hides all the images with class active*/
    slides.forEach((slide) => slide.classList.remove("active"));
    /*  it selects ans shows just the explicicted image (so 0)*/
    slides[index].classList.add("active");
  }

  if (slides.length > 0) {
    showSlide(current);
  }
/*  executing the function by clickig on the button */
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      /* switch to the next slides */
      current++;
      /* once finished the images, the cicle starts again from the first slide */
      if (current >= slides.length) {
        current = 0;
      }
      showSlide(current);
    });
  }
/* same but inverse, it diminish the index referred to the images */
  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      current--;
      /* if it goes bwlow 0 it goes back to the last image */
      if (current < 0) {
        current = slides.length - 1;
      }
      showSlide(current);
    });
  }
});