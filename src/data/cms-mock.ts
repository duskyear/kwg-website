import type { Locale } from "@/lib/i18n/config";
import type {
  AdvantageCard,
  CaseStudy,
  HomepageBanner,
  HomepageData,
  IndustryCard,
  NewsArticle,
  ProductCategory,
  ProductDetail,
  SiteCtaButton,
  SitePage,
  SiteSettings,
} from "@/types/cms";

type LText = Record<Locale, string>;

const t = (value: LText, locale: Locale) => value[locale];
const l = (en: string, zh: string, de: string, pl: string): LText => ({
  en,
  zh,
  de,
  pl,
});

const copy = {
  bannerKicker: l("Industrial Supply", "工业供应", "Industrieversorgung", "Dostawy przemyslowe"),
  bannerTitle: l(
    "One-Stop Service Provider\nPeople's Livelihood Technology",
    "一站式服务商\n民生科技",
    "Komplettanbieter\nTechnologie fuer den Alltag",
    "Kompleksowy dostawca\nTechnologia dla ludzi",
  ),
  bannerSummary: l(
    "Green Energy",
    "绿色能源",
    "Gruene Energie",
    "Zielona energia",
  ),
  heroCta: l("View projects", "查看项目", "Projekte ansehen", "Zobacz projekty"),
  heroOverlay: {
    en: ["Sourcing", "Production", "Quality"],
    zh: ["采购", "生产", "质量"],
    de: ["Sourcing", "Produktion", "Qualitaet"],
    pl: ["Sourcing", "Produkcja", "Jakosc"],
  } satisfies Record<Locale, [string, string, string]>,
  seoTitle: l(
    "KWG Industrial | Global manufacturing partner",
    "KWG Industrial | 全球制造合作伙伴",
    "KWG Industrial | Globaler Fertigungspartner",
    "KWG Industrial | Globalny partner produkcyjny",
  ),
  seoDescription: l(
    "A CMS-driven enterprise website preview with the same structure, pacing, and hierarchy as the final live build.",
    "CMS 驱动的企业站预览，结构和节奏与正式版一致。",
    "Eine CMS-Vorschau mit derselben Seitenstruktur und dem gleichen Tempo wie der Live-Auftritt.",
    "Podglad strony firmowej sterowanej przez CMS, zachowujacy uklad i tempo wersji docelowej.",
  ),
  heroSummary: l(
    "Green Energy",
    "绿色能源",
    "Gruene Energie",
    "Zielona energia",
  ),
  architectureSummary: l(
    "The architecture section stays editable in Supabase Studio, but preview mode uses built-in content so the page renders immediately.",
    "架构区块可在 Supabase Studio 编辑，预览则使用内置内容。",
    "Der Architekturbereich bleibt in Supabase Studio editierbar, die Vorschau verwendet jedoch interne Inhalte.",
    "Sekcja architektury pozostaje edytowalna w Supabase Studio, a podglad korzysta z tresci wbudowanej.",
  ),
  architectureFeatures: {
    en: ["Fast planning", "Tight production fit", "Export ready"] as const,
    zh: ["快速规划", "紧密协同", "出口就绪"] as const,
    de: ["Schnelle Planung", "Saubere Abstimmung", "Exportbereit"] as const,
    pl: ["Szybkie planowanie", "Sprawna koordynacja", "Gotowe na eksport"] as const,
  } satisfies Record<Locale, readonly [string, string, string]>,
  architectureSteps: {
    en: ["Scope and plan", "Check and align", "Ship on schedule"] as const,
    zh: ["定义范围", "检查对齐", "按期交付"] as const,
    de: ["Umfang klaeren", "Abstimmen und pruefen", "Puenktlich liefern"] as const,
    pl: ["Ustal zakres", "Sprawdz i uzgodnij", "Dostarcz na czas"] as const,
  } satisfies Record<Locale, readonly [string, string, string]>,
  stepSummary: l(
    "Use CMS fields to keep service copy and milestones editable.",
    "用 CMS 字段维护服务文案和里程碑。",
    "CMS-Felder halten Service-Text und Meilensteine editierbar.",
    "Pola CMS pozwalaj utrzymywac tresci i kamienie milowe.",
  ),
  matrixBadge: l("Product map", "产品地图", "Produktkarte", "Mapa produktow"),
  matrixTitle: l(
    "A simple catalog structure for growth",
    "适合扩展的产品目录",
    "Eine einfache Struktur fuer Wachstum",
    "Prosta struktura katalogu do dalszego wzrostu",
  ),
  matrixSummary: l(
    "",
    "",
    "",
    "",
  ),
  processSummary: l(
    "Map your process in Supabase so service copy stays editable.",
    "在 Supabase 中维护流程，服务文案保持可编辑。",
    "Der operative Prozess wird in Supabase gepflegt, damit Service-Text editierbar bleibt.",
    "Proces operacyjny utrzymuj w Supabase, aby tresci byly edytowalne.",
  ),
  processTitle: l("Process", "流程", "Prozess", "Proces"),
  processItems: {
    en: ["Scope the job", "Confirm capacity", "Track shipment"] as const,
    zh: ["确认范围", "确认产能", "跟踪出货"] as const,
    de: ["Umfang klaeren", "Kapazitaet bestaetigen", "Versand verfolgen"] as const,
    pl: ["Ustal zakres", "Potwierdz mozliwosci", "Sledz wysylke"] as const,
  } satisfies Record<Locale, readonly [string, string, string]>,
  qualitySummary: l(
    "Keep quality checks, checkpoints, and readiness copy editable.",
    "质量检查、节点和准备状态都保持可编辑。",
    "Qualitaetspruefungen, Checkpoints und Freigaben bleiben editierbar.",
    "Kontrole jakosci, punkty kontroli i gotowosc pozostaja edytowalne.",
  ),
  qualityTitle: l("Quality", "质量", "Qualitaet", "Jakosc"),
  qualityNote: l(
    "Incoming, in-process, final, and shipment checks stay easy to scan.",
    "来料、制程、终检和出货检查都能一眼看懂。",
    "Eingang, Zwischenpruefung, Endpruefung und Versand sind schnell erfassbar.",
    "Kontrola wejscia, procesu, finalu i wysylki pozostaje czytelna.",
  ),
  footerAbout: l(
    "Deepen international energy cooperation, share the benefits of green development.",
    "在连接 Supabase 前，预览模式使用本地兜底内容。",
    "Der Vorschaumodus wird von lokalen Fallback-Inhalten getragen, bis Supabase verbunden ist.",
    "Tryb podgladu korzysta z lokalnej tresci zastępczej, dopoki Supabase nie zostanie podlaczony.",
  ),
  address: l(
    "ul. Marii Skłodowskiej 51, A5305-552 Mrówkow",
    "中国上海",
    "Shanghai, China",
    "Szanghaj, Chiny",
  ),
  deploymentSummary: l(
    "GitHub for source control, Netlify for the frontend runtime, and Supabase for CMS content and storage.",
    "GitHub 用于源码管理，Netlify 用于前端运行，Supabase 用于 CMS 内容和存储。",
    "GitHub fuer Quellcode, Netlify fuer das Frontend und Supabase fuer Inhalte und Speicher.",
    "GitHub dla kodu, Netlify dla frontendu i Supabase dla tresci CMS oraz plikow.",
  ),
  contactCta: l("Configure Supabase seed data", "配置 Supabase 种子数据", "Supabase-Seed-Daten konfigurieren", "Skonfiguruj dane seed Supabase"),
};

