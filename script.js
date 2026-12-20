
const WHATSAPP = "2347041471778";

// APARTMENT DEMO DATA
const apartments = [
  {
    name: "The Royal Penthouse",
    location: "Victoria Island, Lagos",
    price: "₦180,000",
    type: "Luxury Penthouse",
    rooms: 3,
    guests: 6,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
    tag: "PREMIUM"
  },
  {
    name: "The Grand Residence",
    location: "Lekki Phase 1, Lagos",
    price: "₦120,000",
    type: "2 Bedroom Apartment",
    rooms: 2,
    guests: 4,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000",
    tag: "POPULAR"
  },
  {
    name: "The White Pearl",
    location: "Ikoyi, Lagos",
    price: "₦200,000",
    type: "Luxury Apartment",
    rooms: 3,
    guests: 6,
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1000",
    tag: "LUXURY"
  },
  {
    name: "The Comfort Suite",
    location: "Ajah, Lagos",
    price: "₦85,000",
    type: "1 Bedroom Apartment",
    rooms: 1,
    guests: 2,
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000",
    tag: "COMFORT"
  },
  {
    name: "The Golden Haven",
    location: "Oniru, Lagos",
    price: "₦150,000",
    type: "2 Bedroom Suite",
    rooms: 2,
    guests: 4,
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000",
    tag: "FEATURED"
  },
  {
    name: "The Modern Escape",
    location: "Ikeja GRA, Lagos",
    price: "₦100,000",
    type: "Luxury Studio",
    rooms: 1,
    guests: 2,
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1000",
    tag: "MODERN"
  }
];

// HERO IMAGE
document.getElementById("heroImage").src = apartments[0].image;

// DATE SETTINGS
const checkIn = document.getElementById("checkIn");
const checkOut = document.getElementById("checkOut");

const today = new Date();
const todayString = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");

checkIn.min = todayString;
checkOut.min = todayString;

checkIn.addEventListener("change", () => {
  if (!checkIn.value) return;

  const nextDay = new Date(checkIn.value + "T12:00:00");
  nextDay.setDate(nextDay.getDate() + 1);

  const nextString = [
    nextDay.getFullYear(),
    String(nextDay.getMonth() + 1).padStart(2, "0"),
    String(nextDay.getDate()).padStart(2, "0")
  ].join("-");

  checkOut.min = nextString;

  if (checkOut.value && checkOut.value <= checkIn.value) {
    checkOut.value = "";
  }
});

// DISPLAY APARTMENTS
const propertyGrid = document.getElementById("propertyGrid");

function displayApartments(list) {
  propertyGrid.innerHTML = "";

  if (!list.length) {
    propertyGrid.innerHTML = `
      <div class="no-results">
        <h3>No matching sample apartments found.</h3>
        <p>Try changing the number of rooms or guests.</p>
      </div>
    `;
    return;
  }

  list.forEach(apartment => {
    const index = apartments.indexOf(apartment);

    const card = document.createElement("article");
    card.className = "property-card reveal";

    card.innerHTML = `
      <div class="property-image">
        <img src="${apartment.image}"
             alt="${apartment.name}"
             loading="lazy">
        <span class="property-tag">${apartment.tag}</span>
      </div>

      <div class="property-info">
        <h3>${apartment.name}</h3>
        <p>📍 ${apartment.location}</p>
        <p>🛏️ ${apartment.rooms} Rooms · 👥 Up to ${apartment.guests} Guests</p>

        <div class="property-price">
          ${apartment.price} <small>/ night</small>
        </div>

        <div class="property-actions">
          <button class="details-btn" onclick="showDetails(${index})">
            View Details
          </button>

          <button class="tour-btn" onclick="playTour('${apartment.name}')">
            ▶ Tour
          </button>
        </div>
      </div>
    `;

    propertyGrid.appendChild(card);
  });

  observeElements();
}


// BOOKING SEARCH
document.getElementById("bookingSearch").addEventListener("submit", event => {
  event.preventDefault();

  const arrival = checkIn.value;
  const departure = checkOut.value;
  const guests = Number(document.getElementById("guests").value);
  const rooms = Number(document.getElementById("rooms").value);

  if (!arrival || !departure || departure <= arrival) {
    alert("Please select a valid check-in and check-out date.");
    return;
  }

  const matches = apartments.filter(apartment =>
    apartment.rooms >= rooms &&
    apartment.guests >= guests
  );
  displayApartments(matches);


  document.getElementById("searchMessage").textContent =
    `${matches.length} sample apartment(s) match your search. Dates: ${arrival} to ${departure}.`;

  document.getElementById("properties").scrollIntoView({
    behavior: "smooth"
  });
});

// APARTMENT DETAILS
const detailsModal = document.getElementById("detailsModal");

