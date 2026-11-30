export const getFavorites = () => {
    try {
        return JSON.parse(localStorage.getItem("favorites") || "[]");
    } catch (e) {
        return [];
    }
};

export const toggleFavorite = (id) => {
    let favs = getFavorites();
    if (favs.includes(id)) {
        favs = favs.filter(f => f !== id);
    } else {
        favs.push(id);
    }
    localStorage.setItem("favorites", JSON.stringify(favs));
    return favs;
};

export const isFavorite = (id) => {
    return getFavorites().includes(id);
};
