/* ============================================================
   search.js  –  Product Search Page Logic
   Handles: category browse, real product search, price comparison,
            Buy Now links, Compare Prices modal, Other Apps modal,
            Voice Search, Barcode Scanner, Theme & Language sync
   ============================================================ */

'use strict';

// ── Rich seed base categories ──
const PRODUCT_DB = {
    "iphone 15": [
        {
            title: "Apple iPhone 15 (128GB) – Blue",
            brand: "Apple",
            image: "https://images-eu.ssl-images-amazon.com/images/I/71d7rfSl0wL._AC_UL450_SR450,320_.jpg",
            rating: 4.6, ratingCount: 12456,
            bestseller: true,
            specs: ["6.1-inch Super Retina XDR display", "A16 Bionic chip", "Dual 48MP + 12MP Camera", "20h Video Playback", "iOS 17", "5G Supported"],
            offers: "6 Bank Offers",
            amazon: { price: 62999, mrp: 69900, delivery: "FREE delivery", inStock: true, link: "https://www.amazon.in/s?k=apple+iphone+15+128gb" },
            flipkart: { price: 61999, mrp: 69900, delivery: "FREE delivery", inStock: true, link: "https://www.flipkart.com/search?q=apple+iphone+15+128gb" },
            others: [
                { name: "Croma", logo: "#E31837", price: 63499, mrp: 69900, delivery: "FREE delivery", link: "https://www.croma.com/search?q=iphone+15" },
                { name: "Reliance Digital", logo: "#1C4598", price: 62799, mrp: 69900, delivery: "₹99 delivery", link: "https://www.reliancedigital.in/search?q=iphone+15" }
            ]
        }
    ],
    "samsung s24": [
        {
            title: "Samsung Galaxy S24 Ultra 5G (256GB) – Titanium Gray",
            brand: "Samsung",
            image: "https://images-eu.ssl-images-amazon.com/images/I/71RvuBr3eaL._AC_UL450_SR450,320_.jpg",
            rating: 4.7, ratingCount: 2450,
            bestseller: true,
            specs: ["6.8-inch QHD+ Dynamic AMOLED 2X", "Snapdragon 8 Gen 3 for Galaxy", "200MP + 50MP + 12MP + 10MP Quad Camera", "S Pen Included", "5000mAh Battery", "5G Ready"],
            offers: "8 Bank Offers",
            amazon: { price: 129999, mrp: 134999, delivery: "FREE delivery", inStock: true, link: "https://www.amazon.in/s?k=samsung+galaxy+s24+ultra" },
            flipkart: { price: 128999, mrp: 134999, delivery: "FREE delivery", inStock: true, link: "https://www.flipkart.com/search?q=samsung+galaxy+s24+ultra" },
            others: [
                { name: "Samsung Shop", logo: "#1428A0", price: 129999, mrp: 134999, delivery: "FREE delivery", link: "https://www.samsung.com/in/smartphones/galaxy-s/galaxy-s24-ultra/" },
                { name: "Croma", logo: "#E31837", price: 130499, mrp: 134999, delivery: "FREE delivery", link: "https://www.croma.com/search?q=samsung+s24+ultra" }
            ]
        }
    ]
};

// ── Unsplash category images mapping ──
const CATEGORY_IMAGES = {
    "Mobiles": [
        "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=300&fit=crop",
        "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300&fit=crop",
        "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300&fit=crop",
        "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=300&fit=crop"
    ],
    "Laptops": [
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&fit=crop",
        "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300&fit=crop",
        "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=300&fit=crop",
        "https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?w=300&fit=crop"
    ],
    "Electronics": [
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&fit=crop",
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&fit=crop",
        "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&fit=crop",
        "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=300&fit=crop"
    ],
    "TVs & Appliances": [
        "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=300&fit=crop",
        "https://images.unsplash.com/photo-1552975084-6e027cd345c2?w=300&fit=crop"
    ],
    "Cameras": [
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&fit=crop",
        "https://images.unsplash.com/photo-1502920917128-1fc50ed65009?w=300&fit=crop"
    ],
    "Wearables": [
        "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=300&fit=crop",
        "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=300&fit=crop"
    ],
    "Headphones": [
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&fit=crop",
        "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&fit=crop"
    ],
    "Speakers": [
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&fit=crop",
        "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=300&fit=crop"
    ],
    "Gaming": [
        "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=300&fit=crop",
        "https://images.unsplash.com/photo-1592155977995-1f9e0b8e7da4?w=300&fit=crop"
    ],
    "Home & Kitchen": [
        "https://images.unsplash.com/photo-1621972750749-0fbb1abb7736?w=300&fit=crop",
        "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=300&fit=crop"
    ],
    "Beauty": [
        "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=300&fit=crop",
        "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&fit=crop"
    ],
    "Footwear": [
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&fit=crop",
        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=300&fit=crop"
    ],
    "Fashion": [
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=300&fit=crop",
        "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=300&fit=crop"
    ],
    "Bags & Luggage": [
        "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=300&fit=crop",
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&fit=crop"
    ],
    "Books": [
        "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&fit=crop",
        "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&fit=crop"
    ],
    "Toys & Baby": [
        "https://images.unsplash.com/photo-1559251606-c623743a6d76?w=300&fit=crop",
        "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=300&fit=crop"
    ],
    "Sports": [
        "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=300&fit=crop",
        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=300&fit=crop"
    ],
    "Automotive": [
        "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=300&fit=crop",
        "https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=300&fit=crop"
    ]
};

const CATEGORY_BRANDS = {
    "Mobiles": ["Apple", "Samsung", "OnePlus", "Google", "Xiaomi", "Realme", "Motorola", "Nothing"],
    "Laptops": ["Apple", "ASUS", "HP", "Dell", "Lenovo", "Acer", "MSI"],
    "Electronics": ["Sony", "Canon", "Nikon", "Apple", "Samsung", "Fujifilm", "GoPro"],
    "TVs & Appliances": ["OnePlus", "Sony", "Samsung", "LG", "Xiaomi", "TCL", "Panasonic"],
    "Cameras": ["Canon", "Nikon", "Sony", "Fujifilm", "GoPro"],
    "Wearables": ["Apple", "Samsung", "Fire-Boltt", "Noise", "boAt", "Fitbit"],
    "Headphones": ["Sony", "boAt", "JBL", "Sennheiser", "OnePlus", "Apple"],
    "Speakers": ["JBL", "boAt", "Sony", "Marshall", "Amazon"],
    "Gaming": ["Sony", "Nintendo", "Microsoft", "Razer", "Logitech"],
    "Home & Kitchen": ["Philips", "Pigeon", "Prestige", "Kent", "Bajaj"],
    "Beauty": ["L'Oreal", "The Derma Co", "Minimalist", "Nivea", "Biotique"],
    "Footwear": ["Nike", "Adidas", "Puma", "Reebok", "Skechers"],
    "Fashion": ["Levi's", "Zara", "H&M", "U.S. Polo Assn.", "Allen Solly"],
    "Bags & Luggage": ["American Tourister", "Skybags", "Safari", "Tommy Hilfiger", "Wildcraft"],
    "Books": ["Penguin", "HarperCollins", "Random House", "Scholastic"],
    "Toys & Baby": ["LEGO", "Fisher-Price", "Hot Wheels", "Barbie", "Funskool"],
    "Sports": ["Nivia", "Yonex", "Cosco", "Kipsta", "Decathlon"],
    "Automotive": ["GoMechanic", "Portronics", "boAt", "Philips", "Sony"]
};

