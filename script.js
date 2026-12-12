/* ==========================================
   BRICKVERSE — FINAL STABLE SCRIPT
   ========================================== */

const products = [
  {
    id: "ultra-lamborghini-lime-limited-edition",
    name: "Lime LEGO Lamborghini",
    setNumber: "Btk-121",
    pieces: "3696 pieces",
    category: "LIMITED EDITION",
    image: "images/42115_jpg.webp",
    price: 134000,
    label: "NEW ARRIVAL"
  },
  {
    id: "super-car",
    name: "Fast & Furious",
    setNumber: "fd-76544",
    pieces: "292 pieces",
    category: "SUPERCARS",
    image: "images/GUEST_9b6c594d-b8ef-4d87-abb8-50cd1f044bdd.avif",
    price: 7000,
    label: "LEAVING SOON"
  },
  {
    id: "speed-champions-lamborghini-duos",
    name: "Lamborghini Duos",
    setNumber: "thkk-986777989",
    pieces: "607 pieces",
    category: "LIMITED EDITION",
    image: "images/Lego-77238-Speed-Champions-Lamborghini-Revuelto-Huracan-STO-607-Pieces-Construction-LEGO-Toycra-2.webp",
    price: 35000,
    label: "BUY 2 GET 1 FREE"
  },
  {
    id: "JURASSIC-WORLD-2",
    name: "INDOMINUS REX vs. VELOCIRAPTOR",
    setNumber: "fd-765424",
    pieces: "537 pieces",
    category: "DINOSAURS",
    image: "images/LEGO-Jurassic-World-Indominus-rex-vs-Ankylosaurus-75941-Awesome-Dinosaur-Toy-for-Kids-537-Pieces_b7646700-e8af-4863-8de2-09fb28449568.da8b862fa186caff7e04c91aba7d4f7f.avif",
    price: 10000,
    label:"NEW ARRIVAL"
  },
  {
    id: "super-car-2",
    name: "duo racers ultimate showdown",
    setNumber: "hu-32144",
    pieces: "190 pieces",
    category: "SUPERCARS",  
    image: "images/LEGO-City-Racing-Cars-60256-Buildable-Toy-for-Kids-190-Pieces_6644eab6-976e-4654-b8e6-5fcb7712fd59.c42929a42aa36d04b356447e5417d636.avif",
    price: 5040,
    label:"BUY 1 GET 1 FREE"
  },
  {
    id: "MARVEL LEGOS",
    name: "MARVEL AVENGERS CITY BATTLE",
    setNumber: "KOP-21344978",
    pieces: "5201 pieces",
    category: "MARVELS",
    image: "images/Hpcrbk63UT-494377601-1_1518.avif",
    price: 193000,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO JURRASIC WORLD",
    name: "TREX ESCAPE ",
    setNumber: "KOP-21344978",
    pieces: "140 pieces",
    category: "DINOSAURS",
    image: "images/Chowrentoys.com-LEGO-Jurassic-World-76944-Front-Box-1.jpg",  
    price: 10500,
    label:"SALE 12% OFF"
  },
  {
    id: "DINO MEYHAM",
    name: "ALLOSAURUS ESCAPES!!!",
    setNumber: "A-678",
    pieces: "215 pieces",
    category: "DINOSAURS",
    image: "images/61udBw3aZBL._AC_UF1000,1000_QL80_.jpg",  
    price: 12000,
    label:"!NO RETURNS!"
  },
  {
    id: "T-REX-CHASE",
    name: "T REX SPACIAL ATTACK",
    setNumber: "K-44978",
    pieces: "199 pieces",
    category: "DINOSAURS",
    image: "images/61mXh9oiJ+L._AC_UF1000,1000_QL80_.jpg",  
    price: 11000,
    label:"NEW ARRIVAL"
  },
  {
    id: "DUO-RACERS",
    name: "OFRODE VS SUPER CAR",
    setNumber: "K-213",
    pieces: "740 pieces",
    category: "LIMITED EDITION",
    image: "images/-original-77264-alt1.avif",  
    price: 13000,
    label:"SALE 10% OFF"
  },
  {
    id: "SPEED-CHAMPIONS",
    name: "BUGHATTI CHIRON",
    setNumber: "YH-978",
    pieces: "291 pieces",
    category: "SUPERCARS",
    image: "images/-1117Wx1400H-4946141590-multi-MODEL.avif",  
    price: 4500,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-CITY",
    name: "RACING CHAMPION",
    setNumber: "AWE-78",
    pieces: "109-pieces",
    category: "SUPERCARS",
    image: "images/242eb3df-f089-4230-9ad7-a5d7936c61be_8DP954NCDO.avif",  
    price: 1200,
    label:"COOL SETS"
  },
  {
    id: "lego-marvel-2",
    name: "hulk chaos",
    setNumber: "qw-8766",
    pieces: "534 pieces",
    category: "MARVELS",
    image: "images/815-rlxRMJL._AC_UF1000,1000_QL80_.jpg",
    price: 7665,
    label:"NEW ARRIVAL"
  },
  {
    id: "lego-marvel-3",
    name: "AVENGERS: ENDGAME THOR VS CHITARU",
    setNumber: "TDS-3232",
    pieces: "375 pieces",
    category: "MARVELS",
    image: "images/019863ed-3031-73c0-bef5-c0a92c622d00_720.jpeg",
    price: 3245,
    label:"NEW ARRIVAL"
  },  
  {
    id: "LEGO-MARVEL-4",
    name: "AVENGERS: TRUCK-TAKE-DOWN",
    setNumber: "GHYU-1221",
    pieces: "477 pieces",
    category: "MARVELS",
    image: "images/lego-76143-avengers-truck-take-down.webp",
    price: 3265,
    label:"NEW ARRIVAL"
  },  
  {
    id: "LEGO-MARVEL-5",
    name: "AVENNGERS: IRONMAN&BLACK PANTHER VS RED HULK",
    setNumber: "OU-55555",
    pieces: "295 pieces",
    category: "MARVELS",
    image: "images/MCJaxmH8a-LEGO-Marvel-Iron-Man-Car-and-Black-Panther-vs.-Red-Hulk-Buildable-Playset-76310-Building-Blocks-Toys-for-7Y.avif",
    price: 3975,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-CITY-2",
    name: "THE LEGO VAN",
    setNumber: "JUK-21344",
    pieces: "276 pieces",
    category: "LEGO CITY",
    image: "images/81vJ61WU4qL._AC_UF1000,1000_QL80_.jpg",
    price: 550,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-POSTERS",
    name: "LEGO NINJAGO POSTER",
    setNumber: "TYY-4566",
    category: "POSTERS",
    image: "images/images.jpg",
    price: 320,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-POSTERS-2",
    name: "LEGO IRON MAN POSTER",
    setNumber: "UJH-321",
    category: "POSTERS",
    image: "images/Iron-Man-3-Lego-Poster-2.webp",
    price: 210,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-POSTERS-3",
    name: "LEGO SPACE POSTER",
    setNumber: "POI-12",
    category: "POSTERS",
    image: "images/s-l1200.jpg",
    price: 200,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-RIDES",
    name: "LOADER",
    setNumber: "THGJF-12222",
    pieces: "61 peices",
    category: "MINI-RIDES",
    image: "images/shopping (1).webp",
    price: 390,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-RIDES-2",
    name: "FIRE ENGINE",
    setNumber: "LOI-987",
    pieces: "67 pieces",
    category: "MINI-RIDES",
    image: "images/shopping (2).webp",
    price: 390,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-RIDES-3",
    name: "POLICE TRUCK",
    setNumber: "UJJH-45",
    pieces: "71 pieces",
    category: "MINI-RIDES",
    image: "images/shopping (7).webp",
    price: 390,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-RIDES-4",
    name: "GAMING CAR",
    setNumber: "KJI-643",
    pieces: "64 pieces",
    category: "MINI-RIDES",
    image: "images/shopping.webp",
    price: 390,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-CITY-3",
    name: "POLICE CAR",
    setNumber: "TR-98",
    pieces: "94 pieces",
    category: "SUPERCARS",
    image: "images/shopping (3).webp",
    price: 1000,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-CITY-4",
    name: "JET VS CAR",
    setNumber: "HH-574",
    pieces: "259 pieces",
    category: "LIMITED EDITION",
    image: "images/shopping (4).webp",
    price: 9400,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-CITY-5",
    name: "COMBO RACE PACK",
    setNumber: "KUY-45228",
    pieces: "362 pieces",
    category: "SUPERCARS",
    image: "images/shopping (6).webp",
    price: 5500,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-CITY-6",
    name: "ARCTIC TRUCK",
    setNumber: "OKK-65",
    pieces: "1064 PEICES",
    category: "LEGO CITY",
    image: "images/shopping (5).webp",
    price: 34900,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-CITY-7",
    name: "POLICE BIKE CAR CHASE",
    setNumber: "WQ-4355",
    pieces: "59 pieces",
    category: "LEGO CITY",
    image: "images/shopping (8).webp",
    price: 750,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-CITY-8",
    name: "HOLIDAY CAMPER VAN",
    setNumber: "YT-789",
    pieces: "385 pieces",
    category: "LEGO CITY",
    image: "images/shopping (9).webp",
    price: 2000,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-CITY-9",
    name: "AIRPORT WITH AIROPLANE",
    setNumber: "LKHH-2551",
    pieces: "887 pieces",
    category: "LEGO CITY",
    image: "images/shopping (10).webp",
    price: 37500,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-RACERS-10",
    name: "FORMULA 1",
    setNumber: "HJ-655",
    pieces: "53 pieces",
    category: "SUPERCARS",
    image: "images/shopping (11).webp",
    price: 1500,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-CITY-11",
    name: "WILDLIFE RESCUE ATV",
    setNumber: "POI-345",
    pieces: "74 pieces",
    category: "LEGO CITY",
    image: "images/shopping (12).webp",
    price: 1350,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-CITY-12",
    name: "GO-KART RACEER",
    setNumber: "RF-5433",
    pieces: "48 pieces",
    category: "LEGO CITY",
    image: "images/shopping (13).webp",
    price: 300,
    label:"NEW ARRIVAL"
  },
  {
    id: "LEGO-CITY-13",
    name: "FIRE-PETORL-VEHICLE",
    setNumber: "HYT-455",
    pieces: "45 pieces",
    category: "LEGO CITY",
    image: "images/shopping (14).webp",
    price: 200,
    label:"NEW ARRIVAL"
  
  },
  {id: "LEGO-CITY-14",
   name: "LEGO CREATOR: 3 IN 1 CARS",
   setNumber: "HB-699",
   pieces: "55 pieces",  
  category: "MINI-RIDES",
  image: "images/shopping (15).webp",  
  price: 405,
  label:"SPECIAL OFFER ₹50 OFF"
  },
  {id: "STAR WARS MINI-1",
   name: "THE ADVANCED SHIP",
   setNumber: "ASW-142333",
   pieces: "68 peices",  
  category: "STAR WARS",
  image: "images/shopping (16).webp",  
  price: 500,
  label:"MYSTERY EXTRA PEICES INSIDE"
  },  
  {id: "LEGO-MARVEL-6",
   name: "SPIDERMAN VS GHOST RIDER MOTORCYCLE",
   setNumber: "XZCC-4333",
   pieces: "72 peices",  
  category: "MARVELS",
  image: "images/shopping (17).webp",  
  price: 17000,
  label:"LEAVING ON DECEMBER 14 2027"
  },
  {id: "LEGO-CITY-15",
   name: "SKY JETPACK POLICE CHASE",
   setNumber: "JUYY-3167",
   pieces: "33 peices",  
  category: "LEGO CITY",
  image: "images/shopping (18).webp",  
  price: 250,
  label:"ONLY 300 STOCK LEFT"
  },  
  {id: "LEGO MINIS-1",
   name: "HOT ROD CAR",
   setNumber: "BOI-64",
   pieces: "83 peices",  
  category: "MINI-RIDES",
  image: "images/shopping (19).webp",  
  price: 1040,
  label:"OFF-ROAD"
  },  
  {id: "LEGO-MARVEL-7",
   name: "SPIDERMAN VS VENOM & SANDMAN",
   setNumber: "VXXX-5199",
   pieces: "201 peices",  
  category: "MARVELS",
  image: "images/shopping (20).webp",  
  price: 17600,
  label:"12% OFF"
  },  
  {id: "STAR WARS-1",
   name: "REBEL U-WING STARFIGHTER",
   setNumber: "CVBB-7767",
   pieces: "594 peices",  
  category: "STAR WARS",
  image: "images/jgfk6O7E_6p-494731076-9.avif",  
  price: 1350,
  label:"NEW ARRIVAL"
  },  
  {id: "STAR WARS-2",
   name: "ACCLAMATOR-CLASS ASSUALT SHIP",
   setNumber: "QWXX-55",
   pieces: "450 peices",  
  category: "STAR WARS",
  image: "images/shopping (21).webp",  
  price: 12000,
  label:"BATTLE SHIP"
  },  
  {id: "STAR WARS-3",
   name: "DEATH STAR",
   setNumber: "TGG-888",
   pieces: "9023 peices",  
  category: "STAR WARS",
  image: "images/shopping (22).webp",  
  price: 265000,
  label:"SPECIAL OFFER"
  },  
  {id: "STAR WARS-4",
   name: "ARCH-170 STARFIGHTER",
   setNumber: "CXXE-4555",
   pieces: "497 peices",  
  category: "STAR WARS",
  image: "images/shopping (23).webp",  
  price: 15000,
  label:"COLLECTORS SPECIAL"
  },  
  {id: "STAR WARS-5",
   name: "TANTIVE IV",
   setNumber: "TYU-999",
   pieces: "654 peices",  
  category: "STAR WARS",
  image: "images/shopping (24).webp",  
  price: 7500,
  label:"COLLECTORS SPECIAL"
  },  
  {id: "STAR WARS-6",
   name: "ASHOKAS JEDI INTERCEPTOR",
   setNumber: "7468",
   pieces: "290 peices",  
  category: "STAR WARS",
  image: "images/shopping (25).webp",  
  price: 11000,
  label:" NEW EDITION"
  },  
  {id: "STAR WARS-7",
   name: "DRIODEKA STAR WARS",
   setNumber: "TGGG-455",
   pieces: "583 peices",  
  category: "STAR WARS",
  image: "images/shopping (26).webp",  
  price: 12000,
  label:"COLLECTORS SPECIAL"
  },  
  {id: "STAR WARS-8",
   name: "CHOOPER CP-10P",
   setNumber: "DAQ-3222",
   pieces: "1039 peices",  
  category: "STAR WARS",
  image: "images/shopping (27).webp",  
  price: 56500,
  label:"SPECIAL EDITION"
  },  
  {id: "images/shopping (27).webp",
   name: "PLO KOON'S JEDI STARFIGHTER",
   setNumber: "OKKJH-3224",
   pieces: "89 peices",  
  category: "STAR WARS",
  image: "images/shopping (28).webp",  
  price: 200,
  label:"COLLECTORS SPECIAL"
  },  
  {id: "STAR WARS-9",
   name: "R2D2",
   setNumber: "GDD-4555",
   pieces: "2314 peices",  
  category: "STAR WARS",
  image: "images/shopping (29).webp",  
  price: 21500,
  label:"COLLECTORS SPECIAL"
  },  
  {id: "STAR WARS-10",
   name: "MILENNIUM FALCON",
   setNumber: "KH-1000",
   pieces: "921 peices",  
  category: "STAR WARS",
  image: "images/shopping (30).webp",  
  price: 50000,
  label:"COLLECTORS SPECIAL"
  },    
  {
    id: "jurassic world",
    name: "dino fossils:triceratops skull",
    setNumber: "87655",
    pieces: "468 pieces",
    category: "DINOSAURS",
    image: "images/1.jpg",
    price: 1900,
    label: "4% DISCOUNT"
  },
  {
    id: "JURRASIC WORLD-2",
    name: "BABY DINOSAUR:PTERANODON",
    setNumber: "655577",
    pieces: "373 pieces",
    category: "DINOSAURS",
    image: "images/71LHZms65WL._AC_UF1000,1000_QL80_.jpg",
    price: 1230,
    label: "FOR CHILDREN 5+"
  },
  {
    id: "JURRASIC WORLD-3",
    name: "INDOMINUS REX BREAKOUT",
    setNumber: "98765",
    pieces: "1156 pieces",
    category: "DINOSAURS",
    image: "images/81NRZ28pmJL.jpg",
    price: 17500,
    label: "NEW ARRIVAL"
  },
  {
    id: "JURRASIC WORLD-4",
    name: "THW GIGANATOSAURUS AND THERIZINOSAURUS ATTACK",
    setNumber: "77589",
    pieces: "810 pieces",
    category: "DINOSAURS",
    image: "images/81vV-ZZ3Z9L._SX679.jpg",
    price: 10300,
    label: "NEW ARRIVAL"
  },
  {
    id: "JURRASIC WORLD-5",
    name: "FOSSILS: FULL TRICERATOPS SKELETON",
    setNumber: "658375",
    pieces: "1154 pieces",
    category: "DINOSAURS",
    image: "images/81YtfNfFBRL._AC_UF1000,1000_QL80_.jpg",
    price: 16700,
    label: "NEW ARRIVAL"
  },
  {
    id: "LIMITED EDITION-1",
    name: "ARCHITECTURE: SACRADA FAMĪLIA",
    setNumber: "97844",
    pieces: "12060 pieces",
    category: "LIMITED EDITION",
    image: "images/21065-Front.webp",
    price: 250045,
    label: "NEW ARRIVAL"
  },
  {
    id: "LIMITED EDITION-2",
    name: "THE TITANIC",
    setNumber: "67653",
    pieces: "9090 pieces",
    category: "LIMITED EDITION",
    image: "images/1633659379-lego-titanic-9090-piece-building-block-set-square-1633659326.jpg",
    price: 190000,
    label: "NEW ARRIVAL"
  },
  {
    id: "LIMITED EDITION-3",
    name: "THE LORD OF THE RINGS: MINAS TIRITH",
    setNumber: "75367",
    pieces: "8278 pieces",
    category: "LIMITED EDITION",
    image: "images/bltfbf117028d65c7c2-11377-boxprod-v39-en-us-1781113864560.png",
    price: 167800,
    label: "NEW ARRIVAL"
  },
  {
    id: "JURRASIC WORLD-6",
    name: "THE MISSIONS: STEGOSAURES DISCOVERY",
    setNumber: "76241113",
    pieces: "420 pieces",
    category: "DINOSAURS",
    image: "images/dfef34b5-4cd5-4050-98e2-b5310bd44378.5698e1666a036d8f9cd88a5b9c1973e4.avif",
    price: 7500,
    label: "NEW ARRIVAL"
  },
  {
    id: "JURRASIC WORLD-6",
    name: "BRICK BUILT MOSASAURES MISSIONS ",
    setNumber: "980980",
    pieces: "858 pieces",
    category: "DINOSAURS",
    image: "images/dn4OGMGq-xEm-494613799-9.avif",
    price: 14000,
    label: "NEW ARRIVAL"
  },
  {
    id: "JURRASIC WORLD-7",
    name: "MOSASAURES BOAT ATTACK",
    setNumber: "9098021",
    pieces: "703 pieces",
    category: "DINOSAURS",
    image: "images/Front_5909171d-ac0e-4668-82bd-9cef2cfe9c6d.webp",
    price: 10000,
    label: "NEW ARRIVAL"
  },
  {
    id: "LIMITED EDITION-4",
    name: "THE COLOSSEUM",
    setNumber: "34285",
    pieces: "9036 pieces",
    category: "LIMITED EDITION",
    image: "images/images (1).jpg",
    price: 185000,
    label: "NEW ARRIVAL"
  },
  {
    id: "LIMITED EDITION-5",
    name: "LEGO CREATOR: THE BIG BEN",
    setNumber: "92465677",
    pieces: "4163 pieces",
    category: "LIMITED EDITION",
    image: "images/images (2).jpg",
    price: 150890,
    label: "NEW ARRIVAL"
  },
  {
    id: "LIMITED EDITION-6",
    name: "LEGO CREATOR:THE TOWER BRIDGE",
    setNumber: "679462",
    pieces: "4295 pieces",
    category: "LIMITED EDITION",
    image: "images/images (3).jpg",
    price: 155600,
    label: "NEW ARRIVAL"
  },
  {
    id: "JURRASIC DINOS",
    name: "SPINOSAURES DINOSAURE ESCAPE",
    setNumber: "465321",
    pieces: "820 pieces",
    category: "DINOSAURS",
    image: "images/LEGO-77982.jpg",
    price: 17000,
    label: "NEW ARRIVAL"
  },
  {
    id: "LIMITED EDITION",
    name: "LIEBHERR R 9800 EXCAVATOR",
    setNumber: "42100",
    pieces: "4108 pieces",
    category: "LIMITED EDITION",
    image: "images/LEGO-Technic-42100-Liebherr-R-9800-Cover-640x335.jpg",
    price: 200000,
    label: "NEW ARRIVAL"
  },
  {
    id: "JURASSIC DINOS-2",
    name: "BABY DINOSAUR:DOLORES AQUILOPS",
    setNumber: "65122",
    pieces: "339 pieces",
    category: "DINOSAURS",
    image: "images/sGDxPB1D3ZhN-494514736-1.avif",
    price: 1200,
    label: "NEW ARRIVAL"
  },
  {
    id: "LIMITED EDITIONES",
    name: "MAYOR MANOR",
    setNumber: "46351",
    pieces: "1420 PEICES",
    category: "LIMITED EDITION",
    image: "images/Lego-11383-Icons-Mayor-Manor-1420-pcs-Construction-LEGO-Toycra_512x512.webp",
    price: 84000,
    label: "NEW ARRIVAL"
  },
  {
    id: "AVENGERS BATTLE",
    name: "THE AVENGERS:AVENGERS VS THE LEVAITHAN",
    setNumber: "76290",
    pieces: "347 pieces",
    category: "MARVELS",
    image: "images/76290_Box1_v29-scaled.webp",
    price: 7800,
    label: "NEW ARRIVAL"
  },
  {
    id: "AVEMGERS X-UNIVERSE",
    name: "THE X-MANSION",
    setNumber: "76294",
    pieces: "3093 pieces",
    category: "MARVELS",
    image: "images/76294.jpg",
    price: 111250,
    label: "18+ ONLY"
  },
  {
    id: "DOOMSDAY",
    name: "AVENGERS :DOOMSDAY QUINJET",
    setNumber: "76347",
    pieces: "433 pieces",
    category: "MARVELS",
    image: "images/76347-Front.webp",
    price: 8900,
    label: "NEW ARRIVAL"
  },
  {
    id: "ENDGAME",
    name: "AVENGERS:THE FINAL ENDGAME BATTLE",
    setNumber: "76323",
    pieces: "621 pieces",
    category: "MARVELS",
    image: "images/18548203-5309-4432-9247-20755dd33827_FNOWMB2QHP_MN_19022026.avif",
    price: 49220,
    label: "NEW ARRIVAL"
  },
  {
    id: "SPIDER-VERSE",
    name: "THE SPIDER MAN PRISON CHASE",
    setNumber: "76349",
    pieces: "367 pieces",
    category: "MARVELS",
    image: "images/1781250064-8516871_R_Z001A.avif",
    price: 6290,
    label: "NEW ARRIVAL"
  },
  {
    id: "AGE OF ULTRON",
    name: "THE AVENGERS ASSEMBLE: THE AGE OF ULTRON",
    setNumber: "76291",
    pieces: "613 pieces",
    category: "MARVELS",
    image: "images/dbrGftSQBw2-494500980-8.avif",
    price: 31680,
    label: "NEW ARRIVAL"
  },
  {
    id: "MARVEL SUPER HEROES",
    name: "AVENGERS: HULK LAB SMASH",
    setNumber: "76018",
    pieces: "398 pieces",
    category: "MARVELS",
    image: "images/download.avif",
    price: 7600,
    label: "NEW ARRIVAL"
  },
  {
    id: "INFINITY SAGA",
    name: "INFINITY SAGA: HELICARRIER",
    setNumber: "76354",
    pieces: "3057 pieces",
    category: "MARVELS",
    image: "images/Front_333aec98-adcd-406b-b638-da35d0334220_grande.webp",
    price: 100000,
    label: "NEW ARRIVAL"
  },
  {
    id: "LEGO MARVEL",
    name: "EPIC BATTLE: HULKBUSTER VS HULK",
    setNumber: "76343",
    pieces: "413 pieces",
    category: "MARVELS",
    image: "images/LD0006332535.jpg",
    price: 17160,
    label: "45% OFF NOW"
  },
  {
    id: "DOOMSDAY : AVENGERS",
    name: "AVENGERS DOOMSDAY: NEW DOOMSDAY AVENGERS TOWER",
    setNumber: "76532",
    pieces: "954 pieces",
    category: "MARVELS",
    image: "images/LEGO-Marvel-Doomsday-New-Avengers-Tower-76352-1-bozfD9isKW7f.jpg",
    price: 99865,
    label: "NEW ARRIVAL"
  },
  {
    id: "IRON MAN MARVELS",
    name: "IRON MANS LABORATORY: HALL OF ARMOUR",
    setNumber: "76315",
    pieces: "384 pieces",
    category: "MARVELS",
    image: "images/LEGO-Marvel-Iron-Mans-Laboratory10.webp",
    price: 9999,
    label: "BUY 4 GET 1 FREE"
  },
  {
    id: "SPIDER-VERSE-2",
    name: "SPIDER MAN VS OSCORP",
    setNumber: "76324",
    pieces: "808 pieces",
    category: "MARVELS",
    image: "images/lgo76324_cmulti_vnovariation.avif",
    price: 52890,
    label: "FREE FOR T)M)RR)W"
  },
  {
    id: "AVENGERS",
    name: "AVENGERS:AGE OF ULTRON VS QUINJET",
    setNumber: "76325",
    pieces: "1132 pieces",
    category: "MARVELS",
    image: "images/lgo76325_cmulti_vnovariation.avif",
    price: 112001,
    label: "NEW ARRIVAL"
  },
  {
    id: "MARVELS VS ULTRON",
    name: "IRON MAN MECH VS ULTRON",
    setNumber: "76307",
    pieces: "101 pieces",
    category: "MARVELS",
    image: "images/lego-marvel-iron-man-mech-vs-ultron-buildable-super-hero-figure-playset-101-pieces-76307-20569535zzsq.jpg",
    price: 990,
    label: "NEW ARRIVAL"
  },
  {
    id: "marvels split",
    name: "CAPTAIN AMERICA: THE CIVIL WAS BATTLE",
    setNumber: "76314",
    pieces: "736 pieces",
    category: "MARVELS",
    image: "images/91nxdfjyExL._AC_UF350,350_QL80_.jpg",
    price: 47900,
    label: "NEW ARRIVAL"
  },
  {
    id: "x-mansion",
    name: "THE X-MANSION",
    setNumber: "76294",
    pieces: "3093 pieces",
    category: "MARVELS",
    image: "images/76294.jpg",
    price: 111250,
    label: "NEW ARRIVAL"
  },
  {
    id: "LEGO-SPEED-CHAMPIONS-1",
    name: "FORD MUSTANG DARK HORSE",
    setNumber: "76920",
    pieces: "344 pieces",
    category: "SUPERCARS",
    image: "images/81R6OTHk6rL._SL1500_ab1c78a9-1456-49d1-bb1a-052fd0ce2fb4.avif",
    price: 4120,
    label: "NEW ARRIVAL"
  },
  {
    id: "LEGO-SPEED-CHAMPIONS-2",
    name: "LEMBORGHINI COUNTACH",
    setNumber: "76908",
    pieces: "262 pieces",
    category: "SUPERCARS",
    image: "images/81xumOgGnDL.jpg",
    price: 2450,
    label: "NEW ARRIVAL"
  },
  {
    id: "LEGO-SPEED-CHAMPIONS-3",
    name: "DODGE CHALLENGER SRT HELLCAT",
    setNumber: "77237",
    pieces: "390 pieces",
    category: "SUPERCARS",
    image: "images/81YJa9QUsPL.jpg",
    price: 3900,
    label: "NEW ARRIVAL"
  },
  {
    id: "LEGO-SPEED-CHAMPIONS-4",
    name: "FAST & FURIOUS 1970 DODGE CHARGER R/T",
    setNumber: "76912",
    pieces: "345 pieces",
    category: "SUPERCARS",
    image: "images/fast-furious-1970-dodge-charger-r-t-lego-original-imagh3d7d3zej2f8.webp",
    price: 4120,
    label: "NEW ARRIVAL"
  },
  {
    id: "LEGO-SPEED-CHAMPIONS-5",
    name: "BMW M4 GT3 & BMW M HYBRID V8",
    setNumber: "76922",
    pieces: "676 pieces",
    category: "SUPERCARS",
    image: "images/LEGO-Speed-Champions-BMW-M4-GT3-Sam-s-Toys-samstoy-in-4142.webp",
    price: 6750,
    label: "NEW ARRIVAL"
  },
  {
    id: "LEGO-SPEED-CHAMPIONS-6",
    name: "MERCEDES-AMG G 63 & MERCEDES-AMG SL 63",
    setNumber: "76924",
    pieces: "808 pieces",
    category: "SUPERCARS",
    image: "images/w4MqXNILE7-494423871-1_9624.avif",
    price: 8900,
    label: "NEW ARRIVAL"
  },
  {
    id: "LEGO-SPEED-CHAMPIONS-7",
    name: "MERCEDES-AMG F1 W12 E PERFORMANCE & MERCEDES-AMG PROJECT ONE",
    setNumber: "76909",
    pieces: "564 pieces",
    category: "SUPERCARS",
    image: "images/81F-37N0DHL.jpg",
    price: 15700,
    label: "FOR SALE IN THE INDIAN SUB ONLY"
  },
  {
    id: "LEGO-SPEED-CHAMPIONS-8",
    name: "FERRARI 499P",
    setNumber: "77269",
    pieces: "329 pieces",
    category: "SUPERCARS",
    image: "images/81iutV4j4AL._AC_UF1000,1000_QL80_.jpg",
    price: 12500,
    label: "NEW ARRIVAL"
  },
  {
    id: "LEGO-SPEED-CHAMPIONS-9",
    name: "BMW M3(E30)",
    setNumber: "77263",
    pieces: "358 pieces",
    category: "SUPERCARS",
    image: "images/81znqRhXBkL._AC_UF1000,1000_QL80_.jpg",
    price: 8900,
    label: "NEW ARRIVAL"
  },
  {
    id: "LEGO-SPEED-CHAMPIONS-10",
    name: "MCLAREN W1",
    setNumber: "77257",
    pieces: "287 pieces",
    category: "SUPERCARS",
    image: "images/77257_boxprod_v39_en-gb.png",
    price: 15700,
    label: "FOR SALE IN THE INDIAN SUB ONLY"
  },
  {
    id: "LEGO-SPEED-CHAMPIONS-11",
    name: "NISSAN FAST & FURIOUS SKYLINE GT-R",
    setNumber: "76917",
    pieces: "319 pieces",
    category: "SUPERCARS",
    image: "images/lego-speed-champion-wild-speed-nissan-skyline-gt-r-r34-76917-toy-block-288812.jpg",
    price: 9800,
    label: "NEW ARRIVAL"
  },
  {
    id: "LEGO-SPEED-CHAMPIONS-12",
    name: "BUGHATI VISION GRAN TURISMO",
    setNumber: "77253",
    pieces: "284 pieces",
    category: "SUPERCARS",
    image: "images/lego-speed-champions-bugatti-vision-gran-turismo.jpg",
    price: 12500,
    label: "NEW ARRIVAL"
  },
  {
    id: "LEGO-SPEED-CHAMPIONS-13",
    name: "MCLAREN ELVA",
    setNumber: "76902",
    pieces: "263 pieces",
    category: "SUPERCARS",
    image: "images/LEGO-Speed-Champions-McLaren-Elva-76902-Buildable-Toy-Car-for-Kids-263-Pieces_ec987259-9d44-4767-b93d-3cc21fafb007.b4d8b15d16119441a584715479ab1949.avif",
    price: 14200,
    label: "NEW ARRIVAL"
  },
  {
    id: "LEGO-SPEED-CHAMPIONS-14",
    name: "PORSCHE 911 GT3 R8",
    setNumber: "77239",
    pieces: "348 pieces",
    category: "SUPERCARS",
    image: "images/zyQu3nz4lRc-494614157-1.avif",
    price: 15700,
    label: "NEW ARRIVAL"
  },

];
const CART_KEY = "brickverse-demo-cart-v1";
const WISHLIST_KEY = "brickverse-wishlist-v1";

