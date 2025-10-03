let keranjang = [];
let total = 0;

function tambahProduk(nama, harga) {
  keranjang.push({ nama, harga });
  total += harga;
  updateKeranjang();
}

function updateKeranjang() {
  const list = document.getElementById("listKeranjang");
  list.innerHTML = "";
  keranjang.forEach((item) => {
    let row = `<tr>
      <td>${item.nama}</td>
      <td>Rp ${item.harga}</td>
    </tr>`;
    list.innerHTML += row;
  });
  document.getElementById("total").textContent = total;
}

function hitungKembalian() {
  let bayar = document.getElementById("bayar").value;
  if (bayar === "" || bayar < total) {
    alert("Uang tidak cukup!");
    return;
  }
  let kembalian = bayar - total;
  document.getElementById("kembalian").textContent =
    "Kembalian: Rp " + kembalian;
}