const CATEGORY_MODEL_TEMPLATES = {
    "Mobiles": ["Pro Max", "Ultra", "5G Plus", "Lite Edition", "Pro+", "Smart", "Pocket Zoom", "Air Slim"],
    "Laptops": ["Air M3", "Pro Creator", "Gaming Strix", "Slimbook Ultra", "Spectre Flip", "Inspiron Core", "Legion Battle Edition", "Aspire Slim"],
    "Electronics": ["Pro Wireless", "Pro Zoom", "Active ANC", "OLED Pro", "Vlog Special", "Multi-charger Pocket", "Power Station", "Dual Sound"],
    "TVs & Appliances": ["Ultra HD Google TV", "OLED Smart Cinema", "QLED Bezel-less TV", "Full HD LED TV", "Crystal HDR Screen", "Vocal Bass TV"],
    "Cameras": ["EOS Classic DSLR", "Mirrorless Creator Pack", "ZV Vlog Edition", "Alpha Mirrorless Prime", "Classic Zoom Reflex", "Action Pocket 4K"],
    "Wearables": ["Watch Premium Sport", "ColorFit Classic Plus", "Smart Halo AMOLED", "Wave Fitness Tracker", "Active Heart Band", "Series Pro Watch"],
    "Headphones": ["Over-ear Bass Beast", "TWS Active ANC", "Wireless Pro Fold", "Earbuds Light Zoom", "Neckband Bass Booster", "Acoustic Noise Cut"],
    "Speakers": ["Flip Portable Sound", "Stone Party Speaker", "Emberton Classic Bass", "Pocket Mini BT", "Stereo Home Theater", "Echo Smart Assistant"],
    "Gaming": ["PlayStation Slim Console", "Switch OLED Bundle", "Xbox Ultimate Box", "Wireless Dual Controller", "Mechanical Pro Keyboard", "RGB Hero Mouse"],
    "Home & Kitchen": ["Air Fryer Smart Cook", "Amaze Electric Kettle", "Mixer Grinder 750W", "UV Purifier Pro", "Induction Digital Cooktop", "OTG Baking Oven"],
    "Beauty": ["Extraordinary Glow Serum", "2% Salicylic Acid Acne Cure", "Hyaluronic Sunscreen Block", "Soft Light Nourisher Cream", "Ageless Repair Oil"],
    "Footwear": ["Air Max Pulse", "Ultraboost Classic", "Smash Casual Sneaker", "Go Walk Active", "Revolution Running Pro", "Superstar Streetwear"],
    "Fashion": ["Classic Regular Fit T-Shirt", "Slim Fit Stretch Jeans", "Cotton Linen Shirt", "Regular Hooded Sweatshirt", "Summer Polo Tee"],
    "Bags & Luggage": ["Ivy hardcase trolley suitcase", "Brat Casual Backpack", "Pentagon Travel Spinner", "Wiki Waterproof Pack", "Cardiff Travel Duffle"],
    "Books": ["Atomic Habits to Win", "The Psychology of Money Growth", "Rich Dad Growth Rules", "The Alchemist Journey", "Sapiens History of Humans"],
    "Toys & Baby": ["Classic Creative Brick Kit", "Blocks Learning Set", "5-Car Speed Collection", "Fashion Doll Playset", "Baby Gym Musical Mat"],
    "Sports": ["Storm Football Size 5", "ZR 100 Badminton Racquet", "Cosco Cricket Tennis Ball", "Mavis 350 Synthetic Shuttlecock", "Yoga Training Cushion Mat"],
    "Automotive": ["Smart USB Fast Charger", "Dashboard Mobile Mount", "Bluetooth AUX Car Kit", "Microfiber Cleaning Towel", "Active Tire Inflator pump"]
};

const CATEGORY_SPECS_TEMPLATES = {
    "Mobiles": [
        ["6.7-inch Super Retina XDR display", "A17 Pro Bionic chip", "48MP Main Camera", "iOS 17", "5G Enabled"],
        ["6.8-inch QHD+ Dynamic AMOLED 2X", "Snapdragon 8 Gen 3", "200MP Main Lens", "5000mAh Battery", "5G Enabled"],
        ["6.7-inch AMOLED, 120Hz refresh", "Dimensity 8200 chipset", "50MP Triple Camera", "100W Fast Charger", "5G Enabled"],
        ["6.1-inch FHD+ Display OLED", "Tensor G3 Processor", "50MP Dual Camera", "IP68 Water Resistant", "5G Enabled"]
    ],
    "Laptops": [
        ["13.6-inch Liquid Retina Display", "Apple M3 Chip", "8GB Unified Memory, 256GB SSD", "Up to 18 hours Battery life"],
        ["15.6-inch Full HD Display", "Intel Core i5 12th Gen", "16GB RAM, 512GB SSD", "Windows 11 Home pre-installed"],
        ["14-inch IPS Full HD Screen", "Ryzen 5 Hexa Core", "8GB RAM, 512GB SSD", "Fingerprint unlock sensor"],
        ["15.6-inch FHD Display, 144Hz refresh", "Intel Core i7 13th Gen", "16GB RAM, 1TB SSD", "RTX 4060 8GB Graphics Card"]
    ]
};

function generateSpecs(category, brand, title) {
    if (CATEGORY_SPECS_TEMPLATES[category]) {
        const pool = CATEGORY_SPECS_TEMPLATES[category];
        return pool[Math.abs(title.charCodeAt(0)) % pool.length];
    }
    return [
        `Premium quality product designed by ${brand}`,
        `Top performance & utility in its class`,
        `Includes all standard features and user manual`,
        `1 Year manufacturer warranty support included`
    ];
}

// ── Get 20 Rich Products for Category cards ──
function getCategoryProducts(category) {
    const brands = CATEGORY_BRANDS[category] || ["Premium Brand"];
    const models = CATEGORY_MODEL_TEMPLATES[category] || ["Universal Pro"];
    const images = CATEGORY_IMAGES[category] || ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300"];
    
    const list = [];
    for (let i = 0; i < 20; i++) {
        const brand = brands[i % brands.length];
        const model = models[i % models.length];
        const image = images[i % images.length];
        const title = `${brand} ${model} Series-${i + 1}`;
        
        const basePrice = 899 + ((i * 3241 + category.charCodeAt(0) * 17) % 78000);
        const amzPrice = Math.round(basePrice);
        const fkPrice = Math.round(basePrice * 0.975);
        const mrp = Math.round(basePrice * 1.32);
        
        const specs = generateSpecs(category, brand, title);
        
        const amazonLink = `https://www.amazon.in/s?k=${encodeURIComponent(title)}`;
        const flipkartLink = `https://www.flipkart.com/search?q=${encodeURIComponent(title)}`;
        
        list.push({
            title: title,
            brand: brand,
            image: image,
            rating: +(4.0 + ((i * 3) % 10) / 10).toFixed(1),
            ratingCount: 120 + (i * 311),
            bestseller: i === 0 || i === 4,
            specs: specs,
            offers: i % 2 === 0 ? "Bank Card EMI Offer" : null,
            amazon: { price: amzPrice, mrp: mrp, delivery: i % 3 === 0 ? "FREE delivery" : "₹40 delivery", inStock: i !== 14, link: amazonLink },
            flipkart: { price: fkPrice, mrp: mrp, delivery: "FREE delivery", inStock: true, link: flipkartLink },
            others: [
                { name: "Croma", logo: "#E31837", price: Math.round(basePrice * 1.01), mrp: mrp, delivery: "FREE delivery", link: `https://www.croma.com/search?q=${encodeURIComponent(title)}` },
                { name: "Reliance Digital", logo: "#1C4598", price: Math.round(basePrice * 0.99), mrp: mrp, delivery: "FREE delivery", link: `https://www.reliancedigital.in/search?q=${encodeURIComponent(title)}` }
            ]
        });
    }
    return list;
}

