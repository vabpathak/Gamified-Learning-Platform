const modules = [
  { id: 1, title: "Math - Class 6", type: "NCERT" },
  { id: 2, title: "Science - Class 6", type: "Local Board" },
  { id: 3, title: "English - Class 7", type: "NCERT" },
  { id: 4, title: "English - Class 8", type: "NCERT" }
];

const videos = [
  { id: 1, title: "Women’s Health Awareness", url: "https://www.youtube.com/embed/VIDEO_ID1" },
  { id: 2, title: "Financial Literacy for Rural Women", url: "https://www.youtube.com/embed/VIDEO_ID2" }
];

let progress = JSON.parse(localStorage.getItem("progress") || "{}");

function saveProgress() {
  localStorage.setItem("progress", JSON.stringify(progress));
}

function showView(view, moduleId = null) {
  const content = document.getElementById("content");
  content.innerHTML = "";

  if (view === "home") {
    content.innerHTML = `
      <div class="card">
        <h2>Welcome!</h2>
        <p>This platform provides interactive study modules for children and awareness videos for women in rural areas.</p>
      </div>
    `;
  }

  if (view === "modules") {
    let html = "<h2>Study Modules</h2>";
    modules.forEach(m => {
      html += `
        <div class="card">
          <span>${m.title} (${m.type})</span>
          <button class="btn" onclick="showView('lesson', ${m.id})">Open</button>
        </div>
      `;
    });
    content.innerHTML = html;
  }

  if (view === "lesson") {
    const mod = modules.find(m => m.id === moduleId);
    const done = progress["lesson-" + moduleId];
    content.innerHTML = `
      <div class="card">
        <h2>${mod.title}</h2>
        <p>This is lesson content for ${mod.title}.</p>
        <button class="btn" onclick="completeQuiz(${moduleId})">Complete Quiz ✅</button>
        <p>${done ? "Quiz Completed!" : "Not yet completed."}</p>
        <button onclick="showView('modules')">⬅ Back to Modules</button>
      </div>
    `;
  }

  if (view === "videos") {
    let html = "<h2>Awareness Videos</h2>";
    videos.forEach(v => {
      html += `
        <div class="card">
          <h3>${v.title}</h3>
          <iframe src="${v.url}" allowfullscreen></iframe>
        </div>
      `;
    });
    content.innerHTML = html;
  }
}

function completeQuiz(id) {
  progress["lesson-" + id] = true;
  saveProgress();
  showView("lesson", id);
}

// Show home by default
showView("home");