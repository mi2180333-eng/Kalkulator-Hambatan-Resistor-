const warna = {
  hitam: "#000000",
  coklat: "#8B4513",
  merah: "#FF0000",
  oranye: "#FFA500",
  kuning: "#FFFF00",
  hijau: "#008000",
  biru: "#0000FF",
  ungu: "#800080",
  abu: "#808080",
  putih: "#FFFFFF",
  emas: "#FFD700",
  perak: "#C0C0C0"
};

const nilaiWarna = {
  hitam: 0, coklat: 1, merah: 2, oranye: 3, kuning: 4,
  hijau: 5, biru: 6, ungu: 7, abu: 8, putih: 9
};

const multiplier = {
  hitam: 1, coklat: 10, merah: 100, oranye: 1000, kuning: 10000,
  hijau: 100000, biru: 1000000, emas: 0.1, perak: 0.01
};

const tolerance = {
  coklat: "±1%", merah: "±2%", hijau: "±0.5%", biru: "±0.25%",
  ungu: "±0.1%", abu: "±0.05%", emas: "±5%", perak: "±10%"
};

function isiPilihan() {
  const color1 = document.getElementById("color1");
  const color2 = document.getElementById("color2");
  const color3 = document.getElementById("color3");
  const color4 = document.getElementById("color4");

  for (let w in warna) {
    color1.innerHTML += `<option value="${w}">${w}</option>`;
    color2.innerHTML += `<option value="${w}">${w}</option>`;
  }
  for (let m in multiplier) {
    color3.innerHTML += `<option value="${m}">${m}</option>`;
  }
  for (let t in tolerance) {
    color4.innerHTML += `<option value="${t}">${t}</option>`;
  }
}

function hitungResistor() {
  const b1 = document.getElementById("color1").value;
  const b2 = document.getElementById("color2").value;
  const b3 = document.getElementById("color3").value;
  const b4 = document.getElementById("color4").value;

  const nilai = (nilaiWarna[b1] * 10 + nilaiWarna[b2]) * multiplier[b3];
  document.getElementById("hasil").innerText = `Nilai Resistor: ${nilai} Ω ${tolerance[b4]}`;

  // Ubah warna gelang resistor
  document.getElementById("band1").style.background = warna[b1];
  document.getElementById("band2").style.background = warna[b2];
  document.getElementById("band3").style.background = warna[b3];
  document.getElementById("band4").style.background = warna[b4];
}

isiPilihan();
