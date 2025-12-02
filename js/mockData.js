const MOVIES_DATA = [
  {
    id: 1,
    title: "Velocity Strike",
    year: 2024,
    director: "Marcus Chen",
    runtime: 128,
    genres: ["Action", "Thriller"],
    rating: 8.4,
    popularity: 95,
    overview: "When a former special ops agent discovers a conspiracy that threatens global security, he must race against time through the neon-lit streets of Tokyo to stop a devastating cyber attack.",
    tagline: "Speed is survival.",
    cast: [
      { actor: "Ryan Cross", character: "Jack Morrison" },
      { actor: "Yuki Tanaka", character: "Agent Sato" },
      { actor: "Marcus Stone", character: "Viktor Volkov" }
    ],
    posterPath: "../.gemini/antigravity/brain/e1b09770-c709-4025-9e75-ee3ef3418b24/poster_velocity_strike_1764690957857.png",
    backdropPath: "../.gemini/antigravity/brain/e1b09770-c709-4025-9e75-ee3ef3418b24/poster_velocity_strike_1764690957857.png"
  },
  {
    id: 2,
    title: "Quantum Horizon",
    year: 2024,
    director: "Sarah Mitchell",
    runtime: 145,
    genres: ["Sci-Fi", "Adventure"],
    rating: 9.1,
    popularity: 98,
    overview: "In the year 2157, a crew of scientists aboard a deep-space research station discovers a wormhole that could change humanity's understanding of the universe—or destroy it entirely.",
    tagline: "Beyond space. Beyond time.",
    cast: [
      { actor: "Elena Rodriguez", character: "Dr. Maya Chen" },
      { actor: "James Cooper", character: "Captain Drake" },
      { actor: "Zara Kim", character: "AI ARIA" }
    ],
    posterPath: "../.gemini/antigravity/brain/e1b09770-c709-4025-9e75-ee3ef3418b24/poster_quantum_horizon_1764691024481.png",
    backdropPath: "../.gemini/antigravity/brain/e1b09770-c709-4025-9e75-ee3ef3418b24/poster_quantum_horizon_1764691024481.png"
  },
  {
    id: 3,
    title: "Echoes of Tomorrow",
    year: 2023,
    director: "Isabella Romano",
    runtime: 112,
    genres: ["Romance", "Drama"],
    rating: 7.8,
    popularity: 76,
    overview: "A time-traveling musician meets a brilliant physicist in present-day Paris. As they fall in love, they must decide whether to change the past or embrace an uncertain future together.",
    tagline: "Love transcends time.",
    cast: [
      { actor: "Lucas Bennett", character: "Ethan Cole" },
      { actor: "Sophie Laurent", character: "Dr. Claire Dubois" },
      { actor: "Michael Hayes", character: "Professor Winters" }
    ],
    posterPath: "../.gemini/antigravity/brain/e1b09770-c709-4025-9e75-ee3ef3418b24/poster_echoes_tomorrow_1764691081989.png",
    backdropPath: "../.gemini/antigravity/brain/e1b09770-c709-4025-9e75-ee3ef3418b24/poster_echoes_tomorrow_1764691081989.png"
  },
  {
    id: 4,
    title: "The Midnight Caller",
    year: 2024,
    director: "David Blackwood",
    runtime: 98,
    genres: ["Horror", "Mystery"],
    rating: 7.2,
    popularity: 82,
    overview: "After moving into an old Victorian mansion, a family begins receiving mysterious phone calls at midnight. Each call reveals dark secrets about the house's sinister past.",
    tagline: "Don't answer.",
    cast: [
      { actor: "Emma Watson", character: "Sarah Mitchell" },
      { actor: "Tom Harrison", character: "David Mitchell" },
      { actor: "Lily Chen", character: "The Voice" }
    ],
    posterPath: "../.gemini/antigravity/brain/e1b09770-c709-4025-9e75-ee3ef3418b24/poster_midnight_caller_1764691508041.png",
    backdropPath: "../.gemini/antigravity/brain/e1b09770-c709-4025-9e75-ee3ef3418b24/poster_midnight_caller_1764691508041.png"
  },
  {
    id: 5,
    title: "The Crystal Kingdom",
    year: 2024,
    director: "Peter Jackson Jr.",
    runtime: 156,
    genres: ["Fantasy", "Adventure"],
    rating: 8.9,
    popularity: 94,
    overview: "A young orphan discovers she's the heir to a magical realm where crystals hold the power of creation. She must unite the fractured kingdoms before darkness consumes them all.",
    tagline: "Magic is reborn.",
    cast: [
      { actor: "Aria Moonstone", character: "Princess Elara" },
      { actor: "Finn Oakenshield", character: "Theron the Wise" },
      { actor: "Raven Nightshade", character: "Lord Malachar" }
    ],
    posterPath: "../.gemini/antigravity/brain/e1b09770-c709-4025-9e75-ee3ef3418b24/poster_crystal_kingdom_1764692162292.png",
    backdropPath: "../.gemini/antigravity/brain/e1b09770-c709-4025-9e75-ee3ef3418b24/poster_crystal_kingdom_1764692162292.png"
  },
  {
    id: 6,
    title: "Silent Voices",
    year: 2023,
    director: "Akira Kurosawa III",
    runtime: 134,
    genres: ["Drama"],
    rating: 8.6,
    popularity: 71,
    overview: "A deaf pianist returns to her childhood home after her mother's death, confronting painful memories and discovering the power of forgiveness through music that transcends sound.",
    tagline: "Some stories are felt, not heard.",
    cast: [
      { actor: "Mia Tanaka", character: "Yuki Yamamoto" },
      { actor: "Ken Watanabe", character: "Father Yamamoto" },
      { actor: "Hana Sato", character: "Young Yuki" }
    ],
    posterPath: "assets/posters/silent_voices.jpg",
    backdropPath: "assets/posters/silent_voices.jpg"
  },
  {
    id: 7,
    title: "Code Red Protocol",
    year: 2024,
    director: "Michael Bay",
    runtime: 118,
    genres: ["Action", "Sci-Fi"],
    rating: 7.5,
    popularity: 88,
    overview: "When a rogue AI takes control of a military satellite network, a team of elite hackers must infiltrate the most secure facility on Earth to prevent global catastrophe.",
    tagline: "Hack the system. Save the world.",
    cast: [
      { actor: "Chris Hemsworth", character: "Jake Reeves" },
      { actor: "Zendaya", character: "Cipher" },
      { actor: "Idris Elba", character: "General Hayes" }
    ],
    posterPath: "assets/posters/code_red.jpg",
    backdropPath: "assets/posters/code_red.jpg"
  },
  {
    id: 8,
    title: "Starlight Friends",
    year: 2024,
    director: "Jennifer Lee",
    runtime: 95,
    genres: ["Animation", "Family"],
    rating: 8.2,
    popularity: 90,
    overview: "A group of magical creatures from different constellations must work together to save their cosmic home when a mysterious darkness threatens to extinguish all the stars.",
    tagline: "Friendship lights the way.",
    cast: [
      { actor: "Tom Holland", character: "Nova (voice)" },
      { actor: "Awkwafina", character: "Stella (voice)" },
      { actor: "Jack Black", character: "Cosmo (voice)" }
    ],
    posterPath: "assets/posters/starlight_friends.jpg",
    backdropPath: "assets/posters/starlight_friends.jpg"
  },
  {
    id: 9,
    title: "The Last Witness",
    year: 2023,
    director: "Christopher Nolan",
    runtime: 142,
    genres: ["Mystery", "Thriller"],
    rating: 8.8,
    popularity: 92,
    overview: "A detective with a photographic memory investigates a series of murders that mirror unsolved cases from 50 years ago. The only witness is a woman who claims to remember everything—but she's been in a coma for decades.",
    tagline: "Memory never lies.",
    cast: [
      { actor: "Benedict Cumberbatch", character: "Detective Cole" },
      { actor: "Tilda Swinton", character: "Eleanor Gray" },
      { actor: "Oscar Isaac", character: "Dr. Marcus Webb" }
    ],
    posterPath: "assets/posters/last_witness.jpg",
    backdropPath: "assets/posters/last_witness.jpg"
  },
  {
    id: 10,
    title: "Summer in Santorini",
    year: 2024,
    director: "Nancy Meyers",
    runtime: 108,
    genres: ["Romance", "Comedy"],
    rating: 7.4,
    popularity: 79,
    overview: "A workaholic chef and a free-spirited travel blogger are forced to share a villa in Santorini. As they clash over everything, they discover that opposites don't just attract—they ignite.",
    tagline: "Love is the ultimate adventure.",
    cast: [
      { actor: "Emma Stone", character: "Olivia Hart" },
      { actor: "Ryan Gosling", character: "Nick Romano" },
      { actor: "Helen Mirren", character: "Sophia" }
    ],
    posterPath: "assets/posters/summer_santorini.jpg",
    backdropPath: "assets/posters/summer_santorini.jpg"
  },
  {
    id: 11,
    title: "Neon Nights",
    year: 2024,
    director: "Edgar Wright",
    runtime: 102,
    genres: ["Comedy", "Action"],
    rating: 7.9,
    popularity: 85,
    overview: "Two bumbling security guards accidentally stumble upon an underground fight club run by corporate executives. To survive, they must master the art of combat—or at least fake it convincingly.",
    tagline: "Fight night. Wrong guys.",
    cast: [
      { actor: "Keegan-Michael Key", character: "Marcus" },
      { actor: "Jordan Peele", character: "Devon" },
      { actor: "Charlize Theron", character: "The Viper" }
    ],
    posterPath: "assets/posters/neon_nights.jpg",
    backdropPath: "assets/posters/neon_nights.jpg"
  },
  {
    id: 12,
    title: "Beneath the Surface",
    year: 2023,
    director: "James Cameron",
    runtime: 138,
    genres: ["Thriller", "Sci-Fi"],
    rating: 8.3,
    popularity: 87,
    overview: "A deep-sea research team discovers an ancient underwater civilization. But as they explore deeper, they realize they're not alone—and something down there doesn't want them to leave.",
    tagline: "The abyss stares back.",
    cast: [
      { actor: "Jason Statham", character: "Captain Reed" },
      { actor: "Lupita Nyong'o", character: "Dr. Amara" },
      { actor: "Javier Bardem", character: "Professor Vega" }
    ],
    posterPath: "assets/posters/beneath_surface.jpg",
    backdropPath: "assets/posters/beneath_surface.jpg"
  },
  {
    id: 13,
    title: "The Painter's Muse",
    year: 2024,
    director: "Greta Gerwig",
    runtime: 119,
    genres: ["Drama", "Romance"],
    rating: 8.1,
    popularity: 74,
    overview: "In 1920s Paris, a struggling artist falls for his mysterious new model. As he paints her portrait, he uncovers secrets that could destroy both their lives—and create his masterpiece.",
    tagline: "Art imitates life. Life imitates art.",
    cast: [
      { actor: "Timothée Chalamet", character: "Henri Moreau" },
      { actor: "Florence Pugh", character: "Isabelle Rousseau" },
      { actor: "Ralph Fiennes", character: "Monsieur Dubois" }
    ],
    posterPath: "assets/posters/painters_muse.jpg",
    backdropPath: "assets/posters/painters_muse.jpg"
  },
  {
    id: 14,
    title: "Cyber Phantom",
    year: 2024,
    director: "The Wachowskis",
    runtime: 126,
    genres: ["Sci-Fi", "Action"],
    rating: 7.7,
    popularity: 89,
    overview: "In a world where consciousness can be uploaded to the cloud, a hacker discovers a digital ghost—a person who died but their mind lives on in cyberspace, seeking revenge.",
    tagline: "Death is just a firewall.",
    cast: [
      { actor: "John Boyega", character: "Kai Chen" },
      { actor: "Tessa Thompson", character: "The Phantom" },
      { actor: "Keanu Reeves", character: "Morpheus 2.0" }
    ],
    posterPath: "assets/posters/cyber_phantom.jpg",
    backdropPath: "assets/posters/cyber_phantom.jpg"
  },
  {
    id: 15,
    title: "Wildflower Valley",
    year: 2023,
    director: "Chloé Zhao",
    runtime: 105,
    genres: ["Drama", "Family"],
    rating: 7.6,
    popularity: 68,
    overview: "After inheriting her grandmother's ranch, a city lawyer must decide whether to sell it to developers or honor her family's legacy by learning to run it herself.",
    tagline: "Home is where the heart grows.",
    cast: [
      { actor: "Hailee Steinfeld", character: "Rachel Morgan" },
      { actor: "Sam Elliott", character: "Old Joe" },
      { actor: "Lily Tomlin", character: "Grandma Rose" }
    ],
    posterPath: "assets/posters/wildflower_valley.jpg",
    backdropPath: "assets/posters/wildflower_valley.jpg"
  },
  {
    id: 16,
    title: "Shadows of the Past",
    year: 2024,
    director: "Guillermo del Toro",
    runtime: 131,
    genres: ["Horror", "Fantasy"],
    rating: 8.5,
    popularity: 86,
    overview: "A paranormal investigator returns to the haunted orphanage where she grew up. As she confronts the ghosts of her past, she discovers that some shadows are meant to stay buried.",
    tagline: "The past never dies.",
    cast: [
      { actor: "Jessica Chastain", character: "Dr. Evelyn Cross" },
      { actor: "Doug Jones", character: "The Shadow Man" },
      { actor: "Mia Wasikowska", character: "Young Evelyn" }
    ],
    posterPath: "assets/posters/shadows_past.jpg",
    backdropPath: "assets/posters/shadows_past.jpg"
  },
  {
    id: 17,
    title: "Velocity Racers",
    year: 2024,
    director: "Justin Lin",
    runtime: 115,
    genres: ["Action", "Adventure"],
    rating: 7.3,
    popularity: 91,
    overview: "In an underground racing league where cars are equipped with experimental tech, a rookie driver must win the championship to save her family's garage from ruthless competitors.",
    tagline: "Speed. Power. Glory.",
    cast: [
      { actor: "Zendaya", character: "Maya Cruz" },
      { actor: "Vin Diesel", character: "Rex Torino" },
      { actor: "Michelle Rodriguez", character: "Valentina" }
    ],
    posterPath: "assets/posters/velocity_racers.jpg",
    backdropPath: "assets/posters/velocity_racers.jpg"
  },
  {
    id: 18,
    title: "The Clockmaker's Secret",
    year: 2023,
    director: "Wes Anderson",
    runtime: 99,
    genres: ["Mystery", "Fantasy"],
    rating: 8.0,
    popularity: 77,
    overview: "In a whimsical European town, a young apprentice discovers that her master's clocks don't just tell time—they can manipulate it. But every second borrowed must be repaid.",
    tagline: "Time is precious. Use it wisely.",
    cast: [
      { actor: "Saoirse Ronan", character: "Elise Beaumont" },
      { actor: "Bill Murray", character: "Master Horowitz" },
      { actor: "Tilda Swinton", character: "The Time Keeper" }
    ],
    posterPath: "assets/posters/clockmakers_secret.jpg",
    backdropPath: "assets/posters/clockmakers_secret.jpg"
  },
  {
    id: 19,
    title: "Laughing Matters",
    year: 2024,
    director: "Judd Apatow",
    runtime: 112,
    genres: ["Comedy"],
    rating: 7.1,
    popularity: 73,
    overview: "A washed-up comedian gets one last chance at stardom when a viral video makes him an internet sensation. But staying relevant in the digital age is harder than any punchline.",
    tagline: "Fame is funny. Until it's not.",
    cast: [
      { actor: "Adam Sandler", character: "Danny Rivers" },
      { actor: "Jennifer Aniston", character: "Lisa Hart" },
      { actor: "Pete Davidson", character: "Young Comic" }
    ],
    posterPath: "assets/posters/laughing_matters.jpg",
    backdropPath: "assets/posters/laughing_matters.jpg"
  },
  {
    id: 20,
    title: "Eternal Eclipse",
    year: 2024,
    director: "Denis Villeneuve",
    runtime: 149,
    genres: ["Sci-Fi", "Drama"],
    rating: 9.2,
    popularity: 97,
    overview: "When the sun begins to die prematurely, humanity's last hope lies with a crew sent to reignite it. But as they approach the star, they discover the universe's darkest secret.",
    tagline: "Light the darkness.",
    cast: [
      { actor: "Cillian Murphy", character: "Dr. Cassian Vale" },
      { actor: "Rebecca Ferguson", character: "Commander Aria" },
      { actor: "Oscar Isaac", character: "Engineer Malik" }
    ],
    posterPath: "assets/posters/eternal_eclipse.jpg",
    backdropPath: "assets/posters/eternal_eclipse.jpg"
  }
];

