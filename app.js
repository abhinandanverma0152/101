// app.js (frontend scoring & result)
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('assessment');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      // collect scores (parseInt or 0)
      const q1 = parseInt(document.querySelector('input[name="q1"]:checked')?.value || 0);
      const q2 = parseInt(document.querySelector('input[name="q2"]:checked')?.value || 0);
      const q3 = parseInt(document.querySelector('input[name="q3"]:checked')?.value || 0);
      // simple scoring logic -> choose dominant area
      const devScore = q1;
      const mgmtScore = q2;
      const designScore = q3;
      let career = 'General';
      if (devScore >= mgmtScore && devScore >= designScore) career = 'Software Developer';
      else if (mgmtScore >= devScore && mgmtScore >= designScore) career = 'Product / Management';
      else career = 'Designer / Creative';

      // store result & redirect to result page
      localStorage.setItem('pf_result', JSON.stringify({ career, devScore, mgmtScore, designScore }));
      window.location.href = 'result.html';
    });
  }

  if (window.location.pathname.endsWith('result.html')) {
    const data = JSON.parse(localStorage.getItem('pf_result') || '{}');
    if (!data.career) {
      document.getElementById('jobTitle').innerText = 'No data — take the test';
      document.getElementById('summary').innerText = '';
      return;
    }
    document.getElementById('jobTitle').innerText = data.career;
    document.getElementById('summary').innerText = `Based on answers, best fit: ${data.career}. (Demo scoring)`;

    const roadmaps = {
      'Software Developer': ['Learn DSA & Programming', 'Build Web Projects', 'Apply for Internships'],
      'Product / Management': ['Communication & Basics', 'PM Courses / Case Studies', 'Internship in Ops/PM'],
      'Designer / Creative': ['Learn Figma/Photoshop', 'Design a Portfolio', 'Freelance / Internship']
    };
    const list = document.getElementById('roadmapList');
    (roadmaps[data.career] || ['Explore more']).forEach(step => {
      const li = document.createElement('li'); li.textContent = step; list.appendChild(li);
    });
  }
});
// app.js
const careerData = {
  technology: {
    title: "Technology & IT",
    summary: "You are suited for IT, programming, and tech roles.",
    roadmap: [
      "Learn programming basics",
      "Understand Data Structures & Algorithms",
      "Build small projects",
      "Apply for internships"
    ]
  },
  commerce: {
    title: "Business & Commerce",
    summary: "You are suited for finance, business management, and commerce roles.",
    roadmap: [
      "Learn basic accounting & economics",
      "Understand marketing & management",
      "Do internships in companies",
      "Prepare for higher studies or certifications"
    ]
  },
  arts: {
    title: "Creative & Arts",
    summary: "You are suited for design, creative writing, or arts-related fields.",
    roadmap: [
      "Enhance your creative skills",
      "Work on personal projects",
      "Participate in competitions & exhibitions",
      "Look for internships in creative agencies"
    ]
  },
  science: {
    title: "Science & Research",
    summary: "You are suited for research, lab work, or science-related careers.",
    roadmap: [
      "Strengthen your core science knowledge",
      "Work on experiments & projects",
      "Apply for research internships",
      "Consider higher studies in your field"
    ]
  }
};

// Get career from localStorage (set by quiz.js/script.js)
const field = localStorage.getItem("careerResult") || "technology"; // default if none

// Fill the HTML dynamically
document.getElementById("jobTitle").textContent = careerData[field].title;
document.getElementById("summary").textContent = careerData[field].summary;

const roadmapList = document.getElementById("roadmapList");
careerData[field].roadmap.forEach(step => {
  const li = document.createElement("li");
  li.textContent = step;
  roadmapList.appendChild(li);
});
