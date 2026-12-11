const STORAGE_KEYS = {
  THEME: "campusmart_theme",
  MODE: "campusmart_mode",
  WISHLIST: "campusmart_wishlist",
  USER_ITEMS: "campusmart_user_items",
  ORDERS: "campusmart_orders"
};

const ORDER_STAGES = [
  "Order Placed",
  "Seller Confirmed",
  "Out for Campus Delivery",
  "Delivered"
];

const LOCATIONS = [
  "Main Gate",
  "Hostel A & B",
  "Hostel C & D",
  "Library Square",
  "Science Complex",
  "Student Center"
];

const SELLERS = [
  { name: "Brian Omondi", phone: "0712345678" },
  { name: "Faith Akinyi", phone: "0723456789" },
  { name: "Kevin Otieno", phone: "0734567890" },
  { name: "Mercy Chebet", phone: "0745678901" },
  { name: "Dennis Mwangi", phone: "0756789012" },
  { name: "Sharon Atieno", phone: "0767890123" }
];

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=75";

function makeProductImage(title) {
  const t = String(title || "").toLowerCase();
  const photoMap = [
    {
      keys: ["macbook", "elitebook", "thinkpad", "latitude", "pavilion", "vivobook", "aspire", "xps", "ideapad", "chromebook", "probook", "zbook", "surface", "legion", "monitor", "printer", "laptop"],
      url: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=75"
    },
    {
      keys: ["iphone", "samsung", "redmi", "tecno", "infinix", "oppo", "nokia", "pixel", "itel", "realme", "oneplus", "phone"],
      url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=75"
    },
    {
      keys: ["earphone", "earbud", "headphone", "headset", "speaker", "mic", "watch", "soundbar"],
      url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=75"
    },
    {
      keys: ["cable", "charger", "adapter", "power bank", "extension", "ups", "mouse", "keyboard", "ssd", "flash", "ram", "hub", "webcam"],
      url: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=75"
    },
    {
      keys: ["calculator", "textbook", "notebook", "book", "arduino", "lab", "pen", "drawing", "dictionary"],
      url: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=75"
    },
    {
      keys: ["kettle", "stove", "cooker", "pan", "flask", "chair", "table", "duvet", "fan", "iron", "blender", "toaster"],
      url: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=600&q=75"
    },
    {
      keys: ["backpack", "bag", "sneaker", "hoodie", "shirt", "football", "guitar", "dumbbell", "helmet"],
      url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=75"
    }
  ];

  const found = photoMap.find((entry) => entry.keys.some((k) => t.includes(k)));
  if (found) return found.url;

  const safeTitle = String(title || "Campus Item").slice(0, 22).replace(/[<>&"]/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260"><rect width="400" height="260" fill="#1e293b"/><text x="200" y="135" font-family="Arial" font-size="18" font-weight="bold" fill="#fff" text-anchor="middle">${safeTitle}</text></svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const CATALOG_300_TITLES = [
  // Laptops & Computers (1-20)
  ["HP EliteBook 840 G5 (Core i5, 8GB, 256GB SSD)", "Laptops & Computers", 28500],
  ["Lenovo ThinkPad T480 (Core i5, 16GB, 512GB SSD)", "Laptops & Computers", 31000],
  ["Apple MacBook Air M1 (8GB RAM, 256GB SSD)", "Laptops & Computers", 74000],
  ["Dell Latitude 5490 (Core i7, 16GB, 512GB SSD)", "Laptops & Computers", 34500],
  ["HP ProBook 450 G6 (Core i5, 8GB, 256GB SSD)", "Laptops & Computers", 29500],
  ["Lenovo IdeaPad 3 (Core i3, 8GB, 256GB SSD)", "Laptops & Computers", 36000],
  ["Asus VivoBook 15 (Core i5, 8GB, 512GB SSD)", "Laptops & Computers", 46500],
  ["Acer Aspire 5 (Ryzen 5, 8GB, 512GB SSD)", "Laptops & Computers", 43000],
  ["Dell XPS 13 9370 (Core i7, 16GB, 512GB SSD)", "Laptops & Computers", 52000],
  ["HP Pavilion x360 Touch (Core i5, 8GB, 256GB)", "Laptops & Computers", 39500],
  ["Dell Chromebook 14 (4GB RAM, 64GB eMMC)", "Laptops & Computers", 15500],
  ["Lenovo ThinkPad X1 Carbon Gen 6 (Core i7)", "Laptops & Computers", 44000],
  ["HP EliteBook 830 G6 (Core i5, 8GB, 256GB SSD)", "Laptops & Computers", 30500],
  ["Apple MacBook Pro 13 (2019, Core i5, 256GB)", "Laptops & Computers", 58000],
  ["Dell Latitude 7490 (Core i5, 8GB, 256GB SSD)", "Laptops & Computers", 29000],
  ["HP ZBook 15 G5 Workstation (Core i7, 16GB)", "Laptops & Computers", 49500],
  ["Microsoft Surface Laptop 3 (Core i5, 8GB)", "Laptops & Computers", 41000],
  ["Lenovo Legion 5 Gaming Laptop (Ryzen 5, GTX 1650)", "Laptops & Computers", 68000],
  ["24-Inch Dell Full HD IPS External Monitor", "Laptops & Computers", 13500],
  ["HP LaserJet Pro Compact Student Printer", "Laptops & Computers", 14800],

  // Mobile Phones (21-40)
  ["Samsung Galaxy A15 (128GB, 6GB RAM)", "Mobile Phones", 19500],
  ["Xiaomi Redmi Note 13 (256GB, 8GB RAM)", "Mobile Phones", 22500],
  ["Apple iPhone 11 (128GB, Factory Unlocked)", "Mobile Phones", 34000],
  ["Apple iPhone 13 (128GB, Midnight)", "Mobile Phones", 58500],
  ["Tecno Camon 30 (256GB, 8GB RAM)", "Mobile Phones", 26500],
  ["Infinix Hot 40 Pro (256GB, 8GB RAM)", "Mobile Phones", 18500],
  ["Samsung Galaxy A25 5G (128GB, 6GB RAM)", "Mobile Phones", 27500],
  ["Samsung Galaxy S21 5G (128GB, 8GB RAM)", "Mobile Phones", 36500],
  ["Google Pixel 6a (128GB, 6GB RAM)", "Mobile Phones", 31500],
  ["Oppo A58 (128GB, 6GB RAM)", "Mobile Phones", 21000],
  ["Redmi 13C (128GB, 6GB RAM)", "Mobile Phones", 14800],
  ["Tecno Spark 20 (128GB, 8GB RAM)", "Mobile Phones", 15500],
  ["Infinix Smart 8 (64GB, 4GB RAM)", "Mobile Phones", 11200],
  ["Nokia C32 (64GB, 4GB RAM)", "Mobile Phones", 11800],
  ["Itel P55 5G (128GB, 6GB RAM)", "Mobile Phones", 13500],
  ["Realme C55 (128GB, 6GB RAM)", "Mobile Phones", 17900],
  ["Apple iPhone XR (64GB, Coral)", "Mobile Phones", 24500],
  ["Samsung Galaxy A05s (128GB, 4GB RAM)", "Mobile Phones", 15200],
  ["OnePlus Nord CE 3 Lite (128GB, 8GB RAM)", "Mobile Phones", 26000],
  ["Nokia 105 Dual SIM Campus Backup Phone", "Mobile Phones", 2200],

  // Electronics & Accessories (41-170)
  ["Type-C Fast Charging Cable (1m)", "Electronics & Accessories", 350],
  ["Braided Type-C to Type-C Cable (2m)", "Electronics & Accessories", 550],
  ["Micro-USB Data Cable", "Electronics & Accessories", 250],
  ["iPhone Lightning Charging Cable", "Electronics & Accessories", 450],
  ["3-in-1 Multi-Charging Cable", "Electronics & Accessories", 500],
  ["20W USB-C Fast Wall Adapter", "Electronics & Accessories", 1200],
  ["33W Dual-Port Fast Charger", "Electronics & Accessories", 1600],
  ["65W GaN Laptop & Phone Charger", "Electronics & Accessories", 3200],
  ["10,000mAh Oraimo Slim Power Bank", "Electronics & Accessories", 1800],
  ["20,000mAh Fast Charge Power Bank", "Electronics & Accessories", 2800],
  ["30,000mAh Solar Power Bank", "Electronics & Accessories", 3600],
  ["Magnetic Wireless Power Bank", "Electronics & Accessories", 2900],
  ["Qi Wireless Charging Pad", "Electronics & Accessories", 1300],
  ["Adjustable Desk Phone Stand", "Electronics & Accessories", 450],
  ["Foldable Pocket Phone Holder", "Electronics & Accessories", 300],
  ["Ring Light with Phone Tripod", "Electronics & Accessories", 1750],
  ["Flexible Octopus Phone Tripod", "Electronics & Accessories", 650],
  ["Selfie Stick with Bluetooth Remote", "Electronics & Accessories", 850],
  ["Tempered Glass Screen Protector (iPhone)", "Electronics & Accessories", 300],
  ["Privacy Screen Protector (Samsung)", "Electronics & Accessories", 450],
  ["Matte Anti-Glare Screen Protector", "Electronics & Accessories", 350],
  ["Clear Shockproof Phone Case", "Electronics & Accessories", 400],
  ["Silicone Matte Phone Case", "Electronics & Accessories", 450],
  ["Waterproof Phone Pouch", "Electronics & Accessories", 350],
  ["Phone Camera Lens Kit (Wide & Macro)", "Electronics & Accessories", 950],
  ["Mobile Gaming Trigger Buttons", "Electronics & Accessories", 600],
  ["Clip-On Phone Cooling Fan", "Electronics & Accessories", 1100],
  ["OTG USB-C to USB-A Adapter", "Electronics & Accessories", 250],
  ["USB-C to 3.5mm Headphone Jack Adapter", "Electronics & Accessories", 300],
  ["Lightning to 3.5mm Audio Adapter", "Electronics & Accessories", 400],
  ["Car Vent Magnetic Phone Mount", "Electronics & Accessories", 650],
  ["Bike Handlebar Phone Mount", "Electronics & Accessories", 750],
  ["PopSocket Grip Holder", "Electronics & Accessories", 200],
  ["Phone Lanyard & Neck Strap", "Electronics & Accessories", 250],
  ["SIM Card Ejector & Adapter Kit", "Electronics & Accessories", 150],
  ["MicroSD to SD Card Reader", "Electronics & Accessories", 300],
  ["USB-C Multi-Card Reader", "Electronics & Accessories", 850],
  ["Mini Clip-On Selfie LED Light", "Electronics & Accessories", 500],
  ["Phone Stylus Capacitive Pen", "Electronics & Accessories", 400],
  ["Camera Lens Protector Ring", "Electronics & Accessories", 250],
  ["Wired In-Ear Earphones (3.5mm)", "Electronics & Accessories", 450],
  ["Type-C Wired Earphones", "Electronics & Accessories", 650],
  ["TWS Wireless Earbuds", "Electronics & Accessories", 1400],
  ["Active Noise-Cancelling Earbuds", "Electronics & Accessories", 2600],
  ["Over-Ear Bluetooth Headphones", "Electronics & Accessories", 2400],
  ["Studio Wired Monitoring Headphones", "Electronics & Accessories", 3500],
  ["Gaming Headset with Mic", "Electronics & Accessories", 2200],
  ["Neckband Bluetooth Earphones", "Electronics & Accessories", 1100],
  ["Bone Conduction Sports Earphones", "Electronics & Accessories", 2500],
  ["Mini Portable Bluetooth Speaker", "Electronics & Accessories", 1300],
  ["Waterproof Shower Bluetooth Speaker", "Electronics & Accessories", 1500],
  ["Rechargeable Bass Boost Speaker", "Electronics & Accessories", 2700],
  ["Clip-On Lavalier Microphone (Type-C)", "Electronics & Accessories", 900],
  ["Wireless Dual Lavalier Mic Set", "Electronics & Accessories", 2100],
  ["USB Condenser Podcast Microphone", "Electronics & Accessories", 3400],
  ["Microphone Pop Filter & Boom Arm", "Electronics & Accessories", 1600],
  ["Digital Voice Recorder (16GB)", "Electronics & Accessories", 2300],
  ["Fitness Tracker Smart Band", "Electronics & Accessories", 1500],
  ["AMOLED Bluetooth Calling Smartwatch", "Electronics & Accessories", 3200],
  ["Silicone Smartwatch Strap (20mm)", "Electronics & Accessories", 350],
  ["Magnetic Milanese Watch Band", "Electronics & Accessories", 650],
  ["Smartwatch Magnetic Charging Dock", "Electronics & Accessories", 500],
  ["Earphone Silicone Case Cover", "Electronics & Accessories", 250],
  ["Replacement Memory Foam Ear Tips", "Electronics & Accessories", 200],
  ["Headphone Hard Carrying Case", "Electronics & Accessories", 600],
  ["3.5mm Audio Splitter Cable", "Electronics & Accessories", 300],
  ["Aux-to-Aux Braided Cable (1.5m)", "Electronics & Accessories", 350],
  ["Bluetooth 5.3 USB Audio Receiver", "Electronics & Accessories", 550],
  ["Mini FM Radio & MP3 Player", "Electronics & Accessories", 950],
  ["Karaoke Wireless Handheld Mic", "Electronics & Accessories", 1450],
  ["Acoustic Foam Isolation Pad", "Electronics & Accessories", 700],
  ["Earbud Cleaning Pen Kit", "Electronics & Accessories", 300],
  ["Desktop RGB Soundbar", "Electronics & Accessories", 2400],
  ["Walkie-Talkie Pair (Campus Event)", "Electronics & Accessories", 3800],
  ["Hearing Protection Study Earmuffs", "Electronics & Accessories", 1100],
  ["Wireless Optical Mouse", "Electronics & Accessories", 750],
  ["Silent Click Rechargeable Mouse", "Electronics & Accessories", 1100],
  ["Ergonomic Vertical Wireless Mouse", "Electronics & Accessories", 1650],
  ["RGB Wired Gaming Mouse", "Electronics & Accessories", 1300],
  ["Bluetooth Slim Mouse", "Electronics & Accessories", 1200],
  ["Compact Wireless Keyboard", "Electronics & Accessories", 1500],
  ["Mechanical TKL Keyboard (Blue Switch)", "Electronics & Accessories", 3600],
  ["Backlit Membrane Keyboard", "Electronics & Accessories", 1900],
  ["Wireless Keyboard & Mouse Combo", "Electronics & Accessories", 2200],
  ["Extended XL Desk Mat / Mouse Pad", "Electronics & Accessories", 850],
  ["Ergonomic Gel Wrist Rest", "Electronics & Accessories", 550],
  ["Aluminum Ventilated Laptop Stand", "Electronics & Accessories", 1650],
  ["Portable Folding Laptop Riser", "Electronics & Accessories", 950],
  ["5-Fan Laptop Cooling Pad", "Electronics & Accessories", 1850],
  ["15.6-Inch Padded Laptop Sleeve", "Electronics & Accessories", 1100],
  ["Waterproof Anti-Theft Laptop Backpack", "Electronics & Accessories", 2400],
  ["4-Port USB 3.0 Hub", "Electronics & Accessories", 750],
  ["7-in-1 USB-C Hub (HDMI, USB, SD, PD)", "Electronics & Accessories", 2300],
  ["USB-C to HDMI 4K Adapter", "Electronics & Accessories", 1150],
  ["HDMI to VGA Converter Cable", "Electronics & Accessories", 650],
  ["High-Speed HDMI Cable (2m)", "Electronics & Accessories", 550],
  ["DisplayPort to HDMI Cable", "Electronics & Accessories", 800],
  ["1080p HD USB Webcam with Privacy Cover", "Electronics & Accessories", 2100],
  ["Webcam Slide Privacy Blocker (3-Pack)", "Electronics & Accessories", 250],
  ["USB LED Flexible Reading Light", "Electronics & Accessories", 300],
  ["Screen Cleaning Spray & Microfiber Kit", "Electronics & Accessories", 400],
  ["Compressed Air Keyboard Duster", "Electronics & Accessories", 650],
  ["Mini USB Desk Vacuum Cleaner", "Electronics & Accessories", 850],
  ["Laptop Keyboard Silicone Skin Cover", "Electronics & Accessories", 350],
  ["Universal Laptop Charger (90W)", "Electronics & Accessories", 2200],
  ["Lenovo Square-Tip Charger (65W)", "Electronics & Accessories", 1800],
  ["HP Blue-Tip Laptop Adapter (65W)", "Electronics & Accessories", 1800],
  ["Dell Barrel-Pin Laptop Charger (65W)", "Electronics & Accessories", 1850],
  ["MacBook MagSafe 2 Replacement Charger", "Electronics & Accessories", 3400],
  ["Laptop Security Cable Lock", "Electronics & Accessories", 950],
  ["Portable Monitor Stand Shelf", "Electronics & Accessories", 1500],
  ["USB Fingerprint Security Key", "Electronics & Accessories", 1900],
  ["External USB Sound Card", "Electronics & Accessories", 600],
  ["SATA to USB 3.0 Hard Drive Adapter", "Electronics & Accessories", 750],
  ["2.5-Inch External HDD Enclosure", "Electronics & Accessories", 850],
  ["NVMe M.2 SSD External Enclosure", "Electronics & Accessories", 1950],
  ["Thermal Paste Syringe (CPU/GPU)", "Electronics & Accessories", 450],
  ["Precision Screwdriver Set (32-in-1)", "Electronics & Accessories", 950],
  ["Anti-Static Wrist Strap", "Electronics & Accessories", 350],
  ["Cable Management Sleeve & Clips Pack", "Electronics & Accessories", 400],
  ["32GB USB 3.0 Flash Drive", "Electronics & Accessories", 750],
  ["64GB Dual OTG Flash Drive", "Electronics & Accessories", 1100],
  ["128GB High-Speed USB 3.2 Flash Drive", "Electronics & Accessories", 1750],
  ["256GB Metal Keychain Flash Drive", "Electronics & Accessories", 2900],
  ["64GB Class 10 MicroSD Card", "Electronics & Accessories", 950],
  ["128GB High-Endurance MicroSD Card", "Electronics & Accessories", 1650],
  ["500GB Portable External Hard Drive", "Electronics & Accessories", 3800],
  ["1TB USB 3.0 External Hard Drive", "Electronics & Accessories", 5500],
  ["256GB Portable External SSD", "Electronics & Accessories", 4500],
  ["512GB Internal SATA SSD", "Electronics & Accessories", 4800],

  // Textbooks & Academic (171-215)
  ["Scientific Calculator (Casio fx-991EX)", "Textbooks & Academic", 2200],
  ["Graphing Calculator (TI-84 Plus)", "Textbooks & Academic", 6500],
  ["Introduction to Algorithms Textbook", "Textbooks & Academic", 2800],
  ["Computer Networking: Top-Down Approach", "Textbooks & Academic", 2500],
  ["Operating System Concepts Textbook", "Textbooks & Academic", 2300],
  ["Database System Concepts Textbook", "Textbooks & Academic", 2100],
  ["Digital Forensics & Incident Response Guide", "Textbooks & Academic", 2600],
  ["Discrete Mathematics & Applications", "Textbooks & Academic", 1900],
  ["Engineering Drawing Instruments Set", "Textbooks & Academic", 1400],
  ["A3 Drawing Board with T-Square", "Textbooks & Academic", 2400],
  ["Lab Coat (White Cotton, Medium)", "Textbooks & Academic", 1100],
  ["Lab Coat (White Cotton, Large)", "Textbooks & Academic", 1150],
  ["Safety Lab Goggles", "Textbooks & Academic", 450],
  ["A4 Hardcover Spiral Notebooks (5-Pack)", "Textbooks & Academic", 950],
  ["Graph & Grid Engineering Pad", "Textbooks & Academic", 350],
  ["Sticky Notes & Index Tabs Bundle", "Textbooks & Academic", 300],
  ["Highlighter Pens (6-Color Set)", "Textbooks & Academic", 350],
  ["Gel Pens Box (12 Black/Blue)", "Textbooks & Academic", 450],
  ["Whiteboard Markers & Eraser Set", "Textbooks & Academic", 400],
  ["Mini Desktop Whiteboard (A3)", "Textbooks & Academic", 950],
  ["Expanding Document Accordion File", "Textbooks & Academic", 550],
  ["Ring Binder & Punched Pockets", "Textbooks & Academic", 450],
  ["Heavy-Duty Stapler & Staples", "Textbooks & Academic", 500],
  ["Desk Pen Organizer Cup", "Textbooks & Academic", 350],
  ["Bookends Metal Pair", "Textbooks & Academic", 500],
  ["Clip-On Book Reading Light", "Textbooks & Academic", 450],
  ["Portable Document Scanner Wand", "Textbooks & Academic", 3900],
  ["Student Planner & Study Timetable", "Textbooks & Academic", 450],
  ["Flashcards Index Pack (300 Cards)", "Textbooks & Academic", 350],
  ["Geometry Compass & Protractor Kit", "Textbooks & Academic", 400],
  ["Arduino Uno R3 Starter Kit", "Textbooks & Academic", 2900],
  ["Raspberry Pi 4 Case & Heatsink Kit", "Textbooks & Academic", 1200],
  ["Breadboard & Jumper Wires Bundle", "Textbooks & Academic", 650],
  ["ESP32 Wi-Fi Development Board", "Textbooks & Academic", 950],
  ["Soldering Iron Kit (60W)", "Textbooks & Academic", 1350],
  ["Resistor & Capacitor Assortment Box", "Textbooks & Academic", 850],
  ["Ultrasonic & IR Sensor Pack", "Textbooks & Academic", 750],
  ["Digital Vernier Caliper", "Textbooks & Academic", 1450],
  ["Magnifying Desk Glass with LED", "Textbooks & Academic", 1300],
  ["USB Logic Analyzer (8-Channel)", "Textbooks & Academic", 1500],
  ["Principles of Economics Textbook", "Textbooks & Academic", 1750],
  ["Financial Accounting Textbook", "Textbooks & Academic", 1850],
  ["Research Methodology Handbook", "Textbooks & Academic", 1200],
  ["Oxford Advanced Learner's Dictionary", "Textbooks & Academic", 1650],
  ["Canvas Tote Book Bag", "Textbooks & Academic", 650],

  // Hostel Essentials (216-260)
  ["Electric Kettle (1.8L Stainless Steel)", "Hostel Essentials", 1500],
  ["Single-Plate Electric Hot Plate", "Hostel Essentials", 1650],
  ["Double-Burner Electric Coil Stove", "Hostel Essentials", 2600],
  ["1.5L Mini Rice Cooker", "Hostel Essentials", 2400],
  ["Non-Stick Frying Pan (24cm)", "Hostel Essentials", 1100],
  ["Stainless Steel Sufuria Set (3-Piece)", "Hostel Essentials", 1450],
  ["Insulated Lunch Box (3-Tier)", "Hostel Essentials", 950],
  ["Stainless Steel Vacuum Flask (1L)", "Hostel Essentials", 1150],
  ["Ceramic Coffee Mug with Lid", "Hostel Essentials", 450],
  ["Melamine Plates & Bowls Set (4-Piece)", "Hostel Essentials", 650],
  ["Cutlery Set (Spoons, Forks, Knives)", "Hostel Essentials", 450],
  ["Kitchen Knife & Chopping Board Set", "Hostel Essentials", 550],
  ["Dish Rack & Drying Tray", "Hostel Essentials", 850],
  ["20L Water Jerrycan with Tap", "Hostel Essentials", 750],
  ["10L Plastic Washing Basin", "Hostel Essentials", 350],
  ["15L Pedal Trash Bin", "Hostel Essentials", 850],
  ["Foldable Clothes Drying Rack", "Hostel Essentials", 1950],
  ["Plastic Clothes Hangers (12-Pack)", "Hostel Essentials", 450],
  ["Heavy-Duty Laundry Basket", "Hostel Essentials", 750],
  ["Dry Electric Pressing Iron", "Hostel Essentials", 1350],
  ["Steam Iron with Non-Stick Soleplate", "Hostel Essentials", 1950],
  ["Tabletop Foldable Ironing Board", "Hostel Essentials", 1250],
  ["Single Duvet & Pillow Set (4x6)", "Hostel Essentials", 2400],
  ["Cotton Bedsheet Set (4x6)", "Hostel Essentials", 1150],
  ["Treated Mosquito Net (4x6 Rectangular)", "Hostel Essentials", 750],
  ["Memory Foam Study Pillow", "Hostel Essentials", 950],
  ["Fleece Throw Blanket", "Hostel Essentials", 850],
  ["Floor Door Mat (Non-Slip)", "Hostel Essentials", 450],
  ["Blackout Window Curtains (Pair)", "Hostel Essentials", 1450],
  ["Foldable Study Table (Bed Desk)", "Hostel Essentials", 1300],
  ["Plastic Study Chair", "Hostel Essentials", 1150],
  ["Swivel Mesh Office/Study Chair", "Hostel Essentials", 4800],
  ["4-Tier Shoe Rack Organizer", "Hostel Essentials", 1100],
  ["Under-Bed Storage Zip Bag", "Hostel Essentials", 550],
  ["Wall-Mounted Hook Strip (6 Hooks)", "Hostel Essentials", 300],
  ["Full-Length Dressing Mirror", "Hostel Essentials", 1850],
  ["Rechargeable Emergency Lantern", "Hostel Essentials", 950],
  ["Standing Pedestal Fan (16-Inch)", "Hostel Essentials", 3200],
  ["Mini Tabletop Oscillating Fan", "Hostel Essentials", 1450],
  ["Quick-Dry Microfiber Bath Towel", "Hostel Essentials", 650],
  ["Broom & Dustpan Set", "Hostel Essentials", 450],
  ["Spin Mop & Bucket Set", "Hostel Essentials", 1750],
  ["Padlock Heavy-Duty (50mm)", "Hostel Essentials", 550],
  ["Mini Portable Blender (USB)", "Hostel Essentials", 1450],
  ["Sandwich Toaster Maker", "Hostel Essentials", 2100],

  // Fashion & Sports (261-305)
  ["Canvas Everyday Backpack", "Fashion & Sports", 1450],
  ["Crossbody Sling Bag", "Fashion & Sports", 850],
  ["Gym Duffel Bag", "Fashion & Sports", 1550],
  ["Leather Bi-Fold Wallet", "Fashion & Sports", 650],
  ["Student ID Card Holder & Lanyard", "Fashion & Sports", 200],
  ["Polarized UV400 Sunglasses", "Fashion & Sports", 750],
  ["Blue-Light Blocking Computer Glasses", "Fashion & Sports", 950],
  ["Analog Leather Strap Wristwatch", "Fashion & Sports", 1350],
  ["Digital Sports Waterproof Watch", "Fashion & Sports", 1150],
  ["Unisex Cotton Hoodie (Black, L)", "Fashion & Sports", 1450],
  ["Waterproof Raincoat / Windbreaker", "Fashion & Sports", 1250],
  ["Denim Jacket (Medium)", "Fashion & Sports", 1650],
  ["Formal White Dress Shirt (Slim Fit)", "Fashion & Sports", 1150],
  ["Classic Necktie & Tie Clip Set", "Fashion & Sports", 550],
  ["Leather Dress Belt", "Fashion & Sports", 650],
  ["Running Sneakers (Size 42)", "Fashion & Sports", 2400],
  ["Canvas Low-Top Sneakers (Size 40)", "Fashion & Sports", 1550],
  ["Shower Slide Sandals (Size 43)", "Fashion & Sports", 450],
  ["Compact Windproof Folding Umbrella", "Fashion & Sports", 650],
  ["Baseball Cap (Cotton)", "Fashion & Sports", 450],
  ["Size 5 Match Football", "Fashion & Sports", 1650],
  ["Size 7 Indoor/Outdoor Basketball", "Fashion & Sports", 1850],
  ["Volleyball (Official Size)", "Fashion & Sports", 1550],
  ["Badminton Rackets Pair & Shuttlecocks", "Fashion & Sports", 1250],
  ["Table Tennis Paddles & Balls Set", "Fashion & Sports", 950],
  ["Non-Slip Yoga & Exercise Mat", "Fashion & Sports", 1350],
  ["Adjustable Jump Rope (Speed Cable)", "Fashion & Sports", 450],
  ["Pair of 5kg Hex Dumbbells", "Fashion & Sports", 2400],
  ["Resistance Bands Set (5 Levels)", "Fashion & Sports", 850],
  ["Hand Grip Strengthener", "Fashion & Sports", 400],
  ["Push-Up Bar Handles", "Fashion & Sports", 750],
  ["Sports Water Bottle (1L BPA-Free)", "Fashion & Sports", 550],
  ["Protein Shaker Bottle (700ml)", "Fashion & Sports", 650],
  ["Gym Gloves (Wrist Support)", "Fashion & Sports", 650],
  ["Shin Guards & Football Socks", "Fashion & Sports", 600],
  ["Swimming Goggles & Cap", "Fashion & Sports", 750],
  ["Chess Board Set (Foldable Magnetic)", "Fashion & Sports", 950],
  ["Uno Card Game Deck", "Fashion & Sports", 350],
  ["Acoustic Guitar (38-Inch Beginner)", "Fashion & Sports", 6800],
  ["Ukulele (21-Inch Soprano)", "Fashion & Sports", 3400],
  ["Bicycle Helmet (Adjustable)", "Fashion & Sports", 1750],
  ["LED Bike Front & Rear Light Set", "Fashion & Sports", 650],
  ["Heavy-Duty Bike U-Lock", "Fashion & Sports", 1150],
  ["Travel Neck Pillow", "Fashion & Sports", 650],
  ["Rechargeable Hair Clipper / Trimmer", "Fashion & Sports", 1650]
];

let ALL_ITEMS = [];
let filteredItems = [];
let visibleLimit = 24;
let activeCategory = "All";
let selectedOrderItem = null;

function getStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setStorage(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

function initThemeAndMode() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "amber";
  const savedMode = localStorage.getItem(STORAGE_KEYS.MODE) || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  document.documentElement.setAttribute("data-mode", savedMode);

  const themeSelect = document.getElementById("themeSelect");
  const modeToggle = document.getElementById("modeToggle");

  if (themeSelect) {
    themeSelect.value = savedTheme;
    themeSelect.addEventListener("change", (e) => {
      document.documentElement.setAttribute("data-theme", e.target.value);
      localStorage.setItem(STORAGE_KEYS.THEME, e.target.value);
    });
  }

  if (modeToggle) {
    modeToggle.textContent = savedMode === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
    modeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-mode");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-mode", next);
      localStorage.setItem(STORAGE_KEYS.MODE, next);
      modeToggle.textContent = next === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
    });
  }
}

