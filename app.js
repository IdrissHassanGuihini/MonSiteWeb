
// // 📍 Coordonnées approximatives de Klemat, N'Djamena
// const klemat = [12.1067, 15.0444];

// // Créer la carte centrée sur Klemat
// const map = L.map('map').setView(klemat, 15);

// // Charger les tuiles OpenStreetMap
// L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
//   attribution: '&copy; OpenStreetMap contributors'
// }).addTo(map);

// // Ajouter un marqueur pour la boutique
// const marker = L.marker(klemat).addTo(map);

// // Ajouter un popup personnalisé
// marker.bindPopup(`
//   <h3>🛍️ Boutique Klemat</h3>
//   <p><b>Produits :</b></p>
//   <ul>
//     <li>🌸 Parfums</li>
//     <li>⌚ Montres</li>
//     <li>📿 Bracelets</li>
//     <li>💍 Bagues</li>
//   </ul>
//   <p>Bienvenue dans notre boutique à N'Djamena !</p>
// `).openPopup();



// 📍 Coordonnées approximatives de Klemat, N'Djamena
const klemat = [12.1067, 15.0444];

// Créer la carte centrée sur Klemat
const map = L.map('map').setView(klemat, 15);

// Charger les tuiles OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Définir une icône personnalisée (ici un sac de shopping 🛍️)
const boutiqueIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/3523/3523887.png", // Icône sac shopping
  iconSize: [38, 38], // Taille de l'icône
  iconAnchor: [19, 38], // Point de l'icône qui correspond à la position
  popupAnchor: [0, -38] // Position du popup par rapport à l'icône
});

// Ajouter un marqueur avec l’icône personnalisée
const marker = L.marker(klemat, { icon: boutiqueIcon }).addTo(map);

// Ajouter un popup avec lien Google Maps
marker.bindPopup(`
  <h3>🛍️ Boutique Klemat</h3>
  <p><b>Produits :</b></p>
  <ul>
    <li>🌸 Parfums</li>
    <li>⌚ Montres</li>
    <li>📿 Bracelets</li>
    <li>💍 Bagues</li>
  </ul>
  <p>Bienvenue dans notre boutique à N'Djamena !</p>
  <p>
    <a href="https://www.google.com/maps?q=12.1067,15.0444" target="_blank" style="color:blue; text-decoration:underline;">
      📍 Ouvrir dans Google Maps
    </a>
  </p>
`).openPopup();
