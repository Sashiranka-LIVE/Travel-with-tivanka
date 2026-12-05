/* Travel With Tivanka — site data (no text here: all wording lives in i18n/*.js)
 *
 * PHOTOS: destination photos are hot-linked from Wikimedia Commons by file name.
 * GALLERY: to add a photo or video, copy the file into the gallery/ folder and add one line
 *          to the `gallery` list below (see the examples there).
 */
const agencyWhatsApp = "94774470090";
const facebookPage = "https://web.facebook.com/profile.php?id=100091669742969";

/* Wikimedia Commons image by file name (width: 960 for cards, 1280 for full-screen) */
/* local photos (images/...) are used as-is; anything else is a Wikimedia Commons file name */
const commons = (file, w = 960) => /^images\//.test(file) ? file : `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${w}`;

/* The six categories, in the order the home slideshow plays them.
 * `file` = Commons file name, `fb` = local fallback photo if the remote one fails. */
const categories = [
  { id: "history", seoTitle: "Sri Lanka History Tours — Sigiriya, Anuradhapura & Galle Fort", file: "Sigiriya_lion_rock_aerial_(29448590113).jpg", fb: "hero.jpg", pos: "35% 70%", items: [
    { id: "anuradhapura", file: "Ruwanwelisaya.jpg" },
    { id: "polonnaruwa", file: "Nissanka_Latha_Mandapaya.jpg" },
    { id: "sigiriya", file: "Sigiriya,_taken_from_Pidurangala_Rock.jpg", fb: "hero.jpg" },
    { id: "dambulla", file: "images/history-dambulla.jpg" },
    { id: "kandy", file: "Kandy_Sri_Lanka_Temple_of_the_tooth.jpg" },
    { id: "galle", file: "Galle_Fort_wall_and_lighthouse.jpg" }
  ]},
  { id: "culture", seoTitle: "Sri Lanka Festivals & Culture Tours — Kandy Perahera, Vesak, Avurudu", file: "Elephants_of_Kandy_Esala_Perahera.jpg", pos: "50% 40%",
    moments: ["kovil-procession", "village-kitchen", "market", "fruit-stall", "toddy", "temple-group"], /* our own photos shown on the Culture page */
    items: [
    /* dates: next festival days (Sri Lanka time). Christmas repeats every year automatically.
       Add new years' dates here when the government calendar is published. */
    { id: "new-year", file: "Sinhala_Tamil_New_Year_(Lighting_the_hearth).jpg", dates: ["2027-04-14"] },
    { id: "vesak", file: "Grandpass_Vesak_Thorana.jpg", dates: ["2027-05-19"] },
    { id: "poson", file: "Mihintale_Shirine.jpg", dates: ["2027-06-18"] },
    { id: "esala-perahera", file: "images/culture-fire-dancer.jpg", dates: [] },
    { id: "deepavali", file: "images/culture-oil-lamps.jpg", dates: ["2027-10-28"] },
    { id: "christmas", file: "Christmas_crib_in_Sri_Lanka.jpg", yearly: "12-25" }
  ]},
  { id: "nature", seoTitle: "Sri Lanka Nature Tours — Ella, Tea Country, Sinharaja & Waterfalls", file: "Nine_Arches_Bridge_in_Ella.jpg", fb: "ella.jpg", pos: "45% 50%", items: [
    { id: "ella", file: "Nine_Arch_Bridge_Ella.jpg", fb: "ella.jpg" },
    { id: "nuwara-eliya", file: "Sri_Lanka,_Tea_plantations,_Nuwara_Eliya.jpg" },
    { id: "sinharaja", file: "Misty_Aurora_of_Sinharaja.jpg" },
    { id: "knuckles", file: "Knuckles_Range_Banner.JPG" },
    { id: "adams-peak", file: "The_Great_Adam's_peak.jpg" },
    { id: "diyaluma", file: "DIYALUMA_WATERFALL.jpg" }
  ]},
  { id: "adventure", seoTitle: "Sri Lanka Adventure Tours — Rafting, Ella Rock Climb & Zip Line", file: "දඹුල්ල.jpg", pos: "50% 55%",
    spot: { file: "Beach_of_Arugam_Bay.jpg", surfing: "images/adventure-surfboards.jpg", windsurfing: "Kitesurfing.JPG" },
    items: [
    { id: "rock-climbing", file: "Ella,_Sri_Lanka,_Ella_rock.jpg", special: true },
    { id: "rafting", file: "Kelani_Ganga_Rafting_-_panoramio.jpg", fb: commons("KitulgalaRafting-March2013-02.JPG", 960) },
    { id: "rope-kitulgala", file: "Abseiling_Looking_up.jpg", fb: commons("Kitulgala.jpg", 960) },
    { id: "slithering", file: "Sliding_Rock.JPG", pos: "50% 45%", fb: commons("Kitulgala.jpg", 960) },
    { id: "zipline", file: "Flying_Fox.jpg", fb: commons("Ravana_Falls_(Ella).jpg", 960) },
    { id: "jetski", file: "Teenager_riding_a_jetski_splashing_on_the_Mekong.jpg", fb: commons("Bentota_River_in_Dharga,_Sri_Lanka.jpg", 960) },
    { id: "banana-boat", file: "Banana_Boat_Beras_Basah_2.JPG", fb: commons("Sri_Lanka,_Bentota,_beach_(1).JPG", 960) }
  ]},
  { id: "wildlife", seoTitle: "Sri Lanka Safari & Whale Watching — Yala, Minneriya & Mirissa", file: "Sri_Lankan_Leopard_(Panthera_pardus_kotiya)_.jpg", pos: "62% 40%", items: [
    { id: "minneriya", file: "Elephants_at_Minneriya.jpg" },
    { id: "yala", file: "Leopard_on_stone_in_Yala_National_Park.jpg" },
    { id: "horton-plains", file: "World's_End,_Horton_Plains_National_Park,_Sri_Lanka.jpg" },
    { id: "whales", file: "Blue_whale_tale_Sri_Lanka.jpg", sea: true },
    { id: "turtles", file: "Turtle_Sanctuary,_Kosgoda_(9824634943).jpg", sea: true }
  ]},
  { id: "beach", seoTitle: "Sri Lanka Beach Holidays — Snorkelling, Mirissa & South Coast", file: "Mirissa_sea_2.jpg", fb: "coast.jpg", pos: "50% 72%", items: [
    { id: "snorkeling", file: "Pigeon_Island_National_Park,_Sri_Lanka.jpg" },
    { id: "leisure", file: "images/beach-boats.jpg" },
    { id: "beach-party", file: "images/beach-sunset.jpg" }
  ]}
];

