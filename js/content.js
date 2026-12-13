/*
  ─────────────────────────────────────────────────────────────
  SITE CONTENT — edit this file to update the website.
  ─────────────────────────────────────────────────────────────

  Images: brand photos go in images/brands/, reel covers in
  images/top_views/. Write the path below. If an image is missing, the card
  shows a faint logo tile instead, so nothing breaks.

  Links: paste the Instagram post/reel URL for each item
  (open the post → ••• → Copy link).

  TODO before launch:
  - Replace every `views` number with the real figure from the reel.
  - Replace every `link` with the real post URL.
  - Add the images.
*/

const SITE = {
  handle: "the_foodstuff_",
  instagram: "https://www.instagram.com/the_foodstuff_/",
  dm: "https://ig.me/m/the_foodstuff_",
  menuPage: "https://www.instagram.com/foodstuff.menu/",
  threads: "https://www.threads.net/@the_foodstuff_",
  facebook: "", // TODO: paste the Facebook page URL (leave empty to hide)
  email: "", // TODO: optional business email (leave empty to hide)

  stats: [
    { value: "6,100+", label: "Followers" },
    { value: "1,750+", label: "Posts" },
    { value: "2021", label: "Posting since" },
  ],

  areas: [
    "Boudha",
    "Jhamsikhel",
    "Kupondole",
    "Pimbahal",
    "Durbarmarg",
    "Basantapur",
    "Bhaktapur",
    "Chyasal",
    "Koteshwor",
  ],
};

/* Top viewed reels — sorted automatically by `views` (highest first). */
const TOP_VIEWS = [
  {
    title: "Mention that 'S' person — momo & achar",
    image: "images/top_views/mention-that-s-person.png",
    views: 2200000, // TODO real number, e.g. 48200
    link: "https://www.instagram.com/share/Hnk7boh3m",
  },
  {
    title: '"You should share a hobby together"',
    image: "images/top_views/share-hobby.png",
    views: 4361, // TODO
    link: "https://www.instagram.com/share/FcqsJJige",
  },
  {
    title: "Michael Grills — Cravings Combo Rs. 1,500",
    image: "images/brands/michael-grills.jpg",
    views: 1559, // TODO
    link: "https://www.instagram.com/share/F5iyxkOGG",
  },
  {
    title: "Holiday Inn Resort",
    image: "images/brands/holiday-inn-resort.jpg",
    views: 2908, // TODO
    link: "https://www.instagram.com/share/EEg8jn8Bd",
  },
  {
    title: "Xtreme Energy Drink",
    image: "images/brands/xtreme-energy-drink.jpg",
    views: 5479, // TODO
    link: "https://www.instagram.com/share/FaZToQ9Y_",
  },
];

/* Brand projects / collaborations. */
const BRANDS = [
  {
    name: "Michael Grills",
    type: "Restaurant",
    summary: "Promoted the Cravings Combo offer — a Rs. 1,500 grill platter.",
    image: "images/brands/michael-grills.jpg",
    link: "https://www.instagram.com/share/F5iyxkOGG",
  },
  {
    name: "Xtreme Energy Drink",
    type: "Beverage",
    summary: "Product feature reel for the Xtreme Energy Drink range.",
    image: "images/brands/xtreme-energy-drink.jpg",
    link: "https://www.instagram.com/share/FaZToQ9Y_",
  },
  {
    name: "Holiday Inn Resort",
    type: "Hotel & Dining",
    summary: "Stay and dining feature at Holiday Inn Resort.",
    image: "images/brands/holiday-inn-resort.jpg",
    link: "https://www.instagram.com/share/EEg8jn8Bd",
  },
  {
    name: "Loco Chips",
    type: "Snacks",
    summary: "Tasting and promotion for Loco Chips.",
    image: "images/brands/loco-chips.png",
    link: "https://www.instagram.com/share/EFsaXrLYq",
  },
];