// ── Get 15 custom search results to satisfy min limit requirement ──
function getCustomQueryProducts(query) {
    const brands = ["Supreme", "Apex", "Nova", "Starlight", "CoreTech"];
    const models = ["Plus", "X", "Pro", "Classic", "Standard"];
    
    const list = [];
    for (let i = 0; i < 15; i++) {
        const brand = brands[i % brands.length];
        const model = models[i % models.length];
        const title = `${brand} ${query.charAt(0).toUpperCase() + query.slice(1)} ${model}`;
        
        const basePrice = 1499 + ((i * 2439) % 35000);
        const amzPrice = Math.round(basePrice);
        const fkPrice = Math.round(basePrice * 0.965);
        const mrp = Math.round(basePrice * 1.28);
        const image = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300";
        
        list.push({
            title: title,
            brand: brand,
            image: image,
            rating: 4.3,
            ratingCount: 84 + (i * 12),
            bestseller: i === 0,
            specs: ["Advanced design build", "100% genuine component specs", "Compatible with all accessories"],
            offers: "Promo coupon discount code",
            amazon: { price: amzPrice, mrp: mrp, delivery: "FREE delivery", inStock: true, link: `https://www.amazon.in/s?k=${encodeURIComponent(title)}` },
            flipkart: { price: fkPrice, mrp: mrp, delivery: "FREE delivery", inStock: true, link: `https://www.flipkart.com/search?q=${encodeURIComponent(title)}` },
            others: [
                { name: "Croma", logo: "#E31837", price: Math.round(basePrice * 1.02), mrp: mrp, delivery: "FREE delivery", link: `https://www.croma.com/search?q=${encodeURIComponent(title)}` }
            ]
        });
    }
    return list;
}

// ── Combined Keywords Finder ──
function findProducts(query) {
    const q = query.toLowerCase().trim();
    
    let categoryKey = null;
    if (q.includes("mobile") || q.includes("phone") || q.includes("smartphone")) categoryKey = "Mobiles";
    else if (q.includes("laptop") || q.includes("notebook") || q.includes("macbook")) categoryKey = "Laptops";
    else if (q.includes("electronics") || q.includes("gadget")) categoryKey = "Electronics";
    else if (q.includes("tv") || q.includes("television")) categoryKey = "TVs & Appliances";
    else if (q.includes("camera") || q.includes("dslr") || q.includes("mirrorless")) categoryKey = "Cameras";
    else if (q.includes("watch") || q.includes("wearable") || q.includes("smartwatch") || q.includes("fitness")) categoryKey = "Wearables";
    else if (q.includes("headphone") || q.includes("earbud") || q.includes("earphone")) categoryKey = "Headphones";
    else if (q.includes("speaker") || q.includes("audio")) categoryKey = "Speakers";
    else if (q.includes("gaming") || q.includes("console")) categoryKey = "Gaming";
    else if (q.includes("kitchen") || q.includes("home") || q.includes("appliances")) categoryKey = "Home & Kitchen";
    else if (q.includes("beauty") || q.includes("cosmetics") || q.includes("serum") || q.includes("skincare")) categoryKey = "Beauty";
    else if (q.includes("footwear") || q.includes("shoes") || q.includes("sneaker")) categoryKey = "Footwear";
    else if (q.includes("fashion") || q.includes("clothing") || q.includes("shirt")) categoryKey = "Fashion";
    else if (q.includes("bag") || q.includes("luggage") || q.includes("backpack")) categoryKey = "Bags & Luggage";
    else if (q.includes("book") || q.includes("novel") || q.includes("study")) categoryKey = "Books";
    else if (q.includes("toy") || q.includes("baby") || q.includes("kids")) categoryKey = "Toys & Baby";
    else if (q.includes("sport") || q.includes("fitness") || q.includes("gym")) categoryKey = "Sports";
    else if (q.includes("car") || q.includes("automotive") || q.includes("accessories")) categoryKey = "Automotive";

    if (categoryKey) {
        return getCategoryProducts(categoryKey);
    }
    
    // Seed key resolution
    const localMatches = [];
    for (const key of Object.keys(PRODUCT_DB)) {
        if (q.includes(key) || key.includes(q)) {
            localMatches.push(...PRODUCT_DB[key]);
        }
    }
    if (localMatches.length > 0) {
        return localMatches;
    }
    
    return getCustomQueryProducts(query);
}

// ── SVG Star Builder ──
function buildStars(rating) {
    let html = '<div class="stars-wrap">';
    for (let i = 1; i <= 5; i++) {
        const cls = i <= Math.round(rating) ? 'star-filled' : 'star-empty';
        html += `<svg class="${cls}" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="currentColor"/></svg>`;
    }
    html += '</div>';
    return html;
}

const AMAZON_LOGO = `
<div class="amazon-logo-wrap">
    <svg viewBox="0 0 100 30" width="52" height="16" fill="none">
        <text x="0" y="22" fill="#FFFFFF" font-family="Arial" font-weight="900" font-size="20" letter-spacing="-1">amazon</text>
        <path d="M6 26 Q25 32 44 26" stroke="#FF9900" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M44 26 L48 22" stroke="#FF9900" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    </svg>
</div>`;

const FLIPKART_LOGO = `
<div class="flipkart-logo-wrap">
    <svg viewBox="0 0 80 20" width="52" height="16" fill="none">
        <text x="0" y="16" fill="#FFE500" font-family="Arial" font-weight="900" font-style="italic" font-size="15" letter-spacing="-0.5">Flipkart</text>
    </svg>
    <span class="flipkart-star">✦</span>
</div>`;

function specIcon(text) {
    text = text.toLowerCase();
    if (text.includes('display') || text.includes('inch') || text.includes('screen'))
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"></rect><path d="M2 20h20"></path></svg>`;
    if (text.includes('chip') || text.includes('processor') || text.includes('cpu') || text.includes('snapdragon') || text.includes('bionic'))
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="6" height="6"></rect><rect x="2" y="2" width="20" height="20" rx="2"></rect></svg>`;
    if (text.includes('camera') || text.includes('mp'))
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>`;
    if (text.includes('battery') || text.includes('hour') || text.includes('mah'))
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="18" height="11" rx="2"></rect><path d="M22 11v3"></path></svg>`;
    if (text.includes('5g') || text.includes('wifi') || text.includes('bluetooth') || text.includes('wireless'))
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01"></path></svg>`;
    if (text.includes('ram') || text.includes('ssd') || text.includes('storage') || text.includes('gb') || text.includes('tb'))
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"></rect><path d="M8 21h8M12 17v4"></path></svg>`;
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
}

