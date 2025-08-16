let links = JSON.parse(localStorage.getItem("links")) || [];
let currentIndex = 0;

const linkInput = document.getElementById("linkInput");
const saveLinksBtn = document.getElementById("saveLinks");
const linksUl = document.getElementById("linksUl");
const viewer = document.getElementById("viewer");
const iframeDisplay = document.getElementById("iframeDisplay");
const nextLinkBtn = document.getElementById("nextLink");
const closeViewerBtn = document.getElementById("closeViewer");

function renderLinks() {
  linksUl.innerHTML = "";
  links.forEach((link, index) => {
    let li = document.createElement("li");
    li.className = link.done ? "done" : "";
    li.innerHTML = `
      <span>${link.url}</span>
      <button onclick="openLink(${index})">Open</button>
    `;
    linksUl.appendChild(li);
  });
  
  // Apply mobile/desktop styles
  applyDeviceStyles();
}

function saveLinks() {
  let newLinks = linkInput.value.split("\n").map(l => l.trim()).filter(l => l);
  newLinks.forEach(l => links.push({ url: l, done: false }));
  localStorage.setItem("links", JSON.stringify(links));
  linkInput.value = "";
  renderLinks();
}

function openLink(index) {
  currentIndex = index;
  iframeDisplay.src = links[index].url;
  viewer.classList.remove("hidden");
}

function nextLink() {
  links[currentIndex].done = true;
  currentIndex++;
  if (currentIndex < links.length) {
    iframeDisplay.src = links[currentIndex].url;
  } else {
    alert("All links completed!");
    viewer.classList.add("hidden");
  }
  localStorage.setItem("links", JSON.stringify(links));
  renderLinks();
}

function removeAllLinks() {
  localStorage.removeItem("links");
  links = [];
  renderLinks();
}

// ✅ Added function to adjust iframe for desktop/mobile
function applyDeviceStyles() {
  if (window.innerWidth <= 768) {
    // Mobile view
    iframeDisplay.style.minWidth = "100%";
    iframeDisplay.style.minHeight = "500px";
  } else {
    // Desktop view
    iframeDisplay.style.minWidth = "1024px";
    iframeDisplay.style.minHeight = "600px";
  }
}

saveLinksBtn.addEventListener("click", saveLinks);
nextLinkBtn.addEventListener("click", nextLink);
closeViewerBtn.addEventListener("click", () => viewer.classList.add("hidden"));

window.addEventListener("resize", applyDeviceStyles);

// Initial render
renderLinks();