/* Full-moon Poya public holidays (Sri Lanka). Add the next year's dates when they are gazetted. */
const poyas = [
  ["2026-12-23", "Unduvap"], ["2027-01-22", "Duruthu"], ["2027-02-20", "Navam"], ["2027-03-22", "Madin"],
  ["2027-04-20", "Bak"], ["2027-05-19", "Vesak"], ["2027-06-18", "Poson"], ["2027-07-18", "Esala"],
  ["2027-08-16", "Nikini"], ["2027-09-15", "Binara"], ["2027-10-15", "Vap"], ["2027-11-13", "Il"], ["2027-12-13", "Unduvap"]
];

const journeys = [
  { id: "rock-rail", file: "Sigiriya,_taken_from_Pidurangala_Rock.jpg", fb: "hero.jpg", pick: "sigiriya" },
  { id: "southern-shore", file: "Galle_Fort_wall_and_lighthouse.jpg", fb: "coast.jpg", pick: "galle" },
  { id: "across-island", file: "Nine_Arch_Bridge_Ella.jpg", fb: "ella.jpg", pick: "ella" }
];

/* GALLERY — our own photos and videos.
 * cat: celebrations | welcomes | tours | feedback | videos
 * Add a photo:  { src: "gallery/my-photo.jpg", cat: "tours", caption: "Tea country tour, 2027" },
 * Add a video:  { src: "gallery/my-clip.mp4", poster: "gallery/my-clip.jpg", type: "video", cat: "videos", caption: "Rafting day" },
 * Optional: thumb: "gallery/thumbs/my-photo.jpg" (smaller copy for faster loading), pos: "50% 30%" (focus point).
 * Watermark: run add-watermark.py on new photos first (see README) so they carry the Travel With Tivanka logo. */