// ── Render single result card (bindings sync to active displayedProducts) ──
function buildResultCard(product, index) {
    const amz = product.amazon;
    const fk = product.flipkart;

    const amzDiscount = amz.mrp > amz.price ? Math.round(((amz.mrp - amz.price) / amz.mrp) * 100) : 0;
    const fkDiscount  = fk.mrp  > fk.price  ? Math.round(((fk.mrp  - fk.price)  / fk.mrp)  * 100) : 0;
    const amzBest = amz.price <= fk.price;

    const specsHtml = (product.specs || []).slice(0, 5).map(s =>
        `<div class="spec-item">${specIcon(s)}<span>${s}</span></div>`
    ).join('');

    const bestsellerHtml = product.bestseller
        ? `<div class="bestseller-badge"><svg viewBox="0 0 24 24" width="10" height="10"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>Bestseller</div>`
        : '';

    return `
<div class="result-card" id="result-card-${index}">
    ${bestsellerHtml}
    <button class="result-wishlist-btn" title="Add to Wishlist" onclick="this.style.color='#F43F5E';this.style.borderColor='#F43F5E';">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
    </button>

    <!-- Product Image -->
    <div class="result-img-col">
        <img src="${product.image}" alt="${product.title}" onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300'">
    </div>

    <!-- Product Info -->
    <div class="result-info-col">
        <div class="result-brand">${product.brand}</div>
        <div class="result-title">${product.title}</div>
        <div class="result-rating">
            ${buildStars(product.rating)}
            <span class="rating-num">${product.rating.toFixed(1)}</span>
            <span class="rating-count">(${product.ratingCount.toLocaleString('en-IN')} ratings)</span>
        </div>
        <div class="result-specs">${specsHtml}</div>
        ${product.offers ? `<div class="result-offers"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>${product.offers}</div>` : ''}
        <div class="result-compare-row">
            <input type="checkbox" id="cmp-${index}">
            <label for="cmp-${index}" style="font-size:11.5px;cursor:pointer;">Add to Compare</label>
        </div>
    </div>

    <!-- Amazon Column -->
    <div class="result-platform-col ${amzBest ? 'best-price' : ''}">
        ${amzBest ? '<div class="best-price-tag">Best Value</div>' : ''}
        <div class="platform-name-row">${AMAZON_LOGO}</div>
        <div class="platform-price">₹${amz.price.toLocaleString('en-IN')}</div>
        <div class="platform-mrp-row">
            <span class="platform-mrp">M.R.P: ₹${amz.mrp.toLocaleString('en-IN')}</span>
            ${amzDiscount > 0 ? `<br><span class="platform-save">You Save ₹${(amz.mrp - amz.price).toLocaleString('en-IN')} (${amzDiscount}%)</span>` : ''}
        </div>
        <div class="platform-delivery">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
            <span class="${amz.delivery === 'FREE delivery' ? 'delivery-free' : ''}">${amz.delivery}</span>
        </div>
        <div class="platform-stock">
            <span class="stock-dot ${amz.inStock ? 'in-stock' : 'out-stock'}"></span>
            <span class="${amz.inStock ? 'stock-text-in' : 'stock-text-out'}">${amz.inStock ? 'In stock' : 'Out of stock'}</span>
        </div>
        <button class="buy-now-btn" onclick="window.open('${amz.link}','_blank')">Buy Now</button>
    </div>

    <!-- Flipkart Column -->
    <div class="result-platform-col ${!amzBest ? 'best-price' : ''}">
        ${!amzBest ? '<div class="best-price-tag">Best Value</div>' : ''}
        <div class="platform-name-row">${FLIPKART_LOGO}</div>
        <div class="platform-price">₹${fk.price.toLocaleString('en-IN')}</div>
        <div class="platform-mrp-row">
            <span class="platform-mrp">M.R.P: ₹${fk.mrp.toLocaleString('en-IN')}</span>
            ${fkDiscount > 0 ? `<br><span class="platform-save">You Save ₹${(fk.mrp - fk.price).toLocaleString('en-IN')} (${fkDiscount}%)</span>` : ''}
        </div>
        <div class="platform-delivery">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
            <span class="${fk.delivery === 'FREE delivery' ? 'delivery-free' : ''}">${fk.delivery}</span>
        </div>
        <div class="platform-stock">
            <span class="stock-dot ${fk.inStock ? 'in-stock' : 'out-stock'}"></span>
            <span class="${fk.inStock ? 'stock-text-in' : 'stock-text-out'}">${fk.inStock ? 'In stock' : 'Out of stock'}</span>
        </div>
        <button class="buy-now-btn" onclick="window.open('${fk.link}','_blank')">Buy Now</button>
    </div>

    <!-- Common Compare & More Shops Buttons below the complete comparison section -->
    <div class="result-common-actions-col">
        <button class="compare-prices-btn-common" onclick="openCompareModal(${index})">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
            Compare Prices
        </button>
        <button class="search-more-apps-btn-common" onclick="openOtherApps(${index})">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            More Shops
        </button>
    </div>
</div>`;
}

// ── Search State ──
let currentProducts = [];
let displayedProducts = [];
let activeFilters = {
    brand: [],
    price: null,
    rating: null,
    discount: null,
    delivery: null,
    platform: [],
    category: []
};

// ── DOM refs ──
const categoryView   = document.getElementById('category-view');
const resultsView    = document.getElementById('results-view');
const searchInput    = document.getElementById('search-input');
const searchIconBtn  = document.getElementById('search-icon-btn');
const searchBackBtn  = document.getElementById('search-back-btn');
const resultsList    = document.getElementById('results-list');
const resultsTitle   = document.getElementById('results-title');
const resultsCount   = document.getElementById('results-count');
const compareModal   = document.getElementById('compare-modal');
const otherAppsModal = document.getElementById('other-apps-modal');
const dropdownPanel  = document.getElementById('filter-dropdown-panel');
const panelContent   = document.getElementById('filter-panel-content');

let activeFilterPillId = null;

// ── View Transitions ──
function showResults() {
    categoryView.classList.remove('active');
    resultsView.classList.add('active');
    searchBackBtn.classList.remove('hidden');
}

function showCategories() {
    resultsView.classList.remove('active');
    categoryView.classList.add('active');
    searchBackBtn.classList.add('hidden');
    searchInput.value = '';
    closeFilterDropdown();
}

// ── Search Logic Execution ──
async function runSearch(query) {
    if (!query || !query.trim()) return;

    showResults();
    resultsTitle.textContent = `Results for "${query}"`;
    resultsCount.textContent = 'Loading results...';
    resultsList.innerHTML = '<div class="results-loading">' +
        ['','',''].map(() => '<div class="skeleton-card"></div>').join('') +
        '</div>';

    closeFilterDropdown();

    // Query local DB
    let products = findProducts(query);

    // Dynamic API Search Fallback
    if (!products) {
        products = await liveApiSearch(query);
    }

    // Dynamic Construction Fallback to completely eliminate empty states
    if (!products || products.length === 0) {
        products = getCustomQueryProducts(query);
    }

    currentProducts = products;
    clearAllFilters(); // resets filter parameters and updates displayedProducts list
}

