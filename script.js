window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  const hero = document.querySelector(".hero"); // موجودة في الهوم بس

  if (!navbar || !hero) return;

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
    navbar.classList.remove("transparent");
  } else {
    navbar.classList.add("transparent");
    navbar.classList.remove("scrolled");
  }
});
const dropdown = document.getElementById("blogDropdown");
const blogBtn = document.getElementById("blogBtn");

blogBtn.addEventListener("click", function (e) {
  e.preventDefault(); // عشان ميعملش jump
  dropdown.classList.toggle("open");
});

// يقفل لما تضغطي في أي مكان برا
document.addEventListener("click", function (e) {
  if (!dropdown.contains(e.target)) {
    dropdown.classList.remove("open");
  }
});
