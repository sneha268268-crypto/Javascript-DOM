console.log('paira laice');
const title = document.getElementById("title");
const heading = document.getElementById("heading");
const button = document.getElementById("button");
const toggleButton = document.getElementById("toggle-button")


button.addEventListener ("click", function () {
  title.textContent="first project with javascript";
  heading.textContent="Too much interesting";
  
});
toggleButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});