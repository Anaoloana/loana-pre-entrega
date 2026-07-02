document.documentElement.classList.add("js-ready");

const colorFinder = document.querySelector(".color-finder");

if (colorFinder) {
  const bike = colorFinder.querySelector(".color-bike");
  const colorName = colorFinder.querySelector("#color-name");
  const colorText = colorFinder.querySelector("#color-text");
  const swatches = Array.from(colorFinder.querySelectorAll(".color-swatch"));

  const selectColor = (swatch) => {
    swatches.forEach((item) => {
      const isActive = item === swatch;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    colorName.textContent = swatch.dataset.name;
    colorText.textContent = swatch.dataset.text;
    bike.style.setProperty("--bike-filter", swatch.dataset.filter || "none");
    bike.alt = swatch.dataset.alt;
  };

  swatches.forEach((swatch) => {
    swatch.addEventListener("click", () => selectColor(swatch));
    swatch.addEventListener("mouseenter", () => selectColor(swatch));
    swatch.addEventListener("focus", () => selectColor(swatch));
  });
}

const designedSection = document.querySelector(".designed");

if (designedSection) {
  const specCards = Array.from(designedSection.querySelectorAll(".spec-card"));
  const specDots = Array.from(designedSection.querySelectorAll(".dot"));

  const selectSpec = (specId) => {
    specCards.forEach((card) => {
      card.classList.toggle("active", card.dataset.spec === specId);
    });

    specDots.forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.spec === specId);
    });
  };

  [...specCards, ...specDots].forEach((item) => {
    const activate = () => selectSpec(item.dataset.spec);

    item.addEventListener("click", activate);
    item.addEventListener("mouseenter", activate);
    item.addEventListener("focus", activate);
  });
}
