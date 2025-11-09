// Secara sederhana penulisan if pada JavaScript yaitu
// if (kondisi) {
//    code yang dijalankan jika kondisi bernilai true
// }

// atau seperti berikut
// if (kondisi1){
//    code jika kondisi1 bernilai true
// } else if (kondisi2){
//    code jika kondisi2 bernilai true
// } else {
//    code jika kondisi sebelumnya false semua
// }

const harga = 20000;

if (harga >= 10000) {
  console.log('Mahal');
} else if (harga > 5000) {
  console.log('Sedang');
} else if (harga > 0 && harga < 5000) {
  console.log('Murah');
};