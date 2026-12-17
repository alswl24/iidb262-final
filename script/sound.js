// =========================================================
// 사운드 — 버튼으로 켜고 끄기
// 포스터에 마우스를 올리면(글자가 작아지면) 소리도 작아진다.
// =========================================================
let song = document.querySelector(".song");
let soundBtn = document.querySelector(".sound");
let posterArea = document.querySelector(".poster");

soundBtn.addEventListener("click", (e) => {
  e.currentTarget.classList.toggle("selected");

  if (e.currentTarget.classList.contains("selected")) {
    song.play();
    e.currentTarget.textContent = "Sound On";
  } else {
    song.pause();
    e.currentTarget.textContent = "Sound Off";
  }
});

// 마우스를 올리면 작게, 떼면 다시 크게 (0 = 무음, 1 = 최대)
posterArea.addEventListener("mouseenter", () => {
  song.volume = 0.3;
});

posterArea.addEventListener("mouseleave", () => {
  song.volume = 1;
});