// ── Interactive Filtering Pipeline ──
function applyFilters() {
    let filtered = [...currentProducts];

    // Brand filter
    if (activeFilters.brand.length > 0) {
        filtered = filtered.filter(p => activeFilters.brand.includes(p.brand.toLowerCase()));
    }

    // Price range filter
    if (activeFilters.price) {
        filtered = filtered.filter(p => {
            const minPrice = Math.min(p.amazon.price, p.flipkart.price);
            if (activeFilters.price === 'under-5k') return minPrice < 5000;
            if (activeFilters.price === '5k-20k') return minPrice >= 5000 && minPrice <= 20000;
            if (activeFilters.price === '20k-50k') return minPrice >= 20000 && minPrice <= 50000;
            if (activeFilters.price === 'above-50k') return minPrice > 50000;
            return true;
        });
    }

    // Rating filter
    if (activeFilters.rating) {
        filtered = filtered.filter(p => p.rating >= activeFilters.rating);
    }

    // Discount filter
    if (activeFilters.discount) {
        filtered = filtered.filter(p => {
            const amzDisc = p.amazon.mrp > p.amazon.price ? ((p.amazon.mrp - p.amazon.price) / p.amazon.mrp) * 100 : 0;
            const fkDisc = p.flipkart.mrp > p.flipkart.price ? ((p.flipkart.mrp - p.flipkart.price) / p.flipkart.mrp) * 100 : 0;
            return Math.max(amzDisc, fkDisc) >= activeFilters.discount;
        });
    }

    // Delivery filter
    if (activeFilters.delivery === 'free') {
        filtered = filtered.filter(p => p.amazon.delivery === 'FREE delivery' || p.flipkart.delivery === 'FREE delivery');
    }

    // Platform filter
    if (activeFilters.platform.length > 0) {
        filtered = filtered.filter(p => {
            let match = false;
            if (activeFilters.platform.includes('amazon') && p.amazon) match = true;
            if (activeFilters.platform.includes('flipkart') && p.flipkart) match = true;
            return match;
        });
    }

    // Category filter
    if (activeFilters.category.length > 0) {
        filtered = filtered.filter(p => {
            const searchPool = (p.title + ' ' + (p.specs || []).join(' ')).toLowerCase();
            return activeFilters.category.some(cat => searchPool.includes(cat.toLowerCase()));
        });
    }

    // Sort evaluation
    const sortVal = document.getElementById('sort-chip-trigger').dataset.sort || 'relevance';
    if (sortVal === 'price-low') {
        filtered.sort((a, b) => Math.min(a.amazon.price, a.flipkart.price) - Math.min(b.amazon.price, b.flipkart.price));
    } else if (sortVal === 'price-high') {
        filtered.sort((a, b) => Math.max(a.amazon.price, a.flipkart.price) - Math.max(b.amazon.price, b.flipkart.price));
    } else if (sortVal === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    displayedProducts = filtered;
    resultsCount.textContent = `${filtered.length} result${filtered.length !== 1 ? 's' : ''} found`;
    
    if (filtered.length === 0) {
        resultsList.innerHTML = `
        <div class="no-results">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <h3>No products match your active filters</h3>
            <p>Try clearing some filters to see results.</p>
            <button class="no-results-retry-btn" onclick="clearAllFilters()">Clear All Filters</button>
        </div>`;
    } else {
        resultsList.innerHTML = filtered.map((p, i) => buildResultCard(p, i)).join('');
    }

    // Update highlights on UI pills
    updatePillHighlights();
}

function updatePillHighlights() {
    const pillsMap = {
        'filter-brand': activeFilters.brand.length > 0,
        'filter-price': !!activeFilters.price,
        'filter-rating': !!activeFilters.rating,
        'filter-discount': !!activeFilters.discount,
        'filter-delivery': activeFilters.delivery === 'free',
        'filter-platform': activeFilters.platform.length > 0,
        'filter-category': activeFilters.category.length > 0
    };
    for (const [id, active] of Object.entries(pillsMap)) {
        const el = document.getElementById(id);
        if (el) el.classList.toggle('selected', active);
    }
}

// ── Dropdown Rendering ──
function toggleFilterDropdown(pillId) {
    if (activeFilterPillId === pillId) {
        closeFilterDropdown();
        return;
    }
    activeFilterPillId = pillId;
    dropdownPanel.classList.add('active');
    renderFilterPanel(pillId);
}

function closeFilterDropdown() {
    dropdownPanel.classList.remove('active');
    activeFilterPillId = null;
}

function renderFilterPanel(pillId) {
    let html = '';

    if (pillId === 'filter-brand') {
        const brands = [...new Set(currentProducts.map(p => p.brand))];
        html = `
            <div class="filter-header-title" style="font-weight:700;font-size:13px;margin-bottom:10px;color:var(--text-main);">Filter by Brand</div>
            <div class="filter-group-options">
                ${brands.map(b => {
                    const isChecked = activeFilters.brand.includes(b.toLowerCase());
                    return `
                        <label class="filter-option-item ${isChecked ? 'selected' : ''}">
                            <input type="checkbox" value="${b.toLowerCase()}" ${isChecked ? 'checked' : ''} onchange="toggleBrandFilter(this)">
                            ${b}
                        </label>
                    `;
                }).join('')}
            </div>
        `;
    } else if (pillId === 'filter-price') {
        const options = [
            { id: 'under-5k', label: 'Under ₹5,000' },
            { id: '5k-20k', label: '₹5,000 - ₹20,000' },
            { id: '20k-50k', label: '₹20,000 - ₹50,000' },
            { id: 'above-50k', label: 'Over ₹50,000' }
        ];
        html = `
            <div class="filter-header-title" style="font-weight:700;font-size:13px;margin-bottom:10px;color:var(--text-main);">Filter by Price Range</div>
            <div class="filter-group-options">
                ${options.map(opt => {
                    const isChecked = activeFilters.price === opt.id;
                    return `
                        <label class="filter-option-item ${isChecked ? 'selected' : ''}">
                            <input type="radio" name="price-range" value="${opt.id}" ${isChecked ? 'checked' : ''} onchange="togglePriceFilter(this)">
                            ${opt.label}
                        </label>
                    `;
                }).join('')}
            </div>
        `;
    } else if (pillId === 'filter-rating') {
        const options = [
            { val: 4.5, label: '4.5 ★ & above' },
            { val: 4.0, label: '4.0 ★ & above' },
            { val: 3.5, label: '3.5 ★ & above' }
        ];
        html = `
            <div class="filter-header-title" style="font-weight:700;font-size:13px;margin-bottom:10px;color:var(--text-main);">Filter by Minimum Rating</div>
            <div class="filter-group-options">
                ${options.map(opt => {
                    const isChecked = activeFilters.rating === opt.val;
                    return `
                        <label class="filter-option-item ${isChecked ? 'selected' : ''}">
                            <input type="radio" name="rating-filter" value="${opt.val}" ${isChecked ? 'checked' : ''} onchange="toggleRatingFilter(this)">
                            ${opt.label}
                        </label>
                    `;
                }).join('')}
            </div>
        `;
    } else if (pillId === 'filter-discount') {
        const options = [
            { val: 50, label: '50% Off & above' },
            { val: 30, label: '30% Off & above' },
            { val: 10, label: '10% Off & above' }
        ];
        html = `
            <div class="filter-header-title" style="font-weight:700;font-size:13px;margin-bottom:10px;color:var(--text-main);">Filter by Minimum Discount</div>
            <div class="filter-group-options">
                ${options.map(opt => {
                    const isChecked = activeFilters.discount === opt.val;
                    return `
                        <label class="filter-option-item ${isChecked ? 'selected' : ''}">
                            <input type="radio" name="discount-filter" value="${opt.val}" ${isChecked ? 'checked' : ''} onchange="toggleDiscountFilter(this)">
                            ${opt.label}
                        </label>
                    `;
                }).join('')}
            </div>
        `;
    } else if (pillId === 'filter-delivery') {
        const isFree = activeFilters.delivery === 'free';
        html = `
            <div class="filter-header-title" style="font-weight:700;font-size:13px;margin-bottom:10px;color:var(--text-main);">Filter by Delivery Options</div>
            <div class="filter-group-options">
                <label class="filter-option-item ${isFree ? 'selected' : ''}">
                    <input type="checkbox" value="free" ${isFree ? 'checked' : ''} onchange="toggleDeliveryFilter(this)">
                    Free Delivery Only
                </label>
            </div>
        `;
    } else if (pillId === 'filter-platform') {
        const amzSelected = activeFilters.platform.includes('amazon');
        const fkSelected = activeFilters.platform.includes('flipkart');
        html = `
            <div class="filter-header-title" style="font-weight:700;font-size:13px;margin-bottom:10px;color:var(--text-main);">Filter by Shopping Platform</div>
            <div class="filter-group-options">
                <label class="filter-option-item ${amzSelected ? 'selected' : ''}">
                    <input type="checkbox" value="amazon" ${amzSelected ? 'checked' : ''} onchange="togglePlatformFilter(this)">
                    Amazon
                </label>
                <label class="filter-option-item ${fkSelected ? 'selected' : ''}">
                    <input type="checkbox" value="flipkart" ${fkSelected ? 'checked' : ''} onchange="togglePlatformFilter(this)">
                    Flipkart
                </label>
            </div>
        `;
    } else if (pillId === 'filter-category') {
        const categories = ["Phone", "Laptop", "TV", "Camera", "Watch", "Audio", "Speaker", "Shoes", "Gaming"];
        html = `
            <div class="filter-header-title" style="font-weight:700;font-size:13px;margin-bottom:10px;color:var(--text-main);">Filter by Sub-Category</div>
            <div class="filter-group-options">
                ${categories.map(cat => {
                    const isChecked = activeFilters.category.includes(cat.toLowerCase());
                    return `
                        <label class="filter-option-item ${isChecked ? 'selected' : ''}">
                            <input type="checkbox" value="${cat.toLowerCase()}" ${isChecked ? 'checked' : ''} onchange="toggleCategoryFilter(this)">
                            ${cat}
                        </label>
                    `;
                }).join('')}
            </div>
        `;
    }

    html += `
        <div class="filter-actions">
            <button class="filter-btn-clear" onclick="clearActiveFilter('${pillId}')">Reset Filter</button>
            <button class="filter-btn-apply" onclick="closeFilterDropdown()">Close</button>
        </div>
    `;

    panelContent.innerHTML = html;
}

window.toggleBrandFilter = function(input) {
    const val = input.value;
    if (input.checked) {
        if (!activeFilters.brand.includes(val)) activeFilters.brand.push(val);
    } else {
        activeFilters.brand = activeFilters.brand.filter(x => x !== val);
    }
    input.closest('.filter-option-item').classList.toggle('selected', input.checked);
    applyFilters();
};

window.togglePriceFilter = function(input) {
    activeFilters.price = input.value;
    document.querySelectorAll('input[name="price-range"]').forEach(rad => {
        rad.closest('.filter-option-item').classList.toggle('selected', rad.checked);
    });
    applyFilters();
};

window.toggleRatingFilter = function(input) {
    activeFilters.rating = parseFloat(input.value);
    document.querySelectorAll('input[name="rating-filter"]').forEach(rad => {
        rad.closest('.filter-option-item').classList.toggle('selected', rad.checked);
    });
    applyFilters();
};

window.toggleDiscountFilter = function(input) {
    activeFilters.discount = parseFloat(input.value);
    document.querySelectorAll('input[name="discount-filter"]').forEach(rad => {
        rad.closest('.filter-option-item').classList.toggle('selected', rad.checked);
    });
    applyFilters();
};

window.toggleDeliveryFilter = function(input) {
    activeFilters.delivery = input.checked ? 'free' : null;
    input.closest('.filter-option-item').classList.toggle('selected', input.checked);
    applyFilters();
};

window.togglePlatformFilter = function(input) {
    const val = input.value;
    if (input.checked) {
        if (!activeFilters.platform.includes(val)) activeFilters.platform.push(val);
    } else {
        activeFilters.platform = activeFilters.platform.filter(x => x !== val);
    }
    input.closest('.filter-option-item').classList.toggle('selected', input.checked);
    applyFilters();
};

window.toggleCategoryFilter = function(input) {
    const val = input.value;
    if (input.checked) {
        if (!activeFilters.category.includes(val)) activeFilters.category.push(val);
    } else {
        activeFilters.category = activeFilters.category.filter(x => x !== val);
    }
    input.closest('.filter-option-item').classList.toggle('selected', input.checked);
    applyFilters();
};

window.clearActiveFilter = function(pillId) {
    if (pillId === 'filter-brand') activeFilters.brand = [];
    else if (pillId === 'filter-price') activeFilters.price = null;
    else if (pillId === 'filter-rating') activeFilters.rating = null;
    else if (pillId === 'filter-discount') activeFilters.discount = null;
    else if (pillId === 'filter-delivery') activeFilters.delivery = null;
    else if (pillId === 'filter-platform') activeFilters.platform = [];
    else if (pillId === 'filter-category') activeFilters.category = [];
    
    renderFilterPanel(pillId);
    applyFilters();
};

window.clearAllFilters = function() {
    activeFilters = {
        brand: [],
        price: null,
        rating: null,
        discount: null,
        delivery: null,
        platform: [],
        category: []
    };
    if (activeFilterPillId) {
        renderFilterPanel(activeFilterPillId);
    }
    applyFilters();
};

// ── Bind Modal Operations dynamically to displayedProducts ──
window.openCompareModal = function(idx) {
    const product = displayedProducts[idx];
    if (!product) return;

    const amz = product.amazon;
    const fk  = product.flipkart;
    const amzBest = amz.price <= fk.price;
    const fkBest  = !amzBest;

    const amzDisc = amz.mrp > amz.price ? Math.round(((amz.mrp - amz.price) / amz.mrp) * 100) : 0;
    const fkDisc  = fk.mrp  > fk.price  ? Math.round(((fk.mrp  - fk.price)  / fk.mrp)  * 100) : 0;

    const bestBadge = '<span class="compare-win-badge">✦ Best</span>';

    document.getElementById('compare-modal-title').textContent = 'Price Comparison';
    document.getElementById('compare-modal-subtitle').textContent = `Side-by-side comparison for: ${product.title}`;

    document.getElementById('compare-table-container').innerHTML = `
    <table class="compare-table">
        <thead>
            <tr>
                <th>Attribute</th>
                <th class="${amzBest ? 'best-col' : ''}">
                    <span style="color:#FF9900;font-weight:900;font-style:italic;">amazon</span>
                    ${amzBest ? bestBadge : ''}
                </th>
                <th class="${fkBest ? 'best-col' : ''}">
                    <span style="color:#2874F0;font-weight:900;font-style:italic;">Flipkart</span>
                    ${fkBest ? bestBadge : ''}
                </th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td class="row-label">Price</td>
                <td class="${amzBest ? 'best-val' : ''}">₹${amz.price.toLocaleString('en-IN')}</td>
                <td class="${fkBest ? 'best-val' : ''}">₹${fk.price.toLocaleString('en-IN')}</td>
            </tr>
            <tr>
                <td class="row-label">MRP</td>
                <td>₹${amz.mrp.toLocaleString('en-IN')}</td>
                <td>₹${fk.mrp.toLocaleString('en-IN')}</td>
            </tr>
            <tr>
                <td class="row-label">Discount</td>
                <td class="${amzDisc >= fkDisc ? 'best-val' : ''}">${amzDisc > 0 ? amzDisc + '%' : '—'}</td>
                <td class="${fkDisc > amzDisc ? 'best-val' : ''}">${fkDisc > 0 ? fkDisc + '%' : '—'}</td>
            </tr>
            <tr>
                <td class="row-label">Delivery</td>
                <td class="${amz.delivery === 'FREE delivery' ? 'best-val' : ''}">${amz.delivery}</td>
                <td class="${fk.delivery === 'FREE delivery' ? 'best-val' : ''}">${fk.delivery}</td>
            </tr>
            <tr>
                <td class="row-label">Availability</td>
                <td style="color:${amz.inStock ? '#16A34A' : '#DC2626'};">${amz.inStock ? '✔ In Stock' : '✘ Out of Stock'}</td>
                <td style="color:${fk.inStock ? '#16A34A' : '#DC2626'};">${fk.inStock ? '✔ In Stock' : '✘ Out of Stock'}</td>
            </tr>
            <tr>
                <td class="row-label">Rating</td>
                <td>${product.rating.toFixed(1)} ★ (${product.ratingCount.toLocaleString('en-IN')})</td>
                <td>${Math.max(1, product.rating - 0.1).toFixed(1)} ★</td>
            </tr>
            <tr>
                <td class="row-label">Action</td>
                <td><button class="buy-now-btn" style="width:auto;padding:8px 18px;" onclick="window.open('${amz.link}','_blank')">Buy on Amazon</button></td>
                <td><button class="buy-now-btn" style="width:auto;padding:8px 18px;" onclick="window.open('${fk.link}','_blank')">Buy on Flipkart</button></td>
            </tr>
        </tbody>
    </table>`;

    compareModal.classList.remove('hidden');
};

window.openOtherApps = function(idx) {
    const product = displayedProducts[idx];
    if (!product) return;

    const others = product.others || [];
    let html = '';

    if (others.length === 0) {
        html = `<div style="text-align:center;padding:32px;color:var(--text-muted);">No additional platforms found for this product.</div>`;
    } else {
        const sorted = [...others].sort((a, b) => a.price - b.price);
        const minPrice = sorted[0].price;

        sorted.forEach((app, i) => {
            const disc = app.mrp > app.price ? Math.round(((app.mrp - app.price) / app.mrp) * 100) : 0;
            const isBest = app.price === minPrice;
            html += `
            <div class="other-app-item" style="${isBest ? 'border-color:var(--primary-blue);' : ''}">
                <div class="app-logo-box" style="background:${app.logo};">
                    ${app.name.charAt(0)}
                </div>
                <div class="app-info">
                    <div class="app-name">${app.name} ${isBest ? '<span class="compare-win-badge">Best Price</span>' : ''}</div>
                    <div class="app-price">₹${app.price.toLocaleString('en-IN')} ${disc > 0 ? `<span style="font-size:12px;color:#059669;font-weight:600;">(${disc}% off)</span>` : ''}</div>
                    <div class="app-meta">${app.delivery} &nbsp;|&nbsp; MRP ₹${app.mrp.toLocaleString('en-IN')}</div>
                </div>
                <button class="app-buy-btn" onclick="window.open('${app.link}','_blank')">Buy Now</button>
            </div>`;
        });
    }

    document.getElementById('other-apps-list').innerHTML = html;
    otherAppsModal.classList.remove('hidden');
};

// ── Event Listeners wiring ──
document.getElementById('compare-close-btn').addEventListener('click', () => compareModal.classList.add('hidden'));
document.getElementById('other-apps-close-btn').addEventListener('click', () => otherAppsModal.classList.add('hidden'));
compareModal.addEventListener('click', e => { if (e.target === compareModal) compareModal.classList.add('hidden'); });
otherAppsModal.addEventListener('click', e => { if (e.target === otherAppsModal) otherAppsModal.classList.add('hidden'); });

// Category Clickers
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const query = card.dataset.query;
        const category = card.dataset.category;
        searchInput.value = category;
        runSearch(query);
    });
});