function updateHeaderBadges() {
  const wish = getStorage(STORAGE_KEYS.WISHLIST, []);
  const orders = getStorage(STORAGE_KEYS.ORDERS, []);
  const wEl = document.getElementById("wishlistCount");
  const oEl = document.getElementById("orderCount");
  if (wEl) wEl.textContent = wish.length;
  if (oEl) oEl.textContent = orders.length;
}

function buildCatalogList(jsonFeatured) {
  const conditions = ["Brand New", "Like New", "Used - Good"];
  const generated = CATALOG_300_TITLES.map(([title, category, price], idx) => {
    const sellerObj = SELLERS[idx % SELLERS.length];
    const location = LOCATIONS[idx % LOCATIONS.length];
    const jsonMatch = Array.isArray(jsonFeatured)
      ? jsonFeatured.find((j) => Number(j.id) === idx + 1)
      : null;

    return {
      id: idx + 1,
      title: (jsonMatch && jsonMatch.title) || title,
      category: (jsonMatch && jsonMatch.category) || category,
      price: Number((jsonMatch && jsonMatch.price) || price),
      condition: (jsonMatch && jsonMatch.condition) || conditions[idx % conditions.length],
      location: (jsonMatch && jsonMatch.location) || location,
      seller: (jsonMatch && jsonMatch.seller) || sellerObj.name,
      phone: (jsonMatch && jsonMatch.contact) || sellerObj.phone,
      image: (jsonMatch && jsonMatch.image) || makeProductImage(title)
    };
  });

  const userPosted = getStorage(STORAGE_KEYS.USER_ITEMS, []);
  return [...(Array.isArray(userPosted) ? userPosted : []), ...generated];
}

