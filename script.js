const ships = [
  // Provided by ChatGPT.
  { name: "Ship 1", coords: [31.5085, -55.9213], speed: 4.8 }, // Central North Atlantic
  { name: "Ship 2", coords: [14.6019, -39.2294], speed: 8.5 }, // Eastern Tropical Atlantic
  { name: "Ship 3", coords: [45.1022, -30.5511], speed: 18.2 }, // Northeast of Azores
  { name: "Ship 4", coords: [6.2048, -20.4472], speed: 21.2 }, // Equatorial Atlantic
  { name: "Ship 5", coords: [-23.5822, -14.8821], speed: 19.8 }, // Mid-South Atlantic
  { name: "Ship 6", coords: [35.2214, -42.3148], speed: 23.7 }, // North Atlantic Drift zone
  { name: "Ship 7", coords: [0.5241, -35.1189], speed: 16.4 }, // Right on the equator
  { name: "Ship 8", coords: [-12.9194, -34.7761], speed: 15.2 }, // South of the equator, central Atlantic
  { name: "Ship 9", coords: [21.7649, -47.0002], speed: 17.7 }, // Western Tropical Atlantic
  { name: "Ship 10", coords: [39.2991, -21.4022], speed: 20.3 }, // Closer to the Azores
];

// Create the map.
const startingCoordinate =
  (ships[Math.floor(Math.random() * ships.length)]).coords;
const map = L.map("map").setView(startingCoordinate, 3);

// Use OpenStreetMap's tile layer.
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

// Add markers to the map.

const shipIcon = L.icon({
    iconUrl: './ship.png',  // https://www.flaticon.com/free-icons/boat
    iconSize:     [24, 24], // size of the icon
    iconAnchor:   [12, 24], // point of the icon which will correspond to marker's location
    popupAnchor:  [0, -24] // point from which the popup should open relative to the iconAnchor
});

function shipPopupContent(ship) {
  return `<b>${ship.name}</b><br><small>Current speed: ${ship.speed} knots</small>`;
}

const shipMarkers = ships.map((ship) => L.marker(ship.coords, {icon: shipIcon}).addTo(map).bindPopup(shipPopupContent(ship)));
