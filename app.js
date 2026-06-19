function youtubeThumb(videoId) {
  if (!videoId || videoId === "REPLACE_VIDEO_ID") return "";
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
}

function watchUrl(item) {
  return `watch.html?v=${encodeURIComponent(item.videoId)}&title=${encodeURIComponent(item.title)}&desc=${encodeURIComponent(item.desc)}`;
}

const content = document.getElementById("content");
const featured = shows[0].items[0];
const featuredThumb = youtubeThumb(featured.videoId);

if (featuredThumb) {
  document.getElementById("hero").style.backgroundImage = `linear-gradient(to top, #080808 5%, rgba(0,0,0,.25)), linear-gradient(to right, rgba(0,0,0,.9), rgba(0,0,0,.2)), url('${featuredThumb}')`;
}

document.getElementById("heroTitle").textContent = featured.title;
document.getElementById("heroDesc").textContent = featured.desc;
document.getElementById("heroButton").href = watchUrl(featured);

shows.forEach(category => {
  const section = document.createElement("section");
  section.className = "category";
  section.id = category.id;

  section.innerHTML = `
    <h2>${category.title}</h2>
    <div class="row">
      ${category.items.map(item => {
        const thumb = youtubeThumb(item.videoId);
        return `
          <a class="card" href="${watchUrl(item)}">
            <div class="poster ${thumb ? "has-thumb" : ""}" ${thumb ? `style="background-image:url('${thumb}')"` : ""}>
              ${thumb ? "" : item.title}
              <span class="play-badge">▶</span>
            </div>
            <div class="card-body">
              <h3>${item.title}</h3>
              <p>${item.desc}</p>
            </div>
          </a>
        `;
      }).join("")}
    </div>
  `;
  content.appendChild(section);
});
