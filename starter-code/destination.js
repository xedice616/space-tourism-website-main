// Elements that change when a destination is selected
const tabList = document.querySelector(".tabs");
const tabs = document.querySelectorAll(".tabs button");
const panel = document.querySelector(".destination-info");
const image = document.querySelector(".destination-image");
const nameText = document.querySelector(".destination-name");
const descriptionText = document.querySelector(".destination-description");
const distanceText = document.querySelector(".destination-distance");
const travelText = document.querySelector(".destination-travel");
const errorMessage = document.querySelector(".error-message");

// Filled with the data from data.json
let destinations = [];

function showDestination(selectedIndex) {
  const destination = destinations[selectedIndex];

  image.src = destination.images.webp;
  image.alt = destination.name;
  nameText.textContent = destination.name;
  descriptionText.textContent = destination.description;
  distanceText.textContent = destination.distance;
  travelText.textContent = destination.travel;

  // Only the selected tab is active
  tabs.forEach(function (tab, index) {
    if (index === selectedIndex) {
      tab.setAttribute("aria-selected", "true");
      tab.tabIndex = 0;
      panel.setAttribute("aria-labelledby", tab.id);
    } else {
      tab.setAttribute("aria-selected", "false");
      tab.tabIndex = -1;
    }
  });
}

async function loadDestinations() {
  try {
    const response = await fetch("./data.json");

    // fetch does not throw on errors like 404, so we check it
    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }

    const data = await response.json();
    destinations = data.destinations;
    showDestination(0); // Moon
  } catch (error) {
    console.error(error);
    errorMessage.textContent = "Sorry, the destinations could not be loaded.";
    errorMessage.hidden = false;
  }
}

// The buttons are in the same order as the data in data.json
tabs.forEach(function (tab, index) {
  tab.addEventListener("click", function () {
    if (destinations.length > 0) {
      showDestination(index);
    }
  });
});

// Left and right arrow keys move between tabs
tabList.addEventListener("keydown", function (event) {
  let index = Array.from(tabs).indexOf(document.activeElement);

  if (event.key === "ArrowRight") {
    index = index + 1;
  } else if (event.key === "ArrowLeft") {
    index = index - 1;
  } else {
    return; // other keys work as usual
  }

  // Go around from the last tab to the first, and back
  if (index === tabs.length) {
    index = 0;
  } else if (index < 0) {
    index = tabs.length - 1;
  }

  event.preventDefault();
  tabs[index].focus();
  tabs[index].click();
});

loadDestinations();
