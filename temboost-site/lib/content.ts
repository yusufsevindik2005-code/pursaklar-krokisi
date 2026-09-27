import type { Lang, ServiceId } from "./site";

export type Content = {
  htmlLang: string;
  locale: string;
  meta: { title: string; description: string; ogAlt: string };
  skip: string;
  tagline: string;
  header: {
    home: string;
    about: string;
    solutions: string;
    process: string;
    work: string;
    talk: string;
    langLabel: string;
    mailSubject: string;
    menuOpen: string;
    menuClose: string;
    menuLabel: string;
  };
  hero: {
    titleStart: string;
    titleAccent: string;
    sub: string;
    talk: string;
    explore: string;
  };
  problem: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { title: string; text: string }[];
    bridge: string;
  };
  services: {
    eyebrow: string;
    title: string;
    items: Record<ServiceId, { title: string; text: string }>;
  };
  how: { eyebrow: string; title: string; steps: { title: string; text: string }[] };
  work: {
    eyebrow: string;
    title: string;
    flowLabel: string;
    note: string;
    end: string[];
    items: {
      kind: string;
      title: string;
      text: string;
      status: string;
      href?: string;
      linkLabel?: string;
      nodes: { type: "in" | "ai" | "out"; tag: string; name: string }[];
    }[];
  };
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    note: string;
    photoAlt: string;
    role: string;
    focusLabel: string;
    focus: string[];
  };
  cta: {
    title: string;
    text: string;
    button: string;
    menu: {
      outlook: string;
      copy: string;
      copied: string;
      failed: string;
    };
  };
  footer: { rights: string; profilesLabel: string };
};

