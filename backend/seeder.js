const mongoose = require('mongoose');
const connectDB = require('./config/db'); // 👈 Pulls your exact server database configuration!
const Product = require('./models/Product');

// Establish the identical connection your main server uses
connectDB();

const megaStock = [
    // --- ELECTRONICS (10 Items) ---
    { name: "BoAt Rockerz 450 Wireless Headphones", description: "Up to 15H playback, 40mm dynamic drivers, comfortable padded earcups.", price: 1499, category: "Electronics", stock: 25, imageURL: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
    { name: "Noise ColorFit Pulse Smartwatch", description: "1.4-inch full touch display, SpO2 smart blood oxygen monitor, 10-day battery.", price: 2199, category: "Electronics", stock: 18, imageURL: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
    { name: "Logitech MK215 Wireless Keyboard Combo", description: "Compact keyboard and mouse combo with reliable 2.4 GHz wireless connectivity.", price: 1349, category: "Electronics", stock: 30, imageURL: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500" },
    { name: "SanDisk Ultra 64GB MicroSD Card", description: "Class 10 memory card for high-speed file storage and video recordings.", price: 549, category: "Electronics", stock: 100, imageURL: "https://images.unsplash.com/photo-1558089687-f282ffcbd1d5?w=500" },
    { name: "TP-Link AC1200 Dual Band Router", description: "High-speed Wi-Fi network routing for seamless gaming and smooth streaming.", price: 2499, category: "Electronics", stock: 15, imageURL: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500" },
    { name: "Realme 10000mAh Power Bank", description: "18W fast two-way charging utility pack with dual output architecture.", price: 1199, category: "Electronics", stock: 40, imageURL: "https://images.unsplash.com/photo-1609592424085-f6df439f0464?w=500" },
    { name: "Portronics SoundDrum Bluetooth Speaker", description: "10W portable speaker setup with powerful bass configuration and FM radio.", price: 1799, category: "Electronics", stock: 22, imageURL: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500" },
    { name: "Zebronics Optical USB Wired Mouse", description: "Ergonomic tracking device featuring high precision 1200 DPI resolution sensor.", price: 299, category: "Electronics", stock: 65, imageURL: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500" },
    { name: "Mi Cordless Beard Trimmer 1C", description: "Advanced self-sharpening blades with 20 precise length settings parameters.", price: 1099, category: "Electronics", stock: 14, imageURL: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=500" },
    { name: "JBL C100SI In-Ear Wired Earphones", description: "Legendary signature pure bass performance with integrated single-button remote mic.", price: 699, category: "Electronics", stock: 80, imageURL: "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?w=500" },

    // --- MEN'S FASHION (10 Items) ---
    { name: "Allen Solly Men's Slim Fit Shirt", description: "100% premium soft cotton formal solid button-down wear item.", price: 1299, category: "Men's Fashion", stock: 12, imageURL: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500" },
    { name: "Levi's 511 Slim Fit Men's Jeans", description: "Classic stretchable blue denim jeans constructed for daily active wear.", price: 2899, category: "Men's Fashion", stock: 20, imageURL: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500" },
    { name: "Puma Men's Regular Fit T-Shirt", description: "Sporty solid crew-neck performance top featuring breathable fabric composition.", price: 899, category: "Men's Fashion", stock: 35, imageURL: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500" },
    { name: "Peter England Black Formal Trousers", description: "Sharp tailored flat-front black slacks built for corporate engagements.", price: 1699, category: "Men's Fashion", stock: 15, imageURL: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500" },
    { name: "Woodland Men's Leather Wallet", description: "Genuine bi-fold textured brown leather wallet with dedicated coin pouch.", price: 1149, category: "Men's Fashion", stock: 19, imageURL: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500" },
    { name: "Casio Enticer Analog Watch", description: "Stainless steel case tracking timepiece with elegant deep blue minimalist dial.", price: 3995, category: "Men's Fashion", stock: 8, imageURL: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500" },
    { name: "Adidas Men's Running Shoes", description: "Lightweight running sneakers optimized with superior EVA cushioning outsoles.", price: 3499, category: "Men's Fashion", stock: 14, imageURL: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
    { name: "Bata Formal Leather Derby Shoes", description: "Polished lace-up office footwear designed with premium internal cushioning cushion.", price: 1899, category: "Men's Fashion", stock: 11, imageURL: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500" },
    { name: "Fastrack Men's Aviator Sunglasses", description: "Protective dark-tinted shades offering complete UV400 atmospheric shielding protection.", price: 1499, category: "Men's Fashion", stock: 25, imageURL: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500" },
    { name: "Wildcraft Men's Hooded Windcheater", description: "Water-resistant outerwear jacket crafted to combat rainy and breezy conditions.", price: 2199, category: "Men's Fashion", stock: 9, imageURL: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500" },

    // --- WOMEN'S FASHION (10 Items) ---
    { name: "BIBA Women's Printed Cotton Kurta", description: "Elegant straight-cut traditional cotton ethnic attire for festive events.", price: 1599, category: "Women's Fashion", stock: 14, imageURL: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500" },
    { name: "Veromoda Women's Regular Fit Top", description: "Chic floral short-sleeve casual blouse garment designed for weekend social outings.", price: 1199, category: "Women's Fashion", stock: 22, imageURL: "https://images.unsplash.com/photo-1534126511673-b6899657816a?w=500" },
    { name: "Aurelia Women's Anarkali Suit Set", description: "Flowing multi-layered ethnic suit dress packed complete with matched dupatta.", price: 3299, category: "Women's Fashion", stock: 7, imageURL: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500" },
    { name: "Lavie Women's Structured Handbag", description: "Spacious faux-leather tote bag equipped with reliable multi-zipper compartments.", price: 1999, category: "Women's Fashion", stock: 16, imageURL: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500" },
    { name: "Catwalk Women's Block Heel Sandals", description: "Comfortable stylish ankle-strap sandals boasting a solid balance block profile.", price: 1749, category: "Women's Fashion", stock: 12, imageURL: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500" },
    { name: "Forever 21 Women's Denim Jacket", description: "Classic faded-wash cropped denim top outerwear ideal for casual layering layers.", price: 2499, category: "Women's Fashion", stock: 10, imageURL: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0d?w=500" },
    { name: "W for Woman Solid Palazzos", description: "Flared relaxed wide-leg ethnic matching trousers constructed with elastic waistbands.", price: 999, category: "Women's Fashion", stock: 30, imageURL: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500" },
    { name: "Giva Sterling Silver Pendant Necklace", description: "Hypoallergenic cubic zirconia crystal dynamic luxury chain layout set.", price: 1699, category: "Women's Fashion", stock: 15, imageURL: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500" },
    { name: "Titan Raga Women's Watch", description: "Designer jewelry-style gold-plated analog watch emphasizing premium artistic details.", price: 4795, category: "Women's Fashion", stock: 6, imageURL: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=500" },
    { name: "Fabindia Silk Handblock Printed Dupatta", description: "Artisanal handwoven lightweight premium silk drape complementing multi-ethnic styles.", price: 1450, category: "Women's Fashion", stock: 8, imageURL: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=500" },

    // --- HOME & LIVING (10 Items) ---
    { name: "Bombay Dyeing Cotton Double Bed Sheet", description: "Premium 100% cotton large bedsheet packed complete with two pillow covers.", price: 1399, category: "Home & Living", stock: 20, imageURL: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=500" },
    { name: "Philips Daily Collection Sandwich Maker", description: "820W non-stick heating plates device automating toast pressing safely.", price: 1899, category: "Home & Living", stock: 14, imageURL: "https://images.unsplash.com/photo-1585544314018-e0d37e12278a?w=500" },
    { name: "Prestige Omega Non-Stick Fry Pan", description: "Durable scratch-resistant three-layer non-stick cooking pan config.", price: 945, category: "Home & Living", stock: 24, imageURL: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=500" },
    { name: "Solimo Stainless Steel Water Bottle Set", description: "Pack of 3 rust-proof leak-resistant food grade metal containment flasks.", price: 749, category: "Home & Living", stock: 45, imageURL: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500" },
    { name: "Kurl-On Orthopedic Memory Foam Pillow", description: "Ergonomically engineered head support pillow optimizing neck sleeping alignment.", price: 1299, category: "Home & Living", stock: 15, imageURL: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500" },
    { name: "Pigeon 1.5-Litre Electric Kettle", description: "Automatic shut-off fast boiling steel container for instant tea coffee maker.", price: 799, category: "Home & Living", stock: 40, imageURL: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500" },
    { name: "Home Centre Ceramic Coffee Mug Set", description: "Elegant pack of 4 microwave-safe ceramic mugs finished with premium gloss glaze.", price: 499, category: "Home & Living", stock: 22, imageURL: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500" },
    { name: "Story@Home Blackout Window Curtains", description: "Set of 2 thermal insulated room darkening window drapery treatments.", price: 899, category: "Home & Living", stock: 18, imageURL: "https://images.unsplash.com/photo-1514894780887-121968d00567?w=500" },
    { name: "Amazon Brand Pre-Assembled Nightstand", description: "Minimalist engineering wooden end table built with an storage drawer compartment.", price: 2199, category: "Home & Living", stock: 9, imageURL: "https://images.unsplash.com/photo-1532372320978-9b4d7a92b24d?w=500" },
    { name: "Eveready Bright LED Desk Lamp", description: "Adjustable neck studying torch system incorporating three distinct luminosity profiles.", price: 649, category: "Home & Living", stock: 30, imageURL: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500" },

    // --- FITNESS & OUTDOORS (10 Items) ---
    { name: "Nivia Storm Rubber Football", description: "Official full-size match tracking sports ball structured with high resistance.", price: 449, category: "Fitness & Outdoors", stock: 50, imageURL: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500" },
    { name: "Yonex Muscle Power 22 Badminton Racket", description: "High modulus carbon graphite frame racket built for intermediate smash players.", price: 2250, category: "Fitness & Outdoors", stock: 16, imageURL: "https://images.unsplash.com/photo-1617526829188-0aa252179836?w=500" },
    { name: "Decathlon 4mm Anti-Slip Yoga Mat", description: "Lightweight cushioned roll-up ground mat stabilizing fitness workout routines.", price: 699, category: "Fitness & Outdoors", stock: 35, imageURL: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=500" },
    { name: "Kakkar Solid PVC Dumbbells Set (10kg)", description: "Pair of 5kg home gym arm tracking weights encased inside robust plastic guards.", price: 899, category: "Fitness & Outdoors", stock: 14, imageURL: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=500" },
    { name: "Vector X Adjustable Skipping Rope", description: "Speed workout jump cord calibrated with an integrated physical counter tracking.", price: 249, category: "Fitness & Outdoors", stock: 70, imageURL: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=500" },
    { name: "Skybags 30-Litre Casual Backpack", description: "Triple-compartment ergonomic tracking school college travel storage pack.", price: 1399, category: "Fitness & Outdoors", stock: 28, imageURL: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
    { name: "Cello Stainless Steel Sports Shaker", description: "BPA-free fitness nutritional blending flask adding internal whisking loops.", price: 499, category: "Fitness & Outdoors", stock: 40, imageURL: "https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?w=500" },
    { name: "Spalding NBA Replica Basketball", description: "Excellent grip deep channel track sports ball designed for concrete courts.", price: 1199, category: "Fitness & Outdoors", stock: 12, imageURL: "https://images.unsplash.com/photo-1519766304817-4f37bda74a27?w=500" },
    { name: "Boldfit Heavy Resistance Exercise Bands", description: "Set of 5 individual looping fitness stretch bands varying across elastic weights.", price: 549, category: "Fitness & Outdoors", stock: 45, imageURL: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=500" },
    { name: "Quechua Hiking Daypack 10L", description: "Ultra-light durable trekking compact container tailored for casual adventures.", price: 399, category: "Fitness & Outdoors", stock: 60, imageURL: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=500" }
];

const runImport = async () => {
    try {
        // Wait briefly for database initialization to sync cleanly
        setTimeout(async () => {
            await Product.deleteMany({});
            await Product.insertMany(megaStock);
            console.log('\n🎉 SUCCESS! Database wiped and loaded with 50 unique items!');
            process.exit(0);
        }, 1500);
    } catch (err) {
        console.error('🔴 Seeder Error:', err.message);
        process.exit(1);
    }
};

runImport();