function showDetails(index) {
  const apartment = apartments[index];

  const arrival = checkIn.value;
  const departure = checkOut.value;
  const guests = document.getElementById("guests").value;
  const rooms = document.getElementById("rooms").value;

  const message = encodeURIComponent(
    `Hello Didihomes Lagos. I am interested in ${apartment.name}.
Check-in: ${arrival || "To be confirmed"}
Check-out: ${departure || "To be confirmed"}
Guests: ${guests}
Rooms requested: ${rooms}
Please provide availability and booking information.`
  );

  document.getElementById("apartmentDetails").innerHTML = `
    <div class="details-gallery">
      <img src="${apartment.image}" alt="${apartment.name}">
      <span class="gallery-label">${apartment.tag} APARTMENT</span>
    </div>

    <div class="details-body">

      <div class="details-topline">
        <h2>${apartment.name}</h2>
      </div>

      <p class="details-location">
        📍 ${apartment.location}
      </p>

      <div class="details-price-box">
        <div>
          <small>INDICATIVE DEMO PRICE</small>
          <strong>${apartment.price}</strong>
        </div>
        <span>/ night</span>
      </div>

      <hr class="details-divider">

      <h3 class="details-section-title">About This Apartment</h3>

      <p class="details-description">
        Discover a beautiful ${apartment.type.toLowerCase()}
        concept designed to showcase a comfortable and
        elegant Lagos stay. Contact Didihomes to confirm
        the actual property details, availability and pricing.
      </p>

      <hr class="details-divider">

      <h3 class="details-section-title">Apartment Overview</h3>

      <div class="amenities-grid">
        <div class="amenity-item">🛏️ ${apartment.rooms} Rooms</div>
        <div class="amenity-item">👥 Up to ${apartment.guests} Guests</div>
        <div class="amenity-item">📍 Lagos Location</div>
        <div class="amenity-item">🏡 ${apartment.type}</div>
        <div class="amenity-item">📅 Flexible Enquiry</div>
        <div class="amenity-item">📞 Booking Support</div>
      </div>

      <hr class="details-divider">

      <h3 class="details-section-title">Your Booking Details</h3>

      <div class="booking-summary">
        <p><strong>Check-in:</strong> ${arrival || "Not selected"}</p>
        <p><strong>Check-out:</strong> ${departure || "Not selected"}</p>
        <p><strong>Guests:</strong> ${guests}</p>
        <p><strong>Rooms requested:</strong> ${rooms}</p>
      </div>

      <div class="details-booking">
        <h3>Ready to Book Your Stay?</h3>
        <p>
          Contact our team directly to confirm availability,
          actual apartment features and your reservation.
        </p>

        <a class="gold-btn"
           href="https://wa.me/${WHATSAPP}?text=${message}"
           target="_blank">
           Book This Apartment →
        </a>
      </div>

    </div>
  `;

  detailsModal.classList.add("active");
  document.body.style.overflow = "hidden";
}

// CLOSE DETAILS
document.getElementById("closeDetails").onclick = () => {
  detailsModal.classList.remove("active");
  document.body.style.overflow = "";
};

detailsModal.addEventListener("click", event => {
  if (event.target === detailsModal) {
    detailsModal.classList.remove("active");
    document.body.style.overflow = "";
  }
});

// VIDEO TOUR
const videoModal = document.getElementById("videoModal");
const videoContainer = document.querySelector(".video-container");

function playTour(apartmentName = "Luxury Apartment") {
  videoModal.classList.add("active");
  document.body.style.overflow = "hidden";

  videoContainer.innerHTML = `
    <button class="close-modal" id="closeVideo">✕</button>

    <div class="video-frame">
      <iframe
        src="https://www.youtube.com/embed/mLpiwngizxo?autoplay=1&rel=0"
        title="Sample apartment interior tour"
        allow="autoplay; encrypted-media; picture-in-picture"
        allowfullscreen>
      </iframe>
    </div>

    <h3>${apartmentName} — Interior Walkthrough</h3>
    <p>Sample apartment tour.</p>
  `;

  document.getElementById("closeVideo").onclick = closeVideo;
}

function closeVideo() {
  videoModal.classList.remove("active");

  videoContainer.innerHTML = `
    <button class="close-modal" id="closeVideo">✕</button>
    <video id="apartmentVideo" controls playsinline></video>
    <h3 id="videoTitle">Apartment Walkthrough</h3>
  `;

  document.body.style.overflow = "";
}

document.getElementById("heroTour").onclick = () => playTour();

document.getElementById("closeVideo").onclick = closeVideo;

videoModal.addEventListener("click", event => {
  if (event.target === videoModal) closeVideo();
});

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.onclick = () => {
  navigation.classList.toggle("open");
};

navigation.querySelectorAll("a").forEach(link => {
  link.onclick = () => navigation.classList.remove("open");
});

// FLOATING SCROLL ANIMATION
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

function observeElements() {
  document.querySelectorAll(".reveal:not(.show)").forEach(element => {
    observer.observe(element);
  });
}

observeElements();
displayApartments(apartments);

// BACK TO TOP
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
  backTop.classList.toggle("show", window.scrollY > 500);
});

backTop.onclick = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// LOADING SCREEN
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hide");
  }, 1000);
});
