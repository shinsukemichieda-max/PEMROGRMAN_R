// =========================================================================================
// 1. DATA SOAL (DISIMPAN SEBAGAI VARIABEL JAVASCRIPT)
// Tambahkan field 'rationale' (Pembahasan) untuk umpan balik instan.
// =========================================================================================

const dataSoal = [

 {
    "id": 1,
    "soal": "Pernyataan berikut menjelaskan tentang kemampuan R, kecuali....",
    "opsi_a": "menampilkan data dalam bentuk grafis",
    "opsi_b": "melakukan perhitungan dan manipulasi data secara statistik",
    "opsi_c": "melakukan pengelolaan dan penyimpanan data",
    "opsi_d": "mampu membuat peta tematik",
    "jawaban": "D",
    "rationale": "Pilihan D merupakan jawaban pengecualian sesuai pilihan pada soal sumber."
  },
  {
    "id": 2,
    "soal": "Output yang akan keluar jika Anda menuliskan sebuah fungsi lm tanpa disertai tanda kurung () adalah....",
    "opsi_a": "warning karena kesalahan input",
    "opsi_b": "Anova dari hasil pemodelan",
    "opsi_c": "model fungsi linear",
    "opsi_d": "isi (syntax) dari lm",
    "jawaban": "D",
    "rationale": "Nama fungsi tanpa tanda kurung memanggil/menampilkan objek fungsi, bukan menjalankan model."
  },
  {
    "id": 3,
    "soal": "Perintah untuk menampilkan nama semua objek secara rinci yang namanya dimulai dengan huruf A adalah...",
    "opsi_a": "ls.str(pat=\"^A\")",
    "opsi_b": "ls.str(tap=\"^A\")",
    "opsi_c": "ls.str(pat=\"A\")",
    "opsi_d": "ls.str(tap=\"A\")",
    "jawaban": "A",
    "rationale": "ls.str() menampilkan struktur objek; pat=\"^A\" mencocokkan nama yang diawali A."
  },
  {
    "id": 4,
    "soal": "Jika Anda ingin melihat nama objek yang di dalam namanya terdapat huruf u, digunakan perintah....",
    "opsi_a": "ls (tap=\"u\")",
    "opsi_b": "ls (pat=\"u\")",
    "opsi_c": "sl (tap=\"u\")",
    "opsi_d": "sl (pat=\"u\")",
    "jawaban": "B",
    "rationale": "ls() menampilkan nama objek dan pat digunakan untuk pencocokan pola nama."
  },
  {
    "id": 5,
    "soal": "Kegunaan perintah \"cat\" dalam R adalah untuk....",
    "opsi_a": "memberikan penayangan khusus pada layar untuk nilai variabel yang berada di dalam tanda petik dobel (\"), diikuti tanda garis miring (\\\\), atau kombinasi keduanya",
    "opsi_b": "menentukan mode dari data",
    "opsi_c": "memisahkan kolom yang digunakan dalam file data, misalnya '\\t' digunakan bila anda memakai tab sebagai pemisah kolom",
    "opsi_d": "menentukan apakah style c Escape (misalnya '\\t') akan diproses (default-nya) atau/kah dibaca apa adanya",
    "jawaban": "A",
    "rationale": "cat() menggabungkan dan menampilkan nilai atau teks ke keluaran."
  },
  {
    "id": 6,
    "soal": "Maksud dari perintah dataku<-read.table(\"c://siswa//nilai.txt\") adalah untuk....",
    "opsi_a": "mengimpor data atau menampilkan tabel/frame yang dinamai dataku dari drive C pada folder siswa yang bernama nilai.txt",
    "opsi_b": "membuat tabel/frame dan diletakkan di drive C pada folder siswa yang bernama nilai.txt",
    "opsi_c": "mengganti nama tabel/frame yang bernama nilai.txt yang terletak di drive C, folder siswa, dengan nama dataku.txt",
    "opsi_d": "meletakkan tabel dataku ke drive C pada folder siswa pada file nilai.txt",
    "jawaban": "A",
    "rationale": "read.table() membaca file tabel dan <- menyimpan hasilnya ke objek dataku."
  },
  {
    "id": 7,
    "soal": "Perintah untuk membaca file di R, dengan nama ujian.txt, dan disimpan di drive D komputer adalah....",
    "opsi_a": "read.table(\"D:/ujian.txt\", sep=\",\", header=TRUE)",
    "opsi_b": "read.table(\"D:/ujian\", sep=\",\", header=TRUE)",
    "opsi_c": "read.txt(\"D:/ujian.txt\", sep=\",\", header=TRUE)",
    "opsi_d": "read.txt(\"D:/ujian\", sep=\",\", header=TRUE)",
    "jawaban": "A",
    "rationale": "read.table() digunakan untuk membaca data tabel dari jalur file yang diberikan."
  },
  {
    "id": 8,
    "soal": "Untuk membuat suatu matriks identitas dengan ukuran 3x3 dapat dilakukan dengan perintah...",
    "opsi_a": "Matriks=iden (1,3,3)",
    "opsi_b": "Matriks=iden (3,3,1)",
    "opsi_c": "Matriks=diag (1,3,3)",
    "opsi_d": "Matriks=diag (3,3,1)",
    "jawaban": "C",
    "rationale": "diag(1,3,3) membuat matriks diagonal 3x3 dengan diagonal utama bernilai 1."
  },
  {
    "id": 9,
    "soal": "Perintah untuk membangkitkan suatu data sebanyak 1000 yang mengikuti distribusi eksponensial dengan λ sebesar 4 dan beri nama expo adalah....",
    "opsi_a": "expo=exp(4,1000)",
    "opsi_b": "expo=exp(1000,4)",
    "opsi_c": "expo=rexp(4,1000)",
    "opsi_d": "expo=rexp(1000,4)",
    "jawaban": "D",
    "rationale": "rexp(n, rate) membangkitkan data acak eksponensial; n=1000 dan rate=4."
  },
  {
    "id": 10,
    "soal": "Perintah untuk membuat suatu data deret waktu bulanan sebanyak 50 data mulai bulan Januari tahun 2004 adalah....",
    "opsi_a": "ts (50, frequency=12, start=c (2004,1))",
    "opsi_b": "ts (50, frequency=12, start=2004)",
    "opsi_c": "ts (1:50, frequency=12, start=c (2004,1))",
    "opsi_d": "ts (1:50, frequency=12, start=2004)",
    "jawaban": "C",
    "rationale": "ts() membentuk deret waktu; frequency=12 berarti bulanan dan start=c(2004,1) berarti Januari 2004."
  },
  {
    "id": 11,
    "soal": "Jika diberikan matriks x, maka perintah untuk melakukan ekstraksi matriks pada kolom kedua saja adalah....",
    "opsi_a": "Y=x [2]",
    "opsi_b": "Y=x (2)",
    "opsi_c": "Y=x [, 2]",
    "opsi_d": "Y=x (, 2)",
    "jawaban": "C",
    "rationale": "Indeks matriks R berbentuk x[baris,kolom]; x[,2] memilih seluruh baris pada kolom kedua."
  },
 {
  id: 12,
  soal: "Maksud dari perintah seq(1:10, 2) adalah untuk....",
  opsi_a: "mengurutkan data yang sudah ada dari nilai 1 hingga 10 dengan selisih 2",
  opsi_b: "mengurutkan data yang sudah ada dari 10 hingga 1 dengan selisih 2",
  opsi_c: "membangkitkan data yang bernilai ganjil dari 1 hingga 10",
  opsi_d: "membangkitkan data yang bernilai genap dari 1 hingga 10",
  jawaban: "C",
  rationale: "Maksud soal adalah membangkitkan bilangan ganjil dari 1 hingga 10 dengan selisih 2. Dalam R, perintah yang tepat adalah seq(1, 10, by = 2), yang menghasilkan 1, 3, 5, 7, dan 9. Penulisan seq(1:10, 2) pada soal tidak tepat untuk menentukan selisih 2."
},
  {
    "id": 13,
    "soal": "Jika diberikan data x=c(4, 6, 7, 8, 6), maka jika dilakukan perintah (prod) akan menghasilkan nilai....",
    "opsi_a": "5",
    "opsi_b": "6,2",
    "opsi_c": "31",
    "opsi_d": "8064",
    "jawaban": "D",
    "rationale": "prod() mengalikan semua elemen: 4×6×7×8×6=8064."
  },
  {
    "id": 14,
    "soal": "Jika kita mempunyai vektor x = [11, 122, 23, 14, 251, 16, 273, 38, 492, 110, 16], maka perintah x [c (3, 6) ] akan menghasilkan...",
    "opsi_a": "11 14",
    "opsi_b": "23 16",
    "opsi_c": "11 122",
    "opsi_d": "23 492",
    "jawaban": "B",
    "rationale": "Elemen ke-3 dan ke-6 adalah 23 dan 16."
  },
  {
    "id": 15,
    "soal": "Perintah R untuk membuat histogram variabel Lifeexpf yang terdapat pada data Latihan adalah....",
    "opsi_a": "histogram(Lifeexpf)",
    "opsi_b": "stem(Latihan$Lifeexpf)",
    "opsi_c": "stem(Lifeexpf)",
    "opsi_d": "hist(Latihan$Lifeexpf)",
    "jawaban": "D",
    "rationale": "hist() membuat histogram dari variabel pada data frame Latihan."
  },
  {
    "id": 16,
    "soal": "Hasil dari perintah qq.plot (Data$X1, dist=\"norm\", labels=FALSE) adalah....",
    "opsi_a": "plot distribusi normal variabel X1 pada data bernama \"Data\"",
    "opsi_b": "plot distribusi normal variabel Data pada data bernama \"X1\"",
    "opsi_c": "qq-plot distribusi normal variabel X1 pada data bernama \"Data\"",
    "opsi_d": "qq-plot distribusi normal variabel Data pada data bernama \"X1\"",
    "jawaban": "C",
    "rationale": "qq.plot() membuat QQ-plot untuk variabel X1 pada objek Data dengan pembanding normal."
  },
  {
    "id": 17,
    "soal": "Terdapat file dalam bentuk txt yang bernama file1.txt disimpan dalam folder dengan nama Kuliah yang ada di Local Disk (E:), dimana dalam file tersebut terdapat nama variabelnya. Jika kita ingin membaca file tersebut dalam R, maka perintahnya adalah....",
    "opsi_a": "read.table(\"e:/Kuliah/file1.txt\",header=TRUE)",
    "opsi_b": "read.table(\"e:/Kuliah/file1.txt\",header=FALSE)",
    "opsi_c": "read.table(\"e:/file1.txt\",header=TRUE)",
    "opsi_d": "read.table(\"e:/file1.txt\",header=FALSE)",
    "jawaban": "A",
    "rationale": "File memiliki nama variabel, sehingga header=TRUE dan jalur folder Kuliah digunakan."
  },
  {
    "id": 18,
    "soal": "Perintah untuk meng-impor data file STATA yang bernama dataku.dta yang disimpan dalam folder Kuliah yang terdapat di dalam folder S1 di Local Disk (E:) ke dalam R adalah....",
    "opsi_a": "read.dta (\"e:/S1/Kuliah/dataku.dta\")",
    "opsi_b": "read.table (\"e:/S1/Kuliah/dataku.dta\")",
    "opsi_c": "read.csv (\"e:/S1/Kuliah/dataku.dta\")",
    "opsi_d": "read.mtp (\"e:/S1/Kuliah/dataku.dta\")",
    "jawaban": "A",
    "rationale": "read.dta() dari paket foreign digunakan untuk membaca file Stata."
  },
  {
    "id": 19,
    "soal": "Perintah untuk menghitung nilai peluang kumulatif dari x yang berdistribusi Chi-square dengan nilai df = 27 dengan x = 23 adalah....",
    "opsi_a": "pchisq(c(23), df=27)",
    "opsi_b": "qchisq(c(23), df=27)",
    "opsi_c": "pchisquare(c(23), df=27)",
    "opsi_d": "qchisquare(c(23), df=27)",
    "jawaban": "A",
    "rationale": "pchisq() menghitung peluang kumulatif; qchisq() menghitung kuantil."
  },
  {
    "id": 20,
    "soal": "Perintah untuk membuat plot distribusi Poisson dengan nilai parameter lambda = 23, untuk x sebanyak 35 data dan x bernilai urut dari 6 sampai 40 adalah....",
    "opsi_a": "x=seq(6, 40, length=35) plot (x, dp (x, lambda=23))",
    "opsi_b": "x=seq(6, 40, length=35) plot (x, dpsn (x, lambda=23))",
    "opsi_c": "x=seq(6, 40, length=35) plot (x, dpois (x, lambda=23))",
    "opsi_d": "x=seq(6, 40, length=35) plot (x, dpoisson (x, lambda=23))",
    "jawaban": "C",
    "rationale": "dpois() adalah fungsi massa peluang Poisson."
  },
  {
    "id": 21,
    "soal": "Perintah untuk membangkitkan data acak berdistribusi geometric sebanyak 100 dengan parameter prob=0.41 adalah....",
    "opsi_a": "rg(100,prob=0.41)",
    "opsi_b": "rgeom(100,prob=0.41)",
    "opsi_c": "rgeometric(100,prob=0.41)",
    "opsi_d": "rgmetric(100,prob=0.41)",
    "jawaban": "B",
    "rationale": "rgeom() membangkitkan data acak berdistribusi geometrik."
  },
  {
    "id": 22,
    "soal": "Perintah for untuk membangkitkan data x, yaitu angka kelipatan 2 dari angka 1 sampai 10 adalah....",
    "opsi_a": "x=0 for (i in 1:10) {x[i]=2\\*i} x",
    "opsi_b": "x=0 for (i=1:10) {x[i]=2\\*i} x",
    "opsi_c": "x=0 for (i from 1:10) {x[i]=2\\*i} x",
    "opsi_d": "x=0 for (i start 1:10) {x[i]=2\\*i} X",
    "jawaban": "A",
    "rationale": "Sintaks perulangan R adalah for (i in 1:10)."
  },
  {
    "id": 23,
    "soal": "Jika diketahui a = 4 dan b = 6, maka perintah if (a>b)x=c(3,6,9) else (0), akan menghasilkan output ....",
    "opsi_a": "3 6 9",
    "opsi_b": "0",
    "opsi_c": "2 1 5",
    "opsi_d": "4 6",
    "jawaban": "B",
    "rationale": "Kondisi 4>6 bernilai FALSE sehingga bagian else menghasilkan 0."
  },
  {
    "id": 24,
    "soal": "Pernyataan berikut menjelaskan tentang kemampuan R, kecuali....",
    "opsi_a": "menampilkan data dalam bentuk grafis",
    "opsi_b": "melakukan perhitungan dan manipulasi data secara statistik",
    "opsi_c": "melakukan pengelolaan dan penyimpanan data",
    "opsi_d": "mampu membuat peta tematik",
    "jawaban": "D",
    "rationale": "Pilihan D adalah pengecualian sesuai redaksi soal sumber."
  },
  {
    "id": 25,
    "soal": "Output yang akan keluar jika Anda menuliskan sebuah fungsi lm tanpa disertai tanda kurung () adalah....",
    "opsi_a": "warning karena kesalahan input",
    "opsi_b": "Anova dari hasil pemodelan",
    "opsi_c": "model fungsi linear",
    "opsi_d": "isi (syntax) dari lm",
    "jawaban": "D",
    "rationale": "Nama fungsi tanpa tanda kurung menampilkan objek fungsi/definisinya."
  },
  {
    "id": 26,
    "soal": "Perintah untuk menampilkan nama semua objek secara rinci yang namanya dimulai dengan huruf A adalah...",
    "opsi_a": "ls.str(pat=\"^A\")",
    "opsi_b": "ls.str(tap=\"^A\")",
    "opsi_c": "ls.str(pat=\"A\")",
    "opsi_d": "ls.str(tap=\"A\")",
    "jawaban": "A",
    "rationale": "ls.str(pat=\"^A\") menampilkan struktur objek yang namanya diawali A."
  },
  {
    "id": 27,
    "soal": "Jika Anda ingin melihat nama objek yang di dalam namanya terdapat huruf u, digunakan perintah....",
    "opsi_a": "ls (tap=\"u\")",
    "opsi_b": "ls (pat=\"u\")",
    "opsi_c": "sl (tap=\"u\")",
    "opsi_d": "sl (pat=\"u\")",
    "jawaban": "B",
    "rationale": "ls(pat=\"u\") mencocokkan nama objek yang mengandung huruf u."
  },
  {
    "id": 28,
    "soal": "Perintah untuk membuat objek dengan Nama Dani dan NIM 2234056 adalah....",
    "opsi_a": "Nama->”Dani”; NIM->2234056",
    "opsi_b": "Nama->”Dani”; NIM->”2234056”",
    "opsi_c": "Nama<-”Dani”; NIM<-2234056",
    "opsi_d": "Nama<-”Dani”; NIM<-”2234056”",
    "jawaban": "C",
    "rationale": "Operator <- memberikan nilai ke objek; teks disimpan sebagai karakter dan NIM sebagai angka."
  },
  {
    "id": 29,
    "soal": "Arti pernyataan NaN dalam R adalah...",
    "opsi_a": "nilai 0",
    "opsi_b": "bilangan yang sangat kecil sekali",
    "opsi_c": "sesuatu yang seharusnya bilangan tetapi bukan bilangan",
    "opsi_d": "nilai yang tidak terhingga",
    "jawaban": "C",
    "rationale": "NaN berarti Not a Number, yaitu hasil numerik yang bukan angka terdefinisi."
  },
  {
    "id": 30,
    "soal": "Perintah untuk membaca file siswa.dat yang mempunyai tiga variabel dengan variabel yang pertama berupa karakter dan dua variabel berikutnya berupa numerik adalah....",
    "opsi_a": "dataku<-scan(\"siswa.dat\",what=list(\"\",0,0))",
    "opsi_b": "dataku<-scan(\"siswa.dat\",list=c(\"\",0,0))",
    "opsi_c": "dataku<-scan(\"siswa.dat\",what=list(0,0,\"\"))",
    "opsi_d": "dataku<-scan(\"siswa.dat\",list=c(0,0,\"\"))",
    "jawaban": "A",
    "rationale": "Argumen what pada scan() menentukan tipe data; \"\" untuk karakter dan 0 untuk numerik."
  },
  {
    "id": 31,
    "soal": "Perintah untuk membaca suatu file di R dengan nama evaluasi.sav yang disimpan di drive C adalah ....",
    "opsi_a": "read.table(\"C:/evaluasi.sav\", sep=\",\", header=TRUE)",
    "opsi_b": "read.table(\"C:/evaluasi\", sep=\",\", header=TRUE)",
    "opsi_c": "read.spss(\"C:/evaluasi.sav\", sep=\",\", header=TRUE)",
    "opsi_d": "read.spss(\"C:/evaluasi\", sep=\",\", header=TRUE)",
    "jawaban": "C",
    "rationale": "read.spss() merupakan fungsi untuk membaca file SPSS pada pilihan sumber. Argumen sep dan header bukan argumen standar read.spss() paket foreign."
  },
  {
    "id": 32,
    "soal": "Perintah untuk membuat satu vektor dengan nama Vectorku berisi sebanyak 10 data sebagai berikut: 3,3,2,3,4,3,4,4,5,6 adalah..",
    "opsi_a": "Vectorku=c[3,3,2,3,4,3,4,4,5,6]",
    "opsi_b": "Vectorku=c(3,3,2,3,4,3,4,4,5,6)",
    "opsi_c": "Vectorku=3,3,2,3,4,3,4,4,5,6",
    "opsi_d": "Vectorku=vector(3,3,2,3,4,3,4,4,5,6)",
    "jawaban": "B",
    "rationale": "Fungsi c() menggabungkan elemen menjadi vektor."
  },
  {
    "id": 33,
    "soal": "Untuk membangkitkan suatu data sebanyak 1000 yang mengikuti distribusi eksponensial dengan λ sebesar 3.8 dan beri nama expo, perintahnya adalah....",
    "opsi_a": "expo=exp(1000,3.8)",
    "opsi_b": "expo=rexp(1000,3.8)",
    "opsi_c": "expo=exp(3.8,1000)",
    "opsi_d": "expo=rexp(3.8,1000)",
    "jawaban": "B",
    "rationale": "rexp(1000,3.8) membangkitkan 1000 data eksponensial dengan rate 3.8."
  },
  {
    "id": 34,
    "soal": "Untuk membuat suatu matriks identitas dengan ukuran 5 x 5 perintahnya adalah ....",
    "opsi_a": "Matriks=diag(1,5,5)",
    "opsi_b": "Matriks=diag(5,5,1)",
    "opsi_c": "Matriks=iden(1,5,5)",
    "opsi_d": "Matriks=iden(5,5,1)",
    "jawaban": "A",
    "rationale": "diag(1,5,5) membuat matriks identitas 5x5."
  },
  {
    "id": 35,
    "soal": "Jika diberikan matriks x, maka perintah untuk melakukan ekstraksi matriks pada kolom kedua saja adalah....",
    "opsi_a": "Y=x [2]",
    "opsi_b": "Y=x (2)",
    "opsi_c": "Y=x [, 2]",
    "opsi_d": "Y=x (, 2)",
    "jawaban": "C",
    "rationale": "x[,2] memilih semua baris pada kolom kedua."
  },
  {
  id: 36,
  soal: "Maksud dari perintah seq(1:10, 2) adalah untuk....",
  opsi_a: "mengurutkan data yang sudah ada dari nilai 1 hingga 10 dengan selisih 2",
  opsi_b: "mengurutkan data yang sudah ada dari 10 hingga 1 dengan selisih 2",
  opsi_c: "membangkitkan data yang bernilai ganjil dari 1 hingga 10",
  opsi_d: "membangkitkan data yang bernilai genap dari 1 hingga 10",
  jawaban: "C",
  rationale: "Maksud soal adalah membangkitkan bilangan ganjil dari 1 hingga 10 dengan selisih 2. Perintah R yang tepat untuk menghasilkan bilangan tersebut adalah seq(1, 10, by = 2), dengan hasil 1, 3, 5, 7, dan 9."
},
  {
    "id": 37,
    "soal": "Jika diberikan data x=c(4,6,7,8,6), maka perintah sum dalam R akan menghasilkan nilai....",
    "opsi_a": "5",
    "opsi_b": "6,2",
    "opsi_c": "31",
    "opsi_d": "8",
    "jawaban": "C",
    "rationale": "sum() menjumlahkan elemen: 4+6+7+8+6=31."
  },
  {
    "id": 38,
    "soal": "Jika kita mempunyai vektor x = [11,122,23,14,251,16,273,38,492,110,16], maka perintah x[c(1,3,7)] akan menghasilkan....",
    "opsi_a": "3 7",
    "opsi_b": "11 23 273",
    "opsi_c": "11 14 16",
    "opsi_d": "11 122 23",
    "jawaban": "B",
    "rationale": "Indeks 1, 3, dan 7 menghasilkan 11, 23, dan 273."
  },
  {
    "id": 39,
    "soal": "Perintah R untuk membuat histogram variabel Lifeexpf yang terdapat pada data Latihan adalah....",
    "opsi_a": "histogram(Lifeexpf)",
    "opsi_b": "stem(Latihan$Lifeexpf)",
    "opsi_c": "stem(Lifeexpf)",
    "opsi_d": "hist(Latihan$Lifeexpf)",
    "jawaban": "D",
    "rationale": "hist() membuat histogram variabel Lifeexpf."
  },
  {
    "id": 40,
    "soal": "Hasil dari perintah berikut stem.leaf (data, m=3) adalah....",
    "opsi_a": "diagram steam and leaf (diagram batang dan daun) dari data bernama \"data\" dengan batang sebanyak 3 digit angka",
    "opsi_b": "diagram steam and leaf (diagram batang dan daun) dari data bernama \"data\" dengan data sebanyak 3",
    "opsi_c": "boxplot data sebanyak 3 boxplot",
    "opsi_d": "boxplot data yang diulang sebanyak 3 kali",
    "jawaban": "A",
    "rationale": "stem.leaf() berkaitan dengan diagram batang-daun; pilihan A merupakan maksud yang paling mendekati dari opsi yang tersedia."
  },
  {
    "id": 41,
    "soal": "Terdapat file dalam bentuk txt yang bernama file1.txt disimpan dalam folder dengan nama Kuliah yang terdapat di Local Disk (E:), dimana di dalam file tersebut tidak terdapat nama variabelnya. Jika kita ingin membaca file tersebut dalam R, maka perintahnya adalah....",
    "opsi_a": "read.table(\"e:/Kuliah/file1.txt\",header=TRUE)",
    "opsi_b": "read.table(\"e:/Kuliah/file1.txt\",header=FALSE)",
    "opsi_c": "read.table(\"e:/file1.txt\",header=TRUE)",
    "opsi_d": "read.table(\"e:/file1.txt\",header=FALSE)",
    "jawaban": "B",
    "rationale": "Karena file tidak memiliki nama variabel, gunakan header=FALSE dan jalur folder Kuliah."
  },
  {
    "id": 42,
    "soal": "Perintah untuk meng-impor data file STATA yang bernama dataku.dta yang disimpan dalam folder Kuliah yang terdapat di dalam folder S1 di Local Disk (E:) ke dalam R adalah....",
    "opsi_a": "read.dta(\"e:/S1/Kuliah/dataku.dta\")",
    "opsi_b": "read.table(\"e:/S1/Kuliah/dataku.dta\")",
    "opsi_c": "read.csv(\"e:/S1/Kuliah/dataku.dta\")",
    "opsi_d": "read.mtp(\"e:/S1/Kuliah/dataku.dta\")",
    "jawaban": "A",
    "rationale": "read.dta() digunakan untuk mengimpor file Stata."
  },
  {
    "id": 43,
    "soal": "Perintah untuk menghitung nilai peluang kumulatif dari x yang berdistribusi Chi-square dengan nilai df = 27 dengan x = 23 adalah....",
    "opsi_a": "pchisq(c (23), df=27)",
    "opsi_b": "qchisq(c (23), df=27)",
    "opsi_c": "pchisquare(c (23), df=27)",
    "opsi_d": "qchisquare(c (23), df=27)",
    "jawaban": "A",
    "rationale": "pchisq() menghitung peluang kumulatif distribusi Chi-square."
  },
  {
    "id": 44,
    "soal": "Perintah untuk membuat plot distribusi binomial dengan nilai parameter size = 20, dan prob = 0.65, untuk x sebanyak 24 data dan x bernilai urut dari 0 sampai 23 adalah...",
    "opsi_a": "x=seq(0,23,length=20) plot(x,dbinom(x,size=24,prob=0.65))",
    "opsi_b": "x=seq(0,23,length=20) plot(x,dbinomial(x,size=24,prob=0.65))",
    "opsi_c": "x=seq(0,23,length=24) plot(x,dbinomial(x,size=20,prob=0.65))",
    "opsi_d": "x=seq(0,23,length=24) plot(x,dbinom(x,size=20,prob=0.65))",
    "jawaban": "D",
    "rationale": "dbinom() menghitung peluang binomial; size=20 dan 24 nilai x dari 0 sampai 23."
  },
  {
    "id": 45,
    "soal": "Perintah untuk membangkitkan data acak berdistribusi geometric sebanyak 100 dengan parameter prob=0.41 adalah....",
    "opsi_a": "rg (100,prob=0.41)",
    "opsi_b": "rgeom (100,prob=0.41)",
    "opsi_c": "rgeometric (100,prob=0.41)",
    "opsi_d": "rgmetric (100,prob=0.41)",
    "jawaban": "B",
    "rationale": "rgeom() membangkitkan data acak geometrik."
  },
  {
    "id": 46,
    "soal": "Perintah for untuk membangkitkan data x, yaitu angka kelipatan 2 dari angka 1 sampai 10 adalah....",
    "opsi_a": "x=0 for (i in 1:10) {x[i]=2\\*i} x",
    "opsi_b": "x=0 for (i=1:10) {x[i]=2\\*i} x",
    "opsi_c": "x=0 for (i from 1:10) {x[i]=2\\*i} x",
    "opsi_d": "x=0 for (i start 1:10) {x[i]=2\\*i} X",
    "jawaban": "A",
    "rationale": "Perulangan R menggunakan kata kunci in, bukan tanda sama dengan."
  },
  {
    "id": 47,
    "soal": "Jika diketahui a = 4 dan b = 6 maka perintah if(a\\<b) x=c(2,1,5) else (1), akan menghasilkan output ....",
    "opsi_a": "0",
    "opsi_b": "1",
    "opsi_c": "4 6",
    "opsi_d": "2 1 5",
    "jawaban": "D",
    "rationale": "Kondisi 4<6 bernilai TRUE sehingga bagian if menghasilkan 2, 1, 5."
  },
  {
    "id": 48,
    "soal": "Pernyataan berikut ini yang bukan merupakan fasilitas R adalah ....",
    "opsi_a": "kumpulan operasi untuk perhitungan pada array atau khususnya matriks",
    "opsi_b": "kumpulan fasilitas pengolahan data yang cukup besar dan komprehensif",
    "opsi_c": "kumpulan tool untuk editing gambar",
    "opsi_d": "bahasa pemrograman yang lengkap",
    "jawaban": "C",
    "rationale": "Editing gambar bukan fasilitas utama R yang dimaksud dalam pilihan soal."
  },
  {
    "id": 49,
    "soal": "Peranan RAM bagi R Berfungsi untuk....",
    "opsi_a": "mengaktifkan fungsi-fungsi yang dibutuhkan di dalam R",
    "opsi_b": "menyimpan semua variable, data, dan fungsi dalam bentuk objek ketika R sedang berfungsi",
    "opsi_c": "mempercepat proses penyelesaian perhitungan dalam R",
    "opsi_d": "memunculkan source dalam R",
    "jawaban": "B",
    "rationale": "RAM menyimpan objek, variabel, data, dan fungsi selama sesi R berjalan."
  },
  {
    "id": 50,
    "soal": "Perintah untuk menampilkan nama semua objek secara rinci yang namanya dimulai dengan huruf A adalah...",
    "opsi_a": "ls.str(pat=\"^A\")",
    "opsi_b": "ls.str(tap=\"^A\")",
    "opsi_c": "ls.str(pat=\"A\")",
    "opsi_d": "ls.str(tap=\"A\")",
    "jawaban": "A",
    "rationale": "ls.str(pat=\"^A\") mencocokkan nama objek yang diawali huruf A."
  },
  {
  id: 51,
  soal: "Untuk melihat nama objek yang di dalam namanya terdapat huruf i, digunakan perintah ....",
  opsi_a: "Is(tap=\"i\")",
  opsi_b: "sl(tap=\"i\")",
  opsi_c: "Is(pat=\"i\")",
  opsi_d: "sl(pat=\"i\")",
  jawaban: "C",
  rationale: "Pilihan C merupakan pilihan yang paling mendekati maksud soal, tetapi terdapat salah ketik. Perintah R yang benar adalah ls(pat=\"i\"), dengan huruf l kecil, bukan I besar."
},
  {
    "id": 52,
    "soal": "Perintah untuk membuat objek yang bernama x yang berisi runtutan nilai dari 1 hingga 20 adalah....",
    "opsi_a": "x->c(1:20)",
    "opsi_b": "x->c[1:20]",
    "opsi_c": "x<-c(1:20)",
    "opsi_d": "x<-c[1:20]",
    "jawaban": "C",
    "rationale": "x<-c(1:20) menyimpan urutan 1 sampai 20 ke objek x."
  },
  {
    "id": 53,
    "soal": "Kegunaan perintah \"cat\" dalam R adalah untuk....",
    "opsi_a": "memberikan penayangan khusus pada layar untuk nilai variabel yang berada di dalam tanda petik dobel (\"), diikuti tanda garis miring (\\\\), atau kombinasi keduanya",
    "opsi_b": "menentukan mode dari data",
    "opsi_c": "memisahkan kolom yang digunakan dalam file data, misalnya '\\t' digunakan bila anda memakai tab sebagai pemisah kolom",
    "opsi_d": "menentukan apakah style c Escape (misalnya '\\t') akan diproses (default-nya) ataukah dibaca apa adanya",
    "jawaban": "A",
    "rationale": "cat() menggabungkan dan menampilkan nilai atau teks ke keluaran."
  },
  {
    "id": 54,
    "soal": "Kegunaan perintah \"cat\" dalam R adalah untuk....",
    "opsi_a": "memberikan penayangan khusus pada layar untuk nilai variabel yang berada di dalam tanda petik dobel (\"), diikuti tanda garis miring (\\\\), atau kombinasi keduanya",
    "opsi_b": "menentukan mode dari data",
    "opsi_c": "memisahkan kolom yang digunakan dalam file data, misalnya '\\t' digunakan bila anda memakai tab sebagai pemisah kolom",
    "opsi_d": "menentukan apakah style c Escape (misalnya '\\t') akan diproses (default-nya) ataukah dibaca apa adanya",
    "jawaban": "A",
    "rationale": "cat() menggabungkan dan menampilkan nilai atau teks ke keluaran."
  },
  {
    "id": 55,
    "soal": "Maksud dari perintah dataku<-read.table(\"c://siswa//nilai.txt\") adalah untuk....",
    "opsi_a": "mengimpor data atau menampilkan tabel/frame yang dinamai dataku dari drive C pada folder siswa yang bernama nilai.txt",
    "opsi_b": "membuat tabel/frame dan diletakkan di drive C pada folder siswa yang bernama nilai.txt",
    "opsi_c": "mengganti nama tabel/frame yang bernama nilai.txt yang terletak di drive C, folder siswa, dengan nama dataku.txt",
    "opsi_d": "meletakkan tabel dataku ke drive C pada folder siswa pada file nilai.txt",
    "jawaban": "A",
    "rationale": "read.table() membaca file nilai.txt dan hasilnya disimpan sebagai objek dataku."
  },
  {
    "id": 56,
    "soal": "Perintah untuk membaca file di R, dengan nama ujian.txt, dan disimpan di drive D komputer adalah....",
    "opsi_a": "read.table(\"D:/ujian.txt\", sep=\",\", header=TRUE)",
    "opsi_b": "read.table(\"D:/ujian\", sep=\",\", header=TRUE)",
    "opsi_c": "read.txt(\"D:/ujian.txt\", sep=\",\", header=TRUE)",
    "opsi_d": "read.txt(\"D:/ujian\", sep=\",\", header=TRUE)",
    "jawaban": "A",
    "rationale": "read.table() digunakan untuk membaca file tabel dari jalur D:/ujian.txt."
  },
  {
    "id": 57,
    "soal": "Perintah untuk membuat satu vektor dengan nama Vektorku berisi sebanyak 10 data sebagai berikut: 3,3,2,3,4,3,4,4,5,6 adalah..",
    "opsi_a": "Vektorku=c[3,3,2,3,4,3,4,4,5,6]",
    "opsi_b": "Vektorku=c(3,3,2,3,4,3,4,4,5,6)",
    "opsi_c": "Vektorku=3,3,2,3,4,3,4,4,5,6",
    "opsi_d": "Vektorku=vector(3,3,2,3,4,3,4,4,5,6)",
    "jawaban": "B",
    "rationale": "c() digunakan untuk membentuk vektor dari sejumlah nilai."
  },
  {
    "id": 58,
    "soal": "Perintah untuk membangkitkan suatu data sebanyak 1000 yang mengikuti distribusi normal dengan rata-rata 10 dan varians 4, serta menyimpan dengan nama variabel residual adalah....",
    "opsi_a": "X=norm (1000,10,4)",
    "opsi_b": "X=norm (1000,10,2)",
    "opsi_c": "X=rnorm (1000,10,4)",
    "opsi_d": "X=rnorm (1000,10,2)",
    "jawaban": "D",
    "rationale": "rnorm(n, mean, sd) memakai simpangan baku; varians 4 berarti sd=2. Opsi sumber tidak menamai objek residual, sehingga hanya parameter distribusinya yang dicocokkan."
  },
  {
    "id": 59,
    "soal": "Perintah untuk membuat suatu data deret waktu bulanan sebanyak 50 data mulai bulan Januari tahun 2004 adalah....",
    "opsi_a": "ts (50, frequency=12, start=c(2004,1))",
    "opsi_b": "ts (50, frequency=12, start=2004)",
    "opsi_c": "ts (1:50, frequency=12, start=c(2004,1))",
    "opsi_d": "ts (1:50, frequency=12, start=2004)",
    "jawaban": "C",
    "rationale": "ts() membentuk deret waktu bulanan dengan 50 pengamatan mulai Januari 2004."
  },
  {
    "id": 60,
    "soal": "Jika diberikan matriks x, maka perintah untuk melakukan ekstraksi matriks pada kolom 1 hingga 3 dilakukan dengan....",
    "opsi_a": "Y=x[1..3]",
    "opsi_b": "Y=x(1:3)",
    "opsi_c": "Y=x[,1:3]",
    "opsi_d": "Y=x(,1:3)",
    "jawaban": "C",
    "rationale": "x[,1:3] memilih semua baris pada kolom 1 sampai 3."
  },
  {
  id: 61,
  soal: "Jika ingin mempunyai deretan bilangan genap dari 0 sampai 10, maka perintahnya adalah ....",
  opsi_a: "seq(1:10,1)",
  opsi_b: "seq(0:10,1)",
  opsi_c: "seq(1:10,2)",
  opsi_d: "seq(0:10,2)",
  jawaban: "D",
  rationale: "Pilihan D paling mendekati maksud soal. Untuk menghasilkan deretan bilangan genap dari 0 sampai 10 dengan selisih 2, sintaks R yang tepat adalah seq(0, 10, by = 2), yang menghasilkan 0, 2, 4, 6, 8, dan 10."
},
  {
    "id": 62,
    "soal": "Jika diberikan data x=c(4,6,7,8,6), maka jika dilakukan perintah (prod) akan menghasilkan nilai....",
    "opsi_a": "5",
    "opsi_b": "6,2",
    "opsi_c": "31",
    "opsi_d": "8064",
    "jawaban": "D",
    "rationale": "prod() mengalikan semua elemen: hasilnya 8064."
  },
  {
    "id": 63,
    "soal": "Jika kita mempunyai vektor x = [11,122,23,14,251,16,273,38,492,110,16], maka perintah : x akan menghasilkan vektor....",
    "opsi_a": "1 3 7",
    "opsi_b": "11 23 273",
    "opsi_c": "11 122 23",
    "opsi_d": "11 122 23 14 251 16 273 38 492 110 16",
    "jawaban": "D",
    "rationale": "Menuliskan nama objek x akan menampilkan seluruh isi vektor."
  },
  {
    "id": 64,
    "soal": "Perintah R untuk membuat histogram variabel Lifeexpf yang terdapat pada data Latihan adalah....",
    "opsi_a": "histogram(Lifeexpf)",
    "opsi_b": "stem(Latihan$Lifeexpf)",
    "opsi_c": "stem(Lifeexpf)",
    "opsi_d": "hist(Latihan$Lifeexpf)",
    "jawaban": "D",
    "rationale": "hist() membuat histogram variabel Lifeexpf dari data Latihan."
  },
  {
    "id": 65,
    "soal": "Hasil dari perintah qq.plot (Data$X1, dist=\"norm\", labels=FALSE) adalah....",
    "opsi_a": "plot distribusi normal variabel X1 pada data bernama \"Data\"",
    "opsi_b": "plot distribusi normal variabel Data pada data bernama \"X1\"",
    "opsi_c": "qq-plot distribusi normal variabel X1 pada data bernama \"Data\"",
    "opsi_d": "qq-plot distribusi normal variabel Data pada data bernama \"X1\"",
    "jawaban": "C",
    "rationale": "qq.plot() menghasilkan QQ-plot variabel X1 pada data Data."
  },
  {
    "id": 66,
    "soal": "Terdapat file dalam bentuk csv yang bernama filel.csv disimpan dalam folder dengan nama Kuliah yang terdapat di Local Disk (E:), dimana di dalam file tersebut tidak terdapat nama variabelnya. Jika kita ingin membaca file tersebut dalam R, maka perintahnya adalah....",
    "opsi_a": "read.csv(\"e:/filel.csv\",sep=\",\",header=TRUE)",
    "opsi_b": "read.table(\"e:/Kuliah/filel.csv\",sep=\",\",header=TRUE)",
    "opsi_c": "read.csv(\"e:/Kuliah/filel.csv\",sep=\",\",header=FALSE)",
    "opsi_d": "read.table(\"e:/Kuliah/filel.csv\",sep=\",\",header=FALSE)",
    "jawaban": "C",
    "rationale": "File CSV tidak memiliki nama variabel, sehingga header=FALSE; jalur file berada di folder Kuliah."
  },
  {
    "id": 67,
    "soal": "Perintah untuk meng-impor data file STATA yang bernama dataku.dta yang disimpan dalam folder Kuliah yang terdapat di dalam folder S1 di Local Disk (E:) ke dalam R adalah....",
    "opsi_a": "read.dta(\"e:/S1/Kuliah/dataku.dta\")",
    "opsi_b": "read.table(\"e:/S1/Kuliah/dataku.dta\")",
    "opsi_c": "read.csv(\"e:/S1/Kuliah/dataku.dta\")",
    "opsi_d": "read.mtp(\"e:/S1/Kuliah/dataku.dta\")",
    "jawaban": "A",
    "rationale": "read.dta() digunakan untuk membaca file Stata."
  },
  {
    "id": 68,
    "soal": "Perintah untuk menghitung nilai peluang kumulatif dari x yang berdistribusi Chi-square dengan nilai df = 27 dengan x = 23 adalah...",
    "opsi_a": "pchisq(c(23), df=27)",
    "opsi_b": "qchisq(c(23), df=27)",
    "opsi_c": "pchisquare(c(23), df=27)",
    "opsi_d": "qchisquare(c(23), df=27)",
    "jawaban": "A",
    "rationale": "pchisq() menghitung peluang kumulatif distribusi Chi-square."
  },
  {
    "id": 69,
    "soal": "Perintah untuk membangkitkan data acak berdistribusi binomial sebanyak 100 dengan parameter size = 20, dan prob = 0.65 adalah....",
    "opsi_a": "rbinomial(100,size=20,prob=0.65)",
    "opsi_b": "rbinom(100,size=20,prob=0.65)",
    "opsi_c": "randombinom(100,size=20,prob=0.65)",
    "opsi_d": "randombinomial(100,size=20,prob=0.65)",
    "jawaban": "B",
    "rationale": "rbinom() membangkitkan data acak binomial."
  },
  {
    "id": 70,
    "soal": "Jika diketahui a = 4 dan b = 6, maka perintah if (a>b)x=c(3,6,9) else (0), akan menghasilkan output ....",
    "opsi_a": "3 6 9",
    "opsi_b": "0",
    "opsi_c": "2 1 5",
    "opsi_d": "4 6",
    "jawaban": "B",
    "rationale": "Kondisi 4>6 bernilai FALSE sehingga bagian else menghasilkan 0."
  },


];