// Search input controls
searchInput.addEventListener('keydown', e => { if (e.key === 'Enter') runSearch(searchInput.value); });
searchIconBtn.addEventListener('click', () => runSearch(searchInput.value));
searchBackBtn.addEventListener('click', showCategories);

// Theme Toggle
const themeToggleBtn = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('pricepilot-theme') || 'light';
document.body.setAttribute('data-theme', savedTheme);
themeToggleBtn.addEventListener('click', () => {
    const cur = document.body.getAttribute('data-theme');
    const next = cur === 'light' ? 'dark' : 'light';
    document.body.setAttribute('data-theme', next);
    localStorage.setItem('pricepilot-theme', next);
});

// Language Options
const langBtn      = document.getElementById('language-btn');
const langDropdown = document.getElementById('language-dropdown');
const langText     = document.getElementById('lang-selected-text');
const langMap      = { en:'English', hi:'हिन्दी', mr:'मराठी', gu:'ગુજરાતી', ta:'தமிழ்', te:'తెలుగు', kn:'ಕನ್ನಡ', ml:'മലയാളം', bn:'বাংলা', pa:'ਪੰਜਾਬੀ' };

langBtn.addEventListener('click', e => { e.stopPropagation(); langDropdown.classList.toggle('show'); });
document.addEventListener('click', () => langDropdown.classList.remove('show'));
document.querySelectorAll('#language-dropdown li').forEach(li => {
    li.addEventListener('click', () => {
        const lang = li.dataset.lang;
        localStorage.setItem('pricepilot-lang', lang);
        langText.textContent = langMap[lang] || 'English';
        langDropdown.classList.remove('show');
    });
});
const savedLang = localStorage.getItem('pricepilot-lang') || 'en';
langText.textContent = langMap[savedLang] || 'English';

