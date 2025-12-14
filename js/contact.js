"use strict"
document.addEventListener('DOMContentLoaded', () => {

    const LOGO_URL = '/assests/images/logo/ChatGPT Image Nov 12, 2025, 06_45_37 PM.png'; 
    const DEFAULT_CENTER = [51.2194, 4.4025];
    const DEFAULT_ZOOM = 9; 

    // 1. DEFINIEER JE AANGEPASTE LOGO ICON
    const customIcon = L.icon({
        iconUrl: LOGO_URL,
        iconSize: [60, 60],        
        iconAnchor: [30, 60],      
        popupAnchor: [0, -60],     
        className: 'logo-icon'     
    });

    try {
        const map = L.map('map').setView(DEFAULT_CENTER, DEFAULT_ZOOM); 

        // Voeg de tegel-laag (de basiskaart) toe
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        // 3. DEFINIEER JE FICTIEVE LOCATIES
        const locations = [
            { 
                lat: 51.2194, // Locatie 1: Antwerpen
                lon: 4.4025,
                name: "RepliWear Flagship Store Antwerpen",
                popup: "Onze hoofdwinkel in het centrum."
            },
            {
                lat: 50.8503, // Locatie 2: Brussel
                lon: 4.3517,
                name: "RepliWear Pop-up Store Brussel",
                popup: "Tijdelijke pop-up met limited edition collecties."
            }
        ];

        // 4. VOEG DE MARKERS TOE EN CENTRER DE KAART
        const markers = [];

        locations.forEach(loc => {
            const marker = L.marker([loc.lat, loc.lon], { icon: customIcon }).addTo(map);
            
            marker.bindPopup(`<b>${loc.name}</b><br>${loc.popup}`);
            markers.push(marker);
        });

        // Centreer de kaart zodat alle markers in beeld zijn
        if (markers.length > 0) {
            const group = new L.featureGroup(markers);
            map.fitBounds(group.getBounds().pad(0.5)); 
        }

    } catch (error) {
        console.error("Leaflet kaart kon niet worden geladen. Controleer de HTML ID en Leaflet links.", error);
        document.getElementById('map').innerHTML = '<p style="color: red;">Fout bij het laden van de kaart. Controleer console voor details.</p>';
    }
});