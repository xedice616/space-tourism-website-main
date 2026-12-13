// Elements that change when a technology is selected
const tabList = document.querySelector(".numbers");
const tabs = document.querySelectorAll(".numbers button");
const panel = document.querySelector(".technology-info");
const portraitSource = document.querySelector("picture source");
const image = document.querySelector(".technology-image");
const nameText = document.querySelector(".technology-name");
const descriptionText = document.querySelector(".technology-description");
const errorMessage = document.querySelector(".error-message");

// Filled with the data from data.json
let technologies = [];

function showTechnology(selectedIndex) {
  const technology = technologies[selectedIndex];

  // Wide screens use the source (portrait), smaller screens use the img (landscape)
  portraitSource.srcset = technology.images.portrait;
  image.src = technology.images.landscape;
  image.alt = technology.name;
  nameText.textContent = technology.name;
  descriptionText.textContent = technology.description;

  // Only the selected number is active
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

async function loadTechnologies() {
  try {
    const response = await fetch("./data.json");

    // fetch does not throw on errors like 404, so we check it
    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }

    const data = await response.json();
    technologies = data.technology;
    showTechnology(0);
  } catch (error) {
    console.error(error);
    errorMessage.textContent = "Sorry, the technology information could not be loaded.";
    errorMessage.hidden = false;
  }
}

// The buttons are in the same order as the data in data.json
tabs.forEach(function (tab, index) {
  tab.addEventListener("click", function () {
    if (technologies.length > 0) {
      showTechnology(index);
    }
  });
});

// Left and right arrow keys move between numbers
tabList.addEventListener("keydown", function (event) {
  let index = Array.from(tabs).indexOf(document.activeElement);

  if (event.key === "ArrowRight") {
    index = index + 1;
  } else if (event.key === "ArrowLeft") {
    index = index - 1;
  } else {
    return; // other keys work as usual
  }

  // Go around from the last number to the first, and back
  if (index === tabs.length) {
    index = 0;
  } else if (index < 0) {
    index = tabs.length - 1;
  }

  event.preventDefault();
  tabs[index].focus();
  tabs[index].click();
});

loadTechnologies();
