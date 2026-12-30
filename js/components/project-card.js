function isNavigableUrl(url) {
  return typeof url === "string" && /^https?:\/\//.test(url);
}

function createText(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

export function createProjectCard(project) {
  const article = document.createElement("article");
  article.className = "project-card";

  const media = document.createElement("div");
  media.className = "project-card__media";

  const platform = createText("span", "project-card__platform", project.platform);
  const mediaIcon = document.createElement("i");
  mediaIcon.className = project.iconClass;
  mediaIcon.setAttribute("aria-hidden", "true");

  const number = createText("span", "project-card__number", project.number);
  number.setAttribute("aria-hidden", "true");
  media.append(platform, mediaIcon, number);

  const body = document.createElement("div");
  body.className = "project-card__body";

  const title = document.createElement("h3");
  title.className = "project-card__title";

  title.textContent = project.title;

  body.append(
    title,
    createText("p", "project-card__text", project.descriptor)
  );

  // "#" means this category has no published URL yet, so the card must not navigate.
  if (isNavigableUrl(project.url)) {
    const link = document.createElement("a");
    link.className = "project-card__link";
    link.href = project.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `View ${project.title} Portfolio`;

    const externalIcon = document.createElement("i");
    externalIcon.className = "fa-solid fa-arrow-up-right-from-square";
    externalIcon.setAttribute("aria-hidden", "true");
    link.append(externalIcon);
    body.append(link);
  } else {
    body.append(createText(
      "p",
      "project-card__note",
      "No project link has been added yet."
    ));
  }

  article.append(media, body);
  return article;
}
