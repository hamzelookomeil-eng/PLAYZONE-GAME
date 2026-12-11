// منوی کناری PLAYZONE
const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

function openMenu() {
    if (sidebar) sidebar.classList.add("active");
    if (overlay) overlay.classList.add("active");
}

function closeMenu() {
    if (sidebar) sidebar.classList.remove("active");
    if (overlay) overlay.classList.remove("active");
}

if (menuBtn) menuBtn.addEventListener("click", openMenu);
if (closeBtn) closeBtn.addEventListener("click", closeMenu);
if (overlay) overlay.addEventListener("click", closeMenu);

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") closeMenu();
});

const sidebarLinks = document.querySelectorAll(".sidebar-link");
sidebarLinks.forEach(function(link) {
    link.addEventListener("click", closeMenu);
});
