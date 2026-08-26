/* =========================================================
   Uguider — data
========================================================= */
const REGIONS = ['Kampala & Central','Western','Northwestern','Northern','Eastern'];
const UGX_RATE = 3650;

const SITES = [
 {id:'murchison',name:'Murchison Falls National Park',type:'Wildlife',region:'Northwestern',lat:2.847,lon:31.708,fee:80,dist:'300 km · 7–8 h',scene:'waterfall',best:'Dec – Feb (dry season)',
  blurb:'Uganda’s biggest park, where the Nile squeezes through a 7 m gorge in a roar you feel in your chest.',
  tags:['Big Five','Boat safari','Paraa hot springs','Sunset game drive']},
 {id:'bwindi',name:'Bwindi Impenetrable National Park',type:'Wildlife',region:'Western',lat:-1.032,lon:29.602,fee:700,dist:'400 km · 9–10 h',scene:'gorilla',best:'Jun – Aug, Dec – Feb',
  blurb:'Home to half the world’s remaining mountain gorillas — trek through misty, drumming jungle to meet them.',
  tags:['Gorilla trekking','Chimpanzees','Batwa trail','1,100+ plant species']},
 {id:'qe',name:'Queen Elizabeth National Park',type:'Wildlife',region:'Western',lat:0.42,lon:30.60,fee:60,dist:'230 km · 5 h',scene:'savanna',best:'Jun – Sep',
  blurb:'The country’s most visited park: Kazinga Channel boat rides, Ishasha tree-top lions and endless savanna.',
  tags:['Kazinga Channel','Ishasha giraffe','Big cats','Uganda kobs']},
 {id:'bunyonyi',name:'Lake Bunyonyi',type:'Lake',region:'Western',lat:-1.53,lon:29.75,fee:5,dist:'260 km · 6 h',scene:'lake',best:'Year-round',
  blurb:'The “Lake of Peace” — 29 islands in deep, clear water; one of the few lakes in East Africa safe to swim.',
  tags:['Island tours','Swimming','Hiking','Village visits']},
 {id:'jinja',name:'Jinja — Source of the Nile',type:'Adventure',region:'Eastern',lat:0.43,lon:33.20,fee:0,dist:'85 km · 1.5 h',scene:'river',best:'Year-round',
  blurb:'Where the White Nile leaves Lake Victoria — world-class white-water rafting, zip-lining and beach bars.',
  tags:['Rafting (Class III–V)','Zip line','Canoeing','Sunset beaches']},
 {id:'rwenzori',name:'Rwenzori Mountains',type:'Hiking',region:'Western',lat:0.65,lon:29.90,fee:80,dist:'250 km · 6 h',scene:'mountains',best:'Jun – Aug, Dec – Jan',
  blurb:'The “Mountains of the Moon” — a 5-day trek past giant lobelia, glaciers and Margherita Peak (5,109 m).',
  tags:['Margherita Peak','Glaciers','Garden of Eden camp','4-day option']},
 {id:'kidepo',name:'Kidepo Valley National Park',type:'Wildlife',region:'Northern',lat:3.29,lon:34.10,fee:40,dist:'900 km · fly recommended',scene:'savanna',best:'Dec – Feb',
  blurb:'Remote, dramatic and wild — 400+ bird species, cheetah and ostrich across a vast Rift Valley.',
  tags:['Cheetah','Nyia-kaire falls','Moyo Island','Bush walk']},
 {id:'elgon',name:'Mount Elgon',type:'Hiking',region:'Eastern',lat:1.08,lon:34.55,fee:30,dist:'300 km · 7 h',scene:'crater',best:'Jun – Aug',
  blurb:'World’s largest volcanic caldera — a 3-day crater-rim trek ending at Sipi Falls over three tiers.',
  tags:['Crater rim trek','Sipi Falls','Sambabula forest','2-day option']},
 {id:'kampala',name:'Kampala City',type:'City',region:'Kampala & Central',lat:0.35,lon:32.58,fee:0,dist:'Your home base',scene:'city',best:'Year-round',
  blurb:'The “City of Flowers” — museums, markets, rooftop bars and the Kabalagala riverfront in the capital.',
  tags:['Uganda Museum','Owino market','Kabalagala','Rooftop bars']},
 {id:'entebbe',name:'Entebbe & Lake Victoria',type:'Lake',region:'Kampala & Central',lat:-0.05,lon:32.43,fee:0,dist:'40 km · 1 h',scene:'beach',best:'Year-round',
  blurb:'Lake Victoria’s lakeside gateway — botanical gardens, fishing villages and ferries to the Ssese Islands.',
  tags:['Botanical Gardens','Fishing','Ssese ferries','Beach resorts']},
 {id:'semliki',name:'Semliki National Park',type:'Nature',region:'Western',lat:1.05,lon:29.95,fee:30,dist:'300 km · 8 h',scene:'forest',best:'Jun – Sep',
  blurb:'The “Valley of the Apes” — Ituri rainforest, easy chimp tracking, hot springs and a canopy walkway.',
  tags:['Chimpanzees','Red colobus','Canopy walkway','Hot springs']},
 {id:'ssese',name:'Ssese Islands',type:'Lake',region:'Kampala & Central',lat:-0.85,lon:31.85,fee:10,dist:'130 km + ferry',scene:'islands',best:'Dec – Mar',
  blurb:'84 islands of coral reefs, fishing villages and quiet beaches on the southern shore of Lake Victoria.',
  tags:['Coral reefs','Beaches','Village culture','Boat trips']},
 {id:'mabira',name:'Mabira Forest Reserve',type:'Nature',region:'Kampala & Central',lat:0.55,lon:32.92,fee:10,dist:'40 km · 1 h',scene:'forest',best:'Year-round',
  blurb:'43 km² of dry equatorial forest on Kampala’s doorstep — canopy walkway, 360+ birds, forest chimps.',
  tags:['Canopy walkway','Birding','Chimpanzees','Forest trails']}
];

