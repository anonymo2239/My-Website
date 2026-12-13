// =====================================================================
//  Turkish version of the site content (TR/EN button).
//  Only the texts live here; images, links and order come from data.js.
//  projects: matched by id. experience / stats / moments / achievements /
//  skills: matched by position (same order as data.js).
// =====================================================================

window.SITE_TR = {
  title: "Makine öğrenmesini canlıya alan Data Scientist",
  location: "Türkiye · uzaktan çalışmaya açık",
  intro: {
    all: "Veriyi çeken SQL sorgusundan canlıda çalışan modele kadar, makine öğrenmesi ve LLM sistemlerini uçtan uca geliştiriyorum. Türk Hava Yolları'nda analitik ve yapay zekâ çözümleri üzerine deneyim edindim. PNC'nin kurucu ortağıyım.",
    ds: "Operasyonel veriyi insanların gerçekten kullandığı modellere dönüştüren bir data scientist. Turkish Technic'te her gün kullanılan NLP ve tahminleme modellerini canlıya aldım, arıza tahmini için ML, zaman serisi ve sağkalım modellerini karşılaştırdım, KOU Rover ile TEKNOFEST'te Türkiye birincisi oldum.",
    ai: "Canlıya çıkan LLM ve derin öğrenme sistemleri kuran bir AI mühendisi: Turkish Airlines Technology'de canlıda çalışan NLP sınıflandırıcısı, STM'de LLM tabanlı bilgi grafiği chatbot'u, agentic RAG sesli asistan ve 1.000'den fazla çalışanın izlediği yapay zekâ ile üretilmiş eğitimler. PNC Channel ve PNC Craft'ın kurucu ortağı.",
    de: "Özünde data engineer: Turkish Airlines Technology'de canlıdaki ML'in arkasındaki veri ambarı SQL'ini yazdım, AWS S3'ten veri çektim, Docker üzerinde Kafka, Spark, Delta Lake ve MLflow ile uçtan uca streaming pipeline'lar kurdum. KOU Rover ile TEKNOFEST Türkiye birincisi."
  },

  stats: [
    { l: "üzerinde çalıştığım, Turkish Technic'te canlıda olan ve her gün kullanılan ML sistemi" },
    { l: "havayolu çalışanı, yapay zekâ ile ürettiğim Sorumlu Yapay Zekâ eğitimini izledi" },
    { suf: ".", l: "TEKNOFEST'te KOU Rover otonom aracıyla Türkiye birinciliği" },
    { suf: "B+", l: "izlenme, birlikte yönettiğim YouTube kanalı PNC Channel'da" },
    { l: "kurum geneline yönelik, hazırladığım yapay zekâ konulu eğitim programı" },
    { l: "proje bu sayfada, canlıdaki ML'den robotiğe ve mobile kadar" }
  ],

  experience: [
    {
      when: "Eki 2026 – günümüz",
      title: "Operasyon ve Dijital Çözümler Personeli",
      org: "Arda Gıda · Gıda toptancılığı",
      bullets: [
        "Satış ve stoktan gün sonu mutabakatına kadar günlük toptan satış operasyonlarını ve muhasebeyi yürütüyorum.",
        "Yapay zekâ destekli, çok ajanlı (multi-agent) geliştirme ile orta ölçekli bir şirket içi uygulama tasarlayıp geliştirdim; şirket bilgisayarlarında çalışıyor ve muhasebe çıktıları üzerinden gün sonu mutabakatını otomatikleştiriyor.",
        "Online ürün kataloğunu düzenleyip dijitalleştirdim."
      ]
    },
    {
      when: "Ağu 2025 – Eki 2026",
      title: "Data Scientist",
      org: "Turkish Airlines Technology",
      where: "İstanbul",
      bullets: [
        "Teknik Bakım Analitik Çözümler biriminde Turkish Technic için uçtan uca veri bilimi: veri çekme (SQL / DWH, AWS S3), keşifsel veri analizi, modelleme, canlıya alma ve izleme.",
        "Airbus ve Boeing filolarında arıza kodu (ATA chapter & section) sınıflandırıcısını eğitip canlıya aldım, %92'ye varan doğruluk. Zamanlanmış bir pipeline ile canlıda çalışıyor.",
        "Canlıda olan parça alım / satım tahminleme sistemi Turna Projesi'ne iki-üç ay katkı verdim.",
        "Modellemenin ötesinde: 1.000'den fazla çalışanın izlediği, yapay zekâ ile üretilmiş Sorumlu Yapay Zekâ ve AB Yapay Zekâ Yasası eğitimlerini hazırladım, üst yönetim için bir yapay zekâ bültenini başlatıp yürüttüm."
      ]
    },
    {
      when: "Tem 2025 – Ağu 2025",
      title: "Veri Bilimi Stajyeri",
      org: "STM Savunma Teknolojileri Mühendislik",
      bullets: [
        "Biyografik verileri çıkarmak ve analiz etmek için LLM tabanlı pipeline: varlık ismi tanıma (NER), ilişki çıkarımı ve vektör gömmeleri.",
        "Kişileri ve ilişkileri Neo4j'de modelledim ve bilgi grafiğini doğal dille sorgulayan bir chatbot arayüzü geliştirdim."
      ]
    },
    {
      when: "Eyl 2023 – Eyl 2024",
      title: "Yazılım Geliştirici",
      org: "KOU Rover · Kocaeli Üniversitesi",
      bullets: [
        "Takımın 3. nesil otonom AGV'si üzerinde Python, PyQt arayüz tasarımı, veri analizi ve ROS 2.",
        "Takım, TEKNOFEST Sanayide Dijital Teknolojiler yarışmasında Türkiye birincisi oldu."
      ]
    }
  ],

  projects: {
    rai: {
      pill: "1.000+ izleyici",
      title: "Sorumlu Yapay Zekâ Eğitim Videosu",
      problem: "Şirket geneline yönelik Sorumlu Yapay Zekâ eğitiminin, video ekibi ve prodüksiyon bütçesi olmadan çok geniş bir kitleye ulaşması gerekiyordu.",
      did: "Fikirden teslime kadar sahiplendim: GPT ile senaryo, HeyGen ile sunucu videosu, Gamma ve Midjourney ile görseller, Suno ile müzik. Ardından tüm parçaları video düzenleme programlarında bizzat kendim kurgulayarak bitmiş eğitim filmine dönüştürdüm. Akışı başka konularda da tekrarlanabilecek şekilde tasarladım.",
      outcome: "1.000'den fazla çalışan izledi. Kullanılan iş akışı Turkish Technology'nin resmi kanalında yazı olarak paylaşıldı.",
      tags: ["Üretken YZ", "Prompt mühendisliği", "HeyGen", "Gamma", "Suno", "İş akışı tasarımı"],
      links: [{ t: "Yazıyı oku", u: "https://www.linkedin.com/pulse/how-we-created-complete-training-video-using-ai-turkishtechnology-7ktve/" }]
    },
    euai: {
      title: "Yapay Zekâ Okuryazarlığı Eğitim Serisi (AB YZ Yasası)",
      problem: "Farklı çalışan gruplarının yapay zekâ riskleri, insan gözetimi ve AB Yapay Zekâ Yasası'ndaki yasal yükümlülükler konusunda farklı derinlikte bilgiye ihtiyacı vardı.",
      did: "Kurumun istediği üç ayrı kitle için (yer personeli, yöneticiler ve uzman bir birim) her birine bir tane olmak üzere yapay zekâ ile üç eğitim videosu ürettim. Konular: insan gözetimi, halüsinasyon ve hesap verebilirlik, veri varlıkları, kullanıcı (deployer) sorumlulukları, onaylı araçlar, güvenlik ve daha fazlası.",
      outcome: "Sorumlu Yapay Zekâ programıyla aynı ölçekte atanmış eğitim olarak yayına alındı.",
      tags: ["YZ yönetişimi", "AB YZ Yasası", "Üretken YZ video", "Öğretim tasarımı"]
    },
    pnc: {
      pill: "350B+ izlenme",
      org: "Kurucu ortak",
      plabel: "Neden",
      problem: "Çözülecek bir problem yoktu, tamamen sevdiğim için. Mühendisliği ve oyunları seviyorum, kanalı bunu paylaşmak için açtık.",
      did: "Kanalı birlikte kurdum ve yönetiyorum: fikir, senaryo, kurgu, kapak görselleri ve büyüme.",
      outcome: "Toplamda 350 binden fazla izlenme; şimdi PNC Craft'ın da çıkış noktası.",
      tags: ["İçerik", "Video", "Kitle oluşturma"]
    },
    ata: {
      title: "ATA Chapter & Section Tahminleme",
      org: "Turkish Airlines Technology · Turkish Technic için",
      badge: "CANLIDA",
      problem: "Bakım arızaları serbest metin olarak yazılıyor, ardından elle ATA chapter ve section kodu veriliyor. Elle kodlama yavaş ve hataya açık; yanlış kod işi yanlış ekibe gönderiyor ve uçağın yerde kalma süresini uzatıyor.",
      did: "Arıza açıklamasından ATA chapter ve section'ı tahmin eden çok sınıflı metin sınıflandırma. Airbus ve Boeing filolarında ~6 milyon geçmiş kayıt üzerinde altı model eğittik. Zincirin tamamında çalıştım: SQL ile veri ambarından veri çekme, metin temizleme, model eğitimi ve seçimi, değerlendirme ve periyodik trend raporlarıyla cron ile zamanlanmış bir tahmin akışı olarak canlıya alma.",
      outcome: "%92'ye varan doğruluk. Canlıda ve her gün aktif olarak kullanılıyor.",
      tags: ["NLP", "Metin sınıflandırma", "Scikit-learn", "SQL / DWH", "Docker", "cron", "Linux"]
    },
    turna: {
      title: "Turna Projesi: Parça Talep Tahmini",
      org: "Turkish Airlines Technology · Turkish Technic için",
      badge: "CANLIDA",
      problem: "Uçak parçalarının talepten önce alınıp satılması gerekiyor. Fazla sipariş sermayeyi bağlıyor, eksik sipariş uçağı yerde bırakıyor.",
      did: "Sistemi besleyen veri ambarı sorgularını yazdım, tahmin modelleri için ön işleme ve öznitelikler üzerinde çalıştım.",
      outcome: "Canlıda; bir Turkish Technic ekibi stok kararları için kullanıyor.",
      tags: ["Zaman serisi tahmini", "SQL / DWH", "Pandas", "Öznitelik mühendisliği"]
    },
    arda: {
      pill: "Her gün kullanılıyor",
      title: "Gün Sonu Mutabakat Uygulaması",
      org: "Arda Gıda · çok ajanlı yapay zekâ akışıyla geliştirildi",
      problem: "Her akşam üç plasiyerin o günkü satış ve tahsilatlarını muhasebe kayıtları ve müşteri bakiyeleriyle kâğıt form üzerinde elle karşılaştırmak gerekiyordu. Bu iş uzun sürüyordu ve hatalar gözden kaçabiliyordu.",
      did: "Muhasebe programının Excel çıktılarını okuyan, işletmenin nakit / tahsilat / veresiye kurallarını uygulayan (elle doldurulan formla satır satır karşılaştırılarak doğrulandı), aynı A4 formu yazdıran ve her günü giriş ve satır bazlı güvenlikle Supabase'de arşivleyen küçük bir yerel uygulama. Yapay zekâ kodlama ajanlarını yönlendirerek geliştirildi; kurallar, veri kontrolleri ve testler bendeydi.",
      outcome: "Kâğıt üzerindeki rutinin yerini aldı.",
      tags: ["Çok ajanlı YZ geliştirme", "JavaScript", "Supabase / Postgres", "Excel ETL", "Apps Script"]
    },
    bulletin: {
      pill: "3 ay yürüttüm",
      title: "Üst Yönetim İçin Yapay Zekâ Bülteni",
      org: "Türk Hava Yolları",
      problem: "Yönetimin, yapay zekâda neler olduğunu ve bunun bir havayolu için ne anlama geldiğini hızlı ve güvenilir şekilde takip etmesi gerekiyordu.",
      did: "Model duyurularını, sektördeki gelişmeleri ve bunların havayolu için etkilerini ele alan, düzenli yayımlanan bir yönetici bülteni oluşturup hazırladım.",
      outcome: "Yaklaşık üç ay yürüttüm, ayrılırken bir çalışma arkadaşıma devrettim.",
      tags: ["YZ araştırması", "Yönetici iletişimi"]
    },
    ife: {
      pill: "Birime sunuldu",
      title: "IFE Koltuk Arızası Tahmini",
      org: "Turkish Airlines Technology · Turkish Technic için",
      problem: "Uçak içi eğlence (IFE) üniteleri koltuk koltuk arızalanıyor. Arızalar, planlı bakımlarda giderilebilecek kadar erken tahmin edilebilir mi?",
      did: "Veriyi AWS S3'ten çekip ön işledim, ardından baştan tek bir yönteme bağlanmak yerine birkaç model ailesini karşılaştırdım (gözetimli ML, zaman serisi, sağkalım / olaya kadar geçen süre analizi).",
      outcome: "Avantajlar, dezavantajlar ve sonuçlar Turkish Technic iş birimine sunuldu.",
      tags: ["Sağkalım analizi", "Zaman serisi", "AWS S3", "Scikit-learn"]
    },
    stm: {
      pill: "Çalışan prototip",
      title: "Biyografik Bilgi Grafiği ve Chatbot",
      org: "STM Savunma Teknolojileri Mühendislik",
      problem: "Büyük hacimli yapılandırılmamış biyografik metinler, sorgulanamayan varlıklar ve ilişkiler barındırıyor.",
      did: "Uçtan uca LLM bilgi çıkarım pipeline'ı: NER ve ilişki çıkarımı, arama için vektör gömmeleri, Neo4j'de varlıklar ve ilişkiler, üstünde de grafiği doğal dille sorgulamak için bir chatbot.",
      outcome: "Staj sonunda çalışan bir prototip olarak teslim edildi.",
      tags: ["LLM", "NER", "İlişki çıkarımı", "Gömmeler", "Neo4j", "RAG"]
    },
    rover: {
      title: "Otonom AGV · KOU Rover",
      org: "Kocaeli Üniversitesi · TEKNOFEST",
      badge: "TÜRKİYE BİRİNCİSİ",
      problem: "Zorlu fabrika koşullarında yükü noktadan noktaya taşıyan, operatöre yönelik bir kontrol katmanı olan otonom bir araç geliştirmek.",
      did: "Yazılım ekibi: Python, ROS 2, ROS 2 veri aktarımlı PyQt 6 kontrol ve izleme arayüzü, veri analizi ve takım için teknik bir rehber.",
      outcome: "TEKNOFEST Sanayide Dijital Teknolojiler yarışmasında birincilik.",
      tags: ["ROS 2", "PyQt 6", "Python", "Robotik"],
      links: [{ t: "Arayüz + rehber", u: "https://github.com/anonymo2239/Designing-an-Interface-with-PYQT-6-and-Data-Transfer-with-ROS-2" }]
    },
    thesis: {
      pill: "Bitirme tezi, 2026",
      title: "Çevresel Ses Sınıflandırma",
      org: "Lisans tezi · Kocaeli Üniversitesi · 3 kişilik ekip",
      problem: "Çevresel sesleri en iyi hangi model ailesi sınıflandırıyor ve veri artırma bu cevabı nasıl değiştiriyor?",
      did: "ESC-50 üzerinde ResNet tabanlı bir CNN'i Transformer modelleri (AST, ViT) ve eğitim gerektirmeyen AST + kNN yaklaşımıyla karşılaştırdık; her birini dört veri artırma stratejisiyle (SpecAugment, zaman/perde kaydırma, gürültü ekleme, mixup) ve Optuna ile hiperparametre aramasıyla denedik.",
      outcome: "ResNet CNN, dört veri artırma yönteminin üçünde %94–97 test doğruluğuna ulaştı ve bu veri setinde Transformer'ların açıkça önüne geçti. Bu bulguları tezimizde raporladık.",
      tags: ["PyTorch", "Ses / spektrogram", "CNN", "Transformer", "Optuna"]
    },
    pnccraft: {
      pill: "Yeni başlıyor",
      org: "Kurucu ortak",
      problem: "Kanalın kitlesini fiziksel bir ürün serisine dönüştürmek.",
      did: "CAD ile işlevsel ürünler tasarlayıp 3D baskıyla üretiyoruz (düzenleyiciler, konsol standları, LEGO uyumlu saksı ve çekmeceler); STEP dosyalarından çok malzemeli baskılara kadar.",
      outcome: "Lansman aşamasında.",
      tags: ["3D baskı", "CAD", "Ürün"]
    },
    ragvoice: {
      title: "Agentic RAG Sesli Satış Asistanı",
      org: "Kişisel proje",
      problem: "Ürün kataloğunu prompt'a doldurmadan, ayrıntılı ürün sorularını gerçek zamanlı ve sesli yanıtlayan bir \"yapay zekâ çalışanı\".",
      did: "Canlı konuşmayı ElevenLabs yönetiyor ve bir n8n iş akışını araç (tool) olarak çağırıyor. n8n, Supabase / pgvector bilgi tabanı üzerinde bir RAG ajanı (Gemini) çalıştırıyor; bilgi tabanını ayrı bir veri alma akışı besliyor (Google Sheet → parçalama → OpenAI gömmeleri).",
      outcome: "Temiz bir araç çağırma mimarisine sahip, düşük gecikmeli sesli asistan.",
      tags: ["RAG", "Ajanlar", "ElevenLabs", "n8n", "pgvector", "Gemini"]
    },
    climate: {
      title: "Günlük İklim Büyük Veri Pipeline'ı",
      org: "Büyük Veri Analizi dersi",
      problem: "Büyük veri yığınının her katmanını gerçek hacimde denemek: 1.234 istasyondan 27,6 milyon günlük ölçüm (1750–2023).",
      did: "Kafka producer → Spark Structured Streaming → Delta Lake Bronze / Silver / Gold, öznitelik mühendisliği, MLflow ile takip edilen beş Spark MLlib modeli ve 5 sekmeli bir Streamlit paneli. Her şey tek bir docker-compose ile ayağa kalkıyor.",
      outcome: "Teknik raporuyla birlikte tamamen tekrarlanabilir uçtan uca pipeline.",
      tags: ["Kafka", "Spark", "Delta Lake", "MLflow", "Streamlit", "Docker"]
    },
    multizoo: {
      pill: "%99,6 test doğruluğu",
      title: "MultiZoo Hayvan Sınıflandırıcı",
      org: "Kişisel proje",
      problem: "Teknik olmayan kullanıcılar için 90'dan fazla hayvan sınıfında ince ayrımlı görüntü sınıflandırma.",
      did: "DeiT-Base ve SwinV2-Tiny modellerini özel bir PyTorch veri artırma hattıyla ince ayarladım; modeller arasında geçiş, ilk 3 tahmin ve metrik görüntüleyici sunan bir Tkinter arayüzüne yerleştirdim. Tamamen çevrimdışı çalışıyor.",
      outcome: "%99,6 test doğruluğu (precision / recall / F1 ≈ %99,6).",
      tags: ["PyTorch", "Hugging Face", "Vision Transformer", "Tkinter"]
    },
    anon: {
      title: "Güvenli Belge Anonimleştirme Sistemi",
      org: "Yazılım Laboratuvarı",
      problem: "Kör hakemlik süreci, PDF'teki isimler, e-postalar, kurum bilgileri ve fotoğraflar yüzünden kimliği açığa çıkarıyor.",
      did: "Yazarlar, editörler ve hakemler için Django platformu. spaCy NER isimleri, e-postaları ve kurum bilgilerini kaldırıyor, OpenCV yüzleri bulanıklaştırıyor, hassas veriler AES ile şifreleniyor.",
      outcome: "Uçtan uca çalışan bir hakemlik akışı.",
      tags: ["NLP", "spaCy", "OpenCV", "Django", "AES"]
    },
    kaggle: {
      pill: "%87,33 doğruluk",
      title: "Kredi Onay Tahmini (Kaggle)",
      org: "Kaggle yarışması",
      problem: "Başvuru sahibi verilerinden kredi onayını tahmin etmek.",
      did: "NumPy, Pandas, scikit-learn ve XGBoost ile öznitelik mühendisliği ve gradient boosting.",
      outcome: "%87,33 doğruluk.",
      tags: ["XGBoost", "Scikit-learn", "Pandas"]
    },
    domain: {
      title: "Domain Toplayıcı",
      org: "Kişisel proje",
      problem: "Satın almaya değer süresi dolmuş alan adlarını bulmak saatlerce elle tarama gerektiriyor.",
      did: "Süresi dolmuş alan adlarını toplayıp metriklere ve piyasa verilerine göre filtreleyen, tahmini değeri 150 doların üstünde olanları ayıran bir Selenium kazıyıcı.",
      outcome: "Elle yapılan bir araştırma rutinini otomatikleştirdi.",
      tags: ["Python", "Selenium", "Web kazıma"]
    },
    wordmania: {
      title: "WordMania: Gerçek Zamanlı Çok Oyunculu Kelime Oyunu",
      org: "Yazılım Laboratuvarı II",
      problem: "Canlı çok oyunculu, tuzaklı ve güçlendiricili Türkçe bir kelime tahtası oyunu.",
      did: "Flutter + Firebase ile gerçek zamanlı oyun: çarpanlı 15×15 tahta, gizli mayınlar ve bonuslar, Türkçe sözlük doğrulaması, farklı süre modları ve oyuncu istatistikleri.",
      outcome: "Oynanabilir, çok platformlu bir mobil oyun.",
      tags: ["Flutter", "Firebase", "Gerçek zamanlı"]
    },
    stock: {
      title: "Stok Yönetimi Web Uygulaması",
      org: "Programlama Laboratuvarı",
      problem: "Stokları, siparişleri ve müşteri taleplerini adil bir önceliklendirmeyle yönetmek.",
      did: "Öncelik puanına dayalı, thread'li sipariş işleme, yönetici loglama ve stok görselleştirmeleri içeren Django + MSSQL uygulaması.",
      outcome: "Çalışan yönetici ve müşteri panelleri.",
      tags: ["Django", "MSSQL", "Eşzamanlılık"]
    },
    recipe: {
      title: "SQL Maliyet Analizli Tarif Rehberi",
      org: "Programlama Laboratuvarı · 2 kişilik ekip",
      problem: "Tarifler, malzemeler ve stoklar; porsiyon başına maliyet otomatik hesaplanıyor.",
      did: "Normalize edilmiş şema, malzeme stok takibi ve SQL tabanlı maliyet hesabıyla C# WinForms + MSSQL.",
      outcome: "Tam CRUD ve maliyet raporları sunan masaüstü uygulaması.",
      tags: ["C#", "MSSQL", "SQL"]
    }
  },

  moments: [
    { t: "Turkish Airlines Technology", s: "Data Scientist, 2025–2026" },
    { t: "Şampiyonluk turu", s: "" },
    { t: "TEKNOFEST birinciliği", s: "KOU Rover takımıyla" },
    { t: "AGV ve kupa", s: "3. nesil otonom AGV" },
    { t: "Google DevFest 2023", s: "Üretken yapay zekâ konuşmaları" },
    { t: "Data Camp", s: "Boğaziçi Üniversitesi" },
    { t: "Teknik gezi", s: "BMW Welt ve Müzesi, Münih" }
  ],

  achievements: [
    { t: "TEKNOFEST Sanayide Dijital Teknolojiler, Türkiye birinciliği", s: "KOU Rover, otonom AGV" },
    { t: "Turkish Technic'te canlıda çalışan ML", s: "ATA arıza kodu sınıflandırıcısı, canlıda ve her gün kullanılıyor" },
    { t: "1.000'den fazla çalışanın izlediği, yapay zekâ ile üretilmiş eğitim", s: "Sorumlu Yapay Zekâ ve AB Yapay Zekâ Yasası programları" },
    { t: "İş akışım Turkish Technology tarafından yazı olarak yayımlandı", s: "How we created a complete training video using AI" },
    { t: "Kaggle sertifikaları", s: "Intro to Machine Learning · Intro to Deep Learning · Pandas" }
  ],

  skills: [
    { g: "Makine Öğrenmesi", items: ["PyTorch", "Scikit-learn", "XGBoost", "Hugging Face", "Pandas", "NumPy", "Optuna", "OpenCV", "CNN / ViT / AST", "Zaman serisi analizi", "Sağkalım analizi", "A/B testi"] },
    { g: "Yapay Zekâ ve LLM Mühendisliği", items: ["LLM", "RAG", "Ajanlar ve araç çağırma", "Prompt mühendisliği", "Varlık ismi tanıma (NER)", "İlişki çıkarımı", "Vektör gömmeleri", "Bilgi grafikleri", "Çok ajanlı kodlama akışları", "n8n", "ElevenLabs"] },
    { g: "Veri ve Büyük Veri", items: ["SQL", "MSSQL", "Veri ambarı (DWH)", "Apache Spark", "Kafka", "Delta Lake", "Hadoop", "Neo4j", "MongoDB", "Supabase / Postgres", "AWS S3"] },
    { g: "Canlı Ortam ve MLOps", items: ["Docker", "Docker Compose", "MLflow", "Git", "Linux", "Zamanlanmış pipeline'lar (cron, n8n)"] },
    { g: "Programlama", items: ["Python", "C#", "SQL", "Django", "Flutter", "PyQt", "ROS 2", "Web kazıma (Selenium, Scrapy)"] },
    { g: "Görselleştirme" }
  ],

  education: {
    degree: "Bilgisayar Mühendisliği Lisans",
    school: "Kocaeli Üniversitesi",
    note: "Tez: Derin Öğrenme ile Çevresel Ses Sınıflandırma. Alınan dersler arasında Yapay Zekâ, Büyük Veri Analizi, Pekiştirmeli Öğrenme, Veri Madenciliği, İstatistik ve Görüntü İşleme var."
  },

  languages: ["Türkçe: ana dil", "İngilizce: profesyonel çalışma yetkinliği"]
};
