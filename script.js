let slides =
document.querySelectorAll (".slide");

let index = 0;

function gantiSlide(){

slides[index].classList.remove("active");

index++;

if(index >= slides.length){
    index = 0;
}

slides[index].classList.add("active");

for(let i=0;i<slides.length;i++){
    slides[i].style.display="none";
}

slides[index].style.display="block";
}

for(let i=1;i<slides.length;i++){
    slides[i].style.display="none";
}

function loginBerhasil(){
    window.location.href = "akun.html";
}

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const user = {
      nama,
      email,
      password
    };

    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

  });
}

const registerForm =
document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit", function(e){

e.preventDefault();

const nama =
document.getElementById("nama").value;

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

const konfirmasi =
document.getElementById("konfirmasi").value;

if(password !== konfirmasi){
    alert("Konfirmasi password tidak sama!");
    return;

    function keAkun(){
    window.location.href = "akun.html";
}
}

const user = {
    nama,
    email,
    password
};

localStorage.setItem(
"user",
JSON.stringify(user)
);

document.getElementById("successModal")
.style.display = "flex";

});

}

if(document.getElementById("namaUser")){

const user =
JSON.parse(
localStorage.getItem("user")
);

if(user){

document.getElementById("namaUser")
.innerHTML =
"Nama : " + user.nama;

document.getElementById("emailUser")
.innerHTML =
"Email : " + user.email;

}
}

function logout(){

localStorage.removeItem("user");

window.location.href = "login.html";

}

function tambahKeranjang(
nama,
harga
){

let keranjang =
JSON.parse(
localStorage.getItem("keranjang")
) || [];

keranjang.push({
    nama,
    harga
});

localStorage.setItem(
"keranjang",
JSON.stringify(keranjang)
);

alert("Produk masuk ke keranjang");
}

setInterval(gantiSlide,3000);

if(document.getElementById("namaUser")){

const user =
JSON.parse(localStorage.getItem("user"));

if(user){

document.getElementById("namaUser").innerHTML =
"Nama : " + user.nama;

document.getElementById("emailUser").innerHTML =
"Email : " + user.email;

}

}

function beliProduk(nama, harga, gambar){

const produk = {
    nama,
    harga,
    gambar
};

localStorage.setItem(
"produkDipilih",
JSON.stringify(produk)
);

window.location.href =
"detail-produk.html";

}

if(document.getElementById("namaProduk")){

const produk =
JSON.parse(
localStorage.getItem("produkDipilih")
);

if(produk){

document.getElementById("namaProduk").innerHTML =
produk.nama;

document.getElementById("hargaProduk").innerHTML =
"Rp " +
produk.harga.toLocaleString('id-ID');

document.getElementById("gambarProduk").src =
produk.gambar;

}

}

function lanjutCheckout(){

const produk =
JSON.parse(
localStorage.getItem("produkDipilih")
);

produk.warna =
document.getElementById("warna").value;

produk.jumlah =
document.getElementById("jumlah").value;

localStorage.setItem(
"checkout",
JSON.stringify(produk)
);

window.location.href =
"checkout.html";

}
function tambahJumlah() {
    let jumlah =
    document.getElementById("jumlah");

    jumlah.value =
    parseInt(jumlah.value) + 1;
}

function kurangJumlah() {
    let jumlah =
    document.getElementById("jumlah");

    if (parseInt(jumlah.value) > 1) {
        jumlah.value =
        parseInt(jumlah.value) - 1;
    }
}

function lanjutCheckout(){

    const produk =
    JSON.parse(
        localStorage.getItem("produkDipilih")
    );

    produk.warna =
    document.getElementById("warna").value;

    produk.jumlah =
    document.getElementById("jumlah").value;

    localStorage.setItem(
        "checkout",
        JSON.stringify(produk)
    );

    window.location.href =
    "checkout.html";
}