const STAYS = [
 {id:'fourseasons',name:'Four Seasons Uganda, Kibaro',type:'Resort',region:'Kampala & Central',area:'Entebbe, lakeshore',lat:-0.08,lon:32.45,price:450,rating:4.8,stars:5,scene:'beach',
  perks:['Lakeside beach','Full spa','Airport 10 min','Pools & gym'],blurb:'Uganda’s benchmark luxury resort on the shore of Lake Victoria.'},
 {id:'sheraton',name:'Sheraton Kampala',type:'Hotel',region:'Kampala & Central',area:'Kabala, Kampala',lat:0.32,lon:32.58,price:260,rating:4.6,stars:5,scene:'city',
  perks:['Pool','Golf course','Business centre','City views'],blurb:'The capital’s classic full-service five-star, minutes from Kabalagala.'},
 {id:'imperial',name:'The Imperial Hotel',type:'Hotel',region:'Kampala & Central',area:'Kabalagala, Kampala',lat:0.36,lon:32.56,price:120,rating:4.5,stars:4,scene:'city',
  perks:['Rooftop bar','Boutique suites','Riverfront walk'],blurb:'A small, smart boutique hotel with a great roof-top and the Nile at your door.'},
 {id:'safara',name:'Safara Lodge, Murchison',type:'Lodge',region:'Northwestern',area:'Paraa, Nile banks',lat:2.95,lon:31.70,price:380,rating:4.9,stars:5,scene:'lodge',
  perks:['On the Nile','Bush walks','Sunset cruise','Guided birding'],blurb:'Elegant safari lodge at the foot of the falls, right on the white Nile.'},
 {id:'rvview',name:'Rwenzori View Lodge',type:'Lodge',region:'Northwestern',area:'Pakuba, Murchison',lat:2.90,lon:31.65,price:150,rating:4.5,stars:4,scene:'lodge',
  perks:['Nile views','Birding trails','Family rooms'],blurb:'Quiet riverside lodge beloved by birders and budget-conscious savourers.'},
 {id:'chanikana',name:'Chanikana Lodge, Queen Elizabeth',type:'Lodge',region:'Western',area:'Kasujji, in-park',lat:0.50,lon:30.80,price:220,rating:4.7,stars:4,scene:'lodge',
  perks:['Inside the park','Kazinga views','Game drives','Swimming pool'],blurb:'Wakes you up to kobs on the channel — the in-park classic for QE.'},
 {id:'gorillacamp',name:'Gorilla Forest Camp, Bwindi',type:'Lodge',region:'Western',area:'Buhoma, Bwindi gate',lat:-1.00,lon:29.55,price:450,rating:4.9,stars:5,scene:'lodge',
  perks:['At the park gate','Volcano views','Cultural dances','Trek briefings'],blurb:'The gateway to gorilla country — mist from Bwindi rolling in at dawn.'},
 {id:'craterlake',name:'Crater Lake Lodge, Bunyonyi',type:'Lodge',region:'Western',area:'Lake Bunyonyi shore',lat:-1.53,lon:29.72,price:250,rating:4.7,stars:4,scene:'beach',
  perks:['Lakeshore beach','Boat tours','Trails to Kigezi Hill'],blurb:'Lakeside verandas over crystal water, with a hill trail out the front door.'},
 {id:'h2o',name:'Finest H2O Resort, Jinja',type:'Resort',region:'Eastern',area:'Nile beach, Jinja',lat:0.45,lon:33.22,price:180,rating:4.6,stars:4,scene:'beach',
  perks:['Private beach','Pool','Adventure desk','Beach bar'],blurb:'The rafters’ home base — drop in, drop out, raft, repeat.'},
 {id:'mtelgon',name:'Mount Elgon Hotel & Spa',type:'Hotel',region:'Kampala & Central',area:'Entebbe lakeshore',lat:-0.10,lon:32.44,price:90,rating:4.3,stars:3,scene:'beach',
  perks:['Lakeside','Gardens','Spa','Great value'],blurb:'Reliable lakeside comfort at a friendly price, minutes from the airport.'},
 {id:'sseseresort',name:'Ssese Island Resort',type:'Resort',region:'Kampala & Central',area:'Kigole Island, Ssese',lat:-0.85,lon:31.80,price:110,rating:4.4,stars:3,scene:'islands',
  perks:['Island seclusion','Fishing','Coral snorkelling'],blurb:'Switch off on Lake Victoria — fish, swim and stare at the horizon.'},
 {id:'kidepolodge',name:'Kidepo Lodge',type:'Lodge',region:'Northern',area:'Kidepo Valley, in-park',lat:3.30,lon:34.05,price:200,rating:4.6,stars:4,scene:'lodge',
  perks:['In the valley','Airstrip','Cultural shows','Sundowners'],blurb:'The only in-park lodge in the north — big-game country at the doorstep.'},
 {id:'kibuye',name:'Kibuye Resort, Mbarara',type:'Resort',region:'Kampala & Central',area:'Mbarara city',lat:-0.65,lon:30.65,price:140,rating:4.4,stars:3,scene:'city',
  perks:['Pool','Restaurant','Gateway to Rwenzori'],blurb:'The base camp for western Uganda — rest here, explore all around.'}
];

