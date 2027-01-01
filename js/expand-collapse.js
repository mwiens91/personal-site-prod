const toggleAllButton = document.getElementById("toggle-all");
const allDetails = Array.from(document.querySelectorAll("details"));

function someCollapsed() {
  return allDetails.some((details) => !details.open);
}

function updateExpandText() {
  toggleAllButton.textContent = someCollapsed()
    ? "[expand all]"
    : "[collapse all]";
}

// Open the section that is, or contains, the element with the given ID
function openSectionContaining(id) {
  const section = document.getElementById(id)?.closest("section");
  const details = section?.querySelector("details");

  if (details) {
    details.open = true;
  }
}

// Open the section that the URL fragment points to, if any
openSectionContaining(window.location.hash.slice(1));

updateExpandText();

// Expand everything, or collapse everything if it's all expanded
toggleAllButton.addEventListener("click", () => {
  const open = someCollapsed();
  allDetails.forEach((details) => (details.open = open));
});

allDetails.forEach((details) => {
  details.addEventListener("toggle", updateExpandText);

  // Scroll a section into view when the user opens it. The click event
  // (also fired for keyboard activation) comes before the section opens,
  // so wait for the toggle event.
  details.querySelector("summary").addEventListener("click", () => {
    if (!details.open) {
      details.addEventListener(
        "toggle",
        () => details.scrollIntoView({ block: "nearest" }),
        { once: true },
      );
    }
  });
});

// Open the relevant section when following links within the page
document.body.addEventListener("click", (event) => {
  const anchor = event.target.closest("a[href^='#']");

  if (anchor) {
    openSectionContaining(anchor.hash.slice(1));
  }
});
