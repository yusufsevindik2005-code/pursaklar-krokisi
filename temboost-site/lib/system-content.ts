import type { Lang } from "./site";

export type NodeInfo = { label: string; verbs: string[]; blurb: string };
type Step = { title: string; state: string; log: string };
type Card = { tag: string; title: string; note: string; detail: string };
type Item = { label: string; text: string };

export type SystemContent = {
  hero: {
    status: string;
    demo: string;
    workflow: string;
    workflowName: string;
    engine: string;
    engineOn: string;
    engineOff: string;
    runs: string;
    hint: string;
    logLabel: string;
    idle: string;
    aria: string;
    summary: string;
    nodes: Record<string, NodeInfo>;
    steps: Step[];
  };
  evolution: {
    eyebrow: string;
    title: string;
    intro: string;
    stageLabel: string;
    frame: string;
    aria: string;
    nodes: Record<string, string>;
    stages: { title: string; text: string }[];
  };
  builder: {
    eyebrow: string;
    title: string;
    intro: string;
    windowTitle: string;
    workflowTag: string;
    status: string;
    intentLabel: string;
    high: string;
    low: string;
    yes: string;
    no: string;
    logLabel: string;
    logNote: string;
    hint: string;
    aria: string;
    nodes: Record<string, Card>;
    logs: Record<string, string>;
  };
  infra: {
    eyebrow: string;
    title: string;
    intro: string;
    layer: string;
    layerSub: string;
    hint: string;
    aria: string;
    states: string[];
    nodes: Record<string, Item>;
  };
  converge: { line1: string; line2: string };
};