async function loadMarketplaceData() {
  ALL_ITEMS = buildCatalogList([]);
  try {
    const res = await fetch("items.json", { cache: "no-store" });
    if (res && res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        ALL_ITEMS = buildCatalogList(data);
      }
    }
  } catch {
    // Fallback list remains active
  }
}

function renderTopShowcase() {
  const wrap = document.getElementById("featuredShowcaseGrid");
  if (!wrap) return;

  const showcaseIndices = [0, 2, 20, 22, 48, 82];
  wrap.innerHTML = "";

  showcaseIndices.forEach((idx) => {
    const item = ALL_ITEMS[idx];
    if (!item) return;
    const card = document.createElement("div");
    card.className = "showcase-card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.title}" onerror="this.src='${FALLBACK_IMAGE}'" />
      <div class="showcase-info">
        <span class="product-cat">${item.category}</span>
        <h4 title="${item.title}">${item.title}</h4>
        <div class="showcase-price">KES ${item.price.toLocaleString()}</div>
        <button class="btn btn-primary" style="padding:6px 10px; font-size:0.78rem; margin-top:4px;" type="button">Order Now</button>
      </div>
    `;
    card.querySelector("button").addEventListener("click", () => openOrderModal(item));
    wrap.appendChild(card);
  });
}

function toggleWishlist(itemId) {
  let wish = getStorage(STORAGE_KEYS.WISHLIST, []);
  wish = wish.includes(itemId) ? wish.filter((id) => id !== itemId) : [...wish, itemId];
  setStorage(STORAGE_KEYS.WISHLIST, wish);
  updateHeaderBadges();
}

function createProductCard(item, isWishlistPage = false) {
  const wish = getStorage(STORAGE_KEYS.WISHLIST, []);
  const isSaved = wish.includes(item.id);

  const card = document.createElement("article");
  card.className = "product-card";
  card.innerHTML = `
    <div class="product-img-wrap">
      <img src="${item.image}" alt="${item.title}" loading="lazy" onerror="this.src='${FALLBACK_IMAGE}'" />
      <span class="badge-cond">${item.condition}</span>
      <button class="wish-icon-btn ${isSaved ? "saved" : ""}" title="Save to Wishlist" data-wish="${item.id}" type="button">
        ${isSaved ? "♥" : "♡"}
      </button>
    </div>
    <div class="product-body">
      <span class="product-cat">${item.category}</span>
      <h4 class="product-title">${item.title}</h4>
      <div class="product-price">KES ${Number(item.price).toLocaleString()}</div>
      <div class="product-meta">📍 ${item.location}</div>
      <div class="product-meta">👤 ${item.seller} (${item.phone})</div>
      <div class="card-actions">
        <button class="btn btn-primary" data-order="${item.id}" type="button">Order Now</button>
        <button class="btn btn-secondary" data-wish-btn="${item.id}" type="button">
          ${isWishlistPage ? "Remove" : isSaved ? "Saved" : "+ Wishlist"}
        </button>
      </div>
    </div>
  `;

  card.querySelectorAll("[data-wish], [data-wish-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleWishlist(item.id);
      if (isWishlistPage) renderWishlistPage();
      else renderMarketplaceGrid();
    });
  });

  card.querySelector("[data-order]").addEventListener("click", () => openOrderModal(item));
  return card;
}

function applyMarketplaceFilters() {
  const query = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
  const loc = document.getElementById("locationFilter")?.value || "All";
  const maxPrice = Number(document.getElementById("maxPriceInput")?.value || 0);
  const sort = document.getElementById("sortSelect")?.value || "default";

  filteredItems = ALL_ITEMS.filter((item) => {
    const matchCat = activeCategory === "All" || item.category === activeCategory;
    const matchLoc = loc === "All" || item.location === loc;
    const matchPrice = !maxPrice || item.price <= maxPrice;
    const matchQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query);
    return matchCat && matchLoc && matchPrice && matchQuery;
  });

  if (sort === "low-high") filteredItems.sort((a, b) => a.price - b.price);
  else if (sort === "high-low") filteredItems.sort((a, b) => b.price - a.price);

  visibleLimit = 24;
  renderMarketplaceGrid();
}

function renderMarketplaceGrid() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  grid.innerHTML = "";
  const slice = filteredItems.slice(0, visibleLimit);
  slice.forEach((item) => grid.appendChild(createProductCard(item, false)));

  const shownCount = document.getElementById("shownCount");
  if (shownCount) shownCount.textContent = `${slice.length} of ${filteredItems.length}`;

  const loadBtn = document.getElementById("loadMoreBtn");
  if (loadBtn) {
    loadBtn.style.display = visibleLimit < filteredItems.length ? "inline-block" : "none";
  }
}

function openOrderModal(item) {
  const modal = document.getElementById("orderModal");
  if (!modal) {
    window.location.href = "index.html";
    return;
  }
  selectedOrderItem = item;
  document.getElementById("modalHeading").textContent = "Student Checkout & Order";
  document.getElementById("orderFormView").classList.remove("hidden");
  document.getElementById("orderSuccessView").classList.add("hidden");
  document.getElementById("modalItemSummary").textContent =
    `${item.title} — KES ${item.price.toLocaleString()} (Pickup: ${item.location})`;
  modal.classList.remove("hidden");
}

function setupOrderModal() {
  const modal = document.getElementById("orderModal");
  const closeBtn = document.getElementById("closeModalBtn");
  const continueBtn = document.getElementById("continueShoppingBtn");
  const form = document.getElementById("quickOrderForm");
  if (!modal || !form) return;

  closeBtn.addEventListener("click", () => modal.classList.add("hidden"));
  continueBtn?.addEventListener("click", () => modal.classList.add("hidden"));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("orderBuyerName").value.trim();
    const regNo = document.getElementById("orderRegNo").value.trim();
    const phone = document.getElementById("orderPhone").value.trim();
    const location = document.getElementById("orderLocation").value;
    const payment = document.getElementById("orderPayment").value;
    const qty = Number(document.getElementById("orderQty").value);

    let valid = true;
    ["errOrderName", "errOrderRegNo", "errOrderPhone", "errOrderLocation", "errOrderQty"].forEach(
      (id) => {
        const el = document.getElementById(id);
        if (el) el.textContent = "";
      }
    );

    if (name.length < 3) {
      document.getElementById("errOrderName").textContent = "Enter your full student name.";
      valid = false;
    }
    if (regNo.length < 4) {
      document.getElementById("errOrderRegNo").textContent = "Enter valid Student Reg / ID Number.";
      valid = false;
    }
    if (!/^(07|01)\d{8}$/.test(phone)) {
      document.getElementById("errOrderPhone").textContent = "Enter a valid 10-digit phone number (07... or 01...).";
      valid = false;
    }
    if (!location) {
      document.getElementById("errOrderLocation").textContent = "Select a campus delivery/pickup location.";
      valid = false;
    }
    if (!qty || qty < 1) {
      document.getElementById("errOrderQty").textContent = "Quantity must be at least 1.";
      valid = false;
    }
    if (!valid || !selectedOrderItem) return;

    const trackingId = "MKT-" + Math.floor(100000 + Math.random() * 900000);
    const total = selectedOrderItem.price * qty;
    const orders = getStorage(STORAGE_KEYS.ORDERS, []);
    orders.unshift({
      trackingId,
      itemTitle: selectedOrderItem.title,
      unitPrice: selectedOrderItem.price,
      qty,
      total,
      buyerName: name,
      regNo,
      phone,
      location,
      payment,
      seller: selectedOrderItem.seller,
      stageIndex: 0,
      createdAt: new Date().toLocaleString()
    });
    setStorage(STORAGE_KEYS.ORDERS, orders);
    updateHeaderBadges();
    form.reset();

    document.getElementById("modalHeading").textContent = "Confirmation Receipt";
    document.getElementById("orderFormView").classList.add("hidden");
    document.getElementById("orderSuccessView").classList.remove("hidden");
    document.getElementById("orderReceiptDetails").innerHTML = `
      <strong>Tracking ID:</strong> ${trackingId}<br/>
      <strong>Student:</strong> ${name} (${regNo})<br/>
      <strong>Phone:</strong> ${phone}<br/>
      <strong>Item:</strong> ${selectedOrderItem.title} (x${qty})<br/>
      <strong>Total:</strong> KES ${total.toLocaleString()} (${payment})<br/>
      <strong>Pickup Point:</strong> ${location}
    `;
  });
}

function initPostItemPage() {
  const form = document.getElementById("postItemForm");
  if (!form) return;
  renderMyPostedList();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("itemTitle").value.trim();
    const category = document.getElementById("itemCategory").value;
    const price = Number(document.getElementById("itemPrice").value);
    const condition = document.getElementById("itemCondition").value;
    const location = document.getElementById("itemLocation").value;
    const seller = document.getElementById("sellerName").value.trim();
    const phone = document.getElementById("sellerPhone").value.trim();
    const imageUrl = document.getElementById("itemImage").value.trim();

    ["errTitle", "errCategory", "errPrice", "errLocation", "errSeller", "errPhone", "errImage"].forEach(
      (id) => {
        const el = document.getElementById(id);
        if (el) el.textContent = "";
      }
    );

    let ok = true;
    if (title.length < 3) {
      document.getElementById("errTitle").textContent = "Item name must be at least 3 characters.";
      ok = false;
    }
    if (!category) {
      document.getElementById("errCategory").textContent = "Select a product category.";
      ok = false;
    }
    if (!price || price < 50) {
      document.getElementById("errPrice").textContent = "Enter a valid price (minimum KES 50).";
      ok = false;
    }
    if (!location) {
      document.getElementById("errLocation").textContent = "Select a campus pickup location.";
      ok = false;
    }
    if (seller.length < 3) {
      document.getElementById("errSeller").textContent = "Enter seller name.";
      ok = false;
    }
    if (!/^(07|01)\d{8}$/.test(phone)) {
      document.getElementById("errPhone").textContent = "Enter a valid 10-digit phone number.";
      ok = false;
    }
    if (imageUrl && !/^https?:\/\/.+/.test(imageUrl)) {
      document.getElementById("errImage").textContent = "Image URL must start with http:// or https://";
      ok = false;
    }
    if (!ok) return;

    const userItems = getStorage(STORAGE_KEYS.USER_ITEMS, []);
    userItems.unshift({
      id: Date.now(),
      title,
      category,
      price,
      condition,
      location,
      seller,
      phone,
      image: imageUrl || makeProductImage(title)
    });
    setStorage(STORAGE_KEYS.USER_ITEMS, userItems);

    const banner = document.getElementById("postSuccessBanner");
    if (banner) {
      banner.textContent = `"${title}" is now live in the marketplace!`;
      banner.classList.remove("hidden");
    }
    form.reset();
    renderMyPostedList();
  });
}

function renderMyPostedList() {
  const container = document.getElementById("myPostedList");
  if (!container) return;
  const userItems = getStorage(STORAGE_KEYS.USER_ITEMS, []);
  if (!userItems.length) {
    container.innerHTML = `<p class="muted">No custom items posted yet.</p>`;
    return;
  }
  container.innerHTML = "";
  userItems.forEach((item) => {
    const row = document.createElement("div");
    row.className = "mini-item";
    row.innerHTML = `<div><strong>${item.title}</strong><br/><span class="muted">KES ${Number(item.price).toLocaleString()} • ${item.location}</span></div><button class="btn btn-secondary" type="button">Delete</button>`;
    row.querySelector("button").addEventListener("click", () => {
      setStorage(
        STORAGE_KEYS.USER_ITEMS,
        getStorage(STORAGE_KEYS.USER_ITEMS, []).filter((x) => x.id !== item.id)
      );
      renderMyPostedList();
    });
    container.appendChild(row);
  });
}

function renderWishlistPage() {
  const grid = document.getElementById("wishlistGrid");
  if (!grid) return;
  const wishIds = getStorage(STORAGE_KEYS.WISHLIST, []);
  const savedItems = ALL_ITEMS.filter((item) => wishIds.includes(item.id));
  grid.innerHTML = savedItems.length ? "" : `<p class="muted">Your wishlist is empty.</p>`;
  savedItems.forEach((item) => grid.appendChild(createProductCard(item, true)));
}

function renderOrdersPage(filterTrackingId = "") {
  const container = document.getElementById("ordersContainer");
  if (!container) return;
  let orders = getStorage(STORAGE_KEYS.ORDERS, []);
  if (filterTrackingId) {
    orders = orders.filter((o) => o.trackingId.toLowerCase() === filterTrackingId.toLowerCase());
  }
  if (!orders.length) {
    container.innerHTML = `<div class="card order-card"><p class="muted">No matching orders found.</p></div>`;
    return;
  }
  container.innerHTML = "";
  orders.forEach((order) => {
    const card = document.createElement("div");
    card.className = "card order-card";
    const stepsHtml = ORDER_STAGES.map(
      (label, idx) => `<div class="step ${idx <= order.stageIndex ? "done" : ""}">${idx + 1}. ${label}</div>`
    ).join("");
    card.innerHTML = `
      <div class="order-top">
        <div>
          <strong>Tracking ID: ${order.trackingId}</strong> • <span class="muted">${order.createdAt}</span>
          <h3>${order.itemTitle} (x${order.qty})</h3>
          <p class="muted">Student: ${order.buyerName} (${order.regNo || "Verified"}) | Phone: ${order.phone}</p>
          <p class="muted">Pickup Point: <strong>${order.location}</strong> • Payment: ${order.payment || "M-Pesa on Delivery"}</p>
        </div>
        <div>
          <div class="product-price">Total: KES ${Number(order.total).toLocaleString()}</div>
          <small class="muted">Seller: ${order.seller}</small>
        </div>
      </div>
      <div class="track-steps">${stepsHtml}</div>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn btn-primary" data-advance="${order.trackingId}" type="button" ${order.stageIndex >= 3 ? "disabled" : ""}>${order.stageIndex >= 3 ? "Completed" : "Advance Delivery Stage"}</button>
        <button class="btn btn-secondary" data-cancel="${order.trackingId}" type="button">Cancel Order</button>
      </div>
    `;
    card.querySelector("[data-advance]").addEventListener("click", () => {
      const all = getStorage(STORAGE_KEYS.ORDERS, []);
      const target = all.find((o) => o.trackingId === order.trackingId);
      if (target && target.stageIndex < 3) target.stageIndex += 1;
      setStorage(STORAGE_KEYS.ORDERS, all);
      renderOrdersPage(filterTrackingId);
    });
    card.querySelector("[data-cancel]").addEventListener("click", () => {
      setStorage(
        STORAGE_KEYS.ORDERS,
        getStorage(STORAGE_KEYS.ORDERS, []).filter((o) => o.trackingId !== order.trackingId)
      );
      updateHeaderBadges();
      renderOrdersPage(filterTrackingId);
    });
    container.appendChild(card);
  });
}

function renderAdminDashboard() {
  const tbody = document.getElementById("adminOrdersBody");
  if (!tbody) return;
  const orders = getStorage(STORAGE_KEYS.ORDERS, []);
  const userItems = getStorage(STORAGE_KEYS.USER_ITEMS, []);
  const revenue = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);
  const delivered = orders.filter((o) => o.stageIndex >= 3).length;

  document.getElementById("kpiTotalItems").textContent = ALL_ITEMS.length;
  document.getElementById("kpiTotalOrders").textContent = orders.length;
  document.getElementById("kpiTotalRevenue").textContent = `KES ${revenue.toLocaleString()}`;
  document.getElementById("kpiDeliveredOrders").textContent = delivered;

  tbody.innerHTML = orders.length
    ? ""
    : `<tr><td colspan="7" class="muted">No orders recorded yet.</td></tr>`;

  orders.forEach((o) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${o.trackingId}</strong><br/><small class="muted">${o.createdAt}</small></td>
      <td>${o.buyerName}<br/><small class="muted">${o.regNo || "N/A"} • ${o.phone}</small></td>
      <td>${o.itemTitle} <strong>(x${o.qty})</strong></td>
      <td>${o.location}<br/><small class="muted">${o.payment || "M-Pesa"}</small></td>
      <td><strong>KES ${Number(o.total).toLocaleString()}</strong></td>
      <td><span class="status-pill">${ORDER_STAGES[o.stageIndex]}</span></td>
      <td>
        <button class="btn btn-primary" style="padding:5px 8px; font-size:0.75rem;" data-admin-next="${o.trackingId}" type="button" ${o.stageIndex >= 3 ? "disabled" : ""}>Next Stage</button>
        <button class="btn btn-secondary" style="padding:5px 8px; font-size:0.75rem;" data-admin-del="${o.trackingId}" type="button">Delete</button>
      </td>
    `;
    tr.querySelector("[data-admin-next]").addEventListener("click", () => {
      const all = getStorage(STORAGE_KEYS.ORDERS, []);
      const target = all.find((x) => x.trackingId === o.trackingId);
      if (target && target.stageIndex < 3) target.stageIndex += 1;
      setStorage(STORAGE_KEYS.ORDERS, all);
      renderAdminDashboard();
    });
    tr.querySelector("[data-admin-del]").addEventListener("click", () => {
      setStorage(
        STORAGE_KEYS.ORDERS,
        getStorage(STORAGE_KEYS.ORDERS, []).filter((x) => x.trackingId !== o.trackingId)
      );
      updateHeaderBadges();
      renderAdminDashboard();
    });
    tbody.appendChild(tr);
  });

  const listingsWrap = document.getElementById("adminListingsWrap");
  if (listingsWrap) {
    listingsWrap.innerHTML = userItems.length
      ? ""
      : `<p class="muted">No student-submitted listings awaiting moderation.</p>`;
    userItems.forEach((item) => {
      const row = document.createElement("div");
      row.className = "mini-item";
      row.innerHTML = `<div><strong>${item.title}</strong> (${item.category}) — <strong>KES ${Number(item.price).toLocaleString()}</strong></div><button class="btn btn-secondary" type="button">Remove Listing</button>`;
      row.querySelector("button").addEventListener("click", () => {
        setStorage(
          STORAGE_KEYS.USER_ITEMS,
          getStorage(STORAGE_KEYS.USER_ITEMS, []).filter((x) => x.id !== item.id)
        );
        ALL_ITEMS = ALL_ITEMS.filter((x) => x.id !== item.id);
        renderAdminDashboard();
      });
      listingsWrap.appendChild(row);
    });
  }
}

