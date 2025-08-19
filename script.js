// === Navbar Active Link Highlight ===
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav .right ul li a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - sectionHeight / 3) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// === Scroll Animation for Sections ===
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document.querySelectorAll("section").forEach(sec => observer.observe(sec));

// === Skill Bar Animation ===
const skillBars = document.querySelectorAll(".progress");

window.addEventListener("scroll", () => {
  skillBars.forEach(bar => {
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      bar.style.width = bar.dataset.progress;
    }
  });
});

// === Dark / Light Theme Toggle ===
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  
  if (document.body.classList.contains("light-theme")) {
    themeToggle.textContent = "☀️ Light";
  } else {
    themeToggle.textContent = "🌙 Dark";
  }
});

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('nav .right ul');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});

// Auto close menu on link click (mobile)
document.querySelectorAll('nav .right ul li a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('show');
  });
});
