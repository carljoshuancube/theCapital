// @ts-check
/* =====================================================================
   365 TV: ALL CONTENT LIVES IN THIS FILE
   ---------------------------------------------------------------------
   Everything here is SAMPLE content (names, prices, times, readings).
   Images: a relative path ("assets/Movies/Movies_01.jpg") or a full URL.
           A missing image shows a styled placeholder, never a broken icon.
   Videos: put a path or URL in `video`. A missing video falls back to a
           photo walkthrough, or to the mock player for entertainment.
   Entertainment images are found by folder + prefix + number, so replacing
   a file of the same name is enough. To override one: image: "path-or-url".
   =====================================================================

   @typedef {{ title:string, by:string, year:number, mins:number, stars:number,
     tags:string[], synopsis:string, eps?:number, seasons?:number,
     image?:string, video?:string }} MediaItem
   @typedef {{ id:string, name:string, folder:string, prefix:string,
     accent:string, kind:string, blurb:string, items:MediaItem[] }} Category
   @typedef {{ title:string, text:string, specs:string[], image:string }} Stop
   @typedef {{ id:string, name:string, price:number, mins:number, diet:string[],
     contains:string, text:string, image:string }} Dish
*/

/** Path to image n (1 to 10) of a HOTEL TV folder. */
const pic = (folder, prefix, n) => `assets/${folder}/${prefix}_${String(n).padStart(2, "0")}.jpg`;