let currentQuestionIndex = 0;
let correctCount = 0;
let userAnswers = {};
let answeredQuestions = {};

const totalQuestions = dataSoal.length;
const quizContainer = document.getElementById("quiz-container");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const questionImage = document.getElementById("question-image");
const optionsArea = document.getElementById("options-area");
const nextBtn = document.getElementById("next-btn");
const feedbackArea = document.getElementById("feedback-area");
const scoreDisplay = document.getElementById("correct-count");

document.getElementById("jumlah-soal").textContent = totalQuestions;

function loadQuestion(index) {
    if (index >= totalQuestions) {
        showFinalResult();
        return;
    }

    currentQuestionIndex = index;
    feedbackArea.style.display = "none";
    feedbackArea.innerHTML = "";

    const question = dataSoal[index];

    questionNumber.textContent = `Soal ${index + 1} dari ${totalQuestions}`;
    questionText.innerHTML = question.soal;

    if (question.gambar) {
        questionImage.src = question.gambar;
        questionImage.style.display = "block";
    } else {
        questionImage.style.display = "none";
    }

    const options = [
        { label: "A", data: question.opsi_a },
        { label: "B", data: question.opsi_b },
        { label: "C", data: question.opsi_c },
        { label: "D", data: question.opsi_d }
    ];

    let optionsHtml = "";

    options.forEach(opt => {
        const isChecked = userAnswers[question.id] === opt.label ? "checked" : "";
        const isDisabled = answeredQuestions[question.id] ? "disabled" : "";

        let optionContent = "";

        if (typeof opt.data === "object") {
            optionContent = `
                <strong>${opt.label}.</strong> ${opt.data.teks}<br>
                <img src="${opt.data.gambar}" class="option-image">
            `;
        } else {
            optionContent = `<strong>${opt.label}.</strong> ${opt.data}`;
        }

        optionsHtml += `
            <input type="radio" 
                id="q${question.id}_${opt.label}" 
                name="q${question.id}" 
                value="${opt.label}" 
                ${isChecked} 
                ${isDisabled}
                onclick="handleAnswer(${question.id}, '${opt.label}')">

            <label for="q${question.id}_${opt.label}" 
                class="option-label" 
                id="label_q${question.id}_${opt.label}">
                ${optionContent}
            </label>
        `;
    });

    optionsArea.innerHTML = optionsHtml;
    nextBtn.disabled = !answeredQuestions[question.id];

    if (answeredQuestions[question.id]) {
        showFeedbackAndHighlight(question, userAnswers[question.id]);
    }
}

