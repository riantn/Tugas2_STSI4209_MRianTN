var app = new Vue({
  el: '#app',
  // Struktur Vue.js: data, computed, watch, methods, mounted
  data: {
    pengirimanList: [
      { kode: "REG", nama: "Reguler (3-5 hari)" },
      { kode: "EXP", nama: "Ekspres (1-2 hari)" }
    ],
    paket: [
      { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116","EKMA4115"], harga: 120000 },
      { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201","FISIP4001"], harga: 140000 }
    ],
    tracking: {
      "DO2025-0001": {nim: "123456789",nama: "Rina Wulandari",status: "Dalam Perjalanan",ekspedisi: "JNE",tanggalKirim: "2025-08-25",paket: "PAKET-UT-001",total: 120000,perjalanan: [{ waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" }]}
    },

    newTracking: { nim: '', nama: '', ekspedisi: '', paketKode: '', tanggalKirim: '', total: 0 }
  },
  computed: {
    // computed property menghasilkan nomor DO otomatis berformat DOYYYY-XXXX
    generatedDONumber() {
      const year = new Date().getFullYear();
      let maxSeq = 0;

      Object.keys(this.tracking).forEach(k => {
        if (k.startsWith(`DO${year}-`)) {
          const seq = parseInt(k.split('-')[1]);
          if (seq > maxSeq) maxSeq = seq;
        }
      });

      const nextSeq = maxSeq + 1;
      return `DO${year}-${String(nextSeq).padStart(4, '0')}`;
    },
    selectedPaketDetail() {
      if (!this.newTracking.paketKode) return null;
      return this.paket.find(p => p.kode === this.newTracking.paketKode);
    }
  },
  watch: {
    // watcher memonitor paket pilihan untuk memperbarui total harga secara otomatis
    selectedPaketDetail(newVal) {
      if (newVal) {
        this.newTracking.total = newVal.harga;
      } else {
        this.newTracking.total = 0;
      }
    }
  },
  methods: {
    // methods menangani pembuatan DO baru dan reset form setelah submit
    submitTracking() {
      const doNum = this.generatedDONumber;

      this.$set(this.tracking, doNum, {
        nim: this.newTracking.nim,
        nama: this.newTracking.nama,
        status: "Diproses",
        ekspedisi: this.newTracking.ekspedisi,
        tanggalKirim: this.newTracking.tanggalKirim,
        paket: this.newTracking.paketKode,
        total: this.newTracking.total,
        perjalanan: [{ waktu: new Date().toLocaleString(), keterangan: "DO berhasil Dibuat" }]
      });

      alert(`Berhasil! Nomor DO ${doNum} telah dibuat.`);

      this.newTracking = { nim: '', nama: '', ekspedisi: '', paketKode: '', tanggalKirim: '', total: 0 };
      this.newTracking.tanggalKirim = new Date().toISOString().split('T')[0];
    }
  },
  mounted() {
    this.newTracking.tanggalKirim = new Date().toISOString().split('T')[0];
  }
});
