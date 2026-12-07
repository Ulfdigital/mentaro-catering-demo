// Speisekarte der Demo-Firma „Max Mustermann Catering“ – alle Gerichte, Preise und Angaben sind Beispiele.

export type Diet = 'vegetarisch' | 'vegan' | 'glutenfrei';
export type Category = 'Fingerfood' | 'Hauptgerichte' | 'Beilagen & Salate' | 'Desserts' | 'Getränke';
export type Unit = 'person' | 'stueck';

export type MenuItem = {
 id: string;
 name: string;
 description: string;
 category: Category;
 /** Preis in Cent – je Person bzw. je Stück (siehe unit). */
 priceCents: number;
 unit: Unit;
 diets: Diet[];
 /** Allergenkennzeichnung nach LMIV (Buchstaben siehe ALLERGENS). */
 allergens: string[];
};

export type Package = {
 id: string;
 name: string;
 description: string;
 includes: string[];
 pricePerPersonCents: number;
 minGuests: number;
};

/** Allergene (Kennzeichnung nach Lebensmittelinformationsverordnung). */
export const ALLERGENS: Record<string, string> = {
 A: 'Glutenhaltiges Getreide', B: 'Krebstiere', C: 'Eier', D: 'Fisch', E: 'Erdnüsse', F: 'Soja', G: 'Milch/Laktose',
 H: 'Schalenfrüchte (Nüsse)', I: 'Sellerie', J: 'Senf', K: 'Sesam', L: 'Sulfite', M: 'Lupinen', N: 'Weichtiere'
};

export const CATEGORIES: Category[] = ['Fingerfood', 'Hauptgerichte', 'Beilagen & Salate', 'Desserts', 'Getränke'];

export const PACKAGES: Package[] = [
 {id: 'business-lunch', name: 'Business-Lunch', description: 'Warmes Mittagessen fürs Team – geliefert, angerichtet, fertig.', includes: ['Hauptgericht nach Wahl des Küchenchefs', 'Saisonaler Salat', 'Dessert im Glas', 'Mineralwasser'], pricePerPersonCents: 1890, minGuests: 10},
 {id: 'empfang', name: 'Fingerfood-Empfang', description: 'Sechs Häppchen pro Gast für Empfänge, Vernissagen und Firmenfeiern.', includes: ['6 Fingerfood-Teile pro Person', 'Herzhaft, vegetarisch und süß gemischt', 'Servietten und Einwegplatten'], pricePerPersonCents: 2450, minGuests: 20},
 {id: 'festbuffet', name: 'Festliches Buffet', description: 'Für Hochzeiten, Jubiläen und Weihnachtsfeiern – mit Aufbau und Warmhaltetechnik.', includes: ['2 Vorspeisen', '3 Hauptgerichte (davon 1 vegetarisch)', '3 Beilagen', '2 Desserts', 'Geschirr, Besteck und Chafing Dishes'], pricePerPersonCents: 3900, minGuests: 30}
];

export const MENU: MenuItem[] = [
 {id: 'crostini', name: 'Crostini mit Tomate und Basilikum', description: 'Geröstetes Ciabatta, Strauchtomaten, Knoblauch, Olivenöl.', category: 'Fingerfood', priceCents: 190, unit: 'stueck', diets: ['vegan'], allergens: ['A']},
 {id: 'wraps', name: 'Mini-Wraps mit Hähnchen', description: 'Weizentortilla, gegrilltes Hähnchen, Joghurt-Kräuter-Creme, Salat.', category: 'Fingerfood', priceCents: 260, unit: 'stueck', diets: [], allergens: ['A', 'G']},
 {id: 'lachs', name: 'Räucherlachs auf Pumpernickel', description: 'Mit Meerrettich-Frischkäse und Dill.', category: 'Fingerfood', priceCents: 310, unit: 'stueck', diets: [], allergens: ['A', 'D', 'G']},
 {id: 'falafel', name: 'Falafel-Spieße', description: 'Mit Tahin-Zitronen-Dip und eingelegten Gurken.', category: 'Fingerfood', priceCents: 220, unit: 'stueck', diets: ['vegan', 'glutenfrei'], allergens: ['K']},
 {id: 'gulasch', name: 'Rindergulasch nach Hausart', description: 'Langsam geschmort mit Paprika und Zwiebeln.', category: 'Hauptgerichte', priceCents: 1290, unit: 'person', diets: ['glutenfrei'], allergens: ['I']},
 {id: 'haehnchen', name: 'Hähnchenbrust in Zitronen-Thymian-Sauce', description: 'Zarte Hähnchenbrust, cremige Sauce, frische Kräuter.', category: 'Hauptgerichte', priceCents: 1190, unit: 'person', diets: ['glutenfrei'], allergens: ['G']},
 {id: 'curry', name: 'Gemüse-Kokos-Curry', description: 'Saisongemüse, Kichererbsen, Kokosmilch, Koriander.', category: 'Hauptgerichte', priceCents: 990, unit: 'person', diets: ['vegan', 'glutenfrei'], allergens: []},
 {id: 'lasagne', name: 'Spinat-Ricotta-Lasagne', description: 'Hausgemachte Lasagne mit Blattspinat und Ricotta.', category: 'Hauptgerichte', priceCents: 1090, unit: 'person', diets: ['vegetarisch'], allergens: ['A', 'C', 'G']},
 {id: 'kartoffeln', name: 'Rosmarinkartoffeln', description: 'Ofenkartoffeln mit Rosmarin und Meersalz.', category: 'Beilagen & Salate', priceCents: 350, unit: 'person', diets: ['vegan', 'glutenfrei'], allergens: []},
 {id: 'reis', name: 'Kräuter-Basmatireis', description: 'Locker gegart mit frischen Kräutern.', category: 'Beilagen & Salate', priceCents: 290, unit: 'person', diets: ['vegan', 'glutenfrei'], allergens: []},
 {id: 'salat', name: 'Bunter Blattsalat', description: 'Mit Honig-Senf-Dressing und gerösteten Kernen.', category: 'Beilagen & Salate', priceCents: 390, unit: 'person', diets: ['vegetarisch', 'glutenfrei'], allergens: ['J']},
 {id: 'tiramisu', name: 'Tiramisu im Glas', description: 'Klassisch mit Mascarpone und Espresso.', category: 'Desserts', priceCents: 450, unit: 'person', diets: ['vegetarisch'], allergens: ['A', 'C', 'G']},
 {id: 'obst', name: 'Obstsalat der Saison', description: 'Frisch geschnitten, mit Minze.', category: 'Desserts', priceCents: 390, unit: 'person', diets: ['vegan', 'glutenfrei'], allergens: []},
 {id: 'wasser', name: 'Mineralwasser still/sprudelnd', description: '0,75 l je Flasche, gekühlt geliefert.', category: 'Getränke', priceCents: 290, unit: 'stueck', diets: ['vegan', 'glutenfrei'], allergens: []},
 {id: 'saft', name: 'Apfelschorle aus der Region', description: '0,33 l je Flasche.', category: 'Getränke', priceCents: 260, unit: 'stueck', diets: ['vegan', 'glutenfrei'], allergens: []},
 {id: 'kaffee', name: 'Kaffee- und Teestation', description: 'Kaffee, Tee, Milch und Zucker – inklusive Tassen.', category: 'Getränke', priceCents: 350, unit: 'person', diets: ['vegetarisch', 'glutenfrei'], allergens: ['G']}
];

export const OCCASIONS = ['Firmenfeier', 'Business-Lunch', 'Hochzeit', 'Geburtstag', 'Empfang', 'Weihnachtsfeier', 'Sonstiges'];