function handleAnswer(questionId, selectedOption) {
    if (answeredQuestions[questionId]) return;

    userAnswers[questionId] = selectedOption;
    answeredQuestions[questionId] = true;

    const question = dataSoal.find(q => q.id === questionId);

    if (selectedOption === question.jawaban) {
        correctCount++;
    }

    scoreDisplay.textContent = correctCount;

    showFeedbackAndHighlight(question, selectedOption);

    document.getElementsByName(`q${questionId}`).forEach(radio => {
        radio.disabled = true;
    });

    nextBtn.disabled = false;
}

function showFeedbackAndHighlight(question, selectedOption) {
    const isCorrect = selectedOption === question.jawaban;

    feedbackArea.style.display = "block";
    feedbackArea.className = isCorrect 
        ? "feedback-correct" 
        : "feedback-incorrect";

    feedbackArea.innerHTML = `
        <h3>${isCorrect ? "Selamat, Jawaban Anda Benar!" : "Maaf, Jawaban Anda Salah."}</h3>
        <p>Jawaban yang benar adalah <strong>${question.jawaban}</strong>.</p>
        <h4>Pembahasan:</h4>
        <p>${question.rationale}</p>
    `;

    document.getElementsByName(`q${question.id}`).forEach(radio => {
        const label = document.getElementById(`label_q${question.id}_${radio.value}`);
        label.classList.add("option-answered");
    });

    const correctLabel = document.getElementById(`label_q${question.id}_${question.jawaban}`);
    correctLabel.classList.add("correct-option");

    if (!isCorrect) {
        const wrongLabel = document.getElementById(`label_q${question.id}_${selectedOption}`);
        wrongLabel.classList.add("incorrect-option");
    }
}

function nextQuestion() {
    loadQuestion(currentQuestionIndex + 1);
}

function showFinalResult() {
    quizContainer.style.display = "none";

    const resultArea = document.getElementById("final-result-area");
    resultArea.style.display = "block";

    document.getElementById("total-questions").textContent = totalQuestions;
    document.getElementById("final-correct-answers").textContent = correctCount;
    document.getElementById("final-score").textContent = correctCount;
}

window.onload = function() {
    if (totalQuestions > 0) {
        loadQuestion(currentQuestionIndex);
    }
};
