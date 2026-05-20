import { Injectable } from '@angular/core';
import { Category, Product } from '../models/product.model';

const PRODUCTS: Product[] = [
  { id: 1, name: 'Kettle Chips', price: 209, emoji: '🥔', cat: 'snacks', aisle: 'A1', shelf: 'Shelf 1', slot: 'Slot 3', expiry: '2025-08-01', discount: null, desc: 'Thick-cut, hand-cooked kettle chips with a satisfying crunch. Made from quality potatoes and seasoned with sea salt.' },
  { id: 2, name: "Lay's Classic", price: 30, emoji: '🍟', cat: 'snacks', aisle: 'A1', shelf: 'Shelf 2', slot: 'Slot 1', expiry: '2025-07-15', discount: 10, desc: "India's favourite wafer-thin potato chips, lightly salted and perfectly crispy. A timeless snack for any occasion." },
  { id: 3, name: 'Oreo Cookies', price: 50, emoji: '🍪', cat: 'snacks', aisle: 'A2', shelf: 'Shelf 1', slot: 'Slot 2', expiry: '2025-09-01', discount: null, desc: 'Iconic chocolate sandwich cookies filled with sweet cream. Twist, lick, dunk — the classic way to enjoy Oreo.' },
  { id: 4, name: 'Dairy Milk Chocolate', price: 75, emoji: '🍫', cat: 'snacks', aisle: 'A2', shelf: 'Shelf 2', slot: 'Slot 4', expiry: '2025-10-01', discount: 15, desc: "Cadbury's signature smooth milk chocolate. Made with a glass and a half of fresh milk in every bar." },
  { id: 5, name: 'Pretzel Sticks', price: 120, emoji: '🥨', cat: 'snacks', aisle: 'A3', shelf: 'Shelf 1', slot: 'Slot 1', expiry: '2025-08-20', discount: null, desc: 'Crunchy baked pretzel sticks lightly dusted with sea salt. Great for snacking or pairing with dips.' },
  { id: 6, name: 'Popcorn Butter', price: 65, emoji: '🍿', cat: 'snacks', aisle: 'A1', shelf: 'Shelf 3', slot: 'Slot 2', expiry: '2025-07-30', discount: null, desc: 'Light and airy microwave popcorn with a rich butter flavour. Ready in minutes, perfect for movie nights.' },
  { id: 7, name: 'Kurkure Masala', price: 20, emoji: '🌶️', cat: 'snacks', aisle: 'A2', shelf: 'Shelf 3', slot: 'Slot 5', expiry: '2025-06-30', discount: null, desc: 'Spicy, crunchy corn puff snack with a bold masala flavour. A popular Indian snack loved by all ages.' },
  { id: 8, name: 'Pringles Original', price: 180, emoji: '🥫', cat: 'snacks', aisle: 'A3', shelf: 'Shelf 2', slot: 'Slot 3', expiry: '2025-09-15', discount: 20, desc: 'Uniformly shaped, stackable potato crisps in the iconic can. Lightly salted and impossibly snackable.' },
  { id: 9, name: 'Coca-Cola 500ml', price: 40, emoji: '🥤', cat: 'beverages', aisle: 'B1', shelf: 'Shelf 1', slot: 'Slot 1', expiry: '2025-12-31', discount: null, desc: 'The original sparkling cola — crisp, refreshing and unmistakably Coke. Best served ice cold.' },
  { id: 10, name: 'Minute Maid Orange', price: 35, emoji: '🍊', cat: 'beverages', aisle: 'B1', shelf: 'Shelf 2', slot: 'Slot 2', expiry: '2025-11-01', discount: null, desc: 'Refreshing orange juice drink packed with Vitamin C. A fruity pick-me-up any time of day.' },
  { id: 11, name: 'Red Bull 250ml', price: 125, emoji: '⚡', cat: 'beverages', aisle: 'B2', shelf: 'Shelf 1', slot: 'Slot 1', expiry: '2026-03-01', discount: null, desc: 'The original energy drink with caffeine, taurine, and B-vitamins. Gives you wings when you need them most.' },
  { id: 12, name: 'Bisleri Water 1L', price: 20, emoji: '💧', cat: 'beverages', aisle: 'B3', shelf: 'Shelf 1', slot: 'Slot 1', expiry: '2026-06-01', discount: null, desc: "Pure, safe and clean packaged drinking water from India's most trusted water brand." },
  { id: 13, name: 'Nescafé Classic', price: 180, emoji: '☕', cat: 'beverages', aisle: 'B2', shelf: 'Shelf 2', slot: 'Slot 3', expiry: '2026-01-01', discount: 10, desc: 'Rich, aromatic instant coffee made from the finest selected coffee beans. Wake up to a perfect cup every morning.' },
  { id: 14, name: 'Tropicana Apple', price: 99, emoji: '🍎', cat: 'beverages', aisle: 'B1', shelf: 'Shelf 3', slot: 'Slot 4', expiry: '2025-08-01', discount: null, desc: '100% pure squeezed apple juice with no added sugar or preservatives. A wholesome fruity refreshment.' },
  { id: 15, name: 'Sprite 500ml', price: 40, emoji: '🫧', cat: 'beverages', aisle: 'B4', shelf: 'Shelf 1', slot: 'Slot 2', expiry: '2025-12-31', discount: null, desc: 'Crisp, clear lemon-lime flavoured sparkling drink. Refreshing and thirst-quenching with a clean finish.' },
  { id: 16, name: 'Atta 5kg', price: 280, emoji: '🌾', cat: 'groceries', aisle: 'C1', shelf: 'Shelf 1', slot: 'Slot 1', expiry: '2025-10-01', discount: null, desc: 'Finely milled whole wheat flour ideal for making soft rotis, chapattis and parathas.' },
  { id: 17, name: 'Basmati Rice 1kg', price: 120, emoji: '🍚', cat: 'groceries', aisle: 'C1', shelf: 'Shelf 2', slot: 'Slot 3', expiry: '2026-01-01', discount: null, desc: 'Long-grain aromatic basmati rice that cooks light and fluffy. Perfect for biryani, pulao and everyday meals.' },
  { id: 18, name: 'Toor Dal 500g', price: 85, emoji: '🫘', cat: 'groceries', aisle: 'C2', shelf: 'Shelf 1', slot: 'Slot 2', expiry: '2026-06-01', discount: 5, desc: 'Split yellow pigeon peas — a staple protein-rich lentil used in dal, sambar and rasam.' },
  { id: 19, name: 'Sunflower Oil 1L', price: 165, emoji: '🫙', cat: 'groceries', aisle: 'C3', shelf: 'Shelf 1', slot: 'Slot 1', expiry: '2026-03-01', discount: null, desc: 'Light, mild-flavoured refined sunflower oil. Low in saturated fat and ideal for frying, sautéing and baking.' },
  { id: 20, name: 'Sugar 1kg', price: 55, emoji: '🍬', cat: 'groceries', aisle: 'C2', shelf: 'Shelf 2', slot: 'Slot 4', expiry: '2027-01-01', discount: null, desc: 'Fine white granulated sugar for everyday use in cooking, baking and beverages.' },
  { id: 21, name: 'Salt 1kg', price: 20, emoji: '🧂', cat: 'groceries', aisle: 'C2', shelf: 'Shelf 3', slot: 'Slot 1', expiry: '2027-01-01', discount: null, desc: 'Iodised table salt to season your food. An essential pantry staple for every kitchen.' },
  { id: 22, name: 'Pasta 500g', price: 80, emoji: '🍝', cat: 'groceries', aisle: 'C4', shelf: 'Shelf 1', slot: 'Slot 2', expiry: '2026-08-01', discount: null, desc: 'Durum wheat pasta in classic penne shape. Cooks in 10 minutes and pairs with any sauce.' },
  { id: 23, name: 'Garlic Paste 200g', price: 60, emoji: '🧄', cat: 'groceries', aisle: 'C5', shelf: 'Shelf 2', slot: 'Slot 5', expiry: '2025-09-01', discount: 10, desc: 'Smooth, concentrated garlic paste ready to use. Saves prep time and delivers an intense garlic flavour.' },
  { id: 24, name: 'Harpic Toilet Cleaner', price: 125, emoji: '🧴', cat: 'household', aisle: 'D1', shelf: 'Shelf 1', slot: 'Slot 1', expiry: '2027-01-01', discount: null, desc: 'Powerful toilet bowl cleaner that kills 99.9% of germs and removes tough stains with a fresh scent.' },
  { id: 25, name: 'Dettol Soap 3pk', price: 110, emoji: '🧼', cat: 'household', aisle: 'D1', shelf: 'Shelf 2', slot: 'Slot 3', expiry: '2026-06-01', discount: 15, desc: 'Antibacterial soap trusted by families for decades. Protects against 100 illness-causing germs.' },
  { id: 26, name: 'Vim Bar 200g', price: 30, emoji: '🍽️', cat: 'household', aisle: 'D2', shelf: 'Shelf 1', slot: 'Slot 2', expiry: '2027-01-01', discount: null, desc: 'Classic dishwashing bar that cuts through grease and leaves utensils sparkling clean.' },
  { id: 27, name: 'Odonil Air Freshener', price: 90, emoji: '🌸', cat: 'household', aisle: 'D2', shelf: 'Shelf 2', slot: 'Slot 4', expiry: '2026-12-01', discount: null, desc: 'Long-lasting air freshener that neutralises odours and fills your home with a pleasant floral fragrance.' },
  { id: 28, name: 'Broom', price: 149, emoji: '🧹', cat: 'household', aisle: 'D3', shelf: 'Shelf 1', slot: 'Slot 1', expiry: '2030-01-01', discount: null, desc: 'Sturdy household broom with soft bristles for effective sweeping on all floor types.' },
  { id: 29, name: 'Tissue Box 100pcs', price: 65, emoji: '🗂️', cat: 'household', aisle: 'D3', shelf: 'Shelf 2', slot: 'Slot 2', expiry: '2028-01-01', discount: null, desc: 'Soft, 2-ply facial tissues — gentle on skin and perfect for everyday use at home or office.' },
  { id: 30, name: 'Garbage Bags 30pk', price: 75, emoji: '🛍️', cat: 'household', aisle: 'D3', shelf: 'Shelf 3', slot: 'Slot 3', expiry: '2030-01-01', discount: 10, desc: 'Strong, leak-proof garbage bags suitable for kitchen, bathroom and outdoor bins.' },
  { id: 31, name: 'Veg Sandwich', price: 80, emoji: '🥪', cat: 'prepared', aisle: 'F1', shelf: 'Shelf 1', slot: 'Slot 1', expiry: '2025-04-22', discount: null, desc: 'Freshly prepared sandwich with garden vegetables, cheese and a spread of herb mayo on whole-grain bread.' },
  { id: 32, name: 'Veg Wrap', price: 120, emoji: '🌯', cat: 'prepared', aisle: 'F1', shelf: 'Shelf 2', slot: 'Slot 2', expiry: '2025-04-22', discount: null, desc: 'A wholesome whole-wheat wrap packed with grilled veggies, hummus and a zesty chipotle drizzle.' },
  { id: 33, name: 'Samosa 2pcs', price: 30, emoji: '🥟', cat: 'prepared', aisle: 'F2', shelf: 'Shelf 1', slot: 'Slot 3', expiry: '2025-04-21', discount: null, desc: 'Crispy golden pastry stuffed with spiced potato and peas. Made fresh daily in the store kitchen.' },
  { id: 34, name: 'Chicken Roll', price: 280, emoji: '🫔', cat: 'prepared', aisle: 'F2', shelf: 'Shelf 2', slot: 'Slot 1', expiry: '2025-04-21', discount: null, desc: 'Succulent grilled chicken tikka wrapped in a soft paratha with onions, chutney and lime juice.' },
  { id: 35, name: 'Pasta Salad', price: 350, emoji: '🥗', cat: 'prepared', aisle: 'F1', shelf: 'Shelf 3', slot: 'Slot 4', expiry: '2025-04-22', discount: 20, desc: 'Chilled penne pasta tossed with fresh vegetables, olives and a tangy Italian vinaigrette dressing.' },
  { id: 36, name: 'Veggie Pizza Slice', price: 180, emoji: '🍕', cat: 'prepared', aisle: 'F2', shelf: 'Shelf 3', slot: 'Slot 2', expiry: '2025-04-21', discount: null, desc: 'Loaded vegetable pizza slice with mozzarella, bell peppers, mushrooms and a rich tomato base.' },
  { id: 37, name: 'Amul Butter 100g', price: 55, emoji: '🧈', cat: 'dairy', aisle: 'E1', shelf: 'Shelf 1', slot: 'Slot 1', expiry: '2025-06-01', discount: null, desc: "India's most loved table butter — creamy, golden and made from fresh pasteurised cream." },
  { id: 38, name: 'Mother Dairy Curd', price: 40, emoji: '🥛', cat: 'dairy', aisle: 'E2', shelf: 'Shelf 1', slot: 'Slot 2', expiry: '2025-04-24', discount: null, desc: 'Thick, set dahi made from full-fat toned milk. Perfect for eating as-is or using in gravies and marinades.' },
  { id: 39, name: 'Cheddar Cheese 200g', price: 280, emoji: '🧀', cat: 'dairy', aisle: 'E3', shelf: 'Shelf 2', slot: 'Slot 3', expiry: '2025-08-10', discount: 15, desc: 'Aged cheddar with a sharp, tangy flavour. Ideal for sandwiches, omelettes, burgers and baked dishes.' },
  { id: 40, name: 'Farm Eggs 6pcs', price: 70, emoji: '🥚', cat: 'dairy', aisle: 'E1', shelf: 'Shelf 2', slot: 'Slot 4', expiry: '2025-05-05', discount: null, desc: 'Farm-fresh free-range eggs. Protein-rich and versatile — perfect for boiling, frying or baking.' },
  { id: 41, name: 'Lassi 200ml', price: 25, emoji: '🫗', cat: 'dairy', aisle: 'E2', shelf: 'Shelf 3', slot: 'Slot 1', expiry: '2025-04-23', discount: null, desc: "Chilled sweetened yoghurt drink blended smooth. A traditional Indian classic that's refreshing and filling." },
  { id: 42, name: 'Whole Wheat Bread', price: 45, emoji: '🍞', cat: 'bakery', aisle: 'G1', shelf: 'Shelf 1', slot: 'Slot 1', expiry: '2025-04-27', discount: null, desc: 'Soft, freshly baked whole wheat sandwich loaf with a hearty flavour and a good source of fibre.' },
  { id: 43, name: 'Croissant', price: 65, emoji: '🥐', cat: 'bakery', aisle: 'G1', shelf: 'Shelf 2', slot: 'Slot 2', expiry: '2025-04-21', discount: 25, desc: 'Flaky, buttery French-style croissant baked fresh every morning. Best enjoyed warm with jam or honey.' },
  { id: 44, name: 'Birthday Cake 500g', price: 699, emoji: '🎂', cat: 'bakery', aisle: 'G2', shelf: 'Shelf 1', slot: 'Slot 1', expiry: '2025-04-25', discount: null, desc: 'Moist, celebration-ready vanilla sponge cake with creamy frosting and colourful sprinkles on top.' },
  { id: 45, name: 'Gift Box', price: 1089, emoji: '🎁', cat: 'bakery', aisle: 'G2', shelf: 'Shelf 4', slot: 'Slot 2', expiry: '2026-12-31', discount: null, desc: 'Curated assorted gift box with premium chocolates, cookies and artisan sweets. Beautifully wrapped.' },
  { id: 46, name: 'Blueberry Muffin', price: 85, emoji: '🫐', cat: 'bakery', aisle: 'G1', shelf: 'Shelf 3', slot: 'Slot 3', expiry: '2025-04-23', discount: null, desc: 'Soft, fluffy bakery muffin bursting with fresh blueberries and a golden sugar-crisp top.' },
  { id: 47, name: 'Amul Ice Cream 500ml', price: 165, emoji: '🍨', cat: 'frozen', aisle: 'H1', shelf: 'Shelf 1', slot: 'Slot 1', expiry: '2025-12-31', discount: null, desc: 'Rich and creamy vanilla ice cream made with real milk and cream. A classic dessert for the whole family.' },
  { id: 48, name: 'Frozen Peas 500g', price: 75, emoji: '🫛', cat: 'frozen', aisle: 'H2', shelf: 'Shelf 1', slot: 'Slot 2', expiry: '2025-10-01', discount: null, desc: 'Flash-frozen garden peas that retain all their nutrients and vibrant colour. No thawing needed for cooking.' },
  { id: 49, name: 'Fish Fingers 400g', price: 260, emoji: '🐟', cat: 'frozen', aisle: 'H1', shelf: 'Shelf 2', slot: 'Slot 3', expiry: '2025-08-15', discount: 20, desc: 'Golden breaded fish fingers made from responsibly sourced white fish fillet. Oven or pan-fry ready.' },
  { id: 50, name: 'Frozen Fries 1kg', price: 210, emoji: '🍟', cat: 'frozen', aisle: 'H2', shelf: 'Shelf 2', slot: 'Slot 1', expiry: '2025-11-30', discount: null, desc: 'Classic straight-cut potato fries, pre-seasoned and ready to bake or air-fry to golden perfection.' },
  { id: 51, name: 'Vadilal Kulfi 6pk', price: 120, emoji: '🍦', cat: 'frozen', aisle: 'H1', shelf: 'Shelf 3', slot: 'Slot 4', expiry: '2025-09-30', discount: 10, desc: 'Traditional Indian kulfi popsicles in rich malai and rose flavours. Dense, creamy and irresistible.' },
];

const CATEGORIES: Category[] = [
  { id: 'all', label: 'All Products', emoji: '✨' },
  { id: 'snacks', label: 'Snacks', emoji: '🍿' },
  { id: 'beverages', label: 'Beverages', emoji: '🥤' },
  { id: 'groceries', label: 'Groceries', emoji: '🛒' },
  { id: 'household', label: 'Household', emoji: '🏠' },
  { id: 'prepared', label: 'Prepared Food', emoji: '🍽️' },
  { id: 'dairy', label: 'Dairy', emoji: '🥛' },
  { id: 'bakery', label: 'Bakery', emoji: '🍞' },
  { id: 'frozen', label: 'Frozen', emoji: '❄️' },
];

@Injectable({ providedIn: 'root' })
export class ProductCatalogService {
  readonly products = PRODUCTS;
  readonly categories = CATEGORIES;

  constructor() {
    localStorage.setItem('PRODUCTS', JSON.stringify(PRODUCTS));
  }

  discountedPrice(product: Product): number {
    return product.discount ? Math.round(product.price * (1 - product.discount / 100)) : product.price;
  }

  findProduct(productId: string | number): Product | undefined {
    return PRODUCTS.find((product) => String(product.id) === String(productId));
  }
}