const productTitles: Record<Locale, readonly string[]> = {
  en: ["Industrial system", "Packaging kit", "QA module"],
  zh: ["工业系统", "包装套件", "质检模块"],
  de: ["Industriesystem", "Verpackungskit", "QA-Modul"],
  pl: ["System przemyslowy", "Zestaw opakowan", "Modul QA"],
};

const productSummaries: Record<Locale, readonly string[]> = {
  en: ["Compact preview product for cards and detail pages.", "Transport-ready packaging with a clean card layout.", "Preview module for QA and inspection stories."],
  zh: ["用于卡片和详情页的紧凑预览产品。", "面向运输的包装方案，卡片结构清晰。", "用于质检与检查故事的预览模块。"],
  de: ["Kompaktes Vorschauprodukt fuer Karten und Detailseiten.", "Transportfaehiges Packaging mit sauberem Kartenlayout.", "Vorschau-Modul fuer QA- und Pruefgeschichten."],
  pl: ["Kompaktowy produkt podgladowy dla kart i stron szczegolowych.", "Opakowanie gotowe do transportu z czystym ukladem karty.", "Modul podgladu dla historii QA i kontroli."],
};

const categoryTitles: Record<Locale, readonly string[]> = {
  en: [
    "Wastewater Treatment Equipment",
    "Wind & Power Energy Equipment",
    "Green Energy Integration Equipment",
    "Environmental Municipal Sanitation Machinery Equipment",
  ],
  zh: ["污水处理设备", "风电与电力能源设备", "绿色能源集成设备", "环境与市政环卫机械设备"],
  de: [
    "Abwasserbehandlungsanlagen",
    "Wind- und Energieanlagen",
    "Anlagen zur Integration gruener Energie",
    "Maschinen fuer kommunale Umwelt- und Sanitaetspflege",
  ],
  pl: [
    "Urządzenia do oczyszczania ścieków",
    "Urządzenia energetyczne wiatrowe i elektryczne",
    "Urządzenia integracji zielonej energii",
    "Maszyny komunalne do utrzymania czystości i ochrony środowiska",
  ],
};

