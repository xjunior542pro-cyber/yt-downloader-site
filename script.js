const API_BASE = ""; // same domain

async function download() {
  const q = document.getElementById("query").value.trim();
  const result = document.getElementById("result");
  const preview = document.getElementById("preview");
  const thumbnail = document.getElementById("thumbnail");
  const videoTitle = document.getElementById("videoTitle");

  if (!q) {
    result.innerHTML = "❌ Enter a YouTube link or search.";
    return;
  }

  result.innerHTML = "⏳ Fetching video info...";
  preview.classList.add("hidden");

  try {
    const res = await fetch(
      `/api/download?q=` + encodeURIComponent(q)
    );
    const data = await res.json();

    if (!data.success) throw new Error(data.error);

    // 🎬 show preview
    if (data.data.thumbnail) {
      thumbnail.src = data.data.thumbnail;
      videoTitle.textContent = data.data.title;
      preview.classList.remove("hidden");
    }

    result.innerHTML = `
      ✅ Ready<br><br>
      <a href="${data.data.download}" target="_blank">
        📥 Download video
      </a>
    `;
  } catch (err) {
    result.innerHTML = "❌ Error: " + err.message;
  }
}
