const menuBtn = document.querySelector("#menu-btn");
const closeBtn = document.querySelector("#close-btn");
const navMenu = document.querySelector(".nav-menu");

// open menu
menuBtn.addEventListener("click", () => {
  navMenu.style.display = "flex";   
  menuBtn.style.display = "none";   
  closeBtn.style.display = "block"; 
});

// close

closeBtn.addEventListener("click", () => {
  navMenu.style.display = "none";   
  closeBtn.style.display = "none"; 
  menuBtn.style.display = "block";  
});


// faq
const faqs = document.querySelectorAll(".faq");

faqs.forEach(faq => {
  faq.addEventListener("click", () => {
    faq.classList.toggle("open");
    const icon =faq.querySelector(".faq-icon i")
    if (icon.className === "uil uil-plus") {
        icon.className ="uil uil-minus";
    }
    else{
        icon.className ="uil uil-plus";
    }
  });
});



// nav background

window.addEventListener("scroll", () => {
    document.querySelector("nav").classList.toggle(".window-scroll",window.scrollY>0);
})

