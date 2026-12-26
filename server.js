const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.static("public")); // frontend files

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
// ✅ Global Search (Home Page)
const globalSearchInput = document.getElementById('globalSearch');
const globalResults = document.getElementById('globalResults');

if (globalSearchInput) {
  const allData = [
    { title: "IIT Bombay", type: "College", desc: "Premier engineering institute." },
    { title: "IIM Ahmedabad", type: "College", desc: "Top MBA college in India." },
    { title: "AIIMS Delhi", type: "College", desc: "India's best medical college." },
    { title: "Full Stack Roadmap", type: "Roadmap", desc: "Step-by-step guide for web dev." },
    { title: "Data Science Roadmap", type: "Roadmap", desc: "Master DS in 6 months." },
    { title: "React Internship", type: "Internship", desc: "Work with React projects." },
    { title: "Cybersecurity Workshop", type: "Workshop", desc: "Live hacking demos & training." },
  ];

  globalSearchInput.addEventListener('input', () => {
    const query = globalSearchInput.value.toLowerCase();
    globalResults.innerHTML = '';

    const filtered = allData.filter(item => 
      item.title.toLowerCase().includes(query) || 
      item.type.toLowerCase().includes(query)
    );

    if (filtered.length === 0 && query !== '') {
      globalResults.innerHTML = `<p class="no-results">No results found 😕</p>`;
    } else {
      filtered.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `<h3>${item.title}</h3><p>${item.desc}</p><span class="tag">${item.type}</span>`;
        globalResults.appendChild(card);
      });
    }
  });
}
