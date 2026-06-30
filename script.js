function scrollToLetter() {
  document.getElementById("letter").scrollIntoView({
    behavior: "smooth"
  });
}

const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");

noBtn.addEventListener("mouseover", () => {
  noBtn.style.position = "absolute";
  noBtn.style.top = Math.random() * window.innerHeight + "px";
  noBtn.style.left = Math.random() * window.innerWidth + "px";
});

yesBtn.addEventListener("click", () => {
  alert("YAYYY ❤️ I love you Nonyyy");
});