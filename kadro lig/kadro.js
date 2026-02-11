/* Bu kısımda veri havuzunu tanımladık*/
let kadro = [
  { ad: "Uğurcan", foti: "foto/ugurcan.png", enerjiRenk: "green", guc: 85 },
  { ad: "Singo", foti: "foto/singo.png", enerjiRenk: "green", guc: 89 },
  { ad: "Sanchez",  foti: "foto/sanchez.png", enerjiRenk: "green", guc: 91 },
  { ad: "Abdülkerim", foti: "foto/abdulkerim.png", enerjiRenk: "green", guc: 87 },
  { ad: "Jakobs", foti: "foto/jakobs.png", enerjiRenk: "orange", guc: 85 },
  { ad: "Torreira", foti: "foto/torreira.png", enerjiRenk: "green", guc: 90 },
  { ad: "Lemina", foti: "foto/lemina.png", enerjiRenk: "green", guc: 89 },
  { ad: "Sara", foti: "foto/sara.png", enerjiRenk: "green", guc: 87 },
  { ad: "Noa Lang", foti: "foto/lang.png", enerjiRenk: "green", guc: 85 },
  { ad: "Leroy Sane", foti: "foto/sane.png", enerjiRenk: "green", guc: 89 },
  { ad: "Victor Osimhen", foti: "foto/osimhen.png", enerjiRenk: "green", guc: 96 },
];

/* Sayfadaki html nesnelerini seçtik*/
let futbolcuListesi = document.querySelector("#futbolcuSec");
let futbolcuResmi = document.querySelector("#futbolcu");
let enerjiBar = document.querySelector("#enerji");
let aciklama = document.querySelector("#aciklama");

/* Veri havuzundaki futbolcuları dropdown menüsüne ekledik*/
kadro.forEach(function(futbolcu, index){
    let secenek = document.createElement("option");
    secenek.value = index;
    secenek.text = futbolcu.ad;
    futbolcuListesi.appendChild(secenek);
});

/* Olay yakalayıcıyı tanımladık*/
futbolcuListesi.addEventListener("change",futbolcuGoster);

function futbolcuGoster(){
    let secilen = this.value;
    
        let futbolcu = kadro[secilen];
        futbolcuResmi.src = futbolcu.foti;
        enerjiBar.style.width = futbolcu.guc + "%";
        enerjiBar.style.backgroundColor = futbolcu.enerjiRenk;
        aciklama.innerText = futbolcu.ad + " gücü: " + futbolcu.guc;
    

}