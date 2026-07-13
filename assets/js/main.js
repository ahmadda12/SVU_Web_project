const darkModeBtn = document.getElementById("darkModeBtn");

// Read mode from browser
let darkMode = localStorage.getItem("darkMode");

// Apply mode when opening any page
if (darkMode === "enabled") {
    document.body.classList.add("dark-mode");
    darkModeBtn.innerHTML = "☀️";
} else {
    darkModeBtn.innerHTML = "🌙";
}

// On button click
darkModeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("darkMode", "enabled");
        darkModeBtn.innerHTML = "☀️"; // Sun
    } else {
        localStorage.setItem("darkMode", "disabled");
        darkModeBtn.innerHTML = "🌙"; // Moon
    }
});

// Filter events
let search = document.getElementById("searchInput");
let category = document.getElementById("categoryFilter");
let locationFilter = document.getElementById("locationFilter");
let dateFilter = document.getElementById("dateFilter");

if (search) {
search.addEventListener("keyup", filterEvents);
}

// Load saved category from localStorage
if (category) {
    let savedCat = localStorage.getItem("eventCategory");
    if (savedCat) {
        category.value = savedCat;
        filterEvents(); // run filter with saved value
    }
    
    category.addEventListener("change", function() {
        localStorage.setItem("eventCategory", category.value);
        filterEvents();
    });
}
if (locationFilter) locationFilter.addEventListener("change", filterEvents);
if (dateFilter) dateFilter.addEventListener("change", filterEvents);

function filterEvents() {
    if (!search || !category) return;
    let text = search.value.toLowerCase();
    let cat = category.value;
    let loc = locationFilter ? locationFilter.value : "";
    let date = dateFilter ? dateFilter.value : "";
    
    let cards = document.querySelectorAll(".event-card");

    cards.forEach(card => {
        let nameAndDesc = card.textContent.toLowerCase();
        let type = card.getAttribute("data-category");
        
        let matchesText = nameAndDesc.includes(text);
        let matchesCategory = (cat === "" || cat === type);
        let matchesLocation = (loc === "" || nameAndDesc.includes(loc.toLowerCase()));
        let matchesDate = (date === "" || nameAndDesc.includes(date)); // Basic matching for simplicity

        if (matchesText && matchesCategory && matchesLocation && matchesDate) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// Scroll to Top Button Logic
let topBtn = document.getElementById("topBtn");
if (topBtn) {
    window.onscroll = function() {
        if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }
    };

    topBtn.addEventListener("click", function() {
        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;
    });
}

// Contact form validation
let form = document.getElementById("contactForm");

if (form) {
form.addEventListener("submit", function(e) {
e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;

if (name === "" || email === "") {
document.getElementById("msg").innerHTML =
"<div class='alert alert-danger'>يرجى تعبئة جميع الحقول</div>";
} else {
document.getElementById("msg").innerHTML =
"<div class='alert alert-success'>تم الإرسال بنجاح</div>";
}
});
}