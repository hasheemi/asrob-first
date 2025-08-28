const jumbo = document.querySelector(".jumbo");
const navbar = document.querySelector(".navbar");
const navbarList = document.querySelector(".navbar-nav");
const navbarBtn = document.querySelector("#menu i");
const form = document.querySelector("form");
const nama = document.getElementById("name").value;
const message = document.getElementById("message").value;

const observer = new IntersectionObserver(
  (e) => {
    const [entry] = e;
    if (!entry.isIntersecting) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  },
  { threshold: 0.8 }
);
observer.observe(jumbo);
document.querySelector("#menu").onclick = () => {
  navbarList.classList.toggle("active");
  navbarBtn.classList.toggle("bi-list");
  navbarBtn.classList.toggle("bi-x-lg");
};

form.onsubmit = (e) => {
  e.preventDefault();
  let number = "089512101109".replace(/[^0-9]/g, "");
  let whatsappMessage = `Halo saya ${nama} 
  
  ${message}
  `;
  console.log(whatsappMessage);
  let whatsappLink =
    "https://api.whatsapp.com/send?phone=" +
    number +
    "&text=" +
    encodeURIComponent(whatsappMessage);

  // window.open(whatsappLink, "_blank");
};
