var W = 'https://www.walmart.com/ip/';
function it(brand, name, price, blob, path){ return { brand:brand, name:name, price:price, url:W + path }; }
var ITEMS = {
  argyle: it('Scenario','Navy argyle sweater',28.10,'8a6e8c85f35aa2bc9ae630593ac9f2a8','Scenario-Woman-s-Long-Sleeve-Argyle-Sweater-Sizes-XS-XXXL/20490902459'),
  stripe: it('Melissa Paige','Striped ribbed crewneck',29.99,'95fc0c388e52425f14c6ad3d54316aea','Melissa-Paige-Womens-Striped-Ribbed-Crewneck-Sweater/21211156298'),
  camel: it('Melissa Paige','Camel button cardigan',17.49,'70efbf6afe25ac063a2d69d033272bb5','Melissa-Paige-Button-Front-Crewneck-Cardigan-M-Camel-Hair/20887867160'),
  shirt: it('MOYIKO','Crisp white button-down',19.88,'9909e110c8c1c5fb182d38f61758c70e','MOYIKO-Womens-Button-Down-Shirts-3-4-Sleeve-Basic-Business-Dress-Shirts-Collared-Work-Office-Fitted-Blouses-Tops/20006555119'),
  cardi_red: it('Free Assembly','Red ruffle cardigan',21.00,'d9035d9e0531933eed11322eaa5b35d0','Free-Assembly-Women-s-Ruffle-Neck-Pointelle-Cardigan-Sweater-Midweight-Sizes-XS-XXL/20452902202'),
  cardi_fair: it('Free Assembly','Fair Isle cardigan',10.00,'4f847910685d64a5fc1c0f993443e7eb','Free-Assembly-Women-s-and-Women-s-Plus-Long-Sleeve-Crew-Neck-Button-Front-Fair-Isle-Cardigan-Sweater-Sizes-XS-4X/20191523779'),
  tee: it('Scoop','Black baby tee',4.00,'9e7ff6ca3e4b80929f7e05b808e3c5d6','Scoop-Women-s-The-York-Baby-Tee-with-Short-Sleeves-Sizes-XS-XXL/15177112864'),
  jeans: it('Free Assembly','Dark wide-leg jeans',14.99,'ba85689b82c0dd6990f9679eca4ae2d8','Free-Assembly-Women-s-High-Rise-Full-Length-Wide-Leg-Jeans-30-Inseam-Sizes-0-26W/16382019020'),
  barrel: it('Forever 21','Light-wash barrel jeans',10.40,'05922d55fa6a9676fd1bdc14d00f4d7c','Forever-21-Women-s-Blue-Barrel-Leg-Cargo-Jeans-Wide-Barrel-Silhouette-for-Everyday-Casual-Wear-Size-4/20619100464'),
  blacktrouser: it('PRETTYGARDEN','Black pleated trousers',39.99,'760b176660e1d1b8bc43dbcb00aefff8','PRETTYGARDEN-Womens-Fall-Wide-Leg-Trousers-High-Elastic-Waist-Loose-Pleated-Long-Flowy-Palazzo-Work-Pants-with-Pockets/17373824184'),
  olive: it('Made by Johnny','Olive pleated wide-leg pants',39.99,'273c1711d9c089b0a4cabe508b6bce25','Made-by-Johnny-Women-s-Pleated-Wide-Leg-Palazzo-Pants-with-Drawstring-ONESIZE-OLIVE/175244099'),
  skirt: it('Free Assembly','Plaid pleated midi skirt',22.40,'96639ed8f5fb9c49830b431f99615fd4','Free-Assembly-Women-and-Women-s-Plus-Belted-Pleated-Plaid-Cotton-Midi-Skirt-Sizes-XS-4X/20278957883'),
  trousers: it('Free Assembly','Tartan wide-leg trousers',28.00,'84de14df61c1d9519a3dbf0e873ec77d','Free-Assembly-Women-s-and-Women-s-Plus-Pleated-Wide-Leg-Trouser-Regular-and-Short-Length-Sizes-XS-4X/20409103578'),
  bowloafer: it('Knivor','Burgundy patent loafers',33.54,'8789725e2a27340f4d7a80180057caf1','Knivor-Retro-Patent-Leather-Bow-Loafers-for-Women-Chunky-Lug-Sole-Loafers-Slip-On-Dress-Shoes-for-Work-Casual-Daily/20331168736'),
  maryjane: it('GPAECEAD','Burgundy bow Mary Janes',15.59,'b59791489e678e676202a12a740795b9','Gpaecead-Women-s-French-Bow-Double-Strap-Mary-Jane-Flats-Square-Toe-Patent-Leather-Vintage-Slip-On-Shoes-for-Commute-Dates-Burgundy/21125004691'),
  leopard: it('Judxsious','Leopard knit flats',29.69,'cb0decc84634a8f1c42b303d196acb97','Judxsious-Women-s-Flats-Shoes-Comfortable-Pointed-Toe-Soft-Knit-Ballet-Slip-On-Work-Dressy-Shoes/20928101306'),
  boots: it('Dream Pairs','Knee-high riding boots',42.74,'43e1a6f6b583707c37b069452c716429','Women-Knee-High-Riding-Boots-Classic-Equestrian-Style-Comfortable-Tall-Boots-for-Casual-or-Dress-Wear/3828682210'),
  flats_caged: it('Scoop','Caged Mary Jane flats',36.00,'f6a23bf7bcb5aab59c4fba15abcdf417','Scoop-Women-s-Caged-Mary-Jane-Flats/15629173735'),
  flats_white: it('Scoop','White moto Mary Janes',36.00,'e0c2760cacb3b896e474f012f799b1a7','Scoop-Women-s-Faux-Leather-Moto-Maryjane-Flats/17652350376'),
  woven: it('Prittifynder','Woven brown hobo',13.99,'c35a06c35dad053fa85380d265d30fcf','Shoulder-Bag-for-Women-Woven-Slouchy-PU-Leather-Shoulder-Purse-Large-Zip-Top-Hobo-Handbag-Adjustable-Strap/21054862117'),
  suede: it('SPEKSEE','Brown suede shoulder bag',14.98,'365e823e2446ebbf098eb94af7aa3add','SPEKSEE-Slouchy-Suede-Shoulder-Bag-For-Women-Stylish-Underarm-Tote-Soft-Leather-Casual-Crossbody-Handbag-Travel-Winter-Fall/19305964129'),
  plaidbag: it('No Boundaries','Yellow plaid hobo',13.99,'7fee7bc7bc8d24ae27dc1abcfd998ee2','No-Boundaries-Women-s-Slouchy-Hobo-Bag-Yellow-Plaid/19934854540'),
  navybag: it('Free Assembly','Navy suede frame bag',20.98,'281bbd25d7fd4441354996b8f9692601','Free-Assembly-Women-s-Faux-Suede-Shoulder-Bag-with-Mini-Bag-Charm-Navy-Water/19872420228'),
  bag_chain: it('Scoop','Black croc chain bag',22.40,'45c82f2e3d3815d494609b79da872f32','Scoop-Women-s-Faux-Croc-Chain-Shoulder-Bag-Black-Croc/20052022753'),
  bag_tote: it('Scoop','Black drawstring pouch',27.30,'6de8cb0dce391a347c659ff8b988b2db','Scoop-Women-s-Oversized-Drawstring-Clutch-Black/17865450866'),
  hoops: it('Amy & Annette','14K gold-plated hoops',14.99,'3c49e717190f600d83821765a75e1005','Amy-and-Annette-14K-Gold-Graduated-Hoop-Huggie-Earring-in-14K-Yellow-Gold-Plated/302594996'),
  scarf: it('CAILDANL','Silk paisley neck scarf',15.98,'160782553008e61bcb73632fedb6fcef','CAILDANL-100-Mulberry-Silk-Neck-Scarf-21-x21-Small-Square-Scarfs-for-Women-Gift-Packed/17247267554'),
  watch: it('JeenMata','Gold oval watch',19.00,'b81977d9cdc3e7b3b7878b4a1850a959','JeenMata-Women-s-Luxury-Gold-Watch-White-Oval-Dial-with-Gold-Accents-Gold-Stainless-Steel-Bracelet-Water-Resistant-Wrist-Watch/20869102168'),
  shades: it('Foster Grant','Sunsentials sunglasses',10.97,'c2311cb6c4273faba90a4c0f152f8f93','Sunsentials-By-Foster-Grant-Women-s-Cat-Eye-Sunglasses-Multi-Color/556671971'),
  claw: it('Gimme Beauty','Jumbo claw clip',7.94,'edf77b19fa63f92809f7683b45070fe9','Gimme-Beauty-Claw-Clip-Thick-Rectangle-Xtra-Large-Double-Teeth-Black-1-Ct/5809878575'),
  headphones: it('onn.','Wireless over-ear headphones',29.88,'a27eb98f8b1db948f37a91129e14e1bb','onn-Hushbyte-Wireless-Over-Ear-Headphones-with-Memory-Foam-and-HD-Sound-Black/18833161855'),
  camera: it('Kodak','PIXPRO C1 digital camera',89.99,'bf4a990c90cb05beaa02fc46c49f8040','Kodak-PIXPRO-C1-Digital-Camera-180-Degree-Flip-Screen-4X-Optical-Zoom-13MP-Sensor-Compact-Point-Shoot-Camera-1080P-Full-HD-Video-Travel-Vlogging-Blac/16219804749'),
  matcha: it('Morning Made','Vanilla matcha latte mix',6.97,'c89802c398a9a452fe4eb56d80a59135','Morning-Made-Ceremonial-Grade-Organic-Matcha-Latte-Powder-Vanilla-10-Servings/18657374784'),
  owala: it('Owala','FreeSip bottle, 32 oz',27.97,'8f275765d1610d91b351d69cf22e9df0','Owala-FreeSip-Stainless-Steel-Water-Bottle-32oz-Cloud-9-Light-Purple/5463563151'),
  toy: it('BARK','Toaster Pup dog toy',8.94,'869648e83236713d27a6a8320fd81a01','BARK-Box-Toaster-Pup-Pastry-Squeaky-Crinkle-Plush-Dog-Toy/14719415381')
};
var CATS = [
  {id:'top',label:'TOPS',list:['argyle','stripe','camel','shirt','cardi_red','cardi_fair','tee']},
  {id:'bottom',label:'BOTTOMS',list:['jeans','barrel','blacktrouser','olive','skirt','trousers']},
  {id:'shoes',label:'SHOES',list:['bowloafer','maryjane','leopard','boots','flats_caged','flats_white']},
  {id:'bag',label:'BAGS',list:['woven','suede','plaidbag','navybag','bag_chain','bag_tote']},
  {id:'acc',label:'JEWELRY',list:['hoops','scarf','watch','shades','claw']},
  {id:'extra',label:'EXTRAS',list:['headphones','camera','matcha','owala','toy']}
];
var LOOKS = [
  {name:'Argyle Prep',p:['argyle','jeans','bowloafer','woven','hoops','headphones']},
  {name:'Camel & Olive',p:['camel','olive','leopard','suede','scarf','matcha']},
  {name:'Quiet Stripes',p:['stripe','blacktrouser','flats_caged','bag_chain','watch','camera']},
  {name:'Tartan Season',p:['cardi_red','skirt','boots','bag_chain','hoops','camera']},
  {name:'Sunday Errands',p:['shirt','barrel','maryjane','plaidbag','shades','toy']},
  {name:'Library Plaid',p:['cardi_fair','trousers','bowloafer','navybag','claw','headphones']},
  {name:'Off-Duty',p:['tee','barrel','flats_white','bag_tote','shades','owala']}
];
var FLAT = [{x:200,y:90,w:220,h:250,rot:-3},{x:410,y:110,w:170,h:350,rot:2},{x:200,y:350,w:200,h:130,rot:-5},{x:580,y:70,w:160,h:200,rot:6},{x:40,y:140,w:150,h:150,rot:-8},{x:40,y:300,w:150,h:150,rot:4}];

Object.keys(ITEMS).forEach(function(k){ ITEMS[k].img = 'img/' + k + '.png'; });
