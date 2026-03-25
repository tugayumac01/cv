export type Lang = "en" | "tr";

export const navLabels: Record<Lang, Record<string, string>> = {
  en: {
    home: "Home",
    about: "About",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects",
    education: "Education",
    contact: "Contact",
  },
  tr: {
    home: "Ana Sayfa",
    about: "Hakkımda",
    skills: "Yetenekler",
    experience: "Deneyim",
    projects: "Projeler",
    education: "Eğitim",
    contact: "İletişim",
  },
};

export const t = {
  en: {
    hero: {
      availability: "Available for freelance projects",
      profileCard: "Developer Profile",
      active: "Active",
      ctaProjects: "View Projects",
      ctaContact: "Contact Me",
      ctaDownloadCv: "Download CV",
      title: "Full-Stack Developer | Laravel & Web Systems",
      summary:
        "Self-driven Full-Stack Developer with 5+ years of hands-on experience delivering production-ready web applications, backend systems, and automation solutions.",
      description:
        "I build robust Laravel-powered products and end-to-end web systems with a backend-first mindset, clean architecture, and strong delivery ownership.",
    },
    about: {
      eyebrow: "About",
      title: "Engineering Mindset with Delivery Focus",
      description:
        "I approach software as a long-term system, not a one-time implementation. The goal is to ship stable solutions that remain maintainable as requirements evolve.",
      strengths: [
        {
          title: "Backend-Centered Engineering",
          description:
            "Designing clean, scalable system structures where data integrity and reliability come first.",
        },
        {
          title: "End-to-End Product Delivery",
          description:
            "From discovery and development to deployment and iteration, with full ownership across lifecycle.",
        },
        {
          title: "Real Project Execution",
          description: "Building practical software for business needs, not demo-only concepts.",
        },
        {
          title: "Continuous Technical Growth",
          description:
            "Consistently expanding capabilities and adapting to new requirements and tools.",
        },
      ],
      stats: [
        {
          value: "5+",
          label: "Years Learning & Building",
          detail: "Consistent hands-on development across freelance and self-initiated work.",
        },
        {
          value: "2018+",
          label: "Freelance Experience",
          detail: "Delivered projects independently from planning to deployment.",
        },
        {
          value: "Multi",
          label: "Real-World Projects",
          detail: "Business websites, web platforms, automation tools, and custom systems.",
        },
        {
          value: "Core",
          label: "Backend / Full-Stack Focus",
          detail: "Architecture, data flow, integrations, and reliable production behavior.",
        },
      ],
    },
    skills: {
      eyebrow: "Skills",
      title: "Technical Stack and Core Strengths",
      description:
        "A balanced toolkit with strong backend depth, practical frontend capability, and production system awareness.",
      coreTitle: "Core Skills",
      additionalTitle: "Additional Skills",
      groupTitles: {
        Backend: "Backend",
        Frontend: "Frontend",
        Database: "Database",
        "DevOps / Systems": "DevOps / Systems",
        "Tools / Engineering Mindset": "Tools / Engineering Mindset",
      },
    },
    experience: {
      eyebrow: "Experience",
      title: "Independent Delivery Across the Full Stack",
      description:
        "A continuous freelance track focused on solving real operational and commercial needs through software.",
      timeline: "Professional Timeline",
      role: "Freelance Full-Stack Developer",
      period: "2018 - Present",
      highlights: [
        "Delivered multiple business-critical web applications with Laravel and custom backend architecture.",
        "Built tailored e-commerce solutions for product management, sales workflows, and operational efficiency.",
        "Developed automation and tracking systems to reduce manual processes and improve data visibility.",
        "Managed production deployment pipelines with Linux, Nginx, and MySQL in real hosting environments.",
        "Owned full delivery lifecycle from requirements to launch, maintenance, and iterative improvements.",
      ],
    },
    projects: {
      eyebrow: "Projects",
      title: "Selected Work and Solution Types",
      description:
        "A portfolio of practical systems built for business outcomes, process efficiency, and long-term usability.",
      resultLabel: "Result / Value",
      moreLabel: "More",
      deliveredProjects: "Delivered Projects",
      moreDescription:
        "A strong delivery record across freelance projects, custom systems, and business-focused web solutions.",
      moreStats: {
        years: "Years Active",
        focus: "Backend Focus",
      },
    },
    education: {
      eyebrow: "Education",
      title: "Academic Background",
      description:
        "Formal computer science foundation combined with continuous self-driven practical development.",
      timeline: "University Timeline",
      languages: "Languages",
      langLevels: {
        Turkish: "Native",
        English: "Intermediate",
      },
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's Build Something Valuable",
      description:
        "Open to freelance collaborations, remote roles, and product-focused engineering opportunities where reliable execution and technical depth matter.",
      labels: {
        email: "Email",
        phone: "Phone",
        github: "GitHub",
      },
      endText:
        "Available for freelance engagements, remote collaborations, and long-term product development projects.",
      cvButton: "Download CV",
      form: {
        title: "Start a Conversation",
        name: "Your Name",
        email: "Your Email",
        message: "Project Details",
        submit: "Send Message",
        sending: "Sending...",
        success: "Message sent successfully.",
        error: "Could not send the message. Please try email directly.",
      },
    },
    footer: {
      rights: "All rights reserved.",
    },
  },
  tr: {
    hero: {
      availability: "Freelance projelere açık",
      profileCard: "Geliştirici Profili",
      active: "Aktif",
      ctaProjects: "Projeleri Gör",
      ctaContact: "İletişime Geç",
      ctaDownloadCv: "CV İndir",
      title: "Full-Stack Geliştirici | Laravel ve Web Sistemleri",
      summary:
        "5+ yıllık uygulamalı deneyime sahip, üretim ortamına uygun web uygulamaları, backend sistemleri ve otomasyon çözümleri geliştiren, öz disiplinli bir Full-Stack geliştirici.",
      description:
        "Backend odaklı yaklaşım, temiz mimari ve güçlü teslim sahipliği ile Laravel tabanlı ürünler ve uçtan uca web sistemleri geliştiriyorum.",
    },
    about: {
      eyebrow: "Hakkımda",
      title: "Teslimat Odaklı Mühendislik Yaklaşımı",
      description:
        "Yazılımı tek seferlik bir geliştirme değil, uzun ömürlü bir sistem olarak ele alıyorum. Hedefim, değişen ihtiyaçlarda da sürdürülebilir kalan stabil çözümler üretmek.",
      strengths: [
        {
          title: "Backend Merkezli Mühendislik",
          description: "Veri bütünlüğü ve güvenilirliği önceliklendiren, ölçeklenebilir sistemler tasarlıyorum.",
        },
        {
          title: "Uçtan Uca Ürün Teslimi",
          description: "Keşif, geliştirme, yayınlama ve iyileştirme süreçlerini tam sahiplikle yürütüyorum.",
        },
        {
          title: "Gerçek Proje Deneyimi",
          description: "Demo odaklı değil, iş ihtiyaçlarına doğrudan karşılık veren çözümler geliştiriyorum.",
        },
        {
          title: "Sürekli Teknik Gelişim",
          description: "Yeni gereksinimlere ve teknolojilere düzenli şekilde adapte oluyorum.",
        },
      ],
      stats: [
        {
          value: "5+",
          label: "Yıl Öğrenme ve Geliştirme",
          detail: "Freelance ve bireysel projelerde kesintisiz uygulamalı geliştirme deneyimi.",
        },
        {
          value: "2018+",
          label: "Freelance Deneyim",
          detail: "Planlamadan yayına kadar projeleri bağımsız şekilde teslim etme.",
        },
        {
          value: "Çoklu",
          label: "Gerçek Projeler",
          detail: "Kurumsal web siteleri, web platformları, otomasyon araçları ve özel sistemler.",
        },
        {
          value: "Odak",
          label: "Backend / Full-Stack",
          detail: "Mimari, veri akışı, entegrasyon ve üretim güvenilirliği.",
        },
      ],
    },
    skills: {
      eyebrow: "Yetenekler",
      title: "Teknik Altyapı ve Ana Güçlü Yönler",
      description:
        "Güçlü backend derinliği, pratik frontend yetkinliği ve üretim sistemi farkındalığına sahip dengeli bir teknoloji seti.",
      coreTitle: "Temel Yetkinlikler",
      additionalTitle: "Ek Yetenekler",
      groupTitles: {
        Backend: "Backend",
        Frontend: "Frontend",
        Database: "Veritabanı",
        "DevOps / Systems": "DevOps / Sistemler",
        "Tools / Engineering Mindset": "Araçlar / Mühendislik Yaklaşımı",
      },
    },
    experience: {
      eyebrow: "Deneyim",
      title: "Full-Stack Uçtan Uca Teslimat",
      description:
        "Gerçek operasyonel ve ticari ihtiyaçları yazılımla çözen sürekli freelance çalışma geçmişi.",
      timeline: "Profesyonel Zaman Çizelgesi",
      role: "Freelance Full-Stack Geliştirici",
      period: "2018 - Günümüz",
      highlights: [
        "Laravel ve özel backend mimarileri ile iş kritik web uygulamaları geliştirdim.",
        "Ürün yönetimi, sipariş akışı ve operasyon verimliliği için özelleştirilmiş e-ticaret çözümleri ürettim.",
        "Manuel süreçleri azaltan otomasyon ve takip sistemleri geliştirdim.",
        "Linux, Nginx ve MySQL ile üretim dağıtım süreçlerini yönettim.",
        "Gereksinimden yayına ve iteratif iyileştirmeye kadar tüm yaşam döngüsünü yönettim.",
      ],
    },
    projects: {
      eyebrow: "Projeler",
      title: "Öne Çıkan Çalışmalar ve Çözüm Alanları",
      description:
        "İş çıktısı, süreç verimliliği ve uzun vadeli kullanılabilirlik odaklı geliştirilmiş pratik sistemler.",
      resultLabel: "Sonuç / Katma Değer",
      moreLabel: "Daha Fazla",
      deliveredProjects: "Teslim Edilen Proje",
      moreDescription:
        "Freelance projeler, özel sistemler ve iş odaklı web çözümlerinde güçlü bir teslimat geçmişi.",
      moreStats: {
        years: "Yıl Aktif",
        focus: "Backend Odak",
      },
    },
    education: {
      eyebrow: "Eğitim",
      title: "Akademik Geçmiş",
      description: "Sürekli bireysel gelişimle desteklenen resmi bilgisayar bilimi temeli.",
      timeline: "Üniversite Zaman Çizelgesi",
      languages: "Diller",
      langLevels: {
        Turkish: "Ana dil",
        English: "Orta seviye",
      },
    },
    contact: {
      eyebrow: "İletişim",
      title: "Değer Üreten Bir Proje İnşa Edelim",
      description:
        "Freelance iş birliklerine, remote rollere ve teknik derinlik isteyen ürün odaklı fırsatlara açığım.",
      labels: {
        email: "E-posta",
        phone: "Telefon",
        github: "GitHub",
      },
      endText: "Freelance iş birlikleri, remote ekip çalışmaları ve uzun soluklu ürün geliştirme projeleri için uygunum.",
      cvButton: "CV İndir",
      form: {
        title: "Projenizi Konuşalım",
        name: "Adınız",
        email: "E-posta Adresiniz",
        message: "Proje Detayları",
        submit: "Mesaj Gönder",
        sending: "Gönderiliyor...",
        success: "Mesaj başarıyla gönderildi.",
        error: "Mesaj gönderilemedi. Lütfen e-posta ile iletişime geçin.",
      },
    },
    footer: {
      rights: "Tüm hakları saklıdır.",
    },
  },
} as const;