const DATA = {
  brand: { name: "365 TV", property: "365 Eco Lodge" },
  guest: { name: "Tariro", surname: "Moyo", room: "Suite 7", suite: "The Acacia Suite", checkout: "Checkout 10:00" },
  wifi: { network: "365 Guest", password: "acacia365" },
  qr: { image: "assets/brand/qr-hoteltv.svg", label: "Continue on your phone", url: "www.zim365travel.com/hoteltv" },
  currency: "$",

  /* Room service orders: the TV shows a QR code that opens WhatsApp to this number with the order written out.
     Digits only, country code first, no + and no spaces. */
  whatsapp: { number: "263774280811", display: "+263 77 428 0811" },
  logo: "assets/brand/365-logo-white.png",
  healthImage: "assets/Room Tour/Room_Tour_01.jpg",
  waterShimmer: true,   // false turns off the moving light on the Hotel Health panels, for slower TVs

  /* ---------- VIDEO SLOTS: drop your MP4s in assets/videos ---------- */
  videos: {
    welcome: "",          // plays behind "Welcome to your room"
    room: "",
    conferencing: "",
    restaurant: "",
    home: ""                                                 // optional looping video behind Home
  },
  welcomeImage: "assets/Room Tour/Room_Tour_01.jpg",
  homeImage: "assets/Room Tour/Room_Tour_10.jpg",

  /** @type {Category[]} */
  categories: [
{ id: "comedy", name: "Stand-Up Comedy", folder: "Stand-Up Comedy", prefix: "StandUp_Comedy", accent: "#F0435F", kind: "Special",
  blurb: "Live sets from Harare, Lagos, Nairobi and Joburg", items: [
  { title: "Load Shedding Live", by: "Tawanda Chirwa", year: 2026, mins: 58, stars: 4.5, tags: ["standup", "satire", "harare"], synopsis: "Tawanda explains how a whole nation learned to cook, court and conduct funerals between seven and nine in the evening. Recorded over two sold-out nights, one of them by candlelight." },
  { title: "Makoti Problems", by: "Naledi Mokoena", year: 2025, mins: 52, stars: 5, tags: ["standup", "family", "joburg"], synopsis: "Newly married and already behind on the dishes, Naledi takes on in-laws, lobola committees and the aunt who counts the teaspoons before you leave." },
  { title: "Uncle From Overseas", by: "Kwabena Asare", year: 2025, mins: 61, stars: 4, tags: ["standup", "diaspora", "accra"], synopsis: "He left for London with one suitcase and came home with eleven cousins' shopping lists. Kwabena on accents that change at the airport and money that never arrives in time." },
  { title: "Table for Two", by: "Zuri & Femi", year: 2026, mins: 44, stars: 4.5, tags: ["doubleact", "couples", "nairobi"], synopsis: "A real couple, one microphone and a rule that nobody may walk off. Zuri and Femi settle six years of arguments and let the front row decide who was right." },
  { title: "Five Minutes to Stage", by: "Sipho Dube", year: 2024, mins: 73, stars: 4, tags: ["documentary", "backstage", "bulawayo"], synopsis: "A camera follows Sipho from the taxi rank to the wings on the biggest night of his career. Half concert, half confession, and all nerves." },
  { title: "My Mother Is in Row C", by: "Adaeze Obi", year: 2026, mins: 56, stars: 5, tags: ["standup", "storytelling", "lagos"], synopsis: "Adaeze promised a clean show because her mother bought a ticket. Her mother then laughed at everything she was not supposed to understand." },
  { title: "Rooftop Riot: Nairobi", by: "Various comedians", year: 2025, mins: 88, stars: 4.5, tags: ["showcase", "openair", "nairobi"], synopsis: "Seven comics, one rooftop and the whole city glittering behind them. A fast showcase of East Africa's new voices, hosted between gusts of wind." },
  { title: "Grown Man Knees", by: "Baba Themba", year: 2024, mins: 64, stars: 4.5, tags: ["standup", "midlife", "durban"], synopsis: "After thirty years on the road, Baba Themba needs a stool. He talks school WhatsApp groups, sensible shoes and the exact age at which a nap becomes a plan." },
  { title: "The Whole Row Laughed", by: "Hosted by Rudo Gumbo", year: 2025, mins: 48, stars: 4, tags: ["crowdwork", "improv", "live"], synopsis: "No script and no safety net. Rudo turns the house lights up and builds an entire hour out of the people who came to hide in the middle seats." },
  { title: "Notes From the Dressing Room", by: "Lindani Moyo", year: 2026, mins: 39, stars: 4, tags: ["newvoices", "behindthejoke", "short"], synopsis: "Lindani reads the jokes that never made the show, explains why they died, and accidentally writes the best set of his life while the interval bell rings." } ] },
{ id: "movies", name: "Movies", folder: "Movies", prefix: "Movies", accent: "#F2C230", kind: "Film",
  blurb: "African cinema, from noir to the far future", items: [
  { title: "The Lamplighter", by: "Tendai Marufu", year: 2025, mins: 118, stars: 4.5, tags: ["noir", "mystery", "crime"], synopsis: "Every night one street lamp stays on after the grid goes dark. A retired detective goes to find out who is paying for it, and why the last three people who asked have vanished." },
  { title: "Where the Hills Listen", by: "Amara Nwosu", year: 2024, mins: 107, stars: 4, tags: ["romance", "drama", "eastern highlands"], synopsis: "A land surveyor and a weaver meet over a boundary dispute neither family will drop. One harvest season is all they have to redraw the map." },
  { title: "Dust Over Meridian", by: "Kagiso Letsholo", year: 2026, mins: 134, stars: 5, tags: ["scifi", "adventure", "epic"], synopsis: "Captain Imani Sefu is the last pilot of the Kalahari colony programme. When a silent city appears on the horizon, she must decide whether it is a rescue or a warning." },
  { title: "Queen of the Stone City", by: "Farai Zvobgo", year: 2025, mins: 142, stars: 5, tags: ["historical", "royalty", "epic"], synopsis: "With her council divided and gold traders at the gates, a widowed queen has until the rains to hold a kingdom of stone together. She intends to do it without raising a sword." },
  { title: "Run the Night", by: "Bongani Khoza", year: 2026, mins: 101, stars: 4, tags: ["action", "thriller", "chase"], synopsis: "A courier opens the wrong parcel and has until sunrise to cross the city on foot. Everybody he trusts lives on the other side of it." },
  { title: "The Last Concerto", by: "Selam Tesfaye", year: 2024, mins: 112, stars: 4.5, tags: ["music", "drama", "classical"], synopsis: "The old opera house comes down on Monday. A young violinist breaks in every afternoon to finish the piece her teacher left unwritten." },
  { title: "Sekuru's Road", by: "Rutendo Hove", year: 2025, mins: 96, stars: 5, tags: ["family", "drama", "village"], synopsis: "Nine-year-old Tino is sent to his grandfather for one school holiday. They walk to the same shop every morning, and every morning the story gets longer." },
  { title: "The Woman in the Glass", by: "Yaw Mensah", year: 2025, mins: 99, stars: 4, tags: ["psychological", "horror", "suspense"], synopsis: "Efua inherits a house with a single piece of furniture. Her reflection moves a second late, and each day the delay grows longer." },
  { title: "Above the Cloud Line", by: "Lerato Maseko", year: 2026, mins: 110, stars: 4.5, tags: ["adventure", "survival", "mountain"], synopsis: "A guide who has never lost a climber goes back up alone for the one thing he left behind. A quiet, enormous film about weather and forgiveness." },
  { title: "Midnight in Mbare", by: "Josiah Katsande", year: 2024, mins: 124, stars: 4.5, tags: ["jazz", "period", "music"], synopsis: "Harare, 1962. A township saxophonist is offered a contract, a passport and a new name. He has one midnight set to decide which of them to keep." } ] },
{ id: "cooking", name: "Cooking", folder: "Cooking", prefix: "Cooking", accent: "#FF7A2F", kind: "Cookery",
  blurb: "Fire, clay pots and market kitchens", items: [
  { title: "High Flame", by: "Chef Tinashe Moyo", year: 2026, eps: 8, mins: 26, stars: 4.5, tags: ["firecooking", "vegetables", "quick"], synopsis: "Cast iron, hard heat and fifteen minutes on the clock. Chef Tinashe turns the week's market vegetables into food worth sitting down for." },
  { title: "The Garnish", by: "Chef Rumbi Ndlovu", year: 2025, eps: 6, mins: 32, stars: 4, tags: ["finedining", "plating", "modern african"], synopsis: "Rumbi rebuilds the dishes she grew up on for a tasting menu, starting with one question: what would Gogo say if she saw the plate?" },
  { title: "Gogo's Clay Pot", by: "Gogo Martha Sibanda", year: 2024, eps: 10, mins: 28, stars: 5, tags: ["traditional", "slowcooking", "village"], synopsis: "Three stones, a clay pot and seventy years of practice. Gogo Martha cooks road-runner chicken, pumpkin leaves and stories that take just as long to simmer." },
  { title: "Daily Bread", by: "Baker Simba Chuma", year: 2026, eps: 6, mins: 24, stars: 4.5, tags: ["baking", "sourdough", "grains"], synopsis: "Before sunrise at a neighbourhood bakery working with sorghum, millet and patience. Simba shows how to keep a starter alive through a power cut." },
  { title: "Night Market Coals", by: "Kofi Danso", year: 2025, eps: 8, mins: 35, stars: 5, tags: ["streetfood", "grill", "west africa"], synopsis: "Kofi follows the smoke through six cities after dark. Suya, nyama choma, sosaties and the grill masters who never write a recipe down." },
  { title: "Sweet Baobab", by: "Pastry chef Lindiwe Nkosi", year: 2026, eps: 5, mins: 22, stars: 4, tags: ["dessert", "chocolate", "baobab"], synopsis: "Baobab cream, marula caramel and single-origin chocolate from Ghana. Lindiwe layers indigenous flavours into desserts that crack, pour and disappear." },
  { title: "Sunday at the Chirwas'", by: "Grace & Peter Chirwa", year: 2025, eps: 12, mins: 30, stars: 4.5, tags: ["family", "homecooking", "greens"], synopsis: "One chopping board, two cooks and a standing disagreement about chillies. Easy family lunches built around covo, tomatoes and whoever turns up." },
  { title: "The Stew Season", by: "Chef Themba Zulu", year: 2024, eps: 7, mins: 29, stars: 4.5, tags: ["stews", "comfortfood", "winter"], synopsis: "Seven countries, seven bowls. From oxtail to groundnut beef, Themba learns why every family is certain its own stew is the only correct one." },
  { title: "Spice Road Kitchen", by: "Amina Yusuf", year: 2026, eps: 9, mins: 33, stars: 5, tags: ["spices", "swahili coast", "history"], synopsis: "Amina pounds her way from Zanzibar to Harar, tracing how cloves, cardamom and chilli reached the African pot and who has guarded the blends since." },
  { title: "One More Taste", by: "Chef Daniel Mutasa", year: 2025, eps: 6, mins: 41, stars: 4, tags: ["masterclass", "sauces", "technique"], synopsis: "A veteran chef on the hardest lesson in any kitchen: knowing when it is finished. A calm masterclass in seasoning, sauces and trusting your tongue." } ] },
{ id: "travel", name: "Travel", folder: "Travel", prefix: "Travel", accent: "#2FB7A3", kind: "Travel",
  blurb: "Rivers, ridges and roads across the continent", items: [
  { title: "The Smoke That Thunders", by: "Tafara Ncube", year: 2026, mins: 54, stars: 5, tags: ["victoria falls", "zambezi", "adventure"], synopsis: "Tafara grew up within earshot of Mosi-oa-Tunya but never saw it at every hour of one day. From first light to moonbow, he stays until the river shows him everything." },
  { title: "Golden Hour Drive", by: "Thandi & Marcus", year: 2025, eps: 6, mins: 38, stars: 4.5, tags: ["safari", "wildlife", "hwange"], synopsis: "Two guides, one open vehicle and no script. Thandi reads the tracks, Marcus reads the birds, and between them the bush gives up its secrets." },
  { title: "Eastern Highlands on Foot", by: "Nyasha Mapfumo", year: 2025, mins: 62, stars: 4.5, tags: ["hiking", "mountains", "zimbabwe"], synopsis: "Five days along the ridgelines from Nyanga to Chimanimani, carrying only what fits. Nyasha walks through cloud, tea country and a very cold river." },
  { title: "Barefoot at the Lake", by: "Ruvarashe Films", year: 2024, mins: 47, stars: 4, tags: ["slowtravel", "lake", "kariba"], synopsis: "He came to Kariba for a weekend and stayed a season. A slow, salt-free beach film about fishing villages, drowned forests and learning to do nothing well." },
  { title: "Wild Frame", by: "Kudzai Banda", year: 2026, eps: 8, mins: 31, stars: 4.5, tags: ["photography", "wildlife", "savannah"], synopsis: "Wildlife photographer Kudzai has one lens, one week and one animal per episode. The picture you see at the end is the only one he keeps." },
  { title: "Mokoro Mornings", by: "Boitumelo Kgosi", year: 2025, mins: 51, stars: 5, tags: ["okavango", "river", "botswana"], synopsis: "Dawn on the Okavango by dugout canoe, narrated by the poler's granddaughter. There is almost no music. The reeds and the hippos handle it." },
  { title: "Little Feet, Big Bush", by: "The Mlambo Family", year: 2026, eps: 10, mins: 25, stars: 4, tags: ["family", "lodges", "kids"], synopsis: "Can you take a six-year-old on safari? The Mlambos try ten lodges in ten weeks and report honestly on beds, bugs and bedtime." },
  { title: "Gate 14", by: "Chidi Eze", year: 2025, eps: 6, mins: 34, stars: 4, tags: ["cities", "airports", "culture"], synopsis: "Twenty-four hours, one African city, no hotel. Chidi lands with hand luggage and lets strangers decide what he does before the next boarding call." },
  { title: "Market Days", by: "Efua Boateng", year: 2024, eps: 8, mins: 29, stars: 4.5, tags: ["markets", "crafts", "weaving"], synopsis: "Baskets in Bolgatanga, beads in Maasai country, cloth in Bamako. Efua buys one thing in every market and spends the episode finding its maker." },
  { title: "Fireside Skies", by: "Lodge Originals", year: 2026, mins: 43, stars: 5, tags: ["stargazing", "campfire", "storytelling"], synopsis: "Pull up a chair. An astronomer and a storyteller share one fire and read the same southern stars in two completely different ways." } ] },
{ id: "business", name: "Business", folder: "Business", prefix: "Business", accent: "#5B8DEF", kind: "Business",
  blurb: "Founders, boardrooms and growing things", items: [
  { title: "The Corner Office", by: "Ruth Mawere", year: 2026, eps: 8, mins: 36, stars: 4.5, tags: ["leadership", "women in business", "interviews"], synopsis: "Ruth Mawere sits down with the women running Africa's banks, mines and airlines and asks each of them the same question: what did it cost?" },
  { title: "Pitch Perfect Harare", by: "Tonderai Mhlanga", year: 2025, eps: 10, mins: 42, stars: 4, tags: ["startups", "pitching", "funding"], synopsis: "Ten founders, six investors and one very long table. Watch real negotiations fall apart, recover and occasionally end in a signature." },
  { title: "The Handshake", by: "Joseph Banda", year: 2025, mins: 58, stars: 4.5, tags: ["partnership", "trade", "documentary"], synopsis: "A Zambian miller and a Zimbabwean grower built a cross-border company without a contract. Twelve years later, their children want one in writing." },
  { title: "Side Hustle Nation", by: "Chiedza Mare", year: 2026, eps: 12, mins: 21, stars: 4, tags: ["entrepreneurship", "remotework", "how to"], synopsis: "Short, practical episodes for people building something before breakfast. Pricing, invoicing and the courage to send the second reminder." },
  { title: "Built Here", by: "Architect Zanele Phiri", year: 2024, eps: 6, mins: 39, stars: 5, tags: ["architecture", "design", "cities"], synopsis: "Zanele Phiri designs with rammed earth, local timber and shade. Six buildings across six climates, from first sketch to the first rainy season." },
  { title: "Centre Stage", by: "Dr Wanjiru Kamau", year: 2026, mins: 48, stars: 4.5, tags: ["keynote", "innovation", "africa rising"], synopsis: "A keynote that emptied the coffee queue. Dr Kamau on why the next billion-dollar company will be built for customers who pay by the day." },
  { title: "Three Founders, One Table", by: "Studio Msasa", year: 2025, eps: 8, mins: 27, stars: 4, tags: ["teamwork", "startups", "creative"], synopsis: "They share an office, a bank account and strong opinions. Follow a small design studio through its first year of trading, all of it unedited." },
  { title: "The Long Game", by: "Elias Mutumwa", year: 2024, mins: 66, stars: 5, tags: ["legacy", "mentorship", "wealth"], synopsis: "At seventy, industrialist Elias Mutumwa is giving most of it away. He explains how he made it, what he regrets and why patience is still underpriced." },
  { title: "Green Money", by: "Farmer Tariro Gwatidzo", year: 2026, eps: 7, mins: 31, stars: 4.5, tags: ["agribusiness", "greenhouse", "export"], synopsis: "From forty seedling trays to three export contracts. Tariro opens her books and her greenhouses to show what farming looks like as a business." },
  { title: "After Hours", by: "Neo Molefe", year: 2025, eps: 9, mins: 44, stars: 4, tags: ["finance", "networking", "cities"], synopsis: "The deals nobody announces happen after six. Neo takes one executive per episode up to a rooftop, orders two soft drinks and lets them talk." } ] },
{ id: "podcasts", name: "Podcasts", folder: "Podcasts", prefix: "Podcasts", accent: "#A46BF5", kind: "Podcast",
  blurb: "Conversations worth staying up for", items: [
  { title: "Off the Record", by: "Tapiwa Shoko", year: 2026, eps: 42, mins: 55, stars: 4.5, tags: ["interviews", "culture", "currentaffairs"], synopsis: "Tapiwa asks the follow-up question. Unhurried interviews with musicians, ministers and mechanics about the part of the story that never makes the paper." },
  { title: "Good Morning, Msasa", by: "Vimbai Dube", year: 2026, eps: 120, mins: 28, stars: 5, tags: ["morning", "goodnews", "music"], synopsis: "A bright start to the day with Vimbai: good news from across the region, one new song and a recipe you can finish before the kettle boils." },
  { title: "Two Sides of the River", by: "Tendai & Mutinta", year: 2025, eps: 36, mins: 47, stars: 4.5, tags: ["zimbabwe", "zambia", "friendship"], synopsis: "He is from the south bank, she is from the north. Two friends compare everything from relish to weddings and never once agree on whose falls they are." },
  { title: "The Mixdown", by: "Producer K-Dot Sithole", year: 2025, eps: 24, mins: 39, stars: 4, tags: ["musicproduction", "beats", "studio"], synopsis: "One track, pulled apart fader by fader. Producers behind amapiano, Zimdancehall and Afro-soul hits explain the accident that made each song work." },
  { title: "Elders' Hour", by: "Sekuru Josphat Marange", year: 2024, eps: 60, mins: 33, stars: 5, tags: ["folklore", "oral history", "ngano"], synopsis: "Sekuru Josphat tells the old stories the way he heard them, slowly and with songs in the middle. Best listened to with the lights down." },
  { title: "Soft Life, Hard Questions", by: "Ayanda Khumalo", year: 2026, eps: 31, mins: 41, stars: 4, tags: ["wellness", "relationships", "work"], synopsis: "Rest, money, friendship and saying no to family. Ayanda and her guests look for a life that is gentler and still pays the rent." },
  { title: "Veranda Sessions", by: "Munashe Garwe", year: 2025, eps: 18, mins: 52, stars: 5, tags: ["conservation", "rangers", "wildlife"], synopsis: "Recorded on lodge verandas with rangers, trackers and scientists. Real field stories, with interruptions by whatever happens to be walking past." },
  { title: "We Shouldn't Laugh", by: "Blessing & Tino", year: 2026, eps: 77, mins: 63, stars: 4.5, tags: ["comedy", "friends", "storytime"], synopsis: "Best friends Blessing and Tino read out listeners' most embarrassing moments and fail, every single week, to remain professional about it." },
  { title: "Deep Cuts Radio", by: "DJ Anesu", year: 2025, eps: 45, mins: 58, stars: 4, tags: ["vinyl", "afrobeat", "archive"], synopsis: "DJ Anesu digs through the crates for sungura, highlife and township jazz you have never heard, then tracks down the people who played on it." },
  { title: "Tea With Nomsa", by: "Nomsa Tshuma", year: 2024, eps: 50, mins: 26, stars: 4.5, tags: ["calm", "books", "reflection"], synopsis: "One guest, one pot of rooibos and one book that changed their mind. A small, quiet show for the end of a long day." } ] },
{ id: "promotional", name: "Promotional", folder: "Promotional", prefix: "Promotional", accent: "#C9A26B", kind: "Lodge film",
  blurb: "What is happening around the lodge this week", items: [
  { title: "Welcome, You Are Home", by: "365 Lodge", year: 2026, mins: 3, stars: 5, tags: ["welcome", "lodge", "firststeps"], synopsis: "A cold hibiscus drink, a warm towel and a quick look around. Meet the team and find out where everything is before you unpack." },
  { title: "The Bush Spa", by: "365 Wellness", year: 2026, mins: 4, stars: 5, tags: ["spa", "massage", "outdoors"], synopsis: "Treatments under thatch with nothing between you and the acacias. See the marula oil massage, the river-stone ritual and this week's quiet hours." },
  { title: "Sundowners at the Infinity Pool", by: "365 Lodge", year: 2026, mins: 2, stars: 4.5, tags: ["sundowners", "pool", "couples"], synopsis: "Every evening from five. Sparkling wine, a mocktail of the day and the best seat in the valley as the sun drops behind the hills." },
  { title: "At Your Service", by: "Front of House", year: 2026, mins: 3, stars: 4.5, tags: ["reception", "concierge", "team"], synopsis: "Say hello to Rejoice and the front desk team. A short guide to what they can arrange, which is nearly everything, at nearly any hour." },
  { title: "Breakfast in Bed", by: "365 Kitchen", year: 2026, mins: 2, stars: 5, tags: ["roomservice", "breakfast", "fresh"], synopsis: "Garden fruit, warm croissants and highland coffee carried to your room. Order from this screen before ten and stay exactly where you are." },
  { title: "Your Private Veranda", by: "365 Lodge", year: 2025, mins: 3, stars: 4.5, tags: ["suites", "sunrise", "stillness"], synopsis: "Some mornings the best game drive is a chair and a pot of tea. How our verandas were placed to catch first light and the evening breeze." },
  { title: "The Ember Bar", by: "365 Bar", year: 2026, mins: 3, stars: 4, tags: ["cocktails", "bar", "evenings"], synopsis: "Bartender Tawanda smokes rosemary over an old fashioned and explains his house bitters, made from bark, citrus peel and a secret he will not share." },
  { title: "Arrive Easy", by: "365 Transfers", year: 2025, mins: 2, stars: 4.5, tags: ["transfers", "airport", "4x4"], synopsis: "From the arrivals hall to the lodge steps in one of our 4x4s. Cold water, open windows and a driver who knows where the elephants cross." },
  { title: "Sunrise Yoga Deck", by: "365 Wellness", year: 2026, mins: 4, stars: 5, tags: ["yoga", "sunrise", "wellness"], synopsis: "Forty-five minutes on the ridge deck as the mist lifts. All levels welcome, mats provided, and breakfast waits until you are ready." },
  { title: "Dinner Under the Acacia", by: "365 Kitchen", year: 2026, mins: 3, stars: 5, tags: ["privatedining", "lanterns", "romance"], synopsis: "One table, forty lanterns and a five-course menu cooked over coals. Our private bush dinner takes a single booking each evening." } ] },
{ id: "series", name: "Series", folder: "Series", prefix: "Series", accent: "#E4572E", kind: "Series",
  blurb: "Start one tonight, blame us tomorrow", items: [
  { title: "Ward 9", by: "Created by Thuli Mabaso", year: 2026, seasons: 3, eps: 24, mins: 46, stars: 4.5, tags: ["medical", "drama", "hospital"], synopsis: "Dr Nandi Zulu runs the night shift at the busiest public hospital in the city. She has too few beds, one honest friend and a secret in the records room." },
  { title: "Counsel for the People", by: "Created by Itai Maposa", year: 2025, seasons: 2, eps: 16, mins: 52, stars: 5, tags: ["legal", "drama", "justice"], synopsis: "Advocate Simon Chikore takes the cases nobody will be paid for. This season a village sues a mine, and his own brother is on the other side." },
  { title: "The Makonis", by: "Created by Fadzai Moyana", year: 2026, seasons: 4, eps: 48, mins: 24, stars: 4.5, tags: ["family", "comedy", "sitcom"], synopsis: "Two parents, two children, one bathroom and a steady stream of relatives who are only staying for the weekend. The warmest half hour on television." },
  { title: "Rainfall", by: "Created by Katlego Mothibi", year: 2025, seasons: 1, eps: 8, mins: 55, stars: 5, tags: ["crime", "detective", "slowburn"], synopsis: "Detective Obakeng only solves cases when it rains. When the drought ends after two years, eight cold files arrive on his desk in one night." },
  { title: "Jacaranda Avenue", by: "Created by Leah Ndoro", year: 2026, seasons: 2, eps: 20, mins: 32, stars: 4, tags: ["campus", "romance", "comingofage"], synopsis: "First year at university, when the jacarandas drop their flowers and everybody panics about exams. Two best friends promise not to fall in love." },
  { title: "Fire on the Pass", by: "Hosted by Chef Tinashe Moyo", year: 2026, seasons: 5, eps: 60, mins: 48, stars: 4.5, tags: ["cooking", "competition", "reality"], synopsis: "Sixteen cooks, one mystery basket and a clock that does not care. The continent's toughest kitchen contest returns with an all-indigenous larder." },
  { title: "Cut on the Bias", by: "Created by Abena Owusu", year: 2025, seasons: 2, eps: 18, mins: 41, stars: 4, tags: ["fashion", "drama", "ambition"], synopsis: "Seamstress Esi turns her aunt's garage into the most talked-about label in Accra. Then the aunt asks for the garage back." },
  { title: "Madam Matriarch", by: "Created by Yetunde Bello", year: 2024, seasons: 6, eps: 96, mins: 44, stars: 4.5, tags: ["family saga", "power", "legacy"], synopsis: "Mama Folake built an empire from one market stall. Now four children, two lawyers and a stranger with her late husband's eyes all want a share." },
  { title: "Zero Hour", by: "Created by Sibusiso Nene", year: 2026, seasons: 1, eps: 10, mins: 50, stars: 4.5, tags: ["cyber", "thriller", "tech"], synopsis: "At midnight every mobile money account in the country reads zero. Analyst Lwazi has ten hours, a locked building and a list of nine suspects." },
  { title: "Rangers of the Gorge", by: "Created by Mbuso Tembo", year: 2025, seasons: 3, eps: 27, mins: 45, stars: 5, tags: ["conservation", "adventure", "wildlife"], synopsis: "Sergeant Moses leads a small patrol across a very large park. Part adventure, part love letter to the people who walk so that elephants can." } ] },
  ],

  /* Home carousel: [category id, item number] */
  featured: [["movies",3],["series",10],["travel",1],["comedy",7],["cooking",3],["movies",4],["podcasts",5],["travel",10],["series",4],["business",9]],

  /* ---------- PLAN MY STAY ----------
     stay.arrive: the arrival date as "2026-12-28". Leave it "" and the stay starts today (good for demos).
     Prices are guide prices per person; reception confirms them in the quotation.
     activities: slots are the start times a guest can choose, max is the most guests at once.
     stayStyles: the suggested plans. Each entry is "activity id@start time" and must use one of its slots.
       first = arrival day, middle = the days between (used in order), last = departure day. */
  stay: { arrive: "", days: 4, maxDays: 7, guests: 2 },
  phonePage: "",   // after hosting, the web address of plan.html. The QR code then opens an illustrated plan on the guest's phone
  activityTypes: ["Safari", "Nature", "Culture", "Wellness", "Food and drink", "Travel"],
  activities: [
    { id: "dr", name: "Sunrise game drive", type: "Safari", mins: 180, price: 85, slots: ["05:30", "06:00"], max: 6, image: pic("Travel","Travel",2), text: "Leave before the light and watch the bush wake up. Coffee and rusks at the waterhole." },
    { id: "ph", name: "Photographer's safari", type: "Safari", mins: 300, price: 140, slots: ["05:30", "15:00"], max: 3, image: pic("Travel","Travel",5), text: "A small vehicle, a patient driver and a guide who understands light." },
    { id: "mk", name: "Mokoro on the river", type: "Safari", mins: 150, price: 70, slots: ["06:00", "16:30"], max: 4, image: pic("Travel","Travel",6), text: "Silent water, tall reeds and a poler who has known the channel all his life." },
    { id: "fw", name: "Gorge and falls walk", type: "Nature", mins: 240, price: 60, slots: ["07:00", "14:00"], max: 8, image: pic("Travel","Travel",1), text: "A guided walk along the viewpoints. You will get wet, and we will bring the raincoats." },
    { id: "hk", name: "Ridge hike", type: "Nature", mins: 210, price: 45, slots: ["07:00", "08:00"], max: 8, image: pic("Travel","Travel",3), text: "A steady climb above the morning cloud, with a long rest at the top." },
    { id: "lk", name: "Lake shore day", type: "Nature", mins: 240, price: 55, slots: ["09:00", "13:00"], max: 8, image: pic("Travel","Travel",4), text: "Bare feet, warm sand and a cool box packed by our kitchen." },
    { id: "gp", name: "Garden path walk", type: "Nature", mins: 60, price: 0, slots: ["10:00", "16:00"], max: 10, image: pic("Travel","Travel",7), text: "An easy walk with the gardener to see the birds, the herbs and what is for dinner." },
    { id: "st", name: "Fireside stargazing", type: "Nature", mins: 90, price: 40, slots: ["19:30", "21:00"], max: 10, image: pic("Travel","Travel",10), text: "One telescope, one storyteller and the whole southern sky." },
    { id: "mt", name: "Village market morning", type: "Culture", mins: 180, price: 35, slots: ["08:30", "10:00"], max: 8, image: pic("Travel","Travel",9), text: "Meet the weavers, taste the season's fruit and learn how to bargain politely." },
    { id: "cp", name: "Clay pot cooking", type: "Culture", mins: 120, price: 30, slots: ["11:00", "15:30"], max: 8, image: pic("Cooking","Cooking",3), text: "Three stones, a slow fire and Gogo's rules. You eat what you cook." },
    { id: "yg", name: "Sunrise yoga", type: "Wellness", mins: 45, price: 0, slots: ["05:45"], max: 12, image: pic("Promotional","Promotional",9), text: "Forty-five gentle minutes on the ridge deck as the mist lifts. Mats provided." },
    { id: "sp", name: "Bush Spa treatment", type: "Wellness", mins: 90, price: 75, slots: ["10:00", "12:00", "14:00", "16:00"], max: 2, image: pic("Promotional","Promotional",2), text: "Marula oil, warm river stones and nothing but birdsong." },
    { id: "vr", name: "Quiet time on your veranda", type: "Wellness", mins: 90, price: 0, slots: ["14:00", "15:00"], max: 10, image: pic("Promotional","Promotional",6), text: "Nowhere to be. We will bring a pot of tea if you ask." },
    { id: "bf", name: "Breakfast in your suite", type: "Food and drink", mins: 60, price: 18, slots: ["07:00", "08:00", "09:30"], max: 6, image: pic("Room Service Menu","Room_Service_Menu",1), text: "Poached eggs, garden fruit, croissants and good coffee, carried to your bed or veranda." },
    { id: "ln", name: "Lunch on the deck", type: "Food and drink", mins: 75, price: 22, slots: ["12:30", "13:30"], max: 10, image: pic("Conferencing","Conferencing",8), text: "Something light in the shade, with the bush for company." },
    { id: "sd", name: "Sundowners at the pool", type: "Food and drink", mins: 75, price: 18, slots: ["17:00", "17:30"], max: 10, image: pic("Promotional","Promotional",3), text: "Two loungers, two tall coolers and the best sky of the day." },
    { id: "dn", name: "Dinner in the main hall", type: "Food and drink", mins: 90, price: 28, slots: ["19:00", "19:30"], max: 10, image: pic("Conferencing","Conferencing",10), text: "Three courses under the thatch, with the doors open to the dusk." },
    { id: "bd", name: "Dinner under the acacia", type: "Food and drink", mins: 150, price: 65, slots: ["19:00"], max: 2, image: pic("Promotional","Promotional",10), text: "One table, forty lanterns and five courses cooked over coals." },
    { id: "gr", name: "Night grill", type: "Food and drink", mins: 120, price: 26, slots: ["19:00"], max: 10, image: pic("Cooking","Cooking",5), text: "Skewers, sadza and smoke. Come hungry and stand close to the fire." },
    { id: "eb", name: "The Ember Bar", type: "Food and drink", mins: 60, price: 14, slots: ["20:30", "21:00"], max: 10, image: pic("Promotional","Promotional",7), text: "A nightcap with smoked rosemary, with or without alcohol." },
    { id: "wl", name: "Welcome and lodge walk", type: "Travel", mins: 45, price: 0, slots: ["14:00", "15:00"], max: 10, image: pic("Promotional","Promotional",1), text: "A cold hibiscus drink, a warm towel and a gentle look around." },
    { id: "tr", name: "Transfer to the airport", type: "Travel", mins: 60, price: 25, slots: ["10:00", "12:00", "15:00"], max: 6, image: pic("Promotional","Promotional",8), text: "Your bags carried, cold water in the car and a driver who knows the road." }
  ],
  stayStyles: [
    { name: "Safari and river", text: "Early starts, big animals and slow evenings by the fire.",
      first: ["wl@14:00", "sd@17:00", "dn@19:00", "st@21:00"],
      middle: [["dr@05:30", "bf@09:30", "vr@14:00", "mk@16:30", "dn@19:00"], ["fw@07:00", "ln@12:30", "vr@14:00", "sd@17:30", "bd@19:00"], ["mk@06:00", "mt@10:00", "ln@13:30", "sd@17:00", "gr@19:00"], ["hk@07:00", "cp@11:00", "sp@14:00", "dn@19:00", "eb@21:00"], ["ph@05:30", "ln@12:30", "gp@16:00", "sd@17:30", "dn@19:30"]],
      last: ["yg@05:45", "bf@07:00", "gp@10:00", "tr@12:00"] },
    { name: "Slow and restful", text: "Late breakfasts, warm stones and very little to decide.",
      first: ["wl@15:00", "sd@17:00", "dn@19:00"],
      middle: [["yg@05:45", "bf@08:00", "sp@10:00", "vr@14:00", "sd@17:00", "bd@19:00"], ["bf@09:30", "cp@11:00", "vr@15:00", "sd@17:00", "st@19:30"], ["mk@06:00", "bf@09:30", "sp@14:00", "dn@19:30", "eb@21:00"], ["bf@08:00", "lk@09:00", "vr@15:00", "gr@19:00"], ["bf@09:30", "ln@12:30", "sp@14:00", "sd@17:30", "dn@19:30"]],
      last: ["bf@08:00", "gp@10:00", "tr@12:00"] },
    { name: "Family time", text: "Shorter days with plenty to touch, taste and chase. Reception will confirm any age limits.",
      first: ["wl@14:00", "gp@16:00", "gr@19:00"],
      middle: [["bf@07:00", "mt@08:30", "ln@12:30", "gp@16:00", "gr@19:00"], ["dr@06:00", "bf@09:30", "cp@15:30", "dn@19:00"], ["bf@08:00", "lk@09:00", "ln@13:30", "vr@15:00", "st@19:30"], ["fw@07:00", "ln@12:30", "gp@16:00", "dn@19:00"], ["hk@08:00", "ln@12:30", "vr@14:00", "gr@19:00"]],
      last: ["bf@08:00", "gp@10:00", "tr@12:00"] }
  ],

  /* ---------- WATCH PAGE ----------
     watchFeatured: the full-screen film (first in the list) and the side carousel, three at a time.
     watchLayouts: how each category is shown below it. Styles you can use for any category:
       poster, ranked, cinema, accordion, mosaic, spotlight, circles, wide
     When you have chosen, put its number in watchLayout and set layoutPicker to false. */
  watchFeatured: [["movies",3],["movies",4],["series",10],["movies",1],["travel",1],["series",4],["movies",10],["cooking",3],["comedy",7]],
  watchLayout: 1,
  layoutPicker: true,
  watchLayouts: [
    { name: "Variety", show: { movies: "ranked", series: "cinema", comedy: "accordion", cooking: "mosaic", travel: "spotlight", business: "poster", podcasts: "circles", promotional: "wide" } },
    { name: "Magazine", show: { movies: "mosaic", series: "accordion", comedy: "cinema", cooking: "mosaic", travel: "accordion", business: "cinema", podcasts: "circles", promotional: "mosaic" } },
    { name: "Guide", show: { movies: "spotlight", series: "spotlight", comedy: "spotlight", cooking: "spotlight", travel: "spotlight", business: "spotlight", podcasts: "spotlight", promotional: "spotlight" } }
  ],

  /** @type {Stop[]} */
  roomTour: [
    { title: "Your suite", text: "A thatched suite with rammed-earth walls that stay cool by day and give their warmth back at night. The stone path leads from the main lodge in four minutes.", specs: ["86 m² with deck", "Rammed earth and thatch", "Private plunge pool"] },
    { title: "The bedroom", text: "A king bed in reclaimed teak, dressed in cotton and a hand-loomed throw. The doors slide right back, so you can wake up to birdsong.", specs: ["King bed", "Reclaimed teak", "Blackout curtains"] },
    { title: "The sitting room", text: "Two deep chairs, a leadwood table and glass on two sides. The best light arrives about an hour before sunset.", specs: ["Opens to the deck", "Field guides on the table", "Ceiling fan"] },
    { title: "The writing desk", text: "A quiet desk facing the trees, for postcards or for the one email that cannot wait. Charging points are along the right-hand side.", specs: ["Universal sockets", "Reading lamp", "Strong Wi-Fi"] },
    { title: "The media wall", text: "You are looking at it. Films, lodge services and live property readings are all here. The baskets below hold spare blankets.", specs: ["65-inch screen", "Order from the sofa", "Extra blankets"] },
    { title: "The bathing room", text: "A hand-cast stone bath set against the bush. Water is heated by the sun, so an evening bath is warmest of all.", specs: ["Stone bath", "Solar-heated water", "Handmade soaps"] },
    { title: "The rain shower", text: "Lime-plastered walls, a teak floor and a skylight overhead. The water you use goes on to feed the kitchen garden.", specs: ["Skylight", "Refillable toiletries", "Greywater reuse"] },
    { title: "The vanity", text: "Twin basins cut from river stone on a single slab of teak. Fresh towels are on the shelf, and more are one request away.", specs: ["Twin stone basins", "Filtered tap water", "Hairdryer in the basket"] },
    { title: "The tea station", text: "Highland coffee, rooibos and a tin of ginger biscuits, all replaced daily. A guide will knock with fresh milk at six if you ask reception.", specs: ["Kettle and cafetière", "Local coffee", "No single-use pods"] },
    { title: "The veranda", text: "Your own stretch of deck over open bush. Impala usually pass in the late afternoon. Please keep the lantern lit after dark and call us if you would like an escort.", specs: ["West-facing", "Night escort on request", "Lantern and throws"] }
  ].map((s, i) => ({ ...s, image: pic("Room Tour", "Room_Tour", i + 1) })),

  /** @type {Stop[]} */
  conferencing: [
    { title: "The Baobab Conference Centre", text: "A stand-alone centre under one great thatched roof, a short boardwalk from the lodge. It runs on solar power for the whole of a daytime event.", specs: ["6 spaces", "Up to 120 guests", "Step-free access"] },
    { title: "Baobab Hall", text: "Our largest room, with a raised stage and a wall of glass. Doors open to the deck for breaks.", specs: ["120 theatre, 72 classroom", "5 m LED screen", "4 wireless mics"] },
    { title: "The Msasa Boardroom", text: "One live-edge table and twelve woven chairs, set slightly apart from everything else.", specs: ["12 boardroom", "75-inch screen", "Video conferencing"] },
    { title: "The Mopane Room", text: "A U-shape room for workshops and training, with long views when concentration needs a rest.", specs: ["18 U-shape, 30 theatre", "Two flip charts", "Natural light"] },
    { title: "The Stage", text: "Lectern, stage lighting and a full-width backdrop. Our technician is there from the sound check to the last question.", specs: ["Lectern microphone", "Stage lighting", "Technician included"] },
    { title: "The Breakaway Lounge", text: "Sofas and floor cushions for small groups, quick calls or a proper pause.", specs: ["24 lounge", "3 small groups", "Wi-Fi throughout"] },
    { title: "Tea and coffee breaks", text: "Pastries from our oven, fruit water and highland coffee, laid out when you want them.", specs: ["Two breaks a day", "Vegan and halal options", "No plastic bottles"] },
    { title: "The Delegates' Deck", text: "A shaded deck for lunches and conversations that go better outdoors.", specs: ["40 seated", "Shaded all day", "Buffet or plated"] },
    { title: "Your delegate pack", text: "Linen notebook, refillable pen and a stoneware cup to take home. We can add your logo with ten days' notice.", specs: ["Recycled paper", "Custom branding", "Made locally"] },
    { title: "Gala evenings", text: "Close the day with dinner under lanterns, doors open to the dusk and a fire on the deck.", specs: ["96 banquet", "Band and dance floor", "Bar until 23:00"] }
  ].map((s, i) => ({ ...s, image: pic("Conferencing", "Conferencing", i + 1) })),
  conferenceSpaces: ["Baobab Hall", "Msasa Boardroom", "Mopane Room", "Breakaway Lounge", "Delegates' Deck", "Whole centre"],

  /** @type {Dish[]} */
  menu: [
    { id: "d1", name: "Sunrise Breakfast Tray", price: 18, mins: 25, diet: ["Vegetarian"], contains: "Egg, gluten, milk", text: "Poached eggs on toasted sourdough, avocado, roasted tomatoes, croissants, mango and berries, with orange juice and a flat white." },
    { id: "d2", name: "Highveld Beef Fillet", price: 32, mins: 35, diet: ["Gluten free"], contains: "Milk, sulphites", text: "Grass-fed fillet, sliced pink, on chive mash with charred asparagus and a red wine jus." },
    { id: "d3", name: "Crisp-skin Kariba Bream", price: 26, mins: 30, diet: ["Pescatarian"], contains: "Fish, milk, gluten (bread roll)", text: "Pan-seared lake bream with lemon butter, crushed baby potatoes and garlic greens." },
    { id: "d4", name: "Oxtail, Sadza and Greens", price: 24, mins: 30, diet: ["House favourite"], contains: "Celery", text: "Oxtail braised for six hours in the clay pot, with white sadza and covo cooked down with onion." },
    { id: "d5", name: "The Ranger's Club", price: 16, mins: 20, diet: ["Contains pork"], contains: "Gluten, egg, milk, mustard", text: "Grilled chicken, crisp bacon, avocado and herb mayonnaise on toasted brioche, with rosemary fries." },
    { id: "d6", name: "Halloumi Garden Bowl", price: 15, mins: 15, diet: ["Vegetarian", "Gluten free"], contains: "Milk", text: "Grilled halloumi, roasted sweet potato, avocado, tomatoes and pumpkin seeds on leaves from our own garden." },
    { id: "d7", name: "Wood-fired Margherita", price: 17, mins: 20, diet: ["Vegetarian"], contains: "Gluten, milk", text: "Slow-proved dough, crushed tomato, fresh mozzarella and basil, blistered in the wood oven." },
    { id: "d8", name: "Flame-grilled Peri-Peri Chicken", price: 22, mins: 35, diet: ["Spicy", "Dairy free"], contains: "Egg (slaw)", text: "Half a free-range chicken over coals with bird's-eye chilli, charred lemon, potato wedges and slaw." },
    { id: "d9", name: "Molten Chocolate Pudding", price: 11, mins: 20, diet: ["Vegetarian"], contains: "Gluten, egg, milk", text: "Single-origin chocolate with a soft centre, vanilla ice cream and raspberries." },
    { id: "d10", name: "Sundowner Pair", price: 12, mins: 10, diet: ["Alcohol free", "Vegan"], contains: "No listed allergens", text: "Two tall coolers: blood orange with rosemary, and iced hibiscus with ginger and thyme." }
  ].map((d, i) => ({ ...d, image: pic("Room Service Menu", "Room_Service_Menu", i + 1) })),
  trayCharge: 3,

  reception: [
    { id: "housekeeping", icon: "broom", name: "Housekeeping", text: "Refresh the suite now", reply: "Housekeeping is on the way, usually within 20 minutes." },
    { id: "towels", icon: "towel", name: "Extra towels", text: "Two bath, two hand", reply: "Four fresh towels are on their way to you." },
    { id: "maintenance", icon: "wrench", name: "Maintenance", text: "Something needs fixing", reply: "Our maintenance team will knock shortly." },
    { id: "late", icon: "door", name: "Late checkout", text: "Ask to stay until 13:00", reply: "Reception will confirm your late checkout." },
    { id: "wake", icon: "alarm", name: "Wake-up call", text: "Choose your time", form: true },
    { id: "message", icon: "chat", name: "Message or callback", text: "Tell us what you need", form: true }
  ],
  quickMessages: ["Please call my room", "Please collect my tray", "I need a mosquito net fitted", "Please send more firewood", "I have a billing question"],

  tours: [
    { name: "Sunrise game drive", cat: "Safari", price: 85, hours: "3 hours", slots: ["05:30", "06:00"], max: 6, image: pic("Travel","Travel",2), text: "Leave before the light and watch the bush wake up. Coffee and rusks at the waterhole." },
    { name: "Gorge and falls walk", cat: "Nature", price: 60, hours: "4 hours", slots: ["07:00", "14:00"], max: 8, image: pic("Travel","Travel",1), text: "A guided walk along the viewpoints. You will get wet, and we will bring the raincoats." },
    { name: "Mokoro at first light", cat: "River", price: 70, hours: "2.5 hours", slots: ["06:00", "16:30"], max: 4, image: pic("Travel","Travel",6), text: "Silent water, tall reeds and a poler who has known the channel all his life." },
    { name: "Village market morning", cat: "Culture", price: 35, hours: "3 hours", slots: ["08:30", "10:00"], max: 8, image: pic("Travel","Travel",9), text: "Meet the weavers, taste the season's fruit and learn how to bargain politely." },
    { name: "Photographer's safari", cat: "Safari", price: 140, hours: "5 hours", slots: ["05:30", "15:00"], max: 3, image: pic("Travel","Travel",5), text: "A small vehicle, a patient driver and a guide who understands light." },
    { name: "Fireside stargazing", cat: "Evening", price: 40, hours: "1.5 hours", slots: ["19:30", "21:00"], max: 10, image: pic("Travel","Travel",10), text: "One telescope, one storyteller and the whole southern sky." }
  ],

  concierge: [
    { name: "Dinner under the acacia", when: "Tonight, one table", image: pic("Promotional","Promotional",10), text: "Five courses over coals, lit by forty lanterns.", ask: "Private bush dinner" },
    { name: "A treatment at the Bush Spa", when: "10:00 to 18:00", image: pic("Promotional","Promotional",2), text: "Ask for the marula oil massage. Late afternoon is quietest.", ask: "Spa treatment" },
    { name: "Sundowners at the pool", when: "From 17:00", image: pic("Promotional","Promotional",3), text: "We can hold the two loungers at the far end for you.", ask: "Poolside sundowners" },
    { name: "Sunrise yoga", when: "05:45, ridge deck", image: pic("Promotional","Promotional",9), text: "Mats are provided and beginners are very welcome.", ask: "Sunrise yoga place" }
  ],
  specialRequests: ["Birthday or anniversary surprise", "Flowers in the room", "Babysitter this evening", "Packed lunch for tomorrow", "Dietary needs for the kitchen", "Something else, please call me"],

  transferPlaces: ["The lodge", "Victoria Falls Airport", "Town centre", "Railway station", "Border post"],

  cars: [
    { name: "City hatchback", body: "hatch", seats: 5, bags: 2, gear: "Manual", fuel: "Petrol", price: 45, text: "Easy to park and light on fuel. Best for town and tarred roads." },
    { name: "Compact SUV", body: "suv", seats: 5, bags: 3, gear: "Automatic", fuel: "Hybrid", price: 75, text: "A little more height for gravel, with lower emissions." },
    { name: "Double cab 4x4", body: "cab", seats: 5, bags: 4, gear: "Manual", fuel: "Diesel", price: 110, text: "Park roads, sand and river crossings. Recovery kit included." },
    { name: "Family minibus", body: "van", seats: 9, bags: 8, gear: "Automatic", fuel: "Diesel", price: 130, text: "Room for everyone and all their luggage. Child seats on request." },
    { name: "Open safari vehicle", body: "safari", seats: 9, bags: 2, gear: "With driver", fuel: "Electric", price: 220, text: "Our silent electric game viewer, with a licensed guide at the wheel." }
  ],

  /* ---------- Hotel Health: starting points for the live simulation ---------- */
  telemetry: {
    internet: { down: 186, up: 92, latency: 18, devices: 47, uptime: "99.8%" },
    power: { load: 42, solarPeak: 68 },
    battery: { capacity: 240, soc: 82, generator: "Standby", fuel: 91, tested: "Tested Friday" },
    water: { level: 78, capacity: 60000, used: 8400, filtration: "Normal", source: "Borehole and rainwater" },
    pool: { temp: 27.4, target: 28, heating: "Solar heating on", filter: "Filter running", ph: 7.4 },
    weather: { temp: 29, humidity: 58, wind: 11, condition: "Partly cloudy", icon: "partly",
      later: [["partly", 0], ["storm", -3], ["cloud", -6]],
      outlook: [["storm", 30, 20, "Afternoon storms"], ["partly", 31, 20, "Mostly bright"], ["sun", 33, 21, "Clear and hot"]] }
  }
};
