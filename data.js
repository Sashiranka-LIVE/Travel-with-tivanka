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

/* Photos that play inside the Sri Lanka shape ("Brighten your memorable days") */
const memorableSlides = ["proposal-beach", "birthday-van", "anniversary-hug", "anniversary-smile", "birthday-bus", "anniversary-table", "anniversary-kiss"];

/* Sri Lanka outline (Natural Earth, public domain), 200 x 359.2 units */
const lankaShape = { w: 200, h: 359.2, d: "M198.7,252.1L198.7,253.6L199.7,256.9L200,258.7L199.3,262.4L195.1,277L194.8,278.4L194.8,280.4L194.4,282.1L193.1,284.6L192.8,285.8L192.5,287.4L190.5,290.2L189.8,291.4L190.5,293.6L189.5,296.4L181,309.8L178,312.8L172.8,316.5L170.8,317.1L168.5,318.3L151.8,331.6L148.5,333.3L137.4,337.4L137.4,336L136.7,335.3L136.4,335.5L135.7,335.7L135.4,336.3L135.4,337.8L134.8,338.4L134.1,338.6L133.1,339.1L131.1,340.3L129.2,341.2L119.7,343.2L115.1,344.8L109.8,345.7L107.5,346.6L106.2,348.5L103.9,348L102.3,348.7L101.3,349L98,351.6L94.4,354.2L92.8,356.1L89.2,355.9L87.5,356.1L86.2,356.5L84.9,357.3L83,358.9L82.3,359L81.6,359.2L80,358.5L78.4,357.8L77.4,357.5L76.7,357.3L71.5,357.9L70.2,357.6L69.2,356.8L68.9,355.9L68.5,355.3L68.2,354.8L66.6,355.8L65.2,355.9L62.6,355.5L62.3,355.5L61.6,355.3L61.3,354.8L61,354.4L60.3,354.2L60,354.4L59.7,354.7L59.3,354.8L58.7,354.8L58.7,354.7L58.4,354.7L58,353.8L57.7,353.6L57.4,353.6L56.7,353.3L53.1,351.9L51.5,351.6L50.2,351.4L48.2,349.7L47.9,349.6L46.9,349.1L46.2,349.9L44.6,348.5L37,340.6L36.4,340.1L36.4,340L36.4,339.7L36.1,339.4L36.1,338.6L36.1,338.1L35.7,337.8L34.8,336.7L30.5,327.8L30.5,327L30.5,326.2L30.5,325.4L30.5,325L29.5,323.4L28.9,319.1L27.2,316.2L26.2,311.8L25.6,310.3L25.6,310.1L25.2,309.8L24.6,309.5L24.6,309L24.6,308.4L24.9,308.3L25.6,308.4L24.9,303.5L24.9,303.2L23,298.2L15.1,278.2L14.1,271.3L13.8,270.6L13.8,264L14.1,263.8L14.8,261.7L15.1,260.6L15.1,259.5L10.8,244L11.5,241.7L11.1,243.1L11.8,244L12.1,244.6L12.5,245.4L13.4,248.5L13.8,249.3L14.4,249.3L14.4,248.3L14.8,248L15.1,248L15.1,245.2L14.8,244L14.4,242.9L14.1,242.6L12.8,242.4L12.1,242L12.1,241.8L11.8,241.2L12.1,240.6L12.5,239.8L12.5,239.2L8.2,206.5L7.5,205.2L7.9,204.8L8.2,204.8L8.9,205.2L8.9,203.7L9.5,201.8L9.5,200.9L9.8,200L9.2,198.6L8.5,197.3L8.2,196.5L8.2,195.6L8.2,192.3L6.2,181.9L5.9,180.9L4.9,178.5L3.9,173.7L2.3,170L0,159.6L0,156.6L0.3,156.9L0.7,156.9L0.7,157.3L1,155.5L0.7,150.1L0,148.6L1.6,147.6L3,145.8L3.9,143.6L4.6,141.9L4.9,140.8L7.5,136.4L7.5,136.6L6.2,139.7L4.6,142.8L4.9,143.6L4.9,143.7L5.6,144.4L6.6,144.8L7.5,144.8L6.6,147.3L5.9,149.2L5.2,149.5L4.9,149.5L4.6,149.8L4.6,150.7L4.6,152.9L4.6,153.5L3,158.5L3,159.4L3,161.3L4.6,163.2L5.2,163.6L3.3,167.5L6.2,169.5L10.5,170L12.5,168.4L12.1,166.7L11.5,165.5L11.1,165L10.8,164.6L10.2,163.6L9.2,163L8.9,161.9L11.8,156.2L11.8,155.1L11.5,154.3L11.1,153.7L10.8,152.9L10.5,151.8L10.8,150L10.8,149.2L10.8,149L10.5,148.2L10.2,148.1L10.2,147.9L9.8,147.6L10.2,146.5L10.5,145.8L11.8,144.2L11.8,143.1L12.1,141.3L13.1,137.4L13.8,128.3L14.4,127.4L15.1,126.8L15.4,126.2L15.7,124.9L15.7,121L16.1,119.2L17.4,117.9L19,117L20,115.8L20.3,115.3L21.3,112.3L21.3,112.2L21.6,111.4L22.3,109.5L23.3,100.5L21,94.9L21.3,93.8L21.3,87.3L21,85.1L21,84L20.3,83.2L20,82.3L21,81.8L22,81.5L23,81.4L28.2,76.5L30.8,75.1L32.1,74.2L32.8,71.9L33.8,69.7L34.4,66.4L37.4,58.8L37.4,58.3L37.7,57.2L38.4,55L38.4,49.7L38.4,48.8L38.4,48.3L37.4,48.2L34.8,46.8L33.8,45.9L33.1,44.1L33.1,43.8L32.5,41.6L32.5,40.6L33.8,39.3L35.7,38.4L38,37.6L39.7,37.3L40.7,37L42.6,34.2L42.6,34L43,33.9L43.9,33.4L44.6,33.1L45.6,32.9L44.9,31.4L44.3,30.6L43.6,30L42.3,28.5L40.7,27.3L33.8,23.2L32.5,21.5L35.4,21.7L38.4,22.8L43.6,26.1L48.9,27.3L50.5,28.2L52.5,30.1L53.1,31L51.8,31.7L52.1,32.3L52.5,32.9L51.8,33.5L53.8,34.8L58.4,33.7L66.6,30.4L68.9,30.7L73.8,32L79.3,34.6L83.6,35.4L77.4,31.2L75.4,30.1L73.4,29.8L73.1,29.6L72.8,29.5L71.1,28.2L70.5,27.9L70.2,27.8L69.2,27.8L68.2,27.9L67.5,28.1L67.2,28.2L67.2,28.7L66.9,28.9L65.6,27.9L65.2,27.8L62,27.9L61.3,27.6L54.8,22L52.1,20.3L51.1,19.8L46.2,17.8L44.6,16.7L43.6,16.7L43.6,19L44.3,19.7L45.2,20.4L45.9,21.4L45.2,22.5L44.6,22.6L43.9,22.3L43.3,21.8L41.6,20.9L38.4,17.9L36.4,17.2L37.4,18.3L39,19.8L40,20.9L37.7,20.4L35.7,19.5L31.1,17.2L27.9,14.4L25.6,13.6L25.6,13.4L24.6,13L23.9,12.6L23.9,13.3L23,12.6L22.6,11.7L22.3,10.6L22,9.5L21.3,8.4L21,8L20,6.7L19.3,5.6L21.3,4.7L24.9,1.4L26.6,0.6L33.8,1.2L37.4,0.8L38.7,0.9L39.3,2.2L39.3,4.2L39.7,4.8L40.3,5.2L41,5.2L43.3,5.8L43.6,6.1L44.3,6.9L45.2,6.9L45.9,6.6L46.2,6.4L46.6,6.4L46.9,6.4L47.5,6.7L47.9,7L50.5,9.7L58.7,18.6L61.3,20.3L67.9,23.4L68.2,23.4L68.2,22.8L64.9,21.1L56.7,14.5L50.2,6.9L46.9,5.2L41.6,3.9L40.3,2.8L40,1.4L42,0.6L42.6,0.5L44.6,0.2L48.5,0L50.2,0.3L51.5,1.2L52.1,4.2L53.1,5.5L64.9,19.7L66.9,20.9L70.5,22.9L95.4,43.4L95.7,43.5L96.4,44.6L97.4,46L99.3,47.7L100.3,49.4L99.3,50.1L98.7,49.7L98.7,49.6L97.7,48.5L97,48.2L95.4,47.9L94.8,48L95.1,48.8L95.4,49.1L100,53.5L102,54.6L101,53.3L100.7,52.2L101,51.6L102.3,51.3L102.6,51.6L103.6,54.6L104.6,56.3L108.2,63.1L107.2,63L105.6,62.2L104.3,62.2L103.6,63.5L104.3,63.9L105.9,64.1L107.2,65L107.5,67L108.2,67L108.2,66.6L108.5,66.3L108.9,66.1L109.5,65.8L109.8,67.7L109.8,68L111.1,70.9L112.8,73.6L114.8,74.7L114.8,74.8L115.1,75L115.1,75.6L114.4,76.2L113.8,76.5L113.4,76.2L112.5,74.7L111.5,74L108.9,73.4L107.5,72.8L108.2,73.7L108.5,74.2L111.8,77.3L111.8,79L112.8,79.8L111.8,80.7L111.1,81.8L112.5,82.9L114.1,82.8L115.4,81.7L116.1,80L116.7,78.4L120,82.5L123,87.4L124.3,88.7L125.9,89.1L127.2,90.2L129.2,95.1L129.8,95.5L130.2,96.2L132.5,97.1L133.4,99.6L134.8,104.4L135.1,103.5L135.4,103.2L135.7,103.3L136.7,103.8L136.4,104.6L139,107.4L140,108.8L140,110.5L139.3,111.1L138.4,111.6L137.4,112.5L138,112.3L138.7,112.2L139,112L139.3,111.9L141.3,116.2L141.6,118.4L139.3,118.9L139.7,117.3L139,116.2L138,115.9L137.4,117.6L137.7,118.9L138.4,119.6L138.7,120.6L138,122L137.4,121.7L136.4,120.9L134.8,119.8L133.1,119.5L131.8,120.1L130.5,121.7L130.8,122.6L132.5,122.3L134.4,120.7L135.7,122.1L136.7,123.8L138,125.2L140.3,125.9L144.3,125.7L145.9,124.8L144.9,122.6L147.2,121.5L148.2,121.2L149.2,121.4L150.2,122L151.5,123.1L152.1,124.3L152.8,128L154.1,132.7L154.1,133.9L154.1,135.2L153.1,134.4L151.8,131.9L150.8,131.5L150.8,132.1L151.1,135L151.1,135.3L151.8,136.4L152.5,136.7L152.8,137.1L154.1,137.1L155.1,137.5L155.7,140.9L156.4,143.4L156.4,143.9L156.7,145.3L157,146.2L159,152.7L159.7,156.9L158,159.3L157,155.4L157,154.9L155.4,151L154.8,151L154.8,154L154.8,154.9L154.8,155.1L154.8,155.5L154.8,156.2L155.1,156.5L156.1,156.8L156.1,156.9L156.7,159L158.4,160.1L160,160.1L160.7,158L161,158L161.6,159.1L162,159.4L162.6,162.7L163.3,163.9L164.3,165L164.9,166.1L166.2,168.7L166.6,168.3L167.2,167.8L167.5,167.5L167.9,168.3L167.5,168.7L167.5,169.1L167.9,169.4L167.9,169.5L167.9,170L168.5,169.5L169.5,169.1L169.8,168.7L170.2,169.2L170.2,169.8L170.2,170.6L169.8,171.4L169.8,172L169.8,172.5L170.5,173.7L171.5,174.6L172.5,175.1L173.1,176.4L172.5,176.4L172.5,176.5L172.1,176.7L171.8,176.8L171.5,177.9L171.1,178.8L172.1,181.9L172.8,182.7L174.1,184.1L176.1,183.8L176.7,183.8L177.4,185.7L178,186.9L178.4,187.2L182.3,191.4L183.6,193.4L183.6,195.1L181.6,195.8L180.7,195.1L178.7,192.3L177.4,191.3L175.7,190.8L174.8,190.8L173.8,191.9L173.1,193.9L174.1,194.4L175.1,194.5L176.1,194.2L176.7,193.3L177.7,193.6L178.7,194.1L179,194.5L179.3,194.8L179.3,195.8L180.3,197L181.6,198.1L182.6,199.2L183.6,200.9L183,201.3L183,201.8L183.3,202.6L183.6,203.4L184.3,202.7L183.9,201.5L184.9,201.8L186.9,203.4L187.5,204.1L189.2,208.3L189.2,208.6L188.5,211L188.5,211.1L188.5,211.3L189.2,212.1L189.2,212.5L188.9,213.1L188.2,213.6L187.9,214.2L188.2,215L188.5,215.6L188.9,216.1L189.2,216.6L189.8,217.2L188.9,217.9L188.9,218.3L188.9,218.6L189.8,218.7L190.5,217.8L191.1,217.8L191.8,221.5L191.8,222.9L192.5,222.9L192.5,221.5L192.8,220.3L193.1,219.2L193.4,218.4L193.4,217.8L193.4,217.6L193.4,217L193.4,216.9L194.1,217L194.8,217.8L195.1,218.6L195.4,220.4L196.7,222.8L199,230.5Z" };