const en: SystemContent = {
  hero: {
    status: "ALL SYSTEMS OPERATIONAL",
    demo: "SIMULATED DEMO",
    workflow: "WORKFLOW",
    workflowName: "01 / LEAD QUALIFICATION",
    engine: "AI ENGINE",
    engineOn: "PROCESSING",
    engineOff: "STANDBY",
    runs: "RUNS (DEMO)",
    hint: "Hover or tap a node to explore",
    logLabel: "RUN LOG",
    idle: "waiting for a new lead",
    aria: "Animated demo of an automation system. A new lead moves through data, AI, workflow, CRM, marketing and analytics.",
    summary:
      "Demo sequence: new lead, data received, AI analyzing, intent detected, lead qualified, CRM updated, follow-up generated, sync complete. All values shown are simulated.",
    nodes: {
      lead: { label: "LEAD", verbs: ["CAPTURE", "VALIDATE", "ENRICH", "ROUTE"], blurb: "Every inquiry enters the system the moment it arrives." },
      data: { label: "DATA", verbs: ["COLLECT", "CLEAN", "STORE", "SHARE"], blurb: "Details are structured so every other system can use them." },
      ai: { label: "AI", verbs: ["ANALYSIS", "CLASSIFICATION", "DECISION", "GENERATION"], blurb: "Reads the request, understands intent and decides what happens next." },
      workflow: { label: "WORKFLOW", verbs: ["TRIGGER", "BRANCH", "SCHEDULE", "RETRY"], blurb: "Runs the steps in the right order and handles the exceptions." },
      crm: { label: "CRM", verbs: ["SYNC", "UPDATE", "ROUTING", "NOTIFICATION"], blurb: "Keeps contacts current without manual data entry." },
      marketing: { label: "MARKETING", verbs: ["SEGMENT", "PERSONALIZE", "DELIVER", "MEASURE"], blurb: "Sends the right follow-up to the right person at the right time." },
      analytics: { label: "ANALYTICS", verbs: ["TRACK", "COMPARE", "REPORT", "IMPROVE"], blurb: "Shows what worked, so the next run is better." },
    },
    steps: [
      { title: "NEW LEAD", state: "RECEIVING", log: "lead.created  source: web form" },
      { title: "DATA RECEIVED", state: "PARSING", log: "payload.parsed  fields: validated" },
      { title: "AI ANALYZING", state: "ANALYZING", log: "ai.analyze  reading the message" },
      { title: "INTENT DETECTED", state: "CLASSIFYING", log: "ai.classify  intent: purchase" },
      { title: "LEAD QUALIFIED", state: "ROUTING", log: "workflow.route  lead: qualified" },
      { title: "CRM UPDATED", state: "SYNCING", log: "crm.sync  contact: updated" },
      { title: "FOLLOW-UP GENERATED", state: "GENERATING", log: "message.draft  follow-up: ready" },
      { title: "SYNC COMPLETE", state: "COMPLETE", log: "run.complete  all steps: ok" },
    ],
  },
  evolution: {
    eyebrow: "One connected system",
    title: "From a single workflow to a business that runs itself.",
    intro: "Scroll to watch how separate tasks grow into one automated system.",
    stageLabel: "STAGE",
    frame: "AUTOMATED BUSINESS OPERATING SYSTEM",
    aria: "Diagram that grows in five stages, from one workflow to a connected, AI-driven business system.",
    nodes: { form: "FORM", core: "WORKFLOW", ai: "AI", crm: "CRM", email: "EMAIL", db: "DATA", notify: "ALERTS", mkt: "MARKETING" },
    stages: [
      { title: "One workflow", text: "It starts with a single repetitive task: a form comes in, a workflow runs, the CRM is updated." },
      { title: "More systems", text: "Soon email, databases, alerts and marketing tools each need the same attention." },
      { title: "Connected", text: "Instead of isolated tools, the systems share data and hand work to each other." },
      { title: "AI as the intelligence layer", text: "AI reads, classifies and routes information between them, so decisions happen automatically." },
      { title: "One operating system", text: "The result is one automated system that keeps working while you focus on the business." },
    ],
  },
  builder: {
    eyebrow: "See it work",
    title: "Watch a workflow make a decision.",
    intro: "A lead workflow built on your rules. Hover a step or run a lead.",
    windowTitle: "Lead qualification",
    workflowTag: "WORKFLOW 01",
    status: "Active",
    intentLabel: "Simulate a lead",
    high: "High intent",
    low: "Low intent",
    yes: "YES",
    no: "NO",
    logLabel: "RUN LOG",
    logNote: "simulated data",
    hint: "Hover or tap a step to see what it does.",
    aria: "Interactive workflow: a new lead is analyzed, then either updates the CRM and notifies sales, or enters a nurture sequence.",
    nodes: {
      trigger: { tag: "TRIGGER", title: "New Lead", note: "A form, email or message arrives", detail: "Starts the workflow the moment a new inquiry arrives, from any channel you already use." },
      ai: { tag: "AI", title: "Analyze Intent", note: "Reads and classifies the request", detail: "Reads the message, works out what the person wants and how ready they are to talk." },
      cond: { tag: "CONDITION", title: "High Intent?", note: "Your rule decides the path", detail: "A rule you define sends the lead down the right path: a fast handover or a longer nurture." },
      crm: { tag: "CRM UPDATE", title: "Update CRM", note: "Contact created or updated", detail: "Creates or updates the contact and attaches a summary, so nobody types it in by hand." },
      notify: { tag: "NOTIFICATION", title: "Notify Sales", note: "The right person is alerted", detail: "Alerts the right teammate right away, with the context needed to reply well." },
      nurture: { tag: "NURTURE", title: "Nurture Sequence", note: "Helpful follow-ups over time", detail: "Keeps the lead warm with useful, timely follow-ups until they are ready to talk." },
    },
    logs: {
      trigger: "trigger.received  new lead",
      ai: "ai.analyze  intent scored",
      cond: "condition.check  branch chosen",
      crm: "crm.update  contact synced",
      notify: "notify.sales  message sent",
      nurture: "nurture.enroll  sequence started",
    },
  },
  infra: {
    eyebrow: "Under the hood",
    title: "Behind every automation is a connected system.",
    intro: "Forms, email and APIs feed one automation layer. AI routes the result to your CRM, data, marketing and alerts.",
    layer: "AUTOMATION LAYER",
    layerSub: "AI · rules · routing",
    hint: "Hover or tap an item to see what it does.",
    aria: "Infrastructure diagram: forms, email and APIs flow into an AI automation layer that feeds CRM, databases, marketing and notifications.",
    states: ["ANALYZING", "CLASSIFYING", "ROUTING", "GENERATING", "SYNCING", "COMPLETE"],
    nodes: {
      forms: { label: "Forms", text: "Capture requests from your website." },
      email: { label: "Email", text: "Read and send messages automatically." },
      apis: { label: "APIs", text: "Connect any tool that has an API." },
      crm: { label: "CRM", text: "Keep every contact up to date." },
      db: { label: "Databases", text: "Store and share the data." },
      marketing: { label: "Marketing", text: "Segment, personalize and follow up." },
      notify: { label: "Notifications", text: "Alert the right person at the right time." },
    },
  },
  converge: { line1: "Your business.", line2: "Automated." },
};

