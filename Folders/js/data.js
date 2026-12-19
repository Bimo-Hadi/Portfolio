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
      id: ["Biologi Wet Lab", "Biologi Molekuler", "Kultur Sel Punca", "Bioinformatika"],
      en: ["Wet Lab Biology", "Molecular Biology", "Stem Cell Culture", "Bioinformatics"]
    },
    status: {
      id: "Terbuka untuk proyek freelance dan lab molekular-sel",
      en: "Open for freelance projects and cell-molecular lab"
    },
    email: "bihape123@gmail.com",
    emailBackup: "bihaper123@gmail.com",   // email cadangan, hanya dipakai sebagai tembusan permintaan akses
    phone: "",
    whatsapp: "",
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
    title:       { id: "Bimo Hadi Permana — Biologi Molekuler, Sel Punca, dan QC Laboratorium",
                   en: "Bimo Hadi Permana — Molecular Biology, Stem Cells, and Laboratory QC" },
    description: { id: "Portofolio Bimo Hadi Permana: pengalaman wet lab (sel punca, QC mikrobiologi, biologi molekuler, bioproses), organisasi, dan analisis data biologi.",
                   en: "Portfolio of Bimo Hadi Permana: wet lab experience (stem cells, microbiology QC, molecular biology, bioprocessing), organizations, and biological data analysis." }
  },

  about: {
    paragraphs: [
      { id: "Saya **Bimo**, mahasiswa Biologi semester tujuh di FMIPA Universitas Indonesia (IPK **3,60/4,00**). Fokus saya wet lab: kultur sel punca, QC mikrobiologi, dan biologi molekuler. Komputasi saya pakai sebagai pendukung analisis data.",
        en: "I'm **Bimo**, a seventh-semester Biology student at the Faculty of Mathematics and Natural Sciences, Universitas Indonesia (GPA **3.60/4.00**). My focus is the wet lab: stem cell culture, microbiology QC, and molecular biology. I use computation to support data analysis." }
    ],
    highlights: [
      { id: "**2+ tahun** di laboratorium: kultur sel, QC mikrobiologi, biologi molekuler, dan bioproses.",
        en: "**2+ years** in the lab: cell culture, microbiology QC, molecular biology, and bioprocessing." },
      { id: "**4 pekerjaan formal**: magang QC di ProSTEM, asisten praktikum Biologi Molekuler, asisten praktikum Genetika, dan pengajar kolaborasi TKA Biologi di MAN 4 Depok.",
        en: "**4 formal work positions**: QC internship at ProSTEM, teaching assistant for Molecular Biology, teaching assistant for Genetics, and collaboration teacher for TKA Biology at MAN 4 Depok." },
      { id: "Magang ProSTEM **5 Jan – 14 Jul 2026**: **5 rotasi** lintas divisi: QC, validasi, riset eksternal, P&D, dan produksi.",
        en: "ProSTEM internship **5 Jan – 14 Jul 2026**: **5 rotations** across QC, validation, external research, P&D, and production." },
      { id: "Asisten praktikum: **9 mahasiswa** dibimbing (4 Biologi Molekuler, 5 Genetika) dengan **≈234 penilaian** laporan dan ujian.",
        en: "Teaching assistant: **9 students** mentored (4 Molecular Biology, 5 Genetics) with **≈234 graded assessments** of reports and exams." },
      { id: "**16+ organisasi dan kepanitiaan**, termasuk **2 penghargaan Best Member** (KSM-PROTEUS 2024, OMPT-CANOPY 2023).",
        en: "**16+ organizations and committees**, including **2 Best Member awards** (KSM-PROTEUS 2024, OMPT-CANOPY 2023)." },
      { id: "**9 penghargaan dan capaian lomba**, termasuk **juara 1** esai berpikir kritis OIM MIPA 2025 dan **juara 2** OIM MIPA 2024.",
        en: "**9 awards and competition results**, including **1st place** in the OIM MIPA 2025 critical thinking essay and **2nd place** at OIM MIPA 2024." },
      { id: "Pendukung: analisis RNA-seq (R/Bioconductor), filogenetika, dan Nextflow dalam **9 proyek** komputasi.",
        en: "Supporting skills: RNA-seq analysis (R/Bioconductor), phylogenetics, and Nextflow across **9 computational projects**." }
    ],
    stats: [
      { value: 2,   suffix: "+", label: { id: "Tahun pengalaman laboratorium", en: "Years of lab experience" } },
      { value: 4,   suffix: "",  label: { id: "Pekerjaan formal",              en: "Formal work positions" } },
      { value: 16,  suffix: "+", label: { id: "Organisasi dan kepanitiaan",    en: "Organizations and committees" } },
      { value: 9,   suffix: "",  label: { id: "Penghargaan dan capaian lomba", en: "Awards and competition results" } }
    ]
  },

  /* Dua bidang pengalaman. Pengalaman, keahlian, alat, dan proyek di bawah memakai
     salah satu id ini: "programming" atau "wetlab". Untuk menambah bidang baru,
     tambahkan satu objek di sini dan pakai id-nya di bagian lain. */
  tracks: [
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
,
    { id: "programming", icon: "code",
      name:        { id: "Programming", en: "Programming" },
      expTitle:    { id: "Pengalaman Programming", en: "Programming Experiences" },
      toolsLabel:  { id: "Teknologi", en: "Technologies" },
      blurb: { id: "Pendukung wet lab: analisis RNA-seq dan sekuens, filogenetika, serta analisis data biologi.",
               en: "Support for the wet lab: RNA-seq and sequence analysis, phylogenetics, and biological data analysis." },
      offers: [
        { id: "RNA-seq dan analisis jalur dengan R",   en: "RNA-seq and pathway analysis in R" },
        { id: "Analisis sekuens dan filogenetika",     en: "Sequence analysis and phylogenetics" },
        { id: "Alur kerja Nextflow",                   en: "Nextflow workflows" },
        { id: "Analisis data dengan Python dan SQL",   en: "Data analysis with Python and SQL" }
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
             "Column chromatography", "RP-HPLC", "TFF (UF/DF)", 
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
    { track: "programming", kind: "coursework",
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

    { track: "programming", kind: "coursework",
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

    { track: "programming", kind: "coursework",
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

    { track: "programming", kind: "coursework",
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

    { track: "programming", kind: "coursework",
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
    { track: "wetlab", kind: "work",
      period: { id: "5 Jan – 14 Jul 2026", en: "5 Jan – 14 Jul 2026" },
      title: { id: "Magang Quality Control", en: "Quality Control Intern" },
      org: { id: "PT Prodia Stem Cell (ProSTEM), Jakarta Pusat", en: "PT Prodia Stem Cell (ProSTEM), Central Jakarta" },
      points: [
        { id: "**≈25 minggu kerja**, **5 rotasi**: Quality Control, Quality and Validation, riset eksternal, Product and Development, Produksi.",
          en: "**≈25 working weeks**, **5 rotations**: Quality Control, Quality and Validation, external research, Product and Development, Production." },
        { id: "Uji QC rutin serta ikut memvalidasi metode uji di laboratorium produk sel punca.",
          en: "Routine QC testing and helped validate test methods in a stem cell product laboratory." },
        { id: "Menyiapkan stok cryovial kontrol positif Bacillus cereus.",
          en: "Prepared cryovial stocks of the Bacillus cereus positive control." }
      ],
      rotations: [
        { name: { id: "1 · Quality Control", en: "1 · Quality Control" },
          brief: { id: "Pemantauan mikroba harian, endotoksin, mikoplasma, dan flow cytometry.",
                   en: "Daily microbial monitoring, endotoxin, mycoplasma, and flow cytometry." },
          points: [
            { id: "Pemantauan mikroba harian di **TSA dan TSB**.",
              en: "Daily microbial monitoring on **TSA and TSB**." },
            { id: "Kontrol positif dan negatif untuk uji **endotoksin**, **mikoplasma**, dan sterilitas, mendampingi QC officer.",
              en: "Positive and negative controls for **endotoxin**, **mycoplasma**, and sterility tests, assisting the QC officer." },
            { id: "Mengoperasikan **flow cytometry (BD FACSDiva)** untuk uji sitokin dan imunofenotipe.",
              en: "Operated **flow cytometry (BD FACSDiva)** for cytokine and immunophenotyping tests." },
            { id: "Layanan eksternal: **CD34** darah tali pusat pada **BD FACSCanto**. Administrasi QC: laporan, formulir, dokumen rilis produk.",
              en: "External service: cord blood **CD34** on a **BD FACSCanto**. QC administration: reports, forms, product release documents." }
          ] },
        { name: { id: "2 · Quality and Validation (QV)", en: "2 · Quality and Validation (QV)" },
          brief: { id: "Ikut memvalidasi metode uji (akurasi, presisi, LOD, worst condition).",
                   en: "Helped validate test methods (accuracy, precision, LOD, worst condition)." },
          points: [
            { id: "Ikut memvalidasi metode uji di bawah QV officer senior.",
              en: "Helped validate test methods under a senior QV officer." },
            { id: "Tiap metode diuji pada **akurasi**, **presisi**, **LOD**, dan **worst condition**, umumnya **triplikat**.",
              en: "Each method tested for **accuracy**, **precision**, **LOD**, and **worst condition**, usually in **triplicate**." },
            { id: "Ikut membantu validasi sterilitas dan uji GPT.",
              en: "Also helped with sterility and GPT validation." }
          ] },
        { name: { id: "3 · Riset eksternal", en: "3 · External research" },
          brief: { id: "Kultur sel, kriopreservasi, dan dukungan ELISA, MTT, CCK-8, DAPI.",
                   en: "Cell culture, cryopreservation, and support for ELISA, MTT, CCK-8, DAPI." },
          photo: { src: "Folders/assets/img/photos/rnd-biosafety-work.jpg", w: 1000, h: 625,
                   alt: { id: "Tangan bersarung tangan bekerja dengan plate kultur di dalam biosafety cabinet", en: "Gloved hands working with culture plates inside a biosafety cabinet" } },
          points: [
            { id: "Kultur sel untuk layanan riset: thawing, seeding, panen, dan **kriopreservasi**.",
              en: "Cell culture for the research service: thawing, seeding, harvesting, and **cryopreservation**." },
            { id: "Medium (**GM, FM, HPL**), isolasi **hDPSC**, dan dukungan **ELISA**, **MTT**, **CCK-8**, **DAPI**.",
              en: "Media (**GM, FM, HPL**), **hDPSC** isolation, and support for **ELISA**, **MTT**, **CCK-8**, **DAPI**." }
          ] },
        { name: { id: "4 · Product and Development", en: "4 · Product and Development" },
          brief: { id: "Diferensiasi sel.",
                   en: "Cell differentiation." },
          photo: { src: "Folders/assets/img/photos/rnd-media-bottles.jpg", w: 487, h: 304,
                   alt: { id: "Empat botol medium bertutup putih dengan label tulisan tangan", en: "Four media bottles with white caps and handwritten labels" } },
          points: [
            { id: "**Diferensiasi sel**: menumbuhkan sel dan mengamati hasilnya.",
              en: "**Cell differentiation**: growing the cells and observing the outcome." }
          ] },
        { name: { id: "5 · Produksi", en: "5 · Production" },
          brief: { id: "Validasi media fill, TSA dan TSB untuk sterilitas medium, pelatihan personel.",
                   en: "Media fill validation, TSA and TSB for medium sterility, personnel training." },
          photo: { src: "Folders/assets/img/photos/prod-media-fill.jpg", w: 899, h: 562,
                   alt: { id: "Nampan stainless berisi barisan jarum suntik untuk validasi media fill", en: "A stainless steel tray holding rows of syringes for media fill validation" } },
          points: [
            { id: "Membantu validasi **media fill** dan **TSA/TSB** untuk sterilitas medium.",
              en: "Helped validate **media fill** and **TSA/TSB** for medium sterility." },
            { id: "Ikut produksi pada pelatihan personel, membimbing intern SCR.",
              en: "Joined production during personnel training, mentored an SCR intern." }
          ] }
      ],
      tags: ["Flow cytometry", "Validasi metode", "Mikrobiologi", "Kultur sel"] },

    { track: "wetlab", kind: "coursework",
      period: { id: "Okt – Des 2026", en: "Oct – Dec 2026" },
      title: { id: "Mahasiswa laboratorium: bioproses hulu dan hilir", en: "Laboratory student: upstream and downstream bioprocessing" },
      org: "Bioengineering 2026 · Daewoong Foundation (Lab IDF)",
      points: [
        { id: "**Hulu**: ekspresi protein rekombinan **FGF** di E. coli, dari sterilisasi medium dan skala labu sampai fermentor, pemanenan sel, dan kontrol kualitas **SDS-PAGE**.",
          en: "**Upstream**: recombinant **FGF** expressed in E. coli, from medium sterilisation and flask-scale culture to the fermentor, cell recovery, and **SDS-PAGE** quality control." },
        { id: "**Hilir**: pengepakan kolom (resin butyl sepharose), kromatografi preparatif, **UF/DF**, **HPLC**, dan uji **A660** untuk perolehan protein, dengan **rhBMP-2** sebagai protein target.",
          en: "**Downstream**: column packing (butyl sepharose resin), preparative chromatography, **UF/DF**, **HPLC**, and an **A660** recovery assay, with **rhBMP-2** as the protein of interest." },
        { id: "**UF/DF**: menentukan permeabilitas air kaset (NWP) dan mendiafiltrasi air dengan pemantauan konduktivitas.",
          en: "**UF/DF**: determined the cassette water permeability (NWP) and diafiltered water with conductivity tracking." },
        { id: "**Pemurnian rhBMP-2 (SP Sepharose)**: mengerjakan lembar perhitungan kesesuaian sistem (system suitability) dan kemurnian dari data **RP-HPLC**.",
          en: "**rhBMP-2 purification (SP Sepharose)**: worked on the system suitability and purity calculation sheet from the **RP-HPLC** data." }
      ],
      tags: ["Fermentation", "Chromatography", "UF/DF", "HPLC", "SDS-PAGE"] },

    { track: "wetlab", kind: "coursework",
      period: { id: "Nov 2026", en: "Nov 2026" },
      title: { id: "Praktikum Sel Punca dan Penyuntingan Gen", en: "Stem Cell and Gene Editing practical" },
      org: { id: "Kurikulum gabungan UI–Daewoong (Regenerative Medicine Technology)", en: "UI–Daewoong joint curriculum (Regenerative Medicine Technology)" },
      points: [
        { id: "Praktikum **4 minggu** dalam tim **4 orang** bersama mahasiswa teknik biomedis: kultur MSC, validasi **flow cytometry**, dan knockout **CRISPR-Cas9** (GFP dan HPRT).",
          en: "A **4-week** practical in a team of **4** with biomedical engineering students: MSC culture, **flow cytometry** validation, and **CRISPR-Cas9** knockout (GFP and HPRT)." },
        { id: "Kultur **sel punca mesenkimal (MSC)**: teknik aseptik, thawing, penghitungan dan viabilitas, serta subkultur.",
          en: "**Mesenchymal stem cell (MSC)** culture: aseptic technique, thawing, counting and viability, and subculture." },
        { id: "Praktikum penyuntingan gen **CRISPR-Cas9**, mencakup transfeksi dan ekstraksi gDNA.",
          en: "**CRISPR-Cas9** gene editing practical, covering transfection and gDNA extraction." }
      ],
      tags: ["MSC", "CRISPR-Cas9"] },

    { track: "wetlab", kind: "teaching",
      period: { id: "Jun – Des 2026", en: "Jun – Dec 2026" },
      title: { id: "Asisten praktikum Biologi Molekuler", en: "Teaching Assistant, Molecular Biology" },
      org: { id: "Biologi UI · paruh waktu", en: "Biology UI · part-time" },
      points: [
        { id: "Membimbing **4 mahasiswa** selama satu semester: menilai **12 laporan**, **12 kuis**, serta ujian tengah dan akhir semester — **≈104 penilaian**.",
          en: "Mentored **4 students** for one semester: graded **12 reports**, **12 quizzes**, and the midterm and final exams — **≈104 assessments**." },
        { id: "Isolasi **DNA** bakteri (E. coli dan S. epidermidis), isolasi **RNA** tumbuhan dengan **CTAB** (H. rosa-sinensis), dan isolasi **protein** kasein dari susu.",
          en: "Bacterial **DNA** isolation (E. coli and S. epidermidis), plant **RNA** isolation with **CTAB** (H. rosa-sinensis), and **protein** isolation of casein from milk." },
        { id: "Amplifikasi DNA dengan **PCR**, dengan kontrol kualitas lewat **elektroforesis gel** dan **SDS-PAGE** untuk protein susu.",
          en: "DNA amplification by **PCR**, with quality control by **gel electrophoresis** and **SDS-PAGE** for the milk protein." },
        { id: "**RT-qPCR** pada sel **HeLa**: ekstraksi, kuantifikasi, dan pembacaan ekspresi gen **RPS18** dan **COL1A1**.",
          en: "**RT-qPCR** on **HeLa** cells: extraction, quantification, and reading expression of the **RPS18** and **COL1A1** genes." },
        { id: "Menyiapkan praktikum, membimbing jalannya sesi, dan memberi umpan balik atas laporan mahasiswa.",
          en: "Prepared the sessions, guided them, and gave feedback on student reports." }
      ],
      tags: ["DNA/RNA isolation", "PCR", "Gel electrophoresis", "SDS-PAGE"] },

    { track: "wetlab", kind: "teaching",
      period: { id: "Jun – Des 2025", en: "Jun – Dec 2025" },
      title: { id: "Asisten praktikum Genetika", en: "Teaching Assistant, Genetics" },
      org: { id: "Biologi UI · paruh waktu", en: "Biology UI · part-time" },
      points: [
        { id: "Koordinator asisten: membimbing **5 mahasiswa** dan mengoordinasi **20 asisten praktikum** — menilai **12 laporan**, **12 kuis**, serta ujian tengah dan akhir, **≈130 penilaian**.",
          en: "Assistant coordinator: mentored **5 students** and coordinated **20 teaching assistants** — graded **12 reports**, **12 quizzes**, and the midterm and final exams, **≈130 assessments**." },
        { id: "Kromosom: **mitosis** pada akar bawang, **meiosis** pada spermatogenesis, **kromosom politen** dari kelenjar ludah Drosophila, badan Barr, dan kariotiping.",
          en: "Chromosomes: **mitosis** in onion root tips, **meiosis** in spermatogenesis, **polytene chromosomes** from Drosophila salivary glands, Barr bodies, and karyotyping." },
        { id: "Pigmen mata Drosophila dipisahkan dengan **kromatografi lapis tipis (TLC)**.",
          en: "Drosophila eye pigments separated by **thin-layer chromatography (TLC)**." },
        { id: "Genetika populasi dan hukum Mendel: persilangan dihibrid **mata putih × badan hitam** memberi rasio **9:3:3:1** sesuai hukum Mendel II, dan kelompok bimbingan saya mendapatkan rasio tersebut.",
          en: "Population genetics and Mendel's laws: a dihybrid cross of **white-eye × black-body** mutants gives the **9:3:3:1** ratio of Mendel's second law, and the group I mentored obtained it." },
        { id: "Menyiapkan praktikum, menyusun materi, serta menilai laporan dan ujian.",
          en: "Prepared the sessions, wrote the materials, and graded reports and exams." }
      ],
      tags: ["Drosophila genetics", "Karyotyping", "TLC"] },

    { track: "wetlab", kind: "research",
      period: { id: "Jun – Jul 2025", en: "Jun – Jul 2025" },
      title: { id: "Asisten riset: kultur alga", en: "Research Assistant: algae culture" },
      org: { id: "Biologi UI, penelitian alga · paruh waktu", en: "Biology UI, algae research · part-time" },
      points: [
        { id: "Membantu mengkultur alga di medium **BG-11** setelah isolasi dari lingkungan danau.",
          en: "Helped culture algae in **BG-11** medium after isolation from a lake environment." },
        { id: "Memantau pertumbuhan sel untuk penelitian.",
          en: "Monitored cell growth for the research." }
      ] },

    { track: "wetlab", kind: "teaching",
      period: { id: "Jun – Des 2026", en: "Jun – Dec 2026" },
      title: { id: "Pengajar kolaborasi TKA Biologi", en: "Collaboration Teaching, TKA Biology" },
      org: { id: "MAN 4 Depok · Biologi UI, paruh waktu", en: "MAN 4 Depok · Biology UI, part-time" },
      points: [
        { id: "Bersama dosen koordinator, membantu menyiapkan **14 materi ajar** dalam format pptx dan pdf (**100+ slide**).",
          en: "With the coordinator lecturer, helped prepare **14 teaching topics** in pptx and pdf (**100+ slides**)." },
        { id: "Sesekali bertukar peran dengan dosen koordinator untuk mengajar daring selama **1 jam 30 menit**.",
          en: "At times switched roles with the coordinator lecturer to teach online for **1 hour 30 minutes**." }
      ] }
  ],

  /* Statistik ringkas halaman Pengalaman. Angka ≈ dihitung dari frekuensi kegiatan rutin. */
  experienceStats: [
    { value: "4",    label: { id: "Pekerjaan formal",     en: "Formal work positions" } },
    { value: "5",    label: { id: "Rotasi saat magang",   en: "Rotations in the internship" } },
    { value: "≈25",  label: { id: "Minggu kerja magang",  en: "Internship working weeks" } },
    { value: "6 bln", label: { id: "Lama magang 2026", en: "Internship length 2026" } }
  ],

  /* Statistik ringkas halaman Organisasi */
  orgStats: [
    { value: "16+",   label: { id: "Organisasi dan kepanitiaan", en: "Organizations and committees" } },
    { value: "9",     label: { id: "Penghargaan dan capaian lomba", en: "Awards and competition results" } },
    { value: "424",   label: { id: "Peserta program OmicsLite (BRSP #1)", en: "OmicsLite program participants (BRSP #1)" } },
    { value: { id: "2.360", en: "2,360" }, label: { id: "Data peserta olimpiade dikelola (UISO 2024)", en: "Olympiad participant submissions managed (UISO 2024)" } }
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
    { period: { id: "Des 2025 – Mar 2026", en: "Dec 2025 – Mar 2026" },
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
    { period: { id: "2024", en: "2024" },
      title: { id: "Anggota, KSM-PROTEUS", en: "Member, KSM-PROTEUS" },
      org: { id: "Kelompok Studi Mikroorganisme · Biologi FMIPA UI", en: "Microorganism Study Group · Biology FMIPA UI" },
      points: [
        { id: "Kegiatan kajian dan praktik mikrobiologi di luar perkuliahan; terpilih sebagai **anggota terbaik** pada 2024.",
          en: "Microbiology study and hands-on activities outside coursework; named **best member** in 2024." }
      ] },

    { period: { id: "2024", en: "2024" },
      title: { id: "Staf Ahli Internal, Olimpiade BIOFEST", en: "Internal Expert Staff, BIOFEST Olympiad" },
      org: { id: "Biologi FMIPA UI", en: "Biology FMIPA UI" },
      points: [
        { id: "Menyusun dan menelaah soal olimpiade biologi serta menilai babak final.",
          en: "Wrote and reviewed biology olympiad questions and judged the final round." }
      ] },

    { period: { id: "2023", en: "2023" },
      title: { id: "Wakil Divisi Konsumsi, Pengabdian Masyarakat (HIBISCUS)", en: "Deputy, Catering Division, Community Service (HIBISCUS)" },
      org: { id: "Biologi FMIPA UI", en: "Biology FMIPA UI" },
      points: [
        { id: "Mengatur konsumsi dan logistik lapangan untuk kegiatan pengabdian masyarakat.",
          en: "Arranged catering and field logistics for the community service programme." }
      ] },

    { period: { id: "2023", en: "2023" },
      title: { id: "Magang HMD Biologi UI (INSERTION) dan Staf Pra-Acara BIOFEST", en: "HMD Biology UI internship (INSERTION) and BIOFEST Pre-Event Staff" },
      org: { id: "Departemen Biologi UI", en: "Biology Department, Universitas Indonesia" },
      points: [
        { id: "Tahun pertama di kepengurusan himpunan: mengikuti magang **INSERTION 2023** dan menjadi staf pra-acara olimpiade **BIOFEST**.",
          en: "First year in the student association: joined the **INSERTION 2023** internship and served as pre-event staff for the **BIOFEST** olympiad." }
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
      by: { id: "Ketua BEM UI", en: "Head of BEM UI" } },
    { year: "2024", title: { id: "Anggota Terbaik KSM-PROTEUS (organisasi mikroorganisme)", en: "Best Member, KSM-PROTEUS (microorganism organization)" },
      by: { id: "Biologi FMIPA UI", en: "Biology FMIPA UI" } },
    { year: "2023", title: { id: "Anggota Terbaik OMPT-CANOPY (organisasi pecinta tumbuhan)", en: "Best Member, OMPT-CANOPY (plant-lovers organization)" },
      by: { id: "Biologi FMIPA UI", en: "Biology FMIPA UI" } }
  ],

  /* Nomor ID sertifikat sengaja tidak ditampilkan. */
  certifications: [
    { title: { id: "Nextflow (sertifikat penyelesaian)", en: "Nextflow (certificate of completion)" }, issuer: "Kalbe Digital University" },
    { title: { id: "Associate Data Analyst", en: "Associate Data Analyst" }, issuer: "DataCamp" },
    { title: { id: "Data Analytics (mini course)", en: "Data Analytics (mini course)" }, issuer: "RevoU" },
    { title: { id: "Associate Data Scientist", en: "Associate Data Scientist" }, issuer: "DataCamp" },
    { title: { id: "Bioconductor R, eksplorasi data Python, dan AWS (sertifikat penyelesaian)", en: "Bioconductor R, Python data exploration, and AWS (certificates of completion)" }, issuer: "DataCamp" },
    { title: { id: "Logika pemrograman, Dasar AI, dan Python", en: "Logic programming, Basic AI, and Python" }, issuer: "Dicoding" },
    { title: { id: "Workshop Introduction to Multi-omics Data Integration", en: "Introduction to Multi-omics Data Integration workshop" }, issuer: "INBIO Indonesia" },
    { title: { id: "Seminar Alumni Biologi (SERUM): karier konservasi dan biodiversitas", en: "Biology Alumni Seminar (SERUM): conservation and biodiversity careers" }, issuer: { id: "Departemen Biologi UI", en: "Biology Department, Universitas Indonesia" } }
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
  {
    "id": "busi-detection",
    "track": "programming",
    "category": "ai",
    "year": 2026,
    "cover": "Folders/assets/img/covers/busi.svg",
    "title": {
      "id": "Triase USG Payudara (BUSI Detection)",
      "en": "Breast Ultrasound Triage (BUSI Detection)"
    },
    "summary": {
      "id": "AI yang memilah USG payudara menjadi benign, malignant, atau normal agar kasus yang dicurigai ganas naik ke atas daftar kerja radiolog.",
      "en": "AI that sorts breast ultrasound scans into benign, malignant, or normal so suspected malignant cases rise to the top of the radiologist's worklist."
    },
    "description": {
      "id": "Dibuat untuk kasus RS Beeonic pada ASBE UI Workshop dan Mini Study Case Competition 2026. Model memakai EfficientNet-B0 berbobot ImageNet yang dilatih dua tahap (kepala klasifikasi, lalu fine-tuning), ditambah dekoder segmentasi lesi yang hanya dipakai saat pelatihan. Sistem akhirnya adalah ensemble tiga model dengan flip test-time augmentation dan ambang malignant yang disetel pada data validasi. Model dilayani lewat FastAPI (satu permintaan bisa memilah hingga 20 gambar) dan antarmuka web dengan daftar kerja terurut, overlay lesi, serta ekspor CSV. Ini alat bantu keputusan, bukan diagnosis: radiolog tetap memeriksa setiap gambar. Data berasal dari satu sumber (dataset BUSI), angka diukur pada 117 gambar uji sehingga selang kepercayaannya lebar, dan hasilnya perlu dikonfirmasi pada data rumah sakit.",
      "en": "Built for the RS Beeonic case at the ASBE UI Workshop and Mini Study Case Competition 2026. The model is an ImageNet-pretrained EfficientNet-B0 trained in two stages (classification head, then fine-tuning), plus a lesion-segmentation decoder used only during training. The final system is an ensemble of three models with flip test-time augmentation and a malignant threshold tuned on the validation set. It is served through FastAPI (one request can sort up to 20 images) and a web interface with a sorted worklist, lesion overlay, and CSV export. It is decision support, not a diagnosis: a radiologist still reviews every image. The data comes from a single source (the BUSI dataset), the numbers are measured on 117 test images so confidence intervals are wide, and the results need confirming on hospital data."
    },
    "highlights": [
      {
        "value": {
          "id": "0,846",
          "en": "0.846"
        },
        "label": {
          "id": "Akurasi (data uji)",
          "en": "Test accuracy"
        }
      },
      {
        "value": {
          "id": "0,806",
          "en": "0.806"
        },
        "label": {
          "id": "Recall malignant",
          "en": "Malignant recall"
        }
      },
      {
        "value": {
          "id": "0,838",
          "en": "0.838"
        },
        "label": {
          "id": "Macro F1",
          "en": "Macro F1"
        }
      }
    ],
    "tech": [
      "Python",
      "TensorFlow / Keras",
      "EfficientNet-B0",
      "FastAPI",
      "Google Colab"
    ],
    "links": {
      "repo": "https://github.com/Bimo-Hadi/BUSI_Detection"
    }
  },
  {
    "id": "omicslite-rnaseq",
    "track": "programming",
    "category": "bioinfo",
    "year": 2026,
    "cover": "Folders/assets/img/covers/omicslite.svg",
    "title": {
      "id": "Modul Pelatihan RNA-seq Virus Dengue (OmicsLite)",
      "en": "Dengue Virus RNA-seq Training Module (OmicsLite)"
    },
    "summary": {
      "id": "Modul pelatihan transkriptomik untuk komunitas bioinformatika OmicsLite, dengan survei sebelum dan sesudah pelatihan.",
      "en": "A transcriptomics training module for the OmicsLite bioinformatics community, with surveys before and after the training."
    },
    "description": {
      "id": "Dibuat sebagai relawan Divisi Riset dan Kurikulum komunitas bioinformatika OmicsLite (Des 2025 – Mar 2026). Saya meriset basis data bioinformatika, menyusun kerangka belajar bioinformatika berbasis proyek, dan membuat materi belajar singkat yang mudah diakses di GitHub (R) untuk 400+ peserta. Untuk pelatihan riset translasional, saya merancang modul RNA-seq virus dengue. Survei sebelum dan sesudah pelatihan menunjukkan peningkatan proporsi peserta yang melaporkan tingkat pemahaman “paham” tentang proyek transkriptomik (hingga 50% dari seluruh peserta).\n\nProgram yang dilayani adalah Bioinformatics Research Starter Program (BRSP) #1 dengan topik transkriptomik dan analisis ekspresi gen diferensial. Hasil divisi kami berupa modul, video tutorial, tugas dan kuis di Google Classroom, serta versi belajar mandiri (self-paced). Dalam pembuatan modul saya berkontribusi terutama pada Modul 3 bersama satu rekan dan membantu modul lain.\n\nBRSP #1 diikuti 424 peserta dari 54 kampus dalam negeri, 7 kampus luar negeri, 56 program studi, dan 8 perusahaan atau badan lainnya.",
      "en": "Made as a volunteer in the Research and Curriculum Division of the OmicsLite bioinformatics community (Dec 2025 – Mar 2026). I researched bioinformatics databases, developed a project-based bioinformatics learning framework, and produced concise, accessible learning materials on GitHub (R) for 400+ participants. For translational research training, I designed an RNA-seq module on dengue virus. Surveys before and after the training showed a higher share of participants reporting an “understood” level of knowledge about transcriptomics projects (up to 50% of participants).\n\nThe program served was the Bioinformatics Research Starter Program (BRSP) #1, on transcriptomics and differential gene expression analysis. Our division delivered modules, tutorial videos, assignments and quizzes on Google Classroom, and a self-paced version. In building the modules I mainly contributed to Module 3 with a partner and assisted with the other modules.\n\nBRSP #1 had 424 participants from 54 domestic campuses, 7 overseas campuses, 56 study programs, and 8 companies or other institutions."
    },
    "highlights": [
      {
        "value": "424",
        "label": {
          "id": "Peserta BRSP #1",
          "en": "BRSP #1 participants"
        }
      },
      {
        "value": "54",
        "label": {
          "id": "Kampus dalam negeri",
          "en": "Domestic campuses"
        }
      },
      {
        "value": "7",
        "label": {
          "id": "Kampus luar negeri",
          "en": "Overseas campuses"
        }
      }
    ],
    "tech": [
      "R",
      "RNA-seq",
      "GitHub"
    ]
  },
  {
    "id": "bioinformatics-course",
    "track": "programming",
    "category": "bioinfo",
    "year": 2025,
    "cover": "Folders/assets/img/covers/bioinfo.svg",
    "title": {
      "id": "Proyek Mata Kuliah Bioinformatika (nilai A)",
      "en": "Bioinformatics Course Projects (Grade A)"
    },
    "summary": {
      "id": "Dari analisis sekuens dengan BLAST sampai gen terekspresi berbeda pada pasien dengue dan pohon filogenetik.",
      "en": "From BLAST sequence analysis to differentially expressed genes in dengue patients and phylogenetic trees."
    },
    "description": {
      "id": "Proyek dari mata kuliah Bioinformatika (Biologi FMIPA UI, Jan–Jun 2025, nilai A). Isinya: analisis sekuens gen dan asam amino dari tiga dataset dengan BLASTN, BLASTP, BLASTX, dan TBLASTX; perbandingan genom mitokondria dan kloroplas dengan MAUVE untuk melihat kompleksitas evolusi kedua organel; analisis gen terekspresi berbeda pada 26 pasien dengue (ND, DF, DHF) dengan GEO, g:Profiler, dan KEGG Pathway, lengkap dengan heatmap gen naik dan turun, pemodelan jalur, dan pengelompokan fungsi gen di R; evaluasi parameter primer forward dan reverse BRCA1 manusia dengan Primer3; pemangkasan dan perakitan kontig dari sekuens Sanger dengan BioEdit; analisis metabolit sekunder Kitasatospora setae KM-6054 dengan antiSMASH 8.0; dan pohon filogenetik di MEGA dengan beberapa metode (maximum likelihood, minimum evolution, Bayesian, NJ, dan UPGMA).",
      "en": "Projects from the Bioinformatics course (Biology FMIPA UI, Jan – Jun 2025, Grade A). They covered gene and amino acid sequence analysis on three datasets with BLASTN, BLASTP, BLASTX, and TBLASTX; a comparison of mitochondrial and chloroplast genomes with MAUVE to see how the two organelles evolved; differential expression in 26 dengue patients (ND, DF, DHF) with GEO, g:Profiler, and KEGG Pathway, including R heatmaps of up- and down-regulated genes, pathway modelling, and clustering of gene functions; evaluation of forward and reverse primer parameters for human BRCA1 with Primer3; trimming and contig assembly of Sanger sequences with BioEdit; secondary-metabolite analysis of Kitasatospora setae KM-6054 with antiSMASH 8.0; and phylogenetic trees in MEGA with several methods (maximum likelihood, minimum evolution, Bayesian, NJ, and UPGMA)."
    },
    "highlights": [
      {
        "value": "A",
        "label": {
          "id": "Nilai mata kuliah",
          "en": "Course grade"
        }
      },
      {
        "value": "26",
        "label": {
          "id": "Pasien dengue (ND, DF, DHF)",
          "en": "Dengue patients (ND, DF, DHF)"
        }
      },
      {
        "value": "3",
        "label": {
          "id": "Dataset sekuens (BLAST)",
          "en": "Sequence datasets (BLAST)"
        }
      }
    ],
    "tech": [
      "BLAST",
      "MAUVE",
      "GEO",
      "g:Profiler",
      "KEGG",
      "R",
      "Primer3",
      "BioEdit",
      "antiSMASH",
      "MEGA"
    ],
    "links": {
      "repos": [
        {
          "label": "Bimomus/seqBLAST-Exclude",
          "url": "https://github.com/Bimomus/seqBLAST-Exclude"
        },
        {
          "label": "Bimomus/Compare.Genome_Mitochondria-Chloroplast",
          "url": "https://github.com/Bimomus/Compare.Genome_Mitochondria-Chloroplast"
        },
        {
          "label": "Bimomus/Primer-BRCA1-Human",
          "url": "https://github.com/Bimomus/Primer-BRCA1-Human"
        },
        {
          "label": "Bimomus/Kitasatospora-setae-KM-6054-antiSMASH8",
          "url": "https://github.com/Bimomus/Kitasatospora-setae-KM-6054-antiSMASH8"
        }
      ]
    }
  },
  {
    "id": "seqblast-identification",
    "track": "programming",
    "category": "bioinfo",
    "year": 2025,
    "cover": "Folders/assets/img/covers/cover-blast.png",
    "coverAlt": {
      "id": "Grafik batang identitas enam hit teratas BLASTN 16S rRNA, dari 98,85 persen untuk Actinomadura vinacea sampai 98,17 persen (sumbu mulai dari 97,8)",
      "en": "Bar chart of percent identity for the six top BLASTN 16S rRNA hits, from 98.85 percent for Actinomadura vinacea to 98.17 percent (axis starts at 97.8)"
    },
    "title": {
      "id": "Identifikasi Sekuens 16S dengan BLAST dan Filter Pencarian",
      "en": "Identifying a 16S Sequence with BLAST and Search Filters"
    },
    "summary": {
      "id": "Satu sekuens 16S rRNA tak dikenal dicari dengan tiga pengaturan BLAST, lalu hasilnya dibandingkan.",
      "en": "One unknown 16S rRNA sequence searched with three BLAST settings and the results compared."
    },
    "description": {
      "id": "**Konteks.** Tugas BLAST: satu sekuens 16S rRNA **1.474 bp** tak dikenal.\n\n**Tujuan.** Mengidentifikasinya dan melihat apakah filter pencarian mengubah hasil.\n\n**Masalah.** Nama organisme bisa berbeda menurut filter.\n\n**Solusi.** Dengan type material: **Actinomadura vinacea**, identitas **98,85%**. Tanpa filter: **Actinomadura sp. HAT23**, identitas **100%**.\n\n**Metode.** BLASTN pada database 16S rRNA, tiga pengaturan (type material, type material + exclude, tanpa filter).\n\n**Keputusan.** Dilaporkan sebagai **genus Actinomadura**, bukan spesies pasti: selisih **≈1%** dari galur tipe dan hit 100% hanya galur tanpa nama spesies.",
      "en": "**Context.** BLAST assignment: one unknown **1,474 bp** 16S rRNA sequence.\n\n**Goal.** To identify it and see whether search filters change the result.\n\n**Problem.** The organism name can differ with the filter.\n\n**Solution.** With type material: **Actinomadura vinacea**, **98.85%** identity. With no filter: **Actinomadura sp. HAT23**, **100%** identity.\n\n**Method.** BLASTN against the 16S rRNA database, three settings (type material, type material + exclude, no filter).\n\n**Decision.** Reported as **genus Actinomadura**, not a definite species: **≈1%** from the type strain, and the 100% hit is a strain without a species name."
    },
    "highlights": [
      {
        "value": {
          "id": "1.474 bp",
          "en": "1,474 bp"
        },
        "label": {
          "id": "Panjang sekuens query",
          "en": "Query sequence length"
        }
      },
      {
        "value": {
          "id": "98,85%",
          "en": "98.85%"
        },
        "label": {
          "id": "Identitas (type material)",
          "en": "Identity (type material)"
        }
      },
      {
        "value": {
          "id": "100%",
          "en": "100%"
        },
        "label": {
          "id": "Identitas (tanpa filter)",
          "en": "Identity (no filter)"
        }
      }
    ],
    "tech": [
      "NCBI BLAST",
      "BLASTN",
      "16S rRNA"
    ],
    "gallery": [
      {
        "src": "Folders/assets/img/figures/blast-16s-type-material-hits.png",
        "w": 1500,
        "h": 681,
        "wide": true,
        "alt": {
          "id": "Hasil BLASTN pada pencarian type material: Actinomadura vinacea di urutan teratas dengan identitas 98,85 persen",
          "en": "BLASTN type-material results with Actinomadura vinacea at the top at 98.85 percent identity"
        },
        "caption": {
          "id": "Hasil BLASTN (type material): hit teratas 98,85%",
          "en": "BLASTN results (type material): top hit at 98.85%"
        }
      }
    ],
    "links": {
      "repo": "https://github.com/Bimomus/seqBLAST-Exclude"
    }
  },
  {
    "id": "mauve-organelle-genomes",
    "track": "programming",
    "category": "bioinfo",
    "year": 2025,
    "cover": "Folders/assets/img/covers/cover-mauve.png",
    "coverAlt": {
      "id": "Alignment MAUVE genom mitokondria tiga tumbuhan dengan garis penghubung yang bersilangan",
      "en": "MAUVE alignment of the mitochondrial genomes of three plants with crossing connecting lines"
    },
    "title": {
      "id": "Perbandingan Genom Mitokondria dan Kloroplas Tiga Tumbuhan dengan MAUVE",
      "en": "Comparing Mitochondrial and Chloroplast Genomes of Three Plants with MAUVE"
    },
    "summary": {
      "id": "Mitokondria padi, gandum, dan jagung tersusun ulang, sedangkan kloroplasnya hampir sama urutannya.",
      "en": "Mitochondrial genomes of rice, wheat, and maize are rearranged, while their chloroplasts keep nearly the same order."
    },
    "description": {
      "id": "**Konteks.** Genom organel tiga tumbuhan: padi, gandum, jagung.\n\n**Tujuan.** Membandingkan susunan gen mitokondria dan kloroplas.\n\n**Masalah.** Susunan gen organel sulit dibandingkan dengan mata.\n\n**Solusi.** Mitokondria: banyak **miss-arrangement** (posisi *atp1* terpaut **≈448 kb**). Kloroplas: **similar-arrangement** (posisi *rbcL* terpaut **≈2,8 kb**).\n\n**Metode.** Alignment multi-genom dengan MAUVE, lalu membandingkan posisi gen contoh (nad9, atp1, psaA, rbcL).\n\n**Keputusan.** Mitokondria dianggap plastis, kloroplas konservatif (gen fotosintesis, inverted repeat, tRNA).",
      "en": "**Context.** Organelle genomes of three plants: rice, wheat, maize.\n\n**Goal.** To compare gene order in mitochondria and chloroplasts.\n\n**Problem.** Organelle gene order is hard to compare by eye.\n\n**Solution.** Mitochondria: many miss-arrangements (atp1 positions differ by ≈448 kb). Chloroplasts: similar-arrangement (rbcL positions differ by ≈2.8 kb).\n\n**Method.** Multiple genome alignment with MAUVE, then comparing example gene positions (nad9, atp1, psaA, rbcL).\n\n**Decision.** Mitochondria are treated as **plastic**, chloroplasts as **conserved** (photosynthesis genes, inverted repeats, tRNAs)."
    },
    "highlights": [
      {
        "value": {
          "id": "3",
          "en": "3"
        },
        "label": {
          "id": "Spesies tumbuhan",
          "en": "Plant species"
        }
      },
      {
        "value": {
          "id": "≈448 kb",
          "en": "≈448 kb"
        },
        "label": {
          "id": "Sebaran atp1 (mitokondria)",
          "en": "atp1 spread (mitochondria)"
        }
      },
      {
        "value": {
          "id": "≈2,8 kb",
          "en": "≈2.8 kb"
        },
        "label": {
          "id": "Sebaran rbcL (kloroplas)",
          "en": "rbcL spread (chloroplast)"
        }
      }
    ],
    "tech": [
      "MAUVE",
      "Genomik komparatif"
    ],
    "gallery": [
      {
        "src": "Folders/assets/img/figures/mauve-mitochondria.png",
        "w": 1400,
        "h": 739,
        "wide": true,
        "alt": {
          "id": "Alignment MAUVE genom mitokondria tiga tumbuhan dengan banyak garis penghubung yang bersilangan",
          "en": "MAUVE alignment of the mitochondrial genomes of three plants with many crossing connecting lines"
        },
        "caption": {
          "id": "Mitokondria: blok gen tersusun ulang antar spesies",
          "en": "Mitochondria: gene blocks rearranged between species"
        }
      },
      {
        "src": "Folders/assets/img/figures/mauve-chloroplast.png",
        "w": 1400,
        "h": 737,
        "wide": true,
        "alt": {
          "id": "Alignment MAUVE genom kloroplas tiga tumbuhan dengan blok yang berurutan sejajar",
          "en": "MAUVE alignment of the chloroplast genomes of three plants with blocks in the same order"
        },
        "caption": {
          "id": "Kloroplas: blok gen sejajar antar spesies",
          "en": "Chloroplasts: gene blocks aligned between species"
        }
      }
    ],
    "links": {
      "repo": "https://github.com/Bimomus/Compare.Genome_Mitochondria-Chloroplast"
    }
  },
  {
    "id": "primer-design-pcr",
    "track": "programming",
    "category": "bioinfo",
    "year": 2025,
    "cover": "Folders/assets/img/covers/cover-primer.png",
    "coverAlt": {
      "id": "Hasil Primer3Plus dengan struktur sekunder hairpin primer",
      "en": "Primer3Plus output with primer hairpin secondary structures"
    },
    "title": {
      "id": "Desain Primer PCR dengan NCBI, Primer3Plus, dan FastPCR",
      "en": "PCR Primer Design with NCBI, Primer3Plus, and FastPCR"
    },
    "summary": {
      "id": "Empat pasang primer untuk empat sekuens target, dengan pengecekan Tm di dua alat.",
      "en": "Four primer pairs for four target sequences, with Tm cross-checked in two tools."
    },
    "description": {
      "id": "**Konteks.** Tugas desain primer PCR untuk **4 sekuens target**.\n\n**Tujuan.** Merancang 4 pasang primer yang spesifik dan Tm-nya cocok.\n\n**Masalah.** Primer harus spesifik dan stabil secara struktur.\n\n**Solusi.** Primer **20 nt**, Tm **59,3–60,3 °C**, GC **50–55%**. Contoh ETR2 tomat: Tm **59,8** dan **59,9 °C**; Tm hairpin hanya **39,9** dan **45,1 °C**.\n\n**Metode.** NCBI Primer-BLAST dan Primer3Plus untuk desain, UGENE sebagai pembanding, FastPCR untuk memeriksa Tm.\n\n**Keputusan.** Pasangan dipilih karena selisih Tm antara alat **kurang dari 1 °C** dan Tm hairpin jauh di bawah Tm annealing.",
      "en": "**Context.** PCR primer design assignment for **4 target sequences**.\n\n**Goal.** To design 4 specific primer pairs with matching Tm.\n\n**Problem.** Primers must be specific and structurally stable.\n\n**Solution.** Primers **20 nt**, Tm **59.3–60.3 °C**, GC **50–55%**. Tomato ETR2 example: Tm **59.8** and **59.9 °C**; hairpin Tm only **39.9** and **45.1 °C**.\n\n**Method.** NCBI Primer-BLAST and Primer3Plus for design, UGENE as a comparison, FastPCR to check Tm.\n\n**Decision.** Pairs were chosen because Tm differed by **less than 1 °C** between tools and hairpin Tm is far below the annealing Tm."
    },
    "highlights": [
      {
        "value": {
          "id": "4",
          "en": "4"
        },
        "label": {
          "id": "Pasang primer",
          "en": "Primer pairs"
        }
      },
      {
        "value": {
          "id": "59,3–60,3 °C",
          "en": "59.3–60.3 °C"
        },
        "label": {
          "id": "Rentang Tm terpilih",
          "en": "Tm range of chosen primers"
        }
      },
      {
        "value": {
          "id": "50–55%",
          "en": "50–55%"
        },
        "label": {
          "id": "GC primer terpilih",
          "en": "GC of chosen primers"
        }
      }
    ],
    "tech": [
      "Primer-BLAST",
      "Primer3Plus",
      "UGENE",
      "FastPCR"
    ],
    "gallery": [
      {
        "src": "Folders/assets/img/figures/primer-blast-etr2.png",
        "w": 1500,
        "h": 706,
        "wide": true,
        "alt": {
          "id": "Tampilan grafis Primer-BLAST untuk gen reseptor etilen ETR2 tomat",
          "en": "Primer-BLAST graphical view for the tomato ethylene receptor ETR2"
        },
        "caption": {
          "id": "Primer-BLAST: posisi pasangan primer pada ETR2 tomat",
          "en": "Primer-BLAST: primer pair positions on tomato ETR2"
        }
      },
      {
        "src": "Folders/assets/img/figures/primer3plus-hairpin.png",
        "w": 1344,
        "h": 828,
        "wide": false,
        "alt": {
          "id": "Hasil Primer3Plus dengan struktur sekunder hairpin dan self-complementarity untuk primer kiri dan kanan",
          "en": "Primer3Plus output showing hairpin and self-complementarity secondary structures for the left and right primers"
        },
        "caption": {
          "id": "Primer3Plus: struktur sekunder (hairpin) tiap primer",
          "en": "Primer3Plus: secondary structure (hairpin) of each primer"
        }
      }
    ],
    "links": {
      "repo": "https://github.com/Bimomus/Primer-BRCA1-Human"
    }
  },
  {
    "id": "antismash-kitasatospora",
    "track": "programming",
    "category": "bioinfo",
    "year": 2025,
    "cover": "Folders/assets/img/covers/cover-antismash.png",
    "coverAlt": {
      "id": "Ringkasan antiSMASH 8.0 dengan daftar region genom Kitasatospora setae",
      "en": "antiSMASH 8.0 overview with the genome region list of Kitasatospora setae"
    },
    "title": {
      "id": "Penambangan Genom Metabolit Sekunder Kitasatospora setae dengan antiSMASH 8.0",
      "en": "Secondary-Metabolite Genome Mining of Kitasatospora setae with antiSMASH 8.0"
    },
    "summary": {
      "id": "Genom Kitasatospora setae KM-6054 dipindai untuk gugus gen biosintesis dan dikelompokkan menurut kemiripannya.",
      "en": "The Kitasatospora setae KM-6054 genome scanned for biosynthetic gene clusters and grouped by similarity."
    },
    "description": {
      "id": "**Konteks.** Genom lengkap Kitasatospora setae KM-6054 (**AP010968**).\n\n**Tujuan.** Memetakan gugus gen biosintesis metabolit sekunder (BGC).\n\n**Masalah.** Puluhan region, tidak semua mirip senyawa yang dikenal.\n\n**Solusi.** **46 region**: **6** kemiripan tinggi, **3** sedang, **4** rendah. Contoh tinggi: **bafilomycin B1**.\n\n**Metode.** antiSMASH 8.0 pada genom NCBI, lalu pengelompokan menurut ambang kemiripan (tinggi di atas 75%).\n\n**Keputusan.** Region **kemiripan tinggi** jadi prioritas untuk ditelusuri lebih lanjut.",
      "en": "**Context.** Complete genome of Kitasatospora setae KM-6054 (**AP010968**).\n\n**Goal.** To map the biosynthetic gene clusters (BGCs) for secondary metabolites.\n\n**Problem.** Dozens of regions, not all resembling known compounds.\n\n**Solution.** **46 regions**: **6** high, **3** medium, **4** low similarity. A high-similarity example: **bafilomycin B1**.\n\n**Method.** antiSMASH 8.0 on the NCBI genome, then grouping by similarity thresholds (high above 75%).\n\n**Decision.** **High-similarity** regions are the priority for follow-up."
    },
    "highlights": [
      {
        "value": {
          "id": "46",
          "en": "46"
        },
        "label": {
          "id": "Region terdeteksi",
          "en": "Regions detected"
        }
      },
      {
        "value": {
          "id": "6",
          "en": "6"
        },
        "label": {
          "id": "BGC kemiripan tinggi",
          "en": "High-similarity BGCs"
        }
      },
      {
        "value": {
          "id": "8.0",
          "en": "8.0"
        },
        "label": {
          "id": "Versi antiSMASH",
          "en": "antiSMASH version"
        }
      }
    ],
    "tech": [
      "antiSMASH 8.0",
      "NCBI",
      "Genom mining"
    ],
    "gallery": [
      {
        "src": "Folders/assets/img/figures/antismash-overview.png",
        "w": 1267,
        "h": 578,
        "wide": true,
        "alt": {
          "id": "Ringkasan hasil antiSMASH 8.0 untuk Kitasatospora setae KM-6054 dengan daftar region dan jenisnya",
          "en": "antiSMASH 8.0 overview for Kitasatospora setae KM-6054 listing regions and their types"
        },
        "caption": {
          "id": "antiSMASH 8.0: daftar region genom",
          "en": "antiSMASH 8.0: genome region list"
        }
      },
      {
        "src": "Folders/assets/img/figures/antismash-bafilomycin-b1.png",
        "w": 1094,
        "h": 600,
        "wide": false,
        "alt": {
          "id": "Struktur kimia bafilomycin B1",
          "en": "Chemical structure of bafilomycin B1"
        },
        "caption": {
          "id": "Bafilomycin B1, senyawa representatif (kemiripan tinggi)",
          "en": "Bafilomycin B1, a representative compound (high similarity)"
        }
      }
    ],
    "links": {
      "repo": "https://github.com/Bimomus/Kitasatospora-setae-KM-6054-antiSMASH8"
    }
  },
  {
    "id": "kidney-rnaseq",
    "track": "programming",
    "category": "bioinfo",
    "year": 2025,
    "cover": "Folders/assets/img/covers/rnaseq.svg",
    "title": {
      "id": "RNA-seq Fibrosis Ginjal dengan Bioconductor",
      "en": "Kidney Fibrosis RNA-seq with Bioconductor"
    },
    "summary": {
      "id": "Ekspresi diferensial ginjal normal dan fibrosis ginjal (fokus gen SMOC2) dengan DESeq2.",
      "en": "Differential expression between normal and fibrotic kidney (focus on SMOC2) with DESeq2."
    },
    "description": {
      "id": "Proyek dari kursus RNA-seq with Bioconductor R di DataCamp (Mar–Jun 2025). Saya menelusuri alur kerja RNA-seq pada 7 dataset manusia dengan 47.729 gen (ENSG) untuk membandingkan ginjal normal dan fibrosis ginjal, dengan fokus ekspresi gen SMOC2. DESeq2 dipakai bersama shrinkage log2 fold change untuk menentukan gen yang naik dan turun, dan koreksi Benjamini–Hochberg untuk menekan hasil positif palsu.",
      "en": "A project from the RNA-seq with Bioconductor R course on DataCamp (Mar – Jun 2025). I worked through an RNA-seq workflow on 7 human datasets with 47,729 genes (ENSG), comparing normal kidney with kidney fibrosis and focusing on SMOC2 expression. DESeq2 was used with log2 fold-change shrinkage to determine up- and down-regulated genes, and Benjamini–Hochberg correction to reduce false positives."
    },
    "highlights": [
      {
        "value": "7",
        "label": {
          "id": "Dataset manusia",
          "en": "Human datasets"
        }
      },
      {
        "value": {
          "id": "47.729",
          "en": "47,729"
        },
        "label": {
          "id": "Gen (ENSG)",
          "en": "Genes (ENSG)"
        }
      }
    ],
    "tech": [
      "R",
      "Bioconductor",
      "DESeq2",
      "Benjamini–Hochberg"
    ]
  },
  {
    "id": "nextflow-training",
    "track": "programming",
    "category": "bioinfo",
    "year": 2025,
    "cover": "Folders/assets/img/covers/cover-nextflow-qc.png",
    "coverAlt": {
      "id": "Tiga panel kontrol kualitas FastQC dari laporan MultiQC: kualitas basa, adapter, dan GC",
      "en": "Three FastQC quality-control panels from the MultiQC report: base quality, adapter, and GC"
    },
    "title": {
      "id": "Pipeline RNA-seq dengan Nextflow (latihan nf-training)",
      "en": "RNA-seq Pipeline with Nextflow (nf-training exercise)"
    },
    "summary": {
      "id": "Latihan Nextflow dari materi nf-training: indeks transkriptom, FastQC, kuantifikasi, dan laporan MultiQC.",
      "en": "A Nextflow exercise from the nf-training material: transcriptome index, FastQC, quantification, and a MultiQC report."
    },
    "description": {
      "id": "**Konteks.** Latihan nf-training: pipeline RNA-seq kecil dengan Nextflow.\n\n**Tujuan.** Menjalankan RNA-seq sampai laporan kualitas (latihan, bukan penelitian).\n\n**Masalah.** Langkah manual sulit diulang dan dilacak.\n\n**Solusi.** Satu laporan MultiQC untuk 2 sampel (**2.937** read): Phred **30,3–39,1**, GC **45%**, Salmon memetakan **70,1%**. Adapter naik sampai **≈22%** di posisi 92.\n\n**Metode.** Nextflow: indeks transkriptom, FastQC, kuantifikasi Salmon, MultiQC.\n\n**Keputusan.** Data ini **perlu dipangkas** (trimming) sebelum analisis sungguhan.",
      "en": "**Context.** nf-training exercise: a small RNA-seq pipeline in Nextflow.\n\n**Goal.** To run RNA-seq through to a quality report (an exercise, not research).\n\n**Problem.** Manual steps are hard to repeat and trace.\n\n**Solution.** One MultiQC report for 2 samples (**2,937** reads): Phred **30.3–39.1**, GC **45%**, Salmon mapped **70.1%**. Adapter rises to **≈22%** at position 92.\n\n**Method.** Nextflow: transcriptome index, FastQC, Salmon quantification, MultiQC.\n\n**Decision.** This data **needs trimming** before any real analysis."
    },
    "highlights": [
      {
        "value": {
          "id": "2.937",
          "en": "2,937"
        },
        "label": {
          "id": "Read per sampel (2 sampel)",
          "en": "Reads per sample (2 samples)"
        }
      },
      {
        "value": {
          "id": "95–96%",
          "en": "95–96%"
        },
        "label": {
          "id": "Read dengan kualitas ≥ Q28",
          "en": "Reads with quality ≥ Q28"
        }
      },
      {
        "value": {
          "id": "≈22%",
          "en": "≈22%"
        },
        "label": {
          "id": "Adapter di posisi 92",
          "en": "Adapter at position 92"
        }
      }
    ],
    "gallery": [
      {
        "src": "Folders/assets/img/figures/nextflow-fastqc-qc.png",
        "w": 1425,
        "h": 505,
        "wide": true,
        "alt": {
          "id": "Tiga panel dari laporan FastQC: kualitas basa rata-rata per posisi untuk dua sampel di atas Q28, kandungan adapter yang naik sampai sekitar 22 persen di ujung read, dan distribusi GC dengan puncak di sekitar 43 persen",
          "en": "Three panels from the FastQC report: mean base quality per position for two samples above Q28, adapter content rising to about 22 percent at the read ends, and a GC distribution peaking near 43 percent"
        },
        "caption": {
          "id": "Kualitas basa, adapter, dan GC dari laporan MultiQC (gut_1 dan gut_2)",
          "en": "Base quality, adapter content, and GC from the MultiQC report (gut_1 and gut_2)"
        }
      }
    ],
    "tech": [
      "Nextflow",
      "FastQC",
      "MultiQC",
      "RNA-seq quantification"
    ],
    "links": {
      "repo": "https://github.com/Bimomus/Train_Nextflow"
    }
  },
  {
    "id": "prostem-internship",
    "track": "wetlab",
    "category": "qc",
    "year": 2026,
    "cover": "Folders/assets/img/covers/gel-illustrative.png",
    "coverAlt": {
      "id": "Ilustrasi gel elektroforesis sebagai gambar umum kegiatan laboratorium",
      "en": "Illustration of an electrophoresis gel as a generic picture of laboratory work"
    },
    "title": {
      "id": "Magang Quality Control di PT Prodia Stem Cell",
      "en": "Quality Control Internship at PT Prodia Stem Cell"
    },
    "summary": {
      "id": "5 Jan – 14 Jul 2026: 5 rotasi (QC, validasi, riset eksternal, P&D, produksi) di laboratorium produk sel punca.",
      "en": "5 Jan – 14 Jul 2026: 5 rotations (QC, validation, external research, P&D, production) in a stem cell product laboratory."
    },
    "description": {
      "id": "Magang lintas divisi di PT Prodia Stem Cell (ProSTEM), Jakarta Pusat, **5 Jan – 14 Jul 2026**, sekitar 25 minggu kerja dalam **5 rotasi**.\n\n- **QC**: pemantauan mikroba harian, kontrol untuk uji endotoksin dan mikoplasma, flow cytometry, dan dokumentasi QC.\n- **QV (Quality and Validation)**: ikut memvalidasi metode uji dengan parameter akurasi, presisi, LOD, dan worst condition.\n- **Riset eksternal**: kultur sel, kriopreservasi, dan dukungan uji seperti ELISA, MTT, CCK-8, dan DAPI.\n- **Product and Development**: diferensiasi sel.\n- **Produksi**: validasi media fill, uji sterilitas medium, dan pelatihan personel.\n\nAngka dan foto operasional sengaja tidak ditampilkan di halaman publik demi menjaga kerahasiaan tempat magang.",
      "en": "A cross-team internship at PT Prodia Stem Cell (ProSTEM), Central Jakarta, **5 Jan – 14 Jul 2026**, about 25 working weeks across **5 rotations**.\n\n- **QC**: daily microbial monitoring, controls for endotoxin and mycoplasma tests, flow cytometry, and QC documentation.\n- **QV (Quality and Validation)**: helped validate test methods on accuracy, precision, LOD, and worst condition.\n- **External research**: cell culture, cryopreservation, and support for assays such as ELISA, MTT, CCK-8, and DAPI.\n- **Product and Development**: cell differentiation.\n- **Production**: media fill validation, medium sterility testing, and personnel training.\n\nOperational figures and photos are left out of this public page on purpose, to protect the confidentiality of the workplace."
    },
    "highlights": [
      {
        "value": "5",
        "label": {
          "id": "Rotasi di ProSTEM",
          "en": "Rotations at ProSTEM"
        }
      },
      {
        "value": "≈25",
        "label": {
          "id": "Minggu kerja",
          "en": "Working weeks"
        }
      }
    ],
    "tech": [
      "Flow cytometry",
      "Mycoplasma testing",
      "Endotoxin test",
      "BCA assay",
      "Differentiation assay",
      "Method validation",
      "Microbial monitoring",
      "Cell culture",
      "Cryopreservation",
      "ELISA",
      "CCK-8 / MTT"
    ]
  },
  {
    "id": "msc-culture",
    "track": "wetlab",
    "category": "cell",
    "year": 2026,
    "cover": "Folders/assets/img/covers/msc-illustrative.svg",
    "coverAlt": {
      "id": "Skema konseptual sel punca mesenkimal berbentuk gelendong yang tumbuh searah (ilustrasi buatan sendiri)",
      "en": "Conceptual schematic of spindle-shaped mesenchymal stem cells growing in one direction (own illustration)"
    },
    "title": {
      "id": "Kultur Sel Punca Mesenkimal (MSC)",
      "en": "Mesenchymal Stem Cell (MSC) Culture"
    },
    "summary": {
      "id": "Praktikum kultur sel punca mesenkimal.",
      "en": "Mesenchymal stem cell culture practical."
    },
    "description": {
      "id": "Bagian dari kurikulum gabungan UI–Daewoong (Regenerative Medicine Technology: Stem Cell and Gene Editing). Saya mempraktikkan kultur sel punca mesenkimal dan mendokumentasikannya dalam laporan kultur sel.",
      "en": "Part of the UI–Daewoong joint curriculum (Regenerative Medicine Technology: Stem Cell and Gene Editing). I practised mesenchymal stem cell culture and documented it in a cell culture report."
    },
    "highlights": [],
    "tech": [
      "Aseptic technique",
      "Cell culture",
      "Cell observation"
    ]
  },
  {
    "id": "crispr-editing",
    "track": "wetlab",
    "category": "molecular",
    "year": 2026,
    "cover": "Folders/assets/img/photos/crispr-tubes.jpg",
    "coverAlt": {
      "id": "Enam tabung kecil bertutup dengan tulisan tangan di rak biru",
      "en": "Six small capped tubes with handwriting in a blue rack"
    },
    "title": {
      "id": "Penyuntingan Gen CRISPR-Cas9",
      "en": "CRISPR-Cas9 Gene Editing"
    },
    "summary": {
      "id": "Praktikum penyuntingan gen CRISPR-Cas9.",
      "en": "CRISPR-Cas9 gene editing practical."
    },
    "description": {
      "id": "Praktikum penyuntingan gen dari kurikulum UI–Daewoong dengan sistem CRISPR-Cas9, mencakup transfeksi, ekstraksi gDNA, dan kontrol kualitas.",
      "en": "A gene editing practical from the UI–Daewoong curriculum using the CRISPR-Cas9 system, covering transfection, gDNA extraction, and quality control."
    },
    "highlights": [],
    "tech": [
      "Cas9 transfection",
      "gDNA extraction",
      "Gel electrophoresis"
    ]
  },
  {
    "id": "ecoli-fermentation",
    "track": "wetlab",
    "category": "bioprocess",
    "year": 2026,
    "cover": "Folders/assets/img/photos/fermentation-lb-broth.jpg",
    "coverAlt": {
      "id": "Botol media LB broth berisi cairan kuning dengan label laboratorium: kategori Media tercentang dan kolom pembuat tertulis Group 4",
      "en": "A bottle of yellow LB broth with a lab label: the Media category is ticked and the maker field reads Group 4"
    },
    "title": {
      "id": "Fermentasi E. coli (Bioproses Hulu)",
      "en": "E. coli Fermentation (Upstream Bioprocessing)"
    },
    "summary": {
      "id": "Pengenalan alur bioproses hulu sampai fermentor.",
      "en": "Introduction to the upstream bioprocessing workflow up to the fermentor."
    },
    "description": {
      "id": "Bagian bioproses hulu dari pelatihan di Daewoong Foundation (Lab IDF), dengan ekspresi protein rekombinan FGF di E. coli sebagai kasusnya. Saya mempelajari alur dari persiapan medium, kultur, sampai fermentor dan kontrol kualitas.\n\nIlustrasi pertumbuhan pada kartu ini adalah skema konseptual buatan sendiri, bukan data praktikum. Rujukan jurnal: Collins T et al. (2013), Batch production of a silk-elastin-like protein in E. coli BL21(DE3), Microbial Cell Factories 12:21.",
      "en": "The upstream bioprocessing part of the training at Daewoong Foundation (Lab IDF), with recombinant FGF expressed in E. coli as the case. I learned the workflow from medium preparation and culture to the fermentor and quality control.\n\nThe growth illustration on this card is my own conceptual schematic, not practical data. Journal reference: Collins T et al. (2013), Batch production of a silk-elastin-like protein in E. coli BL21(DE3), Microbial Cell Factories 12:21."
    },
    "highlights": [],
    "tech": [
      "Media preparation",
      "Flask-scale culture",
      "Fermentor",
      "SDS-PAGE"
    ],
    "gallery": [
      {
        "src": "Folders/assets/img/covers/growth-phases.svg",
        "w": 1600,
        "h": 1000,
        "alt": {
          "id": "Skema kurva pertumbuhan batch bakteri dengan fase lag, eksponensial, stasioner, dan kematian",
          "en": "Schematic batch growth curve of bacteria with lag, exponential, stationary, and death phases"
        },
        "caption": {
          "id": "Skema konseptual fase pertumbuhan batch (bukan data praktikum)",
          "en": "Conceptual schematic of batch growth phases (not practical data)"
        }
      },
      {
        "src": "Folders/assets/img/photos/fermentation-lb-bottle.jpg",
        "w": 780,
        "h": 1125,
        "alt": {
          "id": "Botol media LB broth berwarna kuning dengan label laboratorium di bagian depan",
          "en": "A bottle of yellow LB broth with a lab label on the front"
        },
        "caption": {
          "id": "Botol media LB broth (kolom tanda tangan dikaburkan)",
          "en": "LB broth medium bottle (signature field blurred)"
        }
      }
    ]
  },
  {
    "id": "rhbmp2-purification",
    "track": "wetlab",
    "category": "bioprocess",
    "year": 2026,
    "cover": "Folders/assets/img/photos/rhbmp2-column.jpg",
    "coverAlt": {
      "id": "Kolom kromatografi vertikal yang terpasang pada sebuah sistem kromatografi di laboratorium",
      "en": "A vertical chromatography column mounted on a chromatography system in the lab"
    },
    "title": {
      "id": "Pemurnian rhBMP-2 dengan SP Sepharose",
      "en": "rhBMP-2 Purification on SP Sepharose"
    },
    "summary": {
      "id": "Praktikum pemurnian protein rekombinan dengan resin penukar kation dan analisis kemurnian RP-HPLC.",
      "en": "Recombinant protein purification practical on a cation-exchange resin, with RP-HPLC purity analysis."
    },
    "description": {
      "id": "Praktikum kelompok pemurnian rhBMP-2 (recombinant human bone morphogenetic protein 2) dengan resin SP Sepharose. Saya mengerjakan lembar perhitungan untuk kesesuaian sistem (system suitability) dan kemurnian dari data RP-HPLC.\n\nFoto pada kartu ini memperlihatkan sesi column packing dan sistem kromatografi preparatif.\n\nRujukan jurnal tentang purifikasi rhBMP-2 dari E. coli: Nasrabadi D et al. (2018), Inclusion Body Expression and Refolding of Recombinant Bone Morphogenetic Protein-2.",
      "en": "A group practical on purifying rhBMP-2 (recombinant human bone morphogenetic protein 2) with SP Sepharose resin. I worked on the spreadsheet for system suitability and purity calculations from the RP-HPLC data.\n\nThe photos on this card show the column packing session and the preparative chromatography system.\n\nJournal reference on rhBMP-2 purification from E. coli: Nasrabadi D et al. (2018), Inclusion Body Expression and Refolding of Recombinant Bone Morphogenetic Protein-2."
    },
    "highlights": [],
    "tech": [
      "Ion-exchange chromatography",
      "RP-HPLC",
      "System suitability",
      "Column packing"
    ],
    "gallery": [
      {
        "src": "Folders/assets/img/covers/gel-illustrative.png",
        "w": 1000,
        "h": 840,
        "alt": {
          "id": "Skema ilustratif layout gel SDS-PAGE dengan lajur marker, standar, flow-through, unbound wash, wash, dan elusi",
          "en": "Illustrative schematic of an SDS-PAGE gel layout with marker, standard, flow-through, unbound wash, wash, and elution lanes"
        },
        "caption": {
          "id": "Skema ilustratif layout gel SDS-PAGE (bukan data praktikum)",
          "en": "Illustrative SDS-PAGE gel layout schematic (not practical data)"
        }
      },
      {
        "src": "Folders/assets/img/photos/rhbmp2-column.jpg",
        "w": 960,
        "h": 1280,
        "alt": {
          "id": "Kolom kromatografi vertikal yang terpasang pada sebuah sistem kromatografi di laboratorium",
          "en": "A vertical chromatography column mounted on a chromatography system in the lab"
        },
        "caption": {
          "id": "Kolom terpasang pada sistem kromatografi (sesi column packing)",
          "en": "Column mounted on the chromatography system (column packing session)"
        }
      },
      {
        "src": "Folders/assets/img/photos/rhbmp2-chromatography.jpg",
        "w": 720,
        "h": 1280,
        "alt": {
          "id": "Sistem kromatografi dengan banyak selang dan sebuah kolom vertikal, dengan botol putih di depannya",
          "en": "A chromatography system with many tubing lines and a vertical column, with a white bottle in front"
        },
        "caption": {
          "id": "Sistem kromatografi preparatif dengan selang dan kolom terpasang",
          "en": "Preparative chromatography system with tubing and column in place"
        }
      }
    ]
  },
  {
    "id": "ufdf-training",
    "track": "wetlab",
    "category": "bioprocess",
    "year": 2026,
    "cover": "Folders/assets/img/covers/ufdf.svg",
    "coverAlt": {
      "id": "Skema filtrasi aliran tangensial: umpan mengalir di sepanjang membran, permeat melewatinya",
      "en": "Schematic of tangential flow filtration: feed flows along a membrane while permeate passes through"
    },
    "title": {
      "id": "Pelatihan Filtrasi Aliran Tangensial (UF/DF)",
      "en": "Tangential Flow Filtration (UF/DF) Training"
    },
    "summary": {
      "id": "Pelatihan filtrasi aliran tangensial: permeabilitas kaset dan diafiltrasi.",
      "en": "Tangential flow filtration training: cassette permeability and diafiltration."
    },
    "description": {
      "id": "Pelatihan UF/DF dalam tiga bagian: menentukan normalized water permeability (NWP) kaset, diafiltrasi, lalu menjawab pertanyaan laporan.\n\nSkema pada sampul adalah ilustrasi konseptual buatan sendiri. Rujukan jurnal tentang diafiltrasi: Tan R, Hezel F, Franzreb M, Continuous single pass diafiltration with alternating permeate flow direction for high efficiency buffer exchange.",
      "en": "A UF/DF training in three parts: determining the cassette's normalized water permeability (NWP), diafiltration, and answering the report questions.\n\nThe cover schematic is my own conceptual illustration. Journal reference on diafiltration: Tan R, Hezel F, Franzreb M, Continuous single pass diafiltration with alternating permeate flow direction for high efficiency buffer exchange."
    },
    "highlights": [],
    "tech": [
      "TFF (UF/DF)",
      "NWP",
      "Conductivity",
      "Excel"
    ],
    "gallery": [
      {
        "src": "Folders/assets/img/covers/ufdf-illustrative.png",
        "w": 1400,
        "h": 840,
        "alt": {
          "id": "Kurva ilustratif konduktivitas terukur dan prediksi terhadap diavolume",
          "en": "Illustrative curve of measured and predicted conductivity against diavolumes"
        },
        "caption": {
          "id": "Kurva ilustratif konduktivitas saat diafiltrasi (bukan data praktikum)",
          "en": "Illustrative conductivity curve during diafiltration (not practical data)"
        }
      }
    ]
  }
],

  /* category: frontend | backend | career */
  /* Tautan BlogSpot: isi url (mis. "https://namablog.blogspot.com") agar tombol "Buka BlogSpot" muncul di halaman Blog. Kosong = disembunyikan. */
  /* Penghitung pengunjung (GoatCounter, tanpa cookie). Isi dengan kode situs dari goatcounter.com,
     misalnya "bimo" untuk bimo.goatcounter.com. Kosongkan untuk mematikan. Dasbor hanya bisa dilihat pemilik akun. */
  analytics: { goatcounter: "bimo" },

  blogLink: { url: "" },

  posts: [
  {
    "id": "validasi-bpom",
    "category": "molbio",
    "date": "2026-07-20",
    "minutes": 3,
    "cover": "Folders/assets/img/covers/growth-phases.svg",
    "title": {
      "id": "Apa Artinya Memvalidasi Satu Metode Lab",
      "en": "What It Takes to Validate One Lab Method"
    },
    "excerpt": {
      "id": "Satu metode butuh akurasi, presisi, LOD, dan worst condition, umumnya dalam triplikat.",
      "en": "One method needs accuracy, precision, LOD, and a worst condition, usually in triplicate."
    },
    "content": {
      "id": [
        "Validasi metode berarti membuktikan bahwa sebuah uji laboratorium andal untuk tujuannya. Satu metode tidak selesai dalam satu kali jalan.",
        "Parameternya umumnya sama untuk setiap metode: akurasi, presisi (inter dan intra), limit of detection, worst condition, dan standard sample, biasanya dalam triplikat. Presisi inter diambil antar batch produksi, presisi intra dalam satu produksi.",
        "Worst condition menguji metode pada kondisi terburuknya, misalnya inkubasi lama dan jumlah sel rendah, supaya terlihat di titik mana metode mulai tidak andal.",
        "Karena tiap parameter diulang beberapa kali dan setiap metode punya kondisi sendiri, jumlah run membesar dengan cepat. Itu sebabnya perencanaan sebelum validasi sama pentingnya dengan pengerjaannya."
      ],
      "en": [
        "Method validation means showing that a laboratory test is reliable for its purpose. A single method is never finished in one run.",
        "The parameters are usually the same for every method: accuracy, precision (inter and intra), limit of detection, worst condition, and standard sample, typically in triplicate. Inter-precision comes from different production batches, intra-precision from within one production run.",
        "The worst condition tests a method at its hardest, for example at long incubation and low cell numbers, to show where it starts to become unreliable.",
        "Because every parameter is repeated and each method has its own conditions, the number of runs grows quickly. That is why planning before validation matters as much as the work itself."
      ]
    }
  },
  {
    "id": "mendel-9331",
    "category": "molbio",
    "date": "2025-12-10",
    "minutes": 3,
    "cover": "Folders/assets/img/covers/mendel.svg",
    "title": {
      "id": "Rasio 9:3:3:1 di Praktikum Genetika",
      "en": "The 9:3:3:1 Ratio in the Genetics Practical"
    },
    "excerpt": {
      "id": "Catatan satu semester sebagai koordinator asisten praktikum Genetika: materi, persilangan dihibrid, dan beban penilaian.",
      "en": "Notes from a semester as Genetics teaching assistant coordinator: the material, the dihybrid cross, and the grading load."
    },
    "content": {
      "id": [
        "Sebagai koordinator asisten praktikum Genetika (Jun – Des 2025), saya membimbing **5 mahasiswa** dan mengoordinasi **20 asisten**. Materinya: mitosis pada akar bawang, meiosis pada spermatogenesis, kromosom politen dari kelenjar ludah Drosophila, badan Barr, kariotipe, dan pigmen mata Drosophila yang dipisahkan dengan TLC.",
        "Pada bagian genetika populasi dan hukum Mendel, persilangan dihibrid mutan **mata putih × badan hitam** diharapkan menghasilkan rasio **9:3:3:1** sesuai hukum Mendel kedua. Kelompok yang saya bimbing memperoleh rasio tersebut.",
        "Beban penilaiannya **12 laporan** dan **12 kuis** per mahasiswa, ditambah ujian tengah dan akhir, total **≈130 penilaian**."
      ],
      "en": [
        "As the Genetics teaching assistant coordinator (Jun – Dec 2025) I mentored **5 students** and coordinated **20 assistants**. The material covered mitosis in onion root tips, meiosis in spermatogenesis, polytene chromosomes from Drosophila salivary glands, Barr bodies, karyotyping, and Drosophila eye pigments separated by TLC.",
        "In the population genetics and Mendel part, a dihybrid cross of **white-eye × black-body** mutants is expected to give the **9:3:3:1** ratio of Mendel's second law. The group I mentored obtained that ratio.",
        "The grading load was **12 reports** and **12 quizzes** per student, plus midterm and final exams, about **≈130 assessments** in total."
      ]
    }
  },
  {
    "id": "hulu-hilir",
    "category": "molbio",
    "date": "2026-11-28",
    "minutes": 4,
    "cover": "Folders/assets/img/photos/fermentation-lb-bottle.jpg",
    "title": {
      "id": "Dari Labu ke Fermentor, lalu ke Kolom",
      "en": "From Flask to Fermentor, Then to the Column"
    },
    "excerpt": {
      "id": "Bioproses hulu dan hilir di Lab IDF: fermentor, kromatografi, UF/DF, dan A660.",
      "en": "Upstream and downstream bioprocessing at Lab IDF: the fermentor, chromatography, UF/DF, and A660."
    },
    "content": {
      "id": [
        "Kursus bioengineering UI–Daewoong di Lab IDF dibagi dua: hulu dan hilir. Di hulu, kami menumbuhkan E. coli rekombinan (kasus FGF): menyiapkan medium, kultur skala labu, fermentor, lalu kontrol kualitas dengan SDS-PAGE.",
        "Di hilir: column packing, kromatografi preparatif, kromatografi interaksi hidrofobik (HIC) dengan ÄKTA, dan RP-HPLC untuk kemurnian, dengan resin SP Sepharose dan butyl Sepharose. UF/DF dengan tangential flow filtration dipakai untuk menukar buffer, dan kami mengukur NWP kaset.",
        "Sebagai in-process control, konsentrasi protein diukur dengan A660 karena metode ini toleran terhadap urea."
      ],
      "en": [
        "The UI–Daewoong bioengineering course at Lab IDF splits in two: upstream and downstream. Upstream, we grew recombinant E. coli (the FGF case): medium preparation, flask-scale culture, the fermentor, and SDS-PAGE quality control.",
        "Downstream: column packing, preparative chromatography, hydrophobic interaction chromatography (HIC) on an ÄKTA, and RP-HPLC for purity, with SP Sepharose and butyl Sepharose resins. UF/DF by tangential flow filtration was used to exchange buffer, and we measured the cassette NWP.",
        "As an in-process control, protein concentration was measured by A660 because the method tolerates urea."
      ]
    }
  },
  {
    "id": "deseq2-ginjal",
    "category": "compbio",
    "date": "2025-06-18",
    "minutes": 3,
    "cover": "Folders/assets/img/covers/rnaseq.svg",
    "title": {
      "id": "Membaca Fibrosis Ginjal lewat DESeq2",
      "en": "Reading Kidney Fibrosis Through DESeq2"
    },
    "excerpt": {
      "id": "Tujuh dataset, 47.729 gen, dan kenapa koreksi nilai p tidak bisa dilewati.",
      "en": "Seven datasets, 47,729 genes, and why p-value correction cannot be skipped."
    },
    "content": {
      "id": [
        "Proyek dari kursus RNA-seq with Bioconductor R di DataCamp (Mar – Jun 2025) ini membandingkan ginjal normal dan ginjal fibrosis pada **7 dataset** manusia dengan **47.729 gen**. Fokusnya pada ekspresi **SMOC2**, gen yang sudah lama dikaitkan dengan fibrosis.",
        "Alurnya memakai DESeq2 dengan shrinkage pada log2 fold change. Shrinkage penting karena gen dengan jumlah bacaan rendah bisa menghasilkan fold change besar yang sebenarnya hanya derau; tanpa itu, daftar teratas penuh gen yang hampir tidak terekspresi.",
        "Dengan puluhan ribu gen diuji sekaligus, sekitar **5%** akan lolos ambang p 0,05 hanya karena kebetulan. Karena itu koreksi Benjamini–Hochberg dipakai untuk menekan positif palsu sebelum menentukan gen yang naik dan turun."
      ],
      "en": [
        "This project from the RNA-seq with Bioconductor R course on DataCamp (Mar – Jun 2025) compared normal and fibrotic kidney across **7 human datasets** with **47,729 genes**. The focus was **SMOC2** expression, a gene long linked to fibrosis.",
        "The workflow used DESeq2 with shrinkage on the log2 fold change. Shrinkage matters because genes with low read counts can produce large fold changes that are really just noise; without it, the top of the list fills with barely expressed genes.",
        "With tens of thousands of genes tested at once, about **5%** will clear a p threshold of 0.05 by chance alone. That is why Benjamini–Hochberg correction is applied to limit false positives before calling genes up- or down-regulated."
      ]
    }
  },
  {
    "id": "modul-424",
    "category": "compbio",
    "date": "2026-03-15",
    "minutes": 3,
    "cover": "Folders/assets/img/covers/omicslite.svg",
    "title": {
      "id": "Menyusun Modul RNA-seq untuk 424 Peserta",
      "en": "Writing an RNA-seq Module for 424 Participants"
    },
    "excerpt": {
      "id": "Modul RNA-seq dengan studi kasus virus dengue untuk program bioinformatika pemula: 424 peserta dari 61 kampus.",
      "en": "An RNA-seq module with a dengue virus case study for a beginner bioinformatics program: 424 participants from 61 campuses."
    },
    "content": {
      "id": [
        "Sebagai relawan Divisi Riset dan Kurikulum OmicsLite (Des 2025 – Mar 2026), saya ikut menyusun modul untuk Bioinformatics Research Starter Program angkatan pertama: **424 peserta** dari **54** kampus dalam negeri dan **7** kampus luar negeri. Topiknya transkriptomik dan ekspresi gen diferensial, dengan virus dengue sebagai studi kasus.",
        "Kontribusi saya: menyusun modul, terutama **Modul 3** bersama satu rekan, dan membantu modul lainnya. Keluaran divisi mencakup modul, video tutorial, tugas dan kuis di Google Classroom, serta versi belajar mandiri. Materi ringkas di GitHub (R) dipakai oleh **400+ peserta**.",
        "Survei sebelum dan sesudah pelatihan menunjukkan kenaikan proporsi peserta yang melaporkan dirinya paham, sampai **50%** dari seluruh peserta. Angka ini berdasarkan laporan diri, bukan tes."
      ],
      "en": [
        "As a volunteer in the OmicsLite Research and Curriculum Division (Dec 2025 – Mar 2026) I helped build modules for the first Bioinformatics Research Starter Program: **424 participants** from **54** domestic and **7** overseas campuses. The topic was transcriptomics and differential gene expression, with dengue virus as the case study.",
        "My contribution: building the modules, mainly **Module 3** with a partner, and assisting with the others. The division's output included modules, tutorial videos, assignments and quizzes on Google Classroom, and a self-paced version. The concise GitHub (R) materials were used by **400+ participants**.",
        "Surveys before and after the training showed a rise in the share of participants reporting that they understood the material, up to **50%** of all participants. The figure is self-reported, not tested."
      ]
    }
  }
],

  contact: {
    /* Opsional: isi dengan URL endpoint (mis. Formspree) agar formulir mengirim langsung
       tanpa membuka aplikasi email. Kosongkan untuk memakai mailto. */
    endpoint: "",
    replyTime: { id: "Biasanya membalas dalam 1×24 jam pada hari kerja.",
                 en: "Usually replies within one working day." }
  }
};
