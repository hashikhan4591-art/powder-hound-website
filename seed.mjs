import pg from "pg";
const { Pool } = pg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL || "postgresql://postgres:postgres@127.0.0.1:5432/app_db" });

const IMG = {
  tee1: "https://images.pexels.com/photos/8148577/pexels-photo-8148577.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  tee2: "https://images.pexels.com/photos/20669538/pexels-photo-20669538.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  tee3: "https://images.pexels.com/photos/36392069/pexels-photo-36392069.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  tee4: "https://images.pexels.com/photos/9594692/pexels-photo-9594692.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  tee5: "https://images.pexels.com/photos/37704838/pexels-photo-37704838.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  tee6: "https://images.pexels.com/photos/37704850/pexels-photo-37704850.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  tee7: "https://images.pexels.com/photos/9558766/pexels-photo-9558766.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  tee8: "https://images.pexels.com/photos/8217291/pexels-photo-8217291.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  tee9: "https://images.pexels.com/photos/18186107/pexels-photo-18186107.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  tee10: "https://images.pexels.com/photos/9558699/pexels-photo-9558699.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood1: "https://images.pexels.com/photos/7455689/pexels-photo-7455689.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood2: "https://images.pexels.com/photos/18097719/pexels-photo-18097719.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood3: "https://images.pexels.com/photos/14417531/pexels-photo-14417531.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood4: "https://images.pexels.com/photos/3353471/pexels-photo-3353471.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood5: "https://images.pexels.com/photos/3253490/pexels-photo-3253490.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood6: "https://images.pexels.com/photos/19225018/pexels-photo-19225018.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood7: "https://images.pexels.com/photos/19982386/pexels-photo-19982386.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood8: "https://images.pexels.com/photos/33340357/pexels-photo-33340357.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood9: "https://images.pexels.com/photos/40106570/pexels-photo-40106570.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood10: "https://images.pexels.com/photos/38043616/pexels-photo-38043616.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
};
const S = ["XS","S","M","L","XL","XXL"];
const P = [
  ["deep-line-tee","Deep Line Tee","tshirts",42,52,"Heavyweight 240gsm organic cotton with a boxy streetwear cut. Chest hit in acid lime, back print of a hand-drawn fall line.",IMG.tee1,IMG.tee2,["Chalk White","Aubergine","Charcoal"],"BESTSELLER",34,true],
  ["powder-hound-tee","Powder Hound Tee","tshirts",38,null,"Our signature hound graphic, screen-printed in coral on chalk. Soft-hand print, ribbed collar that keeps its shape.",IMG.tee2,IMG.tee5,["Chalk White","Lavender","Acid Lime"],"NEW",48,true],
  ["coral-drop-tee","Coral Drop Tee","tshirts",40,null,"Sun-faded coral dye with a tonal mountain topo print. Relaxed drop shoulder, perfect for layering.",IMG.tee3,IMG.tee1,["Coral","Chalk White"],null,22,false],
  ["alpine-ash-tee","Alpine Ash Tee","tshirts",36,null,"Washed ash grey with a minimal peak outline. 220gsm combed cotton, side-seamed for a clean drape.",IMG.tee4,IMG.tee9,["Charcoal","Chalk White"],null,41,false],
  ["chalk-flatlay-tee","Chalk Flatlay Tee","tshirts",38,null,"Clean chalk white staple with a small embroidered hound on the chest. Garment-washed for zero shrinkage.",IMG.tee5,IMG.tee6,["Chalk White","Aubergine"],"NEW",60,true],
  ["wood-hanger-tee","Wood Hanger Tee","tshirts",39,null,"Warm white heavy tee with a back yoke detail and woven label. Built to outlast trends.",IMG.tee6,IMG.tee5,["Chalk White","Lavender"],null,27,false],
  ["midnight-run-tee","Midnight Run Tee","tshirts",44,54,"Blacked-out tee with reflective lavender print that pops under headlamp light. 240gsm, boxy fit.",IMG.tee7,IMG.tee8,["Charcoal","Aubergine"],"LIMITED",12,true],
  ["studio-white-tee","Studio White Tee","tshirts",35,null,"The perfect white tee, cut slightly cropped with a dropped hem. Pre-washed for broken-in softness.",IMG.tee8,IMG.tee2,["Chalk White"],null,55,false],
  ["branch-hang-tee","Branch Hang Tee","tshirts",37,null,"Stone-washed grey with a distressed powder-spray graphic. Each print is slightly unique.",IMG.tee9,IMG.tee4,["Charcoal","Chalk White"],null,19,false],
  ["sunset-rack-tee","Sunset Rack Tee","tshirts",41,null,"Faded sunset orange with a vintage wash. Puff print logo that you can feel. Limited dye batch.",IMG.tee10,IMG.tee3,["Coral","Acid Lime"],"LIMITED",8,false],
  ["carve-long-sleeve","Carve Long Sleeve","longsleeve",54,null,"Long-sleeve thermal-weight tee with a full fall-line graphic down the sleeve. Thumbhole cuffs.",IMG.tee10,IMG.tee1,["Chalk White","Charcoal","Aubergine"],"BESTSELLER",30,true],
  ["first-chair-long","First Chair Long Sleeve","longsleeve",52,null,"Early-morning energy. Acid lime chest print on aubergine. Ribbed cuffs, 260gsm interlock cotton.",IMG.tee1,IMG.tee10,["Aubergine","Chalk White"],null,24,false],
  ["tree-run-long","Tree Run Long Sleeve","longsleeve",56,null,"Forest-inspired print with tonal lavender ink. Moisture-wicking blend keeps you dry from lift to apres.",IMG.tee4,IMG.tee9,["Charcoal","Lavender"],"NEW",18,true],
  ["night-ski-long","Night Ski Long Sleeve","longsleeve",58,68,"Reflective print that lights up at night. Black base with coral accents. Built for night sessions.",IMG.tee7,IMG.tee3,["Charcoal","Aubergine"],null,15,false],
  ["corduroy-long","Corduroy Long Sleeve","longsleeve",55,null,"Named for fresh corduroy at dawn. Brushed fleece interior, tonal embroidery, relaxed fit.",IMG.tee3,IMG.tee10,["Coral","Chalk White"],null,26,false],
  ["summit-push-long","Summit Push Long Sleeve","longsleeve",53,null,"Summit elevation print down the back. 240gsm heavyweight with reinforced shoulders.",IMG.tee2,IMG.tee6,["Chalk White","Acid Lime"],null,33,false],
  ["powder-stash-long","Powder Stash Long Sleeve","longsleeve",57,null,"Hidden stash pocket on the sleeve for lift pass or cards. Lavender print on chalk.",IMG.tee5,IMG.tee8,["Chalk White","Lavender"],"NEW",21,true],
  ["backcountry-long","Backcountry Long Sleeve","longsleeve",59,null,"Merino-blend long sleeve that regulates temperature on the skin track and looks clean in town.",IMG.tee9,IMG.tee4,["Charcoal","Aubergine"],null,14,false],
  ["apres-long","Apres Long Sleeve","longsleeve",51,null,"Post-ski comfort. Ultra-soft brushed cotton with a small apres graphic. Your new fireside favorite.",IMG.tee6,IMG.tee5,["Chalk White","Coral"],null,38,false],
  ["ridge-line-long","Ridge Line Long Sleeve","longsleeve",54,null,"Ridge silhouette wrapping around the torso. Aubergine base with chalk print. Limited run.",IMG.tee1,IMG.tee7,["Aubergine","Charcoal"],"LIMITED",9,false],
  ["deep-powder-hoodie","Deep Powder Hoodie","hoodies",88,108,"400gsm brushed fleece hoodie with a double-lined hood and kangaroo pocket. Oversized hound back print in coral.",IMG.hood1,IMG.hood2,["Charcoal","Aubergine","Chalk White"],"BESTSELLER",28,true],
  ["aubergine-hound-hoodie","Aubergine Hound Hoodie","hoodies",84,null,"Deep aubergine fleece with acid lime drawcords and a tonal chest embroidery. Heavyweight, boxy, unisex.",IMG.hood2,IMG.hood1,["Aubergine","Charcoal"],"NEW",36,true],
  ["night-street-hoodie","Night Street Hoodie","hoodies",82,null,"Blacked-out hoodie with reflective lavender print. Ribbed side gussets for mobility. 380gsm loopback fleece.",IMG.hood3,IMG.hood6,["Charcoal","Aubergine"],null,25,false],
  ["williamsburg-hoodie","Williamsburg Hoodie","hoodies",86,null,"Washed charcoal with a vintage mountain graphic. Garment-dyed for a faded, broken-in look.",IMG.hood4,IMG.hood7,["Charcoal","Chalk White"],null,20,false],
  ["orange-alert-hoodie","Orange Alert Hoodie","hoodies",80,null,"Safety-orange fleece that pops against snow and city alike. Small chest logo, big back statement.",IMG.hood5,IMG.hood4,["Coral","Charcoal"],"LIMITED",11,false],
  ["fence-line-hoodie","Fence Line Hoodie","hoodies",85,null,"Olive-charcoal hoodie with a tonal topographic print. Double-lined hood, hidden phone pocket.",IMG.hood6,IMG.hood3,["Charcoal","Aubergine"],null,17,false],
  ["city-lap-hoodie","City Lap Hoodie","hoodies",83,null,"Street-ready hoodie with a minimal peak logo. Brushed interior, ribbed cuffs, relaxed drop-shoulder fit.",IMG.hood7,IMG.hood4,["Charcoal","Chalk White","Lavender"],"NEW",42,true],
  ["empty-street-hoodie","Empty Street Hoodie","hoodies",81,null,"Stone-washed grey hoodie with a large back graphic. Pre-shrunk, side-seamed, unisex boxy cut.",IMG.hood8,IMG.hood7,["Charcoal","Chalk White"],null,23,false],
  ["cap-and-hood-hoodie","Cap & Hood Hoodie","hoodies",87,null,"Layer-ready hoodie designed to wear over a cap. Adjustable hood with metal eyelets, kangaroo pocket.",IMG.hood9,IMG.hood2,["Charcoal","Aubergine","Coral"],null,19,false],
  ["gold-pendant-hoodie","Gold Pendant Hoodie","hoodies",89,99,"Premium heavyweight hoodie with a gold-foil hound emblem. Limited foil batch.",IMG.hood10,IMG.hood1,["Charcoal","Aubergine"],"LIMITED",7,true],
  ["lavender-haze-tee","Lavender Haze Tee","tshirts",40,null,"Soft lavender dye with a tonal haze graphic. 220gsm, relaxed fit, garment-dyed.",IMG.tee5,IMG.tee6,["Lavender","Chalk White"],null,29,false],
  ["acid-wash-tee","Acid Wash Tee","tshirts",43,null,"Acid lime wash with a cracked powder graphic. Each wash is unique. Heavyweight 240gsm.",IMG.tee3,IMG.tee1,["Acid Lime","Chalk White"],"NEW",16,false],
  ["summit-tee","Summit Tee","tshirts",39,null,"Summit elevation list printed down the sleeve. Chalk white base, aubergine ink. Boxy streetwear cut.",IMG.tee2,IMG.tee5,["Chalk White","Aubergine"],null,31,false],
  ["storm-chaser-hoodie","Storm Chaser Hoodie","hoodies",92,null,"Storm-proof inspired hoodie with a water-resistant finish. Reflective storm graphic, 420gsm fleece.",IMG.hood3,IMG.hood6,["Charcoal","Aubergine"],"BESTSELLER",13,true],
  ["first-light-long","First Light Long Sleeve","longsleeve",55,null,"Dawn gradient print on chalk. Thermal-weight 260gsm with a soft brushed interior.",IMG.tee6,IMG.tee5,["Chalk White","Lavender","Coral"],null,22,false],
  ["hound-legacy-hoodie","Hound Legacy Hoodie","hoodies",95,null,"Our legacy piece. Chenille hound patch, double-lined hood, 420gsm. The hoodie that started it all.",IMG.hood10,IMG.hood9,["Aubergine","Charcoal","Chalk White"],"BESTSELLER",10,true],
];

await pool.query("DELETE FROM products");
for (const [slug, name, category, price, compareAt, description, image, altImage, colors, badge, stock, featured] of P) {
  await pool.query(
    "INSERT INTO products (slug, name, category, price, compare_at, description, image, alt_image, colors, sizes, badge, stock, featured) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb,$10::jsonb,$11,$12,$13)",
    [slug, name, category, price, compareAt, description, image, altImage, JSON.stringify(colors), JSON.stringify(S), badge, stock, featured]
  );
}
const { rows } = await pool.query("SELECT count(*) FROM products");
console.log("Seeded products:", rows[0].count);
await pool.end();
