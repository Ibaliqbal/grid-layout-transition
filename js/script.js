// Register the GSAP Flip plugin so it can be used
gsap.registerPlugin(Flip);

// Wait until the DOM is fully loaded before running the script
document.addEventListener("DOMContentLoaded", function () {
  // Remove the "loading" class from the body (usually used for preload states)
  document.body.classList.remove("loading");

  // Select all grid size configuration buttons
  const triggerButtons = document.querySelectorAll(
    ".configuration_grid_size button"
  );

  // Get the grid gallery container element
  const gridGallery = document.getElementById("grid-gallery");

  // Select all grid gallery items
  const allGridItem = document.querySelectorAll(".grid_gallery_item");

  // Flag to prevent multiple animations at the same time
  // currentGridSize stores the active grid size
  let animated = false,
    currentGridSize = "75%";

  // Loop through each configuration button
  triggerButtons.forEach((btn) => {
    // Add click event listener to each button
    btn.addEventListener("click", () => {
      // Prevent interaction if an animation is already running
      if (animated) return;

      // Stop execution if gridGallery does not exist
      if (!gridGallery) return;

      // Get the target grid size from data-size attribute
      const targetSize = btn.dataset.size;

      // If the clicked size is already active, do nothing
      if (targetSize === currentGridSize) return;

      // Lock animation state
      animated = true;

      // Capture the current position and size of all grid items
      const state = Flip.getState(allGridItem);

      // Update grid size using data attribute (used by CSS)
      gridGallery.dataset.sizeGrid = targetSize;

      // Update current grid size state
      currentGridSize = targetSize;

      // Remove "active" class from all buttons
      triggerButtons.forEach((btn) => {
        btn.classList.remove("active");
      });

      // Add "active" class to the clicked button
      btn.classList.add("active");

      // Animate elements from the previous state to the new layout
      Flip.from(state, {
        absolute: true, // Use absolute positioning during animation
        duration: 0.657, // Animation duration in seconds
        ease: "power4.inOut", // Smooth easing for natural motion
        onComplete: () => {
          // Unlock animation after completion
          animated = false;
        },
      });
    });
  });

  // Loop through every grid item
  allGridItem.forEach((item) => {
    // Grab the image element inside each grid item
    const image = item.querySelector(".image");

    // Listen for click events on the image
    image.addEventListener("click", () => {
      // Stop here if an animation is already running
      if (animated) return;

      // Lock the animation state to prevent multiple clicks
      animated = true;

      // Check if the clicked item is already expanded
      const isContainExpanded = item.classList.contains("expanded");

      // Capture the current layout state of all grid items
      const state = Flip.getState(allGridItem);

      if (isContainExpanded) {
        // If it's already expanded, collapse it
        item.classList.remove("expanded");
      } else {
        // Otherwise, collapse any previously expanded item
        allGridItem.forEach((item) => {
          item.classList.remove("expanded");
        });

        // Expand the clicked item
        item.classList.add("expanded");
      }

      // Animate from the captured state to the new layout
      Flip.from(state, {
        absolute: true,
        duration: 0.657,
        ease: "power4.inOut",
        onComplete: () => {
          animated = false; // Unlock interaction once the animation is done
        },
      });
    });
  });
});
