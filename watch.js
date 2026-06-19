const params = new URLSearchParams(window.location.search);
const videoId = params.get("v") || "";
const title = params.get("title") || "RSPN Video";
const desc = params.get("desc") || "";

const titleEl = document.getElementById("watchTitle");
const descEl = document.getElementById("watchDesc");
const frame = document.getElementById("playerFrame");

titleEl.textContent = title;
descEl.textContent = desc;
document.title = `${title} | RSPN Network`;

if (!videoId || videoId === "REPLACE_VIDEO_ID") {
  frame.outerHTML = `<div class="missing-video">Add a YouTube video ID in <b>data.js</b> first.</div>`;
} else {
  frame.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
}