const en: Content = {
  htmlLang: "en",
  locale: "en_US",
  meta: {
    title: "Yusuf Sevindik | AI & Automation Solutions",
    description:
      "I help businesses automate repetitive work, manage leads and build smarter AI-powered workflows.",
    ogAlt:
      "Yusuf Sevindik: AI and automation solutions. Turn repetitive work into automated growth.",
  },
  skip: "Skip to content",
  tagline: "AI & Automation Solutions",
  header: {
    home: "home",
    about: "About",
    solutions: "Solutions",
    process: "Process",
    work: "Work",
    talk: "Let's Talk",
    langLabel: "Language",
    mailSubject: "Let's talk about automation",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    menuLabel: "Main menu",
  },
  hero: {
    titleStart: "Turn repetitive work into",
    titleAccent: "automated growth.",
    sub: "I build AI automations for repetitive tasks and lead follow-up.",
    talk: "Let's Talk",
    explore: "Explore Solutions",
  },
  problem: {
    eyebrow: "The problem",
    title: "Your team shouldn't spend its best hours doing repetitive work.",
    intro:
      "The work is necessary. It does not need a person every time.",
    items: [
      { title: "Repetitive data entry", text: "The same information is typed into more than one place." },
      {
        title: "Manual lead follow-up",
        text: "Inquiries wait for a reply while people are busy elsewhere.",
      },
      {
        title: "Repetitive communication",
        text: "The same emails and messages are written again and again.",
      },
      {
        title: "Disconnected tools",
        text: "Information has to be copied from one system to another.",
      },
      {
        title: "Recurring administrative work",
        text: "Reports, reminders and approvals that happen on a schedule.",
      },
    ],
    bridge:
      "I turn them into automated workflows, so people can focus on work that needs judgment.",
  },
  services: {
    eyebrow: "Solutions",
    title: "Built for the work that repeats.",
    items: {
      "ai-automation": {
        title: "AI Automation",
        text: "Put AI to work on real business tasks.",
      },
      "lead-management": {
        title: "Lead Management",
        text: "Capture, qualify and follow up with leads automatically.",
      },
      "marketing-automation": {
        title: "Marketing Automation",
        text: "Marketing workflows that run quietly in the background.",
      },
      "process-automation": {
        title: "Business Process Automation",
        text: "Connect your tools and remove repetitive manual work.",
      },
    },
  },
  how: {
    eyebrow: "Process",
    title: "How it works.",
    steps: [
      { title: "Discover", text: "I learn your process and identify the repetitive work." },
      {
        title: "Design",
        text: "I design an automation workflow around your existing tools and process.",
      },
      { title: "Automate", text: "I build, test and refine the workflow." },
    ],
  },
  work: {
    eyebrow: "Selected Work",
    title: "My Builds, Shown as Workflows.",
    flowLabel: "Workflow steps",
    note: "Simplified flows. My own builds and templates, not client projects.",
    end: ["Project", "System", "Automation", "Contact"],
    items: [
      {
        kind: "n8n Template",
        title: "Company Document Q&A Chatbot",
        text: "Answers questions from company documents and identifies the source file.",
        status: "Tested end to end with test documents",
        href: "https://yusufsevindik.gumroad.com/l/gncys",
        linkLabel: "View on Gumroad",
        nodes: [
          { type: "in", tag: "Source", name: "Google Drive" },
          { type: "out", tag: "Index", name: "Vector Store" },
          { type: "ai", tag: "AI", name: "Claude Agent" },
          { type: "out", tag: "Output", name: "Answer + Source File" },
        ],
      },
      {
        kind: "n8n Workflow",
        title: "AI Lead Qualification Router",
        text: "Processes incoming leads with Claude, logs them to Google Sheets and routes hot leads to the team.",
        status: "Tested end to end with three sample leads",
        nodes: [
          { type: "in", tag: "Trigger", name: "Webhook" },
          { type: "ai", tag: "AI", name: "Claude Scoring" },
          { type: "out", tag: "Log", name: "Google Sheets" },
          { type: "out", tag: "Alert", name: "Slack, Hot Leads" },
        ],
      },
      {
        kind: "n8n Template",
        title: "AI Content Pipeline With Self-Reviewing Agent",
        text: "Researcher, writer and reviewer agents draft content. The reviewer checks it against five criteria before it is saved.",
        status: "Listed as a template",
        href: "https://yusufsevindik.gumroad.com/l/aqsmz",
        linkLabel: "View on Gumroad",
        nodes: [
          { type: "ai", tag: "AI", name: "Researcher" },
          { type: "ai", tag: "AI", name: "Writer" },
          { type: "ai", tag: "AI", name: "Reviewer" },
          { type: "out", tag: "Log", name: "Google Sheets" },
        ],
      },
      {
        kind: "Local Tool",
        title: "Real Estate Request Matching Tool",
        text: "Turns a pasted WhatsApp message into structured fields and matches new listings to saved requests.",
        status: "Local prototype, sample data only. No active users yet.",
        href: "https://yusufsevindik.gumroad.com/l/tcxqjm",
        linkLabel: "View on Gumroad",
        nodes: [
          { type: "in", tag: "Input", name: "Pasted Message" },
          { type: "ai", tag: "AI", name: "Claude" },
          { type: "out", tag: "Data", name: "Structured Record" },
          { type: "out", tag: "Match", name: "Listing Match" },
        ],
      },
    ],
  },
  about: {
    eyebrow: "About",
    title: "I build AI automations with n8n and Claude.",
    intro: "I'm Yusuf, 21. I've been building automations since July 2026 and I'm looking for my first client projects.",
    note: "Every workflow is tested with real data before it goes live.",
    photoAlt: "Portrait of Yusuf Sevindik",
    role: "AI & Automation Developer",
    focusLabel: "Focus",
    focus: ["n8n", "Claude API", "AI Automation", "Workflow Design"],
  },
  cta: {
    title: "Ready to automate the work that slows you down?",
    text: "Tell me what takes too much time in your business.",
    button: "Start a Conversation",
    menu: {
      outlook: "Write with Outlook",
      copy: "Copy email address",
      copied: "Copied",
      failed: "Copy did not work. Please select the address below.",
    },
  },
  footer: { rights: "All rights reserved.", profilesLabel: "Profiles" },
};

