/* Travel With Tivanka — site data (no text here: all wording lives in i18n/*.js)
 *
 * PHOTOS: destination photos are hot-linked from Wikimedia Commons by file name.
 * GALLERY: to add a photo or video, copy the file into the gallery/ folder and add one line
 *          to the `gallery` list below (see the examples there).
 */
const agencyWhatsApp = "94774470090";
const facebookPage = "https://web.facebook.com/profile.php?id=100091669742969";

/* Wikimedia Commons image by file name (width: 960 for cards, 1280 for full-screen) */
const commons = (file, w = 960) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${w}`;

/* The six categories, in the order the home slideshow plays them.
 * `file` = Commons file name, `fb` = local fallback photo if the remote one fails. */
const categories = [
  { id: "history", file: "Sigiriya,_taken_from_Pidurangala_Rock.jpg", fb: "hero.jpg", items: [
    { id: "anuradhapura", file: "Ruwanwelisaya.jpg" },
    { id: "polonnaruwa", file: "Nissanka_Latha_Mandapaya.jpg" },
    { id: "sigiriya", file: "Sigiriya,_taken_from_Pidurangala_Rock.jpg", fb: "hero.jpg" },
    { id: "dambulla", file: "Exterior_of_Dambulla_cave_temple_2.jpg" },
    { id: "kandy", file: "Kandy_Sri_Lanka_Temple_of_the_tooth.jpg" },
    { id: "galle", file: "Galle_Fort_wall_and_lighthouse.jpg" }
  ]},
  { id: "culture", file: "Elephants_of_Kandy_Esala_Perahera.jpg", items: [
    /* dates: next festival days (Sri Lanka time). Christmas repeats every year automatically.
       Add new years' dates here when the government calendar is published. */
    { id: "new-year", file: "Sinhala_Tamil_New_Year_(Lighting_the_hearth).jpg", dates: ["2027-04-14"] },
    { id: "vesak", file: "Grandpass_Vesak_Thorana.jpg", dates: ["2027-05-19"] },
    { id: "poson", file: "Mihintale_Shirine.jpg", dates: ["2027-06-18"] },
    { id: "esala-perahera", file: "Elephants_of_Kandy_Esala_Perahera_(2).jpg", dates: [] },
    { id: "deepavali", file: "Diwali_Diyas_Lamps.jpg", dates: ["2027-10-28"] },
    { id: "christmas", file: "Christmas_crib_in_Sri_Lanka.jpg", yearly: "12-25" }
  ]},
  { id: "nature", file: "Nine_arches_bridge_bei_ella_2017-10-24_-_6.jpg", fb: "ella.jpg", items: [
    { id: "ella", file: "Nine_Arch_Bridge_Ella.jpg", fb: "ella.jpg" },
    { id: "nuwara-eliya", file: "Sri_Lanka,_Tea_plantations,_Nuwara_Eliya.jpg" },
    { id: "sinharaja", file: "Misty_Aurora_of_Sinharaja.jpg" },
    { id: "knuckles", file: "Knuckles_Range_Banner.JPG" },
    { id: "adams-peak", file: "The_Great_Adam's_peak.jpg" },
    { id: "diyaluma", file: "DIYALUMA_WATERFALL.jpg" }
  ]},
  { id: "adventure", file: "Catching_the_Wave.jpg",
    spot: { file: "Beach_of_Arugam_Bay.jpg", surfing: "A_surfer_at_the_wave.jpg", windsurfing: "Kitesurfing.JPG" },
    items: [
    { id: "rafting", file: "KitulgalaRafting-March2013-02.JPG" },
    { id: "slithering", file: "Kitulgala.jpg" },
    { id: "rock-climbing", file: "Ella,_Sri_Lanka,_Ella_rock.jpg" },
    { id: "zipline", file: "Ravana_Falls_(Ella).jpg" },
    { id: "jetski", file: "Bentota_River_in_Dharga,_Sri_Lanka.jpg" },
    { id: "banana-boat", file: "Sri_Lanka,_Bentota,_beach_(1).JPG" }
  ]},
  { id: "wildlife", file: "Sri_Lankan_Leopard_-_Yala_National_Park.jpg", items: [
    { id: "minneriya", file: "Elephants_at_Minneriya.jpg" },
    { id: "yala", file: "Leopard_on_stone_in_Yala_National_Park.jpg" },
    { id: "horton-plains", file: "World's_End,_Horton_Plains_National_Park,_Sri_Lanka.jpg" },
    { id: "whales", file: "Blue_whale_tale_Sri_Lanka.jpg", sea: true },
    { id: "turtles", file: "Turtle_Sanctuary,_Kosgoda_(9824634943).jpg", sea: true }
  ]},
  { id: "beach", file: "Mirissa_Strand_Sri_Lanka_(29779088050).jpg", fb: "coast.jpg", items: [
    { id: "snorkeling", file: "Pigeon_Island_National_Park,_Sri_Lanka.jpg" },
    { id: "leisure", file: "Wijaya_beach_Unawatuna_Sri_Lanka.jpg", fb: "coast.jpg" },
    { id: "beach-party", file: "Beach_Sunset_Ambalangoda.jpg" }
  ]}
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
 * Optional: thumb: "gallery/thumbs/my-photo.jpg" (smaller copy for faster loading), pos: "50% 30%" (focus point). */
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
  { id: "welcome-classic", src: "gallery/welcome-classic.jpg", thumb: "gallery/thumbs/welcome-classic.jpg", cat: "welcomes", pos: "50% 40%" }
];

/* Photos that play inside the "Brighten your memorable days" frame on the home page */
const memorableSlides = ["proposal-beach", "birthday-van", "anniversary-hug", "anniversary-smile", "birthday-bus", "anniversary-table", "anniversary-kiss"];

