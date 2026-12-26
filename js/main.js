(function () {
  const themeBtn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    if (themeBtn) themeBtn.textContent = "Light Mode";
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      const isDark = document.body.classList.contains("dark");
      localStorage.setItem("theme", isDark ? "dark" : "light");
      themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
    });
  }

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  }

  const searchInput = document.getElementById("courseSearch");
  const courses = document.querySelectorAll(".course-item");
  if (searchInput && courses.length) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      courses.forEach((item) => {
        const match = item.dataset.title.toLowerCase().includes(q);
        item.style.display = match ? "" : "none";
      });
    });
  }

  const seatCountEl = document.getElementById("seatCount");
  const savedSeats = JSON.parse(localStorage.getItem("savedSeats") || "[]");
  if (seatCountEl) seatCountEl.textContent = String(savedSeats.length);

  document.querySelectorAll(".enroll-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const course = btn.dataset.course;
      const list = JSON.parse(localStorage.getItem("savedSeats") || "[]");
      list.push(course);
      localStorage.setItem("savedSeats", JSON.stringify(list));
      if (seatCountEl) seatCountEl.textContent = String(list.length);
    });
  });

  const tabPanel = document.getElementById("tabPanel");
  const tabContent = {
    frontend: "Focus on HTML5, CSS Grid/Flexbox, DOM events, and responsive testing.",
    git: "Focus on staging, clean commit history, public GitHub repos, and GitHub Pages."
  };
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (tabPanel) tabPanel.textContent = tabContent[btn.dataset.tab] || "";
    });
  });

  const faqQ = document.querySelector(".faq-q");
  const faqA = document.querySelector(".faq-a");
  if (faqQ && faqA) {
    faqQ.addEventListener("click", () => {
      faqA.hidden = !faqA.hidden;
    });
  }

  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("fullName");
      const email = document.getElementById("email");
      const message = document.getElementById("message");
      const nameErr = document.getElementById("nameError");
      const emailErr = document.getElementById("emailError");
      const msgErr = document.getElementById("messageError");
      const success = document.getElementById("formSuccess");

      let valid = true;
      nameErr.textContent = "";
      emailErr.textContent = "";
      msgErr.textContent = "";
      success.hidden = true;

      if (!name.value.trim()) {
        nameErr.textContent = "Full name is required.";
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        emailErr.textContent = "Enter a valid email address.";
        valid = false;
      }
      if (!message.value.trim()) {
        msgErr.textContent = "Message is required.";
        valid = false;
      }

      if (valid) {
        success.hidden = false;
        form.reset();
      }
    });
  }
})();