const gallery = [
  { id: "proposal-beach", src: "gallery/proposal-beach.jpg", thumb: "gallery/thumbs/proposal-beach.jpg", cat: "celebrations", pos: "50% 45%" },
  { id: "birthday-van", src: "gallery/birthday-van.jpg", thumb: "gallery/thumbs/birthday-van.jpg", cat: "celebrations", pos: "50% 45%" },
  { id: "anniversary-table", src: "gallery/anniversary-table.jpg", thumb: "gallery/thumbs/anniversary-table.jpg", cat: "celebrations", pos: "50% 50%" },
  { id: "welcome-couple", src: "gallery/welcome-couple.jpg", thumb: "gallery/thumbs/welcome-couple.jpg", cat: "welcomes", pos: "50% 35%" },
  { id: "anniversary-smile", src: "gallery/anniversary-smile.jpg", thumb: "gallery/thumbs/anniversary-smile.jpg", cat: "celebrations", pos: "55% 40%" },
  { id: "welcome-group", src: "gallery/welcome-group.jpg", thumb: "gallery/thumbs/welcome-group.jpg", cat: "welcomes", pos: "50% 50%" },
  { id: "anniversary-hug", src: "gallery/anniversary-hug.jpg", thumb: "gallery/thumbs/anniversary-hug.jpg", cat: "celebrations", pos: "60% 35%" },
  { id: "birthday-bus", src: "gallery/birthday-bus.jpg", thumb: "gallery/thumbs/birthday-bus.jpg", cat: "celebrations", pos: "55% 50%" },
  { id: "welcome-gift", src: "gallery/welcome-gift.jpg", thumb: "gallery/thumbs/welcome-gift.jpg", cat: "welcomes", pos: "50% 40%" },
  { id: "anniversary-kiss", src: "gallery/anniversary-kiss.jpg", thumb: "gallery/thumbs/anniversary-kiss.jpg", cat: "celebrations", pos: "50% 35%" },
  { id: "welcome-classic", src: "gallery/welcome-classic.jpg", thumb: "gallery/thumbs/welcome-classic.jpg", cat: "welcomes", pos: "50% 40%" },
  { id: "village-kitchen", src: "gallery/village-kitchen.jpg", thumb: "gallery/thumbs/village-kitchen.jpg", cat: "tours" },
  { id: "kovil-procession", src: "gallery/kovil-procession.jpg", thumb: "gallery/thumbs/kovil-procession.jpg", cat: "tours" },
  { id: "market", src: "gallery/market.jpg", thumb: "gallery/thumbs/market.jpg", cat: "tours" },
  { id: "fruit-stall", src: "gallery/fruit-stall.jpg", thumb: "gallery/thumbs/fruit-stall.jpg", cat: "tours" },
  { id: "toddy", src: "gallery/toddy.jpg", thumb: "gallery/thumbs/toddy.jpg", cat: "tours" },
  { id: "temple-group", src: "gallery/temple-group.jpg", thumb: "gallery/thumbs/temple-group.jpg", cat: "tours" },
  { id: "village-lunch", src: "gallery/village-lunch.jpg", thumb: "gallery/thumbs/village-lunch.jpg", cat: "tours" },
  { id: "boat-couple", src: "gallery/boat-couple.jpg", thumb: "gallery/thumbs/boat-couple.jpg", cat: "tours" },
  { id: "lagoon-fisherman", src: "gallery/lagoon-fisherman.jpg", thumb: "gallery/thumbs/lagoon-fisherman.jpg", cat: "tours" },
  { id: "evening-beach", src: "gallery/evening-beach.jpg", thumb: "gallery/thumbs/evening-beach.jpg", cat: "tours" },
  { id: "sunset-sky", src: "gallery/sunset-sky.jpg", thumb: "gallery/thumbs/sunset-sky.jpg", cat: "tours" },
  { id: "palm-sunset", src: "gallery/palm-sunset.jpg", thumb: "gallery/thumbs/palm-sunset.jpg", cat: "tours" },
  { id: "quiet-bay", src: "gallery/quiet-bay.jpg", thumb: "gallery/thumbs/quiet-bay.jpg", cat: "tours" },
  { id: "coast-lagoon", src: "gallery/coast-lagoon.jpg", thumb: "gallery/thumbs/coast-lagoon.jpg", cat: "tours" },
  { id: "infinity-pool", src: "gallery/infinity-pool.jpg", thumb: "gallery/thumbs/infinity-pool.jpg", cat: "tours" },
  { id: "palm-pool", src: "gallery/palm-pool.jpg", thumb: "gallery/thumbs/palm-pool.jpg", cat: "tours" }
];

/* Photos that play inside the "Brighten your memorable days" frame on the home page */
const memorableSlides = ["proposal-beach", "birthday-van", "anniversary-hug", "anniversary-smile", "birthday-bus", "anniversary-table", "anniversary-kiss"];


/* cache-bust the watermarked photos whenever the watermark changes */
const PHOTO_V = "mix1";
gallery.forEach(g => { ["src", "thumb", "poster"].forEach(k => { if (g[k] && g[k].startsWith("gallery/")) g[k] += "?v=" + PHOTO_V; }); });
