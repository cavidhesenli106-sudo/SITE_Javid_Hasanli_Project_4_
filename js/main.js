// Shared layout: navbar + footer are injected so every page stays consistent.
const REPO_URL = "https://github.com/cavidhesenli106-sudo/SITE_Javid_Hasanli_Project_4_";
const PAGES = [["index.html","Home"],["about.html","About"],["projects.html","Projects"],["game.html","Play Resume 🏀"]];
const GH_ICON = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';

function buildHeader(){
  const here = location.pathname.split("/").pop() || "index.html";
  const links = PAGES.map(([href,label]) => `<li><a href="${href}" class="${href===here?"active":""}">${label}</a></li>`).join("");
  document.querySelector("header").innerHTML = `
  <nav class="container">
    <a class="logo" href="index.html">Javid<span>.</span>Hasanli</a>
    <ul class="nav-links" id="navLinks">${links}
      <li><button class="icon-btn" id="themeBtn" title="Toggle theme">🌓</button></li>
    </ul>
    <button class="icon-btn menu-toggle" id="menuBtn" aria-label="Menu">☰</button>
  </nav>`;
  document.getElementById("menuBtn").onclick = () => document.getElementById("navLinks").classList.toggle("open");
  document.getElementById("themeBtn").onclick = () => {
    document.body.classList.toggle("light");
    try { localStorage.setItem("theme", document.body.classList.contains("light") ? "light" : "dark"); } catch (e) {}
  };
}

function buildFooter(){
  document.querySelector("footer").innerHTML = `
    <div class="socials">
      <a href="${REPO_URL}" target="_blank" rel="noopener" title="Source code on GitHub">${GH_ICON}</a>
    </div>
    <p>© ${new Date().getFullYear()} Javid Hasanli · SITE 1101 · ADA University</p>`;
}

function initLightbox(){
  const imgs = document.querySelectorAll(".gallery img");
  if(!imgs.length) return;
  const box = document.createElement("div");
  box.className = "lightbox"; box.innerHTML = "<img alt=''>";
  document.body.appendChild(box);
  imgs.forEach(img => img.onclick = () => { box.firstChild.src = img.src; box.classList.add("open"); });
  box.onclick = () => box.classList.remove("open");
}

try { if (localStorage.getItem("theme") === "light") document.body.classList.add("light"); } catch (e) {}
buildHeader(); buildFooter(); initLightbox();
