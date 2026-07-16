const videos = [
  {
    title: "My Movie",
    category: "Action",
    thumbnail: "https://placehold.co/400x225/111111/ffffff?text=Movie",
    video: "movie.mp4.mp4"
  }
];

const container = document.getElementById("video-container");

if (container) {
  videos.forEach(video => {
    container.innerHTML += `
      <div class="video-card">
        <img src="${video.thumbnail}" alt="${video.title}">
        <h3>${video.title}</h3>
        <button onclick="playVideo('${video.video}')">▶ Play</button>
      </div>
    `;
  });
}

function playVideo(src) {
  const player = document.getElementById("player");

  if (player) {
    player.src = src;
    player.style.display = "block";
    player.play();
  } else {
    window.open(src, "_blank");
  }
}