const CLUBS = [
 {id:'zephyr',name:'Club Zephyr',type:'Club',region:'Kampala & Central',area:'Kololo, Kampala',lat:0.35,lon:32.59,pl:2,vibe:'Kampala’s pulse — hip-hop, Amapiano and afrobeats till the small hours.',hours:'10 pm – 3 am',music:['Afrobeats','Hip-hop','Amapiano'],scene:'club'},
 {id:'brew',name:'Brew Café',type:'Live music',region:'Kampala & Central',area:'Entebbe, lakeshore',lat:-0.05,lon:32.43,pl:2,vibe:'Riverside live music and craft brews with a view of Lake Victoria.',hours:'4 pm – 11 pm',music:['Live bands','Jazz','Acoustic'],scene:'club'},
 {id:'thegreen',name:'The Green',type:'Bar',region:'Kampala & Central',area:'Makerere, Kampala',lat:0.31,lon:32.55,pl:1,vibe:'The lively campus bar — big screens, louder friends, endless football.',hours:'12 pm – 12 am',music:['Sports','DJ sets'],scene:'club'},
 {id:'lapiazza',name:'La Piazza',type:'Live music',region:'Kampala & Central',area:'Kampala CBD',lat:0.34,lon:32.58,pl:2,vibe:'Lanai-style nights: live soul, cocktails and late food under the lights.',hours:'6 pm – 1 am',music:['Live soul','Ska','Covers'],scene:'club'},
 {id:'kichuwu',name:'Kichuwu',type:'Bar',region:'Kampala & Central',area:'Kabalagala, Kampala',lat:0.36,lon:32.60,pl:2,vibe:'Beach bar on the Nile — chilled by day, a proper party after dark.',hours:'10 am – 2 am',music:['DJ','Afrobeats'],scene:'club'},
 {id:'safari',name:'Safari Café',type:'Live music',region:'Kampala & Central',area:'Ntinda, Kampala',lat:0.33,lon:32.59,pl:1,vibe:'Jazz and soul nights in a leafy courtyard, famous for its coffee.',hours:'12 pm – 10 pm',music:['Jazz','Soul','Acoustic'],scene:'club'},
 {id:'jinjaclub',name:'Jinja Beach Club',type:'Club',region:'Eastern',area:'Nile beach, Jinja',lat:0.44,lon:33.21,pl:2,vibe:'Nile beach parties after an adrenaline morning on the rapids.',hours:'12 pm – 2 am',music:['DJ','Hip-hop'],scene:'club'},
 {id:'lakeview',name:'Lakeview Beach Bar',type:'Bar',region:'Western',area:'Lake Bunyonyi',lat:-1.52,lon:29.74,pl:1,vibe:'Sunset drinks and acoustic sets on the clearest water in East Africa.',hours:'11 am – 10 pm',music:['Acoustic','Busuku'],scene:'club'},
 {id:'rooftop',name:'Nile Nights Rooftop',type:'Club',region:'Kampala & Central',area:'Kampala, CBD',lat:0.32,lon:32.58,pl:3,vibe:'Skyline mixers and late-night DJs over the city of flowers.',hours:'6 pm – 3 am',music:['House','Afrobeats','DJ sets'],scene:'club'}
];