const tr: SystemContent = {
  hero: {
    status: "TÜM SİSTEMLER ÇALIŞIYOR",
    demo: "SİMÜLASYON",
    workflow: "İŞ AKIŞI",
    workflowName: "01 / LEAD DEĞERLENDİRME",
    engine: "YZ MOTORU",
    engineOn: "İŞLEMDE",
    engineOff: "BEKLEMEDE",
    runs: "ÇALIŞMA (DEMO)",
    hint: "Keşfetmek için bir düğüme gelin veya dokunun",
    logLabel: "ÇALIŞMA KAYDI",
    idle: "yeni lead bekleniyor",
    aria: "Bir otomasyon sisteminin animasyonlu demosu. Yeni bir lead veri, yapay zeka, iş akışı, CRM, pazarlama ve analiz katmanlarından geçer.",
    summary:
      "Demo sırası: yeni lead, veri alındı, yapay zeka analiz ediyor, niyet tespit edildi, lead nitelikli, CRM güncellendi, takip mesajı üretildi, senkron tamamlandı. Gösterilen tüm değerler simülasyondur.",
    nodes: {
      lead: { label: "LEAD", verbs: ["YAKALA", "DOĞRULA", "ZENGİNLEŞTİR", "YÖNLENDİR"], blurb: "Her talep geldiği anda sisteme girer." },
      data: { label: "VERİ", verbs: ["TOPLA", "TEMİZLE", "SAKLA", "PAYLAŞ"], blurb: "Bilgiler düzenlenir, diğer tüm sistemler kullanabilir." },
      ai: { label: "YZ", verbs: ["ANALİZ", "SINIFLANDIRMA", "KARAR", "ÜRETİM"], blurb: "Talebi okur, niyeti anlar, sonraki adıma karar verir." },
      workflow: { label: "İŞ AKIŞI", verbs: ["TETİKLE", "DALLAN", "ZAMANLA", "TEKRAR DENE"], blurb: "Adımları doğru sırayla çalıştırır, istisnaları yönetir." },
      crm: { label: "CRM", verbs: ["SENKRON", "GÜNCELLE", "YÖNLENDİR", "BİLDİR"], blurb: "Kişileri elle veri girmeden güncel tutar." },
      marketing: { label: "PAZARLAMA", verbs: ["SEGMENT", "KİŞİSELLEŞTİR", "GÖNDER", "ÖLÇ"], blurb: "Doğru kişiye doğru zamanda doğru takibi gönderir." },
      analytics: { label: "ANALİZ", verbs: ["TAKİP", "KARŞILAŞTIR", "RAPORLA", "İYİLEŞTİR"], blurb: "Neyin işe yaradığını gösterir, sonraki çalışma daha iyi olur." },
    },
    steps: [
      { title: "YENİ LEAD", state: "ALINIYOR", log: "lead.created  kaynak: web formu" },
      { title: "VERİ ALINDI", state: "AYRIŞTIRMA", log: "payload.parsed  alanlar: doğrulandı" },
      { title: "YZ ANALİZ EDİYOR", state: "ANALİZ", log: "ai.analyze  mesaj okunuyor" },
      { title: "NİYET TESPİT EDİLDİ", state: "SINIFLANDIRMA", log: "ai.classify  niyet: satın alma" },
      { title: "LEAD NİTELİKLİ", state: "YÖNLENDİRME", log: "workflow.route  lead: nitelikli" },
      { title: "CRM GÜNCELLENDİ", state: "SENKRON", log: "crm.sync  kişi: güncellendi" },
      { title: "TAKİP MESAJI ÜRETİLDİ", state: "ÜRETİM", log: "message.draft  takip: hazır" },
      { title: "SENKRON TAMAMLANDI", state: "TAMAMLANDI", log: "run.complete  tüm adımlar: ok" },
    ],
  },
  evolution: {
    eyebrow: "Tek bağlantılı sistem",
    title: "Tek bir iş akışından, kendi kendine çalışan bir işletmeye.",
    intro: "Ayrı görevlerin nasıl tek bir otomatik sisteme dönüştüğünü görmek için kaydırın.",
    stageLabel: "AŞAMA",
    frame: "OTOMATİK İŞLETME İŞLETİM SİSTEMİ",
    aria: "Beş aşamada büyüyen diyagram: tek bir iş akışından, bağlantılı ve yapay zeka destekli bir işletme sistemine.",
    nodes: { form: "FORM", core: "İŞ AKIŞI", ai: "YZ", crm: "CRM", email: "E-POSTA", db: "VERİ", notify: "BİLDİRİM", mkt: "PAZARLAMA" },
    stages: [
      { title: "Tek iş akışı", text: "Her şey tek bir tekrarlayan görevle başlar: form gelir, iş akışı çalışır, CRM güncellenir." },
      { title: "Daha fazla sistem", text: "Kısa sürede e-posta, veritabanı, bildirim ve pazarlama araçları da aynı ilgiyi ister." },
      { title: "Bağlantılı", text: "İzole araçlar yerine sistemler veriyi paylaşır ve işi birbirine devreder." },
      { title: "Zeka katmanı olarak yapay zeka", text: "Yapay zeka aralarındaki bilgiyi okur, sınıflandırır ve yönlendirir. Kararlar otomatik alınır." },
      { title: "Tek işletim sistemi", text: "Sonuç, siz işinize odaklanırken çalışmaya devam eden tek bir otomatik sistemdir." },
    ],
  },
  builder: {
    eyebrow: "Çalışırken görün",
    title: "Bir iş akışının karar vermesini izleyin.",
    intro: "Kendi kurallarınıza göre bir lead iş akışı. Bir adıma gelin ya da bir lead çalıştırın.",
    windowTitle: "Lead değerlendirme",
    workflowTag: "İŞ AKIŞI 01",
    status: "Aktif",
    intentLabel: "Bir lead simüle edin",
    high: "Yüksek niyet",
    low: "Düşük niyet",
    yes: "EVET",
    no: "HAYIR",
    logLabel: "ÇALIŞMA KAYDI",
    logNote: "simülasyon verisi",
    hint: "Ne yaptığını görmek için bir adıma gelin veya dokunun.",
    aria: "Etkileşimli iş akışı: yeni bir lead analiz edilir, ardından ya CRM güncellenip satışa haber verilir ya da besleme akışına girer.",
    nodes: {
      trigger: { tag: "TETİKLEYİCİ", title: "Yeni Lead", note: "Form, e-posta veya mesaj gelir", detail: "Yeni bir talep, kullandığınız her kanaldan geldiği anda iş akışını başlatır." },
      ai: { tag: "YZ", title: "Niyeti Analiz Et", note: "Talebi okur ve sınıflandırır", detail: "Mesajı okur, kişinin ne istediğini ve görüşmeye ne kadar hazır olduğunu çıkarır." },
      cond: { tag: "KOŞUL", title: "Yüksek Niyet mi?", note: "Yolu sizin kuralınız belirler", detail: "Sizin tanımladığınız bir kural lead'i doğru yola yollar: hızlı devir ya da daha uzun bir besleme." },
      crm: { tag: "CRM GÜNCELLEME", title: "CRM'i Güncelle", note: "Kişi oluşturulur veya güncellenir", detail: "Kişiyi oluşturur veya günceller ve özeti ekler. Kimse elle yazmak zorunda kalmaz." },
      notify: { tag: "BİLDİRİM", title: "Satışa Haber Ver", note: "Doğru kişi uyarılır", detail: "Doğru ekip arkadaşını hemen uyarır, iyi bir yanıt için gereken bağlamı da iletir." },
      nurture: { tag: "BESLEME", title: "Besleme Akışı", note: "Zamana yayılan faydalı takipler", detail: "Görüşmeye hazır olana kadar lead'i faydalı ve zamanında takiplerle sıcak tutar." },
    },
    logs: {
      trigger: "trigger.received  yeni lead",
      ai: "ai.analyze  niyet puanlandı",
      cond: "condition.check  yol seçildi",
      crm: "crm.update  kişi senkronlandı",
      notify: "notify.sales  mesaj gönderildi",
      nurture: "nurture.enroll  akış başladı",
    },
  },
  infra: {
    eyebrow: "Altyapı",
    title: "Her otomasyonun arkasında bağlantılı bir sistem vardır.",
    intro: "Formlar, e-posta ve API'ler tek bir otomasyon katmanını besler. Yapay zeka sonucu CRM'e, veriye, pazarlamaya ve bildirimlere yönlendirir.",
    layer: "OTOMASYON KATMANI",
    layerSub: "YZ · kurallar · yönlendirme",
    hint: "Ne yaptığını görmek için bir öğeye gelin veya dokunun.",
    aria: "Altyapı diyagramı: formlar, e-posta ve API'ler bir yapay zeka otomasyon katmanına akar, oradan CRM, veritabanı, pazarlama ve bildirimlere dağılır.",
    states: ["ANALİZ EDİLİYOR", "SINIFLANDIRILIYOR", "YÖNLENDİRİLİYOR", "ÜRETİLİYOR", "SENKRONLANIYOR", "TAMAMLANDI"],
    nodes: {
      forms: { label: "Formlar", text: "Web sitenizden gelen talepleri yakalar." },
      email: { label: "E-posta", text: "Mesajları otomatik okur ve gönderir." },
      apis: { label: "API'ler", text: "API'si olan her araca bağlanır." },
      crm: { label: "CRM", text: "Her kişiyi güncel tutar." },
      db: { label: "Veritabanları", text: "Veriyi saklar ve paylaşır." },
      marketing: { label: "Pazarlama", text: "Segmentler, kişiselleştirir, takip eder." },
      notify: { label: "Bildirimler", text: "Doğru kişiyi doğru zamanda uyarır." },
    },
  },
  converge: { line1: "İşletmeniz.", line2: "Otomatik." },
};

export const SYSTEM: Record<Lang, SystemContent> = { en, tr };
