// Kullanıcıdan Alınan Bilgilerle Dinamik Alışveriş Listesi Oluşturma


function urunleriEkle(adet) {
  let urunler = [];

  for (let i = 1; i <= adet; i++) {
    let urun = prompt(`${i}. ürünü yazınız.`);

    urunler.push(urun);
  }

  return urunler;
}


let girilenUrunSayisi = Number(prompt("Kaç adet sayı eklemek istiyorsunuz?"));

let alisverisListesi = urunleriEkle(girilenUrunSayisi);

console.log(`Alışveriş Listesi: ${alisverisListesi}`);
console.log("Listedeki Ürün Sayısı:", alisverisListesi.length);