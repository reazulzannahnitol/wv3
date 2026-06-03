async function loadComponent(id, file) {
  const element = document.getElementById(id);

  if (!element) return;

  const response = await fetch(file);
  const html = await response.text();

  element.innerHTML = html;
}

loadComponent("topbar", "topbar.html");
loadComponent("navbar", "navbar.html");
loadComponent("footer", "footer.html");