const EVENTS = [
 {id:'kidepop',title:'Kidepo Culture & Safari Festival',cat:'Culture',region:'Northern',place:'Kidepo Valley',lat:3.29,lon:34.10,date:'2026-08-29',price:35,scene:'savanna',
  blurb:'Local music, dance and craft alongside game drives in the remote Rift Valley.'},
 {id:'ssesen',title:'Ssese Island Music Nights',cat:'Music',region:'Kampala & Central',place:'Ssese Islands',lat:-0.85,lon:31.85,date:'2026-08-30',price:20,scene:'islands',
  blurb:'Open-air afrobeats and gospel sets across the islands — ferries run all day.'},
 {id:'jinjafest',title:'Jinja River & Rafting Festival',cat:'Sport',region:'Eastern',place:'Jinja, White Nile',lat:0.43,lon:33.20,date:'2026-09-05',price:0,scene:'river',
  blurb:'Nile regatta, rafting races and a riverside market at the source of the Nile.'},
 {id:'ugday',title:'64th Independence Day',cat:'Culture',region:'Kampala & Central',place:'Kampala city centre',lat:0.35,lon:32.58,date:'2026-10-09',price:0,scene:'city',
  blurb:'Flag processions, the military parade and fireworks in the capital.'},
 {id:'kjazz',title:'Kampala Jazz Festival',cat:'Music',region:'Kampala & Central',place:'Brew Café & city venues',lat:-0.05,lon:32.43,date:'2026-10-17',price:50,scene:'club',
  blurb:'Two days of East African and international jazz across Kampala’s favourite rooms.'},
 {id:'masaka',title:'Masaka Music Festival',cat:'Music',region:'Kampala & Central',place:'Masaka, Lake Kyoga',lat:-0.65,lon:30.65,date:'2026-11-14',price:15,scene:'lake',
  blurb:'A full day of live busuku, gospel and hip-hop by Lake Kyoga.'},
 {id:'regatta',title:'Lake Bunyonyi Regatta',cat:'Sport',region:'Western',place:'Lake Bunyonyi',lat:-1.53,lon:29.75,date:'2026-11-28',price:10,scene:'lake',
  blurb:'Traditional reed-boat races and village feasts around the Lake of Peace.'},
 {id:'bookfair',title:'Kampala International Book Fair',cat:'Culture',region:'Kampala & Central',place:'Kampala',lat:0.35,lon:32.58,date:'2026-12-10',price:5,scene:'city',
  blurb:'East Africa’s biggest book fair — authors, poetry slams and art stalls.'},
 {id:'xmas',title:'Entebbe Christmas on the Lake',cat:'Culture',region:'Kampala & Central',place:'Entebbe lakeshore',lat:-0.05,lon:32.43,date:'2026-12-24',price:0,scene:'beach',
  blurb:'Lantern lights, carols and a lakeside fireworks display on Christmas Eve.'}
];

