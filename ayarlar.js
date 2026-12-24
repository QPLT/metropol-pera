// DÜZENLENECEK TEK DOSYA
window.AYAR = {
  proje: "Metropol",
  blok: "Pera",
  konum: "Yıldırım Beyazıt Mah., Kütahya",

  // WhatsApp numarası: ülke koduyla, boşluksuz. Örnek: "905321234567"
  // Boş bırakılırsa WhatsApp açılır ama kişiyi ziyaretçi seçer.
  whatsapp: "905393002407",
  // Aylık kira getirisi (TL), daire tipine göre.
  kira: { "1+1": 30000, "2+0": 35000 },

  // Satılan dairelerin numaraları (1-45). Örnek: [4, 12, 27]
  satilan: [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 16, 20, 21, 22, 23, 24, 25, 28, 29, 30, 31, 32, 33, 34, 35, 36, 38, 41],

  // Bir kattaki 9 daire. Her katta aynı plan tekrar eder.
  // Alanlar "Normal Kat Etüt" planındaki değerlerdir.
  // render: true olan daire, görsellerdeki dairenin kendisidir.
  // oda: [ad, m², tür, [x, y, genişlik, yükseklik]]
  tipler: [
    { tip: "1+1", alan: 52, sinir: "494,289 667,289 667,220 798,220 798,637 671,637 671,563 494,563", oda: [
      ["Salon", 23, "salon", [498,293,170,268]], ["Yatak odası", 12, "yatak", [673,314,123,192]], ["Giyinme", 2.5, "", [673,510,123,55]], ["Banyo", 4.2, "banyo", [673,569,123,66]], ["Balkon", 5.5, "balkon", [667,220,131,90]] ] },
    { tip: "1+1", alan: 52, sinir: "285,402 494,402 494,718 394,718 394,628 285,628 285,718 104,718 104,570 131,570 131,520 235,428 285,428", oda: [
      ["Salon", 23, "salon", [288,406,204,220]], ["Yatak odası", 12.6, "yatak", [107,573,177,143]], ["Banyo", 4, "banyo", [396,631,97,85]], ["Balkon", 8, "balkon", [133,428,150,140]] ] },
    { tip: "2+0", alan: 65.5, sinir: "104,720 289,720 289,630 394,630 394,720 494,720 494,1054 286,1054 286,987 104,987", oda: [
      ["Salon", 23.4, "salon", [291,723,201,227]], ["Mutfak", 11, "mutfak", [107,723,179,121]], ["Yatak odası", 12, "yatak", [107,850,179,134]], ["Banyo", 4, "banyo", [291,633,102,85]], ["Balkon", 10, "balkon", [287,954,206,99]] ] },
    { tip: "1+1", alan: 52, sinir: "670,637 798,637 798,1054 494,1054 494,776 670,776", oda: [
      ["Salon", 23, "salon", [498,780,169,271]], ["Yatak odası", 12, "yatak", [673,770,123,190]], ["Giyinme", 2.5, "", [673,711,123,55]], ["Banyo", 4.2, "banyo", [673,640,123,67]], ["Balkon", 5.5, "balkon", [672,965,125,88]] ] },
    { tip: "1+1", alan: 53, sinir: "798,637 927,637 927,733 1085,733 1085,1054 798,1054", oda: [
      ["Salon", 24, "salon", [930,737,152,314]], ["Yatak odası", 12, "yatak", [801,770,123,190]], ["Giyinme", 2.5, "", [801,711,123,55]], ["Banyo", 4.2, "banyo", [801,640,123,67]], ["Balkon", 5.5, "balkon", [800,965,125,88]] ] },
    { tip: "1+1", render: true, alan: 49.5, sinir: "1144,704 1270,704 1270,774 1393,774 1395,1054 1085,1054 1085,774 1144,774", oda: [
      ["Salon", 23, "salon", [1088,778,165,273]], ["Yatak odası", 12.2, "yatak", [1258,778,133,182]], ["Banyo", 4, "banyo", [1147,707,121,65]], ["Balkon", 6, "balkon", [1260,965,134,88]] ] },
    { tip: "1+1", alan: 50, sinir: "1144,411 1461,411 1461,537 1429,537 1429,777 1300,777 1300,704 1144,704", oda: [
      ["Salon", 23, "salon", [1147,538,279,164]], ["Yatak odası", 12, "yatak", [1147,414,197,118]], ["Banyo", 4, "banyo", [1302,707,125,67]], ["Balkon", 6.5, "balkon", [1350,413,110,122]] ] },
    { tip: "2+0", alan: 61, sinir: "1110,90 1461,90 1461,409 1085,409 1085,198 1081,196 1081,120", oda: [
      ["Salon", 23, "salon", [1088,203,220,204]], ["Yatak odası 1", 12, "yatak", [1313,94,144,168]], ["Yatak odası 2", 10, "yatak", [1313,267,144,140]], ["Banyo", 4.1, "banyo", [1227,94,82,106]], ["Balkon", 7.4, "balkon", [1082,91,141,104]] ] },
    { tip: "1+1", alan: 51.5, sinir: "925,196 1085,196 1085,498 925,498 925,637 800,637 800,220 925,220", oda: [
      ["Salon", 22.6, "salon", [929,200,153,295]], ["Yatak odası", 12, "yatak", [802,314,122,192]], ["Giyinme", 2.5, "", [802,510,122,55]], ["Banyo", 4.2, "banyo", [802,569,122,66]], ["Balkon", 5.5, "balkon", [801,221,123,89]] ] }
  ],

  // Oda görselleri. bos: aynı açının eşyasız hali (varsa)
  gorsel: {
    salon: [ {d:"salon-sol",bos:"bos-salon-render1"}, {d:"salon-sag",bos:"bos-salon-render2"}, {d:"salon-arka-orta"}, {d:"salon-arka-sag"}, {d:"salon-arka-sol"}, {d:"salon-on-orta"}, {d:"salon-on-sag"}, {d:"salon-on-sol"} ],
    yatak: [ {d:"yatak-odasi-1",bos:"bos-yatak-odasii-render1"}, {d:"yatak-odasi-2"}, {d:"yatak-odasi-3"}, {d:"yatak-odasi-4"} ],
    banyo: [ {d:"banyo1",bos:"bos-banyo1"}, {d:"banyo2",bos:"bos-banyo2"}, {d:"banyo3",bos:"bos-banyo3"} ],
    balkon: [ {d:"balkon"} ]
  },

  // Dairede çekilmiş gerçek fotoğraflar. es: aynı açının tasarım görseli (varsa, karşılaştırma açılır)
  gercek: {
    salon: [ {d:"g-salon-1",es:"t-salon-1"}, {d:"g-salon-2",tv:[90,900,610,460]}, {d:"g-salon-3",es:"t-salon-3"}, {d:"g-salon-4"}, {d:"g-salon-5"}, {d:"g-salon-6"}, {d:"g-salon-7"}, {d:"g-salon-8"}, {d:"g-salon-9"}, {d:"g-salon-10"}, {d:"g-salon-11"}, {d:"g-salon-12"}, {d:"g-salon-13"}, {d:"g-salon-14"}, {d:"g-salon-15"}, {d:"g-salon-16"} ],
    yatak: [ {d:"g-yatak-1",es:"t-yatak-1"}, {d:"g-yatak-2",es:"t-yatak-2"}, {d:"g-yatak-3",es:"t-yatak-3"}, {d:"g-yatak-4"}, {d:"g-yatak-5"}, {d:"g-yatak-6"}, {d:"g-yatak-7"}, {d:"g-yatak-8"}, {d:"g-yatak-9"}, {d:"g-yatak-10"}, {d:"g-yatak-11"}, {d:"g-yatak-12"} ],
    banyo: [ {d:"g-banyo-1"}, {d:"g-banyo-2"}, {d:"g-banyo-3"}, {d:"g-banyo-4"}, {d:"g-banyo-5"} ],
    balkon: [ {d:"g-balkon-1"}, {d:"g-balkon-2"}, {d:"g-balkon-3"}, {d:"g-balkon-4"}, {d:"g-balkon-5"} ]
  },

  // Dairelerin kendi fotoğrafları. takim: daire numarası -> fotoğraf takımı. Sayılar odadaki fotoğraf adedi (img/d1-salon-1.jpg ...).
  // Burada olmayan dairelerde örnek dairenin fotoğrafları "örnek daire" yazısıyla görünür.
  takim: { 10: 1, 19: 1, 37: 1, 39: 2, 40: 3 },
  takimFoto: {
    1: { salon: 5, yatak: 5, giyinme: 2, banyo: 2, balkon: 2 },
    2: { salon: 3, mutfak: 5, yatak: 3, banyo: 3, balkon: 4 },
    3: { salon: 5, yatak: 4, giyinme: 2, banyo: 2, balkon: 2 }
  },

  // Çevre bölümü: video klasöründeki drone çekimleri. [dosya, başlık, açıklama]
  cevre: [
    ["pera","Konum","Bina tamamlandı, iskân alındı, yaşam başladı."],
    ["cephe","Zemin kat","Necati Akar Türk Mutfağı ve Hacıbey Kuruyemiş binanın altında."],
    ["zemin","Ön cephe","Binanın ana yoldan görünüşü."],
    ["yol","Ulaşım","İstanbul-Antalya yolu binanın önünden geçiyor."],
    ["sehir","Şehir","Yolun karşısında yerleşik mahalleler var."]
  ],

  // Sahibinden ilanları. Daire numarası: "ilan adresi". Örnek: 42: "https://www.sahibinden.com/ilan/..."
  ilan: {
    // "*": satıştaki tüm dairelerde gösterilen proje ilanı
    "*": "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-kutahya-nin-en-iyisi-metropol-pera-satista-1324244191/detay"
  },

  // Daire videoları (TV'ye dokununca açılır). Daire numarası: "video/dosya.mp4"
  // "*" yazılırsa videosu olmayan bütün dairelerde o video açılır.
  video: {}
};
