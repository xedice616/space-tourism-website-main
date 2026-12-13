// Elements that change when a crew member is selected
const tabList = document.querySelector(".dots");
const tabs = document.querySelectorAll(".dots button");
const panel = document.querySelector(".crew-info");
const image = document.querySelector(".crew-image");
const roleText = document.querySelector(".crew-role");
const nameText = document.querySelector(".crew-name");
const bioText = document.querySelector(".crew-bio");
const errorMessage = document.querySelector(".error-message");

// Filled with the data from data.json
let crew = [];

function showMember(selectedIndex) {
  const member = crew[selectedIndex];

  image.src = member.images.webp;
  image.alt = member.name;
  roleText.textContent = member.role;
  nameText.textContent = member.name;
  bioText.textContent = member.bio;

  // Only the selected dot is active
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

async function loadCrew() {
  try {
    const response = await fetch("./data.json");

    // fetch does not throw on errors like 404, so we check it
    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }

    const data = await response.json();
    crew = data.crew;
    showMember(0);
  } catch (error) {
    console.error(error);
    errorMessage.textContent = "Sorry, the crew could not be loaded.";
    errorMessage.hidden = false;
  }
}

// The buttons are in the same order as the data in data.json
tabs.forEach(function (tab, index) {
  tab.addEventListener("click", function () {
    if (crew.length > 0) {
      showMember(index);
    }
  });
});

// Left and right arrow keys move between dots
tabList.addEventListener("keydown", function (event) {
  let index = Array.from(tabs).indexOf(document.activeElement);

  if (event.key === "ArrowRight") {
    index = index + 1;
  } else if (event.key === "ArrowLeft") {
    index = index - 1;
  } else {
    return; // other keys work as usual
  }

  // Go around from the last dot to the first, and back
  if (index === tabs.length) {
    index = 0;
  } else if (index < 0) {
    index = tabs.length - 1;
  }

  event.preventDefault();
  tabs[index].focus();
  tabs[index].click();
});

loadCrew();
