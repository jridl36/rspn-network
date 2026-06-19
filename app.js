const shows = [
  {
    id: "ple",
    title: "Premium Live Events",
    items: [
      { title: "TKO Freedom 250", desc: "July 18 special event", videoId: "REPLACE_VIDEO_ID" },
      { title: "Money in the Bank", desc: "London, UK", videoId: "REPLACE_VIDEO_ID" },
      { title: "Legacy", desc: "Queensland, Australia", videoId: "REPLACE_VIDEO_ID" }
    ]
  },
  {
    id: "tko",
    title: "TKO Live",
    items: [
      { title: "TKO Live: Fort Wayne", desc: "House show replay", videoId: "REPLACE_VIDEO_ID" },
      { title: "Empire State Showdown", desc: "MSG special", videoId: "REPLACE_VIDEO_ID" }
    ]
  },
  {
    id: "erw",
    title: "ERW",
    items: [
      { title: "Winter Is Coming", desc: "Live from Switzerland", videoId: "REPLACE_VIDEO_ID" },
      { title: "ERW Live", desc: "Weekly episode", videoId: "REPLACE_VIDEO_ID" }
    ]
  },
  {
    id: "wsw",
    title: "WSW",
    items: [
      { title: "Megamania Tour", desc: "Tour special", videoId: "REPLACE_VIDEO_ID" }
    ]
  }
];

const content = document.getElementById("content");

shows.forEach(category => {
  const section = document.createElement("section");
  section.className = "category";
  section.id = category.id;

  section.innerHTML = `
    <h2>${category.title}</h2>
    <div class="row">
      ${category.items.map(item => `
        <div class="card" onclick="openPlayer('${item.videoId}', '${item.title.replaceAll("'", "\\'")}')">
          <div class="poster">${item.title}</div>
          <div class="card-body">
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
          </div>
        </div>
      `).join("")}
    </div>
  `;
  content.appendChild(section);
});

function openPlayer(videoId, title) {
  document.getElementById("playerTitle").textContent = title;
  document.getElementById("playerFrame").src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  document.getElementById("playerModal").classList.remove("hidden");
}

function closePlayer() {
  document.getElementById("playerFrame").src = "";
  document.getElementById("playerModal").classList.add("hidden");
}
