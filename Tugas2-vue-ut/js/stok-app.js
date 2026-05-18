var app = new Vue({
  el: '#app',
  // Organisasi kode Vue.js yang umum: data, computed, watch, methods
  data: {
    upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
    kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
    stok: [
      {kode: "EKMA4116",judul: "Pengantar Manajemen",kategori: "MK Wajib",upbjj: "Jakarta",lokasiRak: "R1-A3",harga: 65000,qty: 28,safety: 20,catatanHTML: "<em>Edisi 2024, cetak ulang</em>"},
      {kode: "EKMA4115",judul: "Pengantar Akuntansi",kategori: "MK Wajib",upbjj: "Jakarta",lokasiRak: "R1-A4",harga: 60000,qty: 7,safety: 15,catatanHTML: "<strong>Cover baru</strong>"},
      {kode: "BIOL4201",judul: "Biologi Umum (Praktikum)",kategori: "Praktikum",upbjj: "Surabaya",lokasiRak: "R3-B2",harga: 80000,qty: 12,safety: 10,catatanHTML: "Butuh <u>pendingin</u> untuk kit basah"},
      {kode: "FISIP4001",judul: "Dasar-Dasar Sosiologi",kategori: "MK Pilihan",upbjj: "Makassar",lokasiRak: "R2-C1",harga: 55000,qty: 2,safety: 8,catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder"}
    ],

    filterDaerah: '',
    filterKategori: '',
    filterReorder: false,
    sortBy: '',
    newStok: { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: '' },
    isEditingStok: false,
    editStokIndex: -1
  },
  computed: {
    // computed property untuk menghasilkan daftar stok yang sudah difilter dan diurutkan
    filteredAndSortedStok() {
      let result = this.stok;

      if (this.filterDaerah) {
        result = result.filter(s => s.upbjj === this.filterDaerah);
      }

      if (this.filterKategori) {
        result = result.filter(s => s.kategori === this.filterKategori);
      }

      if (this.filterReorder) {
        result = result.filter(s => s.qty < s.safety || s.qty === 0);
      }

      if (this.sortBy === 'judul') {
        result = result.slice().sort((a, b) => a.judul.localeCompare(b.judul));
      } else if (this.sortBy === 'stock') {
        result = result.slice().sort((a, b) => a.qty - b.qty);
      } else if (this.sortBy === 'harga') {
        result = result.slice().sort((a, b) => a.harga - b.harga);
      }

      return result;
    }
  },
  watch: {
    // watcher memantau perubahan filterDaerah untuk mereset kategori jika daerah dikosongkan
    filterDaerah(newVal) {
      if (!newVal) this.filterKategori = '';
    },
    stok: {
      // watcher deep memonitor perubahan pada array stok secara keseluruhan
      handler(newVal) {
        console.log("Sistem memantau perubahan data Stok Bahan Ajar. Total Item:", newVal.length);
      },
      deep: true
    }
  },
  methods: {
    // methods menangani reset filter, edit stok, simpan stok, dan reset form
    resetFilter() {
      this.filterDaerah = '';
      this.filterKategori = '';
      this.filterReorder = false;
      this.sortBy = '';
    },
    editStok(item) {
      this.isEditingStok = true;
      this.editStokIndex = this.stok.findIndex(s => s.kode === item.kode);
      this.newStok = { ...this.stok[this.editStokIndex] };
    },
    saveStok() {
      if (this.isEditingStok) {
        this.stok.splice(this.editStokIndex, 1, { ...this.newStok });
      } else {
        this.stok.push({ ...this.newStok });
      }

      this.resetStokForm();
    },
    resetStokForm() {
      this.isEditingStok = false;
      this.editStokIndex = -1;
      this.newStok = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: '' };
    }
  }
});
