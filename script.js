// MJR STUDIO - SEARCH AND CATEGORY FILTER

const searchInput = document.getElementById("videoSearch");
const videoItems = document.querySelectorAll(".video-item");
const categoryButtons = document.querySelectorAll(".category-btn");

let selectedCategory = "all";

// FILTER VIDEOS
function filterVideos(category, button) {
    selectedCategory = category;

    // Update active category button
    categoryButtons.forEach(function(btn) {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    applyFilters();
}

// SEARCH AND CATEGORY FILTER
function applyFilters() {
    const searchValue = searchInput.value.toLowerCase();

    videoItems.forEach(function(item) {
        const title = item.querySelector("h3").textContent.toLowerCase();
        const category = item.getAttribute("data-category");

        const matchesSearch = title.includes(searchValue);
        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }
    });
}

// SEARCH INPUT
searchInput.addEventListener("input", applyFilters);