const likeButtons = document.querySelectorAll(".like-btn");

likeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const counter = btn.parentElement.querySelector(".count");
    let likes = parseInt(counter.textContent);
    likes++;
    counter.textContent = likes + " like(s)";
  });
});