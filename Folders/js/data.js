/* ==========================================================================
   data.js  —  SEMUA KONTEN WEBSITE ADA DI SINI
   Edit file ini untuk mengganti nama, foto, proyek, artikel, dll.
   Teks dua bahasa ditulis sebagai { id: "...", en: "..." }.
   ========================================================================== */

window.SITE = {
  profile: {
    name: "Bimo Hadi Permana",
    avatar: "Folders/assets/img/avatar.png",
    roles: {
      id: ["Biologi Wet Lab", "AI/ML Engineer", "Bioinformatika", "Genomik"],
      en: ["Wet Lab Biology", "AI/ML Engineer", "Bioinformatics", "Genomics"]
    },
    status: {
      id: "Terbuka untuk proyek freelance dan lab molekular-sel",
      en: "Open for freelance projects and cell-molecular lab"
    },
    email: "bihape123@gmail.com",
    phone: "+62 895-3834-72512",
    whatsapp: "62895383472512",           // nomor WhatsApp tanpa tanda + atau spasi
    birthday: { id: "Tidak ingin disebutkan", en: "Prefer not to say" },   // atau tulis "YYYY-MM-DD" untuk menampilkan tanggal
    location: { id: "Kota Bekasi, Indonesia", en: "Bekasi City, Indonesia" },
    social: [
      { icon: "github",    label: "GitHub",    url: "https://github.com/Bimo-Hadi" },
      { icon: "linkedin",  label: "LinkedIn",  url: "https://www.linkedin.com/in/bimo-hadi-permana" },
      { icon: "instagram", label: "Instagram", url: "https://www.instagram.com/bimo.hadii" },
      { icon: "globe",     label: "Website",   url: "https://share.google/KoyrnBjFjfMcEQUvH" }
    ]
  },

  seo: {
    title:       { id: "Bimo Hadi Permana — Biologi Wet Lab, Bioinformatika, dan AI/ML",
                   en: "Bimo Hadi Permana — Wet Lab Biology, Bioinformatics, and AI/ML" },
    description: { id: "Portofolio Bimo Hadi Permana: pengalaman wet lab (sel punca, QC mikrobiologi, biologi molekuler) dan programming (AI/ML citra medis, bioinformatika, analisis data).",
                   en: "Portfolio of Bimo Hadi Permana: wet lab experience (stem cells, microbiology QC, molecular biology) and programming (medical-imaging AI/ML, bioinformatics, data analysis)." }
  },

  about: {
    paragraphs: [
      { id: "Saya Bimo, mahasiswa Biologi semester tujuh di FMIPA Universitas Indonesia (IPK 3,60/4,00) yang tertarik pada R&D sel punca dan bioinformatika. Saya sudah lebih dari dua tahun bekerja di laboratorium, terutama biologi sel dan molekuler, dan membangun proyek coding di bidang bioinformatika dan AI.",
        en: "I'm Bimo, a seventh-semester Biology student at the Faculty of Mathematics and Natural Sciences, Universitas Indonesia (GPA 3.60/4.00), interested in stem cell R&D and bioinformatics. I have more than two years of laboratory experience, mostly in cell and molecular biology, and I build coding projects in bioinformatics and AI." },
      { id: "Di sisi wet lab, saya magang Quality Control di PT Prodia Stem Cell (ProSTEM) pada Januari–Agustus 2026: mengoperasikan flow cytometry, menjalankan uji validasi untuk sertifikasi BPOM (mikoplasma, BCA, diferensiasi), memantau pertumbuhan mikroba, dan membantu tim riset dengan kultur sel serta ELISA, CCK-8, dan MTT. Saya juga asisten praktikum Genetika (2025) dan Biologi Molekuler (2026) di Biologi UI.",
        en: "On the wet-lab side, I did a Quality Control internship at PT Prodia Stem Cell (ProSTEM) from January to August 2026: operating flow cytometry, running validation tests for BPOM certification (mycoplasma, BCA, differentiation), monitoring microbial growth, and helping the research team with cell culture, ELISA, CCK-8, and MTT. I have also been a lab teaching assistant for Genetics (2025) and Molecular Biology (2026) at Biology UI." },
      { id: "Di sisi komputasi, saya menganalisis RNA-seq dengan R dan Bioconductor, mengerjakan analisis sekuens dan filogenetika, dan membangun prototipe AI untuk triase USG payudara pada workshop dan kompetisi studi kasus ASBE UI 2026. Saya juga pernah menjadi relawan di komunitas bioinformatika OmicsLite. Saya terbuka untuk proyek freelance dan pekerjaan di laboratorium molekuler-sel.",
        en: "On the computational side, I analyse RNA-seq data with R and Bioconductor, work on sequence analysis and phylogenetics, and built an AI prototype for breast ultrasound triage at the ASBE UI 2026 workshop and case competition. I also volunteered with the OmicsLite bioinformatics community. I'm open to freelance projects and cell-molecular lab work." }
    ],
    stats: [
      { value: 2,   suffix: "+", label: { id: "Tahun pengalaman laboratorium",              en: "Years of lab experience" } },
      { value: 6,   suffix: "+", label: { id: "Penghargaan tingkat fakultas dan nasional",  en: "Faculty and national-level awards" } },
      { value: 15,  suffix: "+", label: { id: "Organisasi aktif",                           en: "Active organizations" } },
      { value: 400, suffix: "+", label: { id: "Peserta program OmicsLite",                  en: "OmicsLite program participants" } }
    ]
  },

  /* Dua bidang pengalaman. Pengalaman, keahlian, alat, dan proyek di bawah memakai
     salah satu id ini: "programming" atau "wetlab". Untuk menambah bidang baru,
     tambahkan satu objek di sini dan pakai id-nya di bagian lain. */
  tracks: [
    { id: "programming", icon: "code",
      name:        { id: "Programming", en: "Programming" },
      expTitle:    { id: "Pengalaman Programming", en: "Programming Experiences" },
      toolsLabel:  { id: "Teknologi", en: "Technologies" },
      blurb: { id: "Machine learning untuk citra biomedis, analisis RNA-seq dan sekuens, serta analisis data.",
               en: "Machine learning for biomedical images, RNA-seq and sequence analysis, and data analysis." },
      offers: [
        { id: "AI/ML untuk citra medis",               en: "AI/ML for medical imaging" },
        { id: "RNA-seq dan analisis jalur dengan R",   en: "RNA-seq and pathway analysis in R" },
        { id: "Analisis sekuens dan filogenetika",     en: "Sequence analysis and phylogenetics" },
        { id: "Analisis data dengan Python dan SQL",   en: "Data analysis with Python and SQL" }
      ] },
    { id: "wetlab", icon: "flask",
      name:        { id: "Wet Lab Biology", en: "Wet Lab Biology" },
      expTitle:    { id: "Pengalaman Wet Lab Biologi", en: "Wet Lab Biology Experiences" },
      toolsLabel:  { id: "Metode", en: "Methods" },
      blurb: { id: "Kultur sel punca, uji QC, serta biologi molekuler dan bioproses di laboratorium.",
               en: "Stem cell culture, QC assays, and molecular biology and bioprocessing at the bench." },
      offers: [
        { id: "Kultur sel dan sel punca mesenkimal",                                      en: "Cell culture and mesenchymal stem cells" },
        { id: "Uji QC: flow cytometry, mikoplasma, BCA, pemantauan mikroba",              en: "QC assays: flow cytometry, mycoplasma, BCA, microbial monitoring" },
        { id: "Biologi molekuler: isolasi DNA/RNA/protein, PCR, SDS-PAGE, CRISPR-Cas9",  en: "Molecular biology: DNA/RNA/protein isolation, PCR, SDS-PAGE, CRISPR-Cas9" },
        { id: "Bioproses: kromatografi, UF/DF, dan HPLC",                                 en: "Bioprocessing: chromatography, UF/DF, and HPLC" }
      ] }
  ],

  /* Kosongkan ([]) agar bagian "Kata mereka" disembunyikan. Isi dengan testimoni asli
     bila ada: { name, role: {id,en}, initials, text: {id,en} } */
  testimonials: [],

  /* Alat, perangkat lunak, dan instrumen yang dipakai, per bidang */
  stack: {
    programming: ["Python", "pandas", "scikit-learn", "TensorFlow / Keras", "FastAPI", "R / Bioconductor", "DESeq2",
                  "Tidyverse", "Nextflow", "Snakemake", "FastQC / MultiQC", "SQL", "MySQL", "Bash", "Git & GitHub",
                  "Google Colab", "Galaxy", "Excel (pivot table)", "BLAST", "MEGA", "MAUVE", "BioEdit", "Primer3",
                  "FastPCR", "SnapGene", "PyRx", "antiSMASH", "g:Profiler", "KEGG", "TYGS", "Proksee", "Graphviz",
                  "MATLAB", "HTML, CSS, JavaScript"],
    wetlab: ["Flow cytometry", "ELISA", "CCK-8 / MTT", "BCA assay", "PCR", "Gel electrophoresis", "SDS-PAGE",
             "NanoDrop", "Column chromatography", "RP-HPLC", "TFF (UF/DF)", "TrueCut Cas9", "CRISPRMAX",
             "DAPI / PI staining", "TLC", "MycoAlert", "Qubit", "Endotoxin test", "Cryopreservation"]
  },

  education: [
    { period: "2023 – 2027",
      title: { id: "S1 Biologi", en: "B.Sc. in Biology" },
      org: { id: "Universitas Indonesia, FMIPA, Depok", en: "Universitas Indonesia, Faculty of Mathematics and Natural Sciences, Depok" },
      points: [
        { id: "IPK **3,60/4,00**.",
          en: "GPA **3.60/4.00**." },
        { id: "Pendidikan nonformal: kursus coding, rekayasa biomedis untuk computer vision (Beeonic 2026), dan kursus bioinformatika.",
          en: "Informal education: coding courses, biomedical engineering in computer vision (Beeonic 2026), and bioinformatics courses." }
      ] },
    { period: "2022 – 2023",
      title: { id: "SMA, jurusan Matematika dan IPA", en: "High school, Mathematics and Sciences" },
      org: "SMAN 103 Jakarta, East Jakarta",
      points: [
        { id: "Nilai akhir **90,03/100**.",
          en: "Final grade **90.03/100**." }
      ] }
  ],

  /* track: "programming" | "wetlab". tags = alat atau metode (opsional).
     Urutan: yang terpenting atau terbaru di atas. */
  experience: [
    /* ---------- Programming ---------- */
    { track: "programming",
      period: { id: "Nov 2026", en: "Nov 2026" },
      title: { id: "Pengembang AI/ML: triase USG payudara", en: "AI/ML Developer: breast ultrasound triage" },
      org: { id: "ASBE UI Workshop dan Mini Study Case Competition 2026 (kasus RS Beeonic)", en: "ASBE UI Workshop and Mini Study Case Competition 2026 (RS Beeonic case)" },
      points: [
        { id: "Membangun pengklasifikasi USG payudara (normal, benign, malignant) berbasis **EfficientNet-B0**, dilatih dua tahap (kepala klasifikasi, lalu fine-tuning).",
          en: "Built a breast ultrasound classifier (normal, benign, malignant) on **EfficientNet-B0**, trained in two stages (classification head, then fine-tuning)." },
        { id: "Sistem akhir berupa **ensemble 3 model** dengan flip test-time augmentation dan ambang malignant yang disetel pada data validasi.",
          en: "Final system is an **ensemble of 3 models** with flip test-time augmentation and a malignant threshold tuned on validation data." },
        { id: "Hasil pada **117 gambar uji**: akurasi **0,846**, recall malignant **0,806**, macro F1 **0,838** (satu sumber data, selang kepercayaan lebar).",
          en: "Results on **117 test images**: accuracy **0.846**, malignant recall **0.806**, macro F1 **0.838** (single data source, wide confidence intervals)." },
        { id: "Melayani model lewat **FastAPI** (hingga **20 gambar** per permintaan) dan antarmuka web berisi daftar kerja radiolog, overlay lesi, dan ekspor CSV.",
          en: "Served the model through **FastAPI** (up to **20 images** per request) and a web interface with a radiologist worklist, lesion overlay, and CSV export." }
      ],
      tags: ["Python", "TensorFlow / Keras", "FastAPI"] },

    { track: "programming",
      period: { id: "Nov 2026", en: "Nov 2026" },
      title: { id: "Latihan analisis dan visualisasi data", en: "Data analysis and visualization exercise" },
      org: "MiniRevoU",
      points: [
        { id: "Membersihkan dan mengolah dataset proyek infrastruktur (drainase, jembatan, gedung, flyover) berisi lokasi, tanggal, anggaran, dan kontraktor.",
          en: "Cleaned and processed an infrastructure project dataset (drainage, bridges, buildings, flyovers) with location, dates, budget, and contractor." },
        { id: "Merancang **grafik pendanaan per kontraktor** untuk melihat siapa yang menerima dana dan bagaimana dana tersebar.",
          en: "Designed **funding-by-contractor charts** showing who receives funding and how it is distributed." }
      ],
      tags: ["Data cleaning", "Data visualization"] },

    { track: "programming",
      period: { id: "Des 2025 – Mar 2026", en: "Dec 2025 – Mar 2026" },
      title: { id: "Relawan, Divisi Riset dan Kurikulum", en: "Volunteer, Research and Curriculum Division" },
      org: { id: "OmicsLite · komunitas bioinformatika (jarak jauh)", en: "OmicsLite · bioinformatics community (remote)" },
      points: [
        { id: "Meriset basis data bioinformatika dan menyusun kerangka belajar bioinformatika berbasis proyek.",
          en: "Researched bioinformatics databases and developed a project-based bioinformatics learning framework." },
        { id: "Membuat materi belajar singkat yang mudah diakses di **GitHub (R)** untuk **400+ peserta**.",
          en: "Produced concise, easy-to-access learning materials on **GitHub (R)** for **400+ participants**." },
        { id: "Merancang **modul pelatihan RNA-seq virus dengue**. Survei sebelum dan sesudah pelatihan menunjukkan kenaikan proporsi peserta yang melaporkan tingkat pemahaman “paham”, **hingga 50% dari seluruh peserta**.",
          en: "Designed an **RNA-seq training module on dengue virus**. Surveys before and after the training showed a higher share of participants reporting an “understood” level of knowledge, **up to 50% of participants**." },
        { id: "Pada **Bioinformatics Research Starter Program (BRSP) #1** (**424 peserta** dari **54** kampus dalam negeri dan **7** kampus luar negeri), ikut menyusun modul, terutama **Modul 3** bersama satu rekan, dan membantu modul lain. Luaran divisi: modul, video tutorial, tugas dan kuis di Google Classroom, serta versi belajar mandiri.",
          en: "In the **Bioinformatics Research Starter Program (BRSP) #1** (**424 participants** from **54** domestic and **7** overseas campuses), helped build the modules, mainly **Module 3** with a partner, and assisted with the other modules. Division output: modules, tutorial videos, assignments and quizzes on Google Classroom, and a self-paced version." }
      ],
      tags: ["R", "RNA-seq", "GitHub"] },

    { track: "programming",
      period: { id: "Mar – Jun 2025", en: "Mar – Jun 2025" },
      title: { id: "RNA-seq dengan Bioconductor R", en: "RNA-seq with Bioconductor R" },
      org: "DataCamp",
      points: [
        { id: "Menelusuri alur kerja RNA-seq pada **7 dataset manusia** dengan **47.729 gen (ENSG)**, membandingkan ginjal normal dan fibrosis ginjal dengan fokus ekspresi gen **SMOC2**.",
          en: "Worked through an RNA-seq workflow on **7 human datasets** with **47,729 genes (ENSG)**, comparing normal kidney and kidney fibrosis with a focus on **SMOC2** expression." },
        { id: "Memakai **DESeq2** dengan shrinkage log2 fold change untuk menentukan gen yang naik dan turun.",
          en: "Used **DESeq2** with log2 fold-change shrinkage to find up- and down-regulated genes." },
        { id: "Menerapkan koreksi **Benjamini–Hochberg** untuk menekan hasil positif palsu.",
          en: "Applied **Benjamini–Hochberg** correction to reduce false positives." }
      ],
      tags: ["R", "Bioconductor", "DESeq2"] },

    { track: "programming",
      period: { id: "Jan – Jun 2025", en: "Jan – Jun 2025" },
      title: { id: "Mata kuliah Bioinformatika (nilai A)", en: "Bioinformatics course (Grade A)" },
      org: { id: "Biologi FMIPA UI", en: "Biology, FMIPA UI" },
      points: [
        { id: "Menganalisis sekuens gen dan asam amino dari **3 dataset** dengan **BLASTN, BLASTP, BLASTX, dan TBLASTX** (filter exclude).",
          en: "Analysed gene and amino acid sequences from **3 datasets** with **BLASTN, BLASTP, BLASTX, and TBLASTX** (exclude filter)." },
        { id: "Membandingkan genom mitokondria dan kloroplas dengan **MAUVE** untuk melihat kompleksitas evolusi kedua organel.",
          en: "Compared mitochondrial and chloroplast genomes with **MAUVE** to see how the two organelles evolved." },
        { id: "Menganalisis gen terekspresi berbeda pada **26 pasien dengue** (ND, DF, DHF) dengan GEO, g:Profiler, dan KEGG, lengkap dengan heatmap gen naik dan turun di R.",
          en: "Analysed differentially expressed genes in **26 dengue patients** (ND, DF, DHF) with GEO, g:Profiler, and KEGG, with R heatmaps of up- and down-regulated genes." },
        { id: "Mengevaluasi primer BRCA1 dengan **Primer3**, merakit kontig dari sekuens Sanger dengan **BioEdit**, dan menganalisis metabolit sekunder Kitasatospora setae KM-6054 dengan **antiSMASH 8.0**.",
          en: "Evaluated BRCA1 primers with **Primer3**, assembled Sanger contigs with **BioEdit**, and analysed secondary metabolites of Kitasatospora setae KM-6054 with **antiSMASH 8.0**." },
        { id: "Membangun pohon filogenetik di **MEGA** dengan beberapa metode (maximum likelihood, minimum evolution, Bayesian, NJ, UPGMA).",
          en: "Built phylogenetic trees in **MEGA** with several methods (maximum likelihood, minimum evolution, Bayesian, NJ, UPGMA)." }
      ],
      tags: ["BLAST", "MAUVE", "KEGG", "Primer3", "antiSMASH", "MEGA"] },

    { track: "programming",
      period: { id: "Jul 2024 – Jan 2025", en: "Jul 2024 – Jan 2025" },
      title: { id: "Data Scientist with Python", en: "Data Scientist with Python" },
      org: "DataCamp",
      points: [
        { id: "Menganalisis dataset penjualan rumah: mencari nilai hilang, membersihkan, dan mengagregasi data.",
          en: "Analysed a house-sales dataset: found missing values, cleaned and aggregated the data." },
        { id: "Menerapkan **random forest** dan **regresi linier** untuk memprediksi harga jual rumah (**1.500 data** harga dan **1.200 metadata** rumah).",
          en: "Applied **random forest** and **linear regression** to predict house sale prices (**1,500** price records and **1,200** house metadata records)." }
      ],
      tags: ["Python", "Random forest", "Linear regression"] },

    { track: "programming",
      period: { id: "Perkuliahan", en: "Coursework" },
      title: { id: "Filogenetika dan filogenomik", en: "Phylogenetics and phylogenomics" },
      org: { id: "Biologi, Universitas Indonesia", en: "Biology, Universitas Indonesia" },
      points: [
        { id: "Merekonstruksi pohon filogenetik di **MEGA XI**.",
          en: "Reconstructed phylogenetic trees in **MEGA XI**." },
        { id: "Menganalisis genom utuh dengan **TYGS** dan **Proksee**, serta pengantar metagenomik dan filogenomik.",
          en: "Analysed whole genomes with **TYGS** and **Proksee**, plus an introduction to metagenomics and phylogenomics." }
      ],
      tags: ["MEGA XI", "TYGS", "Proksee"] },

    /* ---------- Wet lab ---------- */
    { track: "wetlab",
      period: { id: "Jan – Agu 2026", en: "Jan – Aug 2026" },
      title: { id: "Magang Quality Control", en: "Quality Control Intern" },
      org: { id: "PT Prodia Stem Cell (ProSTEM), Jakarta Pusat", en: "PT Prodia Stem Cell (ProSTEM), Central Jakarta" },
      points: [
        { id: "Mengoperasikan **flow cytometry** selama **4 bulan** untuk uji sitokin produk bebas sel, uji CD34 (optimasi dan kontrol), dan imunofenotipe.",
          en: "Operated **flow cytometry** for **4 months** for the cytokine test on a cell-free product, the CD34 test (optimisation and controls), and immunophenotyping." },
        { id: "Menjalankan **uji validasi reproduksibilitas untuk sertifikasi BPOM** (mikoplasma, BCA, diferensiasi, pemantauan kultur sel setelah produksi) dan membantu validasi metode QC lain (sitokin, imunofenotipe, Qubit, sterilitas dan uji GPT).",
          en: "Ran **reproducibility validation tests for BPOM certification** (mycoplasma, BCA, differentiation, post-production cell culture monitoring) and assisted with other QC method validations (cytokine, immunophenotyping, Qubit, sterility and GPT)." },
        { id: "Memantau pertumbuhan mikroba **setiap hari** (media agar, goresan kontrol positif, arsip foto TSA/TSB) dan terlibat dalam uji mikoplasma dan endotoksin.",
          en: "Monitored microbial growth **every day** (agar media, positive-control streaking, archived TSA/TSB photos) and took part in the mycoplasma and endotoxin tests." },
        { id: "Menyiapkan **168 stok cryovial** kontrol positif Bacillus cereus untuk uji reproduksibilitas dan mengelola dokumen QC (laporan, formulir uji, data validasi).",
          en: "Prepared **168 cryovial stocks** of the Bacillus cereus positive control for reproducibility testing and handled QC documents (reports, test forms, validation data)." },
        { id: "Untuk tim riset: kultur sel (thawing, seeding, penggantian medium, panen), penyiapan medium, kriopreservasi, dan **10+ stok cryovial** (NIH-3T3, hDPSC, polip, UC, sel tulang rawan), serta membantu ELISA, CCK-8, MTT, dan pewarnaan DAPI/PI.",
          en: "For the research team: cell culture (thawing, seeding, medium change, harvest), medium preparation, cryopreservation, and **10+ cryovial stocks** (NIH-3T3, hDPSC, polyp, UC, cartilage cells), plus assisting with ELISA, CCK-8, MTT, and DAPI/PI staining." },
        { id: "Membantu validasi **media fill** pada kegiatan produksi.",
          en: "Assisted with **media fill** validation in production." }
      ],
      tags: ["Flow cytometry", "Mycoplasma", "Endotoxin", "BCA assay", "Method validation", "Cell culture", "ELISA", "CCK-8 / MTT"] },

    { track: "wetlab",
      period: { id: "Okt – Des 2026", en: "Oct – Dec 2026" },
      title: { id: "Mahasiswa laboratorium: bioproses hulu dan hilir", en: "Laboratory student: upstream and downstream bioprocessing" },
      org: "Bioengineering 2026 · Daewoong Foundation (Lab IDF)",
      points: [
        { id: "**Hulu**: ekspresi protein rekombinan **FGF** di E. coli, dari sterilisasi medium dan skala labu sampai fermentor, pemanenan sel, dan kontrol kualitas **SDS-PAGE**.",
          en: "**Upstream**: recombinant **FGF** expressed in E. coli, from medium sterilisation and flask-scale culture to the fermentor, cell recovery, and **SDS-PAGE** quality control." },
        { id: "**Hilir**: pengepakan kolom (resin butyl sepharose), kromatografi preparatif, **UF/DF**, **HPLC**, dan uji **A660** untuk perolehan protein, dengan **rhBMP-2** sebagai protein target.",
          en: "**Downstream**: column packing (butyl sepharose resin), preparative chromatography, **UF/DF**, **HPLC**, and an **A660** recovery assay, with **rhBMP-2** as the protein of interest." },
        { id: "**UF/DF**: menentukan permeabilitas air kaset (NWP) dan mendiafiltrasi air ke NaOH 0,05 M dengan pemantauan konduktivitas sampai **5 diavolume** (volume awal **50 mL**; NaOH 0,05 M **10,4 mS/cm**).",
          en: "**UF/DF**: determined the cassette water permeability (NWP) and diafiltered water into 0.05 M NaOH with conductivity tracking up to **5 diavolumes** (starting volume **50 mL**; 0.05 M NaOH **10.4 mS/cm**)." },
        { id: "**Pemurnian rhBMP-2 (SP Sepharose)**: mengerjakan lembar perhitungan kesesuaian sistem (system suitability) dan kemurnian dari data **RP-HPLC**.",
          en: "**rhBMP-2 purification (SP Sepharose)**: worked on the system suitability and purity calculation sheet from the **RP-HPLC** data." }
      ],
      tags: ["Fermentation", "Chromatography", "UF/DF", "HPLC", "SDS-PAGE"] },

    { track: "wetlab",
      period: { id: "Nov 2026", en: "Nov 2026" },
      title: { id: "Praktikum Sel Punca dan Penyuntingan Gen", en: "Stem Cell and Gene Editing practical" },
      org: { id: "Kurikulum gabungan UI–Daewoong (Regenerative Medicine Technology)", en: "UI–Daewoong joint curriculum (Regenerative Medicine Technology)" },
      points: [
        { id: "Kultur **sel punca mesenkimal (MSC)**: teknik aseptik, thawing, penghitungan dan viabilitas, serta subkultur.",
          en: "**Mesenchymal stem cell (MSC)** culture: aseptic technique, thawing, counting and viability, and subculture." },
        { id: "Hasil kultur: thawing pada passage **7** dengan viabilitas **79,7%**, panen pertama pada passage **9** dengan viabilitas **91,6%**.",
          en: "Culture results: thawed at passage **7** with **79.7%** viability, first harvest at passage **9** with **91.6%** viability." },
        { id: "Eksperimen **CRISPR-Cas9**: **3 kondisi × 2 ulangan** (CTRL, HPRT (+), GFP; 6 sumur), transfeksi saat sel ±70% konfluen.",
          en: "**CRISPR-Cas9** experiment: **3 conditions × 2 replicates** (CTRL, HPRT (+), GFP; 6 wells), transfected at about 70% confluence." },
        { id: "Ekstraksi gDNA dengan kontrol kualitas **NanoDrop**: rasio A260/A280 **2,08–2,10**, hasil **415–1.040 ng/µL**.",
          en: "gDNA extraction with **NanoDrop** quality control: A260/A280 ratio **2.08–2.10**, yield **415–1,040 ng/µL**." }
      ],
      tags: ["MSC", "CRISPR-Cas9", "NanoDrop"] },

    { track: "wetlab",
      period: { id: "Jun – Des 2026", en: "Jun – Dec 2026" },
      title: { id: "Asisten praktikum Biologi Molekuler", en: "Teaching Assistant, Molecular Biology" },
      org: { id: "Biologi UI · paruh waktu", en: "Biology UI · part-time" },
      points: [
        { id: "Membimbing **4 mahasiswa** pada praktikum biologi molekuler: isolasi DNA dari E. coli dan S. epidermidis, isolasi RNA dengan CTAB dari H. rosa-sinensis, isolasi protein dari kasein, dan amplifikasi DNA dengan PCR.",
          en: "Guided **4 students** through the molecular biology practicum: DNA isolation from E. coli and S. epidermidis, CTAB RNA isolation from H. rosa-sinensis, protein isolation from casein, and DNA amplification by PCR." },
        { id: "Kontrol kualitas hasil dengan **elektroforesis gel** dan **SDS-PAGE**.",
          en: "Quality control with **gel electrophoresis** and **SDS-PAGE**." },
        { id: "Menyiapkan praktikum serta menilai laporan, proyek akhir, dan ujian tengah dan akhir semester.",
          en: "Prepared the sessions and graded lab reports, the final project, and mid-term and final exams." }
      ],
      tags: ["DNA/RNA isolation", "PCR", "Gel electrophoresis", "SDS-PAGE"] },

    { track: "wetlab",
      period: { id: "Jun – Des 2025", en: "Jun – Dec 2025" },
      title: { id: "Asisten praktikum Genetika", en: "Teaching Assistant, Genetics" },
      org: { id: "Biologi UI · paruh waktu", en: "Biology UI · part-time" },
      points: [
        { id: "Membimbing **5 mahasiswa** dan mengoordinasi **20 asisten praktikum**.",
          en: "Guided **5 students** and coordinated **20 practicum assistants**." },
        { id: "Praktikum: hukum Mendel pada D. melanogaster (mutasi warna mata dan tubuh), kromosom politen dan badan Barr, mitosis dan meiosis pada akar bawang dan genitalia, kariotiping, serta pigmen mata dengan kromatografi **TLC**.",
          en: "Practicum topics: Mendel's laws in D. melanogaster (eye and body colour mutations), polytene chromosomes and Barr bodies, mitosis and meiosis in onion root and genitalia, karyotyping, and eye pigments by **TLC**." },
        { id: "Menyiapkan praktikum serta menilai laporan, proyek akhir, dan ujian.",
          en: "Prepared the sessions and graded reports, the final project, and exams." }
      ],
      tags: ["Drosophila genetics", "Karyotyping", "TLC"] },

    { track: "wetlab",
      period: { id: "Jun – Jul 2025", en: "Jun – Jul 2025" },
      title: { id: "Asisten riset: kultur alga", en: "Research Assistant: algae culture" },
      org: { id: "Biologi UI, penelitian alga · paruh waktu", en: "Biology UI, algae research · part-time" },
      points: [
        { id: "Membantu mengkultur alga di medium **BG-11** setelah isolasi dari lingkungan danau.",
          en: "Helped culture algae in **BG-11** medium after isolation from a lake environment." },
        { id: "Memantau pertumbuhan sel untuk penelitian.",
          en: "Monitored cell growth for the research." }
      ] }
  ],

  /* Kompetensi per bidang (tanpa persentase, supaya tidak ada angka yang tidak bisa dibuktikan) */
  skills: {
    programming: [
      { id: "Klasifikasi citra medis",                            en: "Medical image classification" },
      { id: "Transfer learning dan fine-tuning",                  en: "Transfer learning and fine-tuning" },
      { id: "Ensemble model dan penyetelan ambang",               en: "Model ensembling and threshold tuning" },
      { id: "API model (FastAPI) dan antarmuka web",              en: "Model APIs (FastAPI) and web interfaces" },
      { id: "Python (NumPy, pandas, Matplotlib, Seaborn, scikit-learn)",  en: "Python (NumPy, pandas, Matplotlib, Seaborn, scikit-learn)" },
      { id: "R dan Bioconductor",                                 en: "R and Bioconductor" },
      { id: "Bash dan SQL (analisis data)",                       en: "Bash and SQL (data analysis)" },
      { id: "Pipeline bioinformatika (Nextflow, Snakemake)",      en: "Bioinformatics pipelines (Nextflow, Snakemake)" },
      { id: "Analisis RNA-seq dan ekspresi diferensial",          en: "RNA-seq and differential expression analysis" },
      { id: "Analisis jalur dan pengayaan fungsi",                en: "Pathway and functional enrichment analysis" },
      { id: "Analisis sekuens dan filogenetika",                  en: "Sequence analysis and phylogenetics" },
      { id: "Microsoft Office (Excel: fungsi, grafik, pivot table)", en: "Microsoft Office (Excel: functions, charts, pivot tables)" }
    ],
    wetlab: [
      { id: "Teknik aseptik dan kultur sel",                      en: "Aseptic technique and cell culture" },
      { id: "Penanganan MSC: thawing, subkultur, panen",          en: "MSC handling: thawing, passaging, harvesting" },
      { id: "Sitometri alir dan imunofenotipe",                   en: "Flow cytometry and immunophenotyping" },
      { id: "Uji mikoplasma, BCA, dan diferensiasi",              en: "Mycoplasma, BCA, and differentiation assays" },
      { id: "Uji endotoksin dan bantuan validasi metode QC",      en: "Endotoxin test and QC method validation support" },
      { id: "Pemantauan sterilitas dan pertumbuhan mikroba",      en: "Sterility and microbial growth monitoring" },
      { id: "ELISA, CCK-8, MTT, dan pewarnaan DAPI/PI",           en: "ELISA, CCK-8, MTT, and DAPI/PI staining" },
      { id: "Isolasi DNA, RNA, dan protein; PCR",                 en: "DNA, RNA, and protein isolation; PCR" },
      { id: "Elektroforesis gel dan SDS-PAGE",                    en: "Gel electrophoresis and SDS-PAGE" },
      { id: "Transfeksi CRISPR-Cas9 dan ekstraksi gDNA",          en: "CRISPR-Cas9 transfection and gDNA extraction" },
      { id: "Kromatografi, UF/DF, dan analisis HPLC",             en: "Chromatography, UF/DF, and HPLC analysis" }
    ]
  },

  /* Organisasi, kepanitiaan, dan kegiatan pengajaran (di luar dua bidang). Kosongkan ([]) untuk menyembunyikan. */
  organizations: [
    { period: { id: "Jun – Des 2026", en: "Jun – Dec 2026" },
      title: { id: "Pengajar kolaborasi TKA Biologi", en: "Collaboration Teaching, TKA Biology" },
      org: { id: "MAN 4 Depok · Biologi UI, paruh waktu", en: "MAN 4 Depok · Biology UI, part-time" },
      points: [
        { id: "Bersama dosen koordinator, membantu menyiapkan **14 materi ajar** dalam format pptx dan pdf (**100+ slide**).",
          en: "With the coordinator lecturer, helped prepare **14 teaching topics** in pptx and pdf (**100+ slides**)." },
        { id: "Sesekali bertukar peran dengan dosen koordinator untuk mengajar daring selama **1 jam 30 menit**.",
          en: "At times switched roles with the coordinator lecturer to teach online for **1 hour 30 minutes**." }
      ] },
    { period: { id: "2024 – sekarang", en: "2024 – present" },
      title: { id: "Staf Organizer, PnK", en: "Staff Organizer, PnK" },
      org: { id: "Department Academy & Science · himpunan mahasiswa Biologi", en: "Department Academy & Science · Biology student association" },
      points: [
        { id: "Project Officer **PKM MABA 2024** dan **BIOINFO 2024** (membuat infografis).",
          en: "Project Officer for **PKM MABA 2024** and **BIOINFO 2024** (creating infographics)." },
        { id: "Wakil Project Officer **PROPIL** (pelatihan soft skill), hari-H diikuti **132 peserta**.",
          en: "Vice Project Officer for **PROPIL** (soft-skill training), with **132 participants** on the day." },
        { id: "Bendahara departemen dan PIC pencarian peserta lomba debat bahasa Inggris OIM MIPA.",
          en: "Department Treasurer and PIC for finding participants for the OIM MIPA English debate competition." }
      ] },
    { period: { id: "Jul 2024 – sekarang", en: "Jul 2024 – present" },
      title: { id: "Kepala Divisi Eksplorasi", en: "Head of Exploration Division" },
      org: { id: "OMPT-Canopy · organisasi mahasiswa pecinta tumbuhan", en: "OMPT-Canopy · student plant-lovers organization" },
      points: [
        { id: "Membuat dan mengirim surat izin kegiatan serta proposal ke bagian kemahasiswaan.",
          en: "Prepared and sent event permit letters and proposals to the student affairs office." },
        { id: "Mengatur lokasi pengamatan tumbuhan di lapangan.",
          en: "Arranged field sites for plant observation." }
      ] },
    { period: { id: "Okt – Des 2025", en: "Oct – Dec 2025" },
      title: { id: "Kepala Divisi Logistik", en: "Head of Logistics Division" },
      org: { id: "BioCares 2025 · seminar fakultas Biologi", en: "BioCares 2025 · Biology seminar" },
      points: [
        { id: "Mengoordinasi pengadaan, penyimpanan, dan distribusi perlengkapan laboratorium dan lapangan.",
          en: "Coordinated procurement, storage, and distribution of lab and field supplies." },
        { id: "Mengelola inventaris, anggaran, dan komunikasi dengan vendor.",
          en: "Managed inventory, budget, and vendor communication." },
        { id: "Memimpin tim logistik.",
          en: "Led the logistics team." }
      ] },
    { period: { id: "Jul 2024 – Jan 2025", en: "Jul 2024 – Jan 2025" },
      title: { id: "Staf Ahli Olimpiade Biologi", en: "Expert Staff, Biology Olympiad" },
      org: "BIOFEST 13 · FMIPA Biologi UI",
      points: [
        { id: "Menyusun masing-masing **9 soal** olimpiade untuk final dan penyisihan SMP dan SMA.",
          en: "Wrote **9 olympiad questions** each for the SMP and SMA finals and elimination rounds." },
        { id: "Menjadi penilai final SMA dengan **6 kelompok** peserta pada hari-H.",
          en: "Assessed the SMA final with **6 participant groups** on the day." }
      ] },
    { period: { id: "Jul – Des 2024", en: "Jul – Dec 2024" },
      title: { id: "Wakil Olimpiade Biologi", en: "Deputy, Biology Olympiad" },
      org: "UISO 2024 · UI Science Olympiad",
      points: [
        { id: "Mengelola **2.360 data** peserta olimpiade biologi dan **50 peserta** setelah penyisihan di lokasi.",
          en: "Managed **2,360 participant submissions** for the biology olympiad and **50 participants** after the on-site elimination." },
        { id: "Menjadi penanggung jawab lapangan pada hari-H.",
          en: "Was the on-site person in charge on the day." }
      ] },
    { period: { id: "Okt – Des 2024", en: "Oct – Dec 2024" },
      title: { id: "Staf dan Master of Ceremony", en: "Staff and Master of Ceremony" },
      org: { id: "PDB · pengenalan departemen untuk mahasiswa baru", en: "PDB · department introduction for new students" },
      points: [
        { id: "MC pada acara “Mental Health” dan “Pengenalan UKMD”.",
          en: "MC for the “Mental Health” and “Pengenalan UKMD” events." },
        { id: "Menyusun ToR, cue card, dan kebutuhan MC lainnya.",
          en: "Prepared the ToR, cue cards, and other MC materials." }
      ] }
  ],

  /* by = pihak yang tertera di sertifikat atau penyelenggara. */
  awards: [
    { year: "2025", title: { id: "Finalis Olimpiade Biologi Nasional (ONMIPA 2025)", en: "Finalist, National Biology Olympiad (ONMIPA 2025)" },
      by: "Kemendikti" },
    { year: "2025", title: { id: "Finalis PKM-GFT (OIM MIPA 2025)", en: "Finalist, PKM-GFT (OIM MIPA 2025)" },
      by: { id: "Ketua BEM FMIPA UI", en: "Head of BEM FMIPA UI" } },
    { year: "2025", title: { id: "Finalis Lomba Esai Berpikir Kritis (UNESA 2025)", en: "Finalist, Critical Thinking Essay Competition (UNESA 2025)" },
      by: { id: "Pembina SMARTVATION", en: "Advisor of SMARTVATION" } },
    { year: "2025", title: { id: "Finalis Mahasiswa Berprestasi kategori Sosial dan Lingkungan (MAPRES 2025)", en: "Finalist, Outstanding Student, Social and Environment Category (MAPRES 2025)" },
      by: { id: "Dekan FMIPA", en: "Dean of Faculty MIPA" } },
    { year: "2025", title: { id: "Juara 1 Lomba Esai Berpikir Kritis (OIM MIPA 2025)", en: "1st place, Critical Thinking Essay Competition (OIM MIPA 2025)" },
      by: { id: "Ketua BEM FMIPA UI", en: "Head of BEM FMIPA UI" } },
    { year: "2024", title: { id: "Juara 2 Lomba Esai Berpikir Kritis (OIM MIPA 2024)", en: "2nd place, Critical Thinking Essay Competition (OIM MIPA 2024)" },
      by: { id: "Ketua BEM FMIPA UI", en: "Head of BEM FMIPA UI" } },
    { year: "2024", title: { id: "Runner-up Lomba Esai Berpikir Kritis (OIM UI 2024)", en: "Runner-up, Critical Thinking Essay Competition (OIM UI 2024)" },
      by: { id: "Ketua BEM UI", en: "Head of BEM UI" } }
  ],

  /* Nomor ID sertifikat sengaja tidak ditampilkan. */
  certifications: [
    { title: { id: "Nextflow (sertifikat penyelesaian)", en: "Nextflow (certificate of completion)" }, issuer: "Kalbe Digital University" },
    { title: { id: "Associate Data Analyst", en: "Associate Data Analyst" }, issuer: "DataCamp" },
    { title: { id: "Data Analytics (mini course)", en: "Data Analytics (mini course)" }, issuer: "RevoU" },
    { title: { id: "Associate Data Scientist", en: "Associate Data Scientist" }, issuer: "DataCamp" },
    { title: { id: "Bioconductor R, eksplorasi data Python, dan AWS (sertifikat penyelesaian)", en: "Bioconductor R, Python data exploration, and AWS (certificates of completion)" }, issuer: "DataCamp" },
    { title: { id: "Logika pemrograman, Dasar AI, dan Python", en: "Logic programming, Basic AI, and Python" }, issuer: "Dicoding" }
  ],

  languages: [
    { name: { id: "Bahasa Inggris", en: "English" },
      level: { id: "EPT UI 587 (setara TOEFL ITP)", en: "EPT UI 587 (TOEFL ITP equivalent)" } },
    { name: { id: "Bahasa Indonesia", en: "Indonesian" },
      level: { id: "UKBI: Sangat Unggul", en: "UKBI: Sangat Unggul" } }
  ],

  /* track: "programming" | "wetlab"
     category: programming → ai | data | bioinfo | web   ·   wetlab → qc | cell | molecular | bioprocess
     highlights (opsional): angka ringkas di jendela detail. tech: teknologi atau metode. */
  projects: [
    /* ---------- Programming ---------- */
    { id: "busi-detection", track: "programming", category: "ai", year: 2026, cover: "Folders/assets/img/covers/busi.svg",
      title: { id: "Triase USG Payudara (BUSI Detection)", en: "Breast Ultrasound Triage (BUSI Detection)" },
      summary: { id: "AI yang memilah USG payudara menjadi benign, malignant, atau normal agar kasus yang dicurigai ganas naik ke atas daftar kerja radiolog.",
                 en: "AI that sorts breast ultrasound scans into benign, malignant, or normal so suspected malignant cases rise to the top of the radiologist's worklist." },
      description: { id: "Dibuat untuk kasus RS Beeonic pada ASBE UI Workshop dan Mini Study Case Competition 2026. Model memakai EfficientNet-B0 berbobot ImageNet yang dilatih dua tahap (kepala klasifikasi, lalu fine-tuning), ditambah dekoder segmentasi lesi yang hanya dipakai saat pelatihan. Sistem akhirnya adalah ensemble tiga model dengan flip test-time augmentation dan ambang malignant yang disetel pada data validasi. Model dilayani lewat FastAPI (satu permintaan bisa memilah hingga 20 gambar) dan antarmuka web dengan daftar kerja terurut, overlay lesi, serta ekspor CSV. Ini alat bantu keputusan, bukan diagnosis: radiolog tetap memeriksa setiap gambar. Data berasal dari satu sumber (dataset BUSI), angka diukur pada 117 gambar uji sehingga selang kepercayaannya lebar, dan hasilnya perlu dikonfirmasi pada data rumah sakit.",
                      en: "Built for the RS Beeonic case at the ASBE UI Workshop and Mini Study Case Competition 2026. The model is an ImageNet-pretrained EfficientNet-B0 trained in two stages (classification head, then fine-tuning), plus a lesion-segmentation decoder used only during training. The final system is an ensemble of three models with flip test-time augmentation and a malignant threshold tuned on the validation set. It is served through FastAPI (one request can sort up to 20 images) and a web interface with a sorted worklist, lesion overlay, and CSV export. It is decision support, not a diagnosis: a radiologist still reviews every image. The data comes from a single source (the BUSI dataset), the numbers are measured on 117 test images so confidence intervals are wide, and the results need confirming on hospital data." },
      highlights: [
        { value: { id: "0,846", en: "0.846" }, label: { id: "Akurasi (data uji)", en: "Test accuracy" } },
        { value: { id: "0,806", en: "0.806" }, label: { id: "Recall malignant", en: "Malignant recall" } },
        { value: { id: "0,838", en: "0.838" }, label: { id: "Macro F1", en: "Macro F1" } }
      ],
      tech: ["Python", "TensorFlow / Keras", "EfficientNet-B0", "FastAPI", "Google Colab"],
      links: { repo: "https://github.com/Bimo-Hadi/BUSI_Detection" } },

    { id: "minirevou-data", track: "programming", category: "data", year: 2026, cover: "Folders/assets/img/covers/revou.svg",
      title: { id: "Visualisasi Pendanaan Proyek (MiniRevoU)", en: "Project Funding Visualization (MiniRevoU)" },
      summary: { id: "Grafik untuk melihat kontraktor mana yang menerima dana proyek infrastruktur dan bagaimana dana tersebar.",
                 en: "Charts showing which contractors receive infrastructure project funding and how it is distributed." },
      description: { id: "Latihan analisis data pada MiniRevoU. Datasetnya memuat proyek infrastruktur (drainase, jembatan, gedung, flyover) lengkap dengan lokasi, tanggal mulai dan selesai, anggaran, dan kontraktor. Alurnya: pengumpulan, pembersihan, pengolahan, lalu evaluasi data, dengan tujuan merancang grafik pendanaan per kontraktor. Wawasan yang dikejar: pendanaan yang lebih tepat sasaran ke kontraktor tepercaya, dan data sebaran dana yang bisa membantu kontraktor berdana kecil meningkatkan daya saingnya.",
                      en: "A data analysis exercise from MiniRevoU. The dataset covers infrastructure projects (drainage, bridges, buildings, flyovers) with location, start and end dates, budget, and contractor. The workflow was data collection, cleaning, processing, and evaluation, aimed at designing charts of funding by contractor. The insight pursued: funding that reaches trustworthy contractors more accurately, and distribution data that could help low-funded contractors become more competitive." },
      tech: ["Data cleaning", "Data visualization"],
      links: { repo: "https://github.com/Bimo-Hadi/2611_MiniRevoU" } },

    { id: "omicslite-rnaseq", track: "programming", category: "bioinfo", year: 2026, cover: "Folders/assets/img/covers/omicslite.svg",
      title: { id: "Modul Pelatihan RNA-seq Virus Dengue (OmicsLite)", en: "Dengue Virus RNA-seq Training Module (OmicsLite)" },
      summary: { id: "Modul pelatihan transkriptomik untuk komunitas bioinformatika OmicsLite, dengan survei sebelum dan sesudah pelatihan.",
                 en: "A transcriptomics training module for the OmicsLite bioinformatics community, with surveys before and after the training." },
      description: { id: "Dibuat sebagai relawan Divisi Riset dan Kurikulum komunitas bioinformatika OmicsLite (Des 2025 – Mar 2026). Saya meriset basis data bioinformatika, menyusun kerangka belajar bioinformatika berbasis proyek, dan membuat materi belajar singkat yang mudah diakses di GitHub (R) untuk 400+ peserta. Untuk pelatihan riset translasional, saya merancang modul RNA-seq virus dengue. Survei sebelum dan sesudah pelatihan menunjukkan peningkatan proporsi peserta yang melaporkan tingkat pemahaman “paham” tentang proyek transkriptomik (hingga 50% dari seluruh peserta).\n\nProgram yang dilayani adalah Bioinformatics Research Starter Program (BRSP) #1 dengan topik transkriptomik dan analisis ekspresi gen diferensial. Hasil divisi kami berupa modul, video tutorial, tugas dan kuis di Google Classroom, serta versi belajar mandiri (self-paced). Dalam pembuatan modul saya berkontribusi terutama pada Modul 3 bersama satu rekan dan membantu modul lain.\n\nBRSP #1 diikuti 424 peserta dari 54 kampus dalam negeri, 7 kampus luar negeri, 56 program studi, dan 8 perusahaan atau badan lainnya.",
                      en: "Made as a volunteer in the Research and Curriculum Division of the OmicsLite bioinformatics community (Dec 2025 – Mar 2026). I researched bioinformatics databases, developed a project-based bioinformatics learning framework, and produced concise, accessible learning materials on GitHub (R) for 400+ participants. For translational research training, I designed an RNA-seq module on dengue virus. Surveys before and after the training showed a higher share of participants reporting an “understood” level of knowledge about transcriptomics projects (up to 50% of participants).\n\nThe program served was the Bioinformatics Research Starter Program (BRSP) #1, on transcriptomics and differential gene expression analysis. Our division delivered modules, tutorial videos, assignments and quizzes on Google Classroom, and a self-paced version. In building the modules I mainly contributed to Module 3 with a partner and assisted with the other modules.\n\nBRSP #1 had 424 participants from 54 domestic campuses, 7 overseas campuses, 56 study programs, and 8 companies or other institutions." },
      highlights: [
        { value: "424", label: { id: "Peserta BRSP #1", en: "BRSP #1 participants" } },
        { value: "54", label: { id: "Kampus dalam negeri", en: "Domestic campuses" } },
        { value: "7", label: { id: "Kampus luar negeri", en: "Overseas campuses" } }
      ],
      tech: ["R", "RNA-seq", "GitHub"] },

    { id: "bioinformatics-course", track: "programming", category: "bioinfo", year: 2025, cover: "Folders/assets/img/covers/bioinfo.svg",
      title: { id: "Proyek Mata Kuliah Bioinformatika (nilai A)", en: "Bioinformatics Course Projects (Grade A)" },
      summary: { id: "Dari analisis sekuens dengan BLAST sampai gen terekspresi berbeda pada pasien dengue dan pohon filogenetik.",
                 en: "From BLAST sequence analysis to differentially expressed genes in dengue patients and phylogenetic trees." },
      description: { id: "Proyek dari mata kuliah Bioinformatika (Biologi FMIPA UI, Jan–Jun 2025, nilai A). Isinya: analisis sekuens gen dan asam amino dari tiga dataset dengan BLASTN, BLASTP, BLASTX, dan TBLASTX; perbandingan genom mitokondria dan kloroplas dengan MAUVE untuk melihat kompleksitas evolusi kedua organel; analisis gen terekspresi berbeda pada 26 pasien dengue (ND, DF, DHF) dengan GEO, g:Profiler, dan KEGG Pathway, lengkap dengan heatmap gen naik dan turun, pemodelan jalur, dan pengelompokan fungsi gen di R; evaluasi parameter primer forward dan reverse BRCA1 manusia dengan Primer3; pemangkasan dan perakitan kontig dari sekuens Sanger dengan BioEdit; analisis metabolit sekunder Kitasatospora setae KM-6054 dengan antiSMASH 8.0; dan pohon filogenetik di MEGA dengan beberapa metode (maximum likelihood, minimum evolution, Bayesian, NJ, dan UPGMA).",
                      en: "Projects from the Bioinformatics course (Biology FMIPA UI, Jan – Jun 2025, Grade A). They covered gene and amino acid sequence analysis on three datasets with BLASTN, BLASTP, BLASTX, and TBLASTX; a comparison of mitochondrial and chloroplast genomes with MAUVE to see how the two organelles evolved; differential expression in 26 dengue patients (ND, DF, DHF) with GEO, g:Profiler, and KEGG Pathway, including R heatmaps of up- and down-regulated genes, pathway modelling, and clustering of gene functions; evaluation of forward and reverse primer parameters for human BRCA1 with Primer3; trimming and contig assembly of Sanger sequences with BioEdit; secondary-metabolite analysis of Kitasatospora setae KM-6054 with antiSMASH 8.0; and phylogenetic trees in MEGA with several methods (maximum likelihood, minimum evolution, Bayesian, NJ, and UPGMA)." },
      highlights: [
        { value: "A", label: { id: "Nilai mata kuliah", en: "Course grade" } },
        { value: "26", label: { id: "Pasien dengue (ND, DF, DHF)", en: "Dengue patients (ND, DF, DHF)" } },
        { value: "3", label: { id: "Dataset sekuens (BLAST)", en: "Sequence datasets (BLAST)" } }
      ],
      tech: ["BLAST", "MAUVE", "GEO", "g:Profiler", "KEGG", "R", "Primer3", "BioEdit", "antiSMASH", "MEGA"],
      links: { repos: [
        { label: "Bimomus/seqBLAST-Exclude", url: "https://github.com/Bimomus/seqBLAST-Exclude" },
        { label: "Bimomus/Compare.Genome_Mitochondria-Chloroplast", url: "https://github.com/Bimomus/Compare.Genome_Mitochondria-Chloroplast" },
        { label: "Bimomus/Dengue_DF-DHF-ND", url: "https://github.com/Bimomus/Dengue_DF-DHF-ND" },
        { label: "Bimomus/Primer-BRCA1-Human", url: "https://github.com/Bimomus/Primer-BRCA1-Human" },
        { label: "Bimomus/Kitasatospora-setae-KM-6054-antiSMASH8", url: "https://github.com/Bimomus/Kitasatospora-setae-KM-6054-antiSMASH8" },
        { label: "Bimomus/phylogeny_some-microorganisms", url: "https://github.com/Bimomus/phylogeny_some-microorganisms" }
      ] } },

    { id: "kidney-rnaseq", track: "programming", category: "bioinfo", year: 2025, cover: "Folders/assets/img/covers/rnaseq.svg",
      title: { id: "RNA-seq Fibrosis Ginjal dengan Bioconductor", en: "Kidney Fibrosis RNA-seq with Bioconductor" },
      summary: { id: "Ekspresi diferensial ginjal normal dan fibrosis ginjal (fokus gen SMOC2) dengan DESeq2.",
                 en: "Differential expression between normal and fibrotic kidney (focus on SMOC2) with DESeq2." },
      description: { id: "Proyek dari kursus RNA-seq with Bioconductor R di DataCamp (Mar–Jun 2025). Saya menelusuri alur kerja RNA-seq pada 7 dataset manusia dengan 47.729 gen (ENSG) untuk membandingkan ginjal normal dan fibrosis ginjal, dengan fokus ekspresi gen SMOC2. DESeq2 dipakai bersama shrinkage log2 fold change untuk menentukan gen yang naik dan turun, dan koreksi Benjamini–Hochberg untuk menekan hasil positif palsu.",
                      en: "A project from the RNA-seq with Bioconductor R course on DataCamp (Mar – Jun 2025). I worked through an RNA-seq workflow on 7 human datasets with 47,729 genes (ENSG), comparing normal kidney with kidney fibrosis and focusing on SMOC2 expression. DESeq2 was used with log2 fold-change shrinkage to determine up- and down-regulated genes, and Benjamini–Hochberg correction to reduce false positives." },
      highlights: [
        { value: "7", label: { id: "Dataset manusia", en: "Human datasets" } },
        { value: { id: "47.729", en: "47,729" }, label: { id: "Gen (ENSG)", en: "Genes (ENSG)" } }
      ],
      tech: ["R", "Bioconductor", "DESeq2", "Benjamini–Hochberg"] },

    { id: "nextflow-training", track: "programming", category: "bioinfo", year: 2025, cover: "Folders/assets/img/covers/nextflow.svg",
      title: { id: "Pipeline RNA-seq dengan Nextflow (latihan nf-training)", en: "RNA-seq Pipeline with Nextflow (nf-training exercise)" },
      summary: { id: "Latihan Nextflow dari materi nf-training: indeks transkriptom, FastQC, kuantifikasi, dan laporan MultiQC.",
                 en: "A Nextflow exercise from the nf-training material: transcriptome index, FastQC, quantification, and a MultiQC report." },
      description: { id: "Latihan dari materi nf-training untuk mempelajari Nextflow. Pipeline membaca pasangan berkas bacaan (read pairs), membuat indeks dari transkriptom, menjalankan FastQC dan kuantifikasi, lalu menggabungkan hasilnya dalam satu laporan MultiQC. Pada Juni 2025 saya juga menyelesaikan lokakarya Nextflow for Beginners (Bioinformatics and Biodiversity Conference) dan kelas Nextflow Fundamental. Ini latihan belajar dengan data contoh, bukan analisis penelitian.",
                      en: "An exercise from the nf-training material for learning Nextflow. The pipeline reads read pairs, builds an index from the transcriptome, runs FastQC and quantification, then combines the results in a single MultiQC report. In June 2025 I also completed the Nextflow for Beginners workshop (Bioinformatics and Biodiversity Conference) and the Nextflow Fundamental course. This is a learning exercise on sample data, not a research analysis." },
      tech: ["Nextflow", "FastQC", "MultiQC", "RNA-seq quantification"],
      links: { repo: "https://github.com/Bimomus/Train_Nextflow" } },

    { id: "house-price-ml", track: "programming", category: "data", year: 2025, cover: "Folders/assets/img/covers/houseprice.svg",
      title: { id: "Prediksi Harga Rumah dengan Python", en: "House Price Prediction with Python" },
      summary: { id: "Membersihkan data penjualan rumah dan memprediksi harga jual dengan random forest dan regresi linier.",
                 en: "Cleaning house-sales data and predicting sale prices with random forest and linear regression." },
      description: { id: "Proyek dari kursus Data Scientist with Python di DataCamp (Jul 2024 – Jan 2025). Dataset penjualan rumah dibersihkan (mencari nilai hilang) dan diagregasi, lalu dipakai untuk menerapkan machine learning dasar, yaitu random forest dan regresi linier, guna memprediksi harga jual rumah.",
                      en: "A project from the Data Scientist with Python course on DataCamp (Jul 2024 – Jan 2025). A house-sales dataset was cleaned (finding missing values) and aggregated, then used to apply basic machine learning, namely random forest and linear regression, to predict house sale prices." },
      tech: ["Python", "scikit-learn", "Random forest", "Linear regression"] },

    { id: "portfolio-site", track: "programming", category: "web", year: 2026, cover: "Folders/assets/img/covers/site.svg",
      title: { id: "Situs Portofolio Pribadi", en: "Personal Portfolio Website" },
      summary: { id: "Situs statis dua bahasa (ID/EN) tanpa framework dan tanpa proses build.",
                 en: "A bilingual (ID/EN) static site with no framework and no build step." },
      description: { id: "Situs yang sedang Anda lihat. Tata letaknya (sidebar profil dan halaman bertab) terinspirasi dari vCard. Isinya dikelola dari satu berkas data, dengan tema terang dan gelap, empat warna aksen, filter dan pencarian proyek, serta tombol cetak resume ke PDF.",
                      en: "The site you are looking at. Its layout (profile sidebar and tabbed pages) is inspired by vCard. Content is managed from a single data file, with light and dark themes, four accent colours, project filters and search, and a print-to-PDF resume button." },
      tech: ["HTML", "CSS", "JavaScript"],
      links: { repo: "https://github.com/Bimo-Hadi/Portfolio" } },

    /* ---------- Wet lab ---------- */
    { id: "prostem-internship", track: "wetlab", category: "qc", year: 2026, cover: "Folders/assets/img/photos/prostem-biosafety-cabinet.jpg",
      coverAlt: { id: "Tangan bersarung tangan memegang pipet di dalam biosafety cabinet, dengan cawan agar, spreader berkemasan steril, dan rak tabung di permukaan kerja",
                  en: "A gloved hand holding a pipette inside a biosafety cabinet, with agar plates, spreaders in sterile packaging, and a tube rack on the work surface" },
      title: { id: "Magang Quality Control di PT Prodia Stem Cell", en: "Quality Control Internship at PT Prodia Stem Cell" },
      summary: { id: "Januari–Agustus 2026: uji QC produk sel punca, validasi untuk sertifikasi BPOM, dan dukungan untuk tim riset.",
                 en: "January to August 2026: QC testing of stem cell products, validation for BPOM certification, and support for the research team." },
      description: { id: "Magang di PT Prodia Stem Cell (ProSTEM), Jakarta Pusat, pada Januari–Agustus 2026. Di bagian Quality Control saya mengoperasikan flow cytometry untuk uji sitokin produk bebas sel, uji CD34 (optimasi dan kontrol), dan imunofenotipe (4 bulan), menjalankan uji validasi reproduksibilitas untuk sertifikasi BPOM (uji mikoplasma, BCA, diferensiasi, dan pemantauan kultur sel setelah produksi), memantau pertumbuhan mikroba setiap hari (media agar, goresan kontrol positif, arsip foto TSA/TSB), serta terlibat dalam uji mikoplasma dan endotoksin.\n\nSaya juga membantu validasi metode QC lain (sitokin, imunofenotipe, protein total dengan Qubit, sterilitas dan uji GPT), menyiapkan 168 stok cryovial kontrol positif Bacillus cereus, mengalikuotkan reagen MycoAlert, substrat, dan kontrol mikoplasma, serta mengelola dokumen QC (laporan dan formulir pengujian, observasi plate kultur, formulir retain dan sterilitas, data validasi).\n\nDi kegiatan riset saya membantu mengambil sampel dari cryostorage, mengerjakan kultur sel (thawing, seeding, penggantian medium, panen), isolasi hDPSC dan diferensiasi sel (osteosit), penyiapan medium (GM, FM, HPL), kriopreservasi, membuat lebih dari 10 stok cryovial (NIH-3T3, hDPSC, polip, UC, dan sel tulang rawan), serta membantu ELISA, CCK-8, MTT, dan pewarnaan DAPI dan PI. Di kegiatan produksi saya membantu validasi media fill (prosedur dan pengemasan panen, kontrol positif dan sampel).",
                      en: "An internship at PT Prodia Stem Cell (ProSTEM), Central Jakarta, from January to August 2026. In Quality Control I operated flow cytometry for the cytokine test on a cell-free product, the CD34 test (optimisation and controls), and immunophenotyping (4 months), ran reproducibility validation tests for BPOM certification (mycoplasma test, BCA assay, differentiation assay, and cell culture monitoring after production), monitored microbial growth every day (agar media, positive-control streaking, archived TSA/TSB photos), and took part in the mycoplasma and endotoxin tests.\n\nI also assisted with other QC method validations (cytokine, immunophenotyping, total protein by Qubit, sterility and GPT), prepared 168 cryovial stocks of the Bacillus cereus positive control, aliquoted MycoAlert reagent, substrate, and mycoplasma control, and handled QC documents (test reports and forms, culture plate observation, retain and sterility forms, validation data).\n\nOn the research side I helped retrieve samples from cryostorage, did cell culture work (thawing, seeding, medium change, harvest), hDPSC isolation and cell differentiation (osteocyte), medium preparation (GM, FM, HPL), cryopreservation, prepared more than 10 cryovial stocks (NIH-3T3, hDPSC, polyp, UC, and cartilage cells), and assisted with ELISA, CCK-8, MTT, and DAPI and PI staining. In production I assisted with media fill validation (procedure and packaging of the harvest, positive control and samples)." },
      highlights: [
        { value: "4", label: { id: "Bulan mengoperasikan flow cytometry", en: "Months operating flow cytometry" } },
        { value: "10+", label: { id: "Stok cryovial dibuat", en: "Cryovial stocks prepared" } },
        { value: "168", label: { id: "Stok cryovial kontrol positif B. cereus", en: "B. cereus positive-control cryovial stocks" } }
      ],
      tech: ["Flow cytometry", "Mycoplasma testing", "Endotoxin test", "BCA assay", "Differentiation assay", "Method validation", "Microbial monitoring", "Cell culture", "Cryopreservation", "ELISA", "CCK-8 / MTT"],
      gallery: [
        { src: "Folders/assets/img/photos/prostem-cell-counter.jpg", w: 1400, h: 788,
          alt: { id: "Layar alat penghitung sel otomatis dengan hasil trypan blue: 2,88 × 10⁶ per mL, 99 persen hidup dan 1 persen mati",
                 en: "Automated cell counter screen with a trypan blue result: 2.88 × 10⁶ per mL, 99 percent live and 1 percent dead" },
          caption: { id: "Penghitungan sel otomatis dengan trypan blue: viabilitas 99%", en: "Automated cell count with trypan blue: 99% viability" } },
        { src: "Folders/assets/img/photos/prostem-agar-plates.jpg", w: 1400, h: 788,
          alt: { id: "Beberapa tumpukan cawan agar berlabel di atas meja stainless, dengan dry bath di belakangnya",
                 en: "Several stacks of labelled agar plates on a stainless steel bench, with a dry bath behind them" },
          caption: { id: "Tumpukan cawan agar berlabel di meja kerja (label dikaburkan)", en: "Stacks of labelled agar plates on the bench (labels blurred)" } },
        { src: "Folders/assets/img/photos/prostem-balance.jpg", w: 1400, h: 788,
          alt: { id: "Tabung bertutup merah di atas neraca KERN yang menunjukkan 1,2 g",
                 en: "A red-capped tube on a KERN balance showing 1.2 g" },
          caption: { id: "Menimbang tabung bertutup merah di neraca (terbaca 1,2 g)", en: "Weighing a red-capped tube on a balance (reading 1.2 g)" } },
        { src: "Folders/assets/img/photos/prostem-evos-screen.jpg", w: 1400, h: 788,
          alt: { id: "Layar sistem pencitraan EVOS XL Core yang menampilkan sel dengan pewarnaan merah",
                 en: "EVOS XL Core imaging system screen showing cells with red staining" },
          caption: { id: "Sel berpewarna merah di layar EVOS XL Core", en: "Red-stained cells on the EVOS XL Core screen" } }
      ] },

    { id: "msc-culture", track: "wetlab", category: "cell", year: 2026, cover: "Folders/assets/img/photos/msc-micrograph.jpg",
      coverAlt: { id: "Mikrograf kultur sel punca mesenkimal: sel memanjang seperti gelendong, tumbuh rapat dan searah",
                  en: "Micrograph of a mesenchymal stem cell culture: elongated, spindle-shaped cells growing densely in a common direction" },
      title: { id: "Kultur Sel Punca Mesenkimal (MSC)", en: "Mesenchymal Stem Cell (MSC) Culture" },
      summary: { id: "Praktikum kultur MSC dari thawing sampai panen dan penanaman ulang.",
                 en: "MSC culture practical from thawing through harvesting and reseeding." },
      description: { id: "Bagian dari kurikulum gabungan UI–Daewoong (Regenerative Medicine Technology: Stem Cell and Gene Editing). Alur kerjanya mencakup teknik aseptik, thawing, penghitungan sel dan viabilitas, penanaman, penggantian medium, panen dan penanaman ulang, serta pengamatan sel. Pada laporan kultur sel saya, sel di-thawing pada passage 7 dengan viabilitas 79,7% dan dipanen pertama kali pada passage 9 dengan viabilitas 91,6%.",
                      en: "Part of the UI–Daewoong joint curriculum (Regenerative Medicine Technology: Stem Cell and Gene Editing). The workflow covered aseptic technique, thawing, cell counting and viability, seeding, medium change, harvesting and reseeding, and cell observation. In my cell culture report, cells were thawed at passage 7 with 79.7% viability and first harvested at passage 9 with 91.6% viability." },
      highlights: [
        { value: { id: "79,7%", en: "79.7%" }, label: { id: "Viabilitas saat thawing (P7)", en: "Viability at thaw (P7)" } },
        { value: { id: "91,6%", en: "91.6%" }, label: { id: "Viabilitas saat panen (P9)", en: "Viability at harvest (P9)" } }
      ],
      tech: ["Aseptic technique", "Cell counting and viability", "Subculture", "Harvesting and reseeding"] },

    { id: "crispr-editing", track: "wetlab", category: "molecular", year: 2026, cover: "Folders/assets/img/photos/crispr-gel.jpg",
      coverAlt: { id: "Gel elektroforesis DNA dengan satu lajur ladder di tiap tepi dan enam sampel berlabel G+, G−, H+, H−, C+, dan C−",
                  en: "A DNA electrophoresis gel with a ladder lane at each edge and six samples labelled G+, G−, H+, H−, C+, and C−" },
      title: { id: "Penyuntingan Gen CRISPR-Cas9", en: "CRISPR-Cas9 Gene Editing" },
      summary: { id: "Eksperimen transfeksi Cas9 dengan tiga kondisi, ditutup dengan ekstraksi gDNA dan kontrol kualitas.",
                 en: "A three-condition Cas9 transfection experiment, finished with gDNA extraction and quality control." },
      description: { id: "Praktikum penyuntingan gen dari kurikulum UI–Daewoong. Desainnya tiga kondisi (CTRL, HPRT (+), dan GFP) dengan dua ulangan, total enam sumur. Volume reagen dihitung per sumur (Opti-MEM, TrueCut Cas9, CRISPRMAX), dan transfeksi dilakukan saat sel sekitar 70% konfluen tanpa debris. Setelah itu gDNA diekstraksi dan diukur dengan NanoDrop. Gel elektroforesis di sampul memuat dua lajur ladder dan enam sampel (G+, G−, H+, H−, C+, C−).",
                      en: "A gene editing practical from the UI–Daewoong curriculum. The design had three conditions (CTRL, HPRT (+), and GFP) in duplicate, six wells in total. Reagent volumes were calculated per well (Opti-MEM, TrueCut Cas9, CRISPRMAX), and transfection was done when cells were about 70% confluent with no debris. gDNA was then extracted and measured on a NanoDrop. The electrophoresis gel on the cover has two ladder lanes and six samples (G+, G−, H+, H−, C+, C−)." },
      highlights: [
        { value: "3 × 2", label: { id: "Kondisi × ulangan", en: "Conditions × replicates" } },
        { value: { id: "2,08–2,10", en: "2.08–2.10" }, label: { id: "Rasio A260/A280", en: "A260/A280 ratio" } },
        { value: { id: "415–1.040", en: "415–1,040" }, label: { id: "Hasil gDNA (ng/µL)", en: "gDNA yield (ng/µL)" } }
      ],
      tech: ["Cas9 transfection", "gDNA extraction", "NanoDrop QC", "Gel electrophoresis"],
      gallery: [
        { src: "Folders/assets/img/photos/crispr-tubes.jpg", w: 630, h: 790,
          alt: { id: "Enam tabung kecil bertutup dengan tulisan tangan biru di rak biru, masing-masing diberi nomor 1 sampai 6 dengan tulisan merah",
                 en: "Six small capped tubes with blue handwriting in a blue rack, each numbered 1 to 6 in red" },
          caption: { id: "Enam tabung bertulisan tangan di rak, diberi nomor 1–6", en: "Six hand-labelled tubes in a rack, numbered 1–6" } }
      ] },

    { id: "ecoli-fermentation", track: "wetlab", category: "bioprocess", year: 2026, cover: "Folders/assets/img/photos/fermentation-lb-broth.jpg",
      coverAlt: { id: "Botol media LB broth berisi cairan kuning dengan label laboratorium: kategori Media tercentang dan kolom pembuat tertulis Group 4",
                  en: "A bottle of yellow LB broth with a lab label: the Media category is ticked and the maker field reads Group 4" },
      title: { id: "Fermentasi E. coli (Bioproses Hulu)", en: "E. coli Fermentation (Upstream Bioprocessing)" },
      summary: { id: "Bioproses hulu dari sterilisasi medium sampai fermentor, dengan grafik pertumbuhan OD600 dari data uji coba.",
                 en: "Upstream bioprocessing from medium sterilisation to the fermentor, with an OD600 growth graph from trial data." },
      description: { id: "Bagian bioproses hulu dari pelatihan di Daewoong Foundation (Lab IDF), dengan ekspresi protein rekombinan FGF di E. coli sebagai kasusnya. Alurnya mencakup sterilisasi medium, kultur skala labu, fermentor, pemanenan sel, dan kontrol kualitas SDS-PAGE. Medium LB broth disiapkan dalam botol bertutup aluminium foil dan didiamkan dulu pada suhu ruang untuk melihat ada tidaknya kontaminasi.\n\nGrafik pertumbuhan berasal dari data uji coba (trial) fermentasi batch E. coli di fermentor BioFlo 120. OD600 inokulum naik sampai 1,86 pada jam ke-5, sedangkan OD600 di fermentor naik dari 0,31 menjadi 5,78 pada jam ke-17 pada suhu sekitar 37 °C. Fermentor disampel tiap jam sampai jam ke-5, lalu pada jam ke-17 dan ke-17,5, jadi garis putus-putus di grafik menandai interval tanpa sampel, bukan hasil pengukuran.",
                      en: "The upstream bioprocessing part of the training at Daewoong Foundation (Lab IDF), with recombinant FGF expressed in E. coli as the case. The workflow covered medium sterilisation, flask-scale culture, the fermentor, cell recovery, and SDS-PAGE quality control. LB broth was prepared in a foil-capped bottle and first left at room temperature to check for contamination.\n\nThe growth graph comes from trial data of a batch E. coli fermentation on a BioFlo 120 fermentor. Inoculum OD600 rose to 1.86 at hour 5, while fermentor OD600 rose from 0.31 to 5.78 at hour 17 at about 37 °C. The fermentor was sampled every hour up to hour 5, then at hours 17 and 17.5, so the dashed line on the graph marks an interval with no samples, not a measurement." },
      highlights: [
        { value: { id: "17,5 jam", en: "17.5 h" }, label: { id: "Rentang pengambilan sampel", en: "Sampling span" } },
        { value: { id: "0,31 → 5,78", en: "0.31 → 5.78" }, label: { id: "OD600 fermentor (jam 0 → 17)", en: "Fermentor OD600 (hour 0 → 17)" } },
        { value: "≈ 37 °C", label: { id: "Suhu kultur", en: "Culture temperature" } }
      ],
      tech: ["Media sterilization", "Flask-scale culture", "Fermentor (BioFlo 120)", "Cell recovery", "SDS-PAGE", "OD600 monitoring"],
      gallery: [
        { src: "Folders/assets/img/photos/fermentation-growth.png", w: 1223, h: 867,
          alt: { id: "Grafik garis OD600 terhadap waktu dalam jam untuk inokulum dan fermentor: OD600 fermentor naik dari 0,31 menjadi 5,78 pada jam ke-17, dengan interval jam 5 sampai 17 diberi pita abu-abu bertanda tanpa sampel",
                 en: "Line graph of OD600 against time in hours for the inoculum and the fermentor: fermentor OD600 rises from 0.31 to 5.78 at hour 17, with the hour 5 to 17 interval shaded grey and marked as having no samples" },
          caption: { id: "Pertumbuhan E. coli (OD600) pada uji coba fermentor. Garis putus-putus dan pita abu-abu menandai jam 5–17 yang tidak disampel.",
                     en: "E. coli growth (OD600) in a fermentor trial. The dashed line and grey band mark hours 5–17, which were not sampled." } },
        { src: "Folders/assets/img/photos/fermentation-lb-bottle.jpg", w: 780, h: 1125,
          alt: { id: "Botol media LB broth berwarna kuning, ditutup aluminium foil, dengan label laboratorium di bagian depan",
                 en: "A bottle of yellow LB broth capped with aluminium foil, with a lab label on the front" },
          caption: { id: "Botol LB broth bertutup foil, didiamkan pada suhu ruang untuk memeriksa kontaminasi (kolom tanda tangan dikaburkan)",
                     en: "Foil-capped LB broth bottle, left at room temperature to check for contamination (signature field blurred)" } }
      ] },

    { id: "rhbmp2-purification", track: "wetlab", category: "bioprocess", year: 2026, cover: "Folders/assets/img/photos/rhbmp2-sds-page.png",
      coverAlt: { id: "Gel SDS-PAGE dengan lajur marker, standar rhBMP-2, flow through, unbound wash, wash, dan elusi; pita utama terlihat di lajur elusi",
                  en: "An SDS-PAGE gel with marker, rhBMP-2 standard, flow-through, unbound wash, wash, and elution lanes; the main band is in the elution lane" },
      title: { id: "Pemurnian rhBMP-2 dengan SP Sepharose", en: "rhBMP-2 Purification on SP Sepharose" },
      summary: { id: "Praktikum pemurnian protein rekombinan dengan resin penukar kation dan analisis kemurnian RP-HPLC.",
                 en: "Recombinant protein purification practical on a cation-exchange resin, with RP-HPLC purity analysis." },
      description: { id: "Praktikum kelompok untuk memurnikan rhBMP-2 (recombinant human bone morphogenetic protein 2) dengan resin SP Sepharose. Saya mengerjakan lembar perhitungan untuk kesesuaian sistem (system suitability) dan kemurnian dari data RP-HPLC.\n\nGambar dan angka hasil pemurnian pada kartu ini (gel SDS-PAGE di sampul, kromatogram, perolehan protein, endotoksin, dan kemurnian) adalah data bersama dari asisten lab. Kromatogram memperlihatkan dua puncak, di tahap wash dan elusi. Pada gel SDS-PAGE, pita utama rhBMP-2 muncul di lajur elusi sejajar dengan standar, sedangkan pita pengotor muncul di lajur wash. Protein di eluat 21,78 mg dari 74,80 mg di sampel muatan, dan endotoksin turun dari 273,7 menjadi 5,05 EU/mg. Sebelum dipakai, kolom dievaluasi dengan tinggi plat tereduksi 4,51 (kriteria ≤5), asimetri 1,34 (kriteria 0,8–1,8), dan tinggi bed 10,2 cm (kriteria 8–12 cm).",
                      en: "A group practical on purifying rhBMP-2 (recombinant human bone morphogenetic protein 2) with SP Sepharose resin. I worked on the spreadsheet for system suitability and purity calculations from the RP-HPLC data.\n\nThe purification images and figures on this card (the SDS-PAGE gel on the cover, the chromatogram, protein recovery, endotoxin, and purity) are shared data from the lab assistants. The chromatogram shows two peaks, in the wash and elution steps. On the SDS-PAGE gel, the main rhBMP-2 band appears in the elution lane in line with the standard, while contaminant bands appear in the wash lane. The eluate held 21.78 mg of protein from 74.80 mg in the load sample, and endotoxin fell from 273.7 to 5.05 EU/mg. Before the run, the column was evaluated at a reduced plate height of 4.51 (criterion ≤5), asymmetry of 1.34 (criterion 0.8–1.8), and a bed height of 10.2 cm (criterion 8–12 cm)." },
      highlights: [
        { value: { id: "96,50%", en: "96.50%" }, label: { id: "Kemurnian RP-HPLC (kriteria 70%)", en: "RP-HPLC purity (criterion 70%)" } },
        { value: { id: "98,15%", en: "98.15%" }, label: { id: "Endotoksin tersingkir", en: "Endotoxin removed" } },
        { value: { id: "29,11%", en: "29.11%" }, label: { id: "Perolehan protein", en: "Protein recovery" } }
      ],
      tech: ["Ion-exchange chromatography", "RP-HPLC", "System suitability", "A660 assay"],
      gallery: [
        { src: "Folders/assets/img/photos/rhbmp2-chromatogram.png", w: 1870, h: 577, wide: true,
          alt: { id: "Kromatogram UV 280 nm dari sistem kromatografi dengan dua puncak, puncak wash di 84,52 mL dan puncak elusi di 213,19 mL, beserta tabel puncak di bawahnya",
                 en: "A UV 280 nm chromatogram from the chromatography system with two peaks, a wash peak at 84.52 mL and an elution peak at 213.19 mL, with the peak table below" },
          caption: { id: "Profil kromatogram (UV 280 nm): puncak wash di 84,52 mL dan puncak elusi di 213,19 mL (data bersama dari asisten lab)",
                     en: "Chromatogram profile (UV 280 nm): wash peak at 84.52 mL and elution peak at 213.19 mL (shared data from the lab assistants)" } },
        { src: "Folders/assets/img/photos/rhbmp2-a660-curve.jpg", w: 1104, h: 644,
          alt: { id: "Layar kurva standar uji A660: titik standar dengan garis regresi linear dan tabel hasil fit dengan A 0,066, B 0,353, dan R² 0,998",
                 en: "Screen showing the A660 assay standard curve: standard points with a linear regression line and a fit table with A 0.066, B 0.353, and R² 0.998" },
          caption: { id: "Kurva standar uji A660 dengan regresi linear (A = 0,066; B = 0,353; R² = 0,998)",
                     en: "A660 assay standard curve with linear regression (A = 0.066; B = 0.353; R² = 0.998)" } },
        { src: "Folders/assets/img/photos/rhbmp2-column.jpg", w: 960, h: 1280,
          alt: { id: "Kolom kromatografi vertikal yang terpasang pada sebuah sistem kromatografi di laboratorium",
                 en: "A vertical chromatography column mounted on a chromatography system in the lab" },
          caption: { id: "Kolom terpasang pada sistem kromatografi (sesi column packing)", en: "Column mounted on the chromatography system (column packing session)" } },
        { src: "Folders/assets/img/photos/rhbmp2-chromatography.jpg", w: 720, h: 1280,
          alt: { id: "Sistem kromatografi dengan banyak selang dan sebuah kolom vertikal, dengan botol putih di depannya",
                 en: "A chromatography system with many tubing lines and a vertical column, with a white bottle in front" },
          caption: { id: "Sistem kromatografi preparatif dengan selang dan kolom terpasang", en: "Preparative chromatography system with tubing and column in place" } },
        { src: "Folders/assets/img/photos/rhbmp2-a660-plate.jpg", w: 1200, h: 808,
          alt: { id: "Pelat 96-sumur berisi cairan kuning-cokelat dengan tulisan tangan di bagian kiri, termasuk Load dan Eluate",
                 en: "A 96-well plate with amber liquid and handwriting on the left, including Load and Eluate" },
          caption: { id: "Pelat 96-sumur untuk uji A660 dengan penandaan tulisan tangan", en: "96-well plate for the A660 assay with handwritten markings" } }
      ] },

    { id: "ufdf-training", track: "wetlab", category: "bioprocess", year: 2026, cover: "Folders/assets/img/photos/ufdf-conductivity-cover.png",
      coverAlt: { id: "Grafik garis konduktivitas terukur dan prediksi dalam mS/cm terhadap diavolume 0 sampai 5",
                  en: "Line graph of measured and predicted conductivity in mS/cm against 0 to 5 diavolumes" },
      title: { id: "Pelatihan Filtrasi Aliran Tangensial (UF/DF)", en: "Tangential Flow Filtration (UF/DF) Training" },
      summary: { id: "Mengukur permeabilitas kaset dan memantau diafiltrasi lewat konduktivitas.",
                 en: "Measuring cassette permeability and tracking diafiltration by conductivity." },
      description: { id: "Pelatihan UF/DF dalam tiga bagian: menentukan normalized water permeability (NWP) kaset, diafiltrasi air ke NaOH 0,05 M, lalu menjawab pertanyaan laporan. Pada bagian diafiltrasi, volume awal 50 mL dan konduktivitas dicuplik sampai 5 diavolume, lalu dibandingkan dengan kurva prediksi. Grafik di sampul membandingkan konduktivitas terukur dengan prediksi selama diafiltrasi, 0–5 diavolume.",
                      en: "A UF/DF training in three parts: determining the cassette's normalized water permeability (NWP), diafiltering water into 0.05 M NaOH, and answering the report questions. In the diafiltration part, the starting volume was 50 mL and conductivity was sampled up to 5 diavolumes, then compared with the predicted curve. The graph on the cover compares measured and predicted conductivity during diafiltration, 0–5 diavolumes." },
      highlights: [
        { value: "5 DV", label: { id: "Diavolume dicuplik", en: "Diavolumes sampled" } },
        { value: "50 mL", label: { id: "Volume awal (V0)", en: "Starting volume (V0)" } },
        { value: { id: "10,4 mS/cm", en: "10.4 mS/cm" }, label: { id: "Konduktivitas NaOH 0,05 M", en: "0.05 M NaOH conductivity" } }
      ],
      tech: ["TFF (UF/DF)", "NWP", "Conductivity", "Excel"] }
  ],

  /* category: frontend | backend | career */
  posts: [
    { id: "css-modern", category: "frontend", date: "2026-09-20", minutes: 4, cover: "Folders/assets/img/blog-1.jpg",
      title: { id: "Kenapa Saya Kembali ke CSS Modern", en: "Why I Went Back to Modern CSS" },
      excerpt: { id: "Grid, container query, dan color-mix membuat banyak library UI tidak lagi diperlukan.",
                 en: "Grid, container queries, and color-mix make many UI libraries unnecessary." },
      content: {
        id: ["Beberapa tahun lalu, setiap proyek baru saya dimulai dengan memasang framework CSS. Sekarang, saya mulai dari file CSS kosong. CSS Grid menyelesaikan tata letak yang dulu butuh banyak kelas bantu, dan container query membuat komponen menyesuaikan diri dengan wadahnya, bukan dengan layar.",
             "Fitur seperti color-mix() dan variabel CSS membuat tema terang dan gelap bisa dibuat dengan belasan baris saja. Tidak perlu lagi pra-prosesor untuk hal-hal dasar, dan ukuran berkas turun cukup jauh.",
             "Bukan berarti framework tidak berguna. Untuk tim besar, konvensi bersama tetap berharga. Tapi untuk proyek kecil sampai menengah, CSS modern sering sudah cukup, dan hasilnya lebih ringan serta lebih mudah dipahami orang baru."],
        en: ["A few years ago every new project started with installing a CSS framework. Now I start with an empty CSS file. Grid handles layouts that once needed piles of helper classes, and container queries let components adapt to their container instead of the screen.",
             "Features like color-mix() and custom properties make light and dark themes possible in a dozen lines. Basic tasks no longer need a preprocessor, and file sizes drop noticeably.",
             "That doesn't make frameworks useless. For large teams, shared conventions still matter. But for small to mid-size projects, modern CSS is often enough, and the result is lighter and easier for newcomers to read."] } },

    { id: "aksesibilitas", category: "frontend", date: "2026-08-02", minutes: 5, cover: "Folders/assets/img/blog-2.jpg",
      title: { id: "Aksesibilitas untuk Pemula: Lima Langkah Pertama", en: "Accessibility for Beginners: Five First Steps" },
      excerpt: { id: "Mulai dari HTML semantik, kontras warna, dan fokus keyboard. Tidak perlu alat mahal.",
                 en: "Start with semantic HTML, colour contrast, and keyboard focus. No expensive tools needed." },
      content: {
        id: ["Aksesibilitas sering terdengar rumit, padahal langkah pertamanya sederhana. Pakai elemen HTML yang sesuai: tombol untuk aksi, tautan untuk berpindah halaman, dan judul yang berurutan. Pembaca layar sangat bergantung pada struktur ini.",
             "Langkah berikutnya adalah kontras. Teks abu-abu muda di atas latar putih mungkin terlihat elegan, tetapi sulit dibaca di bawah matahari. Periksa rasio kontras minimal 4,5 banding 1 untuk teks biasa.",
             "Terakhir, coba pakai situs Anda hanya dengan keyboard. Pastikan setiap elemen interaktif bisa dijangkau dengan Tab, punya indikator fokus yang jelas, dan tidak ada jebakan fokus. Sepuluh menit pengujian seperti ini sering menemukan masalah terbesar."],
        en: ["Accessibility sounds complicated, but the first steps are simple. Use the right HTML element: buttons for actions, links for navigation, and headings in order. Screen readers rely heavily on this structure.",
             "Next is contrast. Light grey text on white may look elegant, but it's hard to read in sunlight. Check for a contrast ratio of at least 4.5 to 1 for body text.",
             "Finally, try using your site with only a keyboard. Every interactive element should be reachable with Tab, show a clear focus indicator, and never trap focus. Ten minutes of this kind of testing often uncovers the biggest problems."] } },

    { id: "kesalahan-junior", category: "career", date: "2026-06-11", minutes: 6, cover: "Folders/assets/img/blog-3.jpg",
      title: { id: "Lima Kesalahan Saya sebagai Developer Junior", en: "Five Mistakes I Made as a Junior Developer" },
      excerpt: { id: "Dari terlalu lama bertahan pada satu bug sampai takut bertanya. Semoga kamu bisa melewatinya lebih cepat.",
                 en: "From sticking with one bug too long to being afraid to ask. Hopefully you can get past them faster." },
      content: {
        id: ["Kesalahan pertama saya adalah menyimpan masalah sendirian terlalu lama. Dulu saya bisa menghabiskan sehari penuh pada satu bug karena malu bertanya. Sekarang saya pakai aturan sederhana: kalau buntu lebih dari 45 menit, saya minta bantuan.",
             "Kesalahan lain adalah menulis kode tanpa memikirkan orang yang akan membacanya enam bulan kemudian, yaitu diri saya sendiri. Nama variabel yang jelas dan komentar singkat tentang alasan, bukan cara, menghemat banyak waktu.",
             "Saya juga terlalu sering mengejar teknologi terbaru. Pada akhirnya, dasar yang kuat tentang HTTP, basis data, dan struktur data lebih bermanfaat daripada hafal sepuluh framework."],
        en: ["My first mistake was keeping problems to myself for too long. I once spent a whole day on a single bug because I was too shy to ask. Now I use a simple rule: if I'm stuck for more than 45 minutes, I ask for help.",
             "Another mistake was writing code without thinking about the person who'd read it six months later, which was me. Clear variable names and short comments about why, not how, save a lot of time.",
             "I also chased the newest technology too often. In the end, a solid grasp of HTTP, databases, and data structures is worth more than memorising ten frameworks."] } },

    { id: "api-ramah", category: "backend", date: "2026-04-25", minutes: 5, cover: "Folders/assets/img/blog-4.jpg",
      title: { id: "Merancang API yang Ramah Developer", en: "Designing a Developer-friendly API" },
      excerpt: { id: "Penamaan konsisten, pesan galat yang jelas, dan dokumentasi yang bisa dicoba langsung.",
                 en: "Consistent naming, clear error messages, and documentation you can try right away." },
      content: {
        id: ["API yang baik terasa dapat ditebak. Kalau satu endpoint memakai created_at, jangan ada endpoint lain yang memakai createdAt. Pilih satu konvensi untuk penamaan, penomoran halaman, dan format tanggal, lalu patuhi di mana-mana.",
             "Pesan galat adalah bagian dari antarmuka. Kode status yang tepat, pesan yang menjelaskan apa yang salah, dan petunjuk cara memperbaikinya membuat developer lain tidak perlu menebak-nebak.",
             "Terakhir, dokumentasi yang bisa dicoba langsung. Spesifikasi OpenAPI dengan sandbox publik membuat orang bisa mencoba dalam hitungan menit, dan itu sering menjadi alasan sebuah API dipilih dibanding yang lain."],
        en: ["A good API feels predictable. If one endpoint uses created_at, no other endpoint should use createdAt. Pick one convention for naming, pagination, and date formats, and follow it everywhere.",
             "Error messages are part of the interface. The right status code, a message that explains what went wrong, and a hint on how to fix it save other developers from guessing.",
             "Finally, documentation you can try immediately. An OpenAPI spec with a public sandbox lets people experiment in minutes, and that is often why one API gets chosen over another."] } }
  ],

  contact: {
    /* Opsional: isi dengan URL endpoint (mis. Formspree) agar formulir mengirim langsung
       tanpa membuka aplikasi email. Kosongkan untuk memakai mailto. */
    endpoint: "",
    replyTime: { id: "Biasanya membalas dalam 1×24 jam pada hari kerja.",
                 en: "Usually replies within one working day." }
  }
};