const $ = id => document.getElementById(id);

let cart = JSON.parse(localStorage.getItem(CART_KEY)) || {};
let wishlist = new Set(JSON.parse(localStorage.getItem(WISHLIST_KEY)) || []);
let wishlistOnly = false;

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function saveWishlist() {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify([...wishlist]));
}

function formatPrice(price) {
  return "₹" + Number(price).toLocaleString("en-IN");
}

/* ---------- Category Filter ---------- */

function renderCategories() {
  const categoryFilter = $("categoryFilter");
  if (!categoryFilter) return;

  const categories = [...new Set(products.map(p => p.category))].sort();
  
  categoryFilter.innerHTML = `<option value="all">All categories</option>` +
    categories.map(cat => `<option value="${cat}">${cat}</option>`).join("");
}

/* ---------- Render Grid & Sorting ---------- */

function renderProducts() {
  const searchInput = $("productSearch");
  const categorySelect = $("categoryFilter");
  const sortSelect = $("sortProducts");

  const search = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const category = categorySelect ? categorySelect.value : "all";
  const sort = sortSelect ? sortSelect.value : "featured";

  // 1. Filtering
  let visible = products.filter(product => {
    const searchableText = `${product.name} ${product.category} ${product.setNumber}`.toLowerCase();
    const matchesSearch = searchableText.includes(search);
    const matchesCategory = (category === "all" || product.category === category);
    const matchesWishlist = !wishlistOnly || wishlist.has(product.id);

    return matchesSearch && matchesCategory && matchesWishlist;
  });

  // 2. Sorting
  if (sort === "low") {
    visible.sort((a, b) => Number(a.price) - Number(b.price));
  } else if (sort === "high") {
    visible.sort((a, b) => Number(b.price) - Number(a.price));
  } else if (sort === "name") {
    visible.sort((a, b) => a.name.localeCompare(b.name));
  }

  // 3. UI Counters
  if ($("resultsMessage")) {
    $("resultsMessage").textContent = `${visible.length} set${visible.length === 1 ? "" : "s"} found`;
  }
  if ($("wishlistCount")) {
    $("wishlistCount").textContent = wishlist.size;
  }
  if ($("showWishlist")) {
    $("showWishlist").textContent = wishlistOnly
      ? `♥ Showing wishlist (${wishlist.size})`
      : `♡ Wishlist (${wishlist.size})`;
  }

  // 4. Populate Product Cards
  const productGrid = $("productGrid");
  if (!productGrid) return;

  if (!visible.length) {
    productGrid.innerHTML = `
      <div class="no-results">
        <h3>No Sets Found</h3>
        <button class="primary-button" onclick="resetFilters()">SHOW ALL SETS</button>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = visible.map(product => {
    const isLoved = wishlist.has(product.id);
    return `
      <article class="product-card">
        <button
          class="wishlist-button ${isLoved ? "active" : ""}"
          onclick="toggleWishlist('${product.id}')"
          type="button"
          aria-label="Toggle wishlist"
        >${isLoved ? "♥" : "♡"}</button>

        <div class="product-image-wrap">
          <img class="product-image" src="${product.image}" alt="${product.name}" onerror="this.parentElement.querySelector('.image-placeholder').hidden=false; this.hidden=true;">
          <div class="image-placeholder" hidden>
            <div>
              <strong>${product.name}</strong>
              <p>Image not found</p>
            </div>
          </div>
        </div>

        <div class="product-info">
          <span class="product-label">${product.label || "FEATURED"}</span>
          <h3>${product.name}</h3>
          <p class="product-meta">Set: ${product.setNumber} ${product.pieces ? `· ${product.pieces}` : ""}</p>
          <p class="product-category">${product.category}</p>
          <p class="product-price">${formatPrice(product.price)}</p>
          <button
            class="primary-button add-button"
            onclick="handleAddToCart('${product.id}', this)"
            type="button"
          >ADD TO CART</button>
        </div>
      </article>
    `;
  }).join("");
}

/* ---------- Global Interactive Handlers ---------- */

window.toggleWishlist = function(id) {
  if (wishlist.has(id)) {
    wishlist.delete(id);
  } else {
    wishlist.add(id);
  }
  saveWishlist();
  renderProducts();
};

window.handleAddToCart = function(id, buttonEl) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderCart();

  if (buttonEl) {
    const originalText = buttonEl.textContent;
    buttonEl.textContent = "✓ ADDED!";
    buttonEl.style.background = "#28a745";
    buttonEl.style.color = "#ffffff";
    setTimeout(() => {
      buttonEl.textContent = originalText;
      buttonEl.style.background = "";
      buttonEl.style.color = "";
    }, 800);
  }
};

window.resetFilters = function() {
  if ($("productSearch")) $("productSearch").value = "";
  if ($("categoryFilter")) $("categoryFilter").value = "all";
  if ($("sortProducts")) $("sortProducts").value = "featured";
  wishlistOnly = false;
  renderProducts();
};

/* ---------- Cart Drawer & Operations ---------- */

function renderCart() {
  const cartItems = $("cartItems");
  const cartCount = $("cartCount");
  const cartTotal = $("cartTotal");
  if (!cartItems || !cartCount || !cartTotal) return;

  const entries = products.filter(p => cart[p.id]);
  const totalCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalPrice = entries.reduce((sum, p) => sum + (p.price * cart[p.id]), 0);

  cartCount.textContent = totalCount;
  cartTotal.textContent = formatPrice(totalPrice);

  if (!entries.length) {
    cartItems.innerHTML = `<p class="empty-cart">Your cart is empty. Add a set to begin!</p>`;
    return;
  }

  cartItems.innerHTML = entries.map(product => `
    <div class="cart-item">
      <div class="cart-item-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div>
        <h3>${product.name}</h3>
        <p>${formatPrice(product.price * cart[product.id])}</p>
        <div class="cart-item-actions">
          <button class="quantity-button" onclick="updateQty('${product.id}', -1)">−</button>
          <span>${cart[product.id]}</span>
          <button class="quantity-button" onclick="updateQty('${product.id}', 1)">+</button>
          <button class="remove-button" onclick="updateQty('${product.id}', -cart['${product.id}'])">Remove</button>
        </div>
      </div>
    </div>
  `).join("");
}

window.updateQty = function(id, change) {
  cart[id] = (cart[id] || 0) + change;
  if (cart[id] <= 0) delete cart[id];
  saveCart();
  renderCart();
};

/* ---------- Event Listeners ---------- */

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = $("productSearch");
  const categorySelect = $("categoryFilter");
  const sortSelect = $("sortProducts");
  const showWishlistBtn = $("showWishlist");
  const cartToggle = $("cartToggle");
  const closeCart = $("closeCart");
  const cartBackdrop = $("cartBackdrop");
  const checkoutButton = $("checkoutButton");
  const closeModal = $("closeModal");
  const continueShopping = $("continueShopping");
  const cartPanel = $("cartPanel");
  const checkoutModal = $("checkoutModal");

  if (searchInput) searchInput.addEventListener("input", renderProducts);
  if (categorySelect) categorySelect.addEventListener("change", renderProducts);
  if (sortSelect) sortSelect.addEventListener("change", renderProducts);

  if (showWishlistBtn) {
    showWishlistBtn.addEventListener("click", () => {
      wishlistOnly = !wishlistOnly;
      renderProducts();
    });
  }

  if (cartToggle && cartPanel && cartBackdrop) {
    cartToggle.addEventListener("click", () => {
      cartPanel.classList.add("open");
      cartBackdrop.classList.add("open");
    });
  }

  const closeCartDrawer = () => {
    if (cartPanel && cartBackdrop) {
      cartPanel.classList.remove("open");
      cartBackdrop.classList.remove("open");
    }
  };

  if (closeCart) closeCart.addEventListener("click", closeCartDrawer);
  if (cartBackdrop) cartBackdrop.addEventListener("click", closeCartDrawer);

  if (checkoutButton && checkoutModal) {
    checkoutButton.addEventListener("click", () => {
      if (!Object.keys(cart).length) {
        alert("Your cart is empty!");
        return;
      }
      cart = {};
      saveCart();
      renderCart();
      closeCartDrawer();
      checkoutModal.classList.add("open");
    });
  }

  const closeCheckoutModal = () => {
    if (checkoutModal) checkoutModal.classList.remove("open");
  };

  if (closeModal) closeModal.addEventListener("click", closeCheckoutModal);
  if (continueShopping) continueShopping.addEventListener("click", closeCheckoutModal);

  renderCategories();
  renderProducts();
  renderCart();
});