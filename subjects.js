export const SUBJECTS = [
  {
    code: "PAI",
    name: "Pendidikan Agama Islam dan Budi Pekerti",
    topic: "sikap optimis, ikhtiar, dan tawakal, iman kepada hari akhir, jujur dan menepati janji, serta tata cara kurban dan akikah"
  },
  {
    code: "PANCASILA",
    name: "Pendidikan Pancasila",
    topic: "dinamika perwujudan Pancasila, pokok pikiran Pembukaan UUD NRI Tahun 1945, serta kedaulatan Negara Kesatuan Republik Indonesia"
  },
  {
    code: "MATEMATIKA",
    name: "Matematika",
    topic: "bilangan berpangkat dan bentuk akar, persamaan dan fungsi kuadrat, serta transformasi geometri"
  },
  {
    code: "BINDO",
    name: "Bahasa Indonesia",
    topic: "menganalisis teks laporan percobaan, menyusun dan menyampaikan pidato persuasif, serta menelaah unsur pembangun teks cerpen"
  },
  {
    code: "IPA",
    name: "Ilmu Pengetahuan Alam",
    topic: "sistem reproduksi manusia, perkembangbiakan tumbuhan dan hewan, pewarisan sifat, serta listrik statis dan listrik dinamis"
  },
  {
    code: "IPS",
    name: "Ilmu Pengetahuan Sosial",
    topic: "kondisi geografis Benua Asia dan benua lainnya, interaksi antarnegara, serta perubahan sosial budaya dan globalisasi"
  },
  {
    code: "BING",
    name: "Bahasa Inggris",
    topic: "ungkapan harapan dan ucapan selamat, procedure text berupa resep dan petunjuk penggunaan, serta teks label produk"
  },
  {
    code: "PJOK",
    name: "Pendidikan Jasmani, Olahraga, dan Kesehatan",
    topic: "variasi dan kombinasi gerak permainan bola besar dan bola kecil, atletik, beladiri, serta kebugaran jasmani"
  },
  {
    code: "INFORMATIKA",
    name: "Informatika",
    topic: "berpikir komputasional, sistem komputer, jaringan komputer dan internet, serta pengelolaan dan analisis data"
  },
  {
    code: "SENI",
    name: "Seni dan Budaya",
    topic: "konsep dan prosedur berkarya seni lukis, teknik dan bahan seni patung, serta apresiasi karya seni rupa murni"
  },
  {
    code: "MADURA",
    name: "Muatan Lokal: Bahasa Madura",
    topic: "penyusunan dan penyampaian pidhâto, pemahaman legenda Madura, serta penerapan ondhâgghâ bhâsa dalam percakapan"
  },
  {
    code: "ASWAJA",
    name: "Aswaja",
    topic: "konsep ukhuwah islamiyah, wathaniyah, dan basyariyah, sejarah berdirinya NU, serta peran NU dan tokohnya bagi bangsa"
  }
];

export function competencyFromScore(score, subject) {
  const n = Number(score);
  if (!Number.isFinite(n)) return "";
  
  const topic = subject?.topic || "capaian pembelajaran yang diujikan";
  
  if (n >= 90) return `Menunjukkan penguasaan yang sangat baik dalam ${topic}.`;
  if (n >= 80) return `Menunjukkan penguasaan yang baik dalam ${topic}.`;
  if (n >= 70) return `Menunjukkan penguasaan yang cukup dan terus berkembang dalam ${topic}.`;
  if (n >= 60) return `Perlu pendampingan dan peningkatan lebih lanjut dalam ${topic}.`;
  
  return `Memerlukan bimbingan dan pendampingan intensif untuk menguasai ${topic}.`;
}
