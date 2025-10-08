const btn = document.getElementById("theme-toggle");
let dark = false;

btn.addEventListener("click", () => {
  dark = !dark;
  document.body.classList.toggle("bg-gray-900");
  document.body.classList.toggle("text-white");
});