const PEOPLE = [
 {id:'sarah',name:'Sarah Nakato',pro:'guide',region:'Western',langs:['English','Swahili','French'],rating:4.9,reviews:132,rate:120,years:9,
  spec:'Gorilla trekking, Batwa culture & birding',bio:'A Batwa-guide certified tracker who has led 300+ gorilla treks. Patient, funny and impossibly early-riser.'},
 {id:'john',name:'John Mukasa',pro:'guide',region:'Northwestern',langs:['English','Swahili','Arabic'],rating:4.8,reviews:98,rate:100,years:11,
  spec:'Safari driving & Murchison Nile boat safaris',bio:'Eleven years of Murchison back roads. Knows every leopard den, hippo pool and sunset point in the park.'},
 {id:'grace',name:'Grace Ahunanya',pro:'guide',region:'Western',langs:['English','Swahili'],rating:4.7,reviews:76,rate:90,years:8,
  spec:'Rwenzori & Elgon treks, camping routes',bio:'Porter-team manager and high-altitude specialist. Makes the 5,109 m summit feel achievable.'},
 {id:'brian',name:'Brian Okello',pro:'guide',region:'Eastern',langs:['English','Swahili'],rating:4.8,reviews:88,rate:80,years:7,
  spec:'White-water rafting, kayaking & Jinja adventures',bio:'Licensed rafting guide on the White Nile since 2019. Calm on Class V, louder at the beach bar.'},
 {id:'lydia',name:'Lydia Namutebi',pro:'guide',region:'Kampala & Central',langs:['English','Swahili','Luganda'],rating:4.9,reviews:154,rate:60,years:6,
  spec:'Kampala city walks, museums, markets & photo spots',bio:'City historian and storyteller — her Owino market tour ends at the best rooftop in Kampala.'},
 {id:'peter',name:'Peter Kato',pro:'guide',region:'Northern',langs:['English','Swahili','Madi'],rating:4.6,reviews:41,rate:110,years:10,
  spec:'Kidepo & Moyo Island expeditions, community visits',bio:'Born in Karmo. Arranges bush walks, crocodile crossings and homestays in Moyo Island.'},
 {id:'aisha',name:'Aisha Kirabo',pro:'guide',region:'Western',langs:['English','Swahili','Runyoro'],rating:4.8,reviews:67,rate:70,years:5,
  spec:'Boat tours: Lake Bunyonyi, Lake Edward & Ssese',bio:'Licensed boat captain and naturalist. Reads the birds, the weather and your itinerary alike.'},
 {id:'david',name:'David Tumusiime',pro:'guide',region:'Western',langs:['English','Swahili'],rating:4.7,reviews:83,rate:95,years:12,
  spec:'Queen Elizabeth & safari game drives, photo safaris',bio:'Twelve seasons on the Kazinga Channel. Positions you where the light, the water and the animals meet.'},
 {id:'nadia',name:'Nadia Ssempala',pro:'photo',region:'Kampala & Central',langs:['English','Luganda'],rating:4.9,reviews:121,rate:150,years:8,
  spec:'Portraits, weddings & city lifestyle',bio:'Kampala’s most-booked portrait photographer — editorial light, natural poses, fast delivery.'},
 {id:'emmanuel',name:'Emmanuel Byaruhanga',pro:'photo',region:'Western',langs:['English','Swahili'],rating:4.8,reviews:95,rate:200,years:10,
  spec:'Wildlife & gorilla safari photography',bio:'Telephoto veteran of Bwindi and QE. Gets the tight gorilla portrait without disturbing the family.'},
 {id:'joshua',name:'Joshua Lubega',pro:'photo',region:'Eastern',langs:['English','Swahili'],rating:4.7,reviews:64,rate:140,years:6,
  spec:'Adventure & action: rafting, Elgon & river life',bio:'Rides the rapids with you (dry, mostly) and delivers the splashing, sun-glare action shots after.'},
 {id:'amina',name:'Amina Wairimu',pro:'photo',region:'Kampala & Central',langs:['English','Swahili'],rating:4.8,reviews:89,rate:120,years:7,
  spec:'Travel, food & editorial photography',bio:'Shot for three East African travel magazines. Her market and food stories have that warm grain.'},
 {id:'kevin',name:'Kevin Mugisha',pro:'photo',region:'Western',langs:['English','Swahili','Runyoro'],rating:4.6,reviews:38,rate:100,years:4,
  spec:'Lakeside & cultural portraits, Bunyonyi',bio:'Based at Lake Bunyonyi — reed boats, island sunsets and the warmest community portraits in the region.'},
 {id:'ruth',name:'Ruth Achen',pro:'photo',region:'Northwestern',langs:['English','Swahili'],rating:4.9,reviews:77,rate:160,years:9,
  spec:'Big-game safari & sunset photography, Murchison',bio:'Murchison sunset is her signature — arrives at the viewing stand two hours early, worth it every time.'}
];