function setupAdminButtons() {
  document.getElementById("seedDemoOrdersBtn")?.addEventListener("click", () => {
    const existing = getStorage(STORAGE_KEYS.ORDERS, []);
    const demoOrders = [
      {
        trackingId: "MKT-842190",
        itemTitle: "HP EliteBook 840 G5 (Core i5, 8GB, 256GB SSD)",
        unitPrice: 28500,
        qty: 1,
        total: 28500,
        buyerName: "Evance Otieno",
        regNo: "I132/G/12191/24",
        phone: "0703268941",
        location: "Hostel A & B",
        payment: "M-Pesa on Delivery",
        seller: "Brian Omondi",
        stageIndex: 1,
        createdAt: new Date().toLocaleString()
      },
      {
        trackingId: "MKT-519304",
        itemTitle: "Samsung Galaxy A15 (128GB, 6GB RAM)",
        unitPrice: 19500,
        qty: 1,
        total: 19500,
        buyerName: "Mercy Chebet",
        regNo: "I132/G/12002/24",
        phone: "0745678901",
        location: "Main Gate",
        payment: "Cash on Pickup",
        seller: "Faith Akinyi",
        stageIndex: 2,
        createdAt: new Date().toLocaleString()
      }
    ];
    setStorage(STORAGE_KEYS.ORDERS, [...demoOrders, ...existing]);
    updateHeaderBadges();
    renderAdminDashboard();
  });

  document.getElementById("clearAllOrdersBtn")?.addEventListener("click", () => {
    setStorage(STORAGE_KEYS.ORDERS, []);
    updateHeaderBadges();
    renderAdminDashboard();
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  initThemeAndMode();
  updateHeaderBadges();
  await loadMarketplaceData();

  if (document.getElementById("productGrid")) {
    renderTopShowcase();
    applyMarketplaceFilters();
    setupOrderModal();

    document.querySelectorAll(".cat-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.cat;
        applyMarketplaceFilters();
      });
    });

    document.getElementById("searchBtn")?.addEventListener("click", applyMarketplaceFilters);
    document.getElementById("searchInput")?.addEventListener("input", applyMarketplaceFilters);
    document.getElementById("locationFilter")?.addEventListener("change", applyMarketplaceFilters);
    document.getElementById("maxPriceInput")?.addEventListener("input", applyMarketplaceFilters);
    document.getElementById("sortSelect")?.addEventListener("change", applyMarketplaceFilters);

    document.getElementById("resetFiltersBtn")?.addEventListener("click", () => {
      activeCategory = "All";
      document.querySelectorAll(".cat-btn").forEach((b) => b.classList.toggle("active", b.dataset.cat === "All"));
      document.getElementById("searchInput").value = "";
      document.getElementById("locationFilter").value = "All";
      document.getElementById("maxPriceInput").value = "";
      document.getElementById("sortSelect").value = "default";
      applyMarketplaceFilters();
    });

    document.getElementById("loadMoreBtn")?.addEventListener("click", () => {
      visibleLimit += 24;
      renderMarketplaceGrid();
    });
  }

  initPostItemPage();

  if (document.getElementById("wishlistGrid")) {
    renderWishlistPage();
    document.getElementById("clearWishlistBtn")?.addEventListener("click", () => {
      setStorage(STORAGE_KEYS.WISHLIST, []);
      updateHeaderBadges();
      renderWishlistPage();
    });
  }

  if (document.getElementById("ordersContainer")) {
    renderOrdersPage();
    document.getElementById("trackSearchBtn")?.addEventListener("click", () => {
      renderOrdersPage(document.getElementById("trackingSearchInput").value.trim());
    });
    document.getElementById("showAllOrdersBtn")?.addEventListener("click", () => {
      document.getElementById("trackingSearchInput").value = "";
      renderOrdersPage();
    });
  }

  if (document.getElementById("adminOrdersBody")) {
    setupAdminButtons();
    renderAdminDashboard();
  }
});