const categoryDescriptions: Record<Locale, readonly string[]> = {
  en: [
    "Equipment and modules for wastewater treatment projects.",
    "Smart assemblies for wind and power infrastructure.",
    "Integrated systems for renewable energy deployment.",
    "Machinery for municipal sanitation and environmental services.",
  ],
  zh: [
    "用于污水处理项目的设备与模块。",
    "面向风电与电力基础设施的智能组件。",
    "用于可再生能源部署的一体化系统。",
    "用于市政环卫与环境服务的机械设备。",
  ],
  de: [
    "Anlagen und Module fuer Abwasserbehandlungsprojekte.",
    "Intelligente Baugruppen fuer Wind- und Strominfrastruktur.",
    "Integrierte Systeme fuer den Einsatz erneuerbarer Energien.",
    "Maschinen fuer kommunale Sauberkeit und Umweltdienste.",
  ],
  pl: [
    "Urządzenia i moduły dla projektów oczyszczania ścieków.",
    "Inteligentne zespoły dla infrastruktury wiatrowej i energetycznej.",
    "Zintegrowane systemy dla wdrożeń zielonej energii.",
    "Maszyny do utrzymania czystości komunalnej i usług środowiskowych.",
  ],
};

const certTitles: Record<Locale, readonly string[]> = {
  en: ["Export Compliance Certificate", "Manufacturing Quality Certificate", "Safety and Traceability Certificate"],
  zh: ["出口合规证书", "制造质量证书", "安全与追溯证书"],
  de: ["Export-Compliance-Zertifikat", "Qualitaetszertifikat Fertigung", "Sicherheits- und Rueckverfolgbarkeitszertifikat"],
  pl: ["Certyfikat zgodnosci eksportowej", "Certyfikat jakosci produkcji", "Certyfikat bezpieczenstwa i sledzenia"],
};

const certImages = [
  "/certificate-1.png",
  "/certificate-2.jpg",
  "/certificate-3.jpg",
] as const;

const industryTitles: Record<Locale, readonly string[]> = {
  en: [
    "Government and Public Utilities",
    "Construction, Mega-Infrastructure",
    "Municipal, Industrial Commercial Water Systems",
    "Energy & Marine Engineering",
  ],
  zh: ["政府与公共事业", "建设与超大型基础设施", "市政、工业及商业用水系统", "能源与海洋工程"],
  de: [
    "Staat und oeffentliche Versorgung",
    "Bau und Mega-Infrastruktur",
    "Kommunale, industrielle und gewerbliche Wassersysteme",
    "Energie- und Schiffstechnik",
  ],
  pl: [
    "Administracja publiczna i uslugi komunalne",
    "Budownictwo i megainfrastruktura",
    "Miejskie, przemyslowe i komercyjne systemy wodne",
    "Energetyka i inzynieria morska",
  ],
};

const industrySummaries: Record<Locale, readonly string[]> = {
  en: [
    "Urban sanitation, water, power, and public health systems.",
    "Industrial parks and large projects with integrated water and energy support.",
    "Drinking water, tank treatment, and industrial wastewater recycling.",
    "Wind, PV, and storage support machinery for energy deployment.",
  ],
  zh: [
    "城市环卫、供水、供电与公共健康系统。",
    "工业园区和大型项目的一体化水能支持。",
    "饮用水、储罐处理与工业废水回收。",
    "风电、光伏与储能配套机械。",
  ],
  de: [
    "Staedtische Sauberkeit, Wasser, Strom und Gesundheitssysteme.",
    "Industrieparks und Grossprojekte mit integrierter Wasser- und Energiefaehigkeit.",
    "Trinkwasser, Behaelterbehandlung und industrielles Abwasserrecycling.",
    "Maschinen fuer Wind, PV und Speicherprojekte.",
  ],
  pl: [
    "Miejska komunalka, woda, energia i ochrona zdrowia publicznego.",
    "Parki przemyslowe i duze projekty zintegrowane z woda i energia.",
    "Woda pitna, obrobka zbiornikow i recykling sciekow przemyslowych.",
    "Maszyny dla wiatru, PV i magazynow energii.",
  ],
};

