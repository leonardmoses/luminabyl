// Temporary product data until the catalog moves to Stripe or Supabase.
// Soap names and ingredients, and "Where Lillies Bloom", come from the product
// labels. Entries marked PLACEHOLDER have names made up from the photo: replace
// them. No prices have been supplied yet (null = "Price coming soon").
// stock = how many are left, updated by hand: a number shows "Only 6 left",
// 0 shows "Made to order" (still for sale, but made first), null shows nothing.
export const categories = [
  { id: "candles", title: "Candles" },
  { id: "soaps", title: "Soaps" },
  { id: "more", title: "More handmade pieces" },
];

const photo = (file, alt) => ({ src: `/products/${file}.jpg`, alt });

export const products = [
  {
    slug: "where-lillies-bloom-candle",
    category: "candles",
    name: "Where Lillies Bloom", // spelled as on the label
    tagline: "100% soy candle · 10 oz jar",
    description:
      "Pink wax topped with two calla lilies. Boxed with a verse inspired by Luke 12:27.",
    price: 15,
    stock: null,
    images: [
      photo("where-lillies-bloom-candle-2", "Pink candle seen from above, topped with two shimmering calla lilies"),
      photo("where-lillies-bloom-candle-1", "Where Lillies Bloom jar candle with a black lid"),
      photo("where-lillies-bloom-candle-3", "Kraft gift box with a verse inspired by Luke 12:27"),
    ],
    tone: "blush",
  },
  {
    slug: "pumpkin-spice-latte-candle",
    category: "candles",
    name: "Pumpkin Spice Latte",
    tagline: "Whipped-topping dessert candle",
    description:
      "A blush pumpkin-spice treat in glass, crowned with whipped wax, a dusting of cinnamon and a little pink pumpkin.",
    price: 15,
    stock: null,
    images: [photo("pumpkin-spice-latte-candle", "Glass candle with whipped topping and a pink pumpkin")],
    tone: "blush",
  },
  {
    slug: "sacred-treasure-candle",
    category: "candles",
    name: "Sacred Treasure",
    tagline: "100% natural soy candle · 6.6 oz",
    description:
      "Frankincense & Myrrh. Creamy wax decorated with green leaves and gold-flecked accents. Inspired by the gifts of the wise men (Matt 2:11).",
    price: 15,
    stock: null,
    images: [
      photo("sacred-treasure-candle-1", "Cream candle in glass decorated with green leaves and gold-flecked pieces"),
      photo("sacred-treasure-candle-2", "Sacred Treasure Frankincense & Myrrh candle in a kraft gift box"),
      photo("sacred-treasure-candle-3", "Top of the gift box with a verse from Matthew 2:11"),
    ],
    tone: "sage",
  },
  {
    slug: "chamomile-eucalyptus-soap",
    category: "soaps",
    name: "Chamomile & Eucalyptus",
    tagline: "Handmade soap",
    description:
      "Ingredients: Olive oil, Coconut oil, Sodium Hydroxide, Mica powder, Chamomile tea, and Eucalyptus essential oil.",
    price: 8,
    stock: 6,
    images: [photo("chamomile-eucalyptus-soap", "Dark green soap bar with a gold-dusted peach top")],
    tone: "sage",
  },
  {
    slug: "charcoal-lavender-soap",
    category: "soaps",
    name: "Charcoal & Lavender",
    tagline: "Handmade soap",
    // The label spells it "Charcole"; corrected here.
    description:
      "Ingredients: Olive oil, Coconut oil, Sodium Hydroxide, Charcoal powder, Lavender essential oil.",
    price: 8,
    stock: 1,
    images: [photo("charcoal-lavender-soap", "Two black and white swirled soap bars on a wooden slice")],
    tone: "sage",
  },
  {
    slug: "orange-pine-soap",
    category: "soaps",
    name: "Orange and Pine",
    tagline: "Handmade soap",
    description:
      "Ingredients: Olive oil, Coconut oil, Sodium Hydroxide, Mica powder, Orange and Pine essential oils.",
    price: 6,
    stock: 5,
    images: [photo("orange-pine-soap", "Pink and green soap bar with a shimmering textured top")],
    tone: "blush",
  },
  {
    slug: "winter-orange-spice-soap",
    category: "soaps",
    name: "Winter Orange Spice",
    tagline: "Handmade soap",
    description:
      "Ingredients: Olive oil, Coconut oil, Sodium Hydroxide, Mica powder, Orange, clove, and cinnamon essential oils.",
    price: 12,
    stock: 6,
    images: [
      photo("winter-orange-spice-soap-1", "Orange and cream soap bar topped with a clove and gold"),
      photo("winter-orange-spice-soap-2", "Winter Orange Spice soap in its paper label"),
    ],
    tone: "blush",
  },
  {
    slug: "christmas-holly-soap",
    category: "soaps",
    name: "Christmas Holly",
    tagline: "Handmade soap",
    description: "Rose and cream swirls with a gold-dusted top and a sculpted leaf.",
    price: 12,
    stock: 4,
    images: [photo("christmas-holly-soap", "Rose and cream swirled soap bar with a gold-dusted top and sculpted leaf")],
    tone: "blush",
  },
  {
    slug: "soap-party-favors",
    category: "more",
    name: "Soap Party Favors",
    tagline: "Set of 3 soaps",
    description: "Pink and cream daisy soaps with yellow centers. Each order comes with 3 soaps.",
    price: 2,
    stock: null,
    images: [
      photo("soap-party-favors-1", "Pink and cream daisy soaps in a white organza drawstring bag"),
      photo("soap-party-favors-2", "Box of pink and cream daisies on lilac paper shred"),
    ],
    tone: "blush",
  },
  {
    slug: "pumpkin-wax-melts",
    category: "more",
    name: "Pumpkin Wax Melts",
    tagline: "Gift bag",
    description: "Leaf and pumpkin shapes in autumn colors, tied with twine. Each order comes with 12 pieces.",
    price: 8,
    stock: null,
    images: [photo("pumpkin-wax-melts", "Clear bag of autumn leaf and pumpkin shapes tied with twine")],
    tone: "blush",
  },
  {
    slug: "winter-holly-wax-melts",
    category: "more",
    name: "Winter Holly Wax Melts",
    tagline: "Holiday shapes",
    description: "Red and green poinsettia, holly and leaf shapes for the holidays. Each order comes with 12 pieces.",
    price: 8,
    stock: null,
    images: [photo("winter-holly-wax-melts", "Red poinsettia and holly shapes with green leaves on a white plate")],
    tone: "sage",
  },
];

export function formatPrice(price) {
  return price == null ? "Price coming soon" : `$${price.toFixed(2)}`;
}

export function formatStock(stock) {
  if (stock == null) return null;
  if (stock <= 0) return "Made to order";
  return stock <= 10 ? `Only ${stock} left` : `${stock} left`;
}