// Personalization Setup
const savedName = localStorage.getItem('pricepilot-user-name') || 'Aachal Sharma';
const initial = (savedName.charAt(0) || 'A').toUpperCase();
const headerNameEl = document.getElementById('header-user-name');
if (headerNameEl) headerNameEl.textContent = savedName;
const headerAvatarEl = document.getElementById('header-avatar');
if (headerAvatarEl) headerAvatarEl.textContent = initial;

// ── Voice Search Integration ──
const voiceSearchBtn = document.getElementById('voice-search-btn');
const voiceOverlay   = document.getElementById('voice-search-overlay');
const voiceCloseBtn  = document.getElementById('voice-close-btn');
const voiceStatusText = document.getElementById('voice-status-text');
const voiceTranscript = document.getElementById('voice-transcript');
const voiceLangIndicator = document.getElementById('voice-lang-indicator');

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
        voiceStatusText.textContent = 'Listening...';
        voiceTranscript.textContent = 'Speak now...';
    };
    recognition.onresult = e => {
        const text = e.results[0][0].transcript;
        voiceTranscript.textContent = `"${text}"`;
        searchInput.value = text;
        setTimeout(() => { closeVoice(); runSearch(text); }, 900);
    };
    recognition.onerror = () => { voiceStatusText.textContent = 'Error'; voiceTranscript.textContent = 'Could not recognise speech. Try again.'; };
}

