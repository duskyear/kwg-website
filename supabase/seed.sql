insert into banners (
  slug, sort_order, cover_image_url,
  kicker_en, kicker_zh, kicker_de, kicker_pl,
  title_en, title_zh, title_de, title_pl,
  summary_en, summary_zh, summary_de, summary_pl,
  cta_label_en, cta_label_zh, cta_label_de, cta_label_pl, cta_href
) values (
  'home-hero', 0,
  '/hero-main.jpg',
  'Global industrial delivery', '鍏ㄧ悆宸ヤ笟浜や粯', 'Globale Industrielieferung', 'Globalne dostawy przemyslowe',
  'One-Stop Service Provider
People''s Livelihood Technology',
  '涓€绔欏紡鏈嶅姟鍟?
姘戠敓绉戞妧',
  'Komplettanbieter
Technologie fuer den Alltag',
  'Kompleksowy dostawca
Technologia dla ludzi',
  'Green Energy', '缁胯壊鑳芥簮', 'Gruene Energie', 'Zielona energia',
  'Explore products', '鏌ョ湅浜у搧', 'Produkte ansehen', 'Zobacz produkty', '#products'
) on conflict (slug) do nothing;
insert into product_categories (slug, sort_order, title_en, title_zh, title_de, title_pl, description_en, description_zh, description_de, description_pl) values
('industrial-equipment', 0, 'Wastewater Treatment Equipment', '姹℃按澶勭悊璁惧', 'Abwasserbehandlungsanlagen', 'Urz膮dzenia do oczyszczania 艣ciek贸w', 'Equipment and modules for wastewater treatment projects.', '鐢ㄤ簬姹℃按澶勭悊椤圭洰鐨勮澶囦笌妯″潡銆?, 'Anlagen und Module fuer Abwasserbehandlungsprojekte.', 'Urz膮dzenia i modu艂y dla projekt贸w oczyszczania 艣ciek贸w.'),
('smart-components', 1, 'Wind & Power Energy Equipment', '椋庣數涓庣數鍔涜兘婧愯澶?, 'Wind- und Energieanlagen', 'Urz膮dzenia energetyczne wiatrowe i elektryczne', 'Smart assemblies for wind and power infrastructure.', '闈㈠悜椋庣數涓庣數鍔涘熀纭€璁炬柦鐨勬櫤鑳界粍浠躲€?, 'Intelligente Baugruppen fuer Wind- und Strominfrastruktur.', 'Inteligentne zespo艂y dla infrastruktury wiatrowej i energetycznej.'),
('energy-systems', 2, 'Green Energy Integration Equipment', '缁胯壊鑳芥簮闆嗘垚璁惧', 'Anlagen zur Integration gruener Energie', 'Urz膮dzenia integracji zielonej energii', 'Integrated systems for renewable energy deployment.', '鐢ㄤ簬鍙啀鐢熻兘婧愰儴缃茬殑涓€浣撳寲绯荤粺銆?, 'Integrierte Systeme fuer den Einsatz erneuerbarer Energien.', 'Zintegrowane systemy dla wdro偶e艅 zielonej energii.'),
('environmental-municipal', 3, 'Environmental Municipal Sanitation Machinery Equipment', '鐜涓庡競鏀跨幆鍗満姊拌澶?, 'Maschinen fuer kommunale Umwelt- und Sanitaetspflege', 'Maszyny komunalne do utrzymania czysto艣ci i ochrony 艣rodowiska', 'Machinery for municipal sanitation and environmental services.', '鐢ㄤ簬甯傛斂鐜崼涓庣幆澧冩湇鍔＄殑鏈烘璁惧銆?, 'Maschinen fuer kommunale Sauberkeit und Umweltdienste.', 'Maszyny do utrzymania czysto艣ci komunalnej i us艂ug 艣rodowiskowych.')
  on conflict (slug) do nothing;

insert into products (
  slug, category_id, sort_order, cover_image_url,
  title_en, title_zh, title_de, title_pl,
  summary_en, summary_zh, summary_de, summary_pl,
  content_en, content_zh, content_de, content_pl,
  spec_label_en, spec_label_zh, spec_label_de, spec_label_pl,
  spec_value_en, spec_value_zh, spec_value_de, spec_value_pl
)
select
  product_data.slug,
  pc.id,
  product_data.sort_order,
  product_data.cover_image_url,
  product_data.title_en, product_data.title_zh, product_data.title_de, product_data.title_pl,
  product_data.summary_en, product_data.summary_zh, product_data.summary_de, product_data.summary_pl,
  product_data.content_en, product_data.content_zh, product_data.content_de, product_data.content_pl,
  product_data.spec_label_en, product_data.spec_label_zh, product_data.spec_label_de, product_data.spec_label_pl,
  product_data.spec_value_en, product_data.spec_value_zh, product_data.spec_value_de, product_data.spec_value_pl
from (
  values
  ('modular-skid', 'industrial-equipment', 0, 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1200&q=80', 'Modular Process Skid', '妯″潡鍖栧伐鑹烘挰瑁?, 'Modulares Prozess-Skid', 'Modulowy skid procesowy', 'Fast-deploy modular package for process integration.', '閫傜敤浜庡伐鑹洪泦鎴愮殑蹇€熼儴缃叉ā鍧楀寲璁惧銆?, 'Schnell einsetzbares modulares Paket fuer Prozessintegration.', 'Szybko wdrazany modulowy pakiet do integracji procesow.', 'Configurable skid package with engineering support, FAT workflow and export-ready documentation.', '鏀寔宸ョ▼鍗忓悓銆佸伐鍘傞獙鏀朵笌鍑哄彛鏂囦欢鐨勫彲閰嶇疆鎾璁惧銆?, 'Konfigurierbares Skid mit Engineering-Support, FAT und Exportdokumentation.', 'Konfigurowalny skid z dokumentacja eksportowa i wsparciem inzynieryjnym.', 'Capacity', '澶勭悊鑳藉姏', 'Kapazitaet', 'Wydajnosc', '20T/day', '20鍚?澶?, '20T/Tag', '20T/dzien'),
  ('valve-pack', 'smart-components', 1, 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=80', 'Valve Control Pack', '闃€闂ㄦ帶鍒跺寘', 'Ventil-Steuerpaket', 'Pakiet sterowania zaworami', 'Automation-ready set for industrial regulation systems.', '閫傜敤浜庡伐涓氳皟鑺傜郴缁熺殑鑷姩鍖栭榾闂ㄧ粍浠躲€?, 'Automatisierungsfaehiges Set fuer industrielle Regelsysteme.', 'Zestaw automatyzacyjny do przemyslowych ukladow regulacji.', 'Includes actuator options, QC records and multilingual technical documentation.', '鍖呭惈鎵ц鍣ㄩ€夐」銆佽川妫€璁板綍涓庡璇█鎶€鏈祫鏂欍€?, 'Enthaelt Aktuatoroptionen, QS-Nachweise und mehrsprachige Technikunterlagen.', 'Zawiera opcje siownikow, zapisy QC i dokumentacje techniczna.', 'Protection class', '闃叉姢绛夌骇', 'Schutzklasse', 'Klasa ochrony', 'IP67', 'IP67', 'IP67', 'IP67'),
  ('containerized-energy-unit', 'energy-systems', 2, 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80', 'Containerized Energy Unit', '闆嗚绠卞紡鑳芥簮鍗曞厓', 'Containerisierte Energieeinheit', 'Kontenerowa jednostka energetyczna', 'Turnkey unit for grid-adjacent deployment.', '閫傜敤浜庡苟缃戝満鏅殑浜ら挜鍖欒兘婧愯澶囧崟鍏冦€?, 'Schluesselfertige Einheit fuer netznahe Projekte.', 'Kompletna jednostka dla projektow przy sieci.', 'Suitable for overseas deployment with configurable controls and logistics packaging.', '鏀寔娴峰閮ㄧ讲锛屾帶鍒朵笌鐗╂祦鍖呰鍙厤缃€?, 'Geeignet fuer Auslandsprojekte mit konfigurierbarer Steuerung und Verpackung.', 'Gotowa do wdrozen zagranicznych z konfigurowalnym sterowaniem i opakowaniem.', 'Power output', '鍔熺巼杈撳嚭', 'Leistung', 'Moc wyjsciowa', '5MW', '5MW', '5MW', '5MW')
) as product_data(
  slug, category_slug, sort_order, cover_image_url,
  title_en, title_zh, title_de, title_pl,
  summary_en, summary_zh, summary_de, summary_pl,
  content_en, content_zh, content_de, content_pl,
  spec_label_en, spec_label_zh, spec_label_de, spec_label_pl,
  spec_value_en, spec_value_zh, spec_value_de, spec_value_pl
)
join product_categories pc on pc.slug = product_data.category_slug
on conflict (slug) do nothing;

insert into product_detail_pages (
  product_id, locale, sort_order, image_url, title, caption, alt_text
)
select
  p.id,
  page_data.locale,
  page_data.sort_order,
  page_data.image_url,
  page_data.title,
  page_data.caption,
  page_data.alt_text
from (
  values
    ('modular-skid', 'en', 0, 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80', 'Overview', 'Brochure page 1', 'Modular Process Skid brochure page 1'),
    ('modular-skid', 'en', 1, 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1400&q=80', 'Details', 'Brochure page 2', 'Modular Process Skid brochure page 2'),
    ('modular-skid', 'zh', 0, 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80', '姒傝', '瀹ｄ紶鍐岀 1 椤?, '妯″潡鍖栧伐鑹烘挰瑁呰澶囧浼犲唽绗?1 椤?),
    ('modular-skid', 'zh', 1, 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1400&q=80', '璇︽儏', '瀹ｄ紶鍐岀 2 椤?, '妯″潡鍖栧伐鑹烘挰瑁呰澶囧浼犲唽绗?2 椤?),
    ('modular-skid', 'de', 0, 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80', 'Ubersicht', 'Broschuere Seite 1', 'Modulares Prozess-Skid Broschuerenseite 1'),
    ('modular-skid', 'de', 1, 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1400&q=80', 'Details', 'Broschuere Seite 2', 'Modulares Prozess-Skid Broschuerenseite 2'),
    ('modular-skid', 'pl', 0, 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80', 'Przeglad', 'Strona broszury 1', 'Modularny skid procesowy strona broszury 1'),
    ('modular-skid', 'pl', 1, 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1400&q=80', 'Szczegoly', 'Strona broszury 2', 'Modularny skid procesowy strona broszury 2'),
    ('valve-pack', 'en', 0, 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=80', 'Overview', 'Brochure page 1', 'Valve Control Pack brochure page 1'),
    ('valve-pack', 'en', 1, 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80', 'Details', 'Brochure page 2', 'Valve Control Pack brochure page 2'),
    ('valve-pack', 'zh', 0, 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=80', '姒傝', '瀹ｄ紶鍐岀 1 椤?, '闃€闂ㄦ帶鍒跺寘瀹ｄ紶鍐岀 1 椤?),
    ('valve-pack', 'zh', 1, 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80', '璇︽儏', '瀹ｄ紶鍐岀 2 椤?, '闃€闂ㄦ帶鍒跺寘瀹ｄ紶鍐岀 2 椤?),
    ('containerized-energy-unit', 'en', 0, 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1400&q=80', 'Overview', 'Brochure page 1', 'Containerized Energy Unit brochure page 1'),
    ('containerized-energy-unit', 'en', 1, 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80', 'Details', 'Brochure page 2', 'Containerized Energy Unit brochure page 2'),
    ('containerized-energy-unit', 'zh', 0, 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1400&q=80', '姒傝', '瀹ｄ紶鍐岀 1 椤?, '闆嗚绠卞紡鑳芥簮鍗曞厓瀹ｄ紶鍐岀 1 椤?),
    ('containerized-energy-unit', 'zh', 1, 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80', '璇︽儏', '瀹ｄ紶鍐岀 2 椤?, '闆嗚绠卞紡鑳芥簮鍗曞厓瀹ｄ紶鍐岀 2 椤?),
    ('containerized-energy-unit', 'de', 0, 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1400&q=80', 'Ubersicht', 'Broschuere Seite 1', 'Containerisierte Energieeinheit Broschuerenseite 1'),
    ('containerized-energy-unit', 'de', 1, 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80', 'Details', 'Broschuere Seite 2', 'Containerisierte Energieeinheit Broschuerenseite 2'),
    ('containerized-energy-unit', 'pl', 0, 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1400&q=80', 'Przeglad', 'Strona broszury 1', 'Kontenerowa jednostka energetyczna strona broszury 1'),
    ('containerized-energy-unit', 'pl', 1, 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80', 'Szczegoly', 'Strona broszury 2', 'Kontenerowa jednostka energetyczna strona broszury 2')
) as page_data(product_slug, locale, sort_order, image_url, title, caption, alt_text)
join products p on p.slug = page_data.product_slug
on conflict (product_id, locale, sort_order) do update set
  image_url = excluded.image_url,
  title = excluded.title,
  caption = excluded.caption,
  alt_text = excluded.alt_text,
  updated_at = now();

insert into certificates (slug, sort_order, cover_image_url, title_en, title_zh, title_de, title_pl) values
('iso9001', 0, 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80', 'ISO 9001 Certificate', 'ISO9001璇佷功', 'ISO-9001-Zertifikat', 'Certyfikat ISO 9001'),
('ce-compliance', 1, 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80', 'CE Compliance', 'CE鍚堣', 'CE-Konformitaet', 'Zgodnosc CE'),
('patent-file', 2, 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80', 'Patent Registration', '涓撳埄鐧昏', 'Patentregistrierung', 'Rejestr patentowy')
on conflict (slug) do nothing;

insert into industries (slug, sort_order, title_en, title_zh, title_de, title_pl, summary_en, summary_zh, summary_de, summary_pl) values
  ('infrastructure', 0, 'Government and Public Utilities', '鏀垮簻涓庡叕鍏变簨涓?, 'Staat und oeffentliche Versorgung', 'Administracja publiczna i uslugi komunalne', 'Urban sanitation, water, power, and public health systems.', '鍩庡競鐜崼銆佷緵姘淬€佷緵鐢典笌鍏叡鍋ュ悍绯荤粺銆?, 'Staedtische Sauberkeit, Wasser, Strom und Gesundheitssysteme.', 'Miejska komunalka, woda, energia i ochrona zdrowia publicznego.'),
  ('manufacturing', 1, 'Construction, Mega-Infrastructure', '寤鸿涓庤秴澶у瀷鍩虹璁炬柦', 'Bau und Mega-Infrastruktur', 'Budownictwo i megainfrastruktura', 'Industrial parks and large projects with integrated water and energy support.', '宸ヤ笟鍥尯鍜屽ぇ鍨嬮」鐩殑涓€浣撳寲姘磋兘鏀寔銆?, 'Industrieparks und Grossprojekte mit integrierter Wasser- und Energiefaehigkeit.', 'Parki przemyslowe i duze projekty zintegrowane z woda i energia.'),
  ('energy', 2, 'Municipal, Industrial Commercial Water Systems', '甯傛斂銆佸伐涓氬強鍟嗕笟鐢ㄦ按绯荤粺', 'Kommunale, industrielle und gewerbliche Wassersysteme', 'Miejskie, przemyslowe i komercyjne systemy wodne', 'Drinking water, tank treatment, and industrial wastewater recycling.', '楗敤姘淬€佸偍缃愬鐞嗕笌宸ヤ笟搴熸按鍥炴敹銆?, 'Trinkwasser, Behaelterbehandlung und industrielles Abwasserrecycling.', 'Woda pitna, obrobka zbiornikow i recykling sciekow przemyslowych.'),
  ('water', 3, 'Energy & Marine Engineering', '鑳芥簮涓庢捣娲嬪伐绋?, 'Energie- und Schiffstechnik', 'Energetyka i inzynieria morska', 'Wind, PV, and storage support machinery for energy deployment.', '椋庣數銆佸厜浼忎笌鍌ㄨ兘閰嶅鏈烘銆?, 'Maschinen fuer Wind, PV und Speicherprojekte.', 'Maszyny dla wiatru, PV i magazynow energii.')
  on conflict (slug) do nothing;

insert into advantages (slug, sort_order, title_en, title_zh, title_de, title_pl, summary_en, summary_zh, summary_de, summary_pl) values
('engineering', 0, 'Engineering Coordination', '宸ョ▼鍗忓悓', 'Engineering-Koordination', 'Koordynacja inzynieryjna', 'Cross-functional communication from drawing review to production.', '浠庡浘绾稿鏍稿埌鐢熶骇钀藉湴鐨勮法鍥㈤槦鍗忓悓銆?, 'Abstimmung von Zeichnungspruefung bis Produktion.', 'Koordynacja od przegladu rysunkow po produkcje.'),
('quality', 1, 'Traceable Quality Control', '鍙拷婧川鎺?, 'Rueckverfolgbare QS', 'Identyfikowalna kontrola jakosci', 'Inspection checkpoints and export documentation remain auditable.', '璐ㄦ鑺傜偣涓庡嚭鍙ｆ枃浠跺叏绋嬪彲杩芥函銆?, 'Pruefpunkte und Exportdokumentation bleiben nachvollziehbar.', 'Punkty kontroli i dokumentacja eksportowa sa sledzalne.'),
('logistics', 2, 'Delivery Readiness', '浜や粯鍑嗗', 'Lieferbereitschaft', 'Gotowosc dostaw', 'Packaging, shipment staging and route planning for overseas rollout.', '閫傜敤浜庢捣澶栦氦浠樼殑鍖呰銆佸彂杩愪笌璺敱璁″垝銆?, 'Verpackung, Versand und Routenplanung fuer Auslandsprojekte.', 'Pakowanie, wysylka i planowanie tras dla wdrozen zagranicznych.')
on conflict (slug) do nothing;

insert into cases (slug, sort_order, cover_image_url, title_en, title_zh, title_de, title_pl, summary_en, summary_zh, summary_de, summary_pl, content_en, content_zh, content_de, content_pl) values
('nordic-utility-upgrade', 0, 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80', 'Nordic Utility Upgrade', '鍖楁鍏敤浜嬩笟鍗囩骇椤圭洰', 'Skandinavisches Versorgungsprojekt', 'Modernizacja infrastruktury nordyckiej', 'Coordinated phased shipment for a regional utility expansion.', '闈㈠悜鍖哄煙鍏敤浜嬩笟鎵╁缓鐨勫垎闃舵浜や粯椤圭洰銆?, 'Phasenweise Lieferung fuer Versorgungsprojekt in Nordeuropa.', 'Etapowa dostawa dla projektu infrastrukturalnego w regionie nordyckim.', 'Scope covered skid manufacturing, FAT approval and export documentation.\nThe project was delivered in staged lots with traceable QC checkpoints.', '椤圭洰瑕嗙洊鎾鍒堕€犮€佸伐鍘傞獙鏀朵笌鍑哄彛鏂囦欢銆俓n閲囩敤鍒嗘壒浜や粯骞朵繚鐣欒川妫€杩借釜璁板綍銆?, 'Umfang umfasste Skid-Fertigung, FAT und Exportdokumentation.\nGeliefert in Phasen mit rueckverfolgbaren QS-Punkten.', 'Zakres obejmowal produkcje skidow, FAT i dokumentacje eksportowa.\nDostawa etapami z pelna sledzalnoscia QC.'),
('central-asia-energy-package', 1, 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80', 'Central Asia Energy Package', '涓簹鑳芥簮璁惧鍖?, 'Energiepaket Zentralasien', 'Pakiet energetyczny Azja Centralna', 'Containerized delivery for an offsite energy package.', '闈㈠悜寮傚湴閮ㄧ讲鐨勯泦瑁呯鑳芥簮璁惧浜や粯銆?, 'Containerisierte Lieferung fuer Energiepaket in Zentralasien.', 'Kontenerowa dostawa pakietu energetycznego dla Azji Centralnej.', 'The delivery combined procurement, packaging and site-ready handoff documentation.', '椤圭洰鏁村悎閲囪喘銆佸寘瑁呬笌鐜板満浜ゆ帴鏂囦欢銆?, 'Die Lieferung kombinierte Beschaffung, Verpackung und standortbereite Dokumentation.', 'Dostawa obejmowala zakupy, pakowanie i dokumentacje gotowa dla placu budowy.'),
('european-factory-modernization', 2, 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80', 'European Factory Modernization', '娆ф床宸ュ巶鏀归€犻」鐩?, 'Fabrikmodernisierung Europa', 'Modernizacja fabryki w Europie', 'Automation components delivered with multilingual technical packs.', '鑷姩鍖栫粍浠堕厤濂楀璇█鎶€鏈祫鏂欎氦浠樸€?, 'Automatisierungskomponenten mit mehrsprachigen Technikpaketen geliefert.', 'Komponenty automatyki dostarczone z wielojezyczna dokumentacja techniczna.', 'The rollout emphasized documentation accuracy, phased installation and operator training support.', '椤圭洰閲嶇偣鍦ㄤ簬鏂囨。鍑嗙‘鎬с€佸垎闃舵瀹夎涓庡煿璁敮鎸併€?, 'Schwerpunkte lagen auf Dokumentationsgenauigkeit, gestufter Installation und Trainingssupport.', 'Nacisk polozono na jakosc dokumentacji, instalacje etapowe i wsparcie szkoleniowe.')
on conflict (slug) do nothing;

insert into news (slug, sort_order, cover_image_url, title_en, title_zh, title_de, title_pl, summary_en, summary_zh, summary_de, summary_pl, content_en, content_zh, content_de, content_pl, published_at) values
('new-energy-line', 0, 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80', 'New Energy Product Line Released', '鏂拌兘婧愪骇鍝佺嚎鍙戝竷', 'Neue Energielinie vorgestellt', 'Nowa linia produktow energetycznych', 'Expanded portfolio for export-focused utility projects.', '闈㈠悜鍑哄彛鍏敤浜嬩笟椤圭洰鐨勬柊浜у搧缁勫悎銆?, 'Erweitertes Portfolio fuer exportorientierte Versorgungsprojekte.', 'Rozszerzone portfolio dla projektow energetycznych na eksport.', 'This release adds configurable energy packages optimized for regional compliance and logistics planning.', '鏈鍙戝竷鏂板閫傞厤鍖哄煙鍚堣涓庣墿娴佷氦浠樼殑鑳芥簮璁惧鍖呫€?, 'Die neue Linie erweitert das Portfolio um konfigurierbare Energiepakete fuer Compliance und Logistik.', 'Nowa linia dodaje konfigurowalne pakiety energetyczne zoptymalizowane pod zgodnosc i logistyke.', now()),
('trade-fair-announcement', 1, 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80', 'Trade Fair Announcement', '灞曚細鍙傚睍鍏憡', 'Messeankuendigung', 'Zapowiedz targow', 'Upcoming industry event participation and product showcase.', '鍗冲皢鍙傚姞琛屼笟灞曚細骞跺睍绀洪噸鐐逛骇鍝併€?, 'Ankuendigung kommender Messeteilnahme und Produktausstellung.', 'Zapowiedz udzialu w targach i prezentacji produktow.', 'The exhibition program focuses on modular systems, smart components and export delivery support.', '鏈灞曚細灏嗛噸鐐瑰睍绀烘ā鍧楃郴缁熴€佹櫤鑳介儴浠朵笌鍑哄彛浜や粯鑳藉姏銆?, 'Der Messefokus liegt auf Modulsystemen, smarten Komponenten und Exportlieferung.', 'Program targow obejmuje systemy modulowe, inteligentne komponenty i wsparcie dostaw eksportowych.', now() - interval '12 days'),
('qa-center-update', 2, 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=80', 'Quality Center Upgrade', '璐ㄦ涓績鍗囩骇', 'Upgrade des QS-Zentrums', 'Modernizacja centrum kontroli jakosci', 'Expanded inspection workflow for international orders.', '闈㈠悜鍥介檯璁㈠崟鐨勮川妫€娴佺▼鍗囩骇銆?, 'Erweiterter Pruefprozess fuer internationale Auftraege.', 'Rozbudowany proces kontroli dla zamowien miedzynarodowych.', 'The internal upgrade improves documentation capture, checkpoint visibility and shipment record consistency.', '鍗囩骇鍚庡皢鎻愬崌鏂囦欢閲囬泦銆佽川妫€鑺傜偣鍙鍖栦笌鍙戣繍璁板綍涓€鑷存€с€?, 'Das Upgrade verbessert Dokumentation, Transparenz der Pruefpunkte und Konsistenz der Versanddaten.', 'Modernizacja poprawia dokumentacje, widocznosc punktow kontroli i spojnosc danych wysylkowych.', now() - interval '21 days')
on conflict (slug) do nothing;

insert into site_settings (
  company_name, logo_url,
  hero_kicker_en, hero_kicker_zh, hero_kicker_de, hero_kicker_pl,
  hero_summary_en, hero_summary_zh, hero_summary_de, hero_summary_pl,
  hero_stat_1_value, hero_stat_1_label_en, hero_stat_1_label_zh, hero_stat_1_label_de, hero_stat_1_label_pl,
  hero_stat_2_value, hero_stat_2_label_en, hero_stat_2_label_zh, hero_stat_2_label_de, hero_stat_2_label_pl,
  architecture_summary_en, architecture_summary_zh, architecture_summary_de, architecture_summary_pl,
  process_summary_en, process_summary_zh, process_summary_de, process_summary_pl,
  quality_summary_en, quality_summary_zh, quality_summary_de, quality_summary_pl,
  footer_about_en, footer_about_zh, footer_about_de, footer_about_pl,
  address_en, address_zh, address_de, address_pl,
  email, phone, linkedin_url, youtube_url,
  contact_cta_en, contact_cta_zh, contact_cta_de, contact_cta_pl
) select
  'KWG Industrial',
  null,
  'Precision industrial delivery', '绮惧噯宸ヤ笟浜や粯', 'Praezise Industrielieferung', 'Precyzyjne dostawy przemyslowe',
   'Green Energy',
   '缁胯壊鑳芥簮',
   'Gruene Energie',
   'Zielona energia',
  '36+', 'Countries served', '鏈嶅姟鍥藉', 'Belieferte Laender', 'Obslugiwane kraje',
  '120K', 'Annual production units', '骞翠骇鍗曞厓', 'Jaehrliche Produktionseinheiten', 'Roczna liczba jednostek',
  'All homepage modules are designed to be visually faithful to the demo while remaining editable in Supabase Studio.',
  '棣栭〉鍚勬ā鍧楀湪灏介噺璐磋繎 demo 鐨勫悓鏃讹紝鍐呭鍙€氳繃 Supabase Studio 鍔ㄦ€佺淮鎶ゃ€?,
  'Alle Module orientieren sich visuell an der Demo und bleiben in Supabase Studio bearbeitbar.',
  'Wszystkie sekcje zachowuja uklad demo i pozostaja edytowalne w Supabase Studio.',
  'Use this field to describe your process handoff, engineering review and production coordination workflow.',
  '璇ュ瓧娈电敤浜庣淮鎶ゆ祦绋嬬Щ浜ゃ€佸伐绋嬭瘎瀹′笌鐢熶骇鍗忓悓璇存槑銆?,
  'Dieses Feld beschreibt Prozessuebergabe, Engineering Review und Produktionskoordination.',
  'To pole opisuje przekazanie procesu, przeglad inzynieryjny i koordynacje produkcji.',
  'Use this field to document inspection checkpoints, export compliance and quality records.',
  '璇ュ瓧娈电敤浜庣淮鎶ゆ楠岃妭鐐广€佸嚭鍙ｅ悎瑙勪笌璐ㄦ帶璁板綍銆?,
  'Dieses Feld dokumentiert Pruefpunkte, Exportkonformitaet und QS-Nachweise.',
  'To pole opisuje punkty kontroli, zgodnosc eksportowa i zapisy jakosci.',
  'Deepen international energy cooperation, share the benefits of green development.',
  'KWG 涓撴敞浜庣粨鏋勫寲銆佸彲杩芥函銆侀€傞厤鍖哄煙浜や粯鐨勫伐涓氫緵搴旀柟妗堛€?,
  'KWG liefert Industrieprogramme mit Fokus auf Struktur, Rueckverfolgbarkeit und flexible regionale Umsetzung.',
  'KWG realizuje programy przemyslowe z naciskiem na strukture, identyfikowalnosc i elastyczne wdrozenie regionalne.',
  'ul. Marii Skłodowskiej 51, A5305-552 Mrówkow',
  '涓婃捣 / 姹夊牎 / 鍗庢矙鍗忓悓鍔炲叕瀹?,
  'Koordinationsbueros in Shanghai / Hamburg / Warschau',
  'Biura koordynacyjne w Szanghaju / Hamburgu / Warszawie',
  'jackwang@kingwood.net', '0044-7717754371', 'https://linkedin.com', 'https://youtube.com',
  'Talk to our team', '鑱旂郴鎴戜滑', 'Kontakt aufnehmen', 'Skontaktuj sie z nami'
where not exists (select 1 from site_settings);

update site_settings
set
  seo_title_en = coalesce(seo_title_en, 'KWG Industrial | Global Delivery'),
  seo_description_en = coalesce(
    seo_description_en,
    'Industrial supply chain website powered by Supabase-managed multilingual content.'
  ),
  hero_secondary_cta_en = coalesce(hero_secondary_cta_en, 'View projects'),
  hero_overlay_items_en = coalesce(
    hero_overlay_items_en,
    '["Global sourcing","Production control","Quality assurance"]'::jsonb
  ),
  architecture_feature_items_en = coalesce(
    architecture_feature_items_en,
    '["Structured planning","Manufacturing alignment","Export compliance"]'::jsonb
  ),
  architecture_step_titles_en = coalesce(
    architecture_step_titles_en,
    '["Cross-border sourcing control","Localized compliance documentation","Flexible project delivery staging"]'::jsonb
  ),
  architecture_step_summary_en = coalesce(
    architecture_step_summary_en,
    'Use the CMS to maintain architecture notes and operating narratives without touching the frontend layout.'
  ),
  matrix_panel_badge_en = coalesce(matrix_panel_badge_en, 'System Map'),
  matrix_panel_title_en = coalesce(
    matrix_panel_title_en,
    'Category architecture prepared for growth, filtering and detail pages'
  ),
  matrix_panel_summary_en = '',
  matrix_panel_image_url = coalesce(
    matrix_panel_image_url,
    'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80'
  ),
  process_title_en = coalesce(process_title_en, 'Process & Operation'),
  process_items_en = coalesce(
    process_items_en,
    '["Project scoping and engineering review","Capacity confirmation and supplier alignment","Production scheduling and milestone tracking"]'::jsonb
  ),
  quality_title_en = coalesce(quality_title_en, 'Quality Assurance'),
  quality_note_en = coalesce(
    quality_note_en,
    'Incoming material checks, in-line inspection, final packing review and photo-based shipment archives can all be presented here without changing layout structure.'
  ),
  email = 'jackwang@kingwood.net',
  phone = '0044-7717754371',
  deployment_summary_en = coalesce(
    deployment_summary_en,
    'GitHub for source control, Netlify for the frontend runtime, and Supabase for CMS content and storage.'
  )
where true;

with seeded_site_pages as (
  insert into site_pages (
    slug, sort_order, is_published, is_archived, cover_image_url,
    title_en, title_zh, title_de, title_pl,
    summary_en, summary_zh, summary_de, summary_pl,
    content_en, content_zh, content_de, content_pl
  ) values
  (
    'about-us', 0, true, false,
    'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1600&q=80',
    'About KWG', '鍏充簬KWG', '脺ber KWG', 'O KWG',
    '',
    '',
    '',
    '',
    $$<p>KWG focuses on structured industrial delivery, multilingual coordination and export-ready documentation.</p><p>The company combines engineering review, manufacturing alignment and logistics planning into a single workflow.</p>$$,
    $$<p>KWG 涓撴敞浜庣粨鏋勫寲鐨勫伐涓氫氦浠樸€佸璇█鍗忓悓鍜屽彲鍑哄彛浜や粯鏂囦欢銆?/p><p>鍏徃灏嗗伐绋嬭瘎瀹°€佺敓浜у崗鍚屼笌鐗╂祦瑙勫垝鏁村悎涓轰竴鏉＄粺涓€娴佺▼銆?/p>$$,
    $$<p>KWG konzentriert sich auf strukturierte Industrielieferung, mehrsprachige Koordination und exportfaehige Dokumentation.</p><p>Das Unternehmen verbindet Engineering Review, Fertigungsabstimmung und Logistikplanung in einem einzigen Ablauf.</p>$$,
    $$<p>KWG koncentruje sie na uporzadkowanych dostawach przemyslowych, wielojezycznej koordynacji i dokumentacji gotowej do eksportu.</p><p>Firma laczy przeglad inzynieryjny, uzgodnienia produkcyjne i planowanie logistyki w jeden proces.</p>$$
  ),
  (
    'product-matrix', 1, true, false,
    'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1600&q=80',
    'Product Matrix', '浜у搧鐭╅樀', 'Produktmatrix', 'Macierz produktow',
    'An overview page for product group navigation and category structure.',
    '鐢ㄤ簬浜у搧鍒嗙粍涓庡垎绫荤粨鏋勫睍绀虹殑椤甸潰銆?,
    'Eine Uebersichtsseite fuer Produktgruppen und Kategoriestruktur.',
    'Strona przegldu grup produktowych i struktury kategorii.',
    $$<p>The product matrix keeps category navigation flexible while content remains CMS-managed.</p><ul><li>Clear product grouping</li><li>Category-level detail pages</li><li>Easy expansion for new launches</li></ul>$$,
    $$<p>浜у搧鐭╅樀淇濇寔鍒嗙被瀵艰埅鐨勭伒娲绘€э紝鍚屾椂鍐呭鐢?CMS 绠＄悊銆?/p><ul><li>娓呮櫚鐨勪骇鍝佸垎缁?/li><li>鍒嗙被绾ц鎯呴〉</li><li>渚夸簬鍚庣画鎵╁睍鏂颁骇鍝?/li></ul>$$,
    $$<p>Die Produktmatrix haelt die Kategorielogik flexibel, waehrend Inhalte im CMS gepflegt werden.</p><ul><li>Klar gegliederte Produktgruppen</li><li>Detailseiten auf Kategorienebene</li><li>Einfache Erweiterung fuer neue Produkte</li></ul>$$,
    $$<p>Macierz produktow utrzymuje elastyczna nawigacje kategorii, a tresc pozostaje zarzadzana przez CMS.</p><ul><li>Jasny podzial produktow</li><li>Strony szczegolow na poziomie kategorii</li><li>Latwa rozbudowa o nowe produkty</li></ul>$$
  ),
  (
    'why-us', 2, true, false,
    'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1600&q=80',
    'Why KWG', '涓轰粈涔堥€夋嫨KWG', 'Warum KWG', 'Dlaczego KWG',
    'A short justification page for the Why Us section CTA.',
    '鐢ㄤ簬 Why Us 妯″潡 CTA 鐨勭畝鐭鏄庨〉銆?,
    'Eine kurze Begruendungsseite fuer den CTA im Why-Us-Bereich.',
    'Krotka strona uzasadniajaca dla CTA w sekcji Why Us.',
    $$<p>KWG combines engineering coordination, quality tracking and delivery planning in one operating model.</p><p>That allows teams to keep communication, documentation and execution aligned across every project.</p>$$,
    $$<p>KWG 灏嗗伐绋嬪崗鍚屻€佽川閲忚窡韪笌浜や粯瑙勫垝鏁村悎鍒板悓涓€濂楄繍钀ユā鍨嬩腑銆?/p><p>杩欒鍥㈤槦鑳藉鍦ㄦ瘡涓」鐩腑淇濇寔娌熼€氥€佹枃妗ｅ拰鎵ц鐨勪竴鑷存€с€?/p>$$,
    $$<p>KWG verbindet Engineering-Koordination, Qualitaetsverfolgung und Lieferplanung in einem Betriebsmodell.</p><p>So bleiben Kommunikation, Dokumentation und Ausfuehrung in jedem Projekt abgestimmt.</p>$$,
    $$<p>KWG laczy koordynacje inzynieryjna, sledzenie jakosci i planowanie dostaw w jednym modelu operacyjnym.</p><p>Dzieki temu komunikacja, dokumentacja i realizacja pozostaja spojne w kazdym projekcie.</p>$$
  ),
  (
    'who-we-serve', 3, true, false,
    'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1600&q=80',
    'Who We Serve', '我们服务的对象', 'Wen wir bedienen', 'Komu sluzymy',
    'A dedicated detail page for the industries and partners KWG supports.',
    '用于展示 KWG 服务行业与合作伙伴的详情页。',
    'Eine Detailseite fuer die Sektoren und Partner, die KWG bedient.',
    'Strona szczegolowa o sektorach i partnerach wspieranych przez KWG.',
    $$<p>Who We Serve explains the sectors and project types KWG supports, with room for partner-focused messaging and sector narratives.</p><ul><li>Public utilities</li><li>Infrastructure and construction</li><li>Municipal and industrial systems</li></ul>$$,
    $$<p>该页面说明 KWG 支持的行业和项目类型，可用于展示行业说明和合作伙伴信息。</p><ul><li>公共事业</li><li>基础设施与建筑</li><li>市政与工业系统</li></ul>$$,
    $$<p>Die Seite erklaert die Sektoren und Projekttypen, die KWG unterstuetzt, mit Raum fuer Branchen- und Partnerinhalte.</p><ul><li>Oeffentliche Versorgung</li><li>Infrastruktur und Bau</li><li>Kommunale und industrielle Systeme</li></ul>$$,
    $$<p>Ta strona opisuje sektory i typy projektow wspierane przez KWG, z miejscem na narracje branżowe i komunikaty dla partnerow.</p><ul><li>Uslugi publiczne</li><li>Infrastruktura i budownictwo</li><li>Systemy miejskie i przemyslowe</li></ul>$$
  ),
  (
    'process-operation', 4, true, false,
    'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1600&q=80',
    'Process & Operation', '娴佺▼涓庤繍钀?, 'Prozess und Betrieb', 'Proces i operacje',
    'A CMS-driven detail page for the Process section More button.',
    '鐢ㄤ簬 Process 妯″潡 More 鎸夐挳鐨?CMS 椤甸潰銆?,
    'Eine CMS-gesteuerte Detailseite fuer den More-Button im Prozessbereich.',
    'Strona szczegolowa CMS dla przycisku More w sekcji Process.',
    $$<p>All factories are pre-vetted and evaluated to support quality, capacity and schedule stability.</p><p>The page can describe project scoping, supplier alignment and milestone tracking in HTML form.</p>$$,
    $$<p>鎵€鏈夊伐鍘傞兘浼氱粡杩囬鍏堢瓫閫夊拰璇勪及锛屼互鏀寔璐ㄩ噺銆佷骇鑳藉拰鎺掓湡绋冲畾鎬с€?/p><p>璇ラ〉闈㈠彲鐢?HTML 褰㈠紡璇存槑椤圭洰鑼冨洿銆佷緵搴斿晢鍗忓悓鍜岄噷绋嬬璺熻釜銆?/p>$$,
    $$<p>Alle Fabriken werden vorab geprueft und bewertet, um Qualitaet, Kapazitaet und Terminzuverlaessigkeit zu sichern.</p><p>Die Seite kann Projektumfang, Lieferantenabstimmung und Meilensteinverfolgung im HTML-Format beschreiben.</p>$$,
    $$<p>Wszystkie fabryki sa wczesniej weryfikowane i oceniane, aby zapewnic jakosc, wydajnosc i stabilnosc harmonogramu.</p><p>Na tej stronie mozna opisac zakres projektu, uzgadnianie z dostawcami oraz sledzenie kamieni milowych w HTML.</p>$$
  ),
  (
    'quality-assurance', 5, true, false,
    'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1600&q=80',
    'Quality Assurance', '璐ㄩ噺淇濋殰', 'Qualitaetssicherung', 'Zapewnienie jakosci',
    'A CMS-driven detail page for the Quality section More button.',
    '鐢ㄤ簬 Quality 妯″潡 More 鎸夐挳鐨?CMS 椤甸潰銆?,
    'Eine CMS-gesteuerte Detailseite fuer den More-Button im Qualitaetsbereich.',
    'Strona szczegolowa CMS dla przycisku More w sekcji Quality.',
    $$<p>Incoming checks, in-process inspection, final review and shipment archives can all be explained in editable HTML.</p><p>This keeps the quality narrative aligned with the CMS workflow instead of hard-coded text.</p>$$,
    $$<p>鏉ユ枡妫€鏌ャ€佽繃绋嬫楠屻€佹渶缁堝鏍稿拰鍙戣揣褰掓。閮藉彲浠ョ敤鍙紪杈戠殑 HTML 褰㈠紡鍛堢幇銆?/p><p>杩欐牱璐ㄩ噺璇存槑灏辫兘涓?CMS 宸ヤ綔娴佷繚鎸佷竴鑷达紝鑰屼笉鏄啓姝诲湪鍓嶇銆?/p>$$,
    $$<p>Wareneingangskontrolle, Zwischenpruefung, Endpruefung und Versandarchiv koennen in bearbeitbarem HTML beschrieben werden.</p><p>So bleibt die Qualitaetsdarstellung mit dem CMS-Workflow statt hart codiertem Text abgestimmt.</p>$$,
    $$<p>Kontrola wejscia, kontrola w trakcie procesu, przeglad koncowy i archiwum wysylek moga byc opisane w edytowalnym HTML.</p><p>Dzieki temu opis jakosci pozostaje zgodny z workflow CMS, a nie z twardo wpisanym tekstem.</p>$$
  )
  on conflict (slug) do update set
    sort_order = excluded.sort_order,
    is_published = excluded.is_published,
    is_archived = excluded.is_archived,
    cover_image_url = excluded.cover_image_url,
    title_en = excluded.title_en,
    title_zh = excluded.title_zh,
    title_de = excluded.title_de,
    title_pl = excluded.title_pl,
    summary_en = excluded.summary_en,
    summary_zh = excluded.summary_zh,
    summary_de = excluded.summary_de,
    summary_pl = excluded.summary_pl,
    content_en = excluded.content_en,
    content_zh = excluded.content_zh,
    content_de = excluded.content_de,
    content_pl = excluded.content_pl,
    updated_at = now()
  returning id, slug
)
insert into site_cta_buttons (
  slot, sort_order, label_en, label_zh, label_de, label_pl, target_page_id
)
select
  button_data.slot,
  button_data.sort_order,
  button_data.label_en,
  button_data.label_zh,
  button_data.label_de,
  button_data.label_pl,
  sp.id
from (
  values
    ('hero_about_us', 0, 'About Us', '鍏充簬鎴戜滑', '脺ber uns', 'O nas', 'about-us'),
    ('product_matrix_about_us', 1, 'About Us', '鍏充簬鎴戜滑', '脺ber uns', 'O nas', 'product-matrix'),
    ('why_us_about_us', 2, 'About Us', '鍏充簬鎴戜滑', '脺ber uns', 'O nas', 'why-us'),
    ('who_we_serve_more', 3, 'Learn more', '了解更多', 'Mehr erfahren', 'Dowiedz sie wiecej', 'who-we-serve'),
    ('process_more', 4, 'More', '鏇村', 'Mehr', 'Wi臋cej', 'process-operation'),
    ('quality_more', 5, 'More', '鏇村', 'Mehr', 'Wi臋cej', 'quality-assurance')
) as button_data(slot, sort_order, label_en, label_zh, label_de, label_pl, target_slug)
join seeded_site_pages sp on sp.slug = button_data.target_slug
on conflict (slot) do update set
  sort_order = excluded.sort_order,
  label_en = excluded.label_en,
  label_zh = excluded.label_zh,
  label_de = excluded.label_de,
  label_pl = excluded.label_pl,
  target_page_id = excluded.target_page_id,
  updated_at = now();
