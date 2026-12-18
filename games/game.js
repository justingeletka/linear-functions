const playBtn = document.getElementById("play-btn");
const statusEl = document.getElementById("status");

playBtn.addEventListener("click", () => {
  statusEl.textContent = "Launching PolyTrack in a new tab...";
});