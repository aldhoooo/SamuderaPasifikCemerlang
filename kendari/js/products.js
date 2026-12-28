/* ============================================================
   PT SAMUDERA PASIFIK CEMERLANG — Product Database
   ============================================================ */

const PRODUCTS = [
  /* ── ANCHOR CHAINS & SHACKLES ───────────────────────────────────────── */
  {
    id: 'tc-anchor-0408', name: 'Chain Galvanis – Rantai Galvanis', nameEN: "Galvanized Chain", nameID: "Rantai Galvanis",
    short: 'Chain Galvanis digunakan untuk pengikatan, pengamanan, penarikan, dan berbagai kebutuhan industri maupun kelautan.',
    descEN: 'Galvanized Chain is used for securing, fastening, towing, and general industrial or marine applications. Its galvanized coating provides excellent resistance to rust and corrosion, making it suitable for outdoor and high-humidity environments.',
    descID: 'Chain Galvanis digunakan untuk pengikatan, pengamanan, penarikan, dan berbagai kebutuhan industri maupun kelautan. Lapisan galvanis memberikan perlindungan terhadap karat dan korosi sehingga cocok digunakan di lingkungan luar ruangan dan area dengan kelembapan tinggi.',
    price: 'POA', cat: 'anchor-chains-shackles', tags: ['anchor'],
    badge: '', badgeLabel: '', image: 'assets/images/products/anchor/tc-anchor-0408-chains.jpg',
    emoji: "<img src='assets/images/products/anchor/tc-anchor-0408-chains.jpg' alt='Anchor - Jangkar Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'tc-anchor-0409', name: 'Anchor - Jangkar', nameEN: "Anchor", nameID: "Jangkar",
    short: 'Jangkar kapal yang kuat dan andal untuk menjaga posisi kapal tetap aman.',
    descEN: 'Marine anchor designed to provide reliable holding power for various types of vessels. Made from durable materials for long-lasting performance in marine environments.',
    descID: 'Jangkar kapal yang dirancang untuk memberikan daya cengkeram yang kuat pada berbagai jenis kapal. Terbuat dari material berkualitas untuk penggunaan yang tahan lama di lingkungan laut.',
    price: 'POA', cat: 'anchor-chains-shackles', tags: ['anchor'],
    badge: '', badgeLabel: '', image: 'assets/images/products/anchor/tc-anchor-0409-jangkar.jpg',
    emoji: "<img src='assets/images/products/anchor/tc-anchor-0409-jangkar.jpg' alt='Anchor - Jangkar Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['Type: Marine anchor','Weight: Select the required option below'],
    variants: ['1.920 KG','1.740 KG','1.590 KG','1.440 KG','1.290 KG','1.020 KG','900 KG','780 KG','570 KG','480 KG','420 KG','360 KG','300 KG','150 KG'],
  },
  {
    id: 'tc-anchor-0410', name: 'Anchor Swivel - Swivel Jangkar', nameEN: "Anchor Swivel", nameID: "Swivel Jangkar",
    short: 'Penghubung jangkar dan rantai yang membantu mengurangi lilitan saat beroperasi.',
    descEN: 'Anchor swivel designed to connect anchors and chains while reducing twisting and tangling. Built from durable materials for reliable performance in marine applications.',
    descID: 'Swivel Jangkar atau kili-kil jangkar yang digunakan sebagai penghubung antara jangkar dan rantai untuk mengurangi putaran dan lilitan. Dibuat dari material berkualitas untuk kinerja yang andal dalam aplikasi maritim.',
    price: 'POA', cat: 'anchor-chains-shackles', tags: ['anchor'],
    badge: '', badgeLabel: '', image: 'assets/images/products/anchor/tc-anchor-0410-swivel.jpg',
    emoji: "<img src='assets/images/products/anchor/tc-anchor-0410-swivel.jpg' alt='Anchor Swivel - Swivel Jangkar Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [],
  },
  {
    id: 'tc-anchor-0411', name: 'Anchor Chains - Rantai Jangkar', nameEN: "Anchor Chains", nameID: "Rantai Jangkar",
    short: 'Rantai jangkar berkekuatan tinggi untuk kebutuhan tambat dan penahan kapal.',
    descEN: 'Anchor chains designed for secure anchoring and mooring operations. Manufactured from high-strength materials to ensure durability and reliable performance in marine environments.',
    descID: 'Rantai jangkar yang dirancang untuk kebutuhan penahan dan tambat kapal. Diproduksi dari material berkekuatan tinggi untuk memastikan ketahanan dan performa yang andal di lingkungan maritim.',
    price: 'POA', cat: 'anchor-chains-shackles', tags: ['anchor'],
    badge: '', badgeLabel: '', image: 'assets/images/products/anchor/tc-anchor-0411-chains.jpg',
    emoji: "<img src='assets/images/products/anchor/tc-anchor-0411-chains.jpg' alt='Anchor Chains - Rantai Jangkar Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [],
  },
  {
    id: 'tc-anchor-0412', name: 'Windlass Anchor - Mesin Derek Jangkar', nameEN: "Windlass Anchor", nameID: "Mesin Derek Jangkar",
    short: 'Mesin derek jangkar untuk memudahkan proses penurunan dan pengangkatan jangkar kapal.',
    descEN: 'Anchor windlass designed for efficient anchor handling operations. Provides reliable performance for lowering and retrieving anchors, making onboard operations safer and more convenient.',
    descID: 'Mesin derek jangkar yang dirancang untuk memudahkan proses pengoperasian jangkar kapal. Memberikan kinerja yang andal dalam penurunan dan pengangkatan jangkar sehingga operasional kapal menjadi lebih aman dan efisien.',
    price: 'POA', cat: 'anchor-chains-shackles', tags: ['anchor'],
    badge: '', badgeLabel: '', image: 'assets/images/products/anchor/tc-anchor-0412-windlass.jpg',
    emoji: "<img src='assets/images/products/anchor/tc-anchor-0412-windlass.jpg' alt='Windlass Anchor - Mesin Derek Jangkar' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [],
  },
  {
    id: 'tc-anchor-0413', name: 'Pneumatic Quick Release - Kait Penarik Lepas Cepat', nameEN: "Pneumatic Quick Release", nameID: "Kait Penarik Lepas Cepat",
    short: 'Sistem pelepas cepat berbasis pneumatik untuk operasi tambat yang aman dan efisien.',
    descEN: 'Pneumatic quick release system designed for fast and controlled release during mooring operations. Engineered to enhance safety, efficiency, and operational reliability in marine applications.',
    descID: 'Sistem pelepas cepat berbasis pneumatik yang dirancang untuk pelepasan yang cepat dan terkendali pada operasi tambat kapal. Membantu meningkatkan keselamatan, efisiensi, dan keandalan operasional di lingkungan maritim.',
    price: 'POA', cat: 'anchor-chains-shackles', tags: ['anchor'],
    badge: '', badgeLabel: '', image: 'assets/images/products/anchor/tc-anchor-0413-towing-hook.jpg',
    emoji: "<img src='assets/images/products/anchor/tc-anchor-0413-towing-hook.jpg' alt='Pneumatic Quick Release - Kait Penarik Lepas Cepat' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [],
  },
  {
    id: 'tc-anchor-0414', name: 'Anchor Shackle - Segel Jangkar Kapal', nameEN: "Anchor Shackle", nameID: "Segel Jangkar Kapal",
    short: 'Shackle berkekuatan tinggi untuk menghubungkan jangkar, rantai, dan perlengkapan tambat.',
    descEN: 'Anchor shackle designed for secure connections between anchors, chains, and marine equipment. Manufactured from durable materials to ensure strength, reliability, and long service life.',
    descID: 'Segel jangkar yang dirancang untuk menghubungkan jangkar, rantai, dan perlengkapan maritim secara aman. Diproduksi dari material berkualitas untuk memberikan kekuatan, keandalan, dan daya tahan yang optimal.',
    price: 'POA', cat: 'anchor-chains-shackles', tags: ['shackle'],
    badge: '', badgeLabel: '', image: 'assets/images/products/anchor/tc-anchor-0414-shackles.jpg',
    emoji: "<img src='assets/images/products/anchor/tc-anchor-0414-shackles.jpg' alt='Anchor Shackle - Segel Jangkar Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [],
  },
  {
    id: 'tc-anchor-0415', name: 'Kenter Shackle - Alat Sambung Rantai', nameEN: "Kenter Shackle", nameID: "Alat Sambung Rantai",
    short: 'Kenter Shackle or Ship Anchor Chain Seal is an anchor chain accessory that functions to connect one anchor chain to another anchor chain.',
    descEN: 'Kenter Shackle or Ship Anchor Chain Seal is an anchor chain accessory that functions to connect one anchor chain to another anchor chain.',
    descID: 'Kenter Shackle atau Segel Rantai Jangkar Kapal merupakan salah satu aksesoris rantai jangkar yang berfungsi untuk menyambungkan antara rantai jangkar ke rantai jangkar lainnya.',
    price: 'POA', cat: 'anchor-chains-shackles', tags: ['shackle'],
    badge: '', badgeLabel: '', image: 'assets/images/products/anchor/tc-anchor-0415-shackles.jpg',
    emoji: "<img src='assets/images/products/anchor/tc-anchor-0415-shackles.jpg' alt='Anchor Shackle - Segel Jangkar Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [],
  },
  {
    id: 'tc-anchor-0416', name: 'Segel Dapra Kapal', nameEN: "Segel Dapra Kapal", nameID: "Segel Dapra Kapal",
    short: 'securely connect fender chains, ropes, or rigging equipment to a ship’s hull and mooring points, made of galvanized steel or stainless steel.',
    descEN: 'securely connect fender chains, ropes, or rigging equipment to a ship’s hull and mooring points, made of galvanized steel or stainless steel.',
    descID: 'alat untuk Menghubungkan rantai dapra, tali, atau alat rigging ke lambung kapal dan titik tambat secara kuat serta aman yang terbuat dari baja galvanis atau stainless steel.',
    price: 'POA', cat: 'anchor-chains-shackles', tags: ['shackle'],
    badge: '', badgeLabel: '', image: 'assets/images/products/anchor/tc-anchor-0416-shackles.jpg',
    emoji: "<img src='assets/images/products/anchor/tc-anchor-0416-dapra.jpg' alt='Segel Dapra Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [],
  },



  /* ── SHIP SAPREPARTS ───────────────────────────────────────── */
  {
    id: 'tc-spareparts-0424', name: 'Submersible Pump - Pompa Celup', nameEN: "Submersible Pump", nameID: "Pompa Celup",
    short: 'Pompa celup yang andal untuk pemindahan dan pengurasan air di berbagai aplikasi.',
    descEN: 'Submersible pump designed for efficient water transfer and drainage applications. Built to operate while fully submerged, providing reliable performance for industrial, marine, and general-purpose use.',
    descID: 'Pompa celup yang dirancang untuk kebutuhan pemindahan dan pengurasan air secara efisien. Dapat beroperasi dalam kondisi terendam dan memberikan kinerja yang andal untuk aplikasi industri, maritim, dan penggunaan umum.',
    price: 'POA', cat: 'ship-spareparts', tags: ['Spareparts'],
    badge: '', badgeLabel: '', image: 'assets/images/products/spareparts/tc-spareparts-0424.jpg',
    emoji: "<img src='assets/images/products/spareparts/tc-spareparts-0424.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'tc-spareparts-0425', name: 'O-ring Kit', nameEN: "O-ring Kit", nameID: "O-ring Kit",
    short: 'Set O-ring lengkap untuk kebutuhan sealing dan pencegahan kebocoran pada berbagai aplikasi.',
    descEN: 'O-ring kit containing a variety of sizes for sealing applications. Designed to help prevent leaks and ensure reliable performance in hydraulic, pneumatic, automotive, and industrial systems.',
    descID: 'Set O-ring yang terdiri dari berbagai ukuran untuk kebutuhan sealing. Dirancang untuk membantu mencegah kebocoran dan memastikan kinerja yang andal pada sistem hidrolik, pneumatik, otomotif, dan industri.',
    price: 'POA', cat: 'ship-spareparts', tags: ['Spareparts'],
    badge: '', badgeLabel: '', image: 'assets/images/products/spareparts/tc-spareparts-0425.jpg',
    emoji: "<img src='assets/images/products/spareparts/tc-spareparts-0425.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'tc-spareparts-0426', name: 'Munual Pump - Pompa Manual', nameEN: "Manual Pump", nameID: "Pompa Manual",
    short: 'Pompa manual yang praktis dan mudah digunakan untuk pemindahan berbagai jenis cairan.',
    descEN: 'Manual pump designed for simple and efficient fluid transfer applications. Durable, easy to operate, and suitable for industrial, marine, and general-purpose use.',
    descID: 'Pompa manual yang dirancang untuk memudahkan proses pemindahan cairan secara praktis dan efisien. Kuat, mudah digunakan, dan cocok untuk kebutuhan industri, maritim, maupun penggunaan umum.',
    price: 'POA', cat: 'ship-spareparts', tags: ['Spareparts'],
    badge: '', badgeLabel: '', image: 'assets/images/products/spareparts/tc-spareparts-0426.jpg',
    emoji: "<img src='assets/images/products/spareparts/tc-spareparts-0426.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'tc-spareparts-0427', name: 'Aki Accu Genset Kapal - Marine battery', nameEN: "Marine battery", nameID: "Aki Accu Genset Kapal",
    short: 'Aki berkinerja tinggi untuk mendukung sistem kelistrikan genset dan kapal secara andal.',
    descEN: 'Marine generator battery designed to provide stable and reliable power for vessel electrical systems and generator applications. Built for durability and dependable performance in demanding marine environments.',
    descID: 'Aki genset kapal yang dirancang untuk menyediakan daya listrik yang stabil dan andal bagi sistem kelistrikan kapal serta genset. Memiliki daya tahan tinggi dan cocok digunakan pada lingkungan maritim yang menuntut.',
    price: 'POA', cat: 'ship-spareparts', tags: ['Spareparts'],
    badge: '', badgeLabel: '', image: 'assets/images/products/spareparts/tc-spareparts-0427.jpg',
    emoji: "<img src='assets/images/products/spareparts/tc-spareparts-0427.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'tc-spareparts-0428', name: 'Filter Donaldson', nameEN: "Filter Donaldson", nameID: "Filter Donaldson",
    short: 'To protect machinery, vehicles, heavy equipment, and industrial processes from contamination by dust, dirt, water, and harmful particles.',
    descEN: 'To protect machinery, vehicles, heavy equipment, and industrial processes from contamination by dust, dirt, water, and harmful particles.',
    descID: 'Untuk melindungi mesin, kendaraan, alat berat, dan proses industri dari kontaminasi debu, kotoran, air, serta partikel berbahaya.',
    price: 'POA', cat: 'ship-spareparts', tags: ['Spareparts'],
    badge: '', badgeLabel: '', image: 'assets/images/products/spareparts/tc-spareparts-0428.jpg',
    emoji: "<img src='assets/images/products/spareparts/tc-spareparts-0428.jpg' alt='Filter Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'tc-spareparts-0429', name: 'Filter Sakura', nameEN: "Filter Sakura", nameID: "Filter Sakura",
    short: 'To protect machinery, vehicles, heavy equipment, and industrial processes from contamination by dust, dirt, water, and harmful particles.',
    descEN: 'To protect machinery, vehicles, heavy equipment, and industrial processes from contamination by dust, dirt, water, and harmful particles.',
    descID: 'Untuk melindungi mesin, kendaraan, alat berat, dan proses industri dari kontaminasi debu, kotoran, air, serta partikel berbahaya.',
    price: 'POA', cat: 'ship-spareparts', tags: ['Spareparts'],
    badge: '', badgeLabel: '', image: 'assets/images/products/spareparts/tc-spareparts-0429.jpg',
    emoji: "<img src='assets/images/products/spareparts/tc-spareparts-0429.jpg' alt='Filter Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'tc-spareparts-0430', name: 'Filter Weichai', nameEN: "Filter Weichai", nameID: "Filter Weichai",
    short: 'To protect machinery, vehicles, heavy equipment, and industrial processes from contamination by dust, dirt, water, and harmful particles.',
    descEN: 'To protect machinery, vehicles, heavy equipment, and industrial processes from contamination by dust, dirt, water, and harmful particles.',
    descID: 'Untuk melindungi mesin, kendaraan, alat berat, dan proses industri dari kontaminasi debu, kotoran, air, serta partikel berbahaya.',
    price: 'POA', cat: 'ship-spareparts', tags: ['Spareparts'],
    badge: '', badgeLabel: '', image: 'assets/images/products/spareparts/tc-spareparts-0430.jpg',
    emoji: "<img src='assets/images/products/spareparts/tc-spareparts-0430.jpg' alt='Filter Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'tc-spareparts-0431', name: 'Filter jimco', nameEN: "Filter jimco", nameID: "Filter jimco",
    short: 'To protect machinery, vehicles, heavy equipment, and industrial processes from contamination by dust, dirt, water, and harmful particles.',
    descEN: 'To protect machinery, vehicles, heavy equipment, and industrial processes from contamination by dust, dirt, water, and harmful particles.',
    descID: 'Untuk melindungi mesin, kendaraan, alat berat, dan proses industri dari kontaminasi debu, kotoran, air, serta partikel berbahaya.',
    price: 'POA', cat: 'ship-spareparts', tags: ['Spareparts'],
    badge: '', badgeLabel: '', image: 'assets/images/products/spareparts/tc-spareparts-0431.jpg',
    emoji: "<img src='assets/images/products/spareparts/tc-spareparts-0431.jpg' alt='Filter Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'tc-spareparts-0432', name: 'Filter fleetguard', nameEN: "Filter fleetguard", nameID: "Filter fleetguard",
    short: 'To protect machinery, vehicles, heavy equipment, and industrial processes from contamination by dust, dirt, water, and harmful particles.',
    descEN: 'To protect machinery, vehicles, heavy equipment, and industrial processes from contamination by dust, dirt, water, and harmful particles.',
    descID: 'Untuk melindungi mesin, kendaraan, alat berat, dan proses industri dari kontaminasi debu, kotoran, air, serta partikel berbahaya.',
    price: 'POA', cat: 'ship-spareparts', tags: ['Spareparts'],
    badge: '', badgeLabel: '', image: 'assets/images/products/spareparts/tc-spareparts-0432.jpg',
    emoji: "<img src='assets/images/products/spareparts/tc-spareparts-0432.jpg' alt='Filter Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },



  /* ── MARINE EQUIPMENT ───────────────────────────────────────── */
  {
    id: 'mrn-equ-0101', name: 'Barge Tarpaulin A3 - Terpal Kapal', nameEN: "Barge Tarpaulin A3", nameID: "Terpal Kapal",
    short: 'A3 ship tarpaulin is used to protect cargo from rain, heat, wind on barges.',
    descEN: 'A3 ship tarpaulin is used to protect cargo from rain, heat, wind on barges.',
    descID: 'Terpal kapal A3 digunakan untuk melindungi muatan dari hujan, panas, angin pada kapal tongkang',
    price: 'POA', cat: 'marine-equipment', tags: ['marine'],
    badge: '', badgeLabel: '', image: 'assets/images/products/marine-equipment/mrn-equ-0101-terpal.jpg',
    emoji: "<img src='assets/images/products/marine-equipment/mrn-equ-0101-terpal.jpg' alt='Terpal kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'mrn-equ-0102', name: 'Barge Tarpaulin A5 - Terpal Kapal', nameEN: "Barge Tarpaulin A5", nameID: "Terpal Kapal",
    short: 'A5 ship tarpaulin is used to protect cargo from rain, heat, wind on barges.',
    descEN: 'A5 ship tarpaulin is used to protect cargo from rain, heat, wind on barges.',
    descID: 'Terpal kapal A5 digunakan untuk melindungi muatan dari hujan, panas, angin pada kapal tongkang',
    price: 'POA', cat: 'marine-equipment', tags: ['marine'],
    badge: '', badgeLabel: '', image: 'assets/images/products/marine-equipment/mrn-equ-0102-terpal.jpg',
    emoji: "<img src='assets/images/products/marine-equipment/mrn-equ-0102-terpal.jpg' alt='Terpal kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'mrn-equ-0103', name: 'Zinc Anode', nameEN: "Zinc Anode", nameID: "Anoda Seng",
    short: 'A metal plate used to prevent corrosion, installed on ship hulls or structures submerged in seawater.',
    descEN: 'A metal plate used to prevent corrosion, installed on ship hulls or structures submerged in seawater.',
    descID: 'Lempengan logam yang digunakan untuk mencegah karat dipasang pada lambung kapal atau struktur yang terendak air laut.',
    price: 'POA', cat: 'zinc-anodes', tags: ['marine'],
    badge: '', badgeLabel: '', image: 'assets/images/products/marine-equipment/mrn-equ-0103-terpal.jpg',
    emoji: "<img src='assets/images/products/marine-equipment/mrn-equ-0103-terpal.jpg' alt='Zinc Anode' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },


  /* ── MARINE LUBRICANTS & CHEMICALS ───────────────────────────────────────── */
  {
    id: 'mrn-oil-0101', name: 'Pertamina Oil SAE 40', nameEN: "Pertamina Oil SAE 40", nameID: "Pertamina Oil SAE 40",
    short: 'MEDITRAN S 40 heavy duty diesel engine lubricant, which is formulated from base oil that has a high viscosity index and balanced additives.',
    descEN: 'MEDITRAN S 40 heavy duty diesel engine lubricant, which is formulated from base oil that has a high viscosity index and balanced additives.',
    descID: 'MEDITRAN S 40 pelumas mesin diesel tugas berat, yang diformulasikan dari base oil yang mempunyai viscosity index tinggi dan aditif yang seimbang.',
    price: 'POA', cat: 'marine-lubricants-chemicals', tags: ['engine'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lubricants-chemicals/mrn-oil-0101.jpg',
    emoji: "<img src='assets/images/products/lubricants-chemicals/mrn-oil-0101.jpg' alt='Lubricants' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'mrn-oil-0102', name: 'Pertamina Oil Turalik V48', nameEN: "Pertamina Oil Turalik V48", nameID: "Pertamina Oil Turalik V48",
    short: 'Turalik 48 is a high performance hydraulic lubricant formulated from selected base oils and anti-wear (AW), anti-oxidant, anti-rust and anti-foam additives.',
    descEN: 'Turalik 48 is a high performance hydraulic lubricant formulated from selected base oils and anti-wear (AW), anti-oxidant, anti-rust and anti-foam additives.',
    descID: 'Turalik 48 adalah pelumas hidrolik berkinerja tinggi yang diformulasikan dari minyak dasar pilihan dan additive anti-wear (AW), anti-oksidan, anti-karat, serta anti-busa.',
    price: 'POA', cat: 'marine-lubricants-chemicals', tags: ['engine'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lubricants-chemicals/mrn-oil-0102.jpg',
    emoji: "<img src='assets/images/products/lubricants-chemicals/mrn-oil-0102.jpg' alt='Lubricants' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'mrn-oil-0103', name: 'Pertamina Oil Turalik 43', nameEN: "Pertamina Oil Turalik 43", nameID: "Pertamina Oil Turalik 43",
    short: 'Pertamina hydraulic oil is commonly used for factory machinery, heavy equipment, and other equipment requiring hydraulic oil.',
    descEN: 'Pertamina hydraulic oil is commonly used for factory machinery, heavy equipment, and other equipment requiring hydraulic oil.',
    descID: 'oli hidrolik Pertamina biasa digunakan untuk mesin pabrik,alat berat dan peralatan yang memerlukan oli hidrolik.',
    price: 'POA', cat: 'marine-lubricants-chemicals', tags: ['engine'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lubricants-chemicals/mrn-oil-0103.jpg',
    emoji: "<img src='assets/images/products/lubricants-chemicals/mrn-oil-0103.jpg' alt='Lubricants' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'mrn-oil-0104', name: 'Pertamina Meditran Oil SAE 10W', nameEN: "Pertamina Meditran Oil SAE 10W", nameID: "Pertamina Meditran Oil SAE 10W",
    short: 'MEDITRAN S 10W can be used to lubricate high-speed diesel engines—whether turbocharged, supercharged, or naturally aspirated—in vehicles, heavy equipment, industrial applications, and marine vessels.',
    descEN: 'MEDITRAN S 10W can be used to lubricate high-speed diesel engines—whether turbocharged, supercharged, or naturally aspirated—in vehicles, heavy equipment, industrial applications, and marine vessels.',
    descID: 'MEDITRAN S 10W dapat digunakan untuk pelumasan mesin diesel kendaraan, alat berat, industri maupun perkapalan putaran tinggi jenis turbocharged, supercharged, atau naturally aspirated.',
    price: 'POA', cat: 'marine-lubricants-chemicals', tags: ['engine'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lubricants-chemicals/mrn-oil-0104.jpg',
    emoji: "<img src='assets/images/products/lubricants-chemicals/mrn-oil-0104.jpg' alt='Lubricants' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'mrn-oil-0105', name: 'Pertamina Meditran Oil SAE 30', nameEN: "Pertamina Meditran Oil SAE 30", nameID: "Pertamina Meditran Oil SAE 30",
    short: 'Suitable for use with all types of engines, including those in ships.',
    descEN: 'Suitable for use with all types of engines, including those in ships.',
    descID: 'Penggunaan untuk segala jenis mesin, termasuk kapal.',
    price: 'POA', cat: 'marine-lubricants-chemicals', tags: ['engine'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lubricants-chemicals/mrn-oil-0105.jpg',
    emoji: "<img src='assets/images/products/lubricants-chemicals/mrn-oil-0105.jpg' alt='Lubricants' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'mrn-oil-0106', name: 'Pertamina Turalik 52', nameEN: "Pertamina Turalik 52", nameID: "Pertamina Turalik 52",
    short: 'TURALIK 52 is a hydraulic lubricant formulated from a base oil with a high viscosity index and containing performance additives.',
    descEN: 'TURALIK 52 is a hydraulic lubricant formulated from a base oil with a high viscosity index and containing performance additives.',
    descID: 'TURALIK 52 pelumas hidrolik yang diformulasikan dari base oil yang memiliki viscosity index yang tinggi dan mengandung performance additive.',
    price: 'POA', cat: 'marine-lubricants-chemicals', tags: ['engine'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lubricants-chemicals/mrn-oil-0106.jpg',
    emoji: "<img src='assets/images/products/lubricants-chemicals/mrn-oil-0106.jpg' alt='Lubricants' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'mrn-gre-0107', name: 'Grease Chassis Force', nameEN: "Chassis Grease Force", nameID: "Gemuk Sasis Force",
    short: 'A multipurpose grease (lubricant) formulated with a calcium soap thickener, designed to protect vehicle and machinery components against wear and rust.',
    descEN: 'A multipurpose grease (lubricant) formulated with a calcium soap thickener, designed to protect vehicle and machinery components against wear and rust.',
    descID: 'Minyak gemuk (pelumas) berbahan pengental sabun kalsium serbaguna yang dirancang untuk melindungi komponen kendaraan dan mesin dari gesekan serta karat.',
    price: 'POA', cat: 'marine-lubricants-chemicals', tags: ['engine'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lubricants-chemicals/mrn-gre-0107.jpg',
    emoji: "<img src='assets/images/products/lubricants-chemicals/mrn-gre-0107.jpg' alt='Lubricants' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'mrn-gre-0108', name: 'Grease Lithium Force', nameEN: "Lithium Grease Force", nameID: "Gemuk Lithium Force",
    short: 'Used to lubricate machine bearings, chassis, and moving components subject to heavy loads and high vibration in industrial equipment.',
    descEN: 'Used to lubricate machine bearings, chassis, and moving components subject to heavy loads and high vibration in industrial equipment.',
    descID: 'Digunakan untuk melumasi bantalan mesin, sasis, dan komponen bergerak yang menahan beban berat serta getaran tinggi pada peralatan industri.',
    price: 'POA', cat: 'marine-lubricants-chemicals', tags: ['engine'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lubricants-chemicals/mrn-gre-0108.jpg',
    emoji: "<img src='assets/images/products/lubricants-chemicals/mrn-gre-0108.jpg' alt='Lubricants' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'mrn-for-0109', name: 'FORCE SUPER DUTY SAE 40W CF', nameEN: "FORCE SUPER DUTY SAE 40W CF", nameID: "FORCE SUPER DUTY SAE 40W CF",
    short: 'FORCE SUPER DUTY Series are suitable for turbocharged, supercharged, or naturally aspirated high speed diesel engines for transportation, heavy equipment, industry or marine application.',
    descEN: 'FORCE SUPER DUTY Series are suitable for turbocharged, supercharged, or naturally aspirated high speed diesel engines for transportation, heavy equipment, industry or marine application.',
    descID: 'Seri FORCE SUPER DUTY cocok untuk mesin diesel berkecepatan tinggi. baik yang menggunakan turbocharger, supercharger, maupun yang digunakan dalam aplikasi transportasi, alat berat, industri, atau kelautan.',
    price: 'POA', cat: 'marine-lubricants-chemicals', tags: ['engine'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lubricants-chemicals/mrn-for-109.jpg',
    emoji: "<img src='assets/images/products/lubricants-chemicals/mrn-for-109.jpg' alt='Lubricants' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'mrn-for-0110', name: 'FORCE TURBO DUTY 8000 SAE 15W-40 CF-4 / SH', nameEN: "FORCE TURBO DUTY 8000 SAE 15W-40 CF-4 / SH", nameID: "FORCE TURBO DUTY 8000 SAE 15W-40 CF-4 / SH",
    short: 'FORCE TURBO DUTY 8000 SAE 15W-40 has multi-grade viscosity for better lubrication at low and high temperatures.',
    descEN: 'FORCE TURBO DUTY 8000 SAE 15W-40 has multi-grade viscosity for better lubrication at low and high temperatures.',
    descID: 'FORCE TURBO DUTY 8000 SAE 15W-40 memiliki viskositas multigrade untuk pelumasan yang lebih baik pada suhu rendah maupun tinggi.',
    price: 'POA', cat: 'marine-lubricants-chemicals', tags: ['engine'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lubricants-chemicals/mrn-for-110.jpg',
    emoji: "<img src='assets/images/products/lubricants-chemicals/mrn-for-110.jpg' alt='Lubricants' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'mrn-for-0111', name: 'FORCE TURBO 10.000 SAE 15W-40 API CI-4', nameEN: "FORCE TURBO 10.000 SAE 15W-40 API CI-4", nameID: "FORCE TURBO 10.000 SAE 15W-40 API CI-4",
    short: 'FORCE TURBO DUTY 10000 SAE 15W-40 is also using additive system which can prevent viscosity oil because formation of soot, durable of oxidant, corrosion and deposit.',
    descEN: 'FORCE TURBO DUTY 10000 SAE 15W-40 is also using additive system which can prevent viscosity oil because formation of soot, durable of oxidant, corrosion and deposit.',
    descID: 'FORCE TURBO DUTY 10000 SAE 15W-40 juga menggunakan sistem aditif yang mampu mencegah perubahan viskositas akibat pembentukan jelaga, serta memberikan ketahanan terhadap oksidasi, korosi, dan pembentukan endapan.',
    price: 'POA', cat: 'marine-lubricants-chemicals', tags: ['engine'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lubricants-chemicals/mrn-for-111.jpg',
    emoji: "<img src='assets/images/products/lubricants-chemicals/mrn-for-111.jpg' alt='Lubricants' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'mrn-for-0112', name: 'OIL FORCE ASUS HYDRAULIC AW ISO VG 46', nameEN: "OIL FORCE ASUS HYDRAULIC AW ISO VG 46", nameID: "OIL FORCE ASUS HYDRAULIC AW ISO VG 46",
    short: 'ASUS Force series consists of industrial hydraulic oils formulated from high-quality mineral base oils with a High Viscosity Index (HVI), offering foam control as well as protection against rust and corrosion.',
    descEN: 'ASUS Force series consists of industrial hydraulic oils formulated from high-quality mineral base oils with a High Viscosity Index (HVI), offering foam control as well as protection against rust and corrosion.',
    descID: 'Force ASUS Series adalah minyak hidrolik industri yang diformulasikan dari minyak dasar mineral berkualitas tinggi dengan Indeks Viskositas Tinggi (HVI), pencegahan pembentukan busa, serta perlindungan terhadap karat dan korosi.',
    price: 'POA', cat: 'marine-lubricants-chemicals', tags: ['engine'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lubricants-chemicals/mrn-for-112.jpg',
    emoji: "<img src='assets/images/products/lubricants-chemicals/mrn-for-112.jpg' alt='Lubricants' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'mrn-for-0113', name: 'OIL FORCE ASUS HYDRAULIC AW ISO VG 68', nameEN: "OIL FORCE ASUS HYDRAULIC AW ISO VG 68", nameID: "OIL FORCE ASUS HYDRAULIC AW ISO VG 68",
    short: 'ASUS Force series consists of industrial hydraulic oils formulated from high-quality mineral base oils with a High Viscosity Index (HVI), offering foam control as well as protection against rust and corrosion.',
    descEN: 'ASUS Force series consists of industrial hydraulic oils formulated from high-quality mineral base oils with a High Viscosity Index (HVI), offering foam control as well as protection against rust and corrosion.',
    descID: 'Force ASUS Series adalah minyak hidrolik industri yang diformulasikan dari minyak dasar mineral berkualitas tinggi dengan Indeks Viskositas Tinggi (HVI), pencegahan pembentukan busa, serta perlindungan terhadap karat dan korosi.',
    price: 'POA', cat: 'marine-lubricants-chemicals', tags: ['engine'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lubricants-chemicals/mrn-for-113.jpg',
    emoji: "<img src='assets/images/products/lubricants-chemicals/mrn-for-113.jpg' alt='Lubricants' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  




  /* ── MARINE ROPES & MOORING EQUIPMENT ───────────────────────────────────────── */
  {
    id: 'rop-mor-0201', name: 'PP Rope Monofilament - Tali Polypropyline', nameEN: "PP Rope Monofilament", nameID: "Tali Polypropyline",
    short: 'Material polypropylene yang ringan, kuat, serta tahan terhadap kelembapan menjadikannya cocok untuk aplikasi industri, kelautan, dan umum.',
    descEN: 'PP Rope is used for securing, towing, mooring, and material handling applications. Made from lightweight and durable polypropylene, it offers excellent resistance to moisture, making it suitable for industrial, marine, and general-purpose use.',
    descID: 'PP Rope digunakan untuk berbagai kebutuhan pengikatan, penarikan, tambat kapal, dan material handling. Material polypropylene yang ringan, kuat, serta tahan terhadap kelembapan menjadikannya cocok untuk aplikasi industri, kelautan, dan umum.',
    price: 'POA', cat: 'marine-ropes-mooring', tags: ['Rope'],
    badge: '', badgeLabel: '', image: 'assets/images/products/ropes-mooring/rop-mor-0201-rope.jpg',
    emoji: "<img src='assets/images/products/ropes-mooring/rop-mor-0201-rope.jpg' alt='Tali polypropyline' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'rop-mor-0202', name: 'Heaving Line - Tali Buangan', nameEN: "Heaving Line", nameID: "Tali Buangan",
    short: 'Heaving line a rope with a weighted end used to throw and pull the main mooring line from the ship to the dock.',
    descEN: 'Heaving line a rope with a weighted end used to throw and pull the main mooring line from the ship to the dock.',
    descID: 'Tali dengan pemberat di ujung digunakan untuk melempar dan menarik tali tambat utama dari kapal kedermaga.',
    price: 'POA', cat: 'marine-ropes-mooring', tags: ['Rope'],
    badge: '', badgeLabel: '', image: 'assets/images/products/ropes-mooring/rop-mor-0202-heaving-line.jpg',
    emoji: "<img src='assets/images/products/ropes-mooring/rop-mor-0202-heaving-line.jpg' alt='Heaving line' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },



  /* ── NAVIGATION LIGHTS ───────────────────────────────────────── */
  {
    id: 'nav-lam-0451', name: 'Lampu Navigasi BAY 15D 24V 40W - Navigation Lamp', nameEN: "Navigation Lamp", nameID: "Lampu Navigasi BAY 15D 24V 40W",
    short: 'Lampu navigasi 24V 40W dengan fitting BAT/BAY15D yang dirancang untuk sistem penerangan navigasi kapal.',
    descEN: '24V 40W navigation lamp with BAT/BAY15D fitting, designed for marine navigation lighting systems. Provides stable and reliable illumination for maritime operations.',
    descID: 'Lampu navigasi 24V 40W dengan fitting BAT/BAY15D yang dirancang untuk sistem penerangan navigasi kapal. Memberikan pencahayaan yang stabil dan andal untuk kebutuhan operasional maritim.',
    price: 'POA', cat: 'navigation-lights', tags: ['navigation'],
    badge: '', badgeLabel: '', image: 'assets/images/products/navigation/lights/nav-lam-0451.jpg',
    emoji: "<img src='assets/images/products/navigation/lights/nav-lam-0451.jpg' alt='Navigation' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['BAY 15D 24V 40W'],
  },
  {
    id: 'nav-lam-0452', name: 'Lampu Navigasi Bulb P28S 24V/40W - Navigation Bulb', nameEN: "Navigation Bulb P28S 24V/40W", nameID: "Lampu Navigasi Bulb P28S 24V/40W",
    short: 'Lampu navigasi P28S 24V/40W untuk sistem penerangan kapal.',
    descEN: 'P28S 24V/40W navigation bulb for marine lighting systems. Provides bright and stable illumination, ideal for navigation lights and maritime electrical applications.',
    descID: 'Lampu navigasi P28S 24V/40W untuk sistem penerangan kapal. Menghasilkan cahaya yang terang dan stabil, cocok digunakan pada lampu navigasi dan aplikasi kelistrikan maritim.',
    price: 'POA', cat: 'navigation-lights', tags: ['navigation'],
    badge: '', badgeLabel: '', image: 'assets/images/products/navigation/lights/nav-lam-0452.jpg',
    emoji: "<img src='assets/images/products/navigation/lights/nav-lam-0452.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['BULB P28S 24V/40W'],
  },
  {
    id: 'nav-lam-0453', name: 'Lampu Navigasi E27 24V 40W - Navigation Lamp', nameEN: "Navigation Lamp", nameID: "Lampu Navigasi E27 24V 40W",
    short: 'Lampu navigasi E27 24V 40W untuk kebutuhan penerangan kapal dan aplikasi maritim.',
    descEN: 'E27 24V 40W navigation lamp for marine lighting and maritime applications. Provides stable and reliable illumination to support vessel operations and navigation safety.',
    descID: 'Lampu navigasi E27 24V 40W untuk kebutuhan penerangan kapal dan aplikasi maritim. Menghasilkan cahaya yang stabil dan andal untuk mendukung operasional serta keselamatan pelayaran.',
    price: 'POA', cat: 'navigation-lights', tags: ['navigation'],
    badge: '', badgeLabel: '', image: 'assets/images/products/navigation/lights/nav-lam-0453.jpg',
    emoji: "<img src='assets/images/products/navigation/lights/nav-lam-0453.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['E27 24V 40W'],
  },
  {
    id: 'nav-lam-0454', name: 'Lampu Navigasi P28S 220V 65W - Navigation Lamp', nameEN: "Navigation Lamp", nameID: "Lampu Navigasi P28S 220V 65W",
    short: 'Lampu navigasi P28S 220V 65W untuk kebutuhan penerangan kapal dan aplikasi maritim.',
    descEN: 'P28S 220V 65W navigation lamp designed for marine lighting applications. Provides stable and reliable illumination to support vessel operations and navigation safety.',
    descID: 'Lampu navigasi P28S 220V 65W untuk kebutuhan penerangan kapal dan aplikasi maritim. Menghasilkan cahaya yang stabil dan andal untuk mendukung operasional serta keselamatan pelayaran.',
    price: 'POA', cat: 'navigation-lights', tags: ['navigation'],
    badge: '', badgeLabel: '', image: 'assets/images/products/navigation/lights/nav-lam-0454.jpg',
    emoji: "<img src='assets/images/products/navigation/lights/nav-lam-0454.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['P28S 220V 65W'],
  },
  {
    id: 'nav-lam-0455', name: 'Lampu Navigasi P28S 24V 40W - Navigation Lamp', nameEN: "Navigation Lamp", nameID: "Lampu Navigasi P28S 24V 40W",
    short: 'Lampu navigasi P28S 24V 40W untuk kebutuhan penerangan kapal.',
    descEN: 'P28S 24V 40W navigation lamp for marine lighting applications. Designed to provide stable and reliable illumination for vessel navigation systems and maritime electrical equipment.',
    descID: 'Lampu navigasi P28S 24V 40W untuk kebutuhan penerangan kapal. Dirancang untuk memberikan cahaya yang stabil dan andal pada sistem navigasi serta aplikasi kelistrikan maritim.',
    price: 'POA', cat: 'navigation-lights', tags: ['navigation'],
    badge: '', badgeLabel: '', image: 'assets/images/products/navigation/lights/nav-lam-0455.jpg',
    emoji: "<img src='assets/images/products/navigation/lights/nav-lam-0455.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['P28S 24V 40W'],
  },
  {
    id: 'nav-lam-0456', name: 'Lampu Navigasi P28S 24V 60W - Navigation Lamp', nameEN: "Navigation Lamp", nameID: "Lampu Navigasi P28S 24V 60W",
    short: 'Lampu navigasi P28S 24V 60W untuk kebutuhan penerangan kapal dan sistem navigasi maritim.',
    descEN: 'P28S 24V 60W navigation lamp designed for marine lighting and vessel navigation systems. Provides bright, stable, and reliable illumination for maritime operations.',
    descID: 'Lampu navigasi P28S 24V 60W untuk kebutuhan penerangan kapal dan sistem navigasi maritim. Memberikan cahaya yang terang, stabil, dan andal untuk mendukung operasional pelayaran.',
    price: 'POA', cat: 'navigation-lights', tags: ['navigation'],
    badge: '', badgeLabel: '', image: 'assets/images/products/navigation/lights/nav-lam-0456.jpg',
    emoji: "<img src='assets/images/products/navigation/lights/nav-lam-0456.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['P28S 24V 60W'],
  },

  /* ── NAVIGATION COMMUNICATION ───────────────────────────────────────── */
  {
    id: 'nav-com-0101', name: 'GPS Navigator - Furuno', nameEN: "Furuno GPS Navigator", nameID: "Navigator GPS Furuno",
    short: 'The FURUNO GP36 GPS operates in the standard positioning system (SPS) providing an accuracy of 50-100 m.',
    descEN: 'The FURUNO GP36 GPS operates in the standard positioning system (SPS) providing an accuracy of 50-100 m.',
    descID: 'GPS FURUNO GP36 beroperasi dalam sistem penentuan posisi standar (SPS) memberikan akurasi 50-100 m.',
    price: 'POA', cat: 'navigation-communication', tags: ['navigation'],
    badge: '', badgeLabel: '', image: 'assets/images/products/navigation/navigator/nav-com-0101-navigator.jpg',
    emoji: "<img src='assets/images/products/navigation/navigator/nav-com-0101-navigator.jpg' alt='Navigator' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'nav-com-0102', name: 'Automatic Identification System (AIS)', nameEN: "Automatic Identification System (AIS)", nameID: "Sistem Identifikasi Otomatis (AIS)",
    short: 'Displays symbols for vessels equipped with AIS, BTS, AIS-SART, etc.',
    descEN: 'Displays symbols for vessels equipped with AIS, BTS, AIS-SART, etc.',
    descID: 'Menampilkan simbol untuk kapal yang dilengkapi AIS, BTS, AIS-SART, dan sebagainya.',
    price: 'POA', cat: 'navigation-communication', tags: ['navigation'],
    badge: '', badgeLabel: '', image: 'assets/images/products/navigation/navigator/nav-com-0102-navigator.jpg',
    emoji: "<img src='assets/images/products/navigation/navigator/nav-com-0102-navigator.jpg' alt='Navigator' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'nav-com-0103', name: 'Fish Finder Navigation', nameEN: "Fish Finder Navigation", nameID: "Fish Finder Navigasi",
    short: 'Garmin Model 160 Blue fishfinder sonar',
    descEN: 'Garmin Model 160 Blue fishfinder sonar',
    descID: 'Garmin Model 160 Blue fishfinder sonar',
    price: 'POA', cat: 'navigation-communication', tags: ['navigation'],
    badge: '', badgeLabel: '', image: 'assets/images/products/navigation/navigator/nav-com-0103-navigator.jpg',
    emoji: "<img src='assets/images/products/navigation/navigator/nav-com-0103-navigator.jpg' alt='Navigator' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },




  /* ── LIFE SAVING SURVIVAL ───────────────────────────────────────── */
  {
    id: 'tc-lse-0401', name: 'Life Jacket Survival', nameEN: "Survival Life Jacket", nameID: "Jaket Pelampung Keselamatan",
    short: 'Jaket pelampung keselamatan untuk membantu menjaga daya apung dalam situasi darurat di laut.',
    descEN: 'Survival life jacket designed to provide buoyancy and enhance safety during marine emergencies. Built for comfort, visibility, and reliable performance in demanding conditions.',
    descID: 'Jaket pelampung keselamatan yang dirancang untuk memberikan daya apung dan meningkatkan keselamatan dalam keadaan darurat di laut. Dibuat untuk kenyamanan, visibilitas, dan performa yang andal dalam berbagai kondisi.',
    price: 'POA', cat: 'life-saving-survival', tags: ['life jacket','safety'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lse/tc-lse-0401-life-jacket.jpg',
    emoji: "<img src='assets/images/products/lse/tc-lse-0401-life-jacket.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'tc-lse-0402', name: 'Life Jacket Working', nameEN: "Work Life Jacket", nameID: "Jaket Pelampung Kerja",
    short: 'Jaket pelampung kerja yang nyaman dan aman untuk aktivitas operasional di area perairan.',
    descEN: 'Working life jacket designed for daily marine and industrial operations. Provides reliable buoyancy, comfort, and freedom of movement to support workplace safety.',
    descID: 'Jaket pelampung kerja yang dirancang untuk aktivitas operasional maritim dan industri sehari-hari. Memberikan daya apung yang andal, kenyamanan, serta keleluasaan bergerak untuk mendukung keselamatan kerja.',
    price: 'POA', cat: 'life-saving-survival', tags: ['lifejacket'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lse/tc-lse-0402-life-jacket.jpg',
    emoji: "<img src='assets/images/products/lse/tc-lse-0402-life-jacket.jpg' alt='Life Jacket Working' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'tc-lse-0403', name: 'Life Jacket Automatic Inflatable 150N', nameEN: "Automatic Inflatable Life Jacket 150N", nameID: "Jaket Pelampung Otomatis Inflatable 150N",
    short: 'Jaket pelampung otomatis 150N yang mengembang secara otomatis saat terkena air.',
    descEN: 'Automatic inflatable life jacket with 150N buoyancy, designed to inflate automatically upon water contact. Lightweight, comfortable, and suitable for marine safety applications.',
    descID: 'Jaket pelampung tiup otomatis dengan daya apung 150N yang dirancang mengembang secara otomatis saat terkena air. Ringan, nyaman digunakan, dan cocok untuk kebutuhan keselamatan maritim.',
    price: 'POA', cat: 'life-saving-survival', tags: ['lifejacket','inflatable'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lse/tc-lse-0403-life-jacket.jpg',
    emoji: "<img src='assets/images/products/lse/tc-lse-0403-life-jacket.jpg' alt='Life Jacket Automatic Inflatable 150N' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'tc-lse-0404', name: 'Pelampung Life Jacket Workvest', nameEN: "Work Vest Life Jacket", nameID: "Pelampung Jaket Kerja",
    short: 'Pelampung kerja yang nyaman dan praktis untuk menunjang keselamatan saat beraktivitas di area perairan.',
    descEN: 'Work vest life jacket designed for marine and industrial operations. Provides reliable buoyancy, comfort, and ease of movement to support safety during daily activities.',
    descID: 'Pelampung kerja yang dirancang untuk kegiatan maritim dan industri. Memberikan daya apung yang andal, kenyamanan, serta keleluasaan bergerak untuk mendukung keselamatan selama bekerja.',
    price: 'POA', cat: 'life-saving-survival', tags: ['lifejacket'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lse/tc-lse-0404-life-jacket.jpg',
    emoji: "<img src='assets/images/products/lse/tc-lse-0404-life-jacket.jpg' alt='Pelampung Life Jacket Workvest' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'tc-lse-0405', name: 'Jaket Pelampung - Life Jacket DFY-II', nameEN: "Life Jacket DFY-II", nameID: "Jaket Pelampung",
    short: 'Jaket pelampung keselamatan yang dirancang untuk memberikan daya apung dan perlindungan saat keadaan darurat di laut.',
    descEN: 'DFY-II Life Jacket is designed to provide reliable buoyancy and safety for passengers and crew in marine environments. Built for comfort, visibility, and dependable performance during emergency situations at sea.',
    descID: 'Life Jacket DFY-II dirancang untuk memberikan daya apung dan perlindungan yang andal bagi penumpang maupun awak kapal di lingkungan maritim. Mengutamakan kenyamanan, visibilitas, dan performa keselamatan yang optimal dalam situasi darurat di laut.',
    price: 'POA', cat: 'life-saving-survival', tags: ['lifejacket'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lse/tc-lse-0405-life-jacket.jpg',
    emoji: "<img src='assets/images/products/lse/tc-lse-0405-life-jacket.jpg' alt='Jaket Pelampung - Life Jacket DFY-II' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },



  /* ── FIRE FIGHTING ───────────────────────────────────────── */
  {
    id: 'ff-fbl-0193', name: 'Fire Blanket', nameEN: "Fire Blanket", nameID: "Selimut Api",
    short: 'Fire Blanket atau selimut pemadam api yang digunakan untuk memadamkan api kecil dengan cepat dan aman.',
    descEN: 'Fire blanket designed to quickly and safely suppress small fires. Suitable for use on vessels, kitchens, workshops, workplaces, and various emergency safety applications.',
    descID: 'Fire Blanket atau selimut pemadam api yang digunakan untuk memadamkan api kecil dengan cepat dan aman. Cocok untuk digunakan di kapal, dapur, bengkel, area kerja, dan berbagai kebutuhan keselamatan darurat.',
    price: 'POA', cat: 'fire-fighting-equipment', tags: ['fire-fighting','safety'],
    badge: '', badgeLabel: '', image: 'assets/images/products/fire-fighting/ff-fbl-0193.jpg',
    emoji: "<img src='assets/images/products/fire-fighting/ff-fbl-0193.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'ff-fbl-0194', name: 'Fire Blanket Fiberglass 1mm', nameEN: "Fiberglass Fire Blanket 1 mm", nameID: "Selimut Api Fiberglass 1 mm",
    short: 'Fire blanket berbahan fiberglass tebal 1mm yang dirancang untuk membantu memadamkan api kecil dengan cepat dan aman.',
    descEN: '1mm fiberglass fire blanket designed to quickly and safely suppress small fires. Heat-resistant, durable, and suitable for vessels, kitchens, workshops, and industrial work areas.',
    descID: 'Fire blanket berbahan fiberglass tebal 1mm yang dirancang untuk membantu memadamkan api kecil dengan cepat dan aman. Tahan panas, kuat, dan cocok digunakan di kapal, dapur, bengkel, serta area kerja industri.',
    price: 'POA', cat: 'fire-fighting-equipment', tags: ['fire-fighting','safety'],
    badge: '', badgeLabel: '', image: 'assets/images/products/fire-fighting/ff-fbl-0194.jpg',
    emoji: "<img src='assets/images/products/fire-fighting/ff-fbl-0194.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'ff-ext-0195', name: 'Fire Exthinguisher - APAR', nameEN: "Fire Extinguisher (APAR)", nameID: "Alat Pemadam Api Ringan (APAR)",
    short: 'Fire extinguisher atau alat pemadam api ringan (APAR) yang dirancang untuk membantu memadamkan kebakaran pada tahap awal.',
    descEN: 'Fire extinguisher designed to suppress fires at an early stage. Suitable for vessels, offices, warehouses, industrial facilities, and various emergency safety applications.',
    descID: 'Fire extinguisher atau alat pemadam api ringan (APAR) yang dirancang untuk membantu memadamkan kebakaran pada tahap awal. Cocok digunakan di kapal, perkantoran, gudang, area industri, dan berbagai kebutuhan keselamatan darurat.',
    price: 'POA', cat: 'fire-fighting-equipment', tags: ['fire-fighting','safety'],
    badge: '', badgeLabel: '', image: 'assets/images/products/fire-fighting/ff-ext-0195.jpg',
    emoji: "<img src='assets/images/products/fire-fighting/ff-ext-0195.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['Fire Exthinguisher - Foam','Fire Exthinguisher - Water','Fire Exthinguisher - Powder'],
  },
  {
    id: 'ff-ext-0196', name: 'Fire Extinguisher CO₂ 7Kg - APAR', nameEN: "Fire Extinguisher CO₂ 7 kg", nameID: "APAR CO₂ 7 kg",
    short: 'APAR CO₂ 7Kg yang efektif untuk memadamkan kebakaran akibat peralatan listrik dan cairan mudah terbakar.',
    descEN: '7Kg CO₂ fire extinguisher designed for electrical and flammable liquid fires. Ideal for vessels, engine rooms, electrical panels, and industrial environments.',
    descID: 'APAR CO₂ 7Kg yang efektif untuk memadamkan kebakaran akibat peralatan listrik dan cairan mudah terbakar. Cocok digunakan di kapal, ruang mesin, panel listrik, dan area industri.',
    price: 'POA', cat: 'fire-fighting-equipment', tags: ['fire-fighting','safety'],
    badge: '', badgeLabel: '', image: 'assets/images/products/fire-fighting/ff-ext-0196.jpg',
    emoji: "<img src='assets/images/products/fire-fighting/ff-ext-0196.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'ff-ext-0197', name: 'Fire Extinguisher Foam Trolley 50L', nameEN: "Foam Fire Extinguisher Trolley 50 L", nameID: "Troli APAR Busa 50 L",
    short: 'APAR Trolley 50L berkapasitas besar yang dirancang untuk penanganan kebakaran kelas A dan B.',
    descEN: '50L Trolley Fire Extinguisher designed for Class A and B fire protection. Equipped with a wheeled trolley for easy mobility, making it ideal for vessels, industrial facilities, warehouses, and high-risk areas.',
    descID: 'APAR Trolley 50L berkapasitas besar yang dirancang untuk penanganan kebakaran kelas A dan B. Dilengkapi roda untuk mobilitas yang mudah, cocok digunakan di kapal, area industri, gudang, dan fasilitas berisiko tinggi.',
    price: 'POA', cat: 'fire-fighting-equipment', tags: ['fire-fighting','safety'],
    badge: '', badgeLabel: '', image: 'assets/images/products/fire-fighting/ff-ext-0197.jpg',
    emoji: "<img src='assets/images/products/fire-fighting/ff-ext-0197.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['Fire Extinguisher Trolley 50L - Foam','Fire Extinguisher Trolley 50L - Powder','Fire Extinguisher Trolley 50L - Water ','Fire Extinguisher Trolley 50L - CO₂'],
  },
  {
    id: 'ff-fhs-0198', name: 'Fire Hose 10 Bar, 65mm x 30m', nameEN: "Fire Hose 10 Bar, 65 mm x 30 m", nameID: "Selang Pemadam 10 Bar, 65 mm x 30 m",
    short: 'Selang pemadam kebakaran 65mm x 30m dengan tekanan kerja 10 bar.',
    descEN: '65mm x 30m fire hose with a 10 bar working pressure. Designed for efficient water delivery in firefighting systems, suitable for vessels, industrial sites, and commercial facilities.',
    descID: 'Selang pemadam kebakaran 65mm x 30m dengan tekanan kerja 10 bar. Dirancang untuk menyalurkan air secara efektif dalam sistem pemadam kebakaran, cocok digunakan di kapal, area industri, dan fasilitas komersial.',
    price: 'POA', cat: 'fire-fighting-equipment', tags: ['fire-fighting','safety'],
    badge: '', badgeLabel: '', image: 'assets/images/products/fire-fighting/ff-fhs-0198.jpg',
    emoji: "<img src='assets/images/products/fire-fighting/ff-fhs-0198.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'ff-fhs-0199', name: 'Fire Hose Box Single', nameEN: "Single Fire Hose Box", nameID: "Kotak Selang Pemadam Tunggal",
    short: 'Fire hose box single untuk penyimpanan selang pemadam kebakaran',
    descEN: 'Single fire hose box designed to store fire hoses and related equipment neatly and securely for quick access during emergencies. Suitable for vessels, buildings, and industrial facilities.',
    descID: 'Fire hose box single untuk penyimpanan selang pemadam kebakaran dan perlengkapannya agar tetap rapi, aman, dan mudah diakses saat keadaan darurat. Cocok digunakan di kapal, gedung, dan area industri.',
    price: 'POA', cat: 'fire-fighting-equipment', tags: ['fire-fighting','safety'],
    badge: '', badgeLabel: '', image: 'assets/images/products/fire-fighting/ff-fhs-0199.jpg',
    emoji: "<img src='assets/images/products/fire-fighting/ff-fhs-0199.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'ff-fhs-0200', name: 'Fire Hose Canvas 10 Bar 50mm x 20M + Hose Coupling Nakajima 50mm', nameEN: "Canvas Fire Hose 10 Bar 50 mm x 20 m + Nakajima Coupling 50 mm", nameID: "Selang Pemadam Kanvas 10 Bar 50 mm x 20 m + Kopling Nakajima 50 mm",
    short: 'Selang pemadam kebakaran kanvas ukuran 50mm x 20 meter dengan tekanan kerja 10 bar',
    descEN: '50mm x 20-meter canvas fire hose with a 10 bar working pressure, equipped with a 50mm Nakajima coupling for quick and secure connections. Suitable for marine firefighting systems, industrial facilities, and commercial applications.',
    descID: 'Selang pemadam kebakaran kanvas ukuran 50mm x 20 meter dengan tekanan kerja 10 bar, dilengkapi coupling Nakajima 50mm untuk sambungan yang cepat dan aman. Cocok digunakan pada sistem fire fighting kapal, industri, dan fasilitas komersial.',
    price: 'POA', cat: 'fire-fighting-equipment', tags: ['fire-fighting','safety'],
    badge: '', badgeLabel: '', image: 'assets/images/products/fire-fighting/ff-fhs-0200.jpg',
    emoji: "<img src='assets/images/products/fire-fighting/ff-fhs-0200.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'ff-fhs-0201', name: 'Fire Hose Canvas White 10 Bar', nameEN: "White Canvas Fire Hose 10 Bar", nameID: "Selang Pemadam Kanvas Putih 10 Bar",
    short: 'Selang pemadam kebakaran berbahan canvas putih dengan tekanan kerja 10 bar.',
    descEN: 'White canvas fire hose with a 10 bar working pressure. Designed for efficient water delivery in firefighting systems, suitable for vessels, industrial sites, buildings, and commercial facilities.',
    descID: 'Selang pemadam kebakaran berbahan canvas putih dengan tekanan kerja 10 bar. Dirancang untuk menyalurkan air secara efektif pada sistem fire fighting, cocok digunakan di kapal, area industri, gedung, dan fasilitas komersial.',
    price: 'POA', cat: 'fire-fighting-equipment', tags: ['fire-fighting','safety'],
    badge: '', badgeLabel: '', image: 'assets/images/products/fire-fighting/ff-fhs-0201.jpg',
    emoji: "<img src='assets/images/products/fire-fighting/ff-fhs-0201.jpg' alt='Fire hose Canvas' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['White 10 Bar 40mm x 20mm','White 10 Bar 40mm x 30mm','White 10 Bar 50mm x 20mm','White 10 Bar 50mm x 30mm'],
  },

  /* ── PPE ───────────────────────────────────────── */
  {
    id: 'ppe-emf-0179', name: 'Ear Muff Kuning', nameEN: "Yellow Ear Muffs", nameID: "Penutup Telinga Kuning",
    short: 'Ear muff warna kuning yang dirancang untuk membantu mengurangi tingkat kebisingan di area kerja.',
    descEN: 'Yellow ear muff designed to help reduce noise exposure in the workplace. Comfortable to wear and suitable for industrial, workshop, construction, and other high-noise working environments.',
    descID: 'Ear muff warna kuning yang dirancang untuk membantu mengurangi tingkat kebisingan di area kerja. Nyaman digunakan dan cocok untuk kebutuhan keselamatan di industri, workshop, konstruksi, maupun lingkungan kerja dengan tingkat suara tinggi.',
    price: 'POA', cat: 'personal-protective-equipment', tags: ['safety'],
    badge: '', badgeLabel: '', image: 'assets/images/products/ppe/ppe-emf-0179.jpg',
    emoji: "<img src='assets/images/products/ppe/ppe-emf-0179.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'ppe-emf-0180', name: 'Earplug', nameEN: "Earplugs", nameID: "Penyumbat Telinga",
    short: 'Earplug pelindung pendengaran yang dirancang untuk membantu mengurangi paparan kebisingan di lingkungan kerja.',
    descEN: 'Hearing protection earplug designed to help reduce noise exposure in the workplace. Lightweight, comfortable, and suitable for industrial, construction, and workshop environments.',
    descID: 'Earplug pelindung pendengaran yang dirancang untuk membantu mengurangi paparan kebisingan di lingkungan kerja. Ringan, nyaman digunakan, dan cocok untuk kebutuhan keselamatan di area industri, konstruksi, maupun workshop.',
    price: 'POA', cat: 'personal-protective-equipment', tags: ['safety'],
    badge: '', badgeLabel: '', image: 'assets/images/products/ppe/ppe-emf-0180.jpg',
    emoji: "<img src='assets/images/products/ppe/ppe-emf-0180.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },

  /* ── EMERGENCY EQUIPMENT ───────────────────────────────────────── */
  {
    id: 'sft-sos-0101', name: 'Smoke Signal Man Over Board - Sinyal Asap MOB', nameEN: "Man Overboard Smoke Signal (MOB)", nameID: "Sinyal Asap Orang Jatuh ke Laut (MOB)",
    short:  'Man overboard (MOB) is a tool used to signal when someone falls from a ship. It is a pyrotechnic tool that functions to send a danger signal.',
    descEN: 'Man overboard (MOB) is a tool used to signal when someone falls from a ship. It is a pyrotechnic tool that functions to send a danger signal.',
    descID: 'Man overboard (MOB) alat yang digunakan untuk memberi tanda ketika orang jatuh dari kapal, merupakan alat piroteknik berfungsi untuk untuk mengirim sinyal tanda bahaya.',
    price: 'POA', cat: 'emergency-equipment', tags: ['safety'],
    badge: '', badgeLabel: '', image: 'assets/images/products/sos/sft-sos-0101.jpg',
    emoji: "<img src='assets/images/products/sos/sft-sos-0101.jpg' alt='Smoke signal MOB' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'sft-sos-0102', name: 'EPIRB – Emergency Position Indicating Radio Beacon', nameEN: "Emergency Position-Indicating Radio Beacon (EPIRB)", nameID: "Suar Radio Penanda Posisi Darurat (EPIRB)",
    short:  'Emergency beacon that transmits a vessels location during distress situations to support search and rescue operations.',
    descEN: 'Emergency beacon that transmits a vessels location during distress situations to support search and rescue operations.',
    descID: 'Perangkat darurat yang mengirimkan sinyal lokasi kapal saat keadaan darurat untuk mendukung operasi pencarian dan penyelamatan.',
    price: 'POA', cat: 'emergency-equipment', tags: ['safety'],
    badge: '', badgeLabel: '', image: 'assets/images/products/sos/sft-sos-0102.jpg',
    emoji: "<img src='assets/images/products/sos/sft-sos-0102.jpg' alt='EPIRB' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },



  /* ── WIRE ROPES ───────────────────────────────────────── */
  {
    id: 'lft-wre-0101', name: 'Wire Rope - Tali Baja', nameEN: "Wire Rope", nameID: "Tali Baja",
    short: 'Swivel hook berkualitas tinggi yang dirancang untuk kebutuhan pengangkatan dan rigging.',
    descEN: 'High-strength steel wire rope for lifting, towing, and load securing applications.',
    descID: 'Tali kawat baja berkekuatan tinggi untuk kebutuhan pengangkatan, penarikan, dan pengamanan beban.',
    price: 'POA', cat: 'wire-ropes', tags: ['lifting'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lifting/lft-wre-0101-wire.jpg',
    emoji: "<img src='assets/images/products/lifting/lft-wre-0101-wire.jpg' alt='Wire Ropes' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },


  /* ── LIFITING ACCESSORIES ───────────────────────────────────────── */
  {
    id: 'lft-swv-0745', name: 'Swivel Hook', nameEN: "Swivel Hook", nameID: "Kait Putar",
    short: 'Swivel hook berkualitas tinggi yang dirancang untuk kebutuhan pengangkatan dan rigging.',
    descEN: 'High-quality swivel hook designed for lifting and rigging applications. Features a rotating mechanism that helps reduce twisting of ropes, chains, or wire ropes during operation.',
    descID: 'Swivel hook berkualitas tinggi yang dirancang untuk kebutuhan pengangkatan dan rigging. Dilengkapi mekanisme putar untuk membantu mengurangi lilitan pada tali, rantai, atau wire rope selama penggunaan.',
    price: 'POA', cat: 'lifting-accessories', tags: ['lifting'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lifting/lft-swv-0745.jpg',
    emoji: "<img src='assets/images/products/lifting/lft-swv-0745.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['Swivel 16mm','Swivel 17.5mm','Swivel 19mm','Swivel 20.5mm','Swivel 22mm','Swivel 26mm','Swivel 32mm','Swivel 34mm','Swivel 36mm','Swivel 38mm','Swivel 40mm'],
  },
  {
    id: 'lft-clk-0150', name: 'Connecting Link CLK-26 (21.2T)', nameEN: "Connecting Link CLK-26 (21.2T)", nameID: "Mata Sambung CLK-26 (21,2T)",
    short: 'Connecting Link CLK-26 dengan kapasitas angkat 21,2 ton yang dirancang untuk menghubungkan rantai, master link, hook, dan komponen lifting lainnya.',
    descEN: 'CLK-26 connecting link with a 21.2-ton working load limit, designed to connect chains, master links, hooks, and other lifting components. Strong, secure, and suitable for lifting, rigging, and marine applications.',
    descID: 'Connecting Link CLK-26 dengan kapasitas angkat 21,2 ton yang dirancang untuk menghubungkan rantai, master link, hook, dan komponen lifting lainnya. Kuat, aman, dan cocok untuk aplikasi lifting, rigging, serta industri maritim.',
    price: 'POA', cat: 'lifting-accessories', tags: ['lifting'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lifting/lft-clk-0150.jpg',
    emoji: "<img src='assets/images/products/lifting/lft-clk-0150.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'lft-chb-0124', name: 'Chain Block', nameEN: "Chain Block", nameID: "Takel Rantai",
    short: 'Chain block berkualitas tinggi untuk kebutuhan pengangkatan material secara manual.',
    descEN: 'High-quality chain block designed for manual lifting applications. Strong, safe, and easy to operate, making it suitable for vessels, warehouses, workshops, construction sites, and industrial environments.',
    descID: 'Chain block berkualitas tinggi untuk kebutuhan pengangkatan material secara manual. Dirancang kuat, aman, dan mudah digunakan untuk aplikasi lifting di kapal, gudang, bengkel, konstruksi, dan area industri.',
    price: 'POA', cat: 'lifting-accessories', tags: ['lifting'],
    badge: '', badgeLabel: '', image: 'assets/images/products/lifting/lft-chb-0124.jpg',
    emoji: "<img src='assets/images/products/lifting/lft-chb-0124.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['Chain Block 1 Ton x 3 Meter','Chain Block 2 Ton x 3 Meter','Chain Block 2 Ton x 5 Meter','Chain Block 3 Ton x 10 Meter','Chain Block 3 Ton x 3 Meter','Chain Block 3 Ton x 5 Meter','Chain Block 5 Ton x 5 Meter','Chain Block 10 Ton x 5 Meter'],
  },




  /* ── WELDING MACHINES ───────────────────────────────────────── */
  {
    id: 'tc-welding-0415', name: 'Welding Machine - Mesin las', nameEN: "Welding Machine", nameID: "Mesin Las",
    short: 'Mesin las berkualitas untuk mendukung pekerjaan pengelasan yang presisi dan efisien.',
    descEN: 'Welding machine designed for reliable and efficient welding applications. Suitable for various industrial, fabrication, and maintenance tasks, delivering stable performance and consistent results.',
    descID: 'Mesin las yang dirancang untuk mendukung berbagai kebutuhan pengelasan secara andal dan efisien. Cocok digunakan untuk pekerjaan industri, fabrikasi, dan perawatan dengan hasil las yang stabil dan konsisten.',
    price: 'POA', cat: 'welding-machines', tags: ['Welding'],
    badge: '', badgeLabel: '', image: 'assets/images/products/welding/tc-welding-0415.jpg',
    emoji: "<img src='assets/images/products/welding/tc-welding-0415.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'tc-welding-0418', name: 'Welding Cable - Kabel Las', nameEN: "Welding Cable", nameID: "Kabel Las",
    short: 'Kabel las fleksibel dan tahan lama untuk mendukung proses pengelasan yang aman dan efisien.',
    descEN: 'Welding cable designed to deliver stable electrical conductivity for welding applications. Built with flexible and durable materials to ensure reliable performance in industrial and maintenance environments.',
    descID: 'Kabel las yang dirancang untuk menyalurkan arus listrik secara stabil dalam proses pengelasan. Terbuat dari material yang fleksibel dan tahan lama untuk mendukung kinerja yang andal pada pekerjaan industri dan perawatan.',
    price: 'POA', cat: 'welding-machines', tags: ['Welding'],
    badge: '', badgeLabel: '', image: 'assets/images/products/welding/tc-welding-0418.jpg',
    emoji: "<img src='assets/images/products/welding/tc-welding-0418.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },

  /* ── WELDING GAS WELDING CUTTING ───────────────────────────────────────── */
  {
    id: 'tc-welding-0416', name: 'Cutting Torch', nameEN: "Cutting Torch", nameID: "Brander Potong",
    short: 'Peralatan pemotong yang dirancang untuk proses pemotongan logam secara cepat dan presisi.',
    descEN: 'Cutting torch designed for efficient metal cutting applications. Provides precise cutting performance and is suitable for industrial, fabrication, and maintenance work.',
    descID: 'Cutting torch yang dirancang untuk kebutuhan pemotongan logam secara efisien dan akurat. Cocok digunakan untuk pekerjaan industri, fabrikasi, konstruksi, dan perawatan.',
    price: 'POA', cat: 'welding-torches-accessories', tags: ['Welding'],
    badge: '', badgeLabel: '', image: 'assets/images/products/welding/tc-welding-0416.jpg',
    emoji: "<img src='assets/images/products/welding/tc-welding-0416.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'tc-welding-0420', name: 'Chipping Hammer - Palu las', nameEN: "Chipping Hammer", nameID: "Palu Ketok Las",
    short: 'Palu las untuk membersihkan terak dan sisa pengelasan dengan mudah dan efisien.',
    descEN: 'Chipping hammer designed for removing slag and welding residue after welding operations. Durable and easy to handle, making it suitable for fabrication, maintenance, and industrial applications.',
    descID: 'Palu las yang dirancang untuk membersihkan terak dan sisa hasil pengelasan setelah proses las selesai. Kuat, mudah digunakan, dan cocok untuk pekerjaan fabrikasi, perawatan, serta industri.',
    price: 'POA', cat: 'welding-torches-accessories', tags: ['Welding'],
    badge: '', badgeLabel: '', image: 'assets/images/products/welding/tc-welding-0420.jpg',
    emoji: "<img src='assets/images/products/welding/tc-welding-0420.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'tc-welding-0421', name: 'Wire Brush - Sikat Kawat', nameEN: "Wire Brush", nameID: "Sikat Kawat",
    short: 'Sikat kawat untuk membersihkan karat, kotoran, dan sisa pengelasan pada permukaan logam.',
    descEN: 'Wire brush designed for surface cleaning and preparation. Ideal for removing rust, paint, slag, and debris from metal surfaces in welding, maintenance, and fabrication applications.',
    descID: 'Sikat kawat yang dirancang untuk membersihkan dan mempersiapkan permukaan logam. Cocok digunakan untuk menghilangkan karat, cat, terak las, dan kotoran pada pekerjaan pengelasan, perawatan, serta fabrikasi.',
    price: 'POA', cat: 'welding-torches-accessories', tags: ['Welding'],
    badge: '', badgeLabel: '', image: 'assets/images/products/welding/tc-welding-0421.jpg',
    emoji: "<img src='assets/images/products/welding/tc-welding-0421.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },

  /* ── WELDING ELECTRODES ───────────────────────────────────────── */
  {
    id: 'tc-welding-0417', name: 'Welding Electrode - Elektroda las', nameEN: "Welding Electrode", nameID: "Elektroda Las",
    short: 'Elektroda las berkualitas untuk menghasilkan sambungan las yang kuat dan konsisten.',
    descEN: 'Welding electrode designed to provide stable arc performance and strong weld joints. Suitable for various welding applications in industrial, fabrication, and maintenance work.',
    descID: 'Elektroda las yang dirancang untuk menghasilkan busur las yang stabil dan sambungan yang kuat. Cocok digunakan untuk berbagai kebutuhan pengelasan pada pekerjaan industri, fabrikasi, dan perawatan.',
    price: 'POA', cat: 'welding-electrodes', tags: ['Welding'],
    badge: '', badgeLabel: '', image: 'assets/images/products/welding/tc-welding-0417.jpg',
    emoji: "<img src='assets/images/products/welding/tc-welding-0417.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },

  /* ── WELDING SAFETY EQUIPMENT ───────────────────────────────────────── */
  {
    id: 'tc-welding-0419', name: 'Welding Helmet - Helm Las', nameEN: "Welding Helmet", nameID: "Helm Las",
    short: 'Helm las yang memberikan perlindungan optimal bagi wajah dan mata saat proses pengelasan.',
    descEN: 'Welding helmet designed to protect the welders face and eyes from sparks, heat, and harmful light during welding operations. Durable, comfortable, and suitable for various industrial applications.',
    descID: 'Helm las yang dirancang untuk melindungi wajah dan mata dari percikan api, panas, serta cahaya berintensitas tinggi selama proses pengelasan. Nyaman digunakan dan cocok untuk berbagai kebutuhan industri.',
    price: 'POA', cat: 'welding-safety-equipment', tags: ['Welding'],
    badge: '', badgeLabel: '', image: 'assets/images/products/welding/tc-welding-0419.jpg',
    emoji: "<img src='assets/images/products/welding/tc-welding-0419.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'tc-welding-0422', name: 'Welding Gloves - Sarung Tangan Las', nameEN: "Welding Gloves", nameID: "Sarung Tangan Las",
    short: 'Sarung tangan las yang memberikan perlindungan dan kenyamanan saat proses pengelasan.',
    descEN: 'Welding gloves designed to protect hands from heat, sparks, and abrasion during welding operations. Made from durable materials to ensure safety, comfort, and long-lasting performance.',
    descID: 'Sarung tangan las yang dirancang untuk melindungi tangan dari panas, percikan api, dan gesekan selama proses pengelasan. Terbuat dari material yang tahan lama untuk memberikan keamanan dan kenyamanan kerja.',
    price: 'POA', cat: 'welding-safety-equipment', tags: ['Welding'],
    badge: '', badgeLabel: '', image: 'assets/images/products/welding/tc-welding-0422.jpg',
    emoji: "<img src='assets/images/products/welding/tc-welding-0422.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'tc-welding-0423', name: 'Welding Sleeve - Pelindung Lengan', nameEN: "Welding Sleeve", nameID: "Pelindung Lengan Las",
    short: 'Pelindung lengan untuk melindungi dari panas, percikan api, dan percikan las saat bekerja.',
    descEN: 'Welding sleeve designed to protect arms from heat, sparks, and welding spatter during welding operations. Made from durable materials for enhanced safety and comfort in industrial environments.',
    descID: 'Pelindung lengan las yang dirancang untuk melindungi lengan dari panas, percikan api, dan percikan las selama proses pengelasan. Terbuat dari material yang kuat dan nyaman untuk mendukung keselamatan kerja.',
    price: 'POA', cat: 'welding-safety-equipment', tags: ['Welding'],
    badge: '', badgeLabel: '', image: 'assets/images/products/welding/tc-welding-0423.jpg',
    emoji: "<img src='assets/images/products/welding/tc-welding-0423.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },


  /* ── SANDBLASTING MACHINE ───────────────────────────────────────── */
  {
    id: 'ind-bls-2101', name: 'Pot Blasting', nameEN: "Pot Blasting", nameID: "Pot Sandblasting",
    short: 'Used to store large quantities of blasting materials, such as sand or grit, for cleaning purposes.',
    descEN: 'Used to store large quantities of blasting materials, such as sand or grit, for cleaning purposes.',
    descID: 'Untuk menyimpan bahan tembak seperti pasir atau grit dalam jumlah besar untuk kebutuhan pembersihan.',
    price: 'POA', cat: 'sandblasting-machine', tags: ['sandblasting'],
    badge: '', badgeLabel: '', image: 'assets/images/products/industrial-tools/sandblasting-machine/ind-bls-2101.jpg',
    emoji: "<img src='assets/images/products/industrial-tools/sandblasting-machine/ind-bls-2101.jpg' alt='sandblasting' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },


  /* ── SANDBLASTING EQUIPMENT & MATERIAL ───────────────────────────────────────── */
  {
    id: 'ind-pai-2201', name: 'Blasting Paint Hose', nameEN: "Blasting Paint Hose", nameID: "Selang Sandblasting",
    short: 'Blasting paint hose designed to deliver pressurized air or materials during blasting and coating work. Suitable for vessels, shipyards, workshops, and industrial applications.',
    descEN: 'Blasting paint hose designed to deliver pressurized air or materials during blasting and coating work. Suitable for vessels, shipyards, workshops, and industrial applications.',
    descID: 'Paint hose blasting digunakan untuk menyalurkan material atau udara bertekanan pada pekerjaan blasting dan coating. Cocok untuk kebutuhan kapal, galangan, workshop, dan area industri.',
    price: 'POA', cat: 'sandblasting-tools', tags: ['sandblasting'],
    badge: '', badgeLabel: '', image: 'assets/images/products/industrial-tools/sandblasting-tools/ind-pai-2201.jpg',
    emoji: "<img src='assets/images/products/industrial-tools/sandblasting-tools/ind-pai-2201.jpg' alt='sandblasting' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },
  {
    id: 'ind-pai-2202', name: 'Steel Grit Abrasive - Pasir Sandblasting', nameEN: "Steel Grit Abrasive", nameID: "Media Abrasif Baja",
    short: 'Grit abrasive blasting is used to clean, strip, and roughen the surfaces of hard materials, particularly metal or steel.',
    descEN: 'Grit abrasive blasting is used to clean, strip, and roughen the surfaces of hard materials, particularly metal or steel.',
    descID: 'Grit abrasive blasting digunakan untuk membersihkan, mengupas, dan mengkasarkan permukaan material keras terutama logam atau baja.',
    price: 'POA', cat: 'sandblasting-tools', tags: ['sandblasting'],
    badge: '', badgeLabel: '', image: 'assets/images/products/industrial-tools/sandblasting-tools/ind-pai-2202.jpg',
    emoji: "<img src='assets/images/products/industrial-tools/sandblasting-tools/ind-pai-2202.jpg' alt='sandblasting' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [''],
  },




  /* ── MARINE VALVES PIPES & FITTINGS ───────────────────────────────────────── */
  {
    id: 'tc-valve-85001', name: 'Gate Valve Bronze', nameEN: "Bronze Gate Valve", nameID: "Katup Gerbang Perunggu",
    short: 'Katup bronze berkualitas untuk mengontrol aliran fluida secara aman dan efisien.',
    descEN: 'Bronze gate valve designed for reliable flow control in marine, industrial, and piping systems. Made from durable bronze material, offering excellent corrosion resistance and long service life.',
    descID: 'Gate valve bronze yang dirancang untuk mengatur aliran fluida pada sistem perpipaan, maritim, dan industri. Terbuat dari material bronze berkualitas yang tahan korosi serta memiliki umur pakai yang panjang.',
    price: 'POA', cat: 'valves', tags: ['valve'],
    badge: '', badgeLabel: '', image: 'assets/images/products/valve/tc-valve-85001.jpg',
    emoji: "<img src='assets/images/products/valve/tc-valve-85001.jpg' alt='Anchor - Jangkar Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['1/2" X 5K','3/4" X 5K','1" X 5K','1 1/2" X 5K','1 1/4" X 5K','2" X 5K','2" 10K'],
  },
  {
    id: 'tc-valve-85002', name: 'SDNR Valve Bronze', nameEN: "Bronze SDNR Valve", nameID: "Katup SDNR Perunggu",
    short: 'Katup SDNR bronze yang menggabungkan fungsi pengaturan aliran dan pencegahan aliran balik.',
    descEN: 'Bronze SDNR (Screw Down Non-Return) valve designed for efficient flow regulation and backflow prevention in marine and industrial piping systems. Corrosion-resistant and built for reliable long-term operation.',
    descID: 'SDNR Valve bronze (Screw Down Non-Return) yang dirancang untuk mengatur aliran fluida sekaligus mencegah aliran balik pada sistem perpipaan. Tahan korosi dan cocok untuk aplikasi maritim maupun industri.',
    price: 'POA', cat: 'valves', tags: ['valve'],
    badge: '', badgeLabel: '', image: 'assets/images/products/valve/tc-valve-85002.jpg',
    emoji: "<img src='assets/images/products/valve/tc-valve-85002.jpg' alt='Anchor - Jangkar Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['1/2" X 5K','3/4" X 5K','1" X 5K','1 1/4" X 5K','1 1/2" X 5K','2" X 5 K'],
  },
  {
    id: 'tc-valve-85003', name: 'Gate Valve Cast Iron', nameEN: "Cast Iron Gate Valve", nameID: "Katup Gerbang Besi Cor",
    short: 'Katup cast iron yang andal untuk mengontrol aliran fluida pada sistem perpipaan.',
    descEN: 'Cast iron gate valve designed for reliable flow control in industrial, marine, and utility piping systems. Built with a durable cast iron body to ensure strength, stability, and long service life.',
    descID: 'Gate valve cast iron yang dirancang untuk mengatur aliran fluida pada sistem perpipaan industri, maritim, dan utilitas. Memiliki bodi besi cor yang kuat untuk memberikan ketahanan dan kinerja yang andal dalam penggunaan jangka panjang.',
    price: 'POA', cat: 'valves', tags: ['valve'],
    badge: '', badgeLabel: '', image: 'assets/images/products/valve/tc-valve-85003.jpg',
    emoji: "<img src='assets/images/products/valve/tc-valve-85003.jpg' alt='Anchor - Jangkar Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['1/2" 10K','1 1/2" 10K','4"','6" 10K','ONDA 2" X 5K','ONDA 2 1/2" 5K','ONDA 3" X 5K','ONDA 3" 10K'],
  },
  {
    id: 'tc-valve-85004', name: 'Quick Closing Valve Bronze', nameEN: "Bronze Quick Closing Valve", nameID: "Katup Penutup Cepat Perunggu",
    short: 'Katup penutup cepat untuk menghentikan aliran fluida dengan aman dalam situasi darurat.',
    descEN: 'Quick closing valve designed for rapid shut-off of fluid flow in emergency situations. Commonly used in marine and industrial systems to enhance operational safety and prevent potential hazards.',
    descID: 'Quick closing valve yang dirancang untuk menutup aliran fluida secara cepat dalam kondisi darurat. Banyak digunakan pada sistem maritim dan industri untuk meningkatkan keselamatan operasional serta mengurangi risiko kecelakaan.',
    price: 'POA', cat: 'valves', tags: ['valve'],
    badge: '', badgeLabel: '', image: 'assets/images/products/valve/tc-valve-85004.jpg',
    emoji: "<img src='assets/images/products/valve/tc-valve-85004.jpg' alt='Anchor - Jangkar Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['F7399 5K 1 1/2" (40A) L160MM','F799 5K 2" (50A) L210MM'],
  },
  {
    id: 'tc-valve-85005', name: 'Check Valve', nameEN: "Check Valve", nameID: "Katup Satu Arah",
    short: 'Katup satu arah yang mencegah aliran balik dan menjaga kelancaran sistem perpipaan.',
    descEN: 'Check valve designed to allow fluid flow in one direction while preventing backflow. Suitable for marine, industrial, and utility piping systems, ensuring safe and efficient operation.',
    descID: 'Check valve yang dirancang untuk memungkinkan aliran fluida ke satu arah dan mencegah aliran balik. Cocok digunakan pada sistem perpipaan maritim, industri, dan utilitas untuk menjaga kinerja yang aman dan efisien.',
    price: 'POA', cat: 'valves', tags: ['valve'],
    badge: '', badgeLabel: '', image: 'assets/images/products/valve/tc-valve-85005.jpg',
    emoji: "<img src='assets/images/products/valve/tc-valve-85005.jpg' alt='Anchor - Jangkar Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['1/2"','1 1/2"'],
  },
  {
    id: 'tc-valve-85006', name: 'Gate Valve Cast Steel', nameEN: "Cast Steel Gate Valve", nameID: "Katup Gerbang Baja Cor",
    short: 'Katup cast steel berkekuatan tinggi untuk mengontrol aliran fluida pada sistem perpipaan.',
    descEN: 'Cast steel gate valve designed for reliable flow control in high-pressure and industrial piping systems. Manufactured from durable cast steel material to provide strength, durability, and long-lasting performance.',
    descID: 'Gate valve cast steel yang dirancang untuk mengatur aliran fluida pada sistem perpipaan bertekanan tinggi dan aplikasi industri. Terbuat dari material baja cor berkualitas yang menawarkan kekuatan, ketahanan, dan performa yang andal.',
    price: 'POA', cat: 'valves', tags: ['valve'],
    badge: '', badgeLabel: '', image: 'assets/images/products/valve/tc-valve-85006.jpg',
    emoji: "<img src='assets/images/products/valve/tc-valve-85006.jpg' alt='Anchor - Jangkar Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['2"','2.5"','3"'],
  },
  {
    id: 'tc-valve-85007', name: 'Butterfly Type Lever Handle', nameEN: "Lever-Handle Butterfly Valve", nameID: "Katup Kupu-Kupu Tuas",
    short: 'Butterfly valve dengan handle tuas untuk pengoperasian aliran yang cepat dan mudah.',
    descEN: 'Butterfly valve with lever handle designed for efficient flow control in marine, industrial, and utility piping systems. Features simple operation, reliable sealing, and durable construction for long-term performance.',
    descID: 'Butterfly valve dengan handle tuas yang dirancang untuk mengatur aliran fluida secara cepat dan mudah pada sistem perpipaan maritim, industri, dan utilitas. Memiliki pengoperasian yang praktis, sealing yang andal, dan konstruksi yang tahan lama.',
    price: 'POA', cat: 'valves', tags: ['valve'],
    badge: '', badgeLabel: '', image: 'assets/images/products/valve/tc-valve-85007.jpg',
    emoji: "<img src='assets/images/products/valve/tc-valve-85007.jpg' alt='Anchor - Jangkar Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [],
  },
  {
    id: 'tc-valve-85008', name: 'Butterfly Type Wafer Gear', nameEN: "Gear-Operated Wafer Butterfly Valve", nameID: "Katup Kupu-Kupu Wafer Gear",
    short: 'Butterfly valve tipe wafer dengan gearbox untuk pengaturan aliran yang presisi dan mudah.',
    descEN: 'Wafer type butterfly valve with gear operator designed for smooth and precise flow control in marine, industrial, and utility piping systems. Built with durable construction and reliable sealing performance for long-term operation.',
    descID: 'Butterfly valve tipe wafer dengan gearbox yang dirancang untuk pengaturan aliran fluida secara halus dan presisi pada sistem perpipaan maritim, industri, dan utilitas. Memiliki konstruksi yang kuat serta kemampuan sealing yang andal untuk penggunaan jangka panjang.',
    price: 'POA', cat: 'valves', tags: ['valve'],
    badge: '', badgeLabel: '', image: 'assets/images/products/valve/tc-valve-85008.jpg',
    emoji: "<img src='assets/images/products/valve/tc-valve-85008.jpg' alt='Anchor - Jangkar Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [],
  },
  {
    id: 'tc-valve-85009', name: 'Air Vent Head Flame', nameEN: "Air Vent Head Flame", nameID: "Air Vent Head Flame",
    short: 'Perangkat ventilasi tangki untuk mengatur sirkulasi udara dan mencegah masuknya air ke dalam sistem.',
    descEN: 'Air vent head designed to provide proper tank ventilation while preventing the ingress of water, debris, and foreign particles. Commonly used in marine and industrial applications to maintain safe and efficient operation.',
    descID: 'Air vent head yang dirancang untuk menjaga sirkulasi udara pada tangki sekaligus mencegah masuknya air, kotoran, dan partikel asing ke dalam sistem. Banyak digunakan pada aplikasi maritim dan industri untuk mendukung operasional yang aman dan efisien.',
    price: 'POA', cat: 'valves', tags: ['valve'],
    badge: '', badgeLabel: '', image: 'assets/images/products/valve/tc-valve-85009.jpg',
    emoji: "<img src='assets/images/products/valve/tc-valve-85009.jpg' alt='Anchor - Jangkar Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['Arestor Type 53-ON Cast Iron 5K 2" (50A)',
            'Arestor Type 53-ON Cast Iron 5K 2 1/2" (65A)',
            'Arestor Type 53-ON Cast Iron 5K 3" (80A)',
            'Cast Iron 2"',
            'Cast Iron 2.5"',
            'Cast Iron 3"'],
  },
  {
    id: 'tc-valve-85010', name: 'Sounding Plug Flush', nameEN: "Flush Sounding Plug", nameID: "Sumbat Sounding Flush",
    short: 'Sounding plug tipe flush untuk akses pengukuran level cairan pada tangki secara praktis dan aman.',
    descEN: 'Flush type sounding plug designed to provide convenient access for measuring liquid levels in tanks. Features a low-profile design and durable construction, making it suitable for marine and industrial applications.',
    descID: 'Sounding plug tipe flush yang dirancang untuk memudahkan pengukuran level cairan di dalam tangki. Memiliki desain rata dengan permukaan serta konstruksi yang kuat, sehingga cocok digunakan pada aplikasi maritim dan industri.',
    price: 'POA', cat: 'valves', tags: ['valve'],
    badge: '', badgeLabel: '', image: 'assets/images/products/valve/tc-valve-85010.jpg',
    emoji: "<img src='assets/images/products/valve/tc-valve-85010.jpg' alt='Anchor - Jangkar Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [],
  },
  {
    id: 'tc-valve-85011', name: 'Aluminium Fuel Tank Filler Cap', nameEN: "Aluminium Fuel Tank Filler Cap", nameID: "Tutup Pengisian Tangki Bahan Bakar Aluminium",
    short: 'Tutup pengisian tangki bahan bakar berbahan aluminium yang kuat dan tahan korosi.',
    descEN: 'Aluminium fuel tank filler cap designed to provide a secure seal for fuel tank openings. Made from durable, corrosion-resistant aluminium for reliable performance in marine and industrial applications.',
    descID: 'Tutup pengisian tangki bahan bakar berbahan aluminium yang dirancang untuk memberikan penutupan yang aman pada tangki. Terbuat dari aluminium yang kuat dan tahan korosi, cocok untuk aplikasi maritim maupun industri.',
    price: 'POA', cat: 'valves', tags: ['valve'],
    badge: '', badgeLabel: '', image: 'assets/images/products/valve/tc-valve-85011.jpg',
    emoji: "<img src='assets/images/products/valve/tc-valve-85011.jpg' alt='Anchor - Jangkar Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [],
  },
  {
    id: 'tc-valve-85012', name: 'Rotary Hand Pump', nameEN: "Rotary Hand Pump", nameID: "Pompa Tangan Putar",
    short: 'Pompa tangan putar yang efisien untuk memindahkan cairan dari drum dan tangki.',
    descEN: 'Rotary hand pump designed for manual transfer of liquids from drums, tanks, and containers. Easy to operate, durable, and suitable for industrial, marine, and general-purpose applications.',
    descID: 'Pompa tangan putar yang dirancang untuk memindahkan cairan dari drum, tangki, dan wadah lainnya secara manual. Mudah digunakan, tahan lama, dan cocok untuk kebutuhan industri, maritim, maupun penggunaan umum.',
    price: 'POA', cat: 'valves', tags: ['valve'],
    badge: '', badgeLabel: '', image: 'assets/images/products/valve/tc-valve-85012.jpg',
    emoji: "<img src='assets/images/products/valve/tc-valve-85012.jpg' alt='Anchor - Jangkar Kapal' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: [],
  },

  /* ── WELDING ELECTRICAL HARDWARE ───────────────────────────────────────── */
  {
    id: 'tc-electrical-15001', name: 'Pendant Light CCD6 - Lampu Gantung', nameEN: "Pendant Light CCD6", nameID: "Lampu Gantung CCD6",
    short: 'Lampu gantung kapal yang dirancang untuk memberikan pencahayaan andal di area maritim dan industri.',
    descEN: 'CCD-6 Pendant Light is designed for illumination in marine and industrial environments. Featuring a durable construction and reliable performance, it is suitable for cabins, walkways, engine rooms, and other onboard applications. Built to withstand demanding operating conditions and humid environments.',
    descID: 'Pendant Light CCD-6 merupakan lampu gantung yang dirancang untuk kebutuhan pencahayaan di lingkungan maritim dan industri. Memiliki konstruksi yang kuat dan performa yang andal, cocok digunakan pada kabin, lorong, ruang mesin, dan area operasional kapal lainnya. Dirancang untuk bekerja dengan baik pada kondisi lingkungan yang lembap dan menantang.',
    price: 'POA', cat: 'marine-lights', tags: ['Lights'],
    badge: '', badgeLabel: '', image: 'assets/images/products/electrical/lights/tc-electrical-15001-pendant-lights.jpg',
    emoji: "<img src='assets/images/products/electrical/lights/tc-electrical-15001-pendant-lights.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['CCD6 GREEN','CCD6 RED','CCD6 - 2','CCD6 - 2B'],
  },
  {
    id: 'tc-electrical-15002', name: 'Pendant Light DS7 - Lampu Gantung', nameEN: "Pendant Light DS7", nameID: "Lampu Gantung DS7",
    short: 'Lampu gantung kapal yang dirancang untuk memberikan pencahayaan andal di area maritim dan industri.',
    descEN: 'DS7 Pendant Light is designed for illumination in marine and industrial environments. Featuring a durable construction and reliable performance, it is suitable for cabins, walkways, engine rooms, and other onboard applications. Built to withstand demanding operating conditions and humid environments.',
    descID: 'Pendant Light DS7 merupakan lampu gantung yang dirancang untuk kebutuhan pencahayaan di lingkungan maritim dan industri. Memiliki konstruksi yang kuat dan performa yang andal, cocok digunakan pada kabin, lorong, ruang mesin, dan area operasional kapal lainnya. Dirancang untuk bekerja dengan baik pada kondisi lingkungan yang lembap dan menantang.',
    price: 'POA', cat: 'marine-lights', tags: ['Lights'],
    badge: '', badgeLabel: '', image: 'assets/images/products/electrical/lights/tc-electrical-15002-pendant-lights.jpg',
    emoji: "<img src='assets/images/products/electrical/lights/tc-electrical-15002-pendant-lights.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['DS7 - 2M','DS7 - 1 M','DS7 - 2M CLEAR','DS7 - 2M GREEN','DS7 - 2M RED'],
  },
  {
    id: 'tc-electrical-15003', name: 'Pendant Light WB - Lampu Gantung', nameEN: "Pendant Light WB", nameID: "Lampu Gantung WB",
    short: 'Lampu gantung kapal yang dirancang untuk memberikan pencahayaan andal di area maritim dan industri.',
    descEN: 'WB Pendant Light is designed for illumination in marine and industrial environments. Featuring a durable construction and reliable performance, it is suitable for cabins, walkways, engine rooms, and other onboard applications. Built to withstand demanding operating conditions and humid environments.',
    descID: 'Pendant Light WB merupakan lampu gantung yang dirancang untuk kebutuhan pencahayaan di lingkungan maritim dan industri. Memiliki konstruksi yang kuat dan performa yang andal, cocok digunakan pada kabin, lorong, ruang mesin, dan area operasional kapal lainnya. Dirancang untuk bekerja dengan baik pada kondisi lingkungan yang lembap dan menantang.',
    price: 'POA', cat: 'marine-lights', tags: ['Lights'],
    badge: '', badgeLabel: '', image: 'assets/images/products/electrical/lights/tc-electrical-15003-pendant-lights.jpg',
    emoji: "<img src='assets/images/products/electrical/lights/tc-electrical-15003-pendant-lights.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['WB - 1','WB - 2'],
  },

  {
    id: 'elc-kbl-0396', name: 'Kabel Marine 2 x 1.5mm - Marine Cable', nameEN: "Marine Cable", nameID: "Kabel Marine 2 x 1.5mm",
    short: 'Kabel marine 2 x 1.5mm & 2 x 2.5mm berkualitas untuk kebutuhan instalasi listrik kapal.',
    descEN: 'Quality 2 x 1.5mm & 2 x 2.5mm marine cable for ship electrical installations. Designed with flexible and reliable conductors, suitable for various electrical systems in marine environments.',
    descID: 'Kabel marine 2 x 1.5mm & 2 x 2.5mm berkualitas untuk kebutuhan instalasi listrik kapal. Dirancang dengan konduktor yang fleksibel dan andal, cocok digunakan pada berbagai sistem kelistrikan di lingkungan maritim.',
    price: 'POA', cat: 'electrical-cables-accessories', tags: ['Cables'],
    badge: '', badgeLabel: '', image: 'assets/images/products/electrical/cables/elc-kbl-0396-cable.jpg',
    emoji: "<img src='assets/images/products/electrical/cables/elc-kbl-0396-cable.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['2 x 1.5mm','2 x 2.5mm'],
  },
  {
    id: 'elc-kbl-0398', name: 'Kabel Marine 4 x 1.5mm - Marine Cable', nameEN: "Marine Cable", nameID: "Kabel Marine 4 x 1.5mm",
    short: 'Lampu gantung kapal yang dirancang untuk memberikan pencahayaan andal di area maritim dan industri.',
    descEN: 'Kabel marine 4 x 1.5mm berkualitas untuk kebutuhan instalasi listrik kapal. Dirancang dengan konduktor yang fleksibel dan andal, cocok digunakan pada berbagai sistem kelistrikan di lingkungan maritim.',
    descID: 'Kabel marine 4 x 1.5mm, 4 x 2.5mm & 4 x 4mm berkualitas untuk kebutuhan instalasi listrik kapal. Dirancang dengan konduktor yang fleksibel dan andal, cocok digunakan pada berbagai sistem kelistrikan di lingkungan maritim.',
    price: 'POA', cat: 'electrical-cables-accessories', tags: ['Cables'],
    badge: '', badgeLabel: '', image: 'assets/images/products/electrical/cables/elc-kbl-0398-cable.jpg',
    emoji: "<img src='assets/images/products/electrical/cables/elc-kbl-0398-cable.jpg' alt='Life Jacket Survival' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['4 x 1.5mm','4 x 2.5mm','4 x 4mm'],
  },

  /* ── NEW MARINE & SAFETY PRODUCTS ───────────────────────────── */
  {
    id: 'spc-wearpack-reflective', name: 'Safety Coverall / Wearpack Reflective',
    nameEN: 'Reflective Safety Coverall', nameID: 'Wearpack Safety Reflective',
    short: 'Wearpack keselamatan dengan strip reflektif untuk membantu visibilitas pekerja di area kapal, galangan, offshore, dan industri. Tersedia dalam tiga pilihan warna: oranye, putih, dan navy.',
    descEN: 'Reflective safety coverall designed for marine, shipyard, offshore, and industrial work environments. Reflective bands help improve worker visibility. Available in three colour options: orange, white, and navy.',
    descID: 'Wearpack keselamatan dengan strip reflektif yang dirancang untuk lingkungan kerja marine, galangan kapal, offshore, dan industri. Strip reflektif membantu meningkatkan visibilitas pekerja. Tersedia dalam tiga pilihan warna: oranye, putih, dan navy.',
    price: 'POA', cat: 'safety-coveralls-wearpacks', tags: ['wearpack','coverall','safety coverall','reflective','baju kerja','pakaian kerja','ppe','orange','white','navy'],
    badge: '', badgeLabel: '', image: 'assets/images/products/new-arrivals/wearpack-reflective.png',
    emoji: "<img src='assets/images/products/new-arrivals/wearpack-reflective.png' alt='Reflective Safety Coverall in orange, white and navy' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['Three colour options: Orange, White, Navy', 'Reflective safety strips', 'Marine, shipyard, offshore and industrial use'],
  },
  {
    id: 'spc-icom-ic-m36-vhf-radio', name: 'Icom IC-M36 Marine VHF Radio - HT Kapal',
    nameEN: 'Icom IC-M36 Marine VHF Radio', nameID: 'Radio VHF Marine Icom IC-M36 - HT Kapal',
    short: 'Radio genggam VHF marine untuk komunikasi operasional kapal dan aktivitas maritim.',
    descEN: 'Handheld marine VHF radio for vessel-to-vessel and vessel-to-shore communications. Suitable for onboard operations and marine communication requirements. Please contact our team to confirm model configuration and availability.',
    descID: 'Radio genggam VHF marine untuk komunikasi antar kapal maupun kapal ke darat. Cocok untuk mendukung komunikasi operasional di atas kapal dan kebutuhan maritim. Hubungi tim kami untuk konfirmasi konfigurasi model dan ketersediaan.',
    price: 'POA', cat: 'marine-vhf-radios', tags: ['icom','ic-m36','marine vhf','vhf radio','radio kapal','ht kapal','handy talky','handheld radio','komunikasi kapal'],
    badge: '', badgeLabel: '', image: 'assets/images/products/new-arrivals/icom-ic-m36-marine-vhf-radio.png',
    emoji: "<img src='assets/images/products/new-arrivals/icom-ic-m36-marine-vhf-radio.png' alt='Marine VHF handheld radio' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['Product: Icom IC-M36 Marine VHF Radio', 'Type: Handheld marine VHF radio', 'Application: Vessel and marine communications'],
  },
  {
    id: 'spc-nautical-chart', name: 'Nautical Chart - Peta Laut',
    nameEN: 'Nautical Chart', nameID: 'Peta Laut',
    short: 'Peta navigasi laut sebagai referensi informasi perairan dan perencanaan pelayaran.',
    descEN: 'Nautical chart used as a navigational reference for marine waters and voyage planning. Chart coverage, edition, scale, and format depend on the requested area and availability.',
    descID: 'Peta navigasi laut yang digunakan sebagai referensi informasi perairan dan perencanaan pelayaran. Cakupan wilayah, edisi, skala, dan format peta menyesuaikan area yang dibutuhkan serta ketersediaan.',
    price: 'POA', cat: 'nautical-charts', tags: ['nautical chart','marine chart','sea chart','peta laut','peta navigasi','navigation map','pelayaran'],
    badge: '', badgeLabel: '', image: 'assets/images/products/new-arrivals/nautical-chart-peta-laut.png',
    emoji: "<img src='assets/images/products/new-arrivals/nautical-chart-peta-laut.png' alt='Nautical chart marine navigation map' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['Type: Nautical / marine navigation chart', 'Coverage area: Based on customer requirement', 'Edition, scale and format: Confirm upon inquiry'],
  },
  {
    id: 'spc-ship-logbook', name: 'Logbook / Buku Harian Kapal - Deck & Engine',
    nameEN: 'Ship Logbook - Deck & Engine Log Book', nameID: 'Buku Harian Kapal - Buku Harian Dek & Mesin',
    short: 'Buku pencatatan harian kapal yang tersedia untuk bagian dek (Deck Log Book) dan mesin (Engine Log Book).',
    descEN: 'Ship logbooks for recording daily vessel operations. Available in two types: Deck Log Book for deck activities and Engine Log Book for machinery and engine-room records.',
    descID: 'Buku harian kapal untuk mencatat aktivitas operasional kapal setiap hari. Tersedia dalam dua jenis: Deck Log Book untuk kegiatan dek dan Engine Log Book untuk pencatatan mesin serta ruang mesin.',
    price: 'POA', cat: 'ship-logbooks', tags: ['logbook','ship logbook','deck log book','engine log book','buku harian kapal','buku dek','buku mesin','deck','engine'],
    badge: '', badgeLabel: '', image: 'assets/images/products/new-arrivals/ship-logbook-deck-engine.webp',
    emoji: "<img src='assets/images/products/new-arrivals/ship-logbook-deck-engine.webp' alt='Deck Log Book yellow and Engine Log Book red' style='max-width:100%;max-height:100%;object-fit:contain;'>",
    specs: ['Deck Log Book - Yellow cover', 'Engine Log Book - Red cover', 'Application: Daily vessel operational records'],
  },

  {
  "id": "tc-spareparts-0433",
  "name": "Air Filter Donaldson - Filter Udara Donaldson",
  "nameEN": "Air Filter Donaldson",
  "nameID": "Filter Udara Donaldson",
  "short": "Filter Udara Donaldson dari Donaldson digunakan untuk membantu menyaring kontaminan pada sistem penyaringan udara masuk. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "descEN": "Air Filter Donaldson by Donaldson is designed for filtration in the air intake system. Filter selection should be matched to the equipment make and model, part number, and filter dimensions. SPC handles marine and industrial spare-parts enquiries in Kendari; contact our team to confirm compatibility and availability.",
  "descID": "Filter Udara Donaldson dari Donaldson digunakan untuk membantu menyaring kontaminan pada sistem penyaringan udara masuk. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "price": "POA",
  "cat": "air-filters",
  "tags": [
    "air filter",
    "air filtration",
    "donaldson",
    "ship spareparts",
    "marine spareparts",
    "filter udara",
    "filter"
  ],
  "badge": "",
  "badgeLabel": "",
  "image": "",
  "emoji": "📦",
  "specs": [
    "Brand: DONALDSON",
    "Filter type: Air Filter",
    "Compatibility: Confirm by equipment make and model",
    "Dimensions / micron rating: Confirm upon inquiry"
  ],
  "variants": [
    "88140",
    "P82-9332",
    "P82-7653",
    "P82-8889",
    "P82-9333",
    "P18-1099",
    "P18-1059"
  ]
},
  {
  "id": "tc-spareparts-0434",
  "name": "Air Filter Jimco - Filter Udara Jimco",
  "nameEN": "Air Filter Jimco",
  "nameID": "Filter Udara Jimco",
  "short": "Filter Udara Jimco dari Jimco digunakan untuk membantu menyaring kontaminan pada sistem penyaringan udara masuk. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "descEN": "Air Filter Jimco by Jimco is designed for filtration in the air intake system. Filter selection should be matched to the equipment make and model, part number, and filter dimensions. SPC handles marine and industrial spare-parts enquiries in Kendari; contact our team to confirm compatibility and availability.",
  "descID": "Filter Udara Jimco dari Jimco digunakan untuk membantu menyaring kontaminan pada sistem penyaringan udara masuk. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "price": "POA",
  "cat": "air-filters",
  "tags": [
    "air filter",
    "air filtration",
    "jimco",
    "ship spareparts",
    "marine spareparts",
    "filter udara",
    "filter"
  ],
  "badge": "",
  "badgeLabel": "",
  "image": "",
  "emoji": "📦",
  "specs": [
    "Brand: JIMCO",
    "Filter type: Air Filter",
    "Compatibility: Confirm by equipment make and model",
    "Dimensions / micron rating: Confirm upon inquiry"
  ],
  "variants": [
    "JAE-88138",
    "JAE-88179"
  ]
},
  {
  "id": "tc-spareparts-0435",
  "name": "Fuel Filter Donaldson - Filter Solar Donaldson",
  "nameEN": "Fuel Filter Donaldson",
  "nameID": "Filter Bahan Bakar Donaldson",
  "short": "Filter Bahan Bakar Donaldson dari Donaldson digunakan untuk membantu menyaring kontaminan pada sistem penyaringan bahan bakar. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "descEN": "Fuel Filter Donaldson by Donaldson is designed for filtration in the fuel supply system. Filter selection should be matched to the equipment make and model, part number, and filter dimensions. SPC handles marine and industrial spare-parts enquiries in Kendari; contact our team to confirm compatibility and availability.",
  "descID": "Filter Bahan Bakar Donaldson dari Donaldson digunakan untuk membantu menyaring kontaminan pada sistem penyaringan bahan bakar. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "price": "POA",
  "cat": "fuel-filters",
  "tags": [
    "fuel filter",
    "fuel filtration",
    "donaldson",
    "ship spareparts",
    "marine spareparts",
    "filter bahan bakar",
    "filter"
  ],
  "badge": "",
  "badgeLabel": "",
  "image": "",
  "emoji": "📦",
  "specs": [
    "Brand: DONALDSON",
    "Filter type: Fuel Filter",
    "Compatibility: Confirm by equipment make and model",
    "Dimensions / micron rating: Confirm upon inquiry"
  ],
  "variants": [
    "J86-20212",
    "J86-21105D",
    "J86-21202",
    "J86-21311",
    "P55-0248",
    "P55-0587",
    "P55-1329",
    "P55-2010PM",
    "P55-3004",
    "P55-5823",
    "P55-7440",
    "P82-9333",
    "P55-4620",
    "P50-5961 / F03-2242"
  ]
},
  {
  "id": "tc-spareparts-0436",
  "name": "Fuel Filter Jimco - Filter Solar Jimco",
  "nameEN": "Fuel Filter Jimco",
  "nameID": "Filter Bahan Bakar Jimco",
  "short": "Filter Bahan Bakar Jimco dari Jimco digunakan untuk membantu menyaring kontaminan pada sistem penyaringan bahan bakar. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "descEN": "Fuel Filter Jimco by Jimco is designed for filtration in the fuel supply system. Filter selection should be matched to the equipment make and model, part number, and filter dimensions. SPC handles marine and industrial spare-parts enquiries in Kendari; contact our team to confirm compatibility and availability.",
  "descID": "Filter Bahan Bakar Jimco dari Jimco digunakan untuk membantu menyaring kontaminan pada sistem penyaringan bahan bakar. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "price": "POA",
  "cat": "fuel-filters",
  "tags": [
    "fuel filter",
    "fuel filtration",
    "jimco",
    "ship spareparts",
    "marine spareparts",
    "filter bahan bakar",
    "filter"
  ],
  "badge": "",
  "badgeLabel": "",
  "image": "",
  "emoji": "📦",
  "specs": [
    "Brand: JIMCO",
    "Filter type: Fuel Filter",
    "Compatibility: Confirm by equipment make and model",
    "Dimensions / micron rating: Confirm upon inquiry"
  ],
  "variants": [
    "JFC-16001",
    "JFC-21000",
    "JFC-88030",
    "JFC-88036"
  ]
},
  {
  "id": "tc-spareparts-0437",
  "name": "Fuel Filter Sakura - Filter Solar Sakura",
  "nameEN": "Fuel Filter Sakura",
  "nameID": "Filter Bahan Bakar Sakura",
  "short": "Filter Bahan Bakar Sakura dari Sakura digunakan untuk membantu menyaring kontaminan pada sistem penyaringan bahan bakar. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "descEN": "Fuel Filter Sakura by Sakura is designed for filtration in the fuel supply system. Filter selection should be matched to the equipment make and model, part number, and filter dimensions. SPC handles marine and industrial spare-parts enquiries in Kendari; contact our team to confirm compatibility and availability.",
  "descID": "Filter Bahan Bakar Sakura dari Sakura digunakan untuk membantu menyaring kontaminan pada sistem penyaringan bahan bakar. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "price": "POA",
  "cat": "fuel-filters",
  "tags": [
    "fuel filter",
    "fuel filtration",
    "sakura",
    "ship spareparts",
    "marine spareparts",
    "filter bahan bakar",
    "filter"
  ],
  "badge": "",
  "badgeLabel": "",
  "image": "",
  "emoji": "📦",
  "specs": [
    "Brand: SAKURA",
    "Filter type: Fuel Filter",
    "Compatibility: Confirm by equipment make and model",
    "Dimensions / micron rating: Confirm upon inquiry"
  ],
  "variants": [
    "F-1004",
    "F-1004.",
    "F-5701",
    "FC-1004",
    "FC-1022",
    "FC-29080",
    "FC-5716",
    "FC6203",
    "FC-6024"
  ]
},
  {
  "id": "tc-spareparts-0438",
  "name": "Fuel Filter Weichai - Filter Solar Weichai",
  "nameEN": "Fuel Filter Weichai",
  "nameID": "Filter Bahan Bakar Weichai",
  "short": "Filter Bahan Bakar Weichai dari Weichai digunakan untuk membantu menyaring kontaminan pada sistem penyaringan bahan bakar. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "descEN": "Fuel Filter Weichai by Weichai is designed for filtration in the fuel supply system. Filter selection should be matched to the equipment make and model, part number, and filter dimensions. SPC handles marine and industrial spare-parts enquiries in Kendari; contact our team to confirm compatibility and availability.",
  "descID": "Filter Bahan Bakar Weichai dari Weichai digunakan untuk membantu menyaring kontaminan pada sistem penyaringan bahan bakar. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "price": "POA",
  "cat": "fuel-filters",
  "tags": [
    "fuel filter",
    "fuel filtration",
    "weichai",
    "ship spareparts",
    "marine spareparts",
    "filter bahan bakar",
    "filter"
  ],
  "badge": "",
  "badgeLabel": "",
  "image": "",
  "emoji": "📦",
  "specs": [
    "Brand: WEICHAI",
    "Filter type: Fuel Filter",
    "Compatibility: Confirm by equipment make and model",
    "Dimensions / micron rating: Confirm upon inquiry"
  ],
  "variants": [
    "1000422384/1000816697",
    "1000422384/612600080934",
    "1000622860",
    "1000700908*",
    "1000700909*",
    "1001959132/620HP",
    "1002826713",
    "13020488*",
    "13022658",
    "612600080934"
  ]
},
  {
  "id": "tc-spareparts-0439",
  "name": "Hydraulic Filter Sakura - Filter Hidrolik Sakura",
  "nameEN": "Hydraulic Filter Sakura",
  "nameID": "Filter Hidrolik Sakura",
  "short": "Filter Hidrolik Sakura dari Sakura digunakan untuk membantu menyaring kontaminan pada sistem penyaringan oli hidrolik. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "descEN": "Hydraulic Filter Sakura by Sakura is designed for filtration in the hydraulic oil system. Filter selection should be matched to the equipment make and model, part number, and filter dimensions. SPC handles marine and industrial spare-parts enquiries in Kendari; contact our team to confirm compatibility and availability.",
  "descID": "Filter Hidrolik Sakura dari Sakura digunakan untuk membantu menyaring kontaminan pada sistem penyaringan oli hidrolik. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "price": "POA",
  "cat": "hydraulic-filters",
  "tags": [
    "hydraulic filter",
    "hydraulic filtration",
    "sakura",
    "ship spareparts",
    "marine spareparts",
    "filter hidrolik",
    "filter"
  ],
  "badge": "",
  "badgeLabel": "",
  "image": "",
  "emoji": "📦",
  "specs": [
    "Brand: SAKURA",
    "Filter type: Hydraulic Filter",
    "Compatibility: Confirm by equipment make and model",
    "Dimensions / micron rating: Confirm upon inquiry"
  ],
  "variants": [
    "HC-5801"
  ]
},
  {
  "id": "tc-spareparts-0440",
  "name": "Oil Filter Donaldson - Filter Oli Donaldson",
  "nameEN": "Oil Filter Donaldson",
  "nameID": "Filter Oli Donaldson",
  "short": "Filter Oli Donaldson dari Donaldson digunakan untuk membantu menyaring kontaminan pada sistem penyaringan oli pelumas mesin. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "descEN": "Oil Filter Donaldson by Donaldson is designed for filtration in the engine lubricating oil system. Filter selection should be matched to the equipment make and model, part number, and filter dimensions. SPC handles marine and industrial spare-parts enquiries in Kendari; contact our team to confirm compatibility and availability.",
  "descID": "Filter Oli Donaldson dari Donaldson digunakan untuk membantu menyaring kontaminan pada sistem penyaringan oli pelumas mesin. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "price": "POA",
  "cat": "oil-filters",
  "tags": [
    "oil filter",
    "oil filtration",
    "donaldson",
    "ship spareparts",
    "marine spareparts",
    "filter oli",
    "filter"
  ],
  "badge": "",
  "badgeLabel": "",
  "image": "",
  "emoji": "📦",
  "specs": [
    "Brand: DONALDSON",
    "Filter type: Oil Filter",
    "Compatibility: Confirm by equipment make and model",
    "Dimensions / micron rating: Confirm upon inquiry"
  ],
  "variants": [
    "J86-10240",
    "J86-10460",
    "J86-10611",
    "P55-0162",
    "P55-1348",
    "P55-3639",
    "P55-3771",
    "P55-4004",
    "P55-4005",
    "P55-4403",
    "P55-5680",
    "P55-6007",
    "P55-8616",
    "P82-7653",
    "P55-0520"
  ]
},
  {
  "id": "tc-spareparts-0441",
  "name": "Oil Filter Fleetguard - Filter Oli Fleetguard",
  "nameEN": "Oil Filter Fleetguard",
  "nameID": "Filter Oli Fleetguard",
  "short": "Filter Oli Fleetguard dari Fleetguard digunakan untuk membantu menyaring kontaminan pada sistem penyaringan oli pelumas mesin. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "descEN": "Oil Filter Fleetguard by Fleetguard is designed for filtration in the engine lubricating oil system. Filter selection should be matched to the equipment make and model, part number, and filter dimensions. SPC handles marine and industrial spare-parts enquiries in Kendari; contact our team to confirm compatibility and availability.",
  "descID": "Filter Oli Fleetguard dari Fleetguard digunakan untuk membantu menyaring kontaminan pada sistem penyaringan oli pelumas mesin. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "price": "POA",
  "cat": "oil-filters",
  "tags": [
    "oil filter",
    "oil filtration",
    "fleetguard",
    "ship spareparts",
    "marine spareparts",
    "filter oli",
    "filter"
  ],
  "badge": "",
  "badgeLabel": "",
  "image": "",
  "emoji": "📦",
  "specs": [
    "Brand: FLEETGUARD",
    "Filter type: Oil Filter",
    "Compatibility: Confirm by equipment make and model",
    "Dimensions / micron rating: Confirm upon inquiry"
  ],
  "variants": [
    "LF670",
    "LF777"
  ]
},
  {
  "id": "tc-spareparts-0442",
  "name": "Oil Filter Jimco - Filter Oli Jimco",
  "nameEN": "Oil Filter Jimco",
  "nameID": "Filter Oli Jimco",
  "short": "Filter Oli Jimco dari Jimco digunakan untuk membantu menyaring kontaminan pada sistem penyaringan oli pelumas mesin. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "descEN": "Oil Filter Jimco by Jimco is designed for filtration in the engine lubricating oil system. Filter selection should be matched to the equipment make and model, part number, and filter dimensions. SPC handles marine and industrial spare-parts enquiries in Kendari; contact our team to confirm compatibility and availability.",
  "descID": "Filter Oli Jimco dari Jimco digunakan untuk membantu menyaring kontaminan pada sistem penyaringan oli pelumas mesin. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "price": "POA",
  "cat": "oil-filters",
  "tags": [
    "oil filter",
    "oil filtration",
    "jimco",
    "ship spareparts",
    "marine spareparts",
    "filter oli",
    "filter"
  ],
  "badge": "",
  "badgeLabel": "",
  "image": "",
  "emoji": "📦",
  "specs": [
    "Brand: JIMCO",
    "Filter type: Oil Filter",
    "Compatibility: Confirm by equipment make and model",
    "Dimensions / micron rating: Confirm upon inquiry"
  ],
  "variants": [
    "JOC-11001",
    "JOC-13000",
    "JOC-16008",
    "JOC-88018",
    "JOE-88004-1"
  ]
},
  {
  "id": "tc-spareparts-0443",
  "name": "Oil Filter Sakura - Filter Oli Sakura",
  "nameEN": "Oil Filter Sakura",
  "nameID": "Filter Oli Sakura",
  "short": "Filter Oli Sakura dari Sakura digunakan untuk membantu menyaring kontaminan pada sistem penyaringan oli pelumas mesin. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "descEN": "Oil Filter Sakura by Sakura is designed for filtration in the engine lubricating oil system. Filter selection should be matched to the equipment make and model, part number, and filter dimensions. SPC handles marine and industrial spare-parts enquiries in Kendari; contact our team to confirm compatibility and availability.",
  "descID": "Filter Oli Sakura dari Sakura digunakan untuk membantu menyaring kontaminan pada sistem penyaringan oli pelumas mesin. Pemilihan filter perlu disesuaikan dengan merek dan tipe mesin, nomor part, serta ukuran filter. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk pengecekan kecocokan dan ketersediaan.",
  "price": "POA",
  "cat": "oil-filters",
  "tags": [
    "oil filter",
    "oil filtration",
    "sakura",
    "ship spareparts",
    "marine spareparts",
    "filter oli",
    "filter"
  ],
  "badge": "",
  "badgeLabel": "",
  "image": "",
  "emoji": "📦",
  "specs": [
    "Brand: SAKURA",
    "Filter type: Oil Filter",
    "Compatibility: Confirm by equipment make and model",
    "Dimensions / micron rating: Confirm upon inquiry"
  ],
  "variants": [
    "C-1003",
    "C-1005",
    "C-6204",
    "C-1002",
    "C-1004",
    "C-1006",
    "C-1007",
    "C-1011",
    "C-1012",
    "C-1208",
    "C-5704",
    "C-6601",
    "C1305",
    "O-1006",
    "0-1304",
    "C-10610"
  ]
},
  {
  "id": "spc-filter-group-air-sakura",
  "name": "Air Filter Sakura - Filter Udara Sakura",
  "nameEN": "Air Filter Sakura",
  "nameID": "Filter Udara Sakura",
  "short": "Filter Udara Sakura dari Sakura digunakan untuk penyaringan udara masuk. Pilih nomor part yang sesuai dan pastikan kecocokan dengan merek serta tipe peralatan. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk konfirmasi ketersediaan.",
  "descEN": "Air Filter Sakura by Sakura is designed for air intake filtration. Select the correct part number and confirm compatibility with your equipment make and model. SPC handles marine and industrial spare-parts enquiries in Kendari; contact our team to confirm availability.",
  "descID": "Filter Udara Sakura dari Sakura digunakan untuk penyaringan udara masuk. Pilih nomor part yang sesuai dan pastikan kecocokan dengan merek serta tipe peralatan. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk konfirmasi ketersediaan.",
  "price": "POA",
  "cat": "air-filters",
  "tags": [
    "air filter",
    "filter udara",
    "filter",
    "sakura",
    "marine spareparts",
    "ship spareparts",
    "batam",
    "kendari"
  ],
  "badge": "",
  "badgeLabel": "",
  "image": "",
  "emoji": "📦",
  "specs": [
    "Brand: SAKURA",
    "Filter type: Air Filter",
    "Compatibility: Confirm by equipment make and model",
    "Dimensions / micron rating: Confirm upon inquiry"
  ],
  "variants": [
    "A-1505",
    "AH-5501"
  ]
},
  {
  "id": "spc-filter-group-air-sure",
  "name": "Air Filter Sure - Filter Udara Sure",
  "nameEN": "Air Filter Sure",
  "nameID": "Filter Udara Sure",
  "short": "Filter Udara Sure dari Sure digunakan untuk penyaringan udara masuk. Pilih nomor part yang sesuai dan pastikan kecocokan dengan merek serta tipe peralatan. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk konfirmasi ketersediaan.",
  "descEN": "Air Filter Sure by Sure is designed for air intake filtration. Select the correct part number and confirm compatibility with your equipment make and model. SPC handles marine and industrial spare-parts enquiries in Kendari; contact our team to confirm availability.",
  "descID": "Filter Udara Sure dari Sure digunakan untuk penyaringan udara masuk. Pilih nomor part yang sesuai dan pastikan kecocokan dengan merek serta tipe peralatan. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk konfirmasi ketersediaan.",
  "price": "POA",
  "cat": "air-filters",
  "tags": [
    "air filter",
    "filter udara",
    "filter",
    "sure",
    "marine spareparts",
    "ship spareparts",
    "batam",
    "kendari"
  ],
  "badge": "",
  "badgeLabel": "",
  "image": "",
  "emoji": "📦",
  "specs": [
    "Brand: SURE",
    "Filter type: Air Filter",
    "Compatibility: Confirm by equipment make and model",
    "Dimensions / micron rating: Confirm upon inquiry"
  ],
  "variants": [
    "P16-5569 / SFH-5569"
  ]
},
  {
  "id": "spc-filter-group-element-racor",
  "name": "Filter Element Racor - Elemen Filter Racor",
  "nameEN": "Filter Element Racor",
  "nameID": "Elemen Filter Racor",
  "short": "Elemen Filter Racor dari Racor digunakan untuk penyaringan bahan bakar pada sistem Racor. Pilih nomor part yang sesuai dan pastikan kecocokan dengan merek serta tipe peralatan. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk konfirmasi ketersediaan.",
  "descEN": "Filter Element Racor by Racor is designed for filtration in Racor fuel filtration systems. Select the correct part number and confirm compatibility with your equipment make and model. SPC handles marine and industrial spare-parts enquiries in Kendari; contact our team to confirm availability.",
  "descID": "Elemen Filter Racor dari Racor digunakan untuk penyaringan bahan bakar pada sistem Racor. Pilih nomor part yang sesuai dan pastikan kecocokan dengan merek serta tipe peralatan. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk konfirmasi ketersediaan.",
  "price": "POA",
  "cat": "filter-elements",
  "tags": [
    "filter element",
    "elemen filter",
    "filter",
    "racor",
    "marine spareparts",
    "ship spareparts",
    "batam",
    "kendari"
  ],
  "badge": "",
  "badgeLabel": "",
  "image": "",
  "emoji": "📦",
  "specs": [
    "Brand: RACOR",
    "Filter type: Filter Element",
    "Compatibility: Confirm by equipment make and model",
    "Dimensions / micron rating: Confirm upon inquiry"
  ],
  "variants": [
    "2020-PM (30 MIC)",
    "2040-PM (30 MIC)"
  ]
},
  {
  "id": "spc-filter-group-fuel-fleetguard",
  "name": "Fuel Filter Fleetguard - Filter Bahan Bakar Fleetguard",
  "nameEN": "Fuel Filter Fleetguard",
  "nameID": "Filter Bahan Bakar Fleetguard",
  "short": "Filter Bahan Bakar Fleetguard dari Fleetguard digunakan untuk penyaringan bahan bakar. Pilih nomor part yang sesuai dan pastikan kecocokan dengan merek serta tipe peralatan. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk konfirmasi ketersediaan.",
  "descEN": "Fuel Filter Fleetguard by Fleetguard is designed for fuel filtration. Select the correct part number and confirm compatibility with your equipment make and model. SPC handles marine and industrial spare-parts enquiries in Kendari; contact our team to confirm availability.",
  "descID": "Filter Bahan Bakar Fleetguard dari Fleetguard digunakan untuk penyaringan bahan bakar. Pilih nomor part yang sesuai dan pastikan kecocokan dengan merek serta tipe peralatan. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk konfirmasi ketersediaan.",
  "price": "POA",
  "cat": "fuel-filters",
  "tags": [
    "fuel filter",
    "filter bahan bakar",
    "filter",
    "fleetguard",
    "marine spareparts",
    "ship spareparts",
    "batam",
    "kendari"
  ],
  "badge": "",
  "badgeLabel": "",
  "image": "",
  "emoji": "📦",
  "specs": [
    "Brand: FLEETGUARD",
    "Filter type: Fuel Filter",
    "Compatibility: Confirm by equipment make and model",
    "Dimensions / micron rating: Confirm upon inquiry"
  ],
  "variants": [
    "FS19624",
    "FS20019*",
    "ME S00031285+02"
  ]
},
  {
  "id": "spc-filter-group-fuel-kwk",
  "name": "Fuel Filter KWK - Filter Bahan Bakar KWK",
  "nameEN": "Fuel Filter KWK",
  "nameID": "Filter Bahan Bakar KWK",
  "short": "Filter Bahan Bakar KWK dari KWK digunakan untuk penyaringan bahan bakar. Pilih nomor part yang sesuai dan pastikan kecocokan dengan merek serta tipe peralatan. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk konfirmasi ketersediaan.",
  "descEN": "Fuel Filter KWK by KWK is designed for fuel filtration. Select the correct part number and confirm compatibility with your equipment make and model. SPC handles marine and industrial spare-parts enquiries in Kendari; contact our team to confirm availability.",
  "descID": "Filter Bahan Bakar KWK dari KWK digunakan untuk penyaringan bahan bakar. Pilih nomor part yang sesuai dan pastikan kecocokan dengan merek serta tipe peralatan. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk konfirmasi ketersediaan.",
  "price": "POA",
  "cat": "fuel-filters",
  "tags": [
    "fuel filter",
    "filter bahan bakar",
    "filter",
    "kwk",
    "marine spareparts",
    "ship spareparts",
    "batam",
    "kendari"
  ],
  "badge": "",
  "badgeLabel": "",
  "image": "",
  "emoji": "📦",
  "specs": [
    "Brand: KWK",
    "Filter type: Fuel Filter",
    "Compatibility: Confirm by equipment make and model",
    "Dimensions / micron rating: Confirm upon inquiry"
  ],
  "variants": [
    "CX-0710B4"
  ]
},
  {
  "id": "spc-filter-group-fuel-sure",
  "name": "Fuel Filter Sure - Filter Bahan Bakar Sure",
  "nameEN": "Fuel Filter Sure",
  "nameID": "Filter Bahan Bakar Sure",
  "short": "Filter Bahan Bakar Sure dari Sure digunakan untuk penyaringan bahan bakar. Pilih nomor part yang sesuai dan pastikan kecocokan dengan merek serta tipe peralatan. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk konfirmasi ketersediaan.",
  "descEN": "Fuel Filter Sure by Sure is designed for fuel filtration. Select the correct part number and confirm compatibility with your equipment make and model. SPC handles marine and industrial spare-parts enquiries in Kendari; contact our team to confirm availability.",
  "descID": "Filter Bahan Bakar Sure dari Sure digunakan untuk penyaringan bahan bakar. Pilih nomor part yang sesuai dan pastikan kecocokan dengan merek serta tipe peralatan. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk konfirmasi ketersediaan.",
  "price": "POA",
  "cat": "fuel-filters",
  "tags": [
    "fuel filter",
    "filter bahan bakar",
    "filter",
    "sure",
    "marine spareparts",
    "ship spareparts",
    "batam",
    "kendari"
  ],
  "badge": "",
  "badgeLabel": "",
  "image": "",
  "emoji": "📦",
  "specs": [
    "Brand: SURE",
    "Filter type: Fuel Filter",
    "Compatibility: Confirm by equipment make and model",
    "Dimensions / micron rating: Confirm upon inquiry"
  ],
  "variants": [
    "SFR1212FW"
  ]
},
  {
  "id": "spc-filter-group-oil-kwk",
  "name": "Oil Filter KWK - Filter Oli KWK",
  "nameEN": "Oil Filter KWK",
  "nameID": "Filter Oli KWK",
  "short": "Filter Oli KWK dari KWK digunakan untuk penyaringan oli mesin. Pilih nomor part yang sesuai dan pastikan kecocokan dengan merek serta tipe peralatan. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk konfirmasi ketersediaan.",
  "descEN": "Oil Filter KWK by KWK is designed for engine oil filtration. Select the correct part number and confirm compatibility with your equipment make and model. SPC handles marine and industrial spare-parts enquiries in Kendari; contact our team to confirm availability.",
  "descID": "Filter Oli KWK dari KWK digunakan untuk penyaringan oli mesin. Pilih nomor part yang sesuai dan pastikan kecocokan dengan merek serta tipe peralatan. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk konfirmasi ketersediaan.",
  "price": "POA",
  "cat": "oil-filters",
  "tags": [
    "oil filter",
    "filter oli",
    "filter",
    "kwk",
    "marine spareparts",
    "ship spareparts",
    "batam",
    "kendari"
  ],
  "badge": "",
  "badgeLabel": "",
  "image": "",
  "emoji": "📦",
  "specs": [
    "Brand: KWK",
    "Filter type: Oil Filter",
    "Compatibility: Confirm by equipment make and model",
    "Dimensions / micron rating: Confirm upon inquiry"
  ],
  "variants": [
    "JX1008L"
  ]
},
  {
  "id": "spc-filter-group-oil-weichai",
  "name": "Oil Filter Weichai - Filter Oli Weichai",
  "nameEN": "Oil Filter Weichai",
  "nameID": "Filter Oli Weichai",
  "short": "Filter Oli Weichai dari Weichai digunakan untuk penyaringan oli mesin. Pilih nomor part yang sesuai dan pastikan kecocokan dengan merek serta tipe peralatan. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk konfirmasi ketersediaan.",
  "descEN": "Oil Filter Weichai by Weichai is designed for engine oil filtration. Select the correct part number and confirm compatibility with your equipment make and model. SPC handles marine and industrial spare-parts enquiries in Kendari; contact our team to confirm availability.",
  "descID": "Filter Oli Weichai dari Weichai digunakan untuk penyaringan oli mesin. Pilih nomor part yang sesuai dan pastikan kecocokan dengan merek serta tipe peralatan. SPC melayani permintaan sparepart kapal dan industri di Kendari; hubungi tim kami untuk konfirmasi ketersediaan.",
  "price": "POA",
  "cat": "oil-filters",
  "tags": [
    "oil filter",
    "filter oli",
    "filter",
    "weichai",
    "marine spareparts",
    "ship spareparts",
    "batam",
    "kendari"
  ],
  "badge": "",
  "badgeLabel": "",
  "image": "",
  "emoji": "📦",
  "specs": [
    "Brand: WEICHAI",
    "Filter type: Oil Filter",
    "Compatibility: Confirm by equipment make and model",
    "Dimensions / micron rating: Confirm upon inquiry"
  ],
  "variants": [
    "1000736513",
    "1000736512 (W4/6 DEUTZ 226B)",
    "WP2.3/2.1-1000697807/1001807030A",
    "1001807030A",
    "1001807030"
  ]
},
  {
    "id": "spc-icom-ic-m25-vhf-radio",
    "name": "Icom IC-M25 Marine VHF Radio - HT Kapal",
    "nameEN": "Icom IC-M25 Marine VHF Radio",
    "nameID": "Radio VHF Marine Icom IC-M25 - HT Kapal",
    "cat": "marine-vhf-radios",
    "slug": "icom-ic-m25-marine-vhf-radio-ht-kapal",
    "brand": "Icom",
    "model": "IC-M25",
    "short": "Radio genggam VHF marine Icom IC-M25 untuk komunikasi kapal dan aktivitas maritim. Model ini memiliki fitur Float'n Flash dan ketahanan air IPX7; versi dan ketersediaan perlu dikonfirmasi. SPC melayani permintaan di Kendari.",
    "descEN": "Icom IC-M25 handheld marine VHF transceiver for vessel and marine communications. The model features Float'n Flash and IPX7 waterproof protection. Confirm the exact version and availability before ordering.",
    "descID": "Radio genggam VHF marine Icom IC-M25 untuk komunikasi kapal dan aktivitas maritim. Model ini memiliki fitur Float'n Flash dan ketahanan air IPX7; versi dan ketersediaan perlu dikonfirmasi. SPC melayani permintaan di Kendari.",
    "price": "POA",
    "tags": [
      "Icom",
      "icom ic-m25 marine vhf radio",
      "radio vhf marine icom ic-m25 - ht kapal",
      "marine supply",
      "industrial supply"
    ],
    "badge": "",
    "badgeLabel": "",
    "image": "",
    "emoji": "📦",
    "specs": [
      "Model: Icom IC-M25",
      "Type: Handheld marine VHF transceiver",
      "Features: Float'n Flash; IPX7 waterproof protection",
      "Availability / version: Confirm upon inquiry"
    ]
  },
  {
    "id": "spc-icom-ic-m37-vhf-radio",
    "name": "Icom IC-M37 Marine VHF Radio - HT Kapal",
    "nameEN": "Icom IC-M37 Marine VHF Radio",
    "nameID": "Radio VHF Marine Icom IC-M37 - HT Kapal",
    "cat": "marine-vhf-radios",
    "slug": "icom-ic-m37-marine-vhf-radio-ht-kapal",
    "brand": "Icom",
    "model": "IC-M37",
    "short": "Radio genggam VHF marine Icom IC-M37 untuk komunikasi kapal dan aktivitas maritim. Spesifikasi model mencakup daya pancar hingga 6 W, fitur Float'n Flash, dan perlindungan IP57. Ketersediaan dikonfirmasi saat inquiry di Kendari.",
    "descEN": "Icom IC-M37 handheld marine VHF transceiver for vessel and marine communications. Model specifications include up to 6 W transmit power, Float'n Flash, and IP57 dust-tight and waterproof protection. Confirm availability before ordering.",
    "descID": "Radio genggam VHF marine Icom IC-M37 untuk komunikasi kapal dan aktivitas maritim. Spesifikasi model mencakup daya pancar hingga 6 W, fitur Float'n Flash, dan perlindungan IP57. Ketersediaan dikonfirmasi saat inquiry di Kendari.",
    "price": "POA",
    "tags": [
      "Icom",
      "icom ic-m37 marine vhf radio",
      "radio vhf marine icom ic-m37 - ht kapal",
      "marine supply",
      "industrial supply"
    ],
    "badge": "",
    "badgeLabel": "",
    "image": "",
    "emoji": "📦",
    "specs": [
      "Model: Icom IC-M37",
      "Type: Handheld marine VHF transceiver",
      "Transmit power: 6 W / 1 W",
      "Protection: IP57; Float'n Flash",
      "Availability: Confirm upon inquiry"
    ]
  },
  {
    "id": "spc-icom-ic-v80-vhf-radio",
    "name": "Icom IC-V80 VHF Handheld Radio - HT",
    "nameEN": "Icom IC-V80 VHF Handheld Transceiver",
    "nameID": "Handy Talky VHF Icom IC-V80",
    "cat": "navigation-communication",
    "slug": "icom-ic-v80-vhf-handheld-radio-ht",
    "brand": "Icom",
    "model": "IC-V80",
    "short": "Handy talky VHF FM Icom IC-V80 untuk komunikasi radio dua arah. Model ini merupakan radio VHF FM handheld, bukan radio marine VHF IC-M series; frekuensi, versi, kondisi unit, dan kompatibilitas harus dikonfirmasi sebelum pemesanan. SPC melayani inquiry di Kendari.",
    "descEN": "Icom IC-V80 VHF FM handheld transceiver for two-way radio communication. This is a VHF FM handheld model, not an IC-M series marine VHF radio. Confirm frequency version, unit condition, and compatibility before ordering.",
    "descID": "Handy talky VHF FM Icom IC-V80 untuk komunikasi radio dua arah. Model ini merupakan radio VHF FM handheld, bukan radio marine VHF IC-M series; frekuensi, versi, kondisi unit, dan kompatibilitas harus dikonfirmasi sebelum pemesanan. SPC melayani inquiry di Kendari.",
    "price": "POA",
    "tags": [
      "Icom",
      "icom ic-v80 vhf handheld transceiver",
      "handy talky vhf icom ic-v80",
      "marine supply",
      "industrial supply"
    ],
    "badge": "",
    "badgeLabel": "",
    "image": "",
    "emoji": "📦",
    "specs": [
      "Model: Icom IC-V80",
      "Type: VHF FM handheld transceiver",
      "Output power: Up to 5.5 W (model specification)",
      "Protection: IP54",
      "Frequency version / unit condition: Confirm upon inquiry"
    ]
  },
  {
    "id": "spc-safety-helmet",
    "name": "Safety Helmet - Helm Safety",
    "nameEN": "Safety Helmet",
    "nameID": "Helm Safety",
    "cat": "personal-protective-equipment",
    "slug": "safety-helmet-helm-pelindung-kepala",
    "short": "Helm safety untuk membantu melindungi kepala pekerja di area proyek, galangan kapal, pergudangan, dan lingkungan industri. Tipe, material, warna, serta standar produk dapat disesuaikan dengan kebutuhan. Tersedia melalui inquiry SPC Kendari.",
    "descEN": "Safety helmet for head protection in project sites, shipyards, warehouses, and industrial workplaces. Helmet type, material, colour, and applicable standards should be confirmed against the required specification.",
    "descID": "Helm safety untuk membantu melindungi kepala pekerja di area proyek, galangan kapal, pergudangan, dan lingkungan industri. Tipe, material, warna, serta standar produk dapat disesuaikan dengan kebutuhan. Tersedia melalui inquiry SPC Kendari.",
    "price": "POA",
    "tags": [
      "safety",
      "safety helmet",
      "helm safety",
      "marine supply",
      "industrial supply"
    ],
    "badge": "",
    "badgeLabel": "",
    "image": "",
    "emoji": "📦",
    "specs": [
      "Product: Industrial safety helmet",
      "Material / colour / size: Confirm upon inquiry",
      "Applicable safety standard: Confirm product specification"
    ]
  },
  {
    "id": "spc-marine-spotlight",
    "name": "Marine Spotlight - Lampu Sorot",
    "nameEN": "Marine Spotlight",
    "nameID": "Lampu Sorot Kapal",
    "cat": "marine-lights",
    "slug": "marine-spotlight-lampu-sorot",
    "short": "Lampu sorot untuk kebutuhan pencahayaan area kerja dan operasional kapal. Pilihan daya, tegangan, tipe pemasangan, dan tingkat perlindungan perlu disesuaikan dengan lokasi penggunaan. Hubungi SPC Kendari untuk konfirmasi spesifikasi.",
    "descEN": "Spotlight for vessel operations and work-area illumination. Wattage, voltage, mounting type, and ingress protection should be selected according to the installation environment.",
    "descID": "Lampu sorot untuk kebutuhan pencahayaan area kerja dan operasional kapal. Pilihan daya, tegangan, tipe pemasangan, dan tingkat perlindungan perlu disesuaikan dengan lokasi penggunaan. Hubungi SPC Kendari untuk konfirmasi spesifikasi.",
    "price": "POA",
    "tags": [
      "safety",
      "marine spotlight",
      "lampu sorot kapal",
      "marine supply",
      "industrial supply"
    ],
    "badge": "",
    "badgeLabel": "",
    "image": "",
    "emoji": "📦",
    "specs": [
      "Product: Spotlight / searchlight",
      "Wattage and voltage: Confirm upon inquiry",
      "Mounting type and protection rating: Confirm upon inquiry"
    ]
  },
  {
    "id": "spc-osram-lamp",
    "name": "Osram Lamp - Lampu Osram",
    "nameEN": "Osram Lamp",
    "nameID": "Lampu Osram",
    "cat": "marine-lights",
    "slug": "osram-lamp-lampu-osram",
    "short": "Lampu Osram untuk kebutuhan pencahayaan kapal, fasilitas, maupun area kerja sesuai tipe produk yang dibutuhkan. Jenis lampu, daya, tegangan, fitting, dan kode produk perlu dikonfirmasi sebelum pemesanan. Hubungi SPC Kendari.",
    "descEN": "Osram lighting products for vessel, facility, and work-area applications, subject to the required lamp type. Confirm lamp type, wattage, voltage, fitting, and product code before ordering.",
    "descID": "Lampu Osram untuk kebutuhan pencahayaan kapal, fasilitas, maupun area kerja sesuai tipe produk yang dibutuhkan. Jenis lampu, daya, tegangan, fitting, dan kode produk perlu dikonfirmasi sebelum pemesanan. Hubungi SPC Kendari.",
    "price": "POA",
    "tags": [
      "safety",
      "osram lamp",
      "lampu osram",
      "marine supply",
      "industrial supply"
    ],
    "badge": "",
    "badgeLabel": "",
    "image": "",
    "emoji": "📦",
    "specs": [
      "Brand: Osram",
      "Lamp type / product code: Confirm upon inquiry",
      "Wattage, voltage and fitting: Confirm upon inquiry"
    ]
  },
  {
    "id": "ff-smk-0203",
    "name": "Smoke Detector - Detektor Asap",
    "nameEN": "Smoke Detector",
    "nameID": "Detektor Asap",
    "short": "Smoke detector untuk mendeteksi asap sebagai indikasi awal kebakaran dan mendukung sistem keselamatan di kapal, gedung, maupun area kerja. Jenis sensor, sumber daya, dan standar perangkat perlu dikonfirmasi sesuai kebutuhan. Tersedia melalui inquiry SPC Kendari.",
    "descEN": "Smoke detector designed to identify smoke as an early indication of fire and support fire-safety systems on vessels, buildings, and workplaces. Confirm sensor type, power supply, and applicable device standard according to the installation requirements.",
    "descID": "Smoke detector untuk mendeteksi asap sebagai indikasi awal kebakaran dan mendukung sistem keselamatan di kapal, gedung, maupun area kerja. Jenis sensor, sumber daya, dan standar perangkat perlu dikonfirmasi sesuai kebutuhan. Tersedia melalui inquiry SPC Kendari.",
    "price": "POA",
    "cat": "fire-fighting-equipment",
    "tags": [
      "smoke detector",
      "fire safety",
      "fire fighting equipment",
      "detektor asap"
    ],
    "badge": "",
    "badgeLabel": "",
    "image": "",
    "emoji": "📦",
    "specs": [
      "Product: Smoke detector",
      "Sensor type / power supply: Confirm upon inquiry",
      "Installation and applicable standard: Confirm product specification"
    ]
  },
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
];

/* ── Helpers ──────────────────────────────────────────────── */

/* Returns the product description in the currently active language.
   Reads the same localStorage key used by js/lang/i18n.js (spc_lang),
   so it stays in sync with the EN/ID lang switcher. */
function getLocalizedDesc(p) {
  // Uses the same safe lang source as js/lang/i18n.js (falls back in
  // memory if localStorage is blocked, e.g. file:// or private browsing).
  const lang = (typeof window.getCurrentLang === 'function') ? window.getCurrentLang() : 'en';
  if (lang === 'id') return p.descID || p.descEN || '';
  return p.descEN || p.descID || '';
}

function getProductById(id) {
  return PRODUCTS.find(p => p.id === id) || null;
}

function getProductsByCategory(cat) {
  if (!cat || cat === 'all') return PRODUCTS;
  return PRODUCTS.filter(p => p.cat === cat || p.tags.includes(cat));
}

function searchProducts(query) {
  const q = String(query || '').toLocaleLowerCase().trim();
  if (!q) return PRODUCTS;
  return PRODUCTS.filter(p => [p.id,p.name,p.nameEN,p.nameID,p.short,p.descEN,p.descID,p.cat,...(p.tags||[]),...(p.specs||[])]
    .filter(Boolean).join(' ').toLocaleLowerCase().includes(q));
}

/* Category metadata — hierarchical */
const CATEGORIES = [
  { id: 'all', label: 'All Products', icon: '🗂️', parent: null },

  /* 1 ── Marine Products */
  { id: 'marine-products',                      label: 'Marine Products',                       icon: '⚓',  parent: null },
  { id: 'anchor-chains-shackles',               label: 'Anchor, Chains & Shackles',             icon: null, parent: 'marine-products' },
  { id: 'ship-spareparts',                      label: 'Ship Spareparts',                       icon: null, parent: 'marine-products' },
  { id: 'marine-equipment',                     label: 'Marine Equipment',                      icon: null, parent: 'marine-products' },
  { id: 'marine-lubricants-chemicals',          label: 'Marine Lubricants & Chemicals',         icon: null, parent: 'marine-products' },
  { id: 'marine-ropes-mooring',                 label: 'Marine Ropes & Mooring Equipment',      icon: null, parent: 'marine-products' },
  { id: 'navigation-lights',                    label: 'Navigation Lights',                     icon: null, parent: 'marine-products' },
  { id: 'navigation-communication',             label: 'Navigation & Communication',            icon: null, parent: 'marine-products' },

  /* 2 ── Safety & PPE */
  { id: 'safety-ppe',                           label: 'Safety & PPE',                          icon: '🛡️', parent: null },
  { id: 'life-saving-survival',                 label: 'Life Saving and Survival Equipment',    icon: null, parent: 'safety-ppe' },
  { id: 'fire-fighting-equipment',              label: 'Fire Fighting Equipment',               icon: null, parent: 'safety-ppe' },
  { id: 'personal-protective-equipment',        label: 'Personal Protective Equipment (PPE)',   icon: null, parent: 'safety-ppe' },
  { id: 'emergency-equipment',                  label: 'Emergency Equipment',                   icon: null, parent: 'safety-ppe' },
  { id: 'gas-detectors',                        label: 'Gas Detectors',                         icon: null, parent: 'safety-ppe' },

  /* 3 ── Lifting & Rigging */
  { id: 'lifting-rigging',                      label: 'Lifting & Rigging Equipment',           icon: '⛓️', parent: null },
  { id: 'wire-ropes',                           label: 'Wire Ropes',                            icon: null, parent: 'lifting-rigging' },
  { id: 'lifting-accessories',                  label: 'Lifting Accessories',                   icon: null, parent: 'lifting-rigging' },
  { id: 'chain-slings',                         label: 'Chain Slings',                          icon: null, parent: 'lifting-rigging' },
  { id: 'shackles-hooks-turnbuckles',           label: 'Shackles, Hooks & Turnbuckles',         icon: null, parent: 'lifting-rigging' },


  /* 4 ── Welding Products */
  { id: 'welding-products',                     label: 'Welding Products',                      icon: '⚙️', parent: null },
  { id: 'welding-safety-equipment',             label: 'Welding Safety Equipment',              icon: null, parent: 'welding-products' },
  { id: 'welding-electrodes',                   label: 'Welding Electrodes',                    icon: null, parent: 'welding-products' },
  { id: 'welding-machines',                     label: 'Welding Machines',                      icon: null, parent: 'welding-products' },
  { id: 'welding-torches-accessories',          label: 'Welding Torches & Accessories',         icon: null, parent: 'welding-products' },

  
  /* 5 ── Safety Industrial Tools & Equipment */
  { id: 'industrial-tools',                     label: 'Industrial Tools & Equipment',          icon: '🔧', parent: null },
  { id: 'sandblasting-machine',                 label: 'Sandblasting machine',                  icon: null, parent: 'industrial-tools' },
  { id: 'sandblasting-tools',                   label: 'Sandblasting Equipment & Material',     icon: null, parent: 'industrial-tools' },


  /* 6 ── Pipes, Fittings & Steel */
  { id: 'pipes-fittings-steel',                 label: 'Pipes, Fittings & Steel',               icon: '🔩', parent: null },
  { id: 'valves',                               label: 'Valves',                                icon: null, parent: 'pipes-fittings-steel' },


  /* 7 ── Electrical & Hardware */
  { id: 'electrical-hardware',                  label: 'Electrical & Hardware',                 icon: '🔌', parent: null },
  { id: 'marine-lights',                        label: 'Marine Lights',                         icon: null, parent: 'electrical-hardware' },
  { id: 'electrical-cables-accessories',        label: 'Electrical Cables & Accessories',       icon: null, parent: 'electrical-hardware' },

  /* 8 ── Dedicated product groups */
  { id: 'zinc-anodes', label: 'Zinc Anodes & Marine Corrosion Protection', icon: null, parent: 'marine-products' },
  { id: 'nautical-charts', label: 'Nautical Charts & Marine Maps', icon: null, parent: 'marine-products' },
  { id: 'marine-vhf-radios', label: 'Marine VHF Radios & Handheld Communication', icon: null, parent: 'marine-products' },
  { id: 'ship-logbooks', label: 'Ship Logbooks & Vessel Records', icon: null, parent: 'marine-products' },
  { id: 'safety-coveralls-wearpacks', label: 'Safety Coveralls & Wearpacks', icon: null, parent: 'safety-ppe' },
  /* Dedicated filter catalog */
  { id: 'filters-elements', label: 'Filters & Elements', icon: '🧰', parent: 'marine-products' },
  { id: 'air-filters', label: 'Air Filters', icon: null, parent: 'filters-elements' },
  { id: 'fuel-filters', label: 'Fuel Filters', icon: null, parent: 'filters-elements' },
  { id: 'oil-filters', label: 'Oil Filters', icon: null, parent: 'filters-elements' },
  { id: 'hydraulic-filters', label: 'Hydraulic Filters', icon: null, parent: 'filters-elements' },
  { id: 'filter-elements', label: 'Filter Elements', icon: null, parent: 'filters-elements' },
];
// Generated SEO slug map. Product records remain the source of truth.
const PRODUCT_SLUGS = {"tc-anchor-0408":"chain-galvanis-rantai-galvanis","tc-anchor-0409":"anchor-jangkar","tc-anchor-0410":"anchor-swivel-swivel-jangkar","tc-anchor-0411":"anchor-chains-rantai-jangkar","tc-anchor-0412":"windlass-anchor-mesin-derek-jangkar","tc-anchor-0413":"pneumatic-quick-release-kait-penarik-lepas-cepat","tc-anchor-0414":"anchor-shackle-segel-jangkar-kapal","tc-anchor-0415":"kenter-shackle-alat-sambung-rantai","tc-anchor-0416":"segel-dapra-kapal","tc-spareparts-0424":"submersible-pump-pompa-celup","tc-spareparts-0425":"o-ring-kit","tc-spareparts-0426":"munual-pump-pompa-manual","tc-spareparts-0427":"aki-accu-genset-kapal-marine-battery","tc-spareparts-0428":"filter-donaldson","tc-spareparts-0429":"filter-sakura","tc-spareparts-0430":"filter-weichai","tc-spareparts-0431":"filter-jimco","tc-spareparts-0432":"filter-fleetguard","mrn-equ-0101":"barge-tarpaulin-a3-terpal-kapal","mrn-equ-0102":"barge-tarpaulin-a5-terpal-kapal","mrn-equ-0103":"zinc-anode","mrn-oil-0101":"pertamina-oil-sae-40","mrn-oil-0102":"pertamina-oil-turalik-v48","mrn-oil-0103":"pertamina-oil-turalik-43","mrn-oil-0104":"pertamina-meditran-oil-sae-10w","mrn-oil-0105":"pertamina-meditran-oil-sae-30","mrn-oil-0106":"pertamina-turalik-52","mrn-gre-0107":"grease-chassis-force","mrn-gre-0108":"grease-lithium-force","mrn-for-0109":"force-super-duty-sae-40w-cf","mrn-for-0110":"force-turbo-duty-8000-sae-15w-40-cf-4-sh","mrn-for-0111":"force-turbo-10-000-sae-15w-40-api-ci-4","mrn-for-0112":"oil-force-asus-hydraulic-aw-iso-vg-46","mrn-for-0113":"oil-force-asus-hydraulic-aw-iso-vg-68","rop-mor-0201":"pp-rope-monofilament-tali-polypropyline","rop-mor-0202":"heaving-line-tali-buangan","nav-lam-0451":"lampu-navigasi-bay-15d-24v-40w-navigation-lamp","nav-lam-0452":"lampu-navigasi-bulb-p28s-24v-40w-navigation-bulb","nav-lam-0453":"lampu-navigasi-e27-24v-40w-navigation-lamp","nav-lam-0454":"lampu-navigasi-p28s-220v-65w-navigation-lamp","nav-lam-0455":"lampu-navigasi-p28s-24v-40w-navigation-lamp","nav-lam-0456":"lampu-navigasi-p28s-24v-60w-navigation-lamp","nav-com-0101":"gps-navigator-furuno","nav-com-0102":"automatic-identification-system-ais","nav-com-0103":"fish-finder-navigation","tc-lse-0401":"life-jacket-survival","tc-lse-0402":"life-jacket-working","tc-lse-0403":"life-jacket-automatic-inflatable-150n","tc-lse-0404":"pelampung-life-jacket-workvest","tc-lse-0405":"jaket-pelampung-life-jacket-dfy-ii","ff-fbl-0193":"fire-blanket","ff-fbl-0194":"fire-blanket-fiberglass-1mm","ff-ext-0195":"fire-exthinguisher-apar","ff-ext-0196":"fire-extinguisher-co2-7kg-apar","ff-ext-0197":"fire-extinguisher-foam-trolley-50l","ff-fhs-0198":"fire-hose-10-bar-65mm-x-30m","ff-fhs-0199":"fire-hose-box-single","ff-fhs-0200":"fire-hose-canvas-10-bar-50mm-x-20m-hose-coupling-nakajima-50mm","ff-fhs-0201":"fire-hose-canvas-white-10-bar","ppe-emf-0179":"ear-muff-kuning","ppe-emf-0180":"earplug","sft-sos-0101":"smoke-signal-man-over-board-sinyal-asap-mob","sft-sos-0102":"epirb-emergency-position-indicating-radio-beacon","lft-wre-0101":"wire-rope-tali-baja","lft-swv-0745":"swivel-hook","lft-clk-0150":"connecting-link-clk-26-21-2t","lft-chb-0124":"chain-block","tc-welding-0415":"welding-machine-mesin-las","tc-welding-0418":"welding-cable-kabel-las","tc-welding-0416":"cutting-torch","tc-welding-0420":"chipping-hammer-palu-las","tc-welding-0421":"wire-brush-sikat-kawat","tc-welding-0417":"welding-electrode-elektroda-las","tc-welding-0419":"welding-helmet-helm-las","tc-welding-0422":"welding-gloves-sarung-tangan-las","tc-welding-0423":"welding-sleeve-pelindung-lengan","ind-bls-2101":"pot-blasting","ind-pai-2201":"blasting-paint-hose","ind-pai-2202":"steel-grit-abrasive-pasir-sandblasting","tc-valve-85001":"gate-valve-bronze","tc-valve-85002":"sdnr-valve-bronze","tc-valve-85003":"gate-valve-cast-iron","tc-valve-85004":"quick-closing-valve-bronze","tc-valve-85005":"check-valve","tc-valve-85006":"gate-valve-cast-steel","tc-valve-85007":"butterfly-type-lever-handle","tc-valve-85008":"butterfly-type-wafer-gear","tc-valve-85009":"air-vent-head-flame","tc-valve-85010":"sounding-plug-flush","tc-valve-85011":"aluminium-fuel-tank-filler-cap","tc-valve-85012":"rotary-hand-pump","tc-electrical-15001":"pendant-light-ccd6-lampu-gantung","tc-electrical-15002":"pendant-light-ds7-lampu-gantung","tc-electrical-15003":"pendant-light-wb-lampu-gantung","elc-kbl-0396":"kabel-marine-2-x-1-5mm-marine-cable","elc-kbl-0398":"kabel-marine-4-x-1-5mm-marine-cable","spc-wearpack-reflective":"safety-coverall-wearpack-reflective","spc-icom-ic-m36-vhf-radio":"icom-ic-m36-marine-vhf-radio-ht-kapal","spc-nautical-chart":"nautical-chart-peta-laut","spc-ship-logbook":"logbook-buku-harian-kapal-deck-engine","tc-spareparts-0433":"air-filter-donaldson-filter-udara-donaldson","tc-spareparts-0434":"air-filter-jimco-filter-udara-jimco","tc-spareparts-0435":"fuel-filter-donaldson-filter-solar-donaldson","tc-spareparts-0436":"fuel-filter-jimco-filter-solar-jimco","tc-spareparts-0437":"fuel-filter-sakura-filter-solar-sakura","tc-spareparts-0438":"fuel-filter-weichai-filter-solar-weichai","tc-spareparts-0439":"hydraulic-filter-sakura-filter-hidrolik-sakura","tc-spareparts-0440":"oil-filter-donaldson-filter-oli-donaldson","tc-spareparts-0441":"oil-filter-fleetguard-filter-oli-fleetguard","tc-spareparts-0442":"oil-filter-jimco-filter-oli-jimco","tc-spareparts-0443":"oil-filter-sakura-filter-oli-sakura","spc-icom-ic-m25-vhf-radio":"icom-ic-m25-marine-vhf-radio-ht-kapal","spc-icom-ic-m37-vhf-radio":"icom-ic-m37-marine-vhf-radio-ht-kapal","spc-icom-ic-v80-vhf-radio":"icom-ic-v80-vhf-handheld-radio-ht","spc-safety-helmet":"safety-helmet-helm-pelindung-kepala","spc-marine-spotlight":"marine-spotlight-lampu-sorot","spc-osram-lamp":"osram-lamp-lampu-osram","ff-smk-0203":"smoke-detector-kendari","spc-filter-group-air-sakura":"air-filter-sakura-filter-udara-sakura","spc-filter-group-air-sure":"air-filter-sure-filter-udara-sure","spc-filter-group-element-racor":"filter-element-racor-elemen-filter-racor","spc-filter-group-fuel-fleetguard":"fuel-filter-fleetguard-filter-bahan-bakar-fleetguard","spc-filter-group-fuel-kwk":"fuel-filter-kwk-filter-bahan-bakar-kwk","spc-filter-group-fuel-sure":"fuel-filter-sure-filter-bahan-bakar-sure","spc-filter-group-oil-kwk":"oil-filter-kwk-filter-oli-kwk","spc-filter-group-oil-weichai":"oil-filter-weichai-filter-oli-weichai"};
function getProductSlug(product) { const id = typeof product === 'string' ? product : product && product.id; return PRODUCT_SLUGS[id] || id || ''; }
function getProductBySlug(slug) { return PRODUCTS.find(p => getProductSlug(p) === slug) || null; }