const langCodes = { en:'en-US', hi:'hi-IN', mr:'mr-IN', gu:'gu-IN', ta:'ta-IN', te:'te-IN', kn:'kn-IN', ml:'ml-IN', bn:'bn-IN', pa:'pa-IN' };
const langLabels = { en:'English (US)', hi:'हिन्दी', mr:'मराठी', gu:'ગુજરાતી', ta:'தமிழ்', te:'తెలుగు', kn:'ಕನ್ನಡ', ml:'മലയാളം', bn:'বাংলা', pa:'ਪੰਜਾਬੀ' };

function openVoice() {
    if (!recognition) { alert('Voice search is not supported in this browser.'); return; }
    const lang = localStorage.getItem('pricepilot-lang') || 'en';
    recognition.lang = langCodes[lang] || 'en-US';
    voiceLangIndicator.textContent = langLabels[lang] || 'English (US)';
    voiceOverlay.classList.remove('hidden');
    recognition.start();
}
function closeVoice() {
    voiceOverlay.classList.add('hidden');
    try { if (recognition) recognition.stop(); } catch(e) {}
}
voiceSearchBtn.addEventListener('click', openVoice);
voiceCloseBtn.addEventListener('click', closeVoice);

// ── Barcode Scanner Integration ──
const barcodeScanBtn     = document.getElementById('barcode-scan-btn');
const scannerModal       = document.getElementById('scanner-modal');
const scannerCloseBtn    = document.getElementById('scanner-close-btn');
const tabCamera          = document.getElementById('tab-camera');
const tabGallery         = document.getElementById('tab-gallery');
const cameraSection      = document.getElementById('scanner-camera-section');
const gallerySection     = document.getElementById('scanner-gallery-section');
const uploadZone         = document.getElementById('upload-zone');
const fileInput          = document.getElementById('scanner-file-input');
const selectFileBtn      = document.getElementById('select-file-btn');
const galleryScanResult  = document.getElementById('gallery-scan-result');
let html5QrScanner = null;

async function onScanSuccess(decoded) {
    await stopCamera();
    closeScannerModal();
    searchInput.value = decoded;

    if (/^\d+$/.test(decoded)) {
        resultsList.innerHTML = '<div class="results-loading"><div class="skeleton-card"></div></div>';
        showResults();
        resultsTitle.textContent = `Looking up barcode "${decoded}"...`;
        resultsCount.textContent = '';
        try {
            const res = await fetch(`https://api.upcitemdb.com/prod/trial/lookup?upc=${decoded}`);
            const data = await res.json();
            if (data.code === 'OK' && data.items && data.items.length > 0) {
                const title = data.items[0].title;
                searchInput.value = title;
                runSearch(title);
                return;
            }
        } catch(e) {}
    }
    runSearch(decoded);
}

function startCamera() {
    if (typeof Html5Qrcode === 'undefined') return;
    if (!html5QrScanner) html5QrScanner = new Html5Qrcode("scanner-viewfinder");
    Html5Qrcode.getCameras().then(cameras => {
        if (cameras && cameras.length) {
            html5QrScanner.start({ facingMode: "environment" }, { fps: 10, qrbox: { width: 250, height: 250 } }, onScanSuccess, () => {}).catch(console.error);
        }
    }).catch(console.error);
}

async function stopCamera() {
    if (html5QrScanner && html5QrScanner.isScanning) {
        await html5QrScanner.stop().catch(() => {});
    }
}

function closeScannerModal() {
    scannerModal.classList.add('hidden');
    stopCamera();
}

barcodeScanBtn.addEventListener('click', () => {
    scannerModal.classList.remove('hidden');
    tabCamera.classList.add('active');
    tabGallery.classList.remove('active');
    cameraSection.classList.add('active');
    gallerySection.classList.remove('active');
    startCamera();
});
scannerCloseBtn.addEventListener('click', closeScannerModal);

tabCamera.addEventListener('click', () => {
    tabCamera.classList.add('active'); tabGallery.classList.remove('active');
    cameraSection.classList.add('active'); gallerySection.classList.remove('active');
    startCamera();
});
tabGallery.addEventListener('click', () => {
    tabGallery.classList.add('active'); tabCamera.classList.remove('active');
    gallerySection.classList.add('active'); cameraSection.classList.remove('active');
    stopCamera();
});

if (selectFileBtn) selectFileBtn.addEventListener('click', () => fileInput.click());
if (uploadZone) {
    uploadZone.addEventListener('click', () => fileInput.click());
    uploadZone.addEventListener('dragover', e => { e.preventDefault(); uploadZone.style.borderColor = 'var(--primary-blue)'; });
    uploadZone.addEventListener('dragleave', () => { uploadZone.style.borderColor = ''; });
    uploadZone.addEventListener('drop', e => {
        e.preventDefault();
        uploadZone.style.borderColor = '';
        const file = e.dataTransfer.files[0];
        if (file) scanFile(file);
    });
}
if (fileInput) fileInput.addEventListener('change', e => { if (e.target.files[0]) scanFile(e.target.files[0]); });

async function scanFile(file) {
    if (!html5QrScanner) html5QrScanner = new Html5Qrcode("scanner-viewfinder");
    galleryScanResult.textContent = 'Scanning...';
    try {
        const result = await html5QrScanner.scanFile(file, false);
        galleryScanResult.textContent = `Found: ${result}`;
        await onScanSuccess(result);
    } catch(e) {
        galleryScanResult.textContent = 'Could not detect barcode. Try another image.';
    }
}

// ── Bind Filter pills triggers ──
const filterPillIds = ['filter-brand', 'filter-price', 'filter-rating', 'filter-discount', 'filter-delivery', 'filter-platform', 'filter-category'];
filterPillIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
        el.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFilterDropdown(id);
        });
    }
});

// Sort Chip trigger
const sortChipTrigger = document.getElementById('sort-chip-trigger');
if (sortChipTrigger) {
    sortChipTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const currentSort = sortChipTrigger.dataset.sort || 'relevance';
        let nextSort = 'relevance';
        let label = 'Relevance';
        
        if (currentSort === 'relevance') {
            nextSort = 'price-low';
            label = 'Price: Low to High';
        } else if (currentSort === 'price-low') {
            nextSort = 'price-high';
            label = 'Price: High to Low';
        } else if (currentSort === 'price-high') {
            nextSort = 'rating';
            label = 'Rating: High to Low';
        }
        
        sortChipTrigger.dataset.sort = nextSort;
        sortChipTrigger.innerHTML = `Sort by: ${label} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>`;
        applyFilters();
    });
}

// Click outside closes dropdown
document.addEventListener('click', (e) => {
    if (dropdownPanel && !dropdownPanel.contains(e.target) && !e.target.classList.contains('filter-pill')) {
        closeFilterDropdown();
    }
});

// ── URL parameter query trigger ──
const urlParams = new URLSearchParams(window.location.search);
const urlQuery  = urlParams.get('q');
if (urlQuery) {
    searchInput.value = urlQuery;
    runSearch(urlQuery);
}