const advantageTitles: Record<Locale, readonly string[]> = {
  en: ["CMS managed copy", "Responsive first", "Deployment ready"],
  zh: ["CMS 可编辑文案", "移动端优先", "可直接部署"],
  de: ["CMS-verwaltete Texte", "Mobile First", "Deployment-fertig"],
  pl: ["Tresci z CMS", "Mobile first", "Gotowe do wdrozenia"],
};

const advantageSummaries: Record<Locale, readonly string[]> = {
  en: ["Every visible section can later be edited in Supabase Studio.", "The preview already reflects desktop, tablet, and mobile layout rules.", "GitHub, Netlify, and Supabase wiring stays intact in preview mode."],
  zh: ["所有可见区块之后都能在 Supabase Studio 中编辑。", "预览已体现桌面、平板和移动端布局规则。", "GitHub、Netlify 和 Supabase 的连接在预览模式下保持不变。"],
  de: ["Alle sichtbaren Bereiche lassen sich spaeter in Supabase Studio bearbeiten.", "Die Vorschau bildet Desktop-, Tablet- und Mobile-Regeln bereits ab.", "GitHub, Netlify und Supabase bleiben im Vorschaumodus verbunden."],
  pl: ["Kazda widoczna sekcja moze byc pozniej edytowana w Supabase Studio.", "Podglad odzwierciedla juz uklad desktop, tablet i mobile.", "Polaczenie GitHub, Netlify i Supabase pozostaje bez zmian."],
};

const caseTitles: Record<Locale, readonly string[]> = {
  en: ["Plant retrofit", "Export launch", "Line alignment"],
  zh: ["工厂改造", "出口启动", "产线对齐"],
  de: ["Werks-Upgrade", "Export-Start", "Linienabstimmung"],
  pl: ["Modernizacja zakladu", "Start eksportu", "Dopasowanie linii"],
};

const caseSummaries: Record<Locale, readonly string[]> = {
  en: ["A short project snapshot for the case section.", "A second case to keep the layout active.", "A third placeholder for the three-card row."],
  zh: ["案例区块的简短项目摘要。", "用于保持版面完整的第二个案例。", "用于补齐三卡排布的第三个占位案例。"],
  de: ["Eine kurze Projektnotiz fuer den Referenzbereich.", "Ein zweiter Case fuer den aktiven Layout-Rhythmus.", "Ein dritter Platzhalter fuer die Dreierreihe."],
  pl: ["Krotki opis projektu dla sekcji realizacji.", "Drugi case utrzymujacy aktywny uklad.", "Trzeci placeholder dla rzedu trzech kart."],
};

const newsTitles: Record<Locale, readonly string[]> = {
  en: ["Market note", "Product note", "Company note"],
  zh: ["市场简讯", "产品简讯", "公司简讯"],
  de: ["Marktnotiz", "Produktnotiz", "Firmennotiz"],
  pl: ["Notka rynkowa", "Notka produktowa", "Notka firmowa"],
};

const newsSummaries: Record<Locale, readonly string[]> = {
  en: ["A short news card for preview mode.", "A second update to keep the grid filled.", "A final placeholder to complete the row."],
  zh: ["用于预览模式的简短新闻卡片。", "用于补齐网格的第二条更新。", "用于完成三栏排布的最后一个占位。"],
  de: ["Eine kurze News-Karte fuer den Vorschaumodus.", "Ein zweites Update, um das Raster zu fuellen.", "Ein letzter Platzhalter fuer die Dreierreihe."],
  pl: ["Krotka karta newsowa dla trybu podgladu.", "Druga aktualizacja, aby wypelnic siatke.", "Ostatni placeholder dla pelnego rzedu."],
};

const sitePageTitles: Record<Locale, readonly [string, string, string, string, string, string]> = {
  en: ["About Us", "Product Matrix", "Why Us", "Who We Serve", "Process", "Quality"],
  zh: ["关于我们", "产品矩阵", "为什么选择我们", "我们服务的对象", "流程", "质量"],
  de: ["Ueber uns", "Produktmatrix", "Warum wir", "Wen wir bedienen", "Prozess", "Qualitaet"],
  pl: ["O nas", "Macierz produktow", "Dlaczego my", "Komu sluzymy", "Proces", "Jakosc"],
};

