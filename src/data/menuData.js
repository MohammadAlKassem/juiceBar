const sizes = (values, labels = ["Small", "Medium", "Large"]) =>
  values.map((price, i) => ({ label: labels[i], price }));
const productImages = {
  lemonade: "/images/products/lemonade.jpg", "mint-lemonade": "/images/products/mint-lemonade.jpg", lemon: "/images/products/lemon.jpg", carrot: "/images/products/carrot.jpg", pomegranate: "/images/products/pomegranate.jpg", mango: "/images/products/mango.jpg", strawberry: "/images/products/strawberry.jpg", cocktail: "/images/products/cocktail.jpg", apple: "/images/products/apple.jpg", guava: "/images/products/guava.jpg", grapefruit: "/images/products/grapefruit.jpg", pineapple: "/images/products/pineapple.jpg", "pineapple-q": "/images/products/pineapple-q.jpg", avocado: "/images/products/avocado.jpg", hawaii: "/images/products/hawaii.jpg", "juice-bar": "/images/products/juice-bar.jpg", passion: "/images/products/passion.jpg", "mango-bottle": "/images/products/mango-bottle.jpg",
};
const item = (id, name, arabic, prices, category) => ({
  id,
  name,
  arabic,
  sizes: Array.isArray(prices)
    ? sizes(prices, prices.length === 2 ? ["Medium", "Large"] : undefined)
    : [{ label: "Standard", price: prices }],
  category,
  image: productImages[id],
});
const groups = {
  cups: [
    ["melon", "Melon", "شمام", [1.2, 2.5, 3.5]],
    ["lemonade", "Lemonade", "ليموناضة", [1, 1.5, 2]],
    ["mint-lemonade", "Minted Lemonade", "ليموناضة ونعنع", [1.2, 1.5, 2.2]],
    ["lemon", "Lemon", "ليمون", [1.2, 1.7, 2.5]],
    ["apple", "Apple", "تفاح", [1.5, 2, 2.5]],
    ["carrot", "Carrot", "جزر", [1.5, 2, 2.5]],
    ["pomegranate", "Pomegranate", "رمان", [2.2, 3.5, 4.5]],
    ["mango", "Mango", "منغا", [1.6, 2, 3]],
    ["strawberry", "Strawberry", "فريز", [1.5, 2, 3]],
    ["cocktail", "Cocktail", "كوكتيل", [1.5, 2, 3]],
    ["guava", "Guava", "جوافة", [1.5, 2, 3]],
    ["grapefruit", "Grapefruit", "غريب فروت", [1.2, 1.5, 2]],
    ["pineapple", "Pineapple", "اناناس", [2.5, 4, 5.5]],
  ],
  special: [
    ["clear", "Clear Cocktail", "كوكتيل شفاف", [2.5, 3.5, 4.5]],
    ["avocado", "Avocado", "افوكا", [3.5, 4.5, 5]],
    ["hawaii", "Hawaii", "هاواي", [2, 3, 3.5]],
    ["las-vegas", "Las Vegas", "لاس فيغاس", [1.5, 2.5, 3.5]],
    ["juice-bar", "Juice Bar", "جوس بار", [3.5, 4.5, 5.5]],
    ["passion", "Passion Fruit", "باشن فروت", [2, 3.5, 4]],
    [
      "passion-mango",
      "Passion Fruit + Mango",
      "باشن فروت + منغا",
      [1.5, 2.7, 3.5],
    ],
  ],
  ashta: [
    ["ashta", "Ashta Plate", "صحن قشطة", [5, 7, 9]],
    ["ashta-juice", "Ashta Juice Bar", "صحن جوس بار", [6, 8, 10]],
    ["ashta-fruit", "Ashta Fruit", "صحن فواكه", [4, 5, 6]],
  ],
  bottles: [
    ["mango-bottle", "Mango", "منغا", [2, 4.4]],
    ["strawberry-bottle", "Strawberry", "فريز", [2, 4.4]],
    ["guava-bottle", "Guava", "جوافة", [2, 4.4]],
    ["cocktail-bottle", "Cocktail", "كوكتيل", [2, 4.4]],
    ["melon-bottle", "Melon", "شمام", [2.5, 4.8]],
    ["pomegranate-bottle", "Pomegranate", "رمان", [3.5, 9]],
    ["lemonade-bottle", "Lemonade", "ليموناضة", [1.5, 3.8]],
    ["lemon-bottle", "Lemon", "ليمون", [1.7, 3.8]],
    ["apple-bottle", "Apple", "تفاح", [2, 4.4]],
    ["carrot-bottle", "Carrot", "جزر", [2, 4.4]],
    ["grapefruit-bottle", "Grapefruit", "غريب فروت", [1.5, 3.8]],
  ],
  qanani: [
    ["milk-honey", "Milk & Honey Banana", "موز حليب عسل", [2, 4]],
    ["pineapple-q", "Pineapple", "اناناس", [4, 7]],
    ["passion-q", "Passion Fruit", "باشن فروت", [3.5, 6]],
    ["passion-mango-q", "Passion Fruit + Mango", "باشن فروت + منغا", [2.7, 5]],
  ],
  crepes: [
    ["nutella-crepe", "Nutella", "نوتيلا", 4],
    ["lotus-crepe", "Lotus", "لوتس", 4],
    ["kinder-crepe", "Kinder", "كندر", 4],
    ["white-crepe", "White Chocolate", "وايت شوكولات", 3.3],
    ["pistachio-crepe", "Pistachio", "بيستاشيو", 5],
  ],
  waffles: [
    ["nutella-waffle", "Nutella", "نوتيلا", 4],
    ["lotus-waffle", "Lotus", "لوتس", 4],
    ["kinder-waffle", "Kinder", "كندر", 4],
  ],
  dessert: [
    ["rice-milk", "Rice Pudding", "رز بحليب", 1],
    ["custard", "Custard", "كاسترد", 1],
    ["jello", "Jello", "جلو", 1],
    ["moghli", "Extra Moghli", "مغلي اكسترا", 2.7],
    ["cake", "Cake", "كيك", 2.7],
  ],
  icecream: [
    ["bowl", "Bowl", "بول", 1],
    ["half-kilo", "Half Kilo", "نص كيلو", 5],
    ["kilo", "Kilo", "كيلو", 10],
  ],
};
const titles = {
  cups: ["Cups", "كاسات", "Freshly squeezed classics"],
  special: ["Special", "مميز", "Our colorful signatures"],
  ashta: ["Ashta", "قشطة", "Creamy, fruity indulgence"],
  bottles: ["Bottles", "قناني", "Take the freshness with you"],
  qanani: ["Qanani", "قناني", "Big blends for sharing"],
  crepes: ["Crepes", "كريب", "Sweet, warm and drizzled"],
  waffles: ["Waffles", "وافل", "Golden, crisp and delicious"],
  dessert: ["Dessert", "حلويات", "A little sweetness"],
  icecream: ["Ice Cream", "آيس كريم", "Cool down with a scoop"],
};
export const menuCategories = Object.entries(groups).map(([id, rows]) => {
  const [t, ar, k] = titles[id];
  return {
    id,
    title: t,
    arabicTitle: ar,
    kicker: k,
    description: `${k} made fresh at juice Bar .`,
    subcategories: [
      {
        id: `${id}-items`,
        title: t,
        arabicTitle: ar,
        items: rows.map((r) => item(r[0], r[1], r[2], r[3], id)),
      },
    ],
  };
});
