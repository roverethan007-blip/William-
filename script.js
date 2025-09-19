function showWarning() {
  document.getElementById("warningPopup").style.display = "flex";
}

function closePopup() {
  document.getElementById("warningPopup").style.display = "none";
}

function scrollToSection(id) {
  const section = document.getElementById(id);
  section.scrollIntoView({ behavior: 'smooth' });
}