const sitePageSummaries: Record<Locale, readonly [string, string, string, string, string, string]> = {
  en: [
    "",
    "Product group overview for internal and external visitors.",
    "A short page for differentiators, trust signals, and proof points.",
    "A detail page for the sectors and partners we support.",
    "Operational flow and handoff narrative kept editable in CMS.",
    "Quality checkpoints, inspection flow, and release notes.",
  ],
  zh: [
    "",
    "面向访客的产品分组概览。",
    "用于差异点、信任背书与证明材料的简短页面。",
    "展示我们服务对象和合作伙伴的详情页。",
    "保持可编辑的流程与交接说明。",
    "质量节点、检查流程与发布说明。",
  ],
  de: [
    "",
    "Uebersicht der Produktgruppen fuer interne und externe Besucher.",
    "Kurze Seite fuer Differenzierung, Vertrauen und Nachweise.",
    "Detailseite fuer die Sektoren und Partner, die wir bedienen.",
    "Operativer Ablauf und Uebergabestory im CMS editierbar.",
    "Qualitaetspunkte, Pruefablauf und Freigaben.",
  ],
  pl: [
    "",
    "Przeglad grup produktowych dla odwiedzajacych.",
    "Krotka strona z przewagami, zaufaniem i dowodami.",
    "Strona szczegolowa o sektorach i partnerach, ktorych obslugujemy.",
    "Opis procesu i przekazania utrzymywany w CMS.",
    "Punkty kontroli jakosci, przebieg inspekcji i notatki wydania.",
  ],
};

const sitePageBodies: Record<Locale, readonly [string, string, string, string, string, string]> = {
  en: [
    "<h2>About KWG</h2><p>KWG is a CMS-driven industrial website demo. The About Us page is editable from the admin panel and can carry long-form narrative, service scope, and supporting proof points.</p><p>This page is intentionally HTML-based so buttons can point to rich article-style content.</p>",
    "<h2>Product Matrix</h2><p>Use this page to explain how products are grouped and how visitors should navigate the catalog.</p><ul><li>Industrial equipment families</li><li>Regional compliance notes</li><li>Export-ready documentation</li></ul>",
    "<h2>Why KWG</h2><p>This page highlights the reasons to choose KWG: traceability, delivery coordination, and engineering support.</p>",
    "<h2>Who We Serve</h2><p>This page explains the sectors and project types KWG supports, with room for sector narratives and partner-focused messaging.</p><ul><li>Public utilities</li><li>Infrastructure and construction</li><li>Municipal and industrial systems</li></ul>",
    "<h2>Process & Operation</h2><p>Operational flow, handoff stages, and supply chain steps can be maintained directly in CMS.</p>",
    "<h2>Quality Assurance</h2><p>Quality checkpoints, inspection records, and release notes are best managed as editable HTML content.</p>",
  ],
  zh: [
    "<h2>关于 KWG</h2><p>KWG 是一个由 CMS 驱动的工业网站示例。关于我们页面可在后台编辑，适合放公司介绍、业务范围和证明材料。</p><p>此页采用 HTML 存储，方便按钮直接指向富文本文章页。</p>",
    "<h2>产品矩阵</h2><p>用于说明产品如何分组，以及访客如何浏览目录。</p><ul><li>工业设备系列</li><li>区域合规说明</li><li>可出口文档</li></ul>",
    "<h2>为什么选择 KWG</h2><p>此页展示选择 KWG 的原因：可追溯性、交付协同和工程支持。</p>",
    "<h2>我们服务的对象</h2><p>此页说明 KWG 支持的行业与项目类型，可用于展示行业说明和合作伙伴信息。</p><ul><li>公共事业</li><li>基础设施与建筑</li><li>市政与工业系统</li></ul>",
    "<h2>流程与运作</h2><p>流程、交接阶段和供应链步骤都可以直接在 CMS 中维护。</p>",
    "<h2>质量保证</h2><p>质量节点、检查记录和发布说明适合用可编辑的 HTML 内容管理。</p>",
  ],
  de: [
    "<h2>Ueber KWG</h2><p>KWG ist eine CMS-getriebene Demo-Website fuer Industrieinhalte. Die Ueber-uns-Seite kann im Admin gepflegt werden und eignet sich fuer Langform-Text.</p><p>Diese Seite nutzt HTML, damit Buttons auf reichhaltige Artikelinhalte zeigen koennen.</p>",
    "<h2>Produktmatrix</h2><p>Diese Seite erklaert die Gruppierung der Produkte und die Navigation im Katalog.</p><ul><li>Industrieproduktfamilien</li><li>Compliance-Hinweise</li><li>Exportfertige Dokumentation</li></ul>",
    "<h2>Warum KWG</h2><p>Diese Seite betont Rueckverfolgbarkeit, Lieferkoordination und Engineering-Support.</p>",
    "<h2>Wen wir bedienen</h2><p>Diese Seite beschreibt die Sektoren und Projekte, die KWG unterstuetzt, mit Raum fuer Branchen- und Partnerinhalte.</p><ul><li>Oeffentliche Versorgung</li><li>Infrastruktur und Bau</li><li>Kommunale und industrielle Systeme</li></ul>",
    "<h2>Prozess & Betrieb</h2><p>Operativer Ablauf und Uebergabeschritte koennen direkt im CMS gepflegt werden.</p>",
    "<h2>Qualitaetssicherung</h2><p>Pruefpunkte, Freigaben und Release-Notizen lassen sich als HTML-Inhalte bearbeiten.</p>",
  ],
  pl: [
    "<h2>O KWG</h2><p>KWG to demo strony przemyslowej sterowanej przez CMS. Strona O nas moze byc edytowana w panelu i sluzy do dluzszej tresci.</p><p>Ta strona uzywa HTML, aby przyciski wskazywaly na bogate strony artykulowe.</p>",
    "<h2>Macierz produktow</h2><p>Ta strona wyjasnia, jak grupowac produkty i jak poruszac sie po katalogu.</p><ul><li>Rodziny urzadzen przemyslowych</li><li>Uwagi dotyczace zgodnosci</li><li>Dokumentacja gotowa do eksportu</li></ul>",
    "<h2>Dlaczego KWG</h2><p>Ta strona pokazuje identyfikowalnosc, koordynacje dostaw i wsparcie inzynieryjne.</p>",
    "<h2>Komu sluzymy</h2><p>Ta strona opisuje sektory i typy projektow wspierane przez KWG, z miejscem na narracje branżowe i komunikaty dla partnerow.</p><ul><li>Uslugi publiczne</li><li>Infrastruktura i budownictwo</li><li>Systemy miejskie i przemyslowe</li></ul>",
    "<h2>Proces i operacje</h2><p>Proces operacyjny i etapy przekazania mozna utrzymywac bezposrednio w CMS.</p>",
    "<h2>Jakosc</h2><p>Punkty kontroli, rejestry kontroli i notatki wydania najlepiej utrzymywac jako edytowalny HTML.</p>",
  ],
};

