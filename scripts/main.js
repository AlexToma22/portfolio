import { translations } from "./translations.js";


function toggleDropdown() {
    const menu = document.getElementById("langMenu");
    const arrow = document.querySelector(".lang-dropdown__btn .arrow");
    
    // Toggle the visible class
    menu.classList.toggle("show");
    
    // Optional micro-interaction: rotate the small Font Awesome chevron arrow up/down
    if (menu.classList.contains("show")) {
        arrow.style.transform = "rotate(180deg)";
    } else {
        arrow.style.transform = "rotate(0deg)";
    }
}

// Close the dropdown if the user clicks anywhere else on the screen
window.addEventListener("click", function(event) {
    if (!event.target.closest('.lang-dropdown')) {
        const menu = document.getElementById("langMenu");
        const arrow = document.querySelector(".lang-dropdown__btn .arrow");
        if (menu && menu.classList.contains("show")) {
            menu.classList.remove("show");
            if(arrow) arrow.style.transform = "rotate(0deg)";
        }
    }
});




function setLanguage(lang){

    // Find all HTML elements that need translation
    const elements = document.querySelectorAll("[data-i18n]");

    // 2. Loop through them and swap the text
    elements.forEach(element => {
        const key = element.getAttribute("data-i18n");
        if (translations[lang] && translations[lang][key]) {
        element.innerText = translations[lang][key];
        }
    });
}



// This function runs automatically the exact millisecond the page loads
window.onload = () => {
    setLanguage("en");
};

// Make module functions available for inline onclick="..." handlers
window.toggleDropdown = toggleDropdown;
window.setLanguage = setLanguage;
