const now = Date.now();

export const sampleArticles = [
  {
    id: "demo-technology-1",
    category: "technology",
    title: "Yapay zeka destekli haber özetleri editoryal ekiplerin iş akışına giriyor",
    description:
      "Medya şirketleri, haberleri daha hızlı sınıflandırmak ve okuyucu ilgisine göre sunmak için yeni otomasyon araçlarını test ediyor.",
    source: "Demo Teknoloji",
    author: "Deniz Haber Ekibi",
    url: "https://newsapi.org/",
    imageUrl:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    publishedAt: new Date(now - 1000 * 60 * 25).toISOString()
  },
  {
    id: "demo-business-1",
    category: "business",
    title: "Piyasalarda teknoloji hisseleri ve enerji maliyetleri öne çıktı",
    description:
      "Analistler, küresel talep verileri ve şirket bilançolarının haftanın geri kalanında belirleyici olacağını belirtiyor.",
    source: "Demo Ekonomi",
    author: "Finans Masasi",
    url: "https://newsapi.org/",
    imageUrl:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80",
    publishedAt: new Date(now - 1000 * 60 * 80).toISOString()
  },
  {
    id: "demo-sports-1",
    category: "sports",
    title: "Haftanın kritik maçları öncesinde takımlardan son hazırlıklar",
    description:
      "Teknik ekipler, yoğun fikstür için rotasyon planlarını netleştirirken taraftar ilgisi de artıyor.",
    source: "Demo Spor",
    author: "Spor Servisi",
    url: "https://newsapi.org/",
    imageUrl:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80",
    publishedAt: new Date(now - 1000 * 60 * 130).toISOString()
  },
  {
    id: "demo-health-1",
    category: "health",
    title: "Dijital sağlık uygulamalarında kişisel veri güvenliği tartışılıyor",
    description:
      "Uzmanlar, kullanıcı onayı ve şeffaf veri politikalarının sağlık teknolojilerinde temel beklenti haline geldiğini söylüyor.",
    source: "Demo Sağlık",
    author: "Sağlık Editörü",
    url: "https://newsapi.org/",
    imageUrl:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=900&q=80",
    publishedAt: new Date(now - 1000 * 60 * 180).toISOString()
  },
  {
    id: "demo-science-1",
    category: "science",
    title: "Araştırmacılar iklim verilerini daha ayrıntılı modelleyen yeni bir yöntem duyurdu",
    description:
      "Yeni model, bölgesel tahminlerde hata payını azaltmayı ve afet hazırlık süreçlerini desteklemeyi hedefliyor.",
    source: "Demo Bilim",
    author: "Bilim Masasi",
    url: "https://newsapi.org/",
    imageUrl:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80",
    publishedAt: new Date(now - 1000 * 60 * 240).toISOString()
  },
  {
    id: "demo-entertainment-1",
    category: "entertainment",
    title: "Dijital platformlar yaz sezonu için yeni yerli yapımlarını açıkladı",
    description:
      "Platformlar, komedi ve belgesel türlerinde farklı izleyici gruplarına hitap eden projelere ağırlık veriyor.",
    source: "Demo Kültür",
    author: "Kültür Sanat",
    url: "https://newsapi.org/",
    imageUrl:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80",
    publishedAt: new Date(now - 1000 * 60 * 320).toISOString()
  }
];
