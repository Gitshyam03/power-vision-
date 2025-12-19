// Image data with new categories - 4 images per category
const images = [
  // Anime (4 images)
  {
    id: 1,
    src: "images/anime/anime1.jpg",
    title: "Anime Art 1",
    category: "anime",
  },
  {
    id: 2,
    src: "images/anime/anime2.jpg",
    title: "Anime Art 2",
    category: "anime",
  },
  {
    id: 3,
    src: "images/anime/anime3.jpg",
    title: "Anime Art 3",
    category: "anime",
  },
  {
    id: 4,
    src: "images/anime/anime4.jpg",
    title: "Anime Art 4",
    category: "anime",
  },

  // Avengers (4 images)
  {
    id: 5,
    src: "images/avengers/avengers1.jpg",
    title: "Avengers 1",
    category: "avengers",
  },
  {
    id: 6,
    src: "images/avengers/avengers2.jpg",
    title: "Avengers 2",
    category: "avengers",
  },
  {
    id: 7,
    src: "images/avengers/avengers3.jpg",
    title: "Avengers 3",
    category: "avengers",
  },
  {
    id: 8,
    src: "images/avengers/avengers4.jpg",
    title: "Avengers 4",
    category: "avengers",
  },

  // Virat (4 images)
  {
    id: 9,
    src: "images/ViratKohli/ViratKohli1.jpg",
    title: "Virat Kohli 1",
    category: "virat",
  },
  {
    id: 10,
    src: "images/ViratKohli/ViratKohli2.jpg",
    title: "Virat Kohli 2",
    category: "virat",
  },
  {
    id: 11,
    src: "images/ViratKohli/ViratKohli3.jpg",
    title: "Virat Kohli 3",
    category: "virat",
  },
  {
    id: 12,
    src: "images/ViratKohli/ViratKohli4.jpg",
    title: "Virat Kohli 4",
    category: "virat",
  },

  // Dragons (4 images)
  {
    id: 13,
    src: "images/dragons/dragons1.jpg",
    title: "Dragon 1",
    category: "dragons",
  },
  {
    id: 14,
    src: "images/dragons/dragons2.jpg",
    title: "Dragon 2",
    category: "dragons",
  },
  {
    id: 15,
    src: "images/dragons/dragons3.jpg",
    title: "Dragon 3",
    category: "dragons",
  },
  {
    id: 16,
    src: "images/dragons/dragons4.jpg",
    title: "Dragon 4",
    category: "dragons",
  },

  // Protectors (4 images)
  {
    id: 17,
    src: "images/Protectors/Protectors1.jpg",
    title: "Protectors 1",
    category: "Protectors",
  },
  {
    id: 18,
    src: "images/Protectors/Protectors2.jpg",
    title: "Protectors 2",
    category: "Protectors",
  },
  {
    id: 19,
    src: "images/Protectors/Protectors3.jpg",
    title: "Protectors 3",
    category: "Protectors",
  },
  {
    id: 20,
    src: "images/Protectors/Protectors4.jpg",
    title: "Protectors 4",
    category: "Protectors",
  },

  // Game of Thrones (4 images)
  {
    id: 21,
    src: "images/got/got1.jpg",
    title: "Game of Thrones 1",
    category: "got",
  },
  {
    id: 22,
    src: "images/got/got2.jpg",
    title: "Game of Thrones 2",
    category: "got",
  },
  {
    id: 23,
    src: "images/got/got3.jpg",
    title: "Game of Thrones 3",
    category: "got",
  },
  {
    id: 24,
    src: "images/got/got4.jpg",
    title: "Game of Thrones 4",
    category: "got",
  },
];

// DOM Elements
const gallery = document.getElementById("gallery");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search-input");
const assemblyGrid = document.getElementById("assembly-grid");
const sceneAssembly = document.querySelector(".scene-assembly");
const sceneGallery = document.getElementById("scene-gallery");
const cinematicOverlay = document.getElementById("cinematicOverlay");

// Modal elements for image preview
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");
const captionText = document.getElementById("caption");
const closeBtn = modal ? modal.querySelector(".close") : null;

let assemblyInitialized = false;
let overlayPlayed = false;

const galleryItemObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.25,
    rootMargin: "0px 0px -40px 0px",
  }
);

