import { initUI } from "./ui-manager.js";
import { resources, theologyGuides } from "./data.js";
import { toggleFavorite, isFavorite, getFavorites } from "./storage.js";

const app = {
    init: () => {
        // Navigation system
        const navMap = {
            "nav-accueil": "view-accueil",
            "nav-repertoire": "view-repertoire",
            "nav-theologie": "view-theologie",
            "nav-favoris": "view-favoris"
        };
        Object.keys(navMap).forEach(id => {
            document.getElementById(id).addEventListener("click", () => {
                document.querySelectorAll(".page").forEach(p => p.style.display = "none");
                document.getElementById(navMap[id]).style.display = "block";
                document.querySelector(".nav-links").classList.remove("active");
            });
        });

        // Mobile Menu
        document.querySelector(".menu-toggle").addEventListener("click", () => {
            document.querySelector(".nav-links").classList.toggle("active");
        });

        // Offline status
        const updateOnlineStatus = () => {
            const status = document.getElementById("offline-status");
            if (status) status.style.display = navigator.onLine ? "none" : "block";
        };
        window.addEventListener("online", updateOnlineStatus);
        window.addEventListener("offline", updateOnlineStatus);
        updateOnlineStatus();

        // Filtering
        document.getElementById("filter-music").addEventListener("click", () => app.filter("Musique"));
        document.getElementById("filter-art").addEventListener("click", () => app.filter("Art Visuel"));
        document.getElementById("search-input").addEventListener("input", (e) => app.search(e.target.value));

        // Actions
        document.addEventListener("click", (e) => {
            if (e.target.id === "btn-fav-toggle") app.toggleFav();
            if (e.target.id === "btn-share-wa") app.share();
        });

        initUI();
        app.renderTheology();
        app.renderFavorites();
    },

    showDetail: (id) => {
        const res = resources.find(r => r.id === id);
        if (!res) return;
        
        const detailView = document.getElementById("resource-detail");
        detailView.style.display = "block";
        detailView.innerHTML = `
            <button onclick="document.getElementById('resource-detail').style.display='none'">Fermer</button>
            <h3>${res.title}</h3>
            <p>${res.description}</p>
            <button id="btn-fav-toggle">${isFavorite(id) ? "Retirer des favoris" : "Ajouter aux favoris"}</button>
            <button id="btn-share-wa">Partager sur WhatsApp</button>
        `;
        
        document.getElementById("btn-fav-toggle").onclick = () => {
            toggleFavorite(id);
            app.showDetail(id);
            app.renderFavorites();
        };

        document.getElementById("btn-share-wa").onclick = () => {
            const text = encodeURIComponent(`Découvrez ${res.title} sur CultureGospel`);
            window.open(`https://wa.me/?text=${text}`, "_blank");
        };
    },

    renderTheology: () => {
        const container = document.getElementById("guide-content");
        container.innerHTML = theologyGuides.map(g => `
            <div>
                <h4>${g.title}</h4>
                <p>${g.content}</p>
            </div>
        `).join("");
    },

    renderFavorites: () => {
        const container = document.getElementById("list-favoris");
        const favIds = getFavorites();
        const favs = resources.filter(r => favIds.includes(r.id));
        container.innerHTML = favs.map(r => `<li>${r.title}</li>`).join("");
    },

    filter: (category) => {
        const list = document.getElementById("list-container");
        const filtered = resources.filter(r => r.category === category);
        list.innerHTML = filtered.map(r => `<li onclick="app.showDetail('${r.id}')">${r.title}</li>`).join("");
    },

    search: (query) => {
        const list = document.getElementById("list-container");
        const filtered = resources.filter(r => r.title.toLowerCase().includes(query.toLowerCase()));
        list.innerHTML = filtered.map(r => `<li onclick="app.showDetail('${r.id}')">${r.title}</li>`).join("");
    }
};

window.app = app;
document.addEventListener("DOMContentLoaded", app.init);
