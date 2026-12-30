import { initNavigation } from "./components/navigation.js";
import { createProjectCard } from "./components/project-card.js";
import { renderContactLinks } from "./components/contact-links.js";

const profile = {
  name: "Madhumita Mondal",
  role: "Graphic Designer",
  phoneDisplay: "+916291796884",
  phoneHref: "tel:+916291796884",
  email: "mondalmadhu1999@gmail.com",
  location: "C3 Gokul Bhawan, 55 Bholanath Nath Street, Baranagar, Kolkata-36",
  // Placeholder only. The CV does not include a LinkedIn profile URL.
  // Replace linkedinUrl with the real profile URL when it is available.
  linkedinUrl: "https://www.linkedin.com/in/your-linkedin-username/",
  linkedinIsPlaceholder: true
};

const projects = [
  {
    title: "Graphic Design",
    descriptor: "Logos, posters, brochures, business cards and social media designs.",
    iconClass: "fa-solid fa-palette",
    platform: "Behance",
    number: "01",
    url: "https://www.behance.net/gallery/259499383/Graphics-Design"
  },
  {
    title: "Branding",
    descriptor: "Branding and visual identity designs.",
    iconClass: "fa-solid fa-swatchbook",
    platform: "Behance",
    number: "02",
    url: "https://www.behance.net/gallery/258678025/Branding"
  },
  {
    title: "3D",
    descriptor: "3D modeling work.",
    iconClass: "fa-solid fa-cube",
    platform: "Behance",
    number: "03",
    url: "https://www.behance.net/gallery/259499521/3D-Modeling"
  },
  {
    title: "Motion Graphics",
    descriptor: "Motion graphics and animated visual stories.",
    iconClass: "fa-solid fa-film",
    platform: "YouTube",
    number: "04",
    url: "https://youtube.com/@madhumitamondal3916?si=aAzoiL9CZqC22yQn"
  },
];

function renderProjects(grid) {
  if (!grid) {
    return;
  }

  const fragment = document.createDocumentFragment();

  projects.forEach((project) => {
    const column = document.createElement("div");
    column.className = "col-12 col-sm-6 col-lg-3";
    column.append(createProjectCard(project));
    fragment.append(column);
  });

  grid.append(fragment);
}

function setFooterYear() {
  const year = document.querySelector("[data-year]");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
}

initNavigation(
  document.querySelector("[data-nav-toggle]"),
  document.querySelector("[data-nav]")
);
renderProjects(document.querySelector("[data-project-grid]"));
renderContactLinks(document.querySelector("[data-contact-links]"), profile);
setFooterYear();