function localeContent(locale: Locale): HomepageData & { sitePages: SitePage[] } {
  const categories = ["wastewater", "wind-power", "green-energy", "environmental-municipal"].map(
    (slug, index) => ({
      id: `mock-category-${index + 1}`,
      slug,
      sort_order: index + 1,
      is_published: true,
      cover_image_url: null,
      title: categoryTitles[locale][index],
      description: categoryDescriptions[locale][index],
    }) satisfies ProductCategory,
  );

  const products = productTitles[locale].map((title, index) => {
    const categoryId = ["mock-category-3", "mock-category-2", "mock-category-4"][index];
    const category = categories.find((item) => item.id === categoryId) ?? null;
    const productId = `mock-product-${index + 1}`;

    return {
      id: productId,
      slug: ["mock-industrial-system", "mock-packaging-kit", "mock-quality-module"][index],
      sort_order: index + 1,
      is_published: true,
      cover_image_url: [
        "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1516906373188-87d8f3a23a8b?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80",
      ][index],
      category_id: categoryId,
      title,
      summary: productSummaries[locale][index],
      spec_label: ["Lead time", "MOQ", "Audit"][index],
      spec_value: ["6-8 weeks", "500 pcs", "ISO aligned"][index],
      content: [
        "The modular industrial system is the mock product used for preview mode. It keeps detail pages short and consistent.",
        "This mock packaging kit shows the same card density and link behavior as the live site.",
        "The quality control module is a placeholder for inspection and release stories.",
      ][index],
      detail_pages: [
        {
          id: `${productId}-page-1`,
          product_id: productId,
          locale,
          sort_order: 0,
          image_url:
            [
              "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80",
              "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1400&q=80",
              "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=80",
            ][index],
          title: `${title} page 1`,
          caption: "Overview",
          alt_text: `${title} brochure page 1`,
        },
        {
          id: `${productId}-page-2`,
          product_id: productId,
          locale,
          sort_order: 1,
          image_url:
            [
              "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1400&q=80",
              "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
              "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80",
            ][index],
          title: `${title} page 2`,
          caption: "Details",
          alt_text: `${title} brochure page 2`,
        },
      ],
      category,
      category_is_visible: true,
    };
  }) as ProductDetail[];

  return {
    banner: {
      id: "mock-banner",
    slug: "hero",
    sort_order: 1,
    is_published: true,
    cover_image_url: "/hero-main.jpg",
      kicker: t(copy.bannerKicker, locale),
      title: t(copy.bannerTitle, locale),
      summary: t(copy.bannerSummary, locale),
      cta_label: t(copy.heroCta, locale),
      cta_href: "#products",
    } as HomepageBanner,
    categories,
    products,
    certificates: certTitles[locale].map((title, index) => ({
      id: `mock-certificate-${index + 1}`,
      slug: `certificate-${index + 1}`,
      sort_order: index + 1,
      is_published: true,
      cover_image_url: certImages[index],
      title,
    })),
    industries: industryTitles[locale].map((title, index) => ({
      id: `mock-industry-${index + 1}`,
      slug: ["automotive", "machinery", "energy", "consumer"][index],
      sort_order: index + 1,
      is_published: true,
      cover_image_url: null,
      title,
      summary: industrySummaries[locale][index],
    })) as IndustryCard[],
    advantages: advantageTitles[locale].map((title, index) => ({
      id: `mock-advantage-${index + 1}`,
      slug: ["cms-managed-copy", "responsive-first", "deployment-ready"][index],
      sort_order: index + 1,
      is_published: true,
      cover_image_url: null,
      title,
      summary: advantageSummaries[locale][index],
    })) as AdvantageCard[],
    cases: caseTitles[locale].map((title, index) => ({
      id: `mock-case-${index + 1}`,
      slug: ["mock-retrofit-case", "mock-export-case", "mock-production-case"][index],
      sort_order: index + 1,
      is_published: true,
      cover_image_url:
        [
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80",
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80",
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
        ][index],
      title,
      summary: caseSummaries[locale][index],
      content: [
        "This mock case study shows how a real story will read once populated from Supabase.",
        "This placeholder represents a future export program story.",
        "The production alignment project is a mock example used purely for preview mode.",
      ][index],
    })) as CaseStudy[],
    news: newsTitles[locale].map((title, index) => ({
      id: `mock-news-${index + 1}`,
      slug: ["mock-market-update", "mock-product-update", "mock-company-update"][index],
      sort_order: index + 1,
      is_published: true,
      cover_image_url:
        [
          "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80",
          "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80",
          "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=80",
        ][index],
      title,
      summary: newsSummaries[locale][index],
      content: [
        "This news item exists so the preview looks complete.",
        "The product update placeholder shows the intended typography and spacing for article cards.",
        "This company update exists only to prevent an empty look in preview mode.",
      ][index],
      published_at: ["2026-03-31T08:00:00.000Z", "2026-03-28T08:00:00.000Z", "2026-03-25T08:00:00.000Z"][index],
    })) as NewsArticle[],
      sitePages: sitePageTitles[locale].map((title, index) => ({
        id: `mock-site-page-${index + 1}`,
        slug:
          ["about-us", "product-matrix", "why-us", "who-we-serve", "process", "quality"][index],
        sort_order: index + 1,
        is_published: true,
        is_archived: false,
      cover_image_url:
        [
          "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80",
          "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80",
          "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1400&q=80",
          "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
          "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=80",
        ][index],
      title,
      summary: sitePageSummaries[locale][index],
      content: sitePageBodies[locale][index],
    })) as SitePage[],
    ctaButtons: [
      {
        id: "mock-cta-button-1",
        slug: "hero_about_us",
        sort_order: 0,
        is_published: true,
        cover_image_url: null,
        slot: "hero_about_us",
        label_en: "About Us",
        label_zh: "关于我们",
        label_de: "Ueber uns",
        label_pl: "O nas",
        target_page_id: "mock-site-page-1",
      },
      {
        id: "mock-cta-button-2",
        slug: "product_matrix_about_us",
        sort_order: 1,
        is_published: true,
        cover_image_url: null,
        slot: "product_matrix_about_us",
        label_en: "About Us",
        label_zh: "关于我们",
        label_de: "Ueber uns",
        label_pl: "O nas",
        target_page_id: "mock-site-page-2",
      },
      {
        id: "mock-cta-button-3",
        slug: "why_us_about_us",
        sort_order: 2,
        is_published: true,
        cover_image_url: null,
        slot: "why_us_about_us",
        label_en: "About Us",
        label_zh: "关于我们",
        label_de: "Ueber uns",
        label_pl: "O nas",
        target_page_id: "mock-site-page-3",
      },
      {
        id: "mock-cta-button-4",
        slug: "who_we_serve_more",
        sort_order: 3,
        is_published: true,
        cover_image_url: null,
        slot: "who_we_serve_more",
        label_en: "Learn more",
        label_zh: "了解更多",
        label_de: "Mehr erfahren",
        label_pl: "Dowiedz sie wiecej",
        target_page_id: "mock-site-page-4",
      },
      {
        id: "mock-cta-button-5",
        slug: "process_more",
        sort_order: 4,
        is_published: true,
        cover_image_url: null,
        slot: "process_more",
        label_en: "More",
        label_zh: "更多",
        label_de: "Mehr",
        label_pl: "Wiecej",
        target_page_id: "mock-site-page-5",
      },
      {
        id: "mock-cta-button-6",
        slug: "quality_more",
        sort_order: 5,
        is_published: true,
        cover_image_url: null,
        slot: "quality_more",
        label_en: "More",
        label_zh: "更多",
        label_de: "Mehr",
        label_pl: "Wiecej",
        target_page_id: "mock-site-page-6",
      },
    ] as unknown as SiteCtaButton[],
    settings: {
      id: "mock-settings",
      company_name: "KWG Industrial",
      logo_url: null,
      seo_title: t(copy.seoTitle, locale),
      seo_description: t(copy.seoDescription, locale),
      hero_kicker: t(copy.bannerKicker, locale),
      hero_summary: t(copy.heroSummary, locale),
      hero_secondary_cta: t(copy.heroCta, locale),
      hero_overlay_items: [...copy.heroOverlay[locale]],
      hero_stat_1_value: "36+",
      hero_stat_1_label: { en: "Markets served", zh: "覆盖市场", de: "Bediente Maerkte", pl: "Obslugiwane rynki" }[locale],
      hero_stat_2_value: "120K",
      hero_stat_2_label: { en: "Annual output", zh: "年产能力", de: "Jaehrliche Kapazitaet", pl: "Roczna wydajnosc" }[locale],
      architecture_summary: t(copy.architectureSummary, locale),
      architecture_feature_items: [...copy.architectureFeatures[locale]],
      architecture_step_titles: [...copy.architectureSteps[locale]],
      architecture_step_summary: t(copy.stepSummary, locale),
      matrix_panel_badge: t(copy.matrixBadge, locale),
      matrix_panel_title: t(copy.matrixTitle, locale),
      matrix_panel_summary: t(copy.matrixSummary, locale),
      matrix_panel_image_url:
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=80",
      process_summary: t(copy.processSummary, locale),
      process_title: t(copy.processTitle, locale),
      process_items: [...copy.processItems[locale]],
      quality_summary: t(copy.qualitySummary, locale),
      quality_title: t(copy.qualityTitle, locale),
      quality_note: t(copy.qualityNote, locale),
      footer_about: t(copy.footerAbout, locale),
      address: t(copy.address, locale),
      email: "jackwang@kingwood.net",
      phone: "0044-7717754371",
      linkedin_url: null,
      youtube_url: null,
      deployment_summary: t(copy.deploymentSummary, locale),
      contact_cta: t(copy.contactCta, locale),
    } as unknown as SiteSettings,
    error: null,
  };
}

export function getMockHomepageData(locale: Locale): HomepageData {
  return localeContent(locale);
}

export function getMockProductBySlug(locale: Locale, slug: string) {
  return (localeContent(locale).products.find((item) => item.slug === slug) as
    | ProductDetail
    | undefined) ?? null;
}

export function getMockProductCategoryBySlug(locale: Locale, slug: string) {
  const data = localeContent(locale);
  const category = data.categories.find((item) => item.slug === slug) ?? null;

  if (!category) {
    return null;
  }

  return {
    category,
    products: data.products.filter((product) => product.category_id === category.id),
  };
}

export function getMockCaseBySlug(locale: Locale, slug: string) {
  return localeContent(locale).cases.find((item) => item.slug === slug) ?? null;
}

export function getMockNewsBySlug(locale: Locale, slug: string) {
  return localeContent(locale).news.find((item) => item.slug === slug) ?? null;
}

export function getMockSitePageBySlug(locale: Locale, slug: string) {
  return localeContent(locale).sitePages.find((item) => item.slug === slug) ?? null;
}