// Helper functions
function getAllMovies() {
  return MOVIES_DATA;
}

function getMoviesByGenre(genre) {
  if (!genre || genre === 'All') return MOVIES_DATA;
  return MOVIES_DATA.filter(movie => 
    movie.genres.some(g => g.toLowerCase() === genre.toLowerCase())
  );
}

function searchMovies(query) {
  if (!query) return MOVIES_DATA;
  
  const lowerQuery = query.toLowerCase();
  return MOVIES_DATA.filter(movie => {
    const titleMatch = movie.title.toLowerCase().includes(lowerQuery);
    const directorMatch = movie.director.toLowerCase().includes(lowerQuery);
    const castMatch = movie.cast.some(c => 
      c.actor.toLowerCase().includes(lowerQuery) || 
      c.character.toLowerCase().includes(lowerQuery)
    );
    const genreMatch = movie.genres.some(g => g.toLowerCase().includes(lowerQuery));
    
    return titleMatch || directorMatch || castMatch || genreMatch;
  });
}

function getTrendingMovies(limit = 10) {
  return [...MOVIES_DATA]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit);
}

function getMovieById(id) {
  return MOVIES_DATA.find(movie => movie.id === id);
}

function getAllGenres() {
  const genres = new Set();
  MOVIES_DATA.forEach(movie => {
    movie.genres.forEach(genre => genres.add(genre));
  });
  return ['All', ...Array.from(genres).sort()];
}