export const projectLocale: Record<
  Lang,
  Record<
    string,
    {
      type: string;
      description: string;
      result: string;
    }
  >
> = {
  en: {},
  tr: {
    "E-commerce Platforms": {
      type: "Ticari Platform",
      description:
        "Ürün, sipariş ve yönetim akışlarını işletme ihtiyaçlarına göre şekillendiren özel e-ticaret sistemleri.",
      result:
        "Bakımı kolay mimari ve verimli yönetim panelleri ile dijital satış operasyonlarını güçlendirdi.",
    },
    "Barcode System (Cafeteria Automation)": {
      type: "Operasyonel Otomasyon",
      description:
        "İşlem akışı, takip ve operasyon kontrolü için barkod tabanlı yemekhane otomasyon çözümü.",
      result: "Günlük operasyonlarda hız ve doğruluğu artırarak manuel iş yükünü azalttı.",
    },
    "Real-time Object Tracking System": {
      type: "İzleme Sistemi",
      description: "Nesne durumlarını ve hareketlerini gerçek zamana yakın izlemeye odaklı sistem.",
      result: "Anlık görünürlük sağlayarak daha hızlı operasyonel karar alınmasını destekledi.",
    },
    "Business Websites": {
      type: "Kurumsal Web",
      description:
        "Marka sunumunu pratik içerik yönetimi ile birleştiren profesyonel kurumsal web deneyimleri.",
      result: "Dijital güvenilirliği artırdı ve hizmet bilgilerinin erişilebilirliğini güçlendirdi.",
    },
    "Custom Web Applications": {
      type: "Özel Yazılım",
      description:
        "Özgün iş akışlarına, kullanıcı rollerine ve süreç ihtiyaçlarına göre uçtan uca geliştirilen uygulamalar.",
      result: "Parçalı süreçleri uzun vadeli kullanım için bütünleşik sistemlere dönüştürdü.",
    },
    "Automation Tools": {
      type: "Verimlilik Mühendisliği",
      description:
        "Tekrarlayan operasyonları, veri işleme ve raporlama görevlerini otomatikleştiren araçlar.",
      result: "Manuel eforu azaltarak süreç tutarlılığını ve hızını artırdı.",
    },
  },
};
