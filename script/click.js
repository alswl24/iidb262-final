// =========================================================
// 1. 포스터 — 클릭하면 다음 장면으로
//    .selected 를 지금 장면에서 빼고, 다음 장면에 붙인다.
// =========================================================
let poster = document.querySelector(".poster");
let scenes = document.querySelectorAll(".scene");
let current = 0; // 지금 보이는 장면 번호 (0부터 시작)

poster.addEventListener("click", () => {
  scenes[current].classList.remove("selected"); // 지금 장면에서 빼고

  current = current + 1; // 번호를 하나 올리고
  if (current === scenes.length) {
    current = 0; // 마지막을 넘으면 처음으로
  }

  scenes[current].classList.add("selected"); // 다음 장면에 붙인다
});

// =========================================================
// 2. AND MANY MORE — 클릭할 때마다 .selected 를 켰다 껐다
// =========================================================
let more = document.querySelector(".more");

more.addEventListener("click", (e) => {
  e.currentTarget.classList.toggle("selected");
});