/* Real photos (SVG scene art is kept as automatic fallback) */
const PHOTOS = {
 murchison:'images/murchison.jpg', bwindi:'images/bwindi.jpg', qe:'images/qe.jpg', bunyonyi:'images/bunyonyi.jpg',
 jinja:'images/jinja.jpg', rwenzori:'images/rwenzori.jpg', kidepo:'images/kidepo.jpg', elgon:'images/elgon.jpg',
 kampala:'images/kampala.jpg', entebbe:'images/entebbe.jpg', semliki:'images/semliki.jpg', ssese:'images/ssese.jpg', mabira:'images/mabira.jpg',
 fourseasons:'images/stay-fourseasons.jpg', sheraton:'images/stay-sheraton.jpg', imperial:'images/stay-imperial.jpg',
 safara:'images/stay-safara.jpg', rvview:'images/stay-rvview.jpg', chanikana:'images/stay-chanikana.jpg',
 gorillacamp:'images/stay-gorillacamp.jpg', craterlake:'images/stay-craterlake.jpg', h2o:'images/stay-h2o.jpg',
 mtelgon:'images/stay-mtelgon.jpg', sseseresort:'images/stay-sseseresort.jpg', kidepolodge:'images/stay-kidepolodge.jpg', kibuye:'images/stay-kibuye.jpg',
 zephyr:'images/club-zephyr.jpg', brew:'images/club-brew.jpg', thegreen:'images/club-thegreen.jpg',
 lapiazza:'images/club-lapiazza.jpg', kichuwu:'images/club-kichuwu.jpg', safari:'images/club-safari.jpg',
 jinjaclub:'images/club-jinjaclub.jpg', lakeview:'images/club-lakeview.jpg', rooftop:'images/club-rooftop.jpg',
 kidepop:'images/ev-kidepop.jpg', ssesen:'images/ev-ssesen.jpg', jinjafest:'images/ev-jinjafest.jpg',
 ugday:'images/ev-ugday.jpg', kjazz:'images/ev-kjazz.jpg', masaka:'images/ev-masaka.jpg',
 regatta:'images/ev-regatta.jpg', bookfair:'images/ev-bookfair.jpg', xmas:'images/ev-xmas.jpg'
};

