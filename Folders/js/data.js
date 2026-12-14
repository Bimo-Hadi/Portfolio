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
      { id: "Magang ProSTEM **5 Jan – 14 Jul 2026**: **5 rotasi**, **10+ metode** divalidasi untuk BPOM, **≈132 run** validasi.",
        en: "ProSTEM internship **5 Jan – 14 Jul 2026**: **5 rotations**, **10+ methods** validated for BPOM, **≈132 validation runs**." },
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
        { id: "Magang lintas tim selama **≈25 minggu kerja** dengan **5 rotasi**: Quality Control, Quality and Validation, riset eksternal, Product and Development, dan Produksi.",
          en: "A cross-team internship of **≈25 working weeks** across **5 rotations**: Quality Control, Quality and Validation, external research, Product and Development, and Production." },
        { id: "Menjalankan **≈350 uji dan sampel QC rutin** serta **≈132 run validasi** pada **10+ metode** yang dipakai untuk sertifikasi BPOM.",
          en: "Ran **≈350 routine QC tests and samples** and **≈132 validation runs** across **10+ methods** used for BPOM certification." },
        { id: "Menyiapkan **168 stok cryovial** kontrol positif Bacillus cereus untuk uji reproduksibilitas.",
          en: "Prepared **168 cryovial stocks** of Bacillus cereus positive control for reproducibility testing." }
      ],
      rotations: [
        { name: { id: "1 · Quality Control", en: "1 · Quality Control" },
          brief: { id: "Pemantauan mikroba harian di TSA dan TSB (**≈125 sampel**), uji endotoksin dan mikoplasma, serta flow cytometry (**≈75 uji sitokin**, **≈25 imunofenotipe**).",
                   en: "Daily microbial monitoring on TSA and TSB (**≈125 samples**), endotoxin and mycoplasma tests, and flow cytometry (**≈75 cytokine tests**, **≈25 immunophenotyping runs**)." },
          photo: { src: "Folders/assets/img/photos/qc-control-plates.jpg", w: 846, h: 529,
                   alt: { id: "Enam cawan agar berisi koloni bakteri kuning-oranye dengan label kontrol positif", en: "Six agar plates with yellow-orange bacterial colonies and positive-control labels" } },
          points: [
            { id: "Pemantauan mikroba harian: dokumentasi pertumbuhan pada **TSA dan TSB**, goresan kontrol positif harian, dan arsip foto cawan — **≈125 sampel**.",
              en: "Daily microbial monitoring: documenting growth on **TSA and TSB**, streaking positive controls daily, and archiving plate photos — **≈125 samples**." },
            { id: "Menyiapkan kontrol positif dan negatif untuk uji **endotoksin**, **mikoplasma**, dan sterilitas produk, serta mendampingi QC officer.",
              en: "Prepared positive and negative controls for **endotoxin**, **mycoplasma**, and product sterility testing, and assisted the QC officer." },
            { id: "Saat officer berhalangan, menjalankan sendiri uji **endotoksin** dan **mikoplasma** (MycoAlert, dibaca pada luminometer **Lucetta 2**) dan diferensiasi sel yang biasanya dikerjakan staf.",
              en: "When the officer was unavailable, ran the **endotoxin** and **mycoplasma** tests independently (MycoAlert, read on a **Lucetta 2** luminometer) and the cell differentiation normally handled by staff." },
            { id: "Mengoperasikan **flow cytometry (BD FACSDiva)**: **≈75 uji sitokin** dan **≈25 imunofenotipe** selama magang.",
              en: "Operated **flow cytometry (BD FACSDiva)**: **≈75 cytokine tests** and **≈25 immunophenotyping runs** during the internship." },
            { id: "Layanan eksternal: pengecekan **CD34** pada darah tali pusat dengan kit BD Biosciences, dibaca pada **BD FACSCanto**.",
              en: "External service: **CD34** testing on cord blood using a BD Biosciences kit, read on a **BD FACSCanto**." },
            { id: "Administrasi QC: laporan QC, formulir uji, formulir sterilitas, pengamatan cawan kultur, serta dokumen karantina dan rilis produk.",
              en: "QC administration: QC reports, test forms, sterility forms, culture plate observations, and product quarantine and release documents." }
          ] },
        { name: { id: "2 · Quality and Validation (QV)", en: "2 · Quality and Validation (QV)" },
          brief: { id: "Validasi **10+ metode** untuk BPOM, **≈132 run** (mikoplasma **≈30**, diferensiasi **≈45**, sitokin **≈36**, CD34 **≈12**, BCA **≈6**).",
                   en: "Validated **10+ methods** for BPOM, **≈132 runs** (mycoplasma **≈30**, differentiation **≈45**, cytokine **≈36**, CD34 **≈12**, BCA **≈6**)." },
          photo: { src: "Folders/assets/img/photos/qv-stain-osteo.jpg", w: 568, h: 355,
                   alt: { id: "Bidang mikroskop sel berwarna merah pada diferensiasi osteosit", en: "Microscope field of cells stained red in osteocyte differentiation" } },
          points: [
            { id: "Di bawah QV officer senior, memvalidasi **10+ metode** yang dipakai QC dan Produksi untuk **sertifikasi BPOM** — **≈132 run** seluruhnya.",
              en: "Under a senior QV officer, validated **10+ methods** used by QC and Production for **BPOM certification** — **≈132 runs** in total." },
            { id: "Tiap metode diuji pada **akurasi**, **presisi** (inter dan intra), **LOD**, **worst condition**, dan **standard sample**, umumnya dalam **triplikat**.",
              en: "Each method was tested for **accuracy**, **precision** (inter and intra), **LOD**, **worst condition**, and **standard sample**, usually in **triplicate**." },
            { id: "**Mikoplasma** — **≈30 run** (**3 sampel × 10 tes**): sampel sel punca dengan buffer sebagai pengencer; worst condition pada lama inkubasi serta perbedaan inkubasi awal dan akhir.",
              en: "**Mycoplasma** — **≈30 runs** (**3 samples × 10 tests**): stem cell samples with buffer as diluent; worst conditions on incubation length and on the difference between initial and final incubation." },
            { id: "**Diferensiasi sel** — **≈45 run** (**5 tes × 3 sel punca × 3 pewarnaan**: adiposit, kondrosit, osteosit), dengan variasi lama inkubasi **14 dan 21 hari** dan jumlah sel rendah.",
              en: "**Cell differentiation** — **≈45 runs** (**5 tests × 3 stem cell lines × 3 stains**: adipocyte, chondrocyte, osteocyte), varying incubation at **14 and 21 days** and low cell numbers." },
            { id: "**Sitokin** — **≈36 run**: standard sample, akurasi, presisi inter (antar batch produksi) dan intra (dalam satu produksi), serta LOD.",
              en: "**Cytokine** — **≈36 runs**: standard sample, accuracy, inter-precision (between production batches) and intra-precision (within one production run), and LOD." },
            { id: "**Imunofenotipe CD34** — **≈12 run**: akurasi, presisi, LOD, dan worst condition pada jumlah sel rendah.",
              en: "**CD34 immunophenotyping** — **≈12 runs**: accuracy, precision, LOD, and a worst condition at low cell numbers." },
            { id: "**BCA assay** — **≈6 run** akurasi dan presisi, dibaca pada **Qubit Flex**; kuantifikasi protein berhasil dan metodenya langsung dipakai.",
              en: "**BCA assay** — **≈6 runs** of accuracy and precision, read on a **Qubit Flex**; protein quantification worked and the method went straight into use." },
            { id: "Ikut membantu validasi **sterilitas** dan **uji GPT**.",
              en: "Also helped with **sterility** and **GPT test** validation." }
          ] },
        { name: { id: "3 · Riset eksternal", en: "3 · External research" },
          brief: { id: "Kultur sel **≈3 plate per hari**, kriopreservasi **≈3 vial per hari kultur**, dukungan ELISA, MTT, CCK-8, dan DAPI.",
                   en: "Cell culture **≈3 plates per day**, cryopreservation **≈3 vials per culture day**, support for ELISA, MTT, CCK-8, and DAPI." },
          photo: { src: "Folders/assets/img/photos/rnd-biosafety-work.jpg", w: 1000, h: 625,
                   alt: { id: "Tangan bersarung tangan bekerja dengan plate kultur di dalam biosafety cabinet", en: "Gloved hands working with culture plates inside a biosafety cabinet" } },
          points: [
            { id: "Memegang kultur sel untuk layanan riset: **≈3 plate per hari kerja**, berpasangan dengan satu intern riset.",
              en: "Handled cell culture for the research service: **≈3 plates per working day**, paired with one research intern." },
            { id: "Thawing, seeding, penggantian medium, panen, dan **kriopreservasi ≈3 vial per hari kultur**.",
              en: "Thawing, seeding, medium changes, harvesting, and **cryopreservation of ≈3 vials per culture day**." },
            { id: "Penyiapan medium (**GM, FM, HPL**), pengukuran bahan riset, dan isolasi **hDPSC**.",
              en: "Medium preparation (**GM, FM, HPL**), measuring research materials, and **hDPSC** isolation." },
            { id: "Membantu layanan uji divisi: **ELISA**, **MTT**, **CCK-8**, uji sitokin, dan pewarnaan **DAPI**.",
              en: "Supported the division's assays: **ELISA**, **MTT**, **CCK-8**, cytokine tests, and **DAPI** staining." }
          ] },
        { name: { id: "4 · Product and Development", en: "4 · Product and Development" },
          brief: { id: "Diferensiasi sel, **1 uji × 3 replikat**.",
                   en: "Cell differentiation, **1 test × 3 replicates**." },
          photo: { src: "Folders/assets/img/photos/rnd-media-bottles.jpg", w: 487, h: 304,
                   alt: { id: "Empat botol medium bertutup putih dengan label tulisan tangan", en: "Four media bottles with white caps and handwritten labels" } },
          points: [
            { id: "Menjalankan **diferensiasi sel 1 tes × 3 ulangan (triplikat)**: menumbuhkan sel dan mengamati hasil diferensiasinya.",
              en: "Ran **cell differentiation at 1 test × 3 replicates (triplicate)**: growing the cells and observing the differentiation outcome." }
          ] },
        { name: { id: "5 · Produksi", en: "5 · Production" },
          brief: { id: "Validasi media fill, TSA dan TSB untuk uji sterilitas medium, serta pelatihan personel.",
                   en: "Media fill validation, TSA and TSB for medium sterility testing, and personnel training." },
          photo: { src: "Folders/assets/img/photos/prod-media-fill.jpg", w: 899, h: 562,
                   alt: { id: "Nampan stainless berisi barisan jarum suntik untuk validasi media fill", en: "A stainless steel tray holding rows of syringes for media fill validation" } },
          points: [
            { id: "Membantu validasi **media fill**: prosedur dan pengemasan hasil panen, dengan kontrol positif dan sampel.",
              en: "Helped validate **media fill**: the procedure and the packaging of the harvest, with positive controls and samples." },
            { id: "Menyebar **TSA dan TSB** untuk uji sterilitas medium, sebagai bagian dari validasi personel, alat, dan metode.",
              en: "Spread **TSA and TSB** for medium sterility testing, as part of personnel, equipment, and method validation." },
            { id: "Ikut kegiatan produksi pada pelatihan personel dan membimbing intern SCR.",
              en: "Joined production activities during personnel training and mentored an SCR intern." }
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
        { id: "**UF/DF**: menentukan permeabilitas air kaset (NWP) dan mendiafiltrasi air ke NaOH 0,05 M dengan pemantauan konduktivitas sampai **5 diavolume** (volume awal **50 mL**; NaOH 0,05 M **10,4 mS/cm**).",
          en: "**UF/DF**: determined the cassette water permeability (NWP) and diafiltered water into 0.05 M NaOH with conductivity tracking up to **5 diavolumes** (starting volume **50 mL**; 0.05 M NaOH **10.4 mS/cm**)." },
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
        { id: "Hasil kultur: thawing pada passage **7** dengan viabilitas **79,7%**, panen pertama pada passage **9** dengan viabilitas **91,6%**.",
          en: "Culture results: thawed at passage **7** with **79.7%** viability, first harvest at passage **9** with **91.6%** viability." },
        { id: "Eksperimen **CRISPR-Cas9**: **3 kondisi × 2 ulangan** (CTRL, HPRT (+), GFP; 6 sumur), transfeksi saat sel ±70% konfluen.",
          en: "**CRISPR-Cas9** experiment: **3 conditions × 2 replicates** (CTRL, HPRT (+), GFP; 6 wells), transfected at about 70% confluence." },
        { id: "Ekstraksi gDNA dengan kontrol kualitas **NanoDrop**: rasio A260/A280 **2,08–2,10**, hasil **415–1.040 ng/µL**.",
          en: "gDNA extraction with **NanoDrop** quality control: A260/A280 ratio **2.08–2.10**, yield **415–1,040 ng/µL**." }
      ],
      tags: ["MSC", "CRISPR-Cas9", "NanoDrop"] },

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
    { value: "≈350", label: { id: "Uji dan sampel QC",    en: "QC tests and samples" } },
    { value: "≈132", label: { id: "Run validasi metode",  en: "Method validation runs" } }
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
        { label: "Bimomus/Primer-BRCA1-Human", url: "https://github.com/Bimomus/Primer-BRCA1-Human" },
        { label: "Bimomus/Kitasatospora-setae-KM-6054-antiSMASH8", url: "https://github.com/Bimomus/Kitasatospora-setae-KM-6054-antiSMASH8" },
      ] } },

    { id: "seqblast-identification", track: "programming", category: "bioinfo", year: 2025, cover: "Folders/assets/img/covers/cover-blast.png",
      coverAlt: { id: "Grafik batang identitas enam hit teratas BLASTN 16S rRNA, dari 98,85 persen untuk Actinomadura vinacea sampai 98,17 persen (sumbu mulai dari 97,8)", en: "Bar chart of percent identity for the six top BLASTN 16S rRNA hits, from 98.85 percent for Actinomadura vinacea to 98.17 percent (axis starts at 97.8)" },
      title: { id: "Identifikasi Sekuens 16S dengan BLAST dan Filter Pencarian", en: "Identifying a 16S Sequence with BLAST and Search Filters" },
      summary: { id: "Satu sekuens 16S rRNA tak dikenal dicari dengan tiga pengaturan BLAST, lalu hasilnya dibandingkan.",
                 en: "One unknown 16S rRNA sequence searched with three BLAST settings and the results compared." },
      description: { id: "**Konteks.** Tugas BLAST: satu sekuens 16S rRNA **1.474 bp** tak dikenal.\n\n**Tujuan.** Mengidentifikasinya dan melihat apakah filter pencarian mengubah hasil.\n\n**Masalah.** Nama organisme bisa berbeda menurut filter.\n\n**Solusi.** Dengan type material: **Actinomadura vinacea**, identitas **98,85%**. Tanpa filter: **Actinomadura sp. HAT23**, identitas **100%**.\n\n**Metode.** BLASTN pada database 16S rRNA, tiga pengaturan (type material, type material + exclude, tanpa filter).\n\n**Keputusan.** Dilaporkan sebagai **genus Actinomadura**, bukan spesies pasti: selisih **≈1%** dari galur tipe dan hit 100% hanya galur tanpa nama spesies.",
                      en: "**Context.** BLAST assignment: one unknown **1,474 bp** 16S rRNA sequence.\n\n**Goal.** To identify it and see whether search filters change the result.\n\n**Problem.** The organism name can differ with the filter.\n\n**Solution.** With type material: **Actinomadura vinacea**, **98.85%** identity. With no filter: **Actinomadura sp. HAT23**, **100%** identity.\n\n**Method.** BLASTN against the 16S rRNA database, three settings (type material, type material + exclude, no filter).\n\n**Decision.** Reported as **genus Actinomadura**, not a definite species: **≈1%** from the type strain, and the 100% hit is a strain without a species name." },
      highlights: [
        { value: { id: "1.474 bp", en: "1,474 bp" }, label: { id: "Panjang sekuens query", en: "Query sequence length" } },
        { value: { id: "98,85%", en: "98.85%" }, label: { id: "Identitas (type material)", en: "Identity (type material)" } },
        { value: { id: "100%", en: "100%" }, label: { id: "Identitas (tanpa filter)", en: "Identity (no filter)" } }
      ],
      tech: ["NCBI BLAST", "BLASTN", "16S rRNA"],
      gallery: [
        { src: "Folders/assets/img/figures/blast-16s-type-material-hits.png", w: 1500, h: 681, wide: true,
          alt: { id: "Hasil BLASTN pada pencarian type material: Actinomadura vinacea di urutan teratas dengan identitas 98,85 persen", en: "BLASTN type-material results with Actinomadura vinacea at the top at 98.85 percent identity" },
          caption: { id: "Hasil BLASTN (type material): hit teratas 98,85%", en: "BLASTN results (type material): top hit at 98.85%" } }
      ],
      links: { repo: "https://github.com/Bimomus/seqBLAST-Exclude" } },

    { id: "mauve-organelle-genomes", track: "programming", category: "bioinfo", year: 2025, cover: "Folders/assets/img/covers/cover-mauve.png",
      coverAlt: { id: "Alignment MAUVE genom mitokondria tiga tumbuhan dengan garis penghubung yang bersilangan", en: "MAUVE alignment of the mitochondrial genomes of three plants with crossing connecting lines" },
      title: { id: "Perbandingan Genom Mitokondria dan Kloroplas Tiga Tumbuhan dengan MAUVE", en: "Comparing Mitochondrial and Chloroplast Genomes of Three Plants with MAUVE" },
      summary: { id: "Mitokondria padi, gandum, dan jagung tersusun ulang, sedangkan kloroplasnya hampir sama urutannya.",
                 en: "Mitochondrial genomes of rice, wheat, and maize are rearranged, while their chloroplasts keep nearly the same order." },
      description: { id: "**Konteks.** Genom organel tiga tumbuhan: padi, gandum, jagung.\n\n**Tujuan.** Membandingkan susunan gen mitokondria dan kloroplas.\n\n**Masalah.** Susunan gen organel sulit dibandingkan dengan mata.\n\n**Solusi.** Mitokondria: banyak **miss-arrangement** (posisi *atp1* terpaut **≈448 kb**). Kloroplas: **similar-arrangement** (posisi *rbcL* terpaut **≈2,8 kb**).\n\n**Metode.** Alignment multi-genom dengan MAUVE, lalu membandingkan posisi gen contoh (nad9, atp1, psaA, rbcL).\n\n**Keputusan.** Mitokondria dianggap plastis, kloroplas konservatif (gen fotosintesis, inverted repeat, tRNA).",
                      en: "**Context.** Organelle genomes of three plants: rice, wheat, maize.\n\n**Goal.** To compare gene order in mitochondria and chloroplasts.\n\n**Problem.** Organelle gene order is hard to compare by eye.\n\n**Solution.** Mitochondria: many miss-arrangements (atp1 positions differ by ≈448 kb). Chloroplasts: similar-arrangement (rbcL positions differ by ≈2.8 kb).\n\n**Method.** Multiple genome alignment with MAUVE, then comparing example gene positions (nad9, atp1, psaA, rbcL).\n\n**Decision.** Mitochondria are treated as **plastic**, chloroplasts as **conserved** (photosynthesis genes, inverted repeats, tRNAs)." },
      highlights: [
        { value: { id: "3", en: "3" }, label: { id: "Spesies tumbuhan", en: "Plant species" } },
        { value: { id: "≈448 kb", en: "≈448 kb" }, label: { id: "Sebaran atp1 (mitokondria)", en: "atp1 spread (mitochondria)" } },
        { value: { id: "≈2,8 kb", en: "≈2.8 kb" }, label: { id: "Sebaran rbcL (kloroplas)", en: "rbcL spread (chloroplast)" } }
      ],
      tech: ["MAUVE", "Genomik komparatif"],
      gallery: [
        { src: "Folders/assets/img/figures/mauve-mitochondria.png", w: 1400, h: 739, wide: true,
          alt: { id: "Alignment MAUVE genom mitokondria tiga tumbuhan dengan banyak garis penghubung yang bersilangan", en: "MAUVE alignment of the mitochondrial genomes of three plants with many crossing connecting lines" },
          caption: { id: "Mitokondria: blok gen tersusun ulang antar spesies", en: "Mitochondria: gene blocks rearranged between species" } },
        { src: "Folders/assets/img/figures/mauve-chloroplast.png", w: 1400, h: 737, wide: true,
          alt: { id: "Alignment MAUVE genom kloroplas tiga tumbuhan dengan blok yang berurutan sejajar", en: "MAUVE alignment of the chloroplast genomes of three plants with blocks in the same order" },
          caption: { id: "Kloroplas: blok gen sejajar antar spesies", en: "Chloroplasts: gene blocks aligned between species" } }
      ],
      links: { repo: "https://github.com/Bimomus/Compare.Genome_Mitochondria-Chloroplast" } },

    { id: "primer-design-pcr", track: "programming", category: "bioinfo", year: 2025, cover: "Folders/assets/img/covers/cover-primer.png",
      coverAlt: { id: "Hasil Primer3Plus dengan struktur sekunder hairpin primer", en: "Primer3Plus output with primer hairpin secondary structures" },
      title: { id: "Desain Primer PCR dengan NCBI, Primer3Plus, dan FastPCR", en: "PCR Primer Design with NCBI, Primer3Plus, and FastPCR" },
      summary: { id: "Empat pasang primer untuk empat sekuens target, dengan pengecekan Tm di dua alat.",
                 en: "Four primer pairs for four target sequences, with Tm cross-checked in two tools." },
      description: { id: "**Konteks.** Tugas desain primer PCR untuk **4 sekuens target**.\n\n**Tujuan.** Merancang 4 pasang primer yang spesifik dan Tm-nya cocok.\n\n**Masalah.** Primer harus spesifik dan stabil secara struktur.\n\n**Solusi.** Primer **20 nt**, Tm **59,3–60,3 °C**, GC **50–55%**. Contoh ETR2 tomat: Tm **59,8** dan **59,9 °C**; Tm hairpin hanya **39,9** dan **45,1 °C**.\n\n**Metode.** NCBI Primer-BLAST dan Primer3Plus untuk desain, UGENE sebagai pembanding, FastPCR untuk memeriksa Tm.\n\n**Keputusan.** Pasangan dipilih karena selisih Tm antara alat **kurang dari 1 °C** dan Tm hairpin jauh di bawah Tm annealing.",
                      en: "**Context.** PCR primer design assignment for **4 target sequences**.\n\n**Goal.** To design 4 specific primer pairs with matching Tm.\n\n**Problem.** Primers must be specific and structurally stable.\n\n**Solution.** Primers **20 nt**, Tm **59.3–60.3 °C**, GC **50–55%**. Tomato ETR2 example: Tm **59.8** and **59.9 °C**; hairpin Tm only **39.9** and **45.1 °C**.\n\n**Method.** NCBI Primer-BLAST and Primer3Plus for design, UGENE as a comparison, FastPCR to check Tm.\n\n**Decision.** Pairs were chosen because Tm differed by **less than 1 °C** between tools and hairpin Tm is far below the annealing Tm." },
      highlights: [
        { value: { id: "4", en: "4" }, label: { id: "Pasang primer", en: "Primer pairs" } },
        { value: { id: "59,3–60,3 °C", en: "59.3–60.3 °C" }, label: { id: "Rentang Tm terpilih", en: "Tm range of chosen primers" } },
        { value: { id: "50–55%", en: "50–55%" }, label: { id: "GC primer terpilih", en: "GC of chosen primers" } }
      ],
      tech: ["Primer-BLAST", "Primer3Plus", "UGENE", "FastPCR"],
      gallery: [
        { src: "Folders/assets/img/figures/primer-blast-etr2.png", w: 1500, h: 706, wide: true,
          alt: { id: "Tampilan grafis Primer-BLAST untuk gen reseptor etilen ETR2 tomat", en: "Primer-BLAST graphical view for the tomato ethylene receptor ETR2" },
          caption: { id: "Primer-BLAST: posisi pasangan primer pada ETR2 tomat", en: "Primer-BLAST: primer pair positions on tomato ETR2" } },
        { src: "Folders/assets/img/figures/primer3plus-hairpin.png", w: 1344, h: 828, wide: false,
          alt: { id: "Hasil Primer3Plus dengan struktur sekunder hairpin dan self-complementarity untuk primer kiri dan kanan", en: "Primer3Plus output showing hairpin and self-complementarity secondary structures for the left and right primers" },
          caption: { id: "Primer3Plus: struktur sekunder (hairpin) tiap primer", en: "Primer3Plus: secondary structure (hairpin) of each primer" } }
      ],
      links: { repo: "https://github.com/Bimomus/Primer-BRCA1-Human" } },

    { id: "antismash-kitasatospora", track: "programming", category: "bioinfo", year: 2025, cover: "Folders/assets/img/covers/cover-antismash.png",
      coverAlt: { id: "Ringkasan antiSMASH 8.0 dengan daftar region genom Kitasatospora setae", en: "antiSMASH 8.0 overview with the genome region list of Kitasatospora setae" },
      title: { id: "Penambangan Genom Metabolit Sekunder Kitasatospora setae dengan antiSMASH 8.0", en: "Secondary-Metabolite Genome Mining of Kitasatospora setae with antiSMASH 8.0" },
      summary: { id: "Genom Kitasatospora setae KM-6054 dipindai untuk gugus gen biosintesis dan dikelompokkan menurut kemiripannya.",
                 en: "The Kitasatospora setae KM-6054 genome scanned for biosynthetic gene clusters and grouped by similarity." },
      description: { id: "**Konteks.** Genom lengkap Kitasatospora setae KM-6054 (**AP010968**).\n\n**Tujuan.** Memetakan gugus gen biosintesis metabolit sekunder (BGC).\n\n**Masalah.** Puluhan region, tidak semua mirip senyawa yang dikenal.\n\n**Solusi.** **46 region**: **6** kemiripan tinggi, **3** sedang, **4** rendah. Contoh tinggi: **bafilomycin B1**.\n\n**Metode.** antiSMASH 8.0 pada genom NCBI, lalu pengelompokan menurut ambang kemiripan (tinggi di atas 75%).\n\n**Keputusan.** Region **kemiripan tinggi** jadi prioritas untuk ditelusuri lebih lanjut.",
                      en: "**Context.** Complete genome of Kitasatospora setae KM-6054 (**AP010968**).\n\n**Goal.** To map the biosynthetic gene clusters (BGCs) for secondary metabolites.\n\n**Problem.** Dozens of regions, not all resembling known compounds.\n\n**Solution.** **46 regions**: **6** high, **3** medium, **4** low similarity. A high-similarity example: **bafilomycin B1**.\n\n**Method.** antiSMASH 8.0 on the NCBI genome, then grouping by similarity thresholds (high above 75%).\n\n**Decision.** **High-similarity** regions are the priority for follow-up." },
      highlights: [
        { value: { id: "46", en: "46" }, label: { id: "Region terdeteksi", en: "Regions detected" } },
        { value: { id: "6", en: "6" }, label: { id: "BGC kemiripan tinggi", en: "High-similarity BGCs" } },
        { value: { id: "8.0", en: "8.0" }, label: { id: "Versi antiSMASH", en: "antiSMASH version" } }
      ],
      tech: ["antiSMASH 8.0", "NCBI", "Genom mining"],
      gallery: [
        { src: "Folders/assets/img/figures/antismash-overview.png", w: 1267, h: 578, wide: true,
          alt: { id: "Ringkasan hasil antiSMASH 8.0 untuk Kitasatospora setae KM-6054 dengan daftar region dan jenisnya", en: "antiSMASH 8.0 overview for Kitasatospora setae KM-6054 listing regions and their types" },
          caption: { id: "antiSMASH 8.0: daftar region genom", en: "antiSMASH 8.0: genome region list" } },
        { src: "Folders/assets/img/figures/antismash-bafilomycin-b1.png", w: 1094, h: 600, wide: false,
          alt: { id: "Struktur kimia bafilomycin B1", en: "Chemical structure of bafilomycin B1" },
          caption: { id: "Bafilomycin B1, senyawa representatif (kemiripan tinggi)", en: "Bafilomycin B1, a representative compound (high similarity)" } }
      ],
      links: { repo: "https://github.com/Bimomus/Kitasatospora-setae-KM-6054-antiSMASH8" } },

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

    { id: "nextflow-training", track: "programming", category: "bioinfo", year: 2025, cover: "Folders/assets/img/covers/cover-nextflow-qc.png",
      coverAlt: { id: "Tiga panel kontrol kualitas FastQC dari laporan MultiQC: kualitas basa, adapter, dan GC", en: "Three FastQC quality-control panels from the MultiQC report: base quality, adapter, and GC" },
      title: { id: "Pipeline RNA-seq dengan Nextflow (latihan nf-training)", en: "RNA-seq Pipeline with Nextflow (nf-training exercise)" },
      summary: { id: "Latihan Nextflow dari materi nf-training: indeks transkriptom, FastQC, kuantifikasi, dan laporan MultiQC.",
                 en: "A Nextflow exercise from the nf-training material: transcriptome index, FastQC, quantification, and a MultiQC report." },
      description: { id: "**Konteks.** Latihan nf-training: pipeline RNA-seq kecil dengan Nextflow.\n\n**Tujuan.** Menjalankan RNA-seq sampai laporan kualitas (latihan, bukan penelitian).\n\n**Masalah.** Langkah manual sulit diulang dan dilacak.\n\n**Solusi.** Satu laporan MultiQC untuk 2 sampel (**2.937** read): Phred **30,3–39,1**, GC **45%**, Salmon memetakan **70,1%**. Adapter naik sampai **≈22%** di posisi 92.\n\n**Metode.** Nextflow: indeks transkriptom, FastQC, kuantifikasi Salmon, MultiQC.\n\n**Keputusan.** Data ini **perlu dipangkas** (trimming) sebelum analisis sungguhan.",
                      en: "**Context.** nf-training exercise: a small RNA-seq pipeline in Nextflow.\n\n**Goal.** To run RNA-seq through to a quality report (an exercise, not research).\n\n**Problem.** Manual steps are hard to repeat and trace.\n\n**Solution.** One MultiQC report for 2 samples (**2,937** reads): Phred **30.3–39.1**, GC **45%**, Salmon mapped **70.1%**. Adapter rises to **≈22%** at position 92.\n\n**Method.** Nextflow: transcriptome index, FastQC, Salmon quantification, MultiQC.\n\n**Decision.** This data **needs trimming** before any real analysis." },
      highlights: [
        { value: { id: "2.937", en: "2,937" }, label: { id: "Read per sampel (2 sampel)", en: "Reads per sample (2 samples)" } },
        { value: { id: "95–96%", en: "95–96%" }, label: { id: "Read dengan kualitas ≥ Q28", en: "Reads with quality ≥ Q28" } },
        { value: { id: "≈22%", en: "≈22%" }, label: { id: "Adapter di posisi 92", en: "Adapter at position 92" } }
      ],
      gallery: [
        { src: "Folders/assets/img/figures/nextflow-fastqc-qc.png", w: 1425, h: 505, wide: true,
          alt: { id: "Tiga panel dari laporan FastQC: kualitas basa rata-rata per posisi untuk dua sampel di atas Q28, kandungan adapter yang naik sampai sekitar 22 persen di ujung read, dan distribusi GC dengan puncak di sekitar 43 persen",
                 en: "Three panels from the FastQC report: mean base quality per position for two samples above Q28, adapter content rising to about 22 percent at the read ends, and a GC distribution peaking near 43 percent" },
          caption: { id: "Kualitas basa, adapter, dan GC dari laporan MultiQC (gut_1 dan gut_2)", en: "Base quality, adapter content, and GC from the MultiQC report (gut_1 and gut_2)" } }
      ],
      tech: ["Nextflow", "FastQC", "MultiQC", "RNA-seq quantification"],
      links: { repo: "https://github.com/Bimomus/Train_Nextflow" } },

    /* ---------- Wet lab ---------- */
    { id: "prostem-internship", track: "wetlab", category: "qc", year: 2026, cover: "Folders/assets/img/photos/prostem-biosafety-cabinet.jpg",
      coverAlt: { id: "Tangan bersarung tangan memegang pipet di dalam biosafety cabinet, dengan cawan agar, spreader berkemasan steril, dan rak tabung di permukaan kerja",
                  en: "A gloved hand holding a pipette inside a biosafety cabinet, with agar plates, spreaders in sterile packaging, and a tube rack on the work surface" },
      title: { id: "Magang Quality Control di PT Prodia Stem Cell", en: "Quality Control Internship at PT Prodia Stem Cell" },
      summary: { id: "5 Jan – 14 Jul 2026: 5 rotasi (QC, validasi, riset eksternal, P&D, produksi) dengan uji rutin, validasi metode untuk BPOM, dan dukungan riset.",
                 en: "5 Jan – 14 Jul 2026: 5 rotations (QC, validation, external research, P&D, production) covering routine tests, method validation for BPOM, and research support." },
      description: {
        id: "Magang lintas divisi di PT Prodia Stem Cell (ProSTEM), Jakarta Pusat, **5 Jan – 14 Jul 2026**: **≈25 minggu kerja** dalam **5 rotasi**. Angka dengan tanda ≈ adalah perkiraan dari frekuensi kerja rutin.\n\n- **QC**: pemantauan mikroba harian di TSA dan TSB (**≈125 sampel**), kontrol positif dan negatif endotoksin dan mikoplasma, flow cytometry BD FACSDiva (**≈75 uji sitokin**, **≈25 imunofenotipe**), uji CD34 pada darah tali pusat.\n- **QV (Quality and Validation)**: validasi **10+ metode** untuk sertifikasi BPOM, **≈132 run** (mikoplasma **≈30**, diferensiasi **≈45**, sitokin **≈36**, CD34 **≈12**, BCA **≈6**).\n- **Riset eksternal**: kultur sel **≈3 plate per hari**, kriopreservasi **≈3 vial per hari kultur**, dukungan ELISA, MTT, CCK-8, dan pewarnaan DAPI.\n- **Product and Development**: diferensiasi sel, **1 uji × 3 replikat**.\n- **Produksi**: validasi media fill, uji sterilitas medium dengan TSA dan TSB, pelatihan personel.\n\nSelain itu saya menyiapkan **168 stok cryovial** kontrol positif Bacillus cereus untuk uji reproduksibilitas dan mengelola dokumen QC (laporan, formulir pengujian, formulir sterilitas, observasi plate).",
        en: "A cross-team internship at PT Prodia Stem Cell (ProSTEM), Central Jakarta, **5 Jan – 14 Jul 2026**: **≈25 working weeks** across **5 rotations**. Figures marked ≈ are estimates from routine working frequencies.\n\n- **QC**: daily microbial monitoring on TSA and TSB (**≈125 samples**), positive and negative controls for endotoxin and mycoplasma, BD FACSDiva flow cytometry (**≈75 cytokine tests**, **≈25 immunophenotyping runs**), CD34 testing on cord blood.\n- **QV (Quality and Validation)**: validated **10+ methods** for BPOM certification, **≈132 runs** (mycoplasma **≈30**, differentiation **≈45**, cytokine **≈36**, CD34 **≈12**, BCA **≈6**).\n- **External research**: cell culture **≈3 plates per day**, cryopreservation **≈3 vials per culture day**, support for ELISA, MTT, CCK-8, and DAPI staining.\n- **Product and Development**: cell differentiation, **1 test × 3 replicates**.\n- **Production**: media fill validation, medium sterility testing on TSA and TSB, personnel training.\n\nI also prepared **168 cryovial stocks** of the Bacillus cereus positive control for reproducibility testing and handled QC documents (reports, test forms, sterility forms, plate observations)." },
      highlights: [
        { value: "5", label: { id: "Rotasi di ProSTEM", en: "Rotations at ProSTEM" } },
        { value: "10+", label: { id: "Metode divalidasi untuk BPOM", en: "Methods validated for BPOM" } },
        { value: "≈132", label: { id: "Run validasi", en: "Validation runs" } },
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
          caption: { id: "Sel berpewarna merah di layar EVOS XL Core", en: "Red-stained cells on the EVOS XL Core screen" } },
        { src: "Folders/assets/img/photos/qc-control-plates.jpg", w: 846, h: 529,
          alt: { id: "Enam cawan agar berisi koloni bakteri kuning-oranye dengan label tulisan tangan kontrol positif",
                 en: "Six agar plates with yellow-orange bacterial colonies and handwritten positive-control labels" },
          caption: { id: "QC: kontrol positif yang digores setiap hari", en: "QC: positive controls streaked every day" } },
        { src: "Folders/assets/img/photos/qc-mycoalert-reader.jpg", w: 594, h: 324,
          alt: { id: "Layar luminometer Lucetta 2 yang menampilkan hasil pembacaan uji MycoAlert",
                 en: "Lucetta 2 luminometer display showing a MycoAlert test reading" },
          caption: { id: "QC: pembacaan uji mikoplasma di Lucetta 2", en: "QC: mycoplasma test reading on the Lucetta 2" } },
        { src: "Folders/assets/img/photos/qc-flow-plots.jpg", w: 448, h: 248,
          alt: { id: "Plot flow cytometry validasi: gerbang sebar, histogram penanda, dan tabel populasi",
                 en: "Validation flow cytometry plots: scatter gate, marker histograms, and a population table" },
          caption: { id: "QC: plot flow cytometry dari data validasi", en: "QC: flow cytometry plots from validation data" } },
        { src: "Folders/assets/img/photos/qc-cordblood-tube.jpg", w: 529, h: 331,
          alt: { id: "Tangan bersarung tangan memegang tabung berisi sampel darah tali pusat",
                 en: "A gloved hand holding a tube of cord blood sample" },
          caption: { id: "QC: sampel darah tali pusat untuk uji CD34", en: "QC: cord blood sample for the CD34 test" } },
        { src: "Folders/assets/img/photos/qv-validation-steps.png", w: 515, h: 322,
          alt: { id: "Daftar langkah validasi: Sensitivity, Accuracy, Precision, LoD, serta Specificity and Dilution Response Trend",
                 en: "A list of validation steps: Sensitivity, Accuracy, Precision, LoD, and Specificity and Dilution Response Trend" },
          caption: { id: "QV: parameter yang diuji pada setiap metode", en: "QV: parameters tested for each method" } },
        { src: "Folders/assets/img/photos/qv-stain-chondro.jpg", w: 568, h: 355,
          alt: { id: "Bidang mikroskop sel berwarna biru-hijau pada diferensiasi kondrosit",
                 en: "Microscope field of cells stained blue-green in chondrocyte differentiation" },
          caption: { id: "QV: pewarnaan diferensiasi kondrosit", en: "QV: chondrocyte differentiation stain" } },
        { src: "Folders/assets/img/photos/qv-stain-osteo.jpg", w: 568, h: 355,
          alt: { id: "Bidang mikroskop sel berwarna merah pada diferensiasi osteosit",
                 en: "Microscope field of cells stained red in osteocyte differentiation" },
          caption: { id: "QV: pewarnaan diferensiasi osteosit", en: "QV: osteocyte differentiation stain" } },
        { src: "Folders/assets/img/photos/qv-qubit-flex.jpg", w: 680, h: 425,
          alt: { id: "Fluorometer Qubit Flex di samping kartu panduan singkatnya",
                 en: "A Qubit Flex fluorometer next to its quick-reference card" },
          caption: { id: "QV: Qubit Flex untuk pembacaan uji BCA", en: "QV: Qubit Flex used to read the BCA assay" } },
        { src: "Folders/assets/img/photos/rnd-biosafety-work.jpg", w: 1000, h: 625,
          alt: { id: "Tangan bersarung tangan bekerja dengan plate kultur dan tabung di dalam biosafety cabinet",
                 en: "Gloved hands working with culture plates and tubes inside a biosafety cabinet" },
          caption: { id: "Riset eksternal: kultur sel di biosafety cabinet", en: "External research: cell culture in the biosafety cabinet" } },
        { src: "Folders/assets/img/photos/rnd-media-bottles.jpg", w: 487, h: 304,
          alt: { id: "Empat botol medium bertutup putih dengan label tulisan tangan di atas meja",
                 en: "Four media bottles with white caps and handwritten labels on a bench" },
          caption: { id: "P&D: botol medium yang disiapkan", en: "P&D: prepared media bottles" } },
        { src: "Folders/assets/img/photos/prod-media-fill.jpg", w: 899, h: 562,
          alt: { id: "Nampan stainless berisi barisan jarum suntik yang disiapkan untuk validasi media fill",
                 en: "A stainless steel tray holding rows of syringes prepared for media fill validation" },
          caption: { id: "Produksi: nampan untuk validasi media fill", en: "Production: tray for media fill validation" } }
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
  /* Tautan BlogSpot: isi url (mis. "https://namablog.blogspot.com") agar tombol "Buka BlogSpot" muncul di halaman Blog. Kosong = disembunyikan. */
  blogLink: { url: "" },

  posts: [
    { id: "validasi-bpom", category: "molbio", date: "2026-07-20", minutes: 3, cover: "Folders/assets/img/photos/qv-validation-steps.png",
      title: { id: "Apa Artinya Memvalidasi Satu Metode Lab", en: "What It Takes to Validate One Lab Method" },
      excerpt: { id: "Satu metode butuh akurasi, presisi, LOD, dan worst condition. Dikali tiga ulangan, angkanya cepat membesar.",
                 en: "One method needs accuracy, precision, LOD, and a worst condition. Times three replicates, the numbers add up fast." },
      content: {
        id: ["Di rotasi Quality and Validation ProSTEM, saya ikut memvalidasi **10+ metode** yang dipakai QC dan Produksi untuk sertifikasi BPOM, total **≈132 run**. Satu metode tidak pernah selesai dalam satu kali jalan.",
             "Parameternya sama untuk setiap metode: akurasi, presisi (inter dan intra), limit of detection, worst condition, dan standard sample, umumnya dalam triplikat. Presisi inter diambil antar batch produksi, presisi intra dalam satu produksi.",
             "Contoh hitungannya: uji mikoplasma 3 sampel × 10 tes = **≈30 run**. Diferensiasi sel 5 tes × 3 sel punca × 3 pewarnaan (adiposit, kondrosit, osteosit) = **≈45 run**, dengan inkubasi **14 dan 21 hari**. Sitokin **≈36 run**, imunofenotipe CD34 **≈12 run**, dan BCA **≈6 run**.",
             "Worst condition menguji metode pada kondisi terburuknya, misalnya lama inkubasi dan jumlah sel yang rendah, supaya terlihat di titik mana metode mulai tidak andal. Angka dengan tanda ≈ adalah perkiraan dari jumlah tes dan replikat."],
        en: ["In the Quality and Validation rotation at ProSTEM I helped validate **10+ methods** used by QC and Production for BPOM certification, about **≈132 runs** in total. A single method is never finished in one run.",
             "The parameters are the same for every method: accuracy, precision (inter and intra), limit of detection, worst condition, and standard sample, usually in triplicate. Inter-precision comes from different production batches, intra-precision from within one production run.",
             "A few examples: the mycoplasma test is 3 samples × 10 tests = **≈30 runs**. Cell differentiation is 5 tests × 3 stem cell lines × 3 stains (adipocyte, chondrocyte, osteocyte) = **≈45 runs**, with incubation at **14 and 21 days**. Cytokine takes **≈36 runs**, CD34 immunophenotyping **≈12 runs**, and BCA **≈6 runs**.",
             "The worst condition tests a method at its hardest, for example at long incubation and low cell numbers, to show where it starts to become unreliable. Figures marked ≈ are estimates from the number of tests and replicates."] } },

    { id: "mendel-9331", category: "molbio", date: "2025-12-10", minutes: 3, cover: "Folders/assets/img/covers/mendel.svg",
      title: { id: "Rasio 9:3:3:1 di Praktikum Genetika", en: "The 9:3:3:1 Ratio in the Genetics Practical" },
      excerpt: { id: "Catatan satu semester sebagai koordinator asisten praktikum Genetika: materi, persilangan dihibrid, dan beban penilaian.",
                 en: "Notes from a semester as Genetics teaching assistant coordinator: the material, the dihybrid cross, and the grading load." },
      content: {
        id: ["Sebagai koordinator asisten praktikum Genetika (Jun – Des 2025), saya membimbing **5 mahasiswa** dan mengoordinasi **20 asisten**. Materinya: mitosis pada akar bawang, meiosis pada spermatogenesis, kromosom politen dari kelenjar ludah Drosophila, badan Barr, kariotipe, dan pigmen mata Drosophila yang dipisahkan dengan TLC.",
             "Pada bagian genetika populasi dan hukum Mendel, persilangan dihibrid mutan **mata putih × badan hitam** diharapkan menghasilkan rasio **9:3:3:1** sesuai hukum Mendel kedua. Kelompok yang saya bimbing memperoleh rasio tersebut.",
             "Beban penilaiannya **12 laporan** dan **12 kuis** per mahasiswa, ditambah ujian tengah dan akhir, total **≈130 penilaian**."],
        en: ["As the Genetics teaching assistant coordinator (Jun – Dec 2025) I mentored **5 students** and coordinated **20 assistants**. The material covered mitosis in onion root tips, meiosis in spermatogenesis, polytene chromosomes from Drosophila salivary glands, Barr bodies, karyotyping, and Drosophila eye pigments separated by TLC.",
             "In the population genetics and Mendel part, a dihybrid cross of **white-eye × black-body** mutants is expected to give the **9:3:3:1** ratio of Mendel's second law. The group I mentored obtained that ratio.",
             "The grading load was **12 reports** and **12 quizzes** per student, plus midterm and final exams, about **≈130 assessments** in total."] } },

    { id: "hulu-hilir", category: "molbio", date: "2026-11-28", minutes: 4, cover: "Folders/assets/img/photos/fermentation-growth.png",
      title: { id: "Dari Labu ke Fermentor, lalu ke Kolom", en: "From Flask to Fermentor, Then to the Column" },
      excerpt: { id: "Bioproses hulu dan hilir di Lab IDF: pertumbuhan OD600 di fermentor, kromatografi, UF/DF, dan A660.",
                 en: "Upstream and downstream bioprocessing at Lab IDF: OD600 growth in the fermentor, chromatography, UF/DF, and A660." },
      content: {
        id: ["Kursus bioengineering UI–Daewoong di Lab IDF dibagi dua: hulu dan hilir. Di hulu, kami menumbuhkan E. coli rekombinan (kasus FGF): menyiapkan dan mensterilkan medium, kultur skala labu, fermentor, pemanenan sel, lalu kontrol kualitas dengan SDS-PAGE. LB broth disiapkan di botol bertutup foil dan dibiarkan dulu pada suhu ruang untuk melihat apakah ada kontaminasi.",
             "Pertumbuhan dipantau lewat OD600. Pada data percobaan batch di fermentor, OD600 inokulum mencapai **1,86** pada jam ke-5, sedangkan kultur fermentor naik dari **0,31** menjadi **5,78** pada jam ke-17 pada suhu sekitar **37 °C**. Sampel diambil tiap jam sampai jam ke-5, lalu pada jam ke-17 dan 17,5, sehingga garis putus-putus di grafik adalah interval tanpa sampel, bukan pengukuran.",
             "Di hilir: column packing, kromatografi preparatif, kromatografi interaksi hidrofobik (HIC) dengan ÄKTA, dan RP-HPLC untuk kemurnian, dengan resin SP Sepharose dan butyl Sepharose. UF/DF dengan tangential flow filtration dipakai untuk menukar buffer; kami mengukur NWP kaset dan mengikuti konduktivitas sampai **5 diavolume** (volume awal **50 mL**).",
             "Sebagai in-process control, konsentrasi protein diukur dengan A660 karena metode ini toleran terhadap urea."],
        en: ["The UI–Daewoong bioengineering course at Lab IDF splits in two: upstream and downstream. Upstream, we grew recombinant E. coli (the FGF case): medium preparation and sterilisation, flask-scale culture, the fermentor, cell recovery, and SDS-PAGE quality control. LB broth was prepared in a foil-capped bottle and first left at room temperature to check for contamination.",
             "Growth was followed by OD600. In the trial data of a batch run in the fermentor, inoculum OD600 reached **1.86** at hour 5, while the fermentor culture rose from **0.31** to **5.78** at hour 17 at about **37 °C**. Samples were taken every hour up to hour 5, then at hours 17 and 17.5, so the dashed line on the graph marks an interval without samples, not a measurement.",
             "Downstream: column packing, preparative chromatography, hydrophobic interaction chromatography (HIC) on an ÄKTA, and RP-HPLC for purity, with SP Sepharose and butyl Sepharose resins. UF/DF by tangential flow filtration was used to exchange buffer; we measured the cassette NWP and followed conductivity up to **5 diavolumes** (starting volume **50 mL**).",
             "As an in-process control, protein concentration was measured by A660 because the method tolerates urea."] } },

    { id: "deseq2-ginjal", category: "compbio", date: "2025-06-18", minutes: 3, cover: "Folders/assets/img/covers/rnaseq.svg",
      title: { id: "Membaca Fibrosis Ginjal lewat DESeq2", en: "Reading Kidney Fibrosis Through DESeq2" },
      excerpt: { id: "Tujuh dataset, 47.729 gen, dan kenapa koreksi nilai p tidak bisa dilewati.",
                 en: "Seven datasets, 47,729 genes, and why p-value correction cannot be skipped." },
      content: {
        id: ["Proyek dari kursus RNA-seq with Bioconductor R di DataCamp (Mar – Jun 2025) ini membandingkan ginjal normal dan ginjal fibrosis pada **7 dataset** manusia dengan **47.729 gen**. Fokusnya pada ekspresi **SMOC2**, gen yang sudah lama dikaitkan dengan fibrosis.",
             "Alurnya memakai DESeq2 dengan shrinkage pada log2 fold change. Shrinkage penting karena gen dengan jumlah bacaan rendah bisa menghasilkan fold change besar yang sebenarnya hanya derau; tanpa itu, daftar teratas penuh gen yang hampir tidak terekspresi.",
             "Dengan puluhan ribu gen diuji sekaligus, sekitar **5%** akan lolos ambang p 0,05 hanya karena kebetulan. Karena itu koreksi Benjamini–Hochberg dipakai untuk menekan positif palsu sebelum menentukan gen yang naik dan turun."],
        en: ["This project from the RNA-seq with Bioconductor R course on DataCamp (Mar – Jun 2025) compared normal and fibrotic kidney across **7 human datasets** with **47,729 genes**. The focus was **SMOC2** expression, a gene long linked to fibrosis.",
             "The workflow used DESeq2 with shrinkage on the log2 fold change. Shrinkage matters because genes with low read counts can produce large fold changes that are really just noise; without it, the top of the list fills with barely expressed genes.",
             "With tens of thousands of genes tested at once, about **5%** will clear a p threshold of 0.05 by chance alone. That is why Benjamini–Hochberg correction is applied to limit false positives before calling genes up- or down-regulated."] } },

    { id: "modul-424", category: "compbio", date: "2026-03-15", minutes: 3, cover: "Folders/assets/img/covers/omicslite.svg",
      title: { id: "Menyusun Modul RNA-seq untuk 424 Peserta", en: "Writing an RNA-seq Module for 424 Participants" },
      excerpt: { id: "Modul RNA-seq dengan studi kasus virus dengue untuk program bioinformatika pemula: 424 peserta dari 61 kampus.",
                 en: "An RNA-seq module with a dengue virus case study for a beginner bioinformatics program: 424 participants from 61 campuses." },
      content: {
        id: ["Sebagai relawan Divisi Riset dan Kurikulum OmicsLite (Des 2025 – Mar 2026), saya ikut menyusun modul untuk Bioinformatics Research Starter Program angkatan pertama: **424 peserta** dari **54** kampus dalam negeri dan **7** kampus luar negeri. Topiknya transkriptomik dan ekspresi gen diferensial, dengan virus dengue sebagai studi kasus.",
             "Kontribusi saya: menyusun modul, terutama **Modul 3** bersama satu rekan, dan membantu modul lainnya. Keluaran divisi mencakup modul, video tutorial, tugas dan kuis di Google Classroom, serta versi belajar mandiri. Materi ringkas di GitHub (R) dipakai oleh **400+ peserta**.",
             "Survei sebelum dan sesudah pelatihan menunjukkan kenaikan proporsi peserta yang melaporkan dirinya paham, sampai **50%** dari seluruh peserta. Angka ini berdasarkan laporan diri, bukan tes."],
        en: ["As a volunteer in the OmicsLite Research and Curriculum Division (Dec 2025 – Mar 2026) I helped build modules for the first Bioinformatics Research Starter Program: **424 participants** from **54** domestic and **7** overseas campuses. The topic was transcriptomics and differential gene expression, with dengue virus as the case study.",
             "My contribution: building the modules, mainly **Module 3** with a partner, and assisting with the others. The division's output included modules, tutorial videos, assignments and quizzes on Google Classroom, and a self-paced version. The concise GitHub (R) materials were used by **400+ participants**.",
             "Surveys before and after the training showed a rise in the share of participants reporting that they understood the material, up to **50%** of all participants. The figure is self-reported, not tested."] } }
  ],

  contact: {
    /* Opsional: isi dengan URL endpoint (mis. Formspree) agar formulir mengirim langsung
       tanpa membuka aplikasi email. Kosongkan untuk memakai mailto. */
    endpoint: "",
    replyTime: { id: "Biasanya membalas dalam 1×24 jam pada hari kerja.",
                 en: "Usually replies within one working day." }
  }
};
