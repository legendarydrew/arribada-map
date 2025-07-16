const videoContainer = document.getElementById("video");
const videoFrameContainer = document.getElementById("video-frame");
const videoInfoContainer = document.getElementById("video-info");
const restButton = document.getElementById("rest-button");

const ships = [
  // Provided by ChatGPT.
  {
    name: "Ship 1",
    coords: [31.5085, -55.9213],
    speed: 4.8,
    video: "https://youtube.com/embed/qxBq4GNsqx0",
  }, // Central North Atlantic
  {
    name: "Ship 2",
    coords: [14.6019, -39.2294],
    speed: 8.5,
    video: "https://youtube.com/embed/NBSEs9tysOY",
  }, // Eastern Tropical Atlantic
  {
    name: "Ship 3",
    coords: [45.1022, -30.5511],
    speed: 18.2,
    video: "https://youtube.com/embed/amqgW1rlIJA",
  }, // Northeast of Azores
  {
    name: "Ship 4",
    coords: [6.2048, -20.4472],
    speed: 21.2,
    video: "https://youtube.com/embed/8bbHPdqH_zA",
  }, // Equatorial Atlantic
  {
    name: "Ship 5",
    coords: [-23.5822, -14.8821],
    speed: 19.8,
    video: "https://youtube.com/embed/SEZuvatkCbM",
  }, // Mid-South Atlantic
  {
    name: "Ship 6",
    coords: [35.2214, -42.3148],
    speed: 23.7,
    video: "https://youtube.com/embed/yxKQlV3FuTo",
  }, // North Atlantic Drift zone
  {
    name: "Ship 7",
    coords: [0.5241, -35.1189],
    speed: 16.4,
    video: "https://youtube.com/embed/lOJgW9B5UhQ",
  }, // Right on the equator
  {
    name: "Ship 8",
    coords: [-12.9194, -34.7761],
    speed: 15.2,
    video: "https://youtube.com/embed/7rVyT-BgcWk",
  }, // South of the equator, central Atlantic
  {
    name: "Ship 9",
    coords: [21.7649, -47.0002],
    speed: 17.7,
    video: "https://youtube.com/embed/-nMqTtrDMeo",
  }, // Western Tropical Atlantic
  {
    name: "Ship 10",
    coords: [39.2991, -21.4022],
    speed: 20.3,
    video: "https://youtube.com/embed/siPm02MRFrU",
  }, // Closer to the Azores
];

function createMap(ships) {
  // Use a random ship's coordinates as the initial focal point.
  const startingCoordinate =
    ships[Math.floor(Math.random() * ships.length)].coords;
  const map = L.map("map", { minZoom: 3, maxZoom: 10 }).setView(
    startingCoordinate,
    3
  );

  // Use OpenStreetMap's tile layer.
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);

  // Defining a custom icon to use for markers.
  const shipIcon = L.icon({
    iconUrl: "./ship.png", // https://www.flaticon.com/free-icons/boat
    iconSize: [24, 24], // size of the icon
    iconAnchor: [12, 24], // point of the icon which will correspond to marker's location
    popupAnchor: [0, -24], // point from which the popup should open relative to the iconAnchor
  });

  // Add markers representing ships to the map.
  ships.map((ship, i) =>
    L.marker(ship.coords, { icon: shipIcon })
      .addTo(map)
      .bindPopup(shipPopupContent(i))
  );
}

/**
 * Returns the popup content to display for the specified ship, as HTML.
 */
function shipPopupContent(shipIndex) {
  const ship = ships[shipIndex];
  return (
    `<b>${ship.name}</b><br>` +
    `<small>Current speed: ${ship.speed} knots</small><br>` +
    `<button class="btn btn-sm btn-info mt-2" onclick="playVideo(${shipIndex})">Play video</button>`
  );
}

/**
 * Play the video for the respective ship.
 */
function playVideo(shipIndex) {
  const ship = ships[shipIndex];

  if (videoContainer) {
    // Show the video container.
    videoContainer.classList.add("visible");

    // Update the information.
    videoInfoContainer.innerHTML = ship.name;

    // Embed a YouTube video.
    const playerFrame = document.createElement("IFRAME");
    playerFrame.setAttribute("allowFullScreen", "");
    playerFrame.setAttribute("frameborder", 0);
    playerFrame.src = `${ship.video}?autoplay=1`;

    videoFrameContainer.replaceChildren(playerFrame);
  }
}

/**
 * Hide the video container, removing the embedded video.
 */
function closeVideo() {
  videoContainer.classList.remove("visible");
  videoFrameContainer.replaceChildren();
}

/**
 * A function for demonstrating an API request.
 */
function makeRESTRequest() {
  restButton.setAttribute('disabled', ""); 
  fetch("https://jsonplaceholder.typicode.com/todos/" + (Math.floor(Math.random() * 100) + 1))
    .then((response) => response.json())
    .then((json) => {
      alert(`Today's codeword: ${json.title}`);
      restButton.removeAttribute("disabled");
    });
}

// Begin!
(() => createMap(ships))();
