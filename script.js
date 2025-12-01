  /* ===================================================================
    STATE → FAMOUS PLACES (WITH UNIQUE IMAGES)
    =================================================================== */
  const statePlaces = {
    "andhra pradesh": [
      { name: "Tirupati", image: "tirupati.jpg" },
      { name: "Araku Valley", image: "araku.jpg" },
      { name: "Visakhapatnam", image: "vizag.jpg" },
      { name: "Vijayawada", image: "vijayawada.jpg" }
    ],

    "karnataka": [
      { name: "Hampi", image: "hampi.jpeg" },
      { name: "Mysore", image: "mysore.jpg" },
      { name: "Coorg", image: "coorg.jpg" },
      { name: "Udupi", image: "udupi.jpg" }
    ],

    "kerala": [
      { name: "Munnar", image: "munnar.jpg" },
      { name: "Alleppey", image: "alleppey.jpg" },
      { name: "Kochi", image: "kochi.jpg" },
      { name: "Varkala", image: "varkala beach.jpg" }
    ],

    "tamil nadu": [
      { name: "Ooty", image: "ooty.jpg" },
      { name: "Kodaikanal", image: "kodaikanal.jpg" },
      { name: "Chennai", image: "chennai.jpg" },
      { name: "Rameshwaram", image: "rameshwaram.jpeg" }
    ],

    "maharashtra": [
      { name: "Mumbai", image: "mumbai.jpg" },
      { name: "Lonavala", image: "lonavala.jpg" },
      { name: "Mahabaleshwar", image: "mahabaleshwar.jpg" }
    ],

    "rajasthan": [
      { name: "Jaipur", image: "jaipur.jpg" },
      { name: "Udaipur", image: "udaipur.jpg" },
      { name: "Jaisalmer", image: "jaisalmer.jpg" }
    ],

    "uttarakhand": [
      { name: "Rishikesh", image: "rishikesh.jpeg" },
      { name: "Nainital", image: "nainital.jpg" },
      { name: "Haridwar", image: "haridwar.jpg" }
    ],

    "uttar pradesh": [
      { name: "Varanasi", image: "varanasi.jpg" },
      { name: "Agra", image: "agra.jpg" },
      { name: "Mathura", image: "mathura.jpg" }
    ],

    "goa": [
      { name: "Calangute", image: "calangute.jpg" },
      { name: "Baga", image: "baga.jpg" },
      { name: "Panaji", image: "panaji.jpg" }
    ],

    "punjab": [
      { name: "Golden Temple", image: "golden temple.jpeg" },
      { name: "Wagah Border", image: "wagah.jpg" }
    ],

    "odisha": [
      { name: "Puri", image: "puri.jpg" },
      { name: "Konark Temple", image: "konark.jpg" },
      { name: "Chilika Lake", image: "chilika.jpg" }
    ],

    "west bengal": [
      { name: "Darjeeling", image: "darjeeling.jpg" },
      { name: "Kolkata", image: "kolkata.jpg" },
      { name: "Digha", image: "digha.jpg" }
    ]
  };

  /* ===================================================================
    MAIN DESTINATIONS LIST
    =================================================================== */
  const destinations = [
    { name: "Manali", state: "Himachal Pradesh", category: "mountain", description: "Snowy peaks & adventure.", price: 7500, image: "manali.jpg" },
    { name: "Leh Ladakh", state: "Jammu & Kashmir", category: "mountain", description: "Himalayan desert beauty.", price: 15000, image: "leh_ladakh.jpg" },
    { name: "Darjeeling", state: "West Bengal", category: "mountain", description: "Tea gardens & cold weather.", price: 6000, image: "darjeeling.jpg" },

    { name: "Goa", state: "Goa", category: "beach", description: "Beaches & nightlife.", price: 8500, image: "goa beach.jpg" },
    { name: "Varkala Beach", state: "Kerala", category: "beach", description: "Cliffside beach.", price: 7000, image: "varkala beach.jpg" },
    { name: "Puri Beach", state: "Odisha", category: "beach", description: "Sacred beach.", price: 5500, image: "puri beach.jpg" },

    { name: "Taj Mahal", state: "Uttar Pradesh", category: "heritage", description: "Wonder of the World.", price: 9000, image: "Taj Mahal.jpg" },
    { name: "Hampi", state: "Karnataka", category: "heritage", description: "UNESCO ruins.", price: 6500, image: "hampi.jpeg" },
    { name: "Jaipur", state: "Rajasthan", category: "heritage", description: "Pink City of India.", price: 8500, image: "jaipur.jpg" },

    { name: "Rishikesh", state: "Uttarakhand", category: "spiritual", description: "Yoga capital.", price: 7000, image: "rishikesh.jpeg" },
    { name: "Varanasi", state: "Uttar Pradesh", category: "spiritual", description: "Ganga Aarti & temples.", price: 5000, image: "varanasi.jpg" },
    { name: "Golden Temple", state: "Punjab", category: "spiritual", description: "Sacred Sikh shrine.", price: 6500, image: "golden temple.jpeg" }
  ];

  /* ===================================================================
    RENDER DESTINATIONS
    =================================================================== */
  function renderDestinations(list) {
    const grid = document.getElementById("destinationGrid");
    grid.innerHTML = "";

    list.forEach(place => {
      grid.innerHTML += `
        <div class="card">
          <img src="${place.image}" alt="${place.name}">
          <h3>${place.name}</h3>
          <p>${place.state}</p>
          <p>${place.description}</p>
          <strong>₹${place.price}</strong>
        </div>
      `;
    });
  }

  /* CATEGORY FILTER */
  function filterByCategory(category) {
    if (category === "all") return renderDestinations(destinations);
    renderDestinations(destinations.filter(d => d.category === category));
  }

  /* ===================================================================
    SUPER SEARCH — STATE SEARCH + PLACE SEARCH
    =================================================================== */
  function filterDestinations() {
    const query = document.getElementById("searchInput").value.toLowerCase().trim();

    // Check if user searched for a state
    const matchState = Object.keys(statePlaces).find(state =>
      state.replace(/\s/g, "").includes(query.replace(/\s/g, ""))
    );

    if (matchState) {
      const places = statePlaces[matchState].map(p => ({
        name: p.name,
        state: matchState.toUpperCase(),
        description: `Popular place in ${matchState.toUpperCase()}.`,
        price: Math.floor(Math.random() * 6000) + 3000,
        image: p.image
      }));

      return renderDestinations(places);
    }

    // Regular text search
    const results = destinations.filter(d =>
      d.name.toLowerCase().includes(query) ||
      d.state.toLowerCase().includes(query) ||
      d.description.toLowerCase().includes(query)
    );

    renderDestinations(results);
  }

  /* ===================================================================
    REVIEWS
    =================================================================== */
  const reviews = [
    { name: "Arjun", place: "Manali", rating: 5, comment: "Amazing trip!" },
    { name: "Priya", place: "Goa", rating: 5, comment: "Loved the beaches!" },
    { name: "Rahul", place: "Taj Mahal", rating: 5, comment: "Stunning!" }
  ];

  function renderReviews() {
    const grid = document.getElementById("reviewsGrid");
    grid.innerHTML = "";

    reviews.forEach(r => {
      grid.innerHTML += `
        <div class="card">
          <h3>${r.name}</h3>
          <p>Visited: ${r.place}</p>
          <p>⭐ ${"⭐".repeat(r.rating)}</p>
          <p>${r.comment}</p>
        </div>
      `;
    });
  }

  /* INIT */
  renderDestinations(destinations);
  renderReviews();