if (closeBtn && modal) {
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  });
}

window.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
});

document.addEventListener("keydown", (evt) => {
  if (evt.key === "Escape" && modal && modal.style.display === "flex") {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
});

// Display all images and initialise cinematic flow when page loads
window.addEventListener("DOMContentLoaded", () => {
  displayImages(images);
  setupEventListeners();
  initSceneAnimations();
});

// Function to display images with responsive sizing
function displayImages(imagesToDisplay) {
  if (!gallery) return;

  gallery.innerHTML = "";
  const loadedImages = new Set();

  imagesToDisplay.forEach((image) => {
    // Skip if we've already processed this image
    if (loadedImages.has(image.id)) return;

    loadedImages.add(image.id);

    const img = new Image();
    img.src = image.src;

    img.onload = function () {
      const isLandscape = this.width > this.height;
      const imageElement = document.createElement("div");
      imageElement.className = "gallery-item";
      imageElement.dataset.category = image.category;

      if (isLandscape) {
        imageElement.classList.add("landscape");
      } else {
        imageElement.classList.add("portrait");
      }

      imageElement.innerHTML = `
        <div class="image-container">
          <img src="${image.src}" alt="${image.title}" loading="lazy">

          <div class="image-overlay">
            <div class="image-info">
              <h3>${image.title}</h3>
              <span class="category-tag">${image.category}</span>
            </div>
          </div>
        </div>
      `;

      gallery.appendChild(imageElement);

      // Attach click handler for lightbox preview on the whole item
      if (modal && modalImg && captionText) {
        imageElement.addEventListener("click", () => {
          modal.style.display = "flex";
          modalImg.src = image.src;
          captionText.textContent = image.title;
          document.body.style.overflow = "hidden";
        });
      }

      galleryItemObserver.observe(imageElement);
    };

    // Handle image loading errors
    img.onerror = function () {
      console.error(`Failed to load image: ${image.src}`);
    };
  });
}

// Set up event listeners
function setupEventListeners() {
  // Filter buttons
  filterButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));

      e.target.classList.add("active");
      filterImages(e.target.dataset.filter);
    });
  });

  // Search functionality
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const searchTerm = e.target.value.toLowerCase();
      filterImages("all", searchTerm);
    });
  }
}

// Filter images based on category and search term
function filterImages(category, searchTerm = "") {
  let filtered = [...images];

  // Filter by category
  if (category !== "all") {
    filtered = filtered.filter((img) => img.category === category);
  }

  // Filter by search term
  if (searchTerm) {
    filtered = filtered.filter(
      (img) =>
        img.title.toLowerCase().includes(searchTerm) ||
        img.category.toLowerCase().includes(searchTerm)
    );
  }

  displayImages(filtered);
}

function initSceneAnimations() {
  const animatedElements = document.querySelectorAll("[data-animate]");

  const elementObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.35,
    }
  );

  animatedElements.forEach((element) => elementObserver.observe(element));

  if (sceneAssembly) {
    const assemblyObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !assemblyInitialized) {
            assemblyInitialized = true;
            buildAssemblyTiles();
            animateAssemblyTiles();
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.55,
      }
    );

    assemblyObserver.observe(sceneAssembly);
  }
}

function getAssemblyLayout() {
  if (!assemblyGrid) return null;

  const gridRect = assemblyGrid.getBoundingClientRect();
  const viewportWidth = window.innerWidth;
  const isCompact = viewportWidth < 720;
  const isTablet = viewportWidth < 1100;
  const columns = isCompact ? 2 : isTablet ? 3 : 4;
  const gap = 24;

  const tileWidth = Math.min(
    (gridRect.width - gap * (columns - 1)) / columns,
    220
  );
  const tileHeight = tileWidth * 0.66;
  const rows = Math.ceil(images.length / columns);
  const requiredHeight = rows * tileHeight + Math.max(0, rows - 1) * gap;

  return {
    columns,
    gap,
    tileWidth,
    tileHeight,
    height: Math.max(requiredHeight, gridRect.height),
  };
}

