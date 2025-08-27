
/**
 * arribada-map
 * Originally written by Drew Maughan (2025).
 */
const videoContainer = document.getElementById("video");
const videoFrameContainer = document.getElementById("video-frame");
const videoInfoContainer = document.getElementById("video-info");
const restButton = document.getElementById("rest-button");

const vesselData = [
  // Coordinates provided by ChatGPT.
  // Videos are from my YouTube channel: https://youtube.com/@silentmodetv
  {
    id: "ship-1",
    name: "Ship 1",
    coords: [31.5085, -55.9213],
    speed: 4.8,
    video: "https://youtube.com/embed/qxBq4GNsqx0",
  }, // Central North Atlantic
  {
    id: "ship-2",
    name: "Ship 2",
    coords: [14.6019, -39.2294],
    speed: 8.5,
    video: "https://youtube.com/embed/NBSEs9tysOY",
  }, // Eastern Tropical Atlantic
  {
    id: "ship-3",
    name: "Ship 3",
    coords: [45.1022, -30.5511],
    speed: 18.2,
    video: "https://youtube.com/embed/amqgW1rlIJA",
  }, // Northeast of Azores
  {
    id: "ship-4",
    name: "Ship 4",
    coords: [6.2048, -20.4472],
    speed: 21.2,
    video: "https://youtube.com/embed/8bbHPdqH_zA",
  }, // Equatorial Atlantic
  {
    id: "ship-5",
    name: "Ship 5",
    coords: [-23.5822, -14.8821],
    speed: 19.8,
    video: "https://youtube.com/embed/SEZuvatkCbM",
  }, // Mid-South Atlantic
  {
    id: "ship-6",
    name: "Ship 6",
    coords: [35.2214, -42.3148],
    speed: 23.7,
    video: "https://youtube.com/embed/yxKQlV3FuTo",
  }, // North Atlantic Drift zone
  {
    id: "ship-7",
    name: "Ship 7",
    coords: [0.5241, -35.1189],
    speed: 16.4,
    video: "https://youtube.com/embed/lOJgW9B5UhQ",
  }, // Right on the equator
  {
    id: "ship-8",
    name: "Ship 8",
    coords: [-12.9194, -34.7761],
    speed: 15.2,
    video: "https://youtube.com/embed/7rVyT-BgcWk",
  }, // South of the equator, central Atlantic
  {
    id: "ship-9",
    name: "Ship 9",
    coords: [21.7649, -47.0002],
    speed: 17.7,
    video: "https://youtube.com/embed/-nMqTtrDMeo",
  }, // Western Tropical Atlantic
  {
    id: "ship-10",
    name: "Ship 10",
    coords: [39.2991, -21.4022],
    speed: 20.3,
    video: "https://youtube.com/embed/siPm02MRFrU",
  }, // Closer to the Azores
];

let vessels = [];

function createMap(vesselData) {
  // Use a random vessel's coordinates as the initial focal point.
  const startingCoordinate =
    vesselData[Math.floor(Math.random() * vesselData.length)].coords;
  const map = L.map("map", { minZoom: 3, maxZoom: 10 }).setView(
    startingCoordinate,
    3
  );

  // Use OpenStreetMap's tile layer.
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);

  createVesselMarkers(map, vesselData);
}

function createVesselMarkers(map, vesselData) {
  // Defining a custom icon to use for markers.
  const vesselIcon = L.icon({
    iconUrl: "./ship.png", // https://www.flaticon.com/free-icons/boat
    iconSize: [24, 24], // size of the icon
    iconAnchor: [12, 24], // point of the icon which will correspond to marker's location
    popupAnchor: [0, -24], // point from which the popup should open relative to the iconAnchor
  });

  // Add markers representing vessels to the map.
  vesselData.forEach((vessel) => {
    vessels[vessel.id] = {
      ...vessel,
      marker: L.marker(vessel.coords, { icon: vesselIcon })
        .addTo(map)
        .bindPopup(vesselPopupContent(vessel)),
    };
  });
}

/**
 * A demonstration of how existing markers can be updated.
 */
function updateVesselPositions() {
  const vesselIds = Object.keys(vessels);
  vesselIds.forEach((vesselId) => {
    const vessel = vessels[vesselId];
    // Update vessel coordinates.
    vessel.coords[0] += Math.random() * 0.4 - 0.2;
    vessel.coords[1] += Math.random() * 0.4 - 0.2;

    // Update the marker.
    vessel.marker.setLatLng({
      lat: vessel.coords[0],
      lng: vessel.coords[1],
    });
  });
}

/**
 * Returns the popup content to display for the specified vessel, as HTML.
 */
function vesselPopupContent(vessel) {
  return vessel ? (
    `<b>${vessel.name}</b><br>` +
    `<small>Current speed: ${vessel.speed} knots</small><br>` +
    `<button class="btn btn-sm btn-info mt-2" onclick="playVesselVideo('${vessel.id}')">Play video</button>`
  ) : '<p>Invalid vessel ID.</p>';
}

/**
 * Play the video for the respective vessel.
 */
function playVesselVideo(vesselId) {
  const vessel = vessels[vesselId];
  if (!vessel) {
    return;
  }

  if (videoContainer) {
    // Show the video container.
    videoContainer.classList.add("visible");

    // Update the information.
    videoInfoContainer.innerHTML = vessel.name;

    // Embed a YouTube video.
    const playerFrame = document.createElement("IFRAME");
    playerFrame.setAttribute("allowFullScreen", "");
    playerFrame.setAttribute("frameborder", 0);
    playerFrame.src = `${vessel.video}?autoplay=1`;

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
  restButton.setAttribute("disabled", "");
  fetch(
    "https://jsonplaceholder.typicode.com/todos/" +
      (Math.floor(Math.random() * 100) + 1)
  )
    .then((response) => response.json())
    .then((json) => {
      alert(`Today's codeword: ${json.title}`);
      restButton.removeAttribute("disabled");
    });
}

// Begin!
createMap(vesselData);
