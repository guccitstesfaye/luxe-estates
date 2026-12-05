
const properties = [
    {
        name: "The Pearl Residence",
        location: "The Pearl, Doha",
        price: "QAR 4,800,000",
        bedrooms: "4",
        bathrooms: "5",
        area: "420 m²",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200",
        description: "An elegant residence featuring refined interiors, generous living spaces and beautiful contemporary architecture."
    },
    {
        name: "Al Waab Villa",
        location: "Al Waab, Doha",
        price: "QAR 6,200,000",
        bedrooms: "5",
        bathrooms: "6",
        area: "560 m²",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200",
        description: "A spacious private villa designed for comfortable family living, with elegant finishes and impressive outdoor spaces."
    },
    {
        name: "Lusail Penthouse",
        location: "Lusail Marina, Qatar",
        price: "QAR 3,750,000",
        bedrooms: "3",
        bathrooms: "4",
        area: "310 m²",
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200",
        description: "A sophisticated penthouse with contemporary design, spacious interiors and an exceptional waterfront setting."
    },
    {
        name: "West Bay Penthouse",
        location: "West Bay, Doha",
        price: "QAR 5,900,000",
        bedrooms: "4",
        bathrooms: "5",
        area: "390 m²",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
        description: "A beautifully designed urban residence offering elegant spaces and a refined city lifestyle."
    },
    {
        name: "Al Dafna Residence",
        location: "Al Dafna, Doha",
        price: "QAR 7,400,000",
        bedrooms: "5",
        bathrooms: "6",
        area: "610 m²",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200",
        description: "An impressive residence with generous proportions, sophisticated finishes and timeless architectural details."
    },
    {
        name: "Lusail Waterfront Villa",
        location: "Lusail, Qatar",
        price: "QAR 8,250,000",
        bedrooms: "6",
        bathrooms: "7",
        area: "680 m²",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200",
        description: "A spacious luxury villa with contemporary architecture and beautifully considered living spaces."
    }
];

const buttons = document.querySelectorAll(".details-button");

buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
        showProperty(index);
    });
});

function showProperty(index) {
    const property = properties[index];

    document.getElementById("modal-name").textContent = property.name;
    document.getElementById("modal-location").textContent = property.location;
    document.getElementById("modal-price").textContent = property.price;
    document.getElementById("modal-bedrooms").textContent = property.bedrooms + " Bedrooms";
    document.getElementById("modal-bathrooms").textContent = property.bathrooms + " Bathrooms";
    document.getElementById("modal-area").textContent = property.area;
    document.getElementById("modal-description").textContent = property.description;
    document.getElementById("modal-image").src = property.image;

    document.getElementById("property-modal").classList.add("active");
}

function closeProperty() {
    document.getElementById("property-modal").classList.remove("active");
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeProperty();
    }
});

/* PROPERTY SEARCH AND FILTER */

const searchInput = document.getElementById("search-location");
const priceFilter = document.getElementById("price-filter");
const searchButton = document.getElementById("search-button");

function filterProperties() {
    const searchText = searchInput.value.toLowerCase().trim();
    const maxPrice = priceFilter.value;

    document.querySelectorAll(".property-card").forEach((card) => {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const location = card.querySelector(".property-info p").textContent.toLowerCase();
        const priceText = card.querySelector("strong").textContent;
        const price = Number(priceText.replace(/[^\d]/g, ""));

        const matchesSearch =
            name.includes(searchText) || location.includes(searchText);

        const matchesPrice =
            maxPrice === "all" || price < Number(maxPrice);

        card.style.display =
            matchesSearch && matchesPrice ? "" : "none";
    });
}

searchButton.addEventListener("click", filterProperties);

searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") filterProperties();
});

priceFilter.addEventListener("change", filterProperties);

/* VIEWING ENQUIRY FORM */

const viewingForm = document.getElementById("viewing-form");

viewingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("client-name").value;
    const property = document.getElementById("selected-property").value;

    document.getElementById("form-message").textContent =
        `Thank you, ${name}. Your viewing request for ${property} has been prepared.`;

    viewingForm.reset();
});