function buildAssemblyTiles() {
  if (!assemblyGrid) return;

  assemblyGrid.innerHTML = "";

  const layout = getAssemblyLayout();
  if (!layout) return;

  assemblyGrid.style.height = `${layout.height}px`;

  images.forEach((image, index) => {
    const tile = document.createElement("div");
    tile.className = "assembly-tile";
    tile.dataset.index = index;

    const columnIndex = index % layout.columns;
    const rowIndex = Math.floor(index / layout.columns);
    const left = columnIndex * (layout.tileWidth + layout.gap);
    const top = rowIndex * (layout.tileHeight + layout.gap);

    const randomX =
      (Math.random() * 1400 + 400) * (Math.random() > 0.5 ? 1 : -1);
    const randomY =
      (Math.random() * 900 + 250) * (Math.random() > 0.5 ? 1 : -1);
    const randomZ = Math.random() * 800 - 400;
    const randomScale = Math.random() * 0.35 + 0.45;
    const randomRotate = Math.random() * 60 - 30;

    tile.style.width = `${layout.tileWidth}px`;
    tile.style.height = `${layout.tileHeight}px`;
    tile.style.left = `${left}px`;
    tile.style.top = `${top}px`;
    tile.style.opacity = "0";
    tile.style.transform = `translate3d(${randomX}px, ${randomY}px, ${randomZ}px) rotate(${randomRotate}deg) scale(${randomScale})`;
    tile.style.transition =
      "transform 1.2s cubic-bezier(0.4, 0, 0.2, 1), opacity 1s ease";
    tile.style.transitionDelay = `${index * 0.12}s`;

    tile.innerHTML = `<img src="${image.src}" alt="${image.title}">`;

    assemblyGrid.appendChild(tile);
  });
}

function animateAssemblyTiles() {
  if (!assemblyGrid) return;

  const tiles = Array.from(assemblyGrid.querySelectorAll(".assembly-tile"));
  if (!tiles.length) return;

  requestAnimationFrame(() => {
    tiles.forEach((tile) => {
      tile.style.opacity = "1";
      tile.style.transform = "translate3d(0, 0, 0) rotate(0deg) scale(1)";
    });
  });

  const longestDelay = tiles.length * 120;
  const overlayDelay = longestDelay + 1400;
  triggerCinematicOverlay(overlayDelay);
}

function updateAssemblyLayout() {
  if (!assemblyGrid || !assemblyInitialized) return;

  const layout = getAssemblyLayout();
  if (!layout) return;

  assemblyGrid.style.height = `${layout.height}px`;

  const tiles = Array.from(assemblyGrid.querySelectorAll(".assembly-tile"));
  tiles.forEach((tile) => {
    const index = Number.parseInt(tile.dataset.index, 10);
    const columnIndex = index % layout.columns;
    const rowIndex = Math.floor(index / layout.columns);
    const left = columnIndex * (layout.tileWidth + layout.gap);
    const top = rowIndex * (layout.tileHeight + layout.gap);

    tile.style.transition = "none";
    tile.style.width = `${layout.tileWidth}px`;
    tile.style.height = `${layout.tileHeight}px`;
    tile.style.left = `${left}px`;
    tile.style.top = `${top}px`;
    tile.style.opacity = "1";
    tile.style.transform = "translate3d(0, 0, 0) rotate(0deg) scale(1)";

    requestAnimationFrame(() => {
      tile.style.transition =
        "transform 0.9s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.6s ease";
    });
  });
}

function triggerCinematicOverlay(delay = 0) {
  if (!cinematicOverlay || overlayPlayed) return;
  overlayPlayed = true;

  setTimeout(() => {
    cinematicOverlay.setAttribute("aria-hidden", "false");
    cinematicOverlay.classList.add("active");

    setTimeout(() => {
      cinematicOverlay.classList.remove("active");
      cinematicOverlay.setAttribute("aria-hidden", "true");
      revealGalleryScene();
    }, 5000);
  }, delay);
}

function revealGalleryScene() {
  if (!sceneGallery) return;

  setTimeout(() => {
    sceneGallery.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 650);
}

// Handle window resize for responsive adjustments
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    const activeFilter = document.querySelector(".filter-btn.active");
    filterImages(activeFilter ? activeFilter.dataset.filter : "all");
    updateAssemblyLayout();
  }, 250);
});