const tr: Content = {
  htmlLang: "tr",
  locale: "tr_TR",
  meta: {
    title: "Yusuf Sevindik | Yapay Zeka ve Otomasyon Çözümleri",
    description:
      "İşletmelerin tekrarlayan işleri otomatikleştirmesine, lead'lerini yönetmesine ve daha akıllı yapay zeka destekli iş akışları kurmasına yardımcı oluyorum.",
    ogAlt:
      "Yusuf Sevindik: yapay zeka ve otomasyon çözümleri. Tekrarlayan işi otomatik büyümeye dönüştürün.",
  },
  skip: "İçeriğe geç",
  tagline: "Yapay Zeka ve Otomasyon Çözümleri",
  header: {
    home: "ana sayfa",
    about: "Hakkımda",
    solutions: "Çözümler",
    process: "Süreç",
    work: "Çalışmalar",
    talk: "Konuşalım",
    langLabel: "Dil",
    mailSubject: "Otomasyon hakkında konuşalım",
    menuOpen: "Menüyü aç",
    menuClose: "Menüyü kapat",
    menuLabel: "Ana menü",
  },
  hero: {
    titleStart: "Tekrarlayan işi",
    titleAccent: "otomatik büyümeye dönüştürün.",
    sub: "Tekrarlayan işler ve lead takibi için yapay zeka otomasyonları kuruyorum.",
    talk: "Konuşalım",
    explore: "Çözümleri Keşfet",
  },
  problem: {
    eyebrow: "Sorun",
    title: "Ekibiniz en verimli saatlerini tekrarlayan işlere harcamamalı.",
    intro:
      "Bu işler gereklidir, ama her seferinde bir insana ihtiyaç duymaz.",
    items: [
      { title: "Tekrarlayan veri girişi", text: "Aynı bilgi birden fazla yere elle yazılır." },
      {
        title: "Elle lead takibi",
        text: "İnsanlar başka işlerle meşgulken talepler yanıt bekler.",
      },
      {
        title: "Tekrarlayan iletişim",
        text: "Aynı e-postalar ve mesajlar defalarca yazılır.",
      },
      {
        title: "Birbirinden kopuk araçlar",
        text: "Bilgiyi bir sistemden diğerine elle taşımak gerekir.",
      },
      {
        title: "Sürekli idari işler",
        text: "Belirli aralıklarla yinelenen raporlar, hatırlatmalar ve onaylar.",
      },
    ],
    bridge:
      "Bunları otomatik iş akışlarına çeviriyorum; böylece insanlar karar gerektiren işlere odaklanabiliyor.",
  },
  services: {
    eyebrow: "Çözümler",
    title: "Tekrar eden işler için tasarlandı.",
    items: {
      "ai-automation": {
        title: "Yapay Zeka Otomasyonu",
        text: "Yapay zekayı gerçek iş görevlerinde çalıştırın.",
      },
      "lead-management": {
        title: "Lead Yönetimi",
        text: "Lead'leri otomatik olarak yakalayın, değerlendirin ve takip edin.",
      },
      "marketing-automation": {
        title: "Pazarlama Otomasyonu",
        text: "Arka planda çalışan pazarlama akışları.",
      },
      "process-automation": {
        title: "İş Süreçleri Otomasyonu",
        text: "Araçlarınızı birbirine bağlayın, tekrarlayan elle işi ortadan kaldırın.",
      },
    },
  },
  how: {
    eyebrow: "Süreç",
    title: "Nasıl çalışıyor.",
    steps: [
      { title: "Keşfet", text: "Sürecinizi anlıyor ve tekrarlayan işi belirliyorum." },
      {
        title: "Tasarla",
        text: "Mevcut araçlarınız ve sürecinizin etrafında bir otomasyon akışı tasarlıyorum.",
      },
      { title: "Otomatikleştir", text: "İş akışını kuruyor, test ediyor ve iyileştiriyorum." },
    ],
  },
  work: {
    eyebrow: "Seçili Çalışmalar",
    title: "Geliştirdiğim iş akışları, sahneler olarak.",
    flowLabel: "İş akışı adımları",
    note: "Sadeleştirilmiş akışlar. Kendi geliştirdiğim şablon ve araçlar, müşteri projesi değil.",
    end: ["Proje", "Sistem", "Otomasyon", "İletişim"],
    items: [
      {
        kind: "n8n Şablonu",
        title: "Company Document Q&A Chatbot",
        text: "Şirket belgelerinden soruları yanıtlar ve yanıtın hangi dosyadan geldiğini belirtir.",
        status: "Test belgeleriyle uçtan uca test edildi",
        href: "https://yusufsevindik.gumroad.com/l/gncys",
        linkLabel: "Gumroad'da Gör",
        nodes: [
          { type: "in", tag: "Kaynak", name: "Google Drive" },
          { type: "out", tag: "Dizin", name: "Vektör Deposu" },
          { type: "ai", tag: "AI", name: "Claude Ajanı" },
          { type: "out", tag: "Çıktı", name: "Yanıt + Kaynak Dosya" },
        ],
      },
      {
        kind: "n8n İş Akışı",
        title: "AI Lead Qualification Router",
        text: "Gelen lead'leri Claude ile işler, Google Sheets'e kaydeder ve sıcak lead'leri ekibe yönlendirir.",
        status: "Üç örnek lead ile uçtan uca test edildi",
        nodes: [
          { type: "in", tag: "Tetik", name: "Webhook" },
          { type: "ai", tag: "AI", name: "Claude Puanlama" },
          { type: "out", tag: "Kayıt", name: "Google Sheets" },
          { type: "out", tag: "Uyarı", name: "Slack, Sıcak Lead'ler" },
        ],
      },
      {
        kind: "n8n Şablonu",
        title: "AI Content Pipeline With Self-Reviewing Agent",
        text: "Araştırmacı, yazar ve denetçi ajanlar içerik üretir. Denetçi, kayıttan önce taslağı beş ölçüte göre kontrol eder.",
        status: "Şablon olarak yayında",
        href: "https://yusufsevindik.gumroad.com/l/aqsmz",
        linkLabel: "Gumroad'da Gör",
        nodes: [
          { type: "ai", tag: "AI", name: "Araştırmacı" },
          { type: "ai", tag: "AI", name: "Yazar" },
          { type: "ai", tag: "AI", name: "Denetçi" },
          { type: "out", tag: "Kayıt", name: "Google Sheets" },
        ],
      },
      {
        kind: "Yerel Araç",
        title: "Real Estate Request Matching Tool",
        text: "Yapıştırılan bir WhatsApp mesajını alanlara ayırır ve yeni ilanları kayıtlı taleplerle eşleştirir.",
        status: "Yerel prototip, yalnızca örnek veriyle. Aktif kullanıcı yok.",
        href: "https://yusufsevindik.gumroad.com/l/tcxqjm",
        linkLabel: "Gumroad'da Gör",
        nodes: [
          { type: "in", tag: "Girdi", name: "Yapıştırılan Mesaj" },
          { type: "ai", tag: "AI", name: "Claude" },
          { type: "out", tag: "Veri", name: "Yapısal Kayıt" },
          { type: "out", tag: "Eşleşme", name: "İlan Eşleştirme" },
        ],
      },
    ],
  },
  about: {
    eyebrow: "Hakkımda",
    title: "n8n ve Claude ile yapay zeka otomasyonları kuruyorum.",
    intro: "Ben Yusuf, 21 yaşındayım. Temmuz 2026'dan beri otomasyon kuruyorum ve ilk müşteri projelerimi arıyorum.",
    note: "Her iş akışını canlıya almadan önce gerçek verilerle test ediyorum.",
    photoAlt: "Yusuf Sevindik'in portresi",
    role: "Yapay Zeka ve Otomasyon Geliştiricisi",
    focusLabel: "Odak",
    focus: ["n8n", "Claude API", "Yapay Zeka Otomasyonu", "İş Akışı Tasarımı"],
  },
  cta: {
    title: "Sizi yavaşlatan işi otomatikleştirmeye hazır mısınız?",
    text: "İşletmenizde en çok zaman alan şeyi bana anlatın.",
    button: "Sohbete Başlayın",
    menu: {
      outlook: "Outlook ile yaz",
      copy: "E-posta adresini kopyala",
      copied: "Kopyalandı",
      failed: "Kopyalama çalışmadı. Lütfen aşağıdaki adresi seçip kopyalayın.",
    },
  },
  footer: { rights: "Tüm hakları saklıdır.", profilesLabel: "Profiller" },
};

export const CONTENT: Record<Lang, Content> = { en, tr };
