import { resources, theologyGuides } from "./data.js";
import { getFavorites, toggleFavorite, isFavorite } from "./storage.js";

export const initUI = () => {
    // Render List
    const renderList = (filter = null) => {
        const container = document.getElementById("list-container");
        container.innerHTML = "";
        const filtered = filter ? resources.filter(r => r.category === filter) : resources;
        
        filtered.forEach(r => {
            const li = document.createElement("li");
            li.innerHTML = `${r.title} - ${r.category} <button onclick="window.app.showDetail(${r.id})">Voir</button>`;
            container.appendChild(li);
        });
    };

    // Filters
    document.getElementById("filter-music").addEventListener("click", () => renderList("Musique"));
    document.getElementById("filter-art").addEventListener("click", () => renderList("Art Visuel"));
    
    // Search
    document.getElementById("search-input").addEventListener("input", (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = resources.filter(r => r.title.toLowerCase().includes(term));
        const container = document.getElementById("list-container");
        container.innerHTML = "";
        filtered.forEach(r => {
            const li = document.createElement("li");
            li.innerHTML = `${r.title} <button onclick="window.app.showDetail(${r.id})">Voir</button>`;
            container.appendChild(li);
        });
    });

    renderList();
};
