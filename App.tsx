import { Fragment, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CalendarDays,
  Check,
  ChevronDown,
  Filter,
  FolderPlus,
  Landmark,
  Layers,
  Pencil,
  Plus,
  Receipt,
  Save,
  Search,
  Scale,
  Trash2,
  Wallet,
  X,
} from "lucide-react";
import { LANGUAGES, LANGUAGE_MAP, POPULAR_LANGUAGES, translationMap } from "./langs";
import logoUrl from "./assets/logo.jpg";

/* ---------------------------------- types --------------------------------- */

/* All active ISO 4217 currencies: code|name|symbol|flag|approx PKR rate|aliases.
   Rates are approximate seeds — the user edits each day's real rate. */
const CURRENCY_DATA = `AED|UAE Dirham|د.إ|🇦🇪|76|dirham dubai
AFN|Afghan Afghani|؋|🇦🇫|3.95|afghani
ALL|Albanian Lek|L|🇦🇱|3.03|lek
AMD|Armenian Dram|֏|🇦🇲|0.72|dram
ANG|Netherlands Antillean Guilder|ƒ|💱|155|guilder
AOA|Angolan Kwanza|Kz|🇦🇴|0.3|kwanza
ARS|Argentine Peso|$|🇦🇷|0.19|peso
AUD|Australian Dollar|A$|🇦🇺|182|dollar aussie
AWG|Aruban Florin|ƒ|🇦🇼|155|florin
AZN|Azerbaijani Manat|₼|🇦🇿|164|manat
BAM|Bosnia-Herzegovina Convertible Mark|KM|🇧🇦|154|mark
BBD|Barbadian Dollar|Bds$|🇧🇧|139|dollar
BDT|Bangladeshi Taka|৳|🇧🇩|2.35|taka
BGN|Bulgarian Lev|лв|🇧🇬|154|lev
BHD|Bahraini Dinar|.د.ب|🇧🇭|740|dinar bahrain
BIF|Burundian Franc|FBu|🇧🇮|0.095|franc
BMD|Bermudian Dollar|$|🇧🇲|279|dollar
BND|Brunei Dollar|B$|🇧🇳|208|dollar
BOB|Bolivian Boliviano|Bs|🇧🇴|40|boliviano
BRL|Brazilian Real|R$|🇧🇷|46|real
BSD|Bahamian Dollar|B$|🇧🇸|279|dollar
BTN|Bhutanese Ngultrum|Nu|🇧🇹|3.25|ngultrum
BWP|Botswanan Pula|P|🇧🇼|20.5|pula
BYN|Belarusian Ruble|Br|🇧🇾|85|ruble rouble
BZD|Belize Dollar|BZ$|🇧🇿|139|dollar
CAD|Canadian Dollar|C$|🇨🇦|195|dollar
CDF|Congolese Franc|FC|🇨🇩|0.1|franc
CHF|Swiss Franc|CHF|🇨🇭|315|franc swiss
CLP|Chilean Peso|$|🇨🇱|0.29|peso
CNY|Chinese Yuan|¥|🇨🇳|38.5|yuan renminbi rmb
COP|Colombian Peso|$|🇨🇴|0.068|peso
CRC|Costa Rican Colon|₡|🇨🇷|0.55|colon
CUP|Cuban Peso|$|🇨🇺|11.6|peso
CVE|Cape Verdean Escudo|$|🇨🇻|2.75|escudo
CZK|Czech Koruna|Kč|🇨🇿|12|koruna crown
DJF|Djiboutian Franc|Fdj|🇩🇯|1.57|franc
DKK|Danish Krone|kr|🇩🇰|40.6|krone crown
DOP|Dominican Peso|RD$|🇩🇴|4.7|peso
DZD|Algerian Dinar|د.ج|🇩🇿|2.1|dinar
EGP|Egyptian Pound|E£|🇪🇬|5.8|pound
ERN|Eritrean Nakfa|Nfk|🇪🇷|18.6|nakfa
ETB|Ethiopian Birr|Br|🇪🇹|2.2|birr
EUR|Euro|€|🇪🇺|303|euro
FJD|Fijian Dollar|FJ$|🇫🇯|124|dollar
FKP|Falkland Islands Pound|£|🇫🇰|355|pound
GBP|British Pound Sterling|£|🇬🇧|355|pound sterling uk
GEL|Georgian Lari|₾|🇬🇪|103|lari
GHS|Ghanaian Cedi|GH₵|🇬🇭|22|cedi
GIP|Gibraltar Pound|£|🇬🇮|355|pound
GMD|Gambian Dalasi|D|🇬🇲|4|dalasi
GNF|Guinean Franc|FG|🇬🇳|0.032|franc
GTQ|Guatemalan Quetzal|Q|🇬🇹|36|quetzal
GYD|Guyanaese Dollar|G$|🇬🇾|1.33|dollar
HKD|Hong Kong Dollar|HK$|🇭🇰|35.7|dollar
HNL|Honduran Lempira|L|🇭🇳|11.2|lempira
HTG|Haitian Gourde|G|🇭🇹|2.1|gourde
HUF|Hungarian Forint|Ft|🇭🇺|0.72|forint
IDR|Indonesian Rupiah|Rp|🇮🇩|0.017|rupiah
ILS|Israeli New Shekel|₪|🇮🇱|75|shekel
INR|Indian Rupee|₹|🇮🇳|3.25|rupee india
IQD|Iraqi Dinar|ع.د|🇮🇶|0.21|dinar iraq
IRR|Iranian Rial|﷼|🇮🇷|0.0066|rial iran
ISK|Icelandic Krona|kr|🇮🇸|2|krona crown
JMD|Jamaican Dollar|J$|🇯🇲|1.78|dollar
JOD|Jordanian Dinar|د.ا|🇯🇴|393|dinar jordan
JPY|Japanese Yen|¥|🇯🇵|1.82|yen
KES|Kenyan Shilling|KSh|🇰🇪|2.16|shilling
KGS|Kyrgystani Som|с|🇰🇬|3.2|som
KHR|Cambodian Riel|៛|🇰🇭|0.068|riel
KMF|Comorian Franc|CF|🇰🇲|0.62|franc
KPW|North Korean Won|₩|🇰🇵|0.31|won
KRW|South Korean Won|₩|🇰🇷|0.19|won korea
KWD|Kuwaiti Dinar|د.ك|🇰🇼|907|dinar kuwait
KYD|Cayman Islands Dollar|CI$|🇰🇾|335|dollar
KZT|Kazakhstani Tenge|₸|🇰🇿|0.55|tenge
LAK|Laotian Kip|₭|🇱🇦|0.013|kip
LBP|Lebanese Pound|ل.ل|🇱🇧|0.0031|pound lira lebanon
LKR|Sri Lankan Rupee|Rs|🇱🇰|0.92|rupee sri lanka
LRD|Liberian Dollar|L$|🇱🇷|1.45|dollar
LSL|Lesotho Loti|L|🇱🇸|15.5|loti
LYD|Libyan Dinar|ل.د|🇱🇾|57|dinar libya
MAD|Moroccan Dirham|د.م.|🇲🇦|28|dirham morocco
MDL|Moldovan Leu|L|🇲🇩|16|leu
MGA|Malagasy Ariary|Ar|🇲🇬|0.061|ariary
MKD|Macedonian Denar|ден|🇲🇰|4.9|denar dinar
MMK|Myanmar Kyat|K|🇲🇲|0.13|kyat burma
MNT|Mongolian Tugrik|₮|🇲🇳|0.081|tugrik
MOP|Macanese Pataca|MOP$|🇲🇴|34.6|pataca
MRU|Mauritanian Ouguiya|UM|🇲🇷|7|ouguiya
MUR|Mauritian Rupee|Rs|🇲🇺|6|rupee mauritius
MVR|Maldivian Rufiyaa|Rf|🇲🇻|18|rufiyaa
MWK|Malawian Kwacha|MK|🇲🇼|0.16|kwacha
MXN|Mexican Peso|$|🇲🇽|13.8|peso mexico
MYR|Malaysian Ringgit|RM|🇲🇾|62|ringgit malaysia
MZN|Mozambican Metical|MT|🇲🇿|4.37|metical
NAD|Namibian Dollar|N$|🇳🇦|15.5|dollar
NGN|Nigerian Naira|₦|🇳🇬|0.18|naira
NIO|Nicaraguan Cordoba|C$|🇳🇮|7.6|cordoba
NOK|Norwegian Krone|kr|🇳🇴|26|krone crown
NPR|Nepalese Rupee|Rs|🇳🇵|1.74|rupee nepal
NZD|New Zealand Dollar|NZ$|🇳🇿|163|dollar kiwi
OMR|Omani Rial|ر.ع.|🇴🇲|725|rial oman riyal
PAB|Panamanian Balboa|B/.|🇵🇦|279|balboa dollar
PEN|Peruvian Sol|S/|🇵🇪|74|sol peru
PGK|Papua New Guinean Kina|K|🇵🇬|68|kina
PHP|Philippine Peso|₱|🇵🇭|4.8|peso philippines
PKR|Pakistani Rupee|Rs|🇵🇰|1|rupee pakistan rs
PLN|Polish Zloty|zł|🇵🇱|70|zloty poland
PYG|Paraguayan Guarani|₲|🇵🇾|0.037|guarani
QAR|Qatari Riyal|ر.ق|🇶🇦|76.6|riyal riyal qatar
RON|Romanian Leu|lei|🇷🇴|61|leu
RSD|Serbian Dinar|дин|🇷🇸|2.59|dinar serbia
RUB|Russian Ruble|₽|🇷🇺|3.4|ruble rouble russia
RWF|Rwandan Franc|RF|🇷🇼|0.2|franc
SAR|Saudi Riyal|ر.س|🇸🇦|74.4|riyal riyal saudi
SBD|Solomon Islands Dollar|SI$|🇸🇧|33|dollar
SCR|Seychellois Rupee|Rs|🇸🇨|20|rupee seychelles
SDG|Sudanese Pound|ج.س.|🇸🇩|0.47|pound sudan
SEK|Swedish Krona|kr|🇸🇪|26.5|krona krone crown
SGD|Singapore Dollar|S$|🇸🇬|208|dollar singapore
SHP|Saint Helena Pound|£|🇸🇭|355|pound
SLE|Sierra Leonean Leone|Le|🇸🇱|12|leone
SOS|Somali Shilling|Sh|🇸🇴|0.49|shilling
SRD|Surinamese Dollar|$|🇸🇷|7.6|dollar
SSP|South Sudanese Pound|£|🇸🇸|2.1|pound
STN|Sao Tome and Principe Dobra|Db|🇸🇹|12.4|dobra
SYP|Syrian Pound|£|🇸🇾|0.021|pound lira syria
SZL|Swazi Lilangeni|L|🇸🇿|15.5|lilangeni
THB|Thai Baht|฿|🇹🇭|8.1|baht thailand
TJS|Tajikistani Somoni|SM|🇹🇯|26|somoni
TMT|Turkmenistani Manat|T|🇹🇲|80|manat
TND|Tunisian Dinar|د.ت|🇹🇳|89|dinar tunisia
TOP|Tongan Paanga|T$|🇹🇴|117|paanga
TRY|Turkish Lira|₺|🇹🇷|8|lira turkey turkiye
TTD|Trinidad and Tobago Dollar|TT$|🇹🇹|41|dollar
TWD|New Taiwan Dollar|NT$|🇹🇼|8.7|dollar taiwan
TZS|Tanzanian Shilling|TSh|🇹🇿|0.11|shilling
UAH|Ukrainian Hryvnia|₴|🇺🇦|6.7|hryvnia ukraine
UGX|Ugandan Shilling|USh|🇺🇬|0.075|shilling uganda
USD|US Dollar|$|🇺🇸|279|dollar america usa
UYU|Uruguayan Peso|$U|🇺🇾|7|peso uruguay
UZS|Uzbekistan Som|so'm|🇺🇿|0.022|som uzbek
VES|Venezuelan Bolivar|Bs|🇻🇪|7.75|bolivar venezuela
VND|Vietnamese Dong|₫|🇻🇳|0.011|dong vietnam
VUV|Vanuatu Vatu|VT|🇻🇺|2.3|vatu
WST|Samoan Tala|WS$|🇼🇸|102|tala samoa
XAF|Central African CFA Franc|FCFA|💱|0.46|franc cfa
XCD|East Caribbean Dollar|EC$|💱|103|dollar caribbean
XOF|West African CFA Franc|CFA|💱|0.46|franc cfa
XPF|CFP Franc|₣|💱|2.54|franc cfp
YER|Yemeni Rial|﷼|🇾🇪|1.11|rial riyal yemen
ZAR|South African Rand|R|🇿🇦|15.5|rand south africa
ZMW|Zambian Kwacha|ZK|🇿🇲|10.5|kwacha zambia
ZWG|Zimbabwe Gold|ZiG|🇿🇼|20|zig zimbabwe`;

interface CurrencyInfo {
  code: string;
  name: string;
  symbol: string;
  flag: string;
  rate: number;
  aliases: string;
}

const CURRENCY_LIST: CurrencyInfo[] = CURRENCY_DATA.split("\n").map((line) => {
  const [code, name, symbol, flag, rate, aliases = ""] = line.split("|");
  return { code, name, symbol, flag, rate: Number(rate) || 1, aliases };
});
const CURRENCIES: string[] = CURRENCY_LIST.map((c) => c.code);
const CURRENCY_MAP: Record<string, CurrencyInfo> = Object.fromEntries(
  CURRENCY_LIST.map((c) => [c.code, c]),
);
const POPULAR_CURRENCIES = [
  "PKR", "USD", "EUR", "GBP", "AED", "SAR", "QAR", "KWD", "OMR", "BHD",
  "CNY", "JPY", "INR", "TRY", "CHF", "CAD", "AUD", "SGD", "MYR", "THB", "BDT",
];
type Currency = string;

/* Language: English (default) / Roman Urdu. UI_LANG mirrors the App state so
   helpers outside the component (personNameOf, CurrencySelect) translate too;
   changing language re-renders the whole app instantly. */
type Lang = string;
let UI_LANG: Lang = "en";
/* English and Roman Urdu strings are authored inline; every other language
   is translated from the dictionaries in langs.ts by the DOM translator
   effect in App, which also covers hardcoded strings. */
const tr = (en: string, ur: string): string =>
  UI_LANG === "en" ? en : UI_LANG === "ur-Latn" ? ur : en;

function currencyInfo(code: string): CurrencyInfo {
  return CURRENCY_MAP[code] ?? { code, name: code, symbol: code, flag: "💱", rate: 1, aliases: "" };
}

/* Dynamic expense tabs the user adds/removes by own wish (Mom, Dad,
   Brother, Company...). Categories and daily rates are shared; received
   amount, currencies, expenses, money received/given and summaries are
   separate per tab. The fixed final tab is Summary: Total Summary of
   All Tabs, aggregating every current expense tab. */
type DashboardId = string;
type TabId = string;
const SUMMARY_ID = "summary";
const MAX_TABS = 12;

interface ExpenseTab {
  id: string;
  name: string;
  icon: string;
  color: string;
  dark: string;
  soft: string;
  custom?: boolean;
}

/* Logo palette: emerald/teal, gold, coral, purple, blue on dark navy.
   `dark` is the readable light tint used as text on the dark `soft` fill. */
const TAB_COLORS = [
  { color: "#00d69f", dark: "#6ff2d2", soft: "rgba(0,214,159,0.16)" },
  { color: "#00bfa6", dark: "#5eead4", soft: "rgba(0,191,166,0.16)" },
  { color: "#ff6b5e", dark: "#ffb0a6", soft: "rgba(255,107,94,0.16)" },
  { color: "#f5b93f", dark: "#ffd97a", soft: "rgba(245,185,63,0.16)" },
  { color: "#9b7ede", dark: "#cdb8ff", soft: "rgba(155,126,222,0.18)" },
  { color: "#3a86ff", dark: "#93c2ff", soft: "rgba(58,134,255,0.18)" },
  { color: "#14e0b0", dark: "#7ff5d8", soft: "rgba(20,224,176,0.15)" },
  { color: "#ff8a5e", dark: "#ffc2a6", soft: "rgba(255,138,94,0.16)" },
  { color: "#e8c547", dark: "#ffe08a", soft: "rgba(232,197,71,0.15)" },
  { color: "#6a8dff", dark: "#aec4ff", soft: "rgba(106,141,255,0.18)" },
  { color: "#2dd4bf", dark: "#7ff0e2", soft: "rgba(45,212,191,0.15)" },
  { color: "#e879c6", dark: "#f7b8e4", soft: "rgba(232,121,198,0.16)" },
];
const SUMMARY_COLOR = { color: "#f5b93f", dark: "#ffd97a", soft: "rgba(245,185,63,0.18)" };
const TAB_ICONS = ["👩","👨","👦","👧","👨‍👩‍👧","🧑","🏢","✈️","👤","🧕","👴","👵","👶","💼","🏠","🚗","🎓","❤️","⭐","🧳","💰"];
const TAB_EXAMPLES: { name: string; icon: string }[] = [
  { name: "Mom", icon: "👩" },
  { name: "Dad", icon: "👨" },
  { name: "Brother", icon: "👦" },
  { name: "Sister", icon: "👧" },
  { name: "Family", icon: "👨‍👩‍👧" },
  { name: "Friend", icon: "🧑" },
  { name: "Company Travel Expense", icon: "🏢" },
  { name: "Personal Travel", icon: "✈️" },
];

const DEFAULT_TABS: ExpenseTab[] = [
  { id: "personal", name: "Personal Traveling Expense", icon: "👤", ...TAB_COLORS[0] },
  { id: "company", name: "Company Travel Expense", icon: "🏢", ...TAB_COLORS[1] },
];

type TabNames = Record<string, string>;
const MAX_TAB_NAME = 35;

function cleanTabName(raw: unknown, fallback: string): string {
  if (typeof raw !== "string") return fallback;
  const trimmed = raw.trim().slice(0, MAX_TAB_NAME);
  return trimmed || fallback;
}

function namesFromTabs(tabs: ExpenseTab[]): TabNames {
  return { ...Object.fromEntries(tabs.map((t) => [t.id, t.name])), [SUMMARY_ID]: "Summary" };
}

/* Saved tabs win; older saves only have tabNames for personal/company. */
function cleanTabs(
  raw?: ExpenseTab[] | null,
  legacyNames?: Partial<Record<string, string>> | null,
): ExpenseTab[] {
  if (Array.isArray(raw) && raw.length > 0) {
    const seen = new Set<string>();
    const tabs: ExpenseTab[] = [];
    for (const [i, t] of raw.entries()) {
      if (!t || typeof t.id !== "string" || !t.id || t.id === SUMMARY_ID || t.id === "both" || seen.has(t.id)) continue;
      seen.add(t.id);
      const palette =
        TAB_COLORS.find((c) => c.color === t.color) ?? TAB_COLORS[i % TAB_COLORS.length];
      tabs.push({
        id: t.id,
        name: cleanTabName(t.name, "Tab"),
        icon: typeof t.icon === "string" && t.icon ? t.icon : "🧑",
        /* Logo theme wins over colors saved by the old light theme. */
        color: palette.color,
        dark: palette.dark,
        soft: palette.soft,
        custom: !!t.custom,
      });
      if (tabs.length >= MAX_TABS) break;
    }
    if (tabs.length > 0) return tabs;
  }
  return DEFAULT_TABS.map((t) => ({
    ...t,
    name: cleanTabName(legacyNames?.[t.id], t.name),
    custom: !!legacyNames?.[t.id] && legacyNames[t.id] !== t.name,
  }));
}

/* Main Conversion cards: har tab ke apne From -> To pairs, saved alag alag. */
interface ConversionPair {
  from: Currency;
  to: Currency;
}
type ConversionPairsByTab = Record<string, ConversionPair[]>;

const DEFAULT_CONVERSION_PAIRS: ConversionPair[] = [
  { from: "USD", to: "EUR" },
  { from: "USD", to: "PKR" },
  { from: "EUR", to: "PKR" },
];

function cleanConversionPairs(raw?: ConversionPair[] | null): ConversionPair[] {
  if (!Array.isArray(raw)) return DEFAULT_CONVERSION_PAIRS.map((p) => ({ ...p }));
  const pairs = raw
    .filter((p) => p && CURRENCY_MAP[p.from] && CURRENCY_MAP[p.to])
    .slice(0, 12)
    .map((p) => ({ from: p.from, to: p.to }));
  return pairs.length > 0 ? pairs : DEFAULT_CONVERSION_PAIRS.map((p) => ({ ...p }));
}

function cleanConversionPairsByTab(
  raw?: Record<string, ConversionPair[]> | null,
  tabs: ExpenseTab[] = DEFAULT_TABS,
): ConversionPairsByTab {
  const out: ConversionPairsByTab = { [SUMMARY_ID]: cleanConversionPairs(raw?.[SUMMARY_ID] ?? raw?.both) };
  for (const tab of tabs) out[tab.id] = cleanConversionPairs(raw?.[tab.id]);
  return out;
}

/* Short label for narrow mobile tabs: first word, or first two if they fit. */
function mobileTabLabel(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return name;
  const two = words.slice(0, 2).join(" ");
  if (words.length > 1 && two.length <= 11) return two;
  return words[0].length > 10 ? `${words[0].slice(0, 9)}…` : words[0];
}

function truncateName(name: string, max: number): string {
  return name.length > max ? `${name.slice(0, max - 1)}…` : name;
}

/* Bande ka naam: purani entries mai naam na ho to details, warna ye label. */
function personNameOf(row: { person?: string; details?: string }): string {
  const person = row.person?.trim();
  if (person) return person;
  const details = row.details?.trim();
  return details || tr("No Name Written", "Naam Nahi Likha");
}

const AVATAR_GRADIENTS = [
  "from-blue-500 to-indigo-600", "from-orange-500 to-rose-500", "from-emerald-500 to-teal-600",
  "from-fuchsia-500 to-purple-600", "from-amber-500 to-orange-600", "from-cyan-500 to-blue-600",
  "from-pink-500 to-rose-600", "from-lime-500 to-emerald-600",
];

function avatarGradient(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  return AVATAR_GRADIENTS[hash % AVATAR_GRADIENTS.length];
}

/* Category groups (parent) with sub-categories. Custom categories the user
   adds are merged into these groups (or create a new group). */
const BUILTIN_GROUPS: { name: string; subs: string[] }[] = [
  { name: "Travel", subs: ["Plane", "Train", "Taxi", "Bus", "Metro"] },
  { name: "Food", subs: ["Breakfast", "Lunch", "Dinner", "Food", "Coffee"] },
  { name: "Stay", subs: ["Hotel Bill"] },
  { name: "Shopping", subs: ["Shopping", "Gifts"] },
  { name: "Other", subs: ["SIM / Internet", "Other"] },
];

/* Old flat category names from the first draft, migrated to the new groups. */
const LEGACY_CATEGORY_MAP: Record<string, string> = {
  "Train Ticket": "Train",
  Flight: "Plane",
  Transport: "Bus",
};

function normalizeCategory(name: string): string {
  return LEGACY_CATEGORY_MAP[name] ?? name;
}

interface CustomCategory {
  id: string;
  group: string;
  name: string;
  icon?: string;
}

const CATEGORY_ICONS: Record<string, string> = {
  Plane: "✈️", Train: "🚆", Taxi: "🚕", Bus: "🚌", Metro: "🚇",
  Breakfast: "🥐", Lunch: "🍔", Dinner: "🍽️", Food: "🍔", Coffee: "☕",
  "Hotel Bill": "🏨", Shopping: "🛍️", Gifts: "🎁", "SIM / Internet": "📱", Other: "✨",
};
const GROUP_ICONS: Record<string, string> = {
  Travel: "✈️", Food: "🍔", Stay: "🏨", Shopping: "🛍️", Other: "✨",
};
const ICON_CHOICES = ["✈️","🚕","🚆","🚌","🏨","🍔","🥐","🍽️","☕","🛍️","🎁","📱","💊","🎟️","🧳","⛽","🅿️","🎢","🏖️","💇","✨"];
const TILE_GRADIENTS = [
  "from-blue-500 to-indigo-600", "from-orange-500 to-rose-500", "from-emerald-500 to-teal-600",
  "from-fuchsia-500 to-purple-600", "from-amber-500 to-orange-600", "from-cyan-500 to-blue-600",
  "from-pink-500 to-rose-600", "from-lime-500 to-emerald-600",
];

interface JourneyInfo {
  id: string;
  name: string;
  destination: string;
  startDate: string;
  endDate: string;
}

interface JourneyArchive {
  id: string;
  journey: JourneyInfo;
  savedAt: string;
  displayCurrency: Currency;
  summaries: Record<string, Record<string, number>> & { combined: Record<string, number> };
  tabs?: (ExpenseTab & { summary: Record<string, number> })[];
  expenses: Expense[];
  transfers: Transfer[];
  bifurcation: { group: string; personalPkr?: number; companyPkr?: number; perTabPkr?: Record<string, number>; totalPkr: number }[];
}

function journeyDays(j: { startDate: string; endDate: string }): number {
  const a = new Date(`${j.startDate}T00:00:00`).getTime();
  const b = new Date(`${j.endDate}T00:00:00`).getTime();
  if (Number.isNaN(a) || Number.isNaN(b) || b < a) return 0;
  return Math.round((b - a) / 86400000) + 1;
}

type ExpenseFilter =
  | { kind: "all" }
  | { kind: "group"; group: string }
  | { kind: "sub"; group: string; sub: string };

type Rates = Record<Currency, number>;

interface Settings {
  dashboard?: DashboardId;
  receivedAmount: number;
  receivedDate?: string;
  baseCurrency: Currency;
  convertCurrency: Currency;
  rates: Rates;
}

interface Expense {
  id: string;
  dashboard?: DashboardId;
  journeyId?: string;
  date: string;
  category: string;
  details: string;
  amount: number;
  currency: Currency;
  receiptNo?: string;
  proofNote?: string;
}

interface Transfer {
  id: string;
  dashboard?: DashboardId;
  journeyId?: string;
  date: string;
  direction: "in" | "out";
  person: string;
  details: string;
  amount: number;
  currency: Currency;
  receiptNo?: string;
  proofNote?: string;
}

interface DailyRate {
  id: string;
  date: string;
  rates: Rates;
}

interface RecordRow<T> {
  id: string;
  value: T;
  created_at?: string;
  updated_at?: string;
}

/* An action waiting for the user to tell that date's conversion rate.
   Nothing is added/changed until the rate modal is confirmed. */
type PendingRateAction =
  | { kind: "addExpense"; date: string; currency?: Currency }
  | { kind: "addTransfer"; date: string; currency?: Currency }
  | { kind: "expenseDate"; date: string; id: string; currency?: Currency }
  | { kind: "transferDate"; date: string; id: string; currency?: Currency }
  | { kind: "receivedDate"; date: string; currency?: Currency }
  | { kind: "calendar"; date: string; currency?: Currency }
  | { kind: "banner"; date: string; currency?: Currency };

/* ---------------------------------- seeds --------------------------------- */

const SEED_RATES: Rates = Object.fromEntries(CURRENCY_LIST.map((c) => [c.code, c.rate]));

const SEED_SETTINGS: Settings = {
  dashboard: "personal",
  receivedAmount: 1000,
  receivedDate: isoDaysAgo(0),
  baseCurrency: "USD",
  convertCurrency: "EUR",
  rates: { ...SEED_RATES },
};

const COMPANY_SEED_SETTINGS: Settings = {
  dashboard: "company",
  receivedAmount: 2000,
  receivedDate: isoDaysAgo(0),
  baseCurrency: "USD",
  convertCurrency: "EUR",
  rates: { ...SEED_RATES },
};

/* New tabs start from zero; the two original tabs keep their seeds. */
function defaultSettingsFor(dash: string, rates: Rates = SEED_RATES): Settings {
  if (dash === "personal") return { ...SEED_SETTINGS, rates: { ...rates } };
  if (dash === "company") return { ...COMPANY_SEED_SETTINGS, rates: { ...rates } };
  return {
    dashboard: dash, receivedAmount: 0, receivedDate: isoDaysAgo(0),
    baseCurrency: "USD", convertCurrency: "EUR", rates: { ...rates },
  };
}

function isoDaysAgo(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/* Example rates for yesterday, so calendar switching can be tested. */
const YESTERDAY_RATES: Rates = {
  ...SEED_RATES,
  USD: 278,
  EUR: 302,
  GBP: 353,
  AED: 75.8,
  SAR: 74.2,
};

function seedDailyRates(): DailyRate[] {
  return [
    { id: "local-daily-today", date: isoDaysAgo(0), rates: { ...SEED_RATES } },
    { id: "local-daily-yesterday", date: isoDaysAgo(1), rates: { ...YESTERDAY_RATES } },
  ];
}

function seedExpenses(): Expense[] {
  return [
    { id: "seed-exp-1", dashboard: "personal", date: isoDaysAgo(3), category: "Hotel Bill", details: "Hotel, 2 nights", amount: 180, currency: "EUR" },
    { id: "seed-exp-2", dashboard: "personal", date: isoDaysAgo(2), category: "Train", details: "Intercity train", amount: 45, currency: "EUR" },
    { id: "seed-exp-3", dashboard: "personal", date: isoDaysAgo(1), category: "Lunch", details: "Food / lunch", amount: 30, currency: "EUR" },
    { id: "seed-exp-4", dashboard: "personal", date: isoDaysAgo(0), category: "Taxi", details: "Taxi to station", amount: 25, currency: "EUR" },
  ];
}

function seedCompanyExpenses(): Expense[] {
  return [
    { id: "seed-company-exp-1", dashboard: "company", date: isoDaysAgo(3), category: "Plane", details: "Flight ticket", amount: 450, currency: "EUR" },
    { id: "seed-company-exp-2", dashboard: "company", date: isoDaysAgo(2), category: "Hotel Bill", details: "Hotel bill", amount: 300, currency: "EUR" },
    { id: "seed-company-exp-3", dashboard: "company", date: isoDaysAgo(1), category: "Taxi", details: "Taxi", amount: 40, currency: "EUR" },
    { id: "seed-company-exp-4", dashboard: "company", date: isoDaysAgo(0), category: "Lunch", details: "Food / lunch", amount: 35, currency: "EUR" },
  ];
}

function seedTransfers(): Transfer[] {
  return [
    { id: "seed-tr-1", dashboard: "personal", date: isoDaysAgo(4), direction: "in", person: "Company", details: "Travel advance", amount: 200, currency: "EUR" },
    { id: "seed-tr-2", dashboard: "personal", date: isoDaysAgo(2), direction: "in", person: "Friend", details: "Borrowed from friend", amount: 100, currency: "EUR" },
    { id: "seed-tr-3", dashboard: "personal", date: isoDaysAgo(0), direction: "out", person: "Friend", details: "Returned to friend", amount: 50, currency: "EUR" },
  ];
}

function seedCompanyTransfers(): Transfer[] {
  return [
    { id: "seed-company-tr-1", dashboard: "company", date: isoDaysAgo(3), direction: "in", person: "Company", details: "Company Advance", amount: 500, currency: "EUR" },
    { id: "seed-company-tr-2", dashboard: "company", date: isoDaysAgo(0), direction: "out", person: "Company", details: "Returned to Company", amount: 100, currency: "EUR" },
  ];
}

/* ----------------------------------- api ---------------------------------- */

/* GitHub Pages version: records are saved in this browser's localStorage.
   There is no server database on GitHub Pages, so data stays on the
   device/browser where it was entered. */
const DB_KEY = "creativezonedude-budget-app-db-v1";

interface LocalDb {
  collections: Record<string, RecordRow<unknown>[]>;
  idempotency: Record<string, { collection: string; id: string }>;
}

function loadDb(): LocalDb {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LocalDb>;
      return {
        collections: parsed.collections ?? {},
        idempotency: parsed.idempotency ?? {},
      };
    }
  } catch {
    /* corrupted storage falls back to a fresh database */
  }
  return { collections: {}, idempotency: {} };
}

function saveDb(db: LocalDb) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

async function api<T>(action: string, args: Record<string, unknown>): Promise<T> {
  const db = loadDb();
  const collection = String(args.collection ?? "items");
  const rows = db.collections[collection] ?? (db.collections[collection] = []);
  const now = new Date().toISOString();

  if (action === "records.list") {
    return { records: rows } as T;
  }
  if (action === "records.get") {
    return (rows.find((r) => r.id === String(args.id)) ?? null) as T;
  }
  if (action === "records.create") {
    const key = typeof args.idempotency_key === "string" ? args.idempotency_key : "";
    if (key && db.idempotency[key]) {
      const ref = db.idempotency[key];
      const existing = (db.collections[ref.collection] ?? []).find((r) => r.id === ref.id);
      if (existing) return existing as T;
    }
    const id =
      globalThis.crypto?.randomUUID?.() ??
      `rec-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    const row: RecordRow<unknown> = {
      id,
      value: args.value,
      created_at: now,
      updated_at: now,
    };
    rows.push(row);
    if (key) db.idempotency[key] = { collection, id };
    saveDb(db);
    return row as T;
  }
  if (action === "records.replace" || action === "records.put") {
    const id = String(args.id);
    let row = rows.find((r) => r.id === id);
    if (row) {
      row.value = args.value;
      row.updated_at = now;
    } else {
      row = { id, value: args.value, created_at: now, updated_at: now };
      rows.push(row);
    }
    saveDb(db);
    return row as T;
  }
  if (action === "records.delete") {
    const id = String(args.id);
    db.collections[collection] = rows.filter((r) => r.id !== id);
    for (const [key, ref] of Object.entries(db.idempotency)) {
      if (ref.collection === collection && ref.id === id) delete db.idempotency[key];
    }
    saveDb(db);
    return { deleted: true } as T;
  }
  throw new Error(`Unknown action: ${action}`);
}

const listRecords = <T,>(collection: string) =>
  api<{ records: RecordRow<T>[] }>("records.list", { collection });

/* -------------------------------- formatting ------------------------------- */

const ZERO_DECIMAL = new Set(["PKR", "JPY", "KRW", "KPW", "VND", "IDR", "CLP", "ISK", "HUF", "UGX", "TZS", "RWF", "BIF", "DJF", "GNF", "KMF", "MGA", "PYG", "VUV", "XAF", "XOF", "XPF"]);
const THREE_DECIMAL = new Set(["KWD", "OMR", "BHD", "JOD", "IQD", "LYD", "TND"]);

function fmt(value: number, currency: Currency): string {
  let decimals = ZERO_DECIMAL.has(currency) ? 0 : THREE_DECIMAL.has(currency) ? 3 : 2;
  /* Very small converted amounts stay readable instead of showing 0.00. */
  if (value !== 0 && Math.abs(value) < 0.01) decimals = 4;
  if (value !== 0 && Math.abs(value) < 0.0001) decimals = 6;
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function fmtRate(value: number): string {
  return value.toLocaleString("en-US", { maximumFractionDigits: 6 });
}

/* Cross rate line, e.g. 1 USD = 3.6711 AED / 1 USD = 279 PKR. */
function fmtCross(value: number): string {
  if (!Number.isFinite(value) || value === 0) return "0";
  if (Math.abs(value) >= 100)
    return value.toLocaleString("en-US", { maximumFractionDigits: 2 });
  if (Math.abs(value) >= 0.01) return value.toFixed(4);
  return value.toFixed(6);
}

function prettyDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function shortDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function longDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

/* One saved rate set per date; newest first. */
function dedupeDailyRates(rows: DailyRate[]): DailyRate[] {
  const byDate = new Map<string, DailyRate>();
  for (const row of rows) byDate.set(row.date, row);
  return [...byDate.values()].sort((a, b) => b.date.localeCompare(a.date));
}

/* Starting point for a date with no saved rate: the most recent saved
   rate on or before it, otherwise the earliest saved rate after it. */
function rateSourceFor(daily: DailyRate[], date: string): DailyRate | undefined {
  const sorted = [...daily].sort((a, b) => a.date.localeCompare(b.date));
  let source: DailyRate | undefined;
  for (const row of sorted) {
    if (row.date <= date) source = row;
  }
  return source ?? sorted[0];
}

const inputCls =
  "w-full min-w-0 max-w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 text-sm text-[var(--ink)] outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-soft)]";
const labelCls = "block text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]";

/* Info line above the Bill / Receipt fields: this app has no attachment
   option — bill number and proof note are text only. */
function ProofInfoLine() {
  return (
    <p className="flex items-start gap-1.5 rounded-xl bg-[var(--primary-soft)] px-3 py-2 text-[13px] font-semibold leading-snug text-[var(--primary-dark)] [overflow-wrap:anywhere]">
      <span aria-hidden="true" className="shrink-0">📎</span>
      <span>{tr("Attachment option is not available in this app yet. Write bill no. and proof note here.", "Attachment option abhi is app mai nahi hai. Bill no. aur proof note yahan likhen.")}</span>
    </p>
  );
}

/* ----------------------------------- app ----------------------------------- */

export default function App() {
  const [lang, setLangState] = useState<Lang>("en");
  UI_LANG = lang;
  const L = tr;
  const [langOpen, setLangOpen] = useState(false);
  const [langQuery, setLangQuery] = useState("");
  const [splash, setSplash] = useState<"show" | "fade" | "gone">("show");
  const rootRef = useRef<HTMLDivElement>(null);
  const textOrigRef = useRef(new WeakMap<Text, { orig: string; rendered: string }>());
  const attrOrigRef = useRef(new WeakMap<Element, Map<string, { orig: string; rendered: string }>>());
  const [activeTab, setActiveTabState] = useState<TabId>("personal");
  const [summaryCurrency, setSummaryCurrency] = useState<Currency>("USD");
  /* Main panel display currency (meri batayi hui currency), shared by all tabs. */
  const [displayCurrency, setDisplayCurrency] = useState<Currency>("USD");
  const [pendingRate, setPendingRate] = useState<PendingRateAction | null>(null);
  const [modalRates, setModalRates] = useState<Rates>({ ...SEED_RATES });
  const [modalLastRates, setModalLastRates] = useState<Rates>({ ...SEED_RATES });
  const [modalError, setModalError] = useState<string | null>(null);
  const [modalSaving, setModalSaving] = useState(false);
  const [tabs, setTabs] = useState<ExpenseTab[]>(DEFAULT_TABS);
  const [conversionPairsByTab, setConversionPairsByTab] = useState<ConversionPairsByTab>(() =>
    cleanConversionPairsByTab(null),
  );
  const [editNamesOpen, setEditNamesOpen] = useState(false);
  const [draftNames, setDraftNames] = useState<TabNames>(() => namesFromTabs(DEFAULT_TABS));
  const [nameMessage, setNameMessage] = useState<string | null>(null);
  const [inlineEditTab, setInlineEditTab] = useState<TabId | null>(null);
  const [inlineDraft, setInlineDraft] = useState("");
  const [tabModal, setTabModal] = useState<null | { mode: "add" } | { mode: "edit"; id: string }>(null);
  const [tabForm, setTabForm] = useState({ name: "", icon: "👩", colorIndex: 2, error: null as string | null });
  const [tabMenuId, setTabMenuId] = useState<string | null>(null);
  const [removeTabId, setRemoveTabId] = useState<string | null>(null);
  const [tabMessage, setTabMessage] = useState<string | null>(null);
  /* Summary click-down bars: all closed by default. */
  const [openSummarySections, setOpenSummarySections] = useState<Record<string, boolean>>({});
  /* Journey lifecycle */
  const [journey, setJourney] = useState<JourneyInfo | null>({
    id: "current-journey", name: "Current Journey", destination: "",
    startDate: isoDaysAgo(4), endDate: isoDaysAgo(0),
  });
  const [archives, setArchives] = useState<JourneyArchive[]>([]);
  const [journeyModal, setJourneyModal] = useState<null | "end" | "newWarn" | "newForm" | "edit" | "records">(null);
  const [archiveViewId, setArchiveViewId] = useState<string | null>(null);
  const [archiveDeleteId, setArchiveDeleteId] = useState<string | null>(null);
  const [journeyBusy, setJourneyBusy] = useState(false);
  const [journeyError, setJourneyError] = useState<string | null>(null);
  const [journeyForm, setJourneyForm] = useState({ name: "", destination: "", startDate: isoDaysAgo(0), endDate: isoDaysAgo(0) });
  const [discardConfirm, setDiscardConfirm] = useState(false);
  const [showRateCalendar, setShowRateCalendar] = useState(false);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [showSummaryTable, setShowSummaryTable] = useState(false);
  const [newCatIcon, setNewCatIcon] = useState("✨");
  /* Easy expense wizard */
  const [wizard, setWizard] = useState<null | {
    step: 1 | 2; editingId: string | null; category: string; amount: string;
    currency: Currency; date: string; details: string; receiptNo: string; proofNote: string;
  }>(null);
  const wizardDraftRef = useRef<null | Omit<Expense, "id">>(null);
  /* Paisay Milay (➕) / Paisay Diye (➖) entry form; sign button se fix hota hai. */
  const [transferForm, setTransferForm] = useState<null | {
    editingId: string | null; direction: "in" | "out"; person: string; amount: string;
    currency: Currency; date: string; details: string; receiptNo: string; error: string | null;
  }>(null);
  const transferDraftRef = useRef<null | Omit<Transfer, "id">>(null);
  const [personFilterByDash, setPersonFilterByDash] = useState<Record<string, string | null>>({});
  const [settingsByDash, setSettingsByDash] = useState<Record<string, Settings>>({
    personal: SEED_SETTINGS,
    company: COMPANY_SEED_SETTINGS,
  });
  const [expenses, setExpenses] = useState<Expense[]>(() => [...seedExpenses(), ...seedCompanyExpenses()]);
  const [transfers, setTransfers] = useState<Transfer[]>(() => [...seedTransfers(), ...seedCompanyTransfers()]);
  const [settingsIds, setSettingsIds] = useState<Record<string, string | null>>({});
  const [prefsId, setPrefsId] = useState<string | null>(null);
  const [customCategories, setCustomCategories] = useState<CustomCategory[]>([]);
  const [dailyRates, setDailyRates] = useState<DailyRate[]>(seedDailyRates);
  const [extraRateCurrencies, setExtraRateCurrencies] = useState<Currency[]>([]);
  const [selectedRateDate, setSelectedRateDate] = useState<string>(() => isoDaysAgo(0));
  const [rateSourceDate, setRateSourceDate] = useState<string>(() => isoDaysAgo(0));
  const [rateMessage, setRateMessage] = useState<string | null>(null);
  const [newCatName, setNewCatName] = useState("");
  const [newCatGroup, setNewCatGroup] = useState("Travel");
  const [newGroupName, setNewGroupName] = useState("");
  const [catMessage, setCatMessage] = useState<string | null>(null);
  const [filterByDash, setFilterByDash] = useState<Record<string, ExpenseFilter>>({});
  const [bifGroupByDash, setBifGroupByDash] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);
  const [exportToast, setExportToast] = useState<string | null>(null);
  const exportToastTimerRef = useRef<number | undefined>(undefined);
  const onlineRef = useRef(false);
  const prefsIdRef = useRef<string | null>(null);
  const prefsChainRef = useRef<Promise<void>>(Promise.resolve());
  const idemRef = useRef(0);
  const inlineCancelRef = useRef(false);

  /* Active tab views over the shared record lists. Rows without a
     dashboard are legacy rows and belong to Personal. */
  const tabNames = namesFromTabs(tabs);
  const isSummary = activeTab === SUMMARY_ID;
  /* On Summary there is no editing; fall back to the first tab's settings
     (rates are shared anyway) for the conversion bars and calendar. */
  const dashTab: DashboardId =
    isSummary || !tabs.some((t) => t.id === activeTab) ? (tabs[0]?.id ?? "personal") : activeTab;
  const settings = settingsByDash[dashTab] ?? defaultSettingsFor(dashTab);
  const filter = filterByDash[dashTab] ?? { kind: "all" as const };
  const bifGroup = bifGroupByDash[dashTab] ?? "All";
  const activeExpenseTab = tabs.find((t) => t.id === activeTab);
  const activeIcon = isSummary ? "📊" : (activeExpenseTab?.icon ?? "🧑");
  const isPersonal = dashTab === "personal";
  const tabIdSet = new Set(tabs.map((t) => t.id));
  const activeExpenses = isSummary
    ? expenses.filter((r) => tabIdSet.has(r.dashboard ?? "personal"))
    : expenses.filter((r) => (r.dashboard ?? "personal") === activeTab);
  const activeTransfers = isSummary
    ? transfers.filter((r) => tabIdSet.has(r.dashboard ?? "personal"))
    : transfers.filter((r) => (r.dashboard ?? "personal") === activeTab);

  const setFilter = (next: ExpenseFilter) =>
    setFilterByDash((prev) => ({ ...prev, [dashTab]: next }));
  const setBifGroup = (next: string) =>
    setBifGroupByDash((prev) => ({ ...prev, [dashTab]: next }));

  /* Rates are shared: applying new rates updates every tab's settings. */
  const applySharedRates = (nextRates: Rates) =>
    setSettingsByDash((prev) =>
      Object.fromEntries(
        Object.entries(prev).map(([id, s]) => [id, { ...s, rates: { ...nextRates } }]),
      ),
    );

  const { receivedAmount, baseCurrency, convertCurrency, rates } = settings;

  /* Built-in groups + the user's own categories/groups, merged in order. */
  const allGroups = useMemo(() => {
    const groups = BUILTIN_GROUPS.map((g) => ({ name: g.name, subs: [...g.subs] }));
    for (const cat of customCategories) {
      let group = groups.find((g) => g.name.toLowerCase() === cat.group.toLowerCase());
      if (!group) {
        group = { name: cat.group, subs: [] };
        groups.push(group);
      }
      if (!group.subs.some((s) => s.toLowerCase() === cat.name.toLowerCase())) {
        group.subs.push(cat.name);
      }
    }
    return groups;
  }, [customCategories]);

  const groupOfCategory = (category: string): string =>
    allGroups.find((g) => g.subs.includes(category))?.name ?? "Other";

  const isCustomCategory = (group: string, sub: string): CustomCategory | undefined =>
    customCategories.find(
      (c) => c.group.toLowerCase() === group.toLowerCase() && c.name.toLowerCase() === sub.toLowerCase(),
    );

  /* ------------------------------ persistence ----------------------------- */

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [s, e, t, c, d, pRaw, arch] = await Promise.all([
          listRecords<Settings>("settings"),
          listRecords<Omit<Expense, "id">>("expenses"),
          listRecords<Omit<Transfer, "id">>("transfers"),
          listRecords<Omit<CustomCategory, "id">>("categories"),
          listRecords<Omit<DailyRate, "id">>("daily_rates"),
          listRecords<{ activeTab?: TabId; tabs?: ExpenseTab[]; tabNames?: Partial<Record<string, string>>; displayCurrency?: Currency; journey?: JourneyInfo | null; journeyState?: "active" | "none"; conversionPairs?: Record<string, ConversionPair[]>; language?: Lang }>("preferences"),
          listRecords<Omit<JourneyArchive, "id">>("journey_archives").catch(() => ({ records: [] as RecordRow<Omit<JourneyArchive, "id">>[] })),
        ]);
        /* If duplicate preferences records ever got created, the newest one
           wins — picking an old one would resurrect removed tabs / lose
           added tabs on reload. */
        const p = {
          records: [...pRaw.records].sort((a, b) =>
            String(b.updated_at ?? b.created_at ?? "").localeCompare(
              String(a.updated_at ?? a.created_at ?? ""),
            ),
          ),
        };
        if (!cancelled) {
          setArchives(arch.records.map((r) => ({ id: r.id, ...r.value })));
          if (p.records[0]?.value.journeyState === "none") setJourney(null);
          else if (p.records[0]?.value.journey) setJourney(p.records[0].value.journey);
          else {
            const dates = [...e.records.map((r) => r.value.date), ...t.records.map((r) => r.value.date)].sort();
            setJourney({
              id: "current-journey", name: "Current Journey", destination: "",
              startDate: dates[0] ?? isoDaysAgo(0), endDate: dates[dates.length - 1] ?? isoDaysAgo(0),
            });
          }
        }
        if (cancelled) return;
        onlineRef.current = true;

        /* Remember the user's tabs, last active tab and edited names. */
        const loadedTabs = cleanTabs(p.records[0]?.value.tabs, p.records[0]?.value.tabNames);
        setTabs(loadedTabs);
        if (p.records[0]) {
          setPrefsId(p.records[0].id);
          prefsIdRef.current = p.records[0].id;
          const savedLang =
            p.records[0].value.language === "ur" ? "ur-Latn" : p.records[0].value.language;
          if (savedLang && LANGUAGE_MAP[savedLang]) {
            setLangState(savedLang);
          }
          const savedActive = p.records[0].value.activeTab;
          if (savedActive === SUMMARY_ID || savedActive === "both") {
            setActiveTabState(SUMMARY_ID);
          } else if (savedActive && loadedTabs.some((t) => t.id === savedActive)) {
            setActiveTabState(savedActive);
          } else {
            /* Saved active tab was removed: fall back to first remaining. */
            setActiveTabState(loadedTabs[0].id);
          }
          setDraftNames(namesFromTabs(loadedTabs));
          setConversionPairsByTab(cleanConversionPairsByTab(p.records[0].value.conversionPairs, loadedTabs));
          if (p.records[0].value.displayCurrency && CURRENCY_MAP[p.records[0].value.displayCurrency]) {
            setDisplayCurrency(p.records[0].value.displayCurrency);
            setSummaryCurrency(p.records[0].value.displayCurrency);
          }
        }

        /* Existing data (no dashboard field) migrates to Personal. */
        const settingsRecByDash = new Map(
          s.records.map((r) => [r.value.dashboard ?? "personal", r] as const),
        );
        const personalRec = settingsRecByDash.get("personal");
        const companyRec = settingsRecByDash.get("company");
        const sharedRates: Rates = {
          ...SEED_RATES,
          ...(personalRec?.value.rates ?? companyRec?.value.rates ?? s.records[0]?.value.rates ?? {}),
          PKR: 1,
        };
        let nextExpenses: Expense[] = e.records.map((r) => ({
          id: r.id,
          ...r.value,
          dashboard: r.value.dashboard ?? "personal",
          category: normalizeCategory(r.value.category),
        }));
        let nextTransfers: Transfer[] = t.records.map((r) => ({
          id: r.id,
          ...r.value,
          dashboard: r.value.dashboard ?? "personal",
        }));
        const nextSettings: Record<string, Settings> = {};
        const nextIds: Record<string, string | null> = {};
        for (const tab of loadedTabs) {
          const rec = settingsRecByDash.get(tab.id);
          nextSettings[tab.id] = rec
            ? { ...defaultSettingsFor(tab.id, sharedRates), ...rec.value, dashboard: tab.id, rates: { ...sharedRates } }
            : defaultSettingsFor(tab.id, sharedRates);
          nextIds[tab.id] = rec?.id ?? null;
        }

        const createSeededDashboard = async (dash: DashboardId) => {
          const seedSettings = defaultSettingsFor(dash, sharedRates);
          const created = await api<RecordRow<Settings>>("records.create", {
            collection: "settings",
            value: { ...seedSettings, rates: { ...sharedRates } },
            idempotency_key: dash === "personal" ? "seed-settings-v1" : dash === "company" ? "seed-company-settings-v1" : `settings-${dash}`,
          });
          nextIds[dash] = created.id;
          nextSettings[dash] = { ...seedSettings, ...created.value, dashboard: dash, rates: { ...sharedRates } };
          const expSeeds = dash === "personal" ? seedExpenses() : seedCompanyExpenses();
          for (const [i, row] of expSeeds.entries()) {
            const { id: _id, ...value } = row;
            const rec = await api<RecordRow<Omit<Expense, "id">>>("records.create", {
              collection: "expenses",
              value,
              idempotency_key: dash === "personal" ? `seed-expense-v1-${i}` : `seed-company-expense-v1-${i}`,
            });
            nextExpenses = [...nextExpenses, { id: rec.id, ...rec.value }];
          }
          const trSeeds = dash === "personal" ? seedTransfers() : seedCompanyTransfers();
          for (const [i, row] of trSeeds.entries()) {
            const { id: _id, ...value } = row;
            const rec = await api<RecordRow<Omit<Transfer, "id">>>("records.create", {
              collection: "transfers",
              value,
              idempotency_key: dash === "personal" ? `seed-transfer-v1-${i}` : `seed-company-transfer-v1-${i}`,
            });
            nextTransfers = [...nextTransfers, { id: rec.id, ...rec.value }];
          }
        };

        /* Seed only tabs that still exist: a removed tab never comes back.
           Pre-dynamic saves (no tabs array) still seed Company once. */
        const preDynamic = !p.records[0] || !p.records[0].value.tabs;
        if (!personalRec && loadedTabs.some((t) => t.id === "personal")) {
          if (e.records.length === 0 && t.records.length === 0) {
            await createSeededDashboard("personal");
          } else {
            const created = await api<RecordRow<Settings>>("records.create", {
              collection: "settings",
              value: nextSettings.personal,
              idempotency_key: "seed-settings-v1",
            });
            nextIds.personal = created.id;
          }
        }
        if (!companyRec && preDynamic && loadedTabs.some((t) => t.id === "company")) {
          await createSeededDashboard("company");
        }
        if (cancelled) return;

        /* Persist migrations once: legacy category names and dashboard. */
        for (const row of nextExpenses) {
          const original = e.records.find((r) => r.id === row.id);
          if (original && (original.value.category !== row.category || !original.value.dashboard)) {
            const { id, ...value } = row;
            void api("records.replace", { collection: "expenses", id, value }).catch(() => undefined);
          }
        }
        for (const row of nextTransfers) {
          const original = t.records.find((r) => r.id === row.id);
          if (original && !original.value.dashboard) {
            const { id, ...value } = row;
            void api("records.replace", { collection: "transfers", id, value }).catch(() => undefined);
          }
        }
        if (personalRec && !personalRec.value.dashboard && nextSettings.personal) {
          void api("records.replace", {
            collection: "settings",
            id: personalRec.id,
            value: nextSettings.personal,
          }).catch(() => undefined);
        }

        setSettingsIds(nextIds);
        setSettingsByDash(nextSettings);
        setExpenses(nextExpenses);
        setTransfers(nextTransfers);
        setCustomCategories(c.records.map((r) => ({ id: r.id, ...r.value })));

        /* Rates saved by calendar date. First time: seed today (from the
           current settings rates) and yesterday's example rates. */
        const todayIso = isoDaysAgo(0);
        const baseRates: Rates = { ...sharedRates };
        let daily = dedupeDailyRates(
          d.records.map((r) => ({
            id: r.id,
            ...r.value,
            rates: { ...SEED_RATES, ...r.value.rates, PKR: 1 },
          })),
        );
        if (daily.length === 0) {
          const seedDaily: Omit<DailyRate, "id">[] = [
            { date: todayIso, rates: baseRates },
            { date: isoDaysAgo(1), rates: { ...YESTERDAY_RATES } },
          ];
          try {
            const created: DailyRate[] = [];
            for (const row of seedDaily) {
              const rec = await api<RecordRow<Omit<DailyRate, "id">>>("records.create", {
                collection: "daily_rates",
                value: row,
                idempotency_key: `daily-rate-seed-${row.date}`,
              });
              created.push({ id: rec.id, ...rec.value });
            }
            daily = dedupeDailyRates(created);
          } catch {
            daily = seedDaily.map((row, i) => ({ id: `local-daily-${i}`, ...row }));
          }
          if (cancelled) return;
          setDailyRates(daily);
          setSelectedRateDate(todayIso);
          setRateSourceDate(todayIso);
          applySharedRates(baseRates);
        } else {
          if (cancelled) return;
          setDailyRates(daily);
          setSelectedRateDate(todayIso);
          const source = rateSourceFor(daily, todayIso);
          if (source) {
            setRateSourceDate(source.date);
            applySharedRates(source.rates);
          }
        }
      } catch {
        // Preview before publishing: keep the seeded draft editable in memory.
        if (!cancelled) {
          onlineRef.current = false;
          setNotice(tr("Draft preview — changes are not saved yet. Once published, everything you enter is kept.", "Draft preview — changes abhi save nahi hotay. Publish honay ke baad sab kuch save rahega."));
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  function reportSaveError() {
    setNotice(L("Could not save that change. Check your connection and try again.", "Ye change save nahi ho saka. Connection check kar ke dobara try karain."));
  }

  async function persistSettings(next: Settings, dash: DashboardId = dashTab) {
    if (!onlineRef.current) return;
    const value: Settings = { ...next, dashboard: dash };
    try {
      const existingId = settingsIds[dash];
      if (existingId) {
        await api("records.replace", { collection: "settings", id: existingId, value });
      } else {
        const rec = await api<RecordRow<Settings>>("records.create", {
          collection: "settings",
          value,
          idempotency_key: dash === "personal" ? "seed-settings-v1" : dash === "company" ? "seed-company-settings-v1" : `settings-${dash}`,
        });
        setSettingsIds((prev) => ({ ...prev, [dash]: rec.id }));
      }
    } catch {
      reportSaveError();
    }
  }

  function updateSettings(patch: Partial<Settings>, saveNow = false) {
    if (patch.rates) {
      /* Shared rate: every tab sees it; amounts stay separate.
         Any other patched field (e.g. receivedDate) applies to this tab. */
      const { rates: nextRates, ...rest } = patch;
      setSettingsByDash((prev) => {
        const out: Record<string, Settings> = {};
        for (const tab of tabs) {
          out[tab.id] = {
            ...(prev[tab.id] ?? defaultSettingsFor(tab.id)),
            rates: { ...nextRates },
            ...(dashTab === tab.id ? rest : {}),
          };
        }
        return out;
      });
      if (saveNow) void persistSettings({ ...settings, ...patch, rates: nextRates });
      return;
    }
    const next = { ...settings, ...patch, dashboard: dashTab };
    setSettingsByDash((prev) => ({ ...prev, [dashTab]: next }));
    if (saveNow) void persistSettings(next);
  }

  /* Tabs + active tab + names live in one preferences record; always save
     together so one never wipes the other. */
  async function persistPreferences(
    nextTab: TabId,
    nextNames: TabNames,
    nextDisplay: Currency = displayCurrency,
    nextJourney: JourneyInfo | null = journey,
    nextPairs: ConversionPairsByTab = conversionPairsByTab,
    nextLang: Lang = lang,
    nextTabs: ExpenseTab[] = tabs,
  ) {
    if (!onlineRef.current) return;
    const value = {
      activeTab: nextTab, tabs: nextTabs, tabNames: nextNames, displayCurrency: nextDisplay,
      journey: nextJourney, journeyState: nextJourney ? ("active" as const) : ("none" as const),
      conversionPairs: nextPairs, language: nextLang,
    };
    /* Serialize preference writes: add/remove/rename/switch in quick
       succession must land in call order, otherwise an older save can
       overwrite the newest tabs array and the change vanishes on reload.
       The id lives in a ref so a second save never creates a duplicate
       preferences record while the first create is still in flight. */
    prefsChainRef.current = prefsChainRef.current.then(async () => {
      try {
        const existingId = prefsIdRef.current ?? prefsId;
        if (existingId) {
          await api("records.replace", { collection: "preferences", id: existingId, value });
        } else {
          const rec = await api<RecordRow<typeof value>>("records.create", {
            collection: "preferences",
            value,
            idempotency_key: "active-tab-v1",
          });
          prefsIdRef.current = rec.id;
          setPrefsId(rec.id);
        }
      } catch {
        reportSaveError();
      }
    });
    return prefsChainRef.current;
  }

  /* Language switch: whole app re-renders in the new language instantly,
     and the choice is saved in preferences for the next visit. */
  function changeLanguage(next: Lang) {
    setLangState(next);
    UI_LANG = next;
    setLangOpen(false);
    setLangQuery("");
    setRateMessage(null);
    setCatMessage(null);
    setNameMessage(null);
    setJourneyError(null);
    setModalError(null);
    void persistPreferences(activeTab, tabNames, displayCurrency, journey, conversionPairsByTab, next);
  }

  /* Splash intro: logo page fades away to the first dashboard. */
  useEffect(() => {
    document.title = "@creativezonedude BUDGET APP";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fade = window.setTimeout(() => setSplash((s) => (s === "show" ? "fade" : s)), reduced ? 400 : 2600);
    const gone = window.setTimeout(() => setSplash("gone"), reduced ? 700 : 3350);
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(gone);
    };
  }, []);

  /* Whole-app translation: walks rendered text/attributes and swaps known
     UI phrases for the selected language, so hardcoded strings, modals,
     placeholders and archived views all change too. User-entered text only
     changes if it exactly matches a UI phrase. Numbers/currency codes and
     [data-no-translate] subtrees (language names, brand) are left alone. */
  useEffect(() => {
    const root = rootRef.current;
    if (!root || lang === "en") return;
    const map = translationMap(lang);
    if (map.size === 0) return;
    const fragments = [...map.entries()]
      .filter(([k]) => k.length >= 9)
      .sort((a, b) => b[0].length - a[0].length);
    const translate = (raw: string): string => {
      const lead = raw.match(/^\s*/)?.[0] ?? "";
      const trail = raw.match(/\s*$/)?.[0] ?? "";
      const core = raw.trim();
      if (!core || !/\p{L}/u.test(core)) return raw;
      const exact = map.get(core);
      if (exact) return lead + exact + trail;
      const m = core.match(/^([^\p{L}\p{N}]+)(.*)$/u);
      if (m) {
        const hit = map.get(m[2].trim());
        if (hit) return lead + m[1] + hit + trail;
      }
      let out = core;
      for (const [k, v] of fragments) {
        if (out.includes(k)) out = out.split(k).join(v);
      }
      return out === core ? raw : lead + out + trail;
    };
    const skipped = (el: Element | null) =>
      !el || !!el.closest("[data-no-translate],script,style,textarea");
    const scan = () => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const nodes: Text[] = [];
      while (walker.nextNode()) nodes.push(walker.currentNode as Text);
      for (const node of nodes) {
        if (skipped(node.parentElement)) continue;
        const stored = textOrigRef.current.get(node);
        const orig = stored && node.data === stored.rendered ? stored.orig : node.data;
        const rendered = translate(orig);
        textOrigRef.current.set(node, { orig, rendered });
        if (node.data !== rendered) node.data = rendered;
      }
      root.querySelectorAll("[placeholder],[aria-label],[title]").forEach((el) => {
        if (skipped(el)) return;
        for (const attr of ["placeholder", "aria-label", "title"]) {
          const current = el.getAttribute(attr);
          if (!current) continue;
          let perEl = attrOrigRef.current.get(el);
          if (!perEl) {
            perEl = new Map();
            attrOrigRef.current.set(el, perEl);
          }
          const stored = perEl.get(attr);
          const orig = stored && current === stored.rendered ? stored.orig : current;
          const rendered = translate(orig);
          perEl.set(attr, { orig, rendered });
          if (current !== rendered) el.setAttribute(attr, rendered);
        }
      });
    };
    scan();
    let raf = 0;
    const observer = new MutationObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(scan);
    });
    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["placeholder", "aria-label", "title"],
    });
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [lang]);

  function switchTab(tab: TabId) {
    if (tab === activeTab) return;
    setActiveTabState(tab);
    setCatMessage(null);
    setTabMenuId(null);
    /* Clean view every time Summary is opened. */
    if (tab === SUMMARY_ID) setOpenSummarySections({});
    void persistPreferences(tab, tabNames);
  }

  /* Main panel currency: big amounts everywhere follow this selection,
     and the Both Summary table default follows it too. */
  function changeDisplayCurrency(next: Currency) {
    setDisplayCurrency(next);
    setSummaryCurrency(next);
    void persistPreferences(activeTab, tabNames, next);
  }

  /* Main Conversion pairs: sirf current tab ke pairs badaltay hain, save bhi usi tab ke. */
  function updateConversionPairs(nextPairs: ConversionPair[]) {
    const next: ConversionPairsByTab = { ...conversionPairsByTab, [activeTab]: nextPairs };
    setConversionPairsByTab(next);
    void persistPreferences(activeTab, tabNames, displayCurrency, journey, next);
  }

  function changeConversionPair(index: number, patch: Partial<ConversionPair>) {
    updateConversionPairs(
      (conversionPairsByTab[activeTab] ?? cleanConversionPairs(null)).map((pair, i) => (i === index ? { ...pair, ...patch } : pair)),
    );
  }

  function swapConversionPair(index: number) {
    const pair = (conversionPairsByTab[activeTab] ?? [])[index];
    if (pair) changeConversionPair(index, { from: pair.to, to: pair.from });
  }

  function addConversionCard() {
    updateConversionPairs([...(conversionPairsByTab[activeTab] ?? cleanConversionPairs(null)), { from: "USD", to: "AED" }]);
  }

  function removeConversionCard(index: number) {
    const pairs = conversionPairsByTab[activeTab] ?? [];
    if (pairs.length <= 1) return;
    updateConversionPairs(pairs.filter((_, i) => i !== index));
  }

  /* Card par PKR rate edit karne se woh rate selected Rate Date ke liye save ho jata hai. */
  function commitCardRate(currency: Currency, rawValue: string) {
    if (currency === "PKR") return;
    const value = Number(rawValue) || 0;
    if (!(value > 0)) {
      const fallback =
        dailyRates.find((r) => r.date === selectedRateDate)?.rates[currency] ??
        currencyInfo(currency).rate;
      updateRate(currency, fallback);
      return;
    }
    const nextRates: Rates = { ...rates, [currency]: value, PKR: 1 };
    updateSettings({ rates: nextRates });
    void saveRateForDate(selectedRateDate, nextRates, true).then((ok) =>
      setRateMessage(
        ok
          ? `Saved for ${shortDate(selectedRateDate)}.`
          : "Could not save that rate. Check your connection and try again.",
      ),
    );
  }

  /* ----------------------------- editable tab names ----------------------------- */

  function applyTabs(nextTabs: ExpenseTab[], nextActive: TabId = activeTab, nextPairs: ConversionPairsByTab = conversionPairsByTab) {
    setTabs(nextTabs);
    setDraftNames(namesFromTabs(nextTabs));
    void persistPreferences(nextActive, namesFromTabs(nextTabs), displayCurrency, journey, nextPairs, lang, nextTabs);
  }

  function applyTabNames(next: TabNames) {
    applyTabs(tabs.map((t) => {
      const name = cleanTabName(next[t.id], t.name);
      return { ...t, name, custom: t.custom || name !== t.name };
    }));
  }

  function openEditNames() {
    setDraftNames({ ...tabNames });
    setNameMessage(null);
    setEditNamesOpen(true);
  }

  function saveDraftNames() {
    if (tabs.some((t) => !(draftNames[t.id] ?? "").trim())) {
      setNameMessage("Tab name cannot be empty — type a name for every tab, or Cancel to keep the old names.");
      return;
    }
    applyTabNames(draftNames);
    setEditNamesOpen(false);
    setNameMessage("Tab names saved.");
  }

  function resetDraftNames() {
    setDraftNames(namesFromTabs(tabs.map((t) => {
      const def = DEFAULT_TABS.find((d) => d.id === t.id);
      return def ? { ...t, name: def.name } : t;
    })));
    setNameMessage("Default names filled in — tap Save Names to apply them.");
  }

  /* ------------------------- add / edit / remove tabs ------------------------- */

  function openAddTab() {
    setTabMenuId(null);
    if (tabs.length >= MAX_TABS) {
      setTabMessage(L(`Maximum ${MAX_TABS} tabs — remove a tab first, then add a new one.`, `Zyada se zyada ${MAX_TABS} tabs — pehle ek tab remove karain, phir naya add karain.`));
      return;
    }
    setTabMessage(null);
    setTabForm({ name: "", icon: "👩", colorIndex: tabs.length % TAB_COLORS.length, error: null });
    setTabModal({ mode: "add" });
  }

  function openEditTab(tab: ExpenseTab) {
    setTabMenuId(null);
    const idx = TAB_COLORS.findIndex((c) => c.color === tab.color);
    setTabForm({ name: tab.name, icon: tab.icon, colorIndex: idx >= 0 ? idx : 0, error: null });
    setTabModal({ mode: "edit", id: tab.id });
  }

  function saveTabModal() {
    if (!tabModal) return;
    const name = tabForm.name.trim().slice(0, MAX_TAB_NAME);
    if (!name) {
      setTabForm({ ...tabForm, error: L("Type a tab name, e.g. Mom, Dad, Brother.", "Tab ka naam likhen, e.g. Mom, Dad, Brother.") });
      return;
    }
    const palette = TAB_COLORS[tabForm.colorIndex % TAB_COLORS.length];
    if (tabModal.mode === "edit") {
      applyTabs(tabs.map((t) => (t.id === tabModal.id ? { ...t, name, icon: tabForm.icon, ...palette, custom: true } : t)));
      setTabModal(null);
      setTabMessage(L("Tab saved.", "Tab save ho gaya."));
      return;
    }
    if (tabs.length >= MAX_TABS) {
      setTabForm({ ...tabForm, error: L(`Maximum ${MAX_TABS} tabs — remove a tab first.`, `Zyada se zyada ${MAX_TABS} tabs — pehle ek tab remove karain.`) });
      return;
    }
    const id = `tab-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const newTab: ExpenseTab = { id, name, icon: tabForm.icon, ...palette, custom: true };
    const nextTabs = [...tabs, newTab];
    const nextPairs = { ...conversionPairsByTab, [id]: cleanConversionPairs(null) };
    setConversionPairsByTab(nextPairs);
    setSettingsByDash((prev) => ({ ...prev, [id]: defaultSettingsFor(id, rates) }));
    setActiveTabState(id);
    setTabModal(null);
    setTabMessage(null);
    applyTabs(nextTabs, id, nextPairs);
    if (onlineRef.current) {
      void api<RecordRow<Settings>>("records.create", {
        collection: "settings",
        value: defaultSettingsFor(id, rates),
        idempotency_key: `settings-${id}`,
      }).then((rec) => setSettingsIds((prev) => ({ ...prev, [id]: rec.id }))).catch(() => reportSaveError());
    }
  }

  function requestRemoveTab(tab: ExpenseTab) {
    setTabMenuId(null);
    if (tabs.length <= 1) {
      setTabMessage(L("At least 1 tab must stay — this last tab cannot be removed.", "Kam se kam 1 tab rehna chahiye — ye akhri tab remove nahi ho sakta."));
      return;
    }
    setTabMessage(null);
    setRemoveTabId(tab.id);
  }

  async function removeTab(id: string) {
    const nextTabs = tabs.filter((t) => t.id !== id);
    if (nextTabs.length === 0) {
      setRemoveTabId(null);
      setTabMessage(L("At least 1 tab must stay — this last tab cannot be removed.", "Kam se kam 1 tab rehna chahiye — ye akhri tab remove nahi ho sakta."));
      return;
    }
    setPersonFilterByDash((prev) => Object.fromEntries(Object.entries(prev).filter(([k]) => k !== id)));
    setFilterByDash((prev) => Object.fromEntries(Object.entries(prev).filter(([k]) => k !== id)));
    setBifGroupByDash((prev) => Object.fromEntries(Object.entries(prev).filter(([k]) => k !== id)));
    const removedExpenses = expenses.filter((r) => (r.dashboard ?? "personal") === id);
    const removedTransfers = transfers.filter((r) => (r.dashboard ?? "personal") === id);
    setExpenses((prev) => prev.filter((r) => (r.dashboard ?? "personal") !== id));
    setTransfers((prev) => prev.filter((r) => (r.dashboard ?? "personal") !== id));
    setSettingsByDash((prev) => Object.fromEntries(Object.entries(prev).filter(([k]) => k !== id)));
    const nextPairs = { ...conversionPairsByTab };
    delete nextPairs[id];
    setConversionPairsByTab(nextPairs);
    const nextActive = activeTab === id ? nextTabs[0].id : activeTab;
    if (activeTab === id) setActiveTabState(nextActive);
    setRemoveTabId(null);
    applyTabs(nextTabs, nextActive, nextPairs);
    if (onlineRef.current) {
      try {
        for (const row of removedExpenses) if (!row.id.startsWith("local-")) await api("records.delete", { collection: "expenses", id: row.id });
        for (const row of removedTransfers) if (!row.id.startsWith("local-")) await api("records.delete", { collection: "transfers", id: row.id });
        const settingsId = settingsIds[id];
        if (settingsId) await api("records.delete", { collection: "settings", id: settingsId });
        setSettingsIds((prev) => Object.fromEntries(Object.entries(prev).filter(([k]) => k !== id)));
      } catch {
        reportSaveError();
      }
    }
  }

  function startInlineEdit(tab: TabId) {
    inlineCancelRef.current = false;
    setInlineDraft(tabNames[tab]);
    setInlineEditTab(tab);
    setNameMessage(null);
  }

  function commitInlineEdit() {
    if (inlineCancelRef.current) {
      inlineCancelRef.current = false;
      return;
    }
    if (!inlineEditTab) return;
    const name = inlineDraft.trim().slice(0, MAX_TAB_NAME);
    const tab = inlineEditTab;
    setInlineEditTab(null);
    if (!name) {
      setNameMessage("Tab name cannot be empty — old name kept.");
      return;
    }
    if (name !== tabNames[tab]) {
      applyTabNames({ ...tabNames, [tab]: name });
      setNameMessage("Tab name saved.");
    }
  }

  function cancelInlineEdit() {
    inlineCancelRef.current = true;
    setInlineEditTab(null);
  }

  const toggleSummarySection = (section: string) =>
    setOpenSummarySections((prev) => ({ ...prev, [section]: !prev[section] }));
  const setAllSummarySections = (open: boolean) =>
    setOpenSummarySections(
      Object.fromEntries([...tabs.map((t) => t.id), "combined", "bifurcation", "banda"].map((k) => [k, open])),
    );

  async function persistExpense(row: Expense) {
    if (!onlineRef.current || row.id.startsWith("local-")) return;
    const { id, ...value } = row;
    try {
      await api("records.replace", { collection: "expenses", id, value });
    } catch {
      reportSaveError();
    }
  }

  async function persistTransfer(row: Transfer) {
    if (!onlineRef.current || row.id.startsWith("local-")) return;
    const { id, ...value } = row;
    try {
      await api("records.replace", { collection: "transfers", id, value });
    } catch {
      reportSaveError();
    }
  }

  async function addExpense(entryDate: string = isoDaysAgo(0), draft?: Omit<Expense, "id">) {
    const defaultCategory =
      filter.kind === "sub"
        ? filter.sub
        : filter.kind === "group"
          ? (allGroups.find((g) => g.name === filter.group)?.subs[0] ?? "Other")
          : "Hotel Bill";
    const value: Omit<Expense, "id"> = draft ?? {
      dashboard: dashTab,
      journeyId: journey?.id,
      date: entryDate,
      category: defaultCategory,
      details: "",
      amount: 0,
      currency: convertCurrency,
    };
    if (!onlineRef.current) {
      setExpenses((prev) => [...prev, { id: `local-${Date.now()}`, ...value }]);
      return;
    }
    try {
      idemRef.current += 1;
      const rec = await api<RecordRow<Omit<Expense, "id">>>("records.create", {
        collection: "expenses",
        value,
        idempotency_key: `expense-${Date.now()}-${idemRef.current}`,
      });
      setExpenses((prev) => [...prev, { id: rec.id, ...rec.value }]);
    } catch {
      reportSaveError();
    }
  }

  async function addTransfer(entryDate: string = isoDaysAgo(0), draft?: Omit<Transfer, "id">) {
    const value: Omit<Transfer, "id"> = draft ?? {
      dashboard: dashTab,
      journeyId: journey?.id,
      date: entryDate,
      direction: "in",
      person: "",
      details: "",
      amount: 0,
      currency: convertCurrency,
    };
    if (!onlineRef.current) {
      setTransfers((prev) => [...prev, { id: `local-${Date.now()}`, ...value }]);
      return;
    }
    try {
      idemRef.current += 1;
      const rec = await api<RecordRow<Omit<Transfer, "id">>>("records.create", {
        collection: "transfers",
        value,
        idempotency_key: `transfer-${Date.now()}-${idemRef.current}`,
      });
      setTransfers((prev) => [...prev, { id: rec.id, ...rec.value }]);
    } catch {
      reportSaveError();
    }
  }

  async function deleteExpense(id: string) {
    setExpenses((prev) => prev.filter((r) => r.id !== id));
    if (!onlineRef.current || id.startsWith("local-")) return;
    try {
      await api("records.delete", { collection: "expenses", id });
    } catch {
      reportSaveError();
    }
  }

  async function deleteTransfer(id: string) {
    setTransfers((prev) => prev.filter((r) => r.id !== id));
    if (!onlineRef.current || id.startsWith("local-")) return;
    try {
      await api("records.delete", { collection: "transfers", id });
    } catch {
      reportSaveError();
    }
  }

  /* ------------- ask that day's rate before adding (next day) ------------- */

  function hasSavedRate(date: string): boolean {
    return dailyRates.some((r) => r.date === date);
  }

  function openRateModal(pending: PendingRateAction) {
    const source = rateSourceFor(dailyRates, pending.date);
    const prefill = source ? { ...source.rates } : { ...rates };
    setModalRates(prefill);
    setModalLastRates(prefill);
    setModalError(null);
    setPendingRate(pending);
  }

  function requestAddExpense() {
    const today = isoDaysAgo(0);
    if (hasSavedRate(today)) void addExpense(today);
    else openRateModal({ kind: "addExpense", date: today, currency: convertCurrency });
  }

  function openTransferForm(direction: "in" | "out", row?: Transfer) {
    setTransferForm(row ? {
      editingId: row.id, direction: row.direction,
      person: row.person?.trim() ? row.person : "",
      amount: row.amount ? String(row.amount) : "",
      currency: row.currency, date: row.date, details: row.details,
      receiptNo: row.receiptNo ?? "", error: null,
    } : {
      editingId: null, direction, person: "", amount: "",
      currency: convertCurrency, date: isoDaysAgo(0), details: "", receiptNo: "", error: null,
    });
  }

  function saveTransferForm() {
    if (!transferForm) return;
    const person = transferForm.person.trim();
    const amount = Number(transferForm.amount) || 0;
    if (!person) {
      setTransferForm({ ...transferForm, error: L("Enter the person name — received from whom / given to whom?", "Bande ka naam likhen — kis se milay / kis ko diye?") });
      return;
    }
    if (!(amount > 0)) {
      setTransferForm({ ...transferForm, error: L("Enter the amount — how much money?", "Amount likhen — kitnay paisay?") });
      return;
    }
    if (transferForm.editingId) {
      const existing = transfers.find((r) => r.id === transferForm.editingId);
      if (existing) {
        const next: Transfer = {
          ...existing, direction: transferForm.direction, person, amount,
          currency: transferForm.currency, date: transferForm.date,
          details: transferForm.details.trim(), receiptNo: transferForm.receiptNo.trim(),
        };
        setTransferForm(null);
        if (!hasSavedRate(next.date) && next.date !== existing.date) {
          const kept = { ...next, date: existing.date };
          setTransfers((prev) => prev.map((r) => (r.id === next.id ? kept : r)));
          void persistTransfer(kept);
          openRateModal({ kind: "transferDate", date: next.date, id: next.id, currency: next.currency });
          return;
        }
        setTransfers((prev) => prev.map((r) => (r.id === next.id ? next : r)));
        void persistTransfer(next);
      } else {
        setTransferForm(null);
      }
      return;
    }
    const draft: Omit<Transfer, "id"> = {
      dashboard: dashTab, journeyId: journey?.id, date: transferForm.date,
      direction: transferForm.direction, person, amount,
      currency: transferForm.currency, details: transferForm.details.trim(),
      receiptNo: transferForm.receiptNo.trim(), proofNote: "",
    };
    setTransferForm(null);
    if (hasSavedRate(draft.date)) void addTransfer(draft.date, draft);
    else {
      transferDraftRef.current = draft;
      openRateModal({ kind: "addTransfer", date: draft.date, currency: draft.currency });
    }
  }

  const iconForCategory = (name: string) =>
    customCategories.find((c) => c.name.toLowerCase() === name.toLowerCase())?.icon ??
    CATEGORY_ICONS[name] ?? "✨";

  function openWizard(row?: Expense) {
    setWizard(row ? {
      step: 2, editingId: row.id, category: row.category, amount: row.amount ? String(row.amount) : "",
      currency: row.currency, date: row.date, details: row.details,
      receiptNo: row.receiptNo ?? "", proofNote: row.proofNote ?? "",
    } : {
      step: 1, editingId: null,
      category: filter.kind === "sub" ? filter.sub : "Hotel Bill",
      amount: "", currency: convertCurrency, date: isoDaysAgo(0), details: "", receiptNo: "", proofNote: "",
    });
  }

  function saveWizard() {
    if (!wizard) return;
    const draft: Omit<Expense, "id"> = {
      dashboard: dashTab, journeyId: journey?.id, date: wizard.date, category: wizard.category,
      details: wizard.details.trim(), amount: Number(wizard.amount) || 0, currency: wizard.currency,
      receiptNo: wizard.receiptNo.trim(), proofNote: wizard.proofNote.trim(),
    };
    if (wizard.editingId) {
      const existing = expenses.find((r) => r.id === wizard.editingId);
      if (existing) {
        const next: Expense = { ...existing, ...draft, dashboard: existing.dashboard, journeyId: existing.journeyId };
        if (!hasSavedRate(next.date) && next.date !== existing.date) {
          setWizard(null);
          setExpenses((prev) => prev.map((r) => (r.id === next.id ? { ...next, date: existing.date } : r)));
          openRateModal({ kind: "expenseDate", date: next.date, id: next.id, currency: next.currency });
          void persistExpense({ ...next, date: existing.date });
          return;
        }
        setExpenses((prev) => prev.map((r) => (r.id === next.id ? next : r)));
        void persistExpense(next);
      }
      setWizard(null);
      return;
    }
    setWizard(null);
    if (hasSavedRate(draft.date)) void addExpense(draft.date, draft);
    else {
      wizardDraftRef.current = draft;
      openRateModal({ kind: "addExpense", date: draft.date, currency: draft.currency });
    }
  }

  /* ------------------------- journey save / new ------------------------- */
  const summarySnapshot = (c: ReturnType<typeof makeCalc>) => ({
    receivedPKR: c.receivedPKR, borrowedPKR: c.borrowedPKR, availablePKR: c.availablePKR,
    expensesPKR: c.expensesPKR, givenPKR: c.givenPKR, balancePKR: c.balancePKR,
    toReturnPKR: c.toReturnPKR, netSavedPKR: c.netSavedPKR,
  });

  /* New journey: tab structure (names/icons/colors/order) stays, every
     tab zeroes received/expenses/money entries. */
  async function clearActiveEntriesAndReset() {
    const expIds = expenses.map((r) => r.id);
    const trIds = transfers.map((r) => r.id);
    setExpenses([]);
    setTransfers([]);
    const zeroed: Record<string, Settings> = {};
    for (const tab of tabs) {
      zeroed[tab.id] = { ...(settingsByDash[tab.id] ?? defaultSettingsFor(tab.id, rates)), receivedAmount: 0 };
    }
    setSettingsByDash(zeroed);
    if (onlineRef.current) {
      for (const id of expIds) if (!id.startsWith("local-")) await api("records.delete", { collection: "expenses", id }).catch(() => undefined);
      for (const id of trIds) if (!id.startsWith("local-")) await api("records.delete", { collection: "transfers", id }).catch(() => undefined);
      for (const tab of tabs) await persistSettings(zeroed[tab.id], tab.id);
    }
  }

  async function archiveCurrentJourney(): Promise<boolean> {
    if (!journey) return false;
    const snapshot: Omit<JourneyArchive, "id"> = {
      journey, savedAt: isoDaysAgo(0), displayCurrency,
      summaries: {
        ...Object.fromEntries(tabs.map((t) => [t.id, summarySnapshot(tabCalcs[t.id])])),
        combined: { ...combinedTotals },
      },
      tabs: tabs.map((t) => ({ ...t, summary: summarySnapshot(tabCalcs[t.id]) })),
      expenses: expenses.filter((r) => tabIdSet.has(r.dashboard ?? "personal")).map((r) => ({ ...r, journeyId: journey.id })),
      transfers: transfers.filter((r) => tabIdSet.has(r.dashboard ?? "personal")).map((r) => ({ ...r, journeyId: journey.id })),
      bifurcation: summaryGroupStats.map((g) => ({
        group: g.name, perTabPkr: g.perTabPkr, totalPkr: g.totalPkr,
      })),
    };
    try {
      let saved: JourneyArchive;
      if (onlineRef.current) {
        idemRef.current += 1;
        const rec = await api<RecordRow<Omit<JourneyArchive, "id">>>("records.create", {
          collection: "journey_archives", value: snapshot,
          idempotency_key: `journey-archive-${journey.id}-${Date.now()}-${idemRef.current}`,
        });
        saved = { id: rec.id, ...rec.value };
      } else {
        saved = { id: `local-archive-${Date.now()}`, ...snapshot };
      }
      setArchives((prev) => [saved, ...prev]);
      return true;
    } catch {
      return false;
    }
  }

  async function endJourney() {
    if (journeyBusy) return;
    setJourneyBusy(true); setJourneyError(null);
    const ok = await archiveCurrentJourney();
    if (!ok) { setJourneyError(L("Could not save. Check your connection and try again.", "Save nahi ho saka. Connection check kar ke dobara try karain.")); setJourneyBusy(false); return; }
    await clearActiveEntriesAndReset();
    setJourney(null);
    await persistPreferences(activeTab, tabNames, displayCurrency, null);
    setJourneyBusy(false);
    setJourneyModal(null);
    setJourneyForm({ name: "", destination: "", startDate: isoDaysAgo(0), endDate: isoDaysAgo(0) });
  }

  async function startNewJourney(discardCurrent: boolean) {
    const name = journeyForm.name.trim();
    if (!name) { setJourneyError(L("Enter the journey name, e.g. Germany Trip.", "Journey ka naam likhen, e.g. Germany Trip.")); return; }
    if (!journeyForm.startDate || !journeyForm.endDate || journeyForm.endDate < journeyForm.startDate) {
      setJourneyError(L("End date cannot be before the start date.", "End date, start date se pehle nahi ho sakti.")); return;
    }
    setJourneyBusy(true); setJourneyError(null);
    if (discardCurrent && journey) await clearActiveEntriesAndReset();
    const next: JourneyInfo = {
      id: `journey-${Date.now()}`, name, destination: journeyForm.destination.trim(),
      startDate: journeyForm.startDate, endDate: journeyForm.endDate,
    };
    setJourney(next);
    await persistPreferences(activeTab, tabNames, displayCurrency, next);
    setJourneyBusy(false);
    setJourneyModal(null);
    setDiscardConfirm(false);
  }

  async function saveJourneyEdit() {
    if (!journey) return;
    if (!journeyForm.name.trim()) { setJourneyError(L("Journey name cannot be empty.", "Journey ka naam khali nahi ho sakta.")); return; }
    if (journeyForm.endDate < journeyForm.startDate) { setJourneyError(L("End date cannot be before the start date.", "End date, start date se pehle nahi ho sakti.")); return; }
    const next = { ...journey, name: journeyForm.name.trim(), destination: journeyForm.destination.trim(), startDate: journeyForm.startDate, endDate: journeyForm.endDate };
    setJourney(next);
    await persistPreferences(activeTab, tabNames, displayCurrency, next);
    setJourneyModal(null); setJourneyError(null);
  }

  async function deleteArchive(id: string) {
    setArchives((prev) => prev.filter((a) => a.id !== id));
    setArchiveDeleteId(null);
    if (archiveViewId === id) setArchiveViewId(null);
    if (onlineRef.current && !id.startsWith("local-")) {
      await api("records.delete", { collection: "journey_archives", id }).catch(() => reportSaveError());
    }
  }

  function handleExpenseDateChange(row: Expense, date: string) {
    if (!date || date === row.date) return;
    if (hasSavedRate(date)) {
      const next = { ...row, date };
      setExpenses((prev) => prev.map((r) => (r.id === row.id ? next : r)));
      void persistExpense(next);
    } else {
      openRateModal({ kind: "expenseDate", date, id: row.id, currency: row.currency });
    }
  }

  function applyReceivedDate(date: string) {
    updateSettings({ receivedDate: date }, true);
    applyRateDateSelection(date);
  }

  function handleReceivedDateChange(date: string) {
    if (!date || date === (settings.receivedDate ?? isoDaysAgo(0))) return;
    if (hasSavedRate(date)) applyReceivedDate(date);
    else openRateModal({ kind: "receivedDate", date, currency: baseCurrency });
  }

  /* Picking a calendar date with no saved rate asks for that date's rate;
     Cancel keeps the previously selected date. */
  function selectRateDate(date: string) {
    if (!date) return;
    if (hasSavedRate(date)) applyRateDateSelection(date);
    else openRateModal({ kind: "calendar", date, currency: displayCurrency });
  }

  function cancelRateModal() {
    wizardDraftRef.current = null;
    transferDraftRef.current = null;
    setPendingRate(null);
    setModalError(null);
  }

  async function confirmRateModal(useLastRate: boolean) {
    if (!pendingRate || modalSaving) return;
    const ratesToSave: Rates = { ...(useLastRate ? modalLastRates : modalRates), PKR: 1 };
    const needed = (["USD", "EUR", pendingRate.currency ?? "", displayCurrency, convertCurrency] as Currency[]).filter(
      (c, i, all) => c && c !== "PKR" && all.indexOf(c) === i,
    );
    if (needed.some((c) => !(ratesToSave[c] > 0))) {
      setModalError(L("Enter a rate above 0 for every currency, then Save.", "Har currency ka rate 0 se zyada likhen, phir Save karain."));
      return;
    }
    const pending = pendingRate;
    const applyCurrent =
      pending.kind !== "expenseDate" && pending.kind !== "transferDate"
        ? true
        : pending.date === selectedRateDate;
    setModalSaving(true);
    const ok = await saveRateForDate(pending.date, ratesToSave, applyCurrent, pending.kind !== "receivedDate");
    setModalSaving(false);
    if (!ok) {
      setModalError(L("Could not save the rate. Check your connection and try again.", "Rate save nahi ho saka. Connection check kar ke dobara try karain."));
      return;
    }
    setPendingRate(null);
    setModalError(null);
    if (applyCurrent) {
      setSelectedRateDate(pending.date);
      setRateSourceDate(pending.date);
      applySharedRates(ratesToSave);
      setRateMessage(`Saved for ${shortDate(pending.date)}.`);
    }
    switch (pending.kind) {
      case "addExpense": {
        const draft = wizardDraftRef.current;
        wizardDraftRef.current = null;
        void addExpense(pending.date, draft ?? undefined);
        break;
      }
      case "addTransfer": {
        const draft = transferDraftRef.current;
        transferDraftRef.current = null;
        void addTransfer(pending.date, draft ?? undefined);
        break;
      }
      case "expenseDate": {
        const row = expenses.find((r) => r.id === pending.id);
        if (row) {
          const next = { ...row, date: pending.date };
          setExpenses((prev) => prev.map((r) => (r.id === pending.id ? next : r)));
          void persistExpense(next);
        }
        break;
      }
      case "transferDate": {
        const row = transfers.find((r) => r.id === pending.id);
        if (row) {
          const next = { ...row, date: pending.date };
          setTransfers((prev) => prev.map((r) => (r.id === pending.id ? next : r)));
          void persistTransfer(next);
        }
        break;
      }
      case "receivedDate":
        updateSettings({ receivedDate: pending.date, rates: ratesToSave }, true);
        break;
      default:
        break;
    }
  }

  /* --------------------------- custom categories --------------------------- */

  async function addCategory() {
    const name = newCatName.trim();
    const rawGroup = newCatGroup === "__new__" ? newGroupName.trim() : newCatGroup;
    if (!name) {
      setCatMessage("Type a category name first, e.g. Rickshaw.");
      return;
    }
    if (!rawGroup) {
      setCatMessage("Type the new group name first, e.g. Medical.");
      return;
    }
    // Reuse the existing group's exact spelling if it already exists.
    const group = allGroups.find((g) => g.name.toLowerCase() === rawGroup.toLowerCase())?.name ?? rawGroup;
    const existing = allGroups.find((g) => g.name === group);
    if (existing?.subs.some((s) => s.toLowerCase() === name.toLowerCase())) {
      setCatMessage(`"${name}" already exists under ${group}.`);
      return;
    }
    const value = { group, name, icon: newCatIcon };
    try {
      let created: CustomCategory;
      if (onlineRef.current) {
        idemRef.current += 1;
        const rec = await api<RecordRow<Omit<CustomCategory, "id">>>("records.create", {
          collection: "categories",
          value,
          idempotency_key: `category-${Date.now()}-${idemRef.current}`,
        });
        created = { id: rec.id, ...rec.value };
      } else {
        created = { id: `local-${Date.now()}`, ...value };
      }
      setCustomCategories((prev) => [...prev, created]);
      setNewCatName("");
      setNewGroupName("");
      setNewCatGroup(group);
      setBifGroup(group);
      setCatMessage(`Added "${name}" under ${group}. It is now in the expense category dropdown and the ${group} breakdown below.`);
    } catch {
      setCatMessage("Could not save that category. Check your connection and try again.");
    }
  }

  async function deleteCategory(cat: CustomCategory) {
    const usedCount = expenses.filter(
      (r) => r.category.toLowerCase() === cat.name.toLowerCase() && groupOfCategory(r.category) === cat.group,
    ).length;
    if (usedCount > 0) {
      setCatMessage(
        `Cannot delete "${cat.name}" — it is used in ${usedCount} expense${usedCount === 1 ? "" : "s"}. Change those expenses to another category first.`,
      );
      return;
    }
    setCustomCategories((prev) => prev.filter((c) => c.id !== cat.id));
    setFilterByDash((prev) => {
      const next = { ...prev };
      (Object.keys(next) as DashboardId[]).forEach((dash) => {
        const f = next[dash];
        if (f.kind === "sub" && f.sub === cat.name && f.group === cat.group) next[dash] = { kind: "all" };
      });
      return next;
    });
    setCatMessage(`Deleted "${cat.name}" from ${cat.group}.`);
    if (!onlineRef.current || cat.id.startsWith("local-")) return;
    try {
      await api("records.delete", { collection: "categories", id: cat.id });
    } catch {
      reportSaveError();
    }
  }

  /* ------------------------- daily rates by calendar ------------------------ */

  function updateRate(currency: Currency, value: number) {
    setRateMessage(null);
    updateSettings({ rates: { ...rates, [currency]: value } });
  }

  function applyRateDateSelection(date: string) {
    if (!date) return;
    setSelectedRateDate(date);
    setRateMessage(null);
    const saved = dailyRates.find((r) => r.date === date);
    const source = saved ?? rateSourceFor(dailyRates, date);
    if (source) {
      setRateSourceDate(source.date);
      updateSettings({ rates: { ...source.rates } });
    } else {
      setRateSourceDate(date);
    }
  }

  /* Save one rate set for one date. applyCurrent also makes it the panel's
     live rate (calendar/modal for today); saving a past entry date's rate
     must not disturb the rate currently shown on the panel. */
  async function saveRateForDate(
    date: string,
    ratesToSave: Rates,
    applyCurrent: boolean,
    persistRates = true,
  ): Promise<boolean> {
    const value: Omit<DailyRate, "id"> = {
      date,
      rates: { ...ratesToSave, PKR: 1 },
    };
    const existing = dailyRates.find((r) => r.date === date);
    try {
      let saved: DailyRate;
      if (onlineRef.current) {
        if (existing && !existing.id.startsWith("local-")) {
          const rec = await api<RecordRow<Omit<DailyRate, "id">>>("records.replace", {
            collection: "daily_rates",
            id: existing.id,
            value,
          });
          saved = { id: rec.id, ...rec.value };
        } else {
          idemRef.current += 1;
          const rec = await api<RecordRow<Omit<DailyRate, "id">>>("records.create", {
            collection: "daily_rates",
            value,
            idempotency_key: `daily-rate-${date}-${Date.now()}-${idemRef.current}`,
          });
          saved = { id: rec.id, ...rec.value };
        }
      } else {
        saved = { id: existing?.id ?? `local-daily-${date}`, ...value };
      }
      setDailyRates((prev) => dedupeDailyRates([...prev.filter((r) => r.date !== date), saved]));
      if (applyCurrent) {
        setRateSourceDate(date);
        if (persistRates) {
          for (const tab of tabs) {
            void persistSettings({ ...(settingsByDash[tab.id] ?? defaultSettingsFor(tab.id)), rates: value.rates }, tab.id);
          }
        }
      }
      return true;
    } catch {
      return false;
    }
  }

  async function saveDailyRate() {
    const ok = await saveRateForDate(selectedRateDate, { ...rates, PKR: 1 }, true);
    setRateMessage(
      ok
        ? onlineRef.current
          ? `Saved for ${shortDate(selectedRateDate)}.`
          : `Saved for ${shortDate(selectedRateDate)} in this draft preview.`
        : "Could not save that rate. Check your connection and try again.",
    );
  }

  /* ------------------------------ filter actions ----------------------------- */

  function selectBifGroup(group: string) {
    setBifGroup(group);
    setFilter(group === "All" ? { kind: "all" } : { kind: "group", group });
  }

  function selectSubCategory(group: string, sub: string) {
    setBifGroup(group);
    setFilter({ kind: "sub", group, sub });
    document.getElementById("expenses-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function clearFilter() {
    setFilter({ kind: "all" });
    setBifGroup("All");
  }

  /* ------------------------------ calculations ---------------------------- */

  /* One calculation per tab, sharing the same calendar rates. */
  const makeCalc = (dash: DashboardId) => {
    const dashSettings = settingsByDash[dash] ?? defaultSettingsFor(dash, rates);
    const dashExpenses = expenses.filter((r) => (r.dashboard ?? "personal") === dash);
    const dashTransfers = transfers.filter((r) => (r.dashboard ?? "personal") === dash);
    /* Rate for a row's own entry date: that date's saved rate if there is
       one, otherwise the currently selected calendar date's rate. Rows on
       the selected date use the live (possibly unsaved) edited rate. */
    const savedRateFor = (date: string) => dailyRates.find((r) => r.date === date);
    const rateOn = (date: string, currency: Currency): number => {
      if (currency === "PKR") return 1;
      if (date === selectedRateDate) return rates[currency] || 0;
      const saved = savedRateFor(date);
      return saved ? saved.rates[currency] || 0 : rates[currency] || 0;
    };
    const toPKR = (amount: number, currency: Currency, date?: string) =>
      amount * (date ? rateOn(date, currency) : rates[currency] || 0);
    const fromPKR = (pkr: number, currency: Currency) => pkr / (rates[currency] || 1);

    const receivedPKR = toPKR(dashSettings.receivedAmount, dashSettings.baseCurrency);
    const expensesPKR = dashExpenses.reduce((sum, r) => sum + toPKR(r.amount || 0, r.currency, r.date), 0);
    const borrowedPKR = dashTransfers
      .filter((r) => r.direction === "in")
      .reduce((sum, r) => sum + toPKR(r.amount || 0, r.currency, r.date), 0);
    const givenPKR = dashTransfers
      .filter((r) => r.direction === "out")
      .reduce((sum, r) => sum + toPKR(r.amount || 0, r.currency, r.date), 0);

    const availablePKR = receivedPKR + borrowedPKR;
    const balancePKR = availablePKR - expensesPKR - givenPKR;
    const toReturnPKR = borrowedPKR - givenPKR;
    const netSavedPKR = balancePKR - toReturnPKR;

    return { toPKR, fromPKR, rateOn, savedRateFor, receivedPKR, expensesPKR, borrowedPKR, givenPKR, availablePKR, balancePKR, toReturnPKR, netSavedPKR };
  };

  const tabCalcs: Record<string, ReturnType<typeof makeCalc>> = Object.fromEntries(
    tabs.map((t) => [t.id, makeCalc(t.id)]),
  );

  /* Summary totals: every current tab together, live from the same data. */
  const sumTabs = (pick: (c: ReturnType<typeof makeCalc>) => number) =>
    tabs.reduce((sum, t) => sum + pick(tabCalcs[t.id]), 0);
  const combinedTotals = {
    receivedPKR: sumTabs((c) => c.receivedPKR),
    borrowedPKR: sumTabs((c) => c.borrowedPKR),
    availablePKR: sumTabs((c) => c.availablePKR),
    expensesPKR: sumTabs((c) => c.expensesPKR),
    givenPKR: sumTabs((c) => c.givenPKR),
    balancePKR: sumTabs((c) => c.balancePKR),
    toReturnPKR: sumTabs((c) => c.toReturnPKR),
    netSavedPKR: sumTabs((c) => c.netSavedPKR),
  };

  /* On Summary the conversion bars convert Total Received of all tabs. */
  const calc = isSummary
    ? { ...tabCalcs[dashTab], ...combinedTotals }
    : tabCalcs[dashTab];

  const convertedAmount = calc.fromPKR(calc.receivedPKR, convertCurrency);
  const crossRate = (rates[baseCurrency] || 0) / (rates[convertCurrency] || 1);

  /* ------------------------- bifurcation / filtering ------------------------ */
  /* Filtering only changes which expense rows are shown. The Final Summary
     below always counts ALL expenses (calc.expensesPKR). */

  const visibleExpenses = activeExpenses.filter((row) => {
    if (filter.kind === "all") return true;
    if (filter.kind === "group") return groupOfCategory(row.category) === filter.group;
    return row.category === filter.sub && groupOfCategory(row.category) === filter.group;
  });

  const filteredPKR = visibleExpenses.reduce((sum, r) => sum + calc.toPKR(r.amount || 0, r.currency, r.date), 0);

  const groupStats = allGroups.map((group) => {
    const subs = group.subs.map((sub) => {
      const rows = activeExpenses.filter((r) => r.category === sub && groupOfCategory(r.category) === group.name);
      return {
        name: sub,
        count: rows.length,
        pkr: rows.reduce((sum, r) => sum + calc.toPKR(r.amount || 0, r.currency, r.date), 0),
      };
    });
    return {
      name: group.name,
      subs,
      count: subs.reduce((sum, s) => sum + s.count, 0),
      pkr: subs.reduce((sum, s) => sum + s.pkr, 0),
    };
  });

  const selectedGroupStats = groupStats.find((g) => g.name === bifGroup);

  /* Summary: group/category expenses split per tab | Total. */
  const summaryGroupStats = allGroups.map((group) => {
    const subs = group.subs.map((sub) => {
      const perTabPkr: Record<string, number> = {};
      const perTabCount: Record<string, number> = {};
      for (const tab of tabs) {
        const rows = expenses.filter(
          (r) =>
            (r.dashboard ?? "personal") === tab.id &&
            r.category === sub &&
            groupOfCategory(r.category) === group.name,
        );
        perTabCount[tab.id] = rows.length;
        perTabPkr[tab.id] = rows.reduce(
          (sum, r) => sum + tabCalcs[tab.id].toPKR(r.amount || 0, r.currency, r.date),
          0,
        );
      }
      return {
        name: sub,
        perTabPkr,
        perTabCount,
        totalCount: tabs.reduce((sum, t) => sum + perTabCount[t.id], 0),
        totalPkr: tabs.reduce((sum, t) => sum + perTabPkr[t.id], 0),
      };
    });
    const perTabPkr: Record<string, number> = {};
    const perTabCount: Record<string, number> = {};
    for (const tab of tabs) {
      perTabPkr[tab.id] = subs.reduce((sum, s) => sum + s.perTabPkr[tab.id], 0);
      perTabCount[tab.id] = subs.reduce((sum, s) => sum + s.perTabCount[tab.id], 0);
    }
    return {
      name: group.name,
      subs,
      perTabPkr,
      perTabCount,
      totalCount: subs.reduce((sum, s) => sum + s.totalCount, 0),
      totalPkr: subs.reduce((sum, s) => sum + s.totalPkr, 0),
    };
  });

  const combinedRowDefs: { label: string; pick: (c: ReturnType<typeof makeCalc>) => number; sign?: string; kind?: "total" | "balance" | "return" | "net" }[] = [
    { label: "Total Received", pick: (c) => c.receivedPKR },
    { label: L("➕ Money Received", "➕ Paisay Milay / Liye"), pick: (c) => c.borrowedPKR, sign: "+" },
    { label: "Total Available", pick: (c) => c.availablePKR, kind: "total" },
    { label: "Total Expenses Used", pick: (c) => c.expensesPKR },
    { label: L("➖ Money Given", "➖ Paisay Diye"), pick: (c) => c.givenPKR, sign: "−" },
    { label: "Balance Remaining", pick: (c) => c.balancePKR, kind: "balance" },
    { label: "Amount To Return", pick: (c) => c.toReturnPKR, kind: "return" },
    { label: "Net Saved After Returning", pick: (c) => c.netSavedPKR, kind: "net" },
  ];
  const combinedRows = combinedRowDefs.map((row) => ({
    ...row,
    perTab: Object.fromEntries(tabs.map((t) => [t.id, row.pick(tabCalcs[t.id])])) as Record<string, number>,
    total: tabs.reduce((sum, t) => sum + row.pick(tabCalcs[t.id]), 0),
  }));

  const inSummaryCurrency = (pkr: number) => pkr / (rates[summaryCurrency] || 1);

  /* Display-currency helpers: primary = user's chosen currency, secondary
     reference underneath (PKR, or USD when the main panel itself is PKR). */
  const secondaryCurrency: Currency = displayCurrency === "PKR" ? "USD" : "PKR";
  const otherCurrency: Currency = displayCurrency === baseCurrency ? convertCurrency : baseCurrency;
  const inDisplay = (pkr: number) => pkr / (rates[displayCurrency] || 1);
  const inSecondary = (pkr: number) => pkr / (rates[secondaryCurrency] || 1);
  const inOther = (pkr: number) => pkr / (rates[otherCurrency] || 1);
  const summaryOptions = [displayCurrency, "PKR", "USD", "EUR"].filter(
    (c, i, all) => all.indexOf(c) === i,
  ) as Currency[];
  const summaryColumns = [displayCurrency, "PKR", baseCurrency, convertCurrency]
    .filter((c, i, all) => all.indexOf(c) === i)
    .slice(0, 3) as Currency[];

  const filterLabel =
    filter.kind === "group"
      ? filter.group
      : filter.kind === "sub"
        ? `${filter.group} > ${filter.sub}`
        : null;

  const summaryRows: { label: string; pkr: number; sign?: string; kind?: "total" | "balance" | "return" | "net" }[] = [
    { label: !isPersonal ? `Amount Received From ${tabNames[dashTab]}` : "Amount I Received", pkr: calc.receivedPKR },
    { label: L("➕ Money Received", "➕ Paisay Milay / Liye"), pkr: calc.borrowedPKR, sign: "+" },
    { label: "= Total Available", pkr: calc.availablePKR, kind: "total" },
    { label: "− Total Used (Expenses)", pkr: calc.expensesPKR },
    { label: L("➖ Money Given", "➖ Paisay Diye"), pkr: calc.givenPKR, sign: "−" },
    { label: "= Balance Remaining / Saved", pkr: calc.balancePKR, kind: "balance" },
    { label: calc.toReturnPKR < 0 ? L("↩️ To Receive Back (➖ gave more)", "↩️ Wapis Lene Hain (➖ zyada diye)") : !isPersonal ? `↩️ Amount To Return To ${tabNames[dashTab]}` : "↩️ Amount I Need To Return", pkr: calc.toReturnPKR, kind: "return" },
    { label: "Net Saved After Returning", pkr: calc.netSavedPKR, kind: "net" },
  ];

  const kpis = [
    { label: "Total Got", pkr: calc.receivedPKR, tone: "text-[var(--ink)]" },
    { label: "Total Used", pkr: calc.expensesPKR, tone: "text-[var(--ink)]" },
    { label: calc.toReturnPKR < 0 ? L("To Receive Back", "Wapis Lene Hain") : "To Return", pkr: calc.toReturnPKR, tone: "text-[var(--amber)]" },
    { label: "Balance Saved", pkr: calc.balancePKR, tone: "text-[var(--green)]" },
  ];

  /* ------------------------- main conversion bars -------------------------- */
  /* Har card ka From -> To user khud select karta hai (koi bhi currency);
     pairs har tab ke alag save hotay hain. Amount number wohi rehta hai jo
     is tab mai received hai — From badalne se wohi number nayi currency se
     convert hota hai: amount * (From ka PKR rate / To ka PKR rate). */
  const conversionPairs = conversionPairsByTab[activeTab] ?? cleanConversionPairs(null);
  const conversionAmount = isSummary
    ? tabs.reduce((sum, t) => sum + (settingsByDash[t.id]?.receivedAmount ?? 0), 0)
    : receivedAmount;

  const barTones = [
    { bg: "bg-gradient-to-br from-[#00a878] to-[#064e5e] text-white shadow-[0_10px_30px_-10px_rgba(0,214,159,0.7)]", text: "text-white" },
    { bg: "bg-gradient-to-br from-[#00bfa6] to-[#065f52] text-white shadow-[0_10px_30px_-10px_rgba(0,191,166,0.7)]", text: "text-white" },
    { bg: "bg-gradient-to-br from-[#7c5cbf] to-[#12275e] text-white shadow-[0_10px_30px_-10px_rgba(155,126,222,0.7)]", text: "text-white" },
    { bg: "bg-gradient-to-br from-[#d64f42] to-[#6e1f2a] text-white shadow-[0_10px_30px_-10px_rgba(255,107,94,0.7)]", text: "text-white" },
    { bg: "bg-gradient-to-br from-[#2563c9] to-[#0a2a52] text-white shadow-[0_10px_30px_-10px_rgba(58,134,255,0.7)]", text: "text-white" },
    { bg: "bg-gradient-to-br from-[#b8860b] to-[#5e4a06] text-white shadow-[0_10px_30px_-10px_rgba(245,185,63,0.7)]", text: "text-white" },
  ];

  const savedRateRecord = dailyRates.find((r) => r.date === selectedRateDate);
  const rateDirty =
    !savedRateRecord ||
    Object.keys(rates).some((c) => c !== "PKR" && rates[c] !== savedRateRecord.rates[c]);
  const rateHistory = [...dailyRates].sort((a, b) => b.date.localeCompare(a.date));
  const todayIso = isoDaysAgo(0);
  const rateDateLabel = `Rate Date: ${shortDate(selectedRateDate)}${selectedRateDate === todayIso ? " (Today)" : ""}`;
  const receivedDate = settings.receivedDate ?? todayIso;
  const receivedBaseRate = calc.rateOn(receivedDate, baseCurrency);
  const receivedConvertRate = calc.rateOn(receivedDate, convertCurrency);
  const rateStatus =
    rateMessage ??
    (!savedRateRecord
      ? `No rate saved for this date yet - edit and Save${
          rateSourceDate && rateSourceDate !== selectedRateDate
            ? ` (starting from ${shortDate(rateSourceDate)} rates)`
            : ""
        }`
      : rateDirty
        ? `Unsaved changes for ${shortDate(selectedRateDate)} - tap Save Rate For This Date.`
        : `Saved for ${shortDate(selectedRateDate)}.`);

  /* Rate inputs shown for the selected date: only relevant currencies,
     never all 150+ at once. More can be added with the picker below. */
  const usedCurrencies = [
    ...new Set([...expenses.map((r) => r.currency), ...transfers.map((r) => r.currency)]),
  ].filter((c) => CURRENCY_MAP[c]);
  const rateCurrencies = [
    ...new Set([
      displayCurrency,
      baseCurrency,
      convertCurrency,
      "USD",
      "EUR",
      "GBP",
      ...usedCurrencies,
      ...extraRateCurrencies,
    ]),
  ].filter((c) => c !== "PKR" && CURRENCY_MAP[c]);
  const historyExtraCurrencies = usedCurrencies.filter(
    (c) => !["USD", "EUR", "GBP", "PKR"].includes(c),
  );

  /* --------------------- banda-wise hisab (per person) --------------------- */
  const personFilter = personFilterByDash[dashTab] ?? null;
  const setPersonFilter = (name: string | null) =>
    setPersonFilterByDash((prev) => ({ ...prev, [dashTab]: name }));

  interface PersonStat {
    name: string; inPkr: number; outPkr: number; netPkr: number; count: number;
    perTabNetPkr: Record<string, number>;
  }
  const personStats: PersonStat[] = (() => {
    const map = new Map<string, PersonStat>();
    for (const row of activeTransfers) {
      const name = personNameOf(row);
      const key = name.toLowerCase();
      const entry = map.get(key) ?? { name, inPkr: 0, outPkr: 0, netPkr: 0, count: 0, perTabNetPkr: {} };
      const pkr = calc.toPKR(row.amount || 0, row.currency, row.date);
      if (row.direction === "in") entry.inPkr += pkr; else entry.outPkr += pkr;
      entry.count += 1;
      map.set(key, entry);
    }
    return [...map.values()]
      .map((e) => ({ ...e, netPkr: e.inPkr - e.outPkr }))
      .sort((a, b) => Math.abs(b.netPkr) - Math.abs(a.netPkr) || a.name.localeCompare(b.name));
  })();

  /* Summary: same name across all tabs combined, per-tab split chhota saath. */
  const combinedPersonStats: PersonStat[] = (() => {
    const map = new Map<string, PersonStat>();
    for (const row of transfers) {
      const dash: DashboardId = row.dashboard ?? "personal";
      if (!tabCalcs[dash]) continue;
      const name = personNameOf(row);
      const key = name.toLowerCase();
      const entry = map.get(key) ?? { name, inPkr: 0, outPkr: 0, netPkr: 0, count: 0, perTabNetPkr: {} };
      const pkr = tabCalcs[dash].toPKR(row.amount || 0, row.currency, row.date);
      if (row.direction === "in") entry.inPkr += pkr; else entry.outPkr += pkr;
      entry.perTabNetPkr[dash] = (entry.perTabNetPkr[dash] ?? 0) + (row.direction === "in" ? pkr : -pkr);
      entry.count += 1;
      map.set(key, entry);
    }
    return [...map.values()]
      .map((e) => ({ ...e, netPkr: e.inPkr - e.outPkr }))
      .sort((a, b) => Math.abs(b.netPkr) - Math.abs(a.netPkr) || a.name.localeCompare(b.name));
  })();

  const personNames = [...new Set(activeTransfers.map((r) => r.person?.trim()).filter(Boolean))] as string[];
  const netPkr = calc.borrowedPKR - calc.givenPKR;

  const netWording = (net: number, name?: string): string => {
    const amount = `${fmt(Math.abs(inDisplay(net)), displayCurrency)} ${displayCurrency}`;
    if (Math.abs(net) < 0.005) return name ? L("Net: Account settled", "Net: Hisab barabar hai") : L("Settled", "Barabar hai");
    if (net > 0) return name ? L(`Net: ${amount} to return to ${name}`, `Net: ${amount} ${name} ko wapis dene hain`) : L(`+${amount} to return`, `+${amount} wapis dene hain`);
    return name ? L(`Net: ${amount} to receive back from ${name}`, `Net: ${amount} ${name} se wapis lene hain`) : L(`-${amount} to receive back`, `-${amount} wapis lene hain`);
  };

  /* ---------------- XLS summary download + copy summary ---------------- */
  /* Client-side SpreadsheetML (.xls) with several worksheets. Receipt
     proof stays as Bill / Receipt No. text — no file attachments. */
  type XlsCell = string | number | { v: number; s: string };
  type XlsRow = { cells: XlsCell[]; style?: string };
  type XlsSheet = { name: string; widths: number[]; rows: XlsRow[] };

  const showExportToast = (msg: string) => {
    setExportToast(msg);
    window.clearTimeout(exportToastTimerRef.current);
    exportToastTimerRef.current = window.setTimeout(() => setExportToast(null), 4000);
  };

  const roundAmt = (value: number, currency: Currency): number => {
    const decimals = ZERO_DECIMAL.has(currency) ? 0 : THREE_DECIMAL.has(currency) ? 3 : 2;
    const factor = 10 ** decimals;
    return Math.round((Number.isFinite(value) ? value : 0) * factor) / factor;
  };
  const numCell = (value: number, currency: Currency): XlsCell => ({
    v: roundAmt(value, currency),
    s: ZERO_DECIMAL.has(currency) ? "money0" : "money",
  });
  const mainCell = (pkr: number): XlsCell => numCell(inDisplay(pkr), displayCurrency);
  const pkrCell = (pkr: number): XlsCell => numCell(pkr, "PKR");
  const escXml = (text: string): string =>
    text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&apos;");

  const buildXls = (sheets: XlsSheet[]): string => {
    const cellXml = (cell: XlsCell, rowStyle?: string): string => {
      if (typeof cell === "object") {
        return `<Cell ss:StyleID="${cell.s}"><Data ss:Type="Number">${cell.v}</Data></Cell>`;
      }
      if (typeof cell === "number") {
        return `<Cell ss:StyleID="int"><Data ss:Type="Number">${cell}</Data></Cell>`;
      }
      const style = rowStyle ? ` ss:StyleID="${rowStyle}"` : ` ss:StyleID="wrap"`;
      return `<Cell${style}><Data ss:Type="String">${escXml(cell)}</Data></Cell>`;
    };
    const sheetXml = (sheet: XlsSheet): string => {
      const name = escXml(sheet.name.replace(/[[\]:*?/\\]/g, " ").slice(0, 31) || "Sheet");
      const cols = sheet.widths.map((w) => `<Column ss:Width="${w}"/>`).join("");
      const rows = sheet.rows
        .map((row) => `<Row>${row.cells.map((c) => cellXml(c, row.style)).join("")}</Row>`)
        .join("");
      return `<Worksheet ss:Name="${name}"><Table>${cols}${rows}</Table></Worksheet>`;
    };
    return `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
<Styles>
<Style ss:ID="title"><Font ss:Bold="1" ss:Size="16" ss:Color="#FFFFFF"/><Interior ss:Color="#065F52" ss:Pattern="Solid"/><Alignment ss:Vertical="Center"/></Style>
<Style ss:ID="header"><Font ss:Bold="1" ss:Size="11" ss:Color="#FFFFFF"/><Interior ss:Color="#00A878" ss:Pattern="Solid"/><Alignment ss:WrapText="1" ss:Vertical="Center"/></Style>
<Style ss:ID="subheader"><Font ss:Bold="1" ss:Size="11" ss:Color="#065F52"/><Interior ss:Color="#F5D67A" ss:Pattern="Solid"/><Alignment ss:WrapText="1"/></Style>
<Style ss:ID="bold"><Font ss:Bold="1" ss:Size="11"/><Alignment ss:WrapText="1"/></Style>
<Style ss:ID="wrap"><Alignment ss:WrapText="1" ss:Vertical="Top"/></Style>
<Style ss:ID="money"><NumberFormat ss:Format="#,##0.00"/><Alignment ss:Horizontal="Right"/></Style>
<Style ss:ID="money0"><NumberFormat ss:Format="#,##0"/><Alignment ss:Horizontal="Right"/></Style>
<Style ss:ID="int"><NumberFormat ss:Format="0"/><Alignment ss:Horizontal="Right"/></Style>
</Styles>
${sheets.map(sheetXml).join("\n")}
</Workbook>`;
  };

  const sanitizeFilePart = (text: string, fallback: string): string =>
    text.replace(/[^a-zA-Z0-9-_]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 60) || fallback;

  const downloadXls = (sheets: XlsSheet[], filename: string) => {
    const blob = new Blob(["\ufeff", buildXls(sheets)], {
      type: "application/vnd.ms-excel;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    showExportToast(L("XLS file downloading...", "XLS file download ho rahi hai..."));
  };

  const copySummaryText = (text: string) => {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "absolute";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, text.length);
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    area.remove();
    showExportToast(ok
      ? L("Summary copied", "Summary copy ho gayi")
      : L("Copy failed — download the XLS instead.", "Copy nahi hua — XLS download kar lain."));
  };

  const exportMetaRows = (tabName?: string): XlsRow[] => [
    { cells: ["@creativezonedude BUDGET APP"], style: "title" },
    { cells: ["Journey", journey?.name ?? "Current Journey"], style: "bold" },
    { cells: ["Destination", journey?.destination || "-"] },
    { cells: ["Traveling Dates", journey ? `${shortDate(journey.startDate)} - ${shortDate(journey.endDate)} (${journeyDays(journey)} days)` : "-"] },
    ...(tabName ? [{ cells: ["Tab", tabName], style: "bold" } as XlsRow] : []),
    { cells: ["Export Date", shortDate(todayIso)] },
    { cells: ["Main Panel Currency", displayCurrency] },
    { cells: ["Rate Date", shortDate(selectedRateDate)] },
    { cells: ["Rates", `1 USD = ${fmtRate(rates.USD)} PKR · 1 EUR = ${fmtRate(rates.EUR)} PKR · 1 ${displayCurrency} = ${fmtRate(rates[displayCurrency] || 1)} PKR`] },
    { cells: [] },
  ];

  const totalsHeader = (): XlsRow => ({
    cells: ["Item", `Amount (${displayCurrency})`, "Amount (PKR)"], style: "header",
  });
  const totalRow = (label: string, pkr: number, style?: string): XlsRow => ({
    cells: [label, mainCell(pkr), pkrCell(pkr)], style,
  });

  const rateNoteFor = (tabCalc: ReturnType<typeof makeCalc>, date: string, currency: Currency): string =>
    `1 ${currency} = ${fmtRate(tabCalc.rateOn(date, currency))} PKR (${shortDate(date)} rate${tabCalc.savedRateFor(date) ? "" : ", no rate saved for this date - selected date rate applied"})`;

  const expenseSheetRows = (tabId: string | null): XlsRow[] => {
    const rows = expenses
      .filter((r) => {
        const dash = r.dashboard ?? "personal";
        return tabId ? dash === tabId : tabIdSet.has(dash);
      })
      .sort((a, b) => a.date.localeCompare(b.date));
    const header = tabId
      ? ["Date", "Category", "Group", "Details", "Amount", "Currency", `Amount in Main Currency (${displayCurrency})`, "Amount in PKR", "Rate Note", "Bill/Receipt No."]
      : ["Tab Name", "Date", "Category", "Group", "Details", "Amount", "Currency", `Amount in Main Currency (${displayCurrency})`, "Amount in PKR", "Rate Note", "Bill/Receipt No."];
    return [
      { cells: header, style: "header" },
      ...rows.map((row): XlsRow => {
        const dash = row.dashboard ?? "personal";
        const tabCalc = tabCalcs[dash] ?? calc;
        const pkr = tabCalc.toPKR(row.amount || 0, row.currency, row.date);
        const cells: XlsCell[] = [
          shortDate(row.date), row.category, groupOfCategory(row.category), row.details,
          numCell(row.amount || 0, row.currency), row.currency,
          numCell(pkr / (tabCalc.rateOn(row.date, displayCurrency) || 1), displayCurrency),
          pkrCell(pkr), rateNoteFor(tabCalc, row.date, row.currency), row.receiptNo ?? "",
        ];
        return { cells: tabId ? cells : [tabNames[dash] ?? dash, ...cells] };
      }),
    ];
  };

  const personTotalsFor = (tabId: string | null) => {
    const map = new Map<string, { name: string; inPkr: number; outPkr: number; count: number }>();
    for (const row of transfers) {
      const dash = row.dashboard ?? "personal";
      if (tabId ? dash !== tabId : !tabCalcs[dash]) continue;
      const name = personNameOf(row);
      const entry = map.get(name.toLowerCase()) ?? { name, inPkr: 0, outPkr: 0, count: 0 };
      const pkr = tabCalcs[dash].toPKR(row.amount || 0, row.currency, row.date);
      if (row.direction === "in") entry.inPkr += pkr; else entry.outPkr += pkr;
      entry.count += 1;
      map.set(name.toLowerCase(), entry);
    }
    return [...map.values()].sort((a, b) => Math.abs(b.inPkr - b.outPkr) - Math.abs(a.inPkr - a.outPkr));
  };

  const transferSheetRows = (tabId: string | null): XlsRow[] => {
    const rows = transfers
      .filter((r) => {
        const dash = r.dashboard ?? "personal";
        return tabId ? dash === tabId : tabIdSet.has(dash);
      })
      .sort((a, b) => a.date.localeCompare(b.date));
    const header = tabId
      ? ["Type", "Person Name", "Date", "Details", "Amount", "Currency", `Main Currency Amount (${displayCurrency})`, "PKR Amount", "Rate Note", "Bill/Receipt No."]
      : ["Tab Name", "Type", "Person Name", "Date", "Details", "Amount", "Currency", `Main Currency Amount (${displayCurrency})`, "PKR Amount", "Rate Note", "Bill/Receipt No."];
    const personRows: XlsRow[] = [
      { cells: [] },
      { cells: [tabId ? "Person-Wise Totals" : "Combined Person-Wise Totals (All Tabs)"], style: "subheader" },
      { cells: ["Person Name", `➕ Received (${displayCurrency})`, `➖ Given (${displayCurrency})`, `Net (${displayCurrency})`, "Net (PKR)", "Entries"], style: "header" },
      ...personTotalsFor(tabId).map((person): XlsRow => ({
        cells: [person.name, mainCell(person.inPkr), mainCell(person.outPkr),
          mainCell(person.inPkr - person.outPkr), pkrCell(person.inPkr - person.outPkr), person.count],
      })),
    ];
    return [
      { cells: header, style: "header" },
      ...rows.map((row): XlsRow => {
        const dash = row.dashboard ?? "personal";
        const tabCalc = tabCalcs[dash] ?? calc;
        const pkr = tabCalc.toPKR(row.amount || 0, row.currency, row.date);
        const cells: XlsCell[] = [
          row.direction === "in" ? "+ Received" : "- Given", personNameOf(row), shortDate(row.date),
          row.details, numCell(row.amount || 0, row.currency), row.currency,
          numCell(pkr / (tabCalc.rateOn(row.date, displayCurrency) || 1), displayCurrency),
          pkrCell(pkr), rateNoteFor(tabCalc, row.date, row.currency), row.receiptNo ?? "",
        ];
        return { cells: tabId ? cells : [tabNames[dash] ?? dash, ...cells] };
      }),
      ...personRows,
    ];
  };

  const bifurcationSheetRows = (tabId: string | null): XlsRow[] => {
    const rows: XlsRow[] = [{
      cells: ["Group/Category", `Total Main Currency (${displayCurrency})`, "Total PKR", "Count"],
      style: "header",
    }];
    for (const group of summaryGroupStats) {
      const groupPkr = tabId ? (group.perTabPkr[tabId] ?? 0) : group.totalPkr;
      const groupCount = tabId ? (group.perTabCount[tabId] ?? 0) : group.totalCount;
      rows.push({ cells: [group.name, mainCell(groupPkr), pkrCell(groupPkr), groupCount], style: "subheader" });
      for (const sub of group.subs) {
        const subPkr = tabId ? (sub.perTabPkr[tabId] ?? 0) : sub.totalPkr;
        const subCount = tabId ? (sub.perTabCount[tabId] ?? 0) : sub.totalCount;
        rows.push({ cells: [`    ${sub.name}`, mainCell(subPkr), pkrCell(subPkr), subCount] });
      }
    }
    const grandPkr = tabId ? tabCalcs[tabId].expensesPKR : combinedTotals.expensesPKR;
    const grandCount = expenses.filter((r) => {
      const dash = r.dashboard ?? "personal";
      return tabId ? dash === tabId : tabIdSet.has(dash);
    }).length;
    rows.push({ cells: ["Grand Total Expenses", mainCell(grandPkr), pkrCell(grandPkr), grandCount], style: "bold" });
    return rows;
  };

  const tabTotalsRows = (tabId: string): XlsRow[] => {
    const tabCalc = tabCalcs[tabId];
    const tabSettings = settingsByDash[tabId] ?? defaultSettingsFor(tabId, rates);
    return [
      totalsHeader(),
      { cells: [
        `Received Amount (${fmt(tabSettings.receivedAmount, tabSettings.baseCurrency)} ${tabSettings.baseCurrency} converted)`,
        mainCell(tabCalc.receivedPKR), pkrCell(tabCalc.receivedPKR),
      ] },
      totalRow("Total Expenses", tabCalc.expensesPKR),
      totalRow("➕ Money Received Total", tabCalc.borrowedPKR),
      totalRow("➖ Money Given Total", tabCalc.givenPKR),
      totalRow("Total Available", tabCalc.availablePKR),
      totalRow(tabCalc.toReturnPKR < 0 ? "To Receive Back" : "To Return", tabCalc.toReturnPKR, "bold"),
      totalRow("🏦 Balance Saved", tabCalc.balancePKR, "bold"),
      totalRow("Net Saved After Returning", tabCalc.netSavedPKR),
    ];
  };

  const downloadTabXls = (tabId: string) => {
    const tabName = tabNames[tabId] ?? tabId;
    downloadXls([
      { name: "Summary", widths: [340, 170, 170], rows: [...exportMetaRows(tabName), ...tabTotalsRows(tabId)] },
      { name: "Expenses", widths: [95, 130, 110, 220, 110, 80, 170, 130, 300, 140], rows: expenseSheetRows(tabId) },
      { name: "Money Received Given", widths: [110, 170, 95, 220, 110, 80, 170, 130, 300, 140], rows: transferSheetRows(tabId) },
      { name: "Bifurcation", widths: [260, 190, 150, 80], rows: bifurcationSheetRows(tabId) },
    ], `${sanitizeFilePart(journey?.name ?? "Journey", "Journey")}_${sanitizeFilePart(tabName, "Tab")}_Summary_${todayIso}.xls`);
  };

  const downloadTotalXls = () => {
    const perTabRows: XlsRow[] = [
      { cells: [] },
      { cells: ["Per-Tab Breakdown"], style: "subheader" },
      { cells: ["Tab", `Received (${displayCurrency})`, `Expenses (${displayCurrency})`, `➕ Money Received (${displayCurrency})`, `➖ Money Given (${displayCurrency})`, `To Return (${displayCurrency})`, `🏦 Balance (${displayCurrency})`, "Balance (PKR)"], style: "header" },
      ...tabs.map((tab): XlsRow => {
        const c = tabCalcs[tab.id];
        return { cells: [tab.name, mainCell(c.receivedPKR), mainCell(c.expensesPKR), mainCell(c.borrowedPKR),
          mainCell(c.givenPKR), mainCell(c.toReturnPKR), mainCell(c.balancePKR), pkrCell(c.balancePKR)] };
      }),
    ];
    downloadXls([
      { name: "Total Summary", widths: [340, 170, 170, 190, 190, 170, 170, 150], rows: [
        ...exportMetaRows(),
        { cells: ["Tabs Included", tabs.map((t) => t.name).join(", ")], style: "bold" },
        { cells: [] },
        totalsHeader(),
        totalRow("Total Received (All Tabs)", combinedTotals.receivedPKR),
        totalRow("Total Expenses (All Tabs)", combinedTotals.expensesPKR),
        totalRow("➕ Money Received Total (All Tabs)", combinedTotals.borrowedPKR),
        totalRow("➖ Money Given Total (All Tabs)", combinedTotals.givenPKR),
        totalRow("Total Available (All Tabs)", combinedTotals.availablePKR),
        totalRow(combinedTotals.toReturnPKR < 0 ? "To Receive Back (All Tabs)" : "To Return (All Tabs)", combinedTotals.toReturnPKR, "bold"),
        totalRow("🏦 Balance Saved (All Tabs)", combinedTotals.balancePKR, "bold"),
        totalRow("Net Saved After Returning (All Tabs)", combinedTotals.netSavedPKR),
        ...perTabRows,
      ] },
      { name: "All Expenses", widths: [180, 95, 130, 110, 220, 110, 80, 170, 130, 300, 140], rows: expenseSheetRows(null) },
      { name: "Money All Tabs", widths: [180, 110, 170, 95, 220, 110, 80, 170, 130, 300, 140], rows: transferSheetRows(null) },
      { name: "Bifurcation All Tabs", widths: [260, 190, 150, 80], rows: bifurcationSheetRows(null) },
    ], `${sanitizeFilePart(journey?.name ?? "Journey", "Journey")}_Total_Summary_All_Tabs_${todayIso}.xls`);
  };

  const summaryTextLines = (label: string, pkr: number): string =>
    `${label}: ${fmt(inDisplay(pkr), displayCurrency)} ${displayCurrency} (${fmt(pkr, "PKR")} PKR)`;

  const copyTabSummary = (tabId: string) => {
    const c = tabCalcs[tabId];
    const tabSettings = settingsByDash[tabId] ?? defaultSettingsFor(tabId, rates);
    copySummaryText([
      "@creativezonedude BUDGET APP",
      `Journey: ${journey?.name ?? "Current Journey"}${journey?.destination ? ` — ${journey.destination}` : ""}`,
      journey ? `Traveling: ${shortDate(journey.startDate)} - ${shortDate(journey.endDate)}` : "",
      `Tab: ${tabNames[tabId] ?? tabId}`,
      `Export Date: ${shortDate(todayIso)} · Main Panel Currency: ${displayCurrency} · Rate Date: ${shortDate(selectedRateDate)}`,
      `Received: ${fmt(tabSettings.receivedAmount, tabSettings.baseCurrency)} ${tabSettings.baseCurrency} = ${fmt(inDisplay(c.receivedPKR), displayCurrency)} ${displayCurrency} (${fmt(c.receivedPKR, "PKR")} PKR)`,
      summaryTextLines("Total Expenses", c.expensesPKR),
      summaryTextLines("➕ Money Received", c.borrowedPKR),
      summaryTextLines("➖ Money Given", c.givenPKR),
      summaryTextLines(c.toReturnPKR < 0 ? "To Receive Back" : "To Return", c.toReturnPKR),
      summaryTextLines("🏦 Balance Saved", c.balancePKR),
      summaryTextLines("Net Saved After Returning", c.netSavedPKR),
    ].filter(Boolean).join("\n"));
  };

  const copyTotalSummary = () => {
    copySummaryText([
      "@creativezonedude BUDGET APP",
      `Journey: ${journey?.name ?? "Current Journey"}${journey?.destination ? ` — ${journey.destination}` : ""}`,
      journey ? `Traveling: ${shortDate(journey.startDate)} - ${shortDate(journey.endDate)}` : "",
      `Total Summary of All Tabs: ${tabs.map((t) => t.name).join(", ")}`,
      `Export Date: ${shortDate(todayIso)} · Main Panel Currency: ${displayCurrency} · Rate Date: ${shortDate(selectedRateDate)}`,
      summaryTextLines("Total Received", combinedTotals.receivedPKR),
      summaryTextLines("Total Expenses", combinedTotals.expensesPKR),
      summaryTextLines("➕ Money Received", combinedTotals.borrowedPKR),
      summaryTextLines("➖ Money Given", combinedTotals.givenPKR),
      summaryTextLines(combinedTotals.toReturnPKR < 0 ? "To Receive Back" : "To Return", combinedTotals.toReturnPKR),
      summaryTextLines("🏦 Balance Saved", combinedTotals.balancePKR),
      summaryTextLines("Net Saved After Returning", combinedTotals.netSavedPKR),
      "",
      ...tabs.map((tab) => {
        const c = tabCalcs[tab.id];
        return `${tab.name}: Received ${fmt(inDisplay(c.receivedPKR), displayCurrency)} · Expenses ${fmt(inDisplay(c.expensesPKR), displayCurrency)} · Balance ${fmt(inDisplay(c.balancePKR), displayCurrency)} ${displayCurrency} (${fmt(c.balancePKR, "PKR")} PKR)`;
      }),
    ].filter(Boolean).join("\n"));
  };

  const exportToastEl = exportToast ? (
    <p aria-live="polite" className="mt-3 rounded-xl border border-amber-300/50 bg-[var(--amber-soft)] px-4 py-2.5 text-base font-black text-[var(--amber)] [overflow-wrap:anywhere]">
      {exportToast}
    </p>
  ) : null;

  const renderTransferCard = (row: Transfer) => {
    const isIn = row.direction === "in";
    const name = personNameOf(row);
    const pkr = calc.toPKR(row.amount || 0, row.currency, row.date);
    const dimmed = personFilter !== null && personFilter.toLowerCase() !== name.toLowerCase();
    const highlighted = personFilter !== null && !dimmed;
    return (
      <div key={row.id}
        className={`rounded-[20px] border-2 bg-white p-3 shadow-[var(--shadow)] transition ${isIn ? "border-emerald-300" : "border-rose-300"} ${dimmed ? "opacity-40" : ""} ${highlighted ? "ring-4 ring-amber-300" : ""}`}>
        <div className="flex items-start gap-2.5">
          <span aria-hidden="true" className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-2xl ${isIn ? "bg-emerald-500" : "bg-rose-500"}`}>{isIn ? "➕" : "➖"}</span>
          <span aria-hidden="true" className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${avatarGradient(name)} text-xl font-black text-white`}>
            {name.trim().charAt(0).toUpperCase() || "?"}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-lg font-black leading-tight [overflow-wrap:anywhere]">{name}</p>
            <p className="text-sm font-semibold text-[var(--muted)] [overflow-wrap:anywhere]">
              {prettyDate(row.date)} · {shortDate(row.date)} rate: 1 {row.currency} = {fmtRate(calc.rateOn(row.date, row.currency))} PKR
              {calc.savedRateFor(row.date) ? "" : L(" (no rate saved for this date, selected date's rate applied)", " (is date ka rate save nahi, selected date ka rate laga hai)")}
            </p>
            {row.details.trim() && row.details.trim() !== name && (
              <p className="text-sm font-semibold [overflow-wrap:anywhere]">{row.details}</p>
            )}
            {(row.receiptNo || row.proofNote) && (
              <p className="text-sm font-bold [overflow-wrap:anywhere]">🧾 {row.receiptNo ? `Bill No: ${row.receiptNo}` : ""}{row.proofNote ? ` · ${row.proofNote}` : ""}</p>
            )}
          </div>
          <div className="shrink-0 text-right">
            <p className={`text-[clamp(1.05rem,4.5vw,1.35rem)] font-black tabular-nums [overflow-wrap:anywhere] ${isIn ? "text-emerald-600" : "text-rose-600"}`}>
              {isIn ? "+" : "-"}{fmt(row.amount || 0, row.currency)} <span className="text-sm">{row.currency}</span>
            </p>
            <p className="text-xs font-bold tabular-nums text-[var(--muted)]">
              {isIn ? "+" : "-"}{fmt(pkr / (calc.rateOn(row.date, displayCurrency) || 1), displayCurrency)} {displayCurrency}
              {" · "}{isIn ? "+" : "-"}{fmt(pkr / (calc.rateOn(row.date, secondaryCurrency) || 1), secondaryCurrency)} {secondaryCurrency}
            </p>
            <div className="mt-1 flex justify-end gap-1">
              <button type="button" aria-label={`Edit ${isIn ? L("money received", "paisay milay") : L("money given", "paisay diye")} ${name}`}
                onClick={() => openTransferForm(row.direction, row)}
                className={`rounded-full p-2.5 ${isIn ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
                <Pencil className="h-4 w-4" aria-hidden="true" />
              </button>
              <button type="button" aria-label={`Delete ${isIn ? L("money received", "paisay milay") : L("money given", "paisay diye")} ${name}`}
                onClick={() => void deleteTransfer(row.id)}
                className="rounded-full bg-[var(--surface-soft)] p-2.5 text-[var(--muted)] transition hover:bg-[var(--red-soft)] hover:text-[var(--red)]">
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  /* --------------------------------- render -------------------------------- */

  return (
    <div
      ref={rootRef}
      data-safe-area-inset-root="true"
      dir={LANGUAGE_MAP[lang]?.rtl ? "rtl" : "ltr"}
      lang={lang}
      className="min-h-screen overflow-x-clip bg-[var(--bg)]"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
    >
      {splash !== "gone" && (
        <div
          role="button"
          tabIndex={0}
          aria-label="@creativezonedude BUDGET APP"
          data-no-translate="true"
          onClick={() => setSplash("gone")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") setSplash("gone");
          }}
          className={`splash-bg fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-6 pb-10 pt-[max(1rem,var(--safe-area-inset-top))] text-center text-white transition-all duration-700 ${
            splash === "fade" ? "pointer-events-none scale-[1.04] opacity-0" : "scale-100 opacity-100"
          }`}
        >
          <span aria-hidden="true" className="splash-sparkle left-[14%] top-[18%] h-2 w-2" />
          <span aria-hidden="true" className="splash-sparkle right-[16%] top-[24%] h-1.5 w-1.5" style={{ animationDelay: "0.5s", background: "#f5b93f" }} />
          <span aria-hidden="true" className="splash-sparkle bottom-[22%] left-[20%] h-1.5 w-1.5" style={{ animationDelay: "1s" }} />
          <span aria-hidden="true" className="splash-sparkle bottom-[30%] right-[13%] h-2 w-2" style={{ animationDelay: "1.4s", background: "#f5b93f" }} />
          <span aria-hidden="true" className="splash-sparkle left-[46%] top-[10%] h-1.5 w-1.5" style={{ animationDelay: "0.8s" }} />
          <div className="splash-logo-wrap">
            <span aria-hidden="true" className="splash-glow" />
            <img src={logoUrl} alt="@creativezonedude BUDGET APP" className="splash-logo-img" />
            <span aria-hidden="true" className="splash-shine" />
          </div>
          <div aria-hidden="true" className="splash-loadbar mt-6"><span /></div>
          <p aria-hidden="true" className="mt-3 flex gap-1.5 text-lg leading-none">
            <span className="splash-dot text-[#00d69f]">●</span>
            <span className="splash-dot text-[#f5b93f]" style={{ animationDelay: "0.2s" }}>●</span>
            <span className="splash-dot text-[#14e0b0]" style={{ animationDelay: "0.4s" }}>●</span>
          </p>
          <span className="absolute bottom-6 right-6 rounded-full border border-teal-300/40 bg-white/10 px-4 py-1.5 text-sm font-bold text-teal-100">
            Skip ›
          </span>
        </div>
      )}
      <div
        className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:px-6"
        style={
          (() => {
            const c = isSummary ? SUMMARY_COLOR : (activeExpenseTab ?? TAB_COLORS[0]);
            return {
              "--primary": c.color,
              "--primary-dark": c.dark,
              "--primary-soft": c.soft,
            } as CSSProperties;
          })()
        }
      >
        {/* header — colorful journey card */}
        <header className="overflow-hidden rounded-[28px] border border-teal-300/30 bg-gradient-to-br from-[#0b2a3a] via-[#0a1a2e] to-[#123524] p-5 text-white shadow-[var(--shadow)] sm:p-6">
          <div className="flex flex-wrap items-start gap-3 sm:gap-4">
            <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[16px] border-2 border-teal-300/60 shadow-[0_0_22px_rgba(0,214,159,0.55)] sm:h-16 sm:w-16 sm:rounded-[20px]">
              <img src={logoUrl} alt="@creativezonedude BUDGET APP logo" className="h-full w-full object-cover" style={{ objectPosition: "center 20%", transform: "scale(1.65)" }} />
            </span>
            <div className="min-w-0 flex-1">
              <p data-no-translate="true" className="text-[13px] font-semibold text-teal-200 [overflow-wrap:anywhere] sm:text-sm">@creativezonedude</p>
              <p data-no-translate="true" className="text-[15px] font-black uppercase leading-tight tracking-[0.08em] text-white [overflow-wrap:anywhere] sm:text-lg sm:tracking-[0.14em]">BUDGET APP</p>
              <h1 className="mt-1 text-[clamp(1.5rem,5vw,2.4rem)] font-black leading-tight [overflow-wrap:anywhere]">
                {journey ? journey.name : L("Start a New Journey?", "Nayi Journey Start Karain?")}
              </h1>
              <p className="mt-1 text-base font-semibold text-white/90 [overflow-wrap:anywhere]">
                {activeIcon}{" "}
                {isSummary ? (
                  <>Summary · {L("Total Summary of All Tabs", "Sab Tabs Ka Total Summary")}</>
                ) : (
                  <><span data-no-translate={activeExpenseTab?.custom ? "true" : undefined}>{tabNames[activeTab]}</span> Dashboard</>
                )}
              </p>
              {journey && (
                <p className="mt-1 text-sm font-semibold text-white/85 [overflow-wrap:anywhere]">
                  {journey.destination ? `📍 ${journey.destination} · ` : ""}📅 {shortDate(journey.startDate)} → {shortDate(journey.endDate)} · {journeyDays(journey)} {L("days", "din")}
                </p>
              )}
            </div>
            <div className="flex shrink-0 items-start gap-2">
              {journey && (
                <button type="button" aria-label={L("Edit journey", "Journey edit karain")}
                  onClick={() => { setJourneyForm({ name: journey.name, destination: journey.destination, startDate: journey.startDate, endDate: journey.endDate }); setJourneyError(null); setJourneyModal("edit"); }}
                  className="flex items-center gap-1 rounded-full bg-white/20 px-3 py-2.5 font-black text-white transition hover:bg-white/35">
                  <span aria-hidden="true">✏️</span>
                  <span className="hidden sm:inline">{L("Edit", "Edit")}</span>
                </button>
              )}
              <div className="relative">
                <button type="button" aria-haspopup="listbox" aria-expanded={langOpen}
                  aria-label={L("Change language", "Language change karain")}
                  onClick={() => setLangOpen((v) => !v)}
                  className="flex items-center gap-1 whitespace-nowrap rounded-full bg-white px-2.5 py-2.5 font-black text-indigo-700 shadow transition hover:bg-indigo-50 sm:px-3">
                  <span aria-hidden="true">🌐</span>
                  <span data-no-translate="true" className="max-w-[3.8rem] truncate sm:max-w-[10rem]">
                    {LANGUAGE_MAP[lang]?.native ?? "English"}
                  </span>
                  <span aria-hidden="true">▾</span>
                </button>
                {langOpen && (() => {
                  const t = (s: string) => translationMap(lang).get(s) ?? s;
                  const q = langQuery.trim().toLowerCase();
                  const matches = (l: (typeof LANGUAGES)[number]) =>
                    !q ||
                    l.english.toLowerCase().includes(q) ||
                    l.native.toLowerCase().includes(q) ||
                    l.code.toLowerCase() === q ||
                    l.code.toLowerCase().startsWith(q);
                  const popular = POPULAR_LANGUAGES.map((c) => LANGUAGE_MAP[c]).filter(
                    (l) => l && matches(l),
                  );
                  const all = [...LANGUAGES]
                    .sort((a, b) => a.english.localeCompare(b.english))
                    .filter(matches);
                  const row = (l: (typeof LANGUAGES)[number]) => (
                    <button
                      key={l.code}
                      type="button"
                      role="option"
                      aria-selected={lang === l.code}
                      onClick={() => changeLanguage(l.code)}
                      className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-indigo-50 ${
                        lang === l.code ? "bg-indigo-50" : ""
                      }`}
                    >
                      <span aria-hidden="true" className="w-8 shrink-0 text-center text-2xl leading-none">
                        {l.flag}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-base font-black [overflow-wrap:anywhere]">
                          {l.native}
                        </span>
                        <span className="block truncate text-xs font-semibold text-[var(--muted)]">
                          {l.english} · {l.code}
                        </span>
                      </span>
                      {lang === l.code && (
                        <span aria-hidden="true" className="shrink-0 text-xl font-black text-emerald-600">
                          ✓
                        </span>
                      )}
                    </button>
                  );
                  return (
                    <div
                      data-no-translate="true"
                      dir="ltr"
                      className="fixed inset-0 z-[90] overflow-y-auto bg-black/50 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]"
                      onClick={() => setLangOpen(false)}
                    >
                      <div className="flex min-h-full items-start justify-center sm:items-center">
                        <div
                          role="dialog"
                          aria-modal="true"
                          aria-label="Language"
                          onClick={(e) => e.stopPropagation()}
                          className="w-full max-w-md overflow-hidden rounded-[24px] bg-white text-[var(--ink)] shadow-[var(--shadow)]"
                        >
                          <div className="flex items-center gap-2 bg-gradient-to-r from-[#065f52] via-[#0a2a3a] to-[#123524] px-4 py-3 text-white">
                            <span aria-hidden="true" className="text-2xl">🌐</span>
                            <h2 className="min-w-0 flex-1 truncate text-xl font-black">
                              {t("Language")} ({LANGUAGES.length})
                            </h2>
                            <button
                              type="button"
                              aria-label={t("Close")}
                              onClick={() => setLangOpen(false)}
                              className="shrink-0 rounded-full bg-white/20 px-3 py-1.5 font-black"
                            >
                              ✕
                            </button>
                          </div>
                          <div className="border-b border-[var(--border)] bg-[var(--surface-soft)] p-3">
                            <div className="flex items-center gap-2 rounded-2xl border-2 border-indigo-200 bg-white px-3">
                              <Search className="h-5 w-5 shrink-0 text-[var(--muted)]" aria-hidden="true" />
                              <input
                                autoFocus
                                type="text"
                                value={langQuery}
                                onChange={(e) => setLangQuery(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === "Escape") setLangOpen(false);
                                  if (e.key === "Enter" && all[0]) changeLanguage(all[0].code);
                                }}
                                placeholder={t("Search language...")}
                                aria-label={t("Search language...")}
                                className="min-w-0 flex-1 bg-transparent py-3 text-base font-semibold outline-none"
                              />
                              {langQuery && (
                                <button
                                  type="button"
                                  aria-label="Clear search"
                                  onClick={() => setLangQuery("")}
                                  className="shrink-0 rounded-full bg-[var(--surface-soft)] px-2.5 py-1 font-black text-[var(--muted)]"
                                >
                                  ✕
                                </button>
                              )}
                            </div>
                          </div>
                          <div role="listbox" aria-label="Languages" className="max-h-[62dvh] overflow-y-auto pb-3">
                            {popular.length > 0 && (
                              <>
                                <p className="px-4 pb-1 pt-3 text-[11px] font-black uppercase tracking-[0.08em] text-indigo-600">
                                  {t("Popular")}
                                </p>
                                {popular.map(row)}
                              </>
                            )}
                            {all.length > 0 && (
                              <>
                                <p className="px-4 pb-1 pt-3 text-[11px] font-black uppercase tracking-[0.08em] text-indigo-600">
                                  {t("All Languages")} A-Z ({LANGUAGES.length}+)
                                </p>
                                {all.map(row)}
                              </>
                            )}
                            {all.length === 0 && (
                              <p className="px-4 py-6 text-center font-bold text-[var(--muted)]">
                                {L("No language found — type again.", "Koi language nahi mili — dobara likhen.")}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {journey && (
              <button type="button" onClick={() => { setJourneyError(null); setJourneyModal("end"); }}
                className="rounded-full bg-white px-4 py-2.5 text-base font-black text-indigo-700 transition hover:bg-indigo-50">
                🏁 {L("End Trip - Save Dashboard", "Travel End — Dashboard Save Karain")}
              </button>
            )}
            <button type="button"
              onClick={() => { setJourneyError(null); setDiscardConfirm(false); if (journey) setJourneyModal("newWarn"); else { setJourneyForm({ name: "", destination: "", startDate: isoDaysAgo(0), endDate: isoDaysAgo(0) }); setJourneyModal("newForm"); } }}
              className="rounded-full bg-amber-400 px-4 py-2.5 text-base font-black text-amber-950 transition hover:bg-amber-300">
              ➕ {L("New Journey", "Nayi Journey")}
            </button>
            <button type="button" onClick={() => { setArchiveViewId(null); setJourneyModal("records"); }}
              className="rounded-full bg-white/20 px-4 py-2.5 text-base font-black text-white transition hover:bg-white/35">
              📁 {L("Saved Journeys", "Purana Record")}{archives.length ? ` (${archives.length})` : ""}
            </button>
          </div>
          {journey && journey.endDate < todayIso && (
            <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-white/15 px-4 py-3">
              <p className="min-w-0 flex-1 font-bold [overflow-wrap:anywhere]">{L("Journey dates have ended. Save it and start a new one?", "Journey ki date khatam ho gayi hai, save kar ke nayi start karain?")}</p>
              <button type="button" onClick={() => setJourneyModal("end")} className="rounded-full bg-white px-4 py-2 font-black text-indigo-700">🏁 {L("Save", "Save Karain")}</button>
            </div>
          )}
        </header>

        {!journey && !loading && (
          <section aria-label="Nayi journey" className="mt-5 rounded-[28px] border-2 border-dashed border-teal-300/50 bg-[var(--surface)] p-5 text-center shadow-[var(--shadow)] sm:p-8">
            <img src={logoUrl} alt="@creativezonedude BUDGET APP" className="mx-auto w-44 max-w-full rounded-[24px] shadow-[0_0_36px_rgba(0,214,159,0.45)]" style={{ WebkitMaskImage: "radial-gradient(ellipse 94% 94% at 50% 50%, #000 76%, transparent 99%)", maskImage: "radial-gradient(ellipse 94% 94% at 50% 50%, #000 76%, transparent 99%)" }} />
            <h2 className="mt-2 text-3xl font-black">{L("Start a New Journey?", "Nayi Journey Start Karain?")}</h2>
            <p className="mt-1 font-semibold text-[var(--muted)]">{L("Enter a name and dates — the new dashboard starts from zero. Saved journeys stay safe.", "Naam aur dates batayen — naya dashboard zero se start hoga. Purana record safe hai.")}</p>
            <div className="mx-auto mt-5 grid max-w-xl grid-cols-1 gap-3 text-left sm:grid-cols-2">
              <div className="sm:col-span-2"><label className={labelCls}>{L("Journey Name", "Journey ka naam")}</label>
                <input aria-label={L("Journey name", "Journey ka naam")} type="text" value={journeyForm.name} placeholder="e.g. Germany Trip"
                  onChange={(e) => setJourneyForm((f) => ({ ...f, name: e.target.value }))} className={`${inputCls} mt-1 py-3 text-lg font-bold`} /></div>
              <div className="sm:col-span-2"><label className={labelCls}>{L("Destination", "Kahan ja rahe hain / Destination")}</label>
                <input aria-label="Destination" type="text" value={journeyForm.destination} placeholder="e.g. Berlin, Germany"
                  onChange={(e) => setJourneyForm((f) => ({ ...f, destination: e.target.value }))} className={`${inputCls} mt-1 py-3 text-lg font-bold`} /></div>
              <div><label className={labelCls}>Traveling Start Date</label>
                <input aria-label="Traveling start date" type="date" value={journeyForm.startDate}
                  onChange={(e) => setJourneyForm((f) => ({ ...f, startDate: e.target.value }))} className={`${inputCls} mt-1 py-3 text-lg font-bold`} /></div>
              <div><label className={labelCls}>Traveling End Date</label>
                <input aria-label="Traveling end date" type="date" value={journeyForm.endDate}
                  onChange={(e) => setJourneyForm((f) => ({ ...f, endDate: e.target.value }))} className={`${inputCls} mt-1 py-3 text-lg font-bold`} /></div>
            </div>
            <p className="mt-3 text-lg font-black text-indigo-700">Total: {journeyDays(journeyForm)} {L("days", "din")}</p>
            {journeyError && <p aria-live="polite" className="mx-auto mt-2 max-w-xl rounded-xl bg-[var(--red-soft)] px-3 py-2 font-bold text-[var(--red)]">{journeyError}</p>}
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <button type="button" disabled={journeyBusy} onClick={() => void startNewJourney(false)}
                className="rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-3.5 text-lg font-black text-white shadow disabled:opacity-50">🚀 {L("Start New Journey — From Zero", "Nayi Journey Start Karain — Zero Se")}</button>
              <button type="button" onClick={() => { setArchiveViewId(null); setJourneyModal("records"); }}
                className="rounded-full bg-gradient-to-r from-sky-500 to-blue-700 px-6 py-3.5 text-lg font-black text-white shadow">📁 {L("View Saved Journeys", "Purana Record Dekhain")}</button>
            </div>
          </section>
        )}

        {/* ------------------- browser-style dashboard tabs ------------------- */}
        <div className="mt-5 rounded-2xl border border-[var(--border)] shadow-[var(--shadow)]">
          {/* Chrome-style tab strip */}
          <div className="rounded-t-2xl bg-[#dee1e6] px-2 pt-2">
            <div role="tablist" aria-label="Dashboards" className="flex items-end gap-1 pb-[6px]">
              <div className="flex min-w-0 flex-1 items-end gap-1 overflow-x-auto">
              {tabs.map((dash, i) => {
                const active = dash.id === activeTab;
                const editing = inlineEditTab === dash.id;
                return (
                  <Fragment key={dash.id}>
                    <div
                      role="tab"
                      aria-selected={active}
                      tabIndex={0}
                      title={tabNames[dash.id]}
                      onClick={() => {
                        if (!editing) switchTab(dash.id);
                      }}
                      onDoubleClick={() => startInlineEdit(dash.id)}
                      onKeyDown={(e) => {
                        if (e.target !== e.currentTarget) return;
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          switchTab(dash.id);
                        }
                      }}
                      style={active ? { boxShadow: `inset 0 4px 0 ${dash.color}, 0 -3px 10px rgba(60,64,67,0.18)` } : undefined}
                      className={`flex w-[12.5rem] shrink-0 cursor-pointer items-center gap-1 overflow-hidden rounded-t-[12px] px-2 transition sm:w-[14.5rem] sm:gap-2 sm:px-3 ${
                        active
                          ? "-mb-[6px] h-11 bg-white font-bold text-[#202124]"
                          : "h-10 bg-[#ccd0d8] font-medium text-[#5f6368] hover:bg-[#d9dde4]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: dash.soft }}
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] leading-none sm:h-6 sm:w-6 sm:text-[13px]"
                      >
                        {dash.icon}
                      </span>
                      {editing ? (
                        <input
                          autoFocus
                          aria-label={`Edit ${tabNames[dash.id]} tab name`}
                          type="text"
                          value={inlineDraft}
                          maxLength={MAX_TAB_NAME}
                          onChange={(e) => setInlineDraft(e.target.value)}
                          onClick={(e) => e.stopPropagation()}
                          onDoubleClick={(e) => e.stopPropagation()}
                          onKeyDown={(e) => {
                            e.stopPropagation();
                            if (e.key === "Enter") commitInlineEdit();
                            if (e.key === "Escape") cancelInlineEdit();
                          }}
                          onBlur={commitInlineEdit}
                          className="min-w-0 flex-1 rounded border border-[var(--primary)] bg-white px-1 py-0.5 text-[12px] font-bold text-[#202124] outline-none sm:text-sm"
                        />
                      ) : (
                        <span data-no-translate={dash.custom ? "true" : undefined} className="min-w-0 max-w-full flex-1 truncate text-left text-[12px] sm:text-[15px]">
                          <span className="sm:hidden">{mobileTabLabel(tabNames[dash.id])}</span>
                          <span className="hidden sm:inline">{tabNames[dash.id]}</span>
                        </span>
                      )}
                      <button
                        type="button"
                        aria-label={`Edit ${tabNames[dash.id]} tab name`}
                        title="Edit tab name"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (editing) commitInlineEdit();
                          else startInlineEdit(dash.id);
                        }}
                        onDoubleClick={(e) => e.stopPropagation()}
                        className={`shrink-0 rounded-full p-1 transition hover:bg-black/10 ${
                          active ? "text-[#5f6368]" : "text-[#80868b]"
                        }`}
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label={`${tabNames[dash.id]} tab menu`}
                        title="Tab menu"
                        onClick={(e) => { e.stopPropagation(); setTabMenuId(dash.id); }}
                        onDoubleClick={(e) => e.stopPropagation()}
                        className={`flex h-8 w-7 shrink-0 items-center justify-center rounded-full text-lg font-black leading-none transition hover:bg-black/10 ${active ? "text-[#5f6368]" : "text-[#80868b]"}`}
                      >
                        ⋮
                      </button>
                      <button
                        type="button"
                        aria-label={`${L("Remove tab", "Tab remove karain")} ${tabNames[dash.id]}`}
                        title={L("Remove this tab", "Ye tab remove karain")}
                        onClick={(e) => { e.stopPropagation(); requestRemoveTab(dash); }}
                        onDoubleClick={(e) => e.stopPropagation()}
                        className="flex h-8 w-7 shrink-0 items-center justify-center rounded-full text-base font-black leading-none text-[#80868b] transition hover:bg-red-100 hover:text-red-600"
                      >
                        ✕
                      </button>
                    </div>
                    {i < tabs.length - 1 && (
                      <span aria-hidden="true" className="mb-2 h-5 w-px shrink-0 bg-[#b9bec7]" />
                    )}
                  </Fragment>
                );
              })}
              </div>
              <button
                type="button"
                onClick={openAddTab}
                className="relative z-10 mb-[2px] flex min-h-[44px] shrink-0 items-center gap-1 whitespace-nowrap rounded-t-[12px] border-2 border-dashed border-teal-300/70 bg-teal-400/15 px-3.5 py-2 text-[14px] font-black text-teal-200 shadow-[0_0_16px_rgba(0,214,159,0.35)] transition hover:bg-teal-400/30 sm:px-5 sm:text-[16px]"
              >
                ➕ {L("Add Tab", "Tab Add Karain")}
              </button>
              <div
                role="tab"
                aria-selected={isSummary}
                tabIndex={0}
                title="Summary"
                onClick={() => switchTab(SUMMARY_ID)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); switchTab(SUMMARY_ID); } }}
                style={isSummary ? { boxShadow: `inset 0 4px 0 ${SUMMARY_COLOR.color}, 0 -3px 10px rgba(60,64,67,0.18)` } : undefined}
                className={`flex shrink-0 cursor-pointer items-center gap-1.5 overflow-hidden rounded-t-[12px] px-2.5 transition sm:px-4 ${
                  isSummary
                    ? "-mb-[6px] h-11 bg-white font-bold text-[#202124]"
                    : "h-10 bg-[#fde68a] font-bold text-[#5f4b00] hover:bg-[#fcd34d]"
                }`}
              >
                <span aria-hidden="true" style={{ backgroundColor: SUMMARY_COLOR.soft }} className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[13px] leading-none">📊</span>
                <span className="whitespace-nowrap text-[13px] sm:text-[15px]">Summary</span>
              </div>
            </div>
          </div>

          {/* White page connected to the active tab */}
          <div className="rounded-b-2xl bg-[var(--surface)] px-4 pb-10 pt-5 sm:px-6">
            {tabMessage && (
              <p aria-live="polite" className="mb-3 rounded-xl bg-[var(--amber-soft)] px-4 py-2.5 text-sm font-bold text-[var(--amber)] [overflow-wrap:anywhere]">{tabMessage}</p>
            )}
            {/* Edit tab names */}
            <div className="flex items-center justify-end">
              <button
                type="button"
                aria-expanded={editNamesOpen}
                onClick={() => (editNamesOpen ? setEditNamesOpen(false) : openEditNames())}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-1.5 text-sm font-bold text-[var(--primary-dark)] transition hover:border-[var(--primary)]"
              >
                <Pencil className="h-4 w-4" aria-hidden="true" /> Edit Tab Names
              </button>
            </div>

            {editNamesOpen && (
              <section
                aria-label="Edit tab names"
                className="mt-3 rounded-2xl border-2 border-[var(--primary)] bg-[var(--surface-soft)] p-4"
              >
                <h2 className="text-base font-bold">Edit Tab Names</h2>
                <p className="mt-0.5 text-xs text-[var(--muted)]">
                  Up to {MAX_TAB_NAME} characters each. You can also tap the ✎ on a tab, or double-click a tab title.
                </p>
                <div className="mt-3 space-y-2">
                  {tabs.map((dash) => (
                    <div key={dash.id} className="flex items-center gap-2">
                      <span aria-hidden="true" className="w-7 shrink-0 text-center text-lg">
                        {dash.icon}
                      </span>
                      <input
                        aria-label={`Tab name for ${tabNames[dash.id]}`}
                        type="text"
                        value={draftNames[dash.id] ?? ""}
                        maxLength={MAX_TAB_NAME}
                        onChange={(e) =>
                          setDraftNames((prev) => ({ ...prev, [dash.id]: e.target.value }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter") saveDraftNames();
                        }}
                        className={`${inputCls} flex-1 py-2.5 text-base font-semibold`}
                      />
                    </div>
                  ))}
                </div>
                {nameMessage && (
                  <p
                    aria-live="polite"
                    className="mt-3 rounded-xl bg-[var(--amber-soft)] px-3 py-2 text-sm font-semibold text-[var(--amber)] [overflow-wrap:anywhere]"
                  >
                    {nameMessage}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={saveDraftNames}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--primary)] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--primary-dark)]"
                  >
                    <Save className="h-4 w-4" aria-hidden="true" /> Save Names
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditNamesOpen(false);
                      setNameMessage(null);
                    }}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-bold text-[var(--muted)] transition hover:border-[var(--primary)]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={resetDraftNames}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-bold text-[var(--primary-dark)] transition hover:border-[var(--primary)]"
                  >
                    Reset to Default Names
                  </button>
                </div>
              </section>
            )}

            {!editNamesOpen && nameMessage && (
              <p
                aria-live="polite"
                className="mt-3 rounded-xl bg-[var(--primary-soft)] px-3 py-2 text-sm font-semibold text-[var(--primary-dark)] [overflow-wrap:anywhere]"
              >
                {nameMessage}
              </p>
            )}

            {/* Main panel display currency + today's date/rate */}
            <section
              aria-label="Main panel currency"
              className="mt-4 rounded-2xl border-2 border-[var(--primary)] bg-[var(--primary-soft)] p-4"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="text-base font-bold text-[var(--primary-dark)] [overflow-wrap:anywhere]">
                  {L("Main Panel Currency - View In?", "Main Panel Currency - Kis Currency Mai Dekhna Hai?")} {L("All Currencies", "Sari Currencies")} ({CURRENCIES.length})
                </span>
                <CurrencySelect
                  ariaLabel="Main panel currency"
                  value={displayCurrency}
                  onChange={changeDisplayCurrency}
                  buttonClassName="rounded-xl border-2 border-[var(--primary)] bg-[var(--surface)] px-3 py-2 text-lg font-bold text-[var(--primary-dark)]"
                />
                <span className="rounded-full bg-[var(--primary)] px-3 py-1 text-sm font-bold text-white">
                  Showing Main Panel in: {displayCurrency}
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold text-[var(--ink)] [overflow-wrap:anywhere]">
                {L("Today's Date", "Aaj ki Date")}: {longDate(todayIso)} | Rate Date: {shortDate(selectedRateDate)}
                {selectedRateDate === todayIso ? " (Today)" : ""} | 1 USD = {fmtRate(rates.USD)} PKR | 1 EUR ={" "}
                {fmtRate(rates.EUR)} PKR
                {displayCurrency !== "USD" && displayCurrency !== "EUR" && displayCurrency !== "PKR" && (
                  <> | 1 {displayCurrency} = {fmtRate(rates[displayCurrency])} PKR</>
                )}
              </p>
            </section>

            {/* Big colorful KPI tiles */}
            <section aria-label="Totals" className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                { icon: "💰", label: L("Total Received", "Total Mila"), pkr: calc.receivedPKR, grad: "from-[#00bfa6]/85 to-[#065f52]/90" },
                { icon: "🧾", label: L("Total Expenses", "Total Kharcha"), pkr: calc.expensesPKR, grad: "from-[#ff6b5e]/85 to-[#8f2d24]/90" },
                { icon: "↩️", label: calc.toReturnPKR < 0 ? L("To Receive Back", "Wapis Lene Hain") : L("To Return", "Wapis Karna Hai"), pkr: Math.abs(calc.toReturnPKR), grad: "from-[#9b7ede]/85 to-[#3a86ff]/85" },
                { icon: "🏦", label: L("Balance Saved", "Balance Bacha"), pkr: calc.balancePKR, grad: "from-[#b8860b]/85 to-[#00a878]/90" },
              ].map((tile) => (
                <div key={tile.label} className={`min-w-0 rounded-[20px] bg-gradient-to-br ${tile.grad} p-4 text-white shadow-[var(--shadow)]`}>
                  <p className="text-3xl" aria-hidden="true">{tile.icon}</p>
                  <p className="mt-1 text-sm font-black uppercase tracking-wide text-white/85">{tile.label}</p>
                  <p className="mt-1 text-[clamp(1.15rem,4vw,1.7rem)] font-black leading-tight tabular-nums [overflow-wrap:anywhere]">
                    {fmt(inDisplay(tile.pkr), displayCurrency)} <span className="text-sm">{displayCurrency}</span>
                  </p>
                  <p className="text-xs font-semibold text-white/85 tabular-nums">{fmt(tile.pkr, "PKR")} PKR</p>
                </div>
              ))}
            </section>

            {/* Big action tiles */}
            <nav aria-label="Quick actions" className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
              <button type="button" disabled={isSummary || !journey} onClick={() => openWizard()}
                className="rounded-[20px] bg-gradient-to-br from-[#e05a4e]/90 to-[#7a2430]/95 p-4 text-left text-white shadow-[var(--shadow)] transition hover:scale-[1.02] disabled:opacity-40">
                <span className="block text-4xl" aria-hidden="true">➕</span>
                <span className="mt-1 block text-lg font-black leading-tight">{L("Add Expense", "Kharcha Add Karain")}</span>
                <span className="text-sm font-semibold text-white/85">{L("Add a new expense", "Add Expense")}</span>
              </button>
              <button type="button" disabled={isSummary || !journey}
                onClick={() => document.getElementById("borrow-section")?.scrollIntoView({ behavior: "smooth" })}
                className="rounded-[20px] bg-gradient-to-br from-[#00a878]/90 to-[#065f52]/95 p-4 text-left text-white shadow-[var(--shadow)] transition hover:scale-[1.02] disabled:opacity-40">
                <span className="block text-4xl" aria-hidden="true">🤝</span>
                <span className="mt-1 block text-lg font-black leading-tight">{L("Money Received / Given", "Paisay Milay / Diye")}</span>
                <span className="text-sm font-semibold text-white/85">➕ {L("Received", "Milay")} · ➖ {L("Given", "Diye")}</span>
              </button>
              <button type="button"
                onClick={() => document.getElementById(isSummary ? "summary-anchor" : "final-summary-section")?.scrollIntoView({ behavior: "smooth" })}
                className="rounded-[20px] bg-gradient-to-br from-[#7c5cbf]/90 to-[#2a1a5e]/95 p-4 text-left text-white shadow-[var(--shadow)] transition hover:scale-[1.02]">
                <span className="block text-4xl" aria-hidden="true">📊</span>
                <span className="mt-1 block text-lg font-black leading-tight">Summary</span>
                <span className="text-sm font-semibold text-white/85">{L("Total Account", "Total Hisaab")}</span>
              </button>
              <button type="button" onClick={() => { setArchiveViewId(null); setJourneyModal("records"); }}
                className="rounded-[20px] bg-gradient-to-br from-[#2563c9]/90 to-[#0a2a52]/95 p-4 text-left text-white shadow-[var(--shadow)] transition hover:scale-[1.02]">
                <span className="block text-4xl" aria-hidden="true">📁</span>
                <span className="mt-1 block text-lg font-black leading-tight">{L("Saved Journeys", "Purana Record")}</span>
                <span className="text-sm font-semibold text-white/85">{L("Old saved trips", "Saved Journeys")}</span>
              </button>
            </nav>

            {/* New day: today's rate not saved yet */}
            {!loading && !dailyRates.some((r) => r.date === todayIso) && (
              <div className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl border-2 border-[var(--amber)] bg-[var(--amber-soft)] px-4 py-3">
                <p className="min-w-0 flex-1 text-base font-bold text-[var(--amber)] [overflow-wrap:anywhere]">
                  {L(`Today's (${shortDate(todayIso)}) currency rate has not been added yet`, `Aaj ${shortDate(todayIso)} ka currency rate abhi add nahi hua hai`)}
                </p>
                <button
                  type="button"
                  onClick={() => openRateModal({ kind: "banner", date: todayIso, currency: displayCurrency })}
                  className="shrink-0 rounded-full bg-[var(--amber)] px-4 py-2 text-sm font-bold text-white transition hover:opacity-90"
                >
                  {L("Enter Today's Rate", "Aaj Ka Rate Batayen")}
                </button>
              </div>
            )}

            {/* Ask that day's rate before adding/changing an entry */}
            {pendingRate && (
              <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 px-4 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]">
                <div className="flex min-h-full items-center justify-center">
                  <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={`Enter rate for ${longDate(pendingRate.date)}`}
                    className="w-full max-w-md rounded-2xl border-2 border-[var(--primary)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]"
                  >
                    <h2 className="text-xl font-bold [overflow-wrap:anywhere]">
                      {L("Enter Today's Conversion Rate", "Aaj Ka Conversion Rate Batayen")} / {L("Enter Rate For", "Enter Rate For")} {longDate(pendingRate.date)}
                    </h2>
                    <p className="mt-2 text-sm font-semibold text-[var(--muted)]">
                      {L("This day's rate is not saved yet. Enter the rate, then the entry will be added.", "Is din ka rate abhi save nahi hai. Rate batayen, phir entry add hogi.")}
                    </p>
                    <div className="mt-4 space-y-2">
                      {(["USD", "EUR", pendingRate.currency ?? "", displayCurrency, convertCurrency] as Currency[])
                        .filter((c, i, all) => c && c !== "PKR" && all.indexOf(c) === i)
                        .map((c) => (
                          <div key={c} className="flex items-center gap-2">
                            <label htmlFor={`modal-rate-${c}`} className="w-32 shrink-0 text-base font-bold">
                              {currencyInfo(c).flag} 1 {c} =
                            </label>
                            <input
                              id={`modal-rate-${c}`}
                              aria-label={`Rate for 1 ${c} in PKR on ${shortDate(pendingRate.date)}`}
                              type="number"
                              inputMode="decimal"
                              min="0"
                              step="any"
                              value={modalRates[c] || ""}
                              placeholder="0"
                              onChange={(e) =>
                                setModalRates((prev) => ({ ...prev, [c]: Number(e.target.value) || 0 }))
                              }
                              className={`${inputCls} flex-1 py-2.5 text-base font-bold`}
                            />
                            <span className="shrink-0 text-base font-bold">PKR</span>
                          </div>
                        ))}
                    </div>
                    <p className="mt-2 text-xs text-[var(--muted)]">
                      {L("The last saved rate is already filled in — change it if you like.", "Last saved rate pehle se likha hai — chaaho to badal do.")}
                    </p>
                    {modalError && (
                      <p aria-live="polite" className="mt-3 rounded-xl bg-[var(--red-soft)] px-3 py-2 text-sm font-semibold text-[var(--red)] [overflow-wrap:anywhere]">
                        {modalError}
                      </p>
                    )}
                    <div className="mt-4 flex flex-col gap-2">
                      <button
                        type="button"
                        disabled={modalSaving}
                        onClick={() => void confirmRateModal(false)}
                        className="w-full rounded-full bg-[var(--primary)] px-4 py-2.5 text-base font-bold text-white transition hover:bg-[var(--primary-dark)] disabled:opacity-50"
                      >
                        {modalSaving
                          ? L("Saving…", "Save ho raha hai…")
                          : pendingRate.kind === "addExpense" || pendingRate.kind === "addTransfer"
                            ? "Save Rate & Add Entry"
                            : pendingRate.kind === "expenseDate" ||
                                pendingRate.kind === "transferDate" ||
                                pendingRate.kind === "receivedDate"
                              ? "Save Rate & Change Date"
                              : "Save Rate"}
                      </button>
                      <button
                        type="button"
                        disabled={modalSaving}
                        onClick={() => void confirmRateModal(true)}
                        className="w-full rounded-full border-2 border-[var(--primary)] bg-[var(--surface)] px-4 py-2.5 text-base font-bold text-[var(--primary-dark)] transition hover:bg-[var(--primary-soft)] disabled:opacity-50"
                      >
                        {pendingRate.kind === "addExpense" || pendingRate.kind === "addTransfer"
                          ? L("Use Last Rate and Add", "Last Rate Use Kar Ke Add Karain")
                          : pendingRate.kind === "expenseDate" ||
                              pendingRate.kind === "transferDate" ||
                              pendingRate.kind === "receivedDate"
                            ? L("Use Last Rate and Change Date", "Last Rate Use Kar Ke Date Change Karain")
                            : L("Use Last Rate", "Last Rate Use Karain")}
                      </button>
                      <button
                        type="button"
                        disabled={modalSaving}
                        onClick={cancelRateModal}
                        className="w-full rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-base font-bold text-[var(--muted)] transition hover:border-[var(--primary)] disabled:opacity-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* All tabs at a glance — tap a pill to switch */}
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {tabs.map((dash) => {
                const active = dash.id === activeTab;
                const mini = tabCalcs[dash.id];
                return (
                  <button
                    key={dash.id}
                    type="button"
                    onClick={() => switchTab(dash.id)}
                    aria-pressed={active}
                    className={`min-w-0 rounded-xl border px-3 py-2 text-left transition ${
                      active
                        ? "border-[var(--primary)] bg-[var(--primary-soft)]"
                        : "border-[var(--border)] bg-[var(--surface-soft)] hover:border-[var(--primary)]"
                    }`}
                  >
                    <span className="block truncate text-xs font-bold">
                      {dash.icon}{" "}
                      <span className="sm:hidden">{truncateName(tabNames[dash.id], 16)}</span>
                      <span className="hidden sm:inline">{tabNames[dash.id]}</span>
                      {active && <span className="hidden sm:inline"> · Open</span>}
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-bold tabular-nums">
                      Balance {fmt(inDisplay(mini.balancePKR), displayCurrency)} {displayCurrency}
                    </span>
                    <span className="block truncate text-[11px] font-semibold text-[var(--muted)]">
                      Used {fmt(inDisplay(mini.expensesPKR), displayCurrency)} {displayCurrency}
                    </span>
                    <span className="block truncate text-[11px] font-semibold text-[var(--muted)]">
                      Balance {fmt(mini.balancePKR, "PKR")} PKR
                    </span>
                  </button>
                );
              })}
            </div>

        {(loading || notice) && (
          <p aria-live="polite" className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--amber-soft)] px-4 py-2.5 text-sm text-[var(--amber)]">
            {loading ? L("Loading your saved entries…", "Saved entries load ho rahi hain…") : notice}
          </p>
        )}

        {isSummary && (
          <p className="mt-4 rounded-xl border-2 border-[var(--primary)] bg-[var(--primary-soft)] px-4 py-3 text-base font-bold text-[var(--primary-dark)] [overflow-wrap:anywhere]">
            📊 This is only summary. To add expense, go to a tab above.
          </p>
        )}

        {/* --------------------- main conversion: 3 bars ---------------------- */}
        <section
          aria-label="Main conversion"
          className="mt-6 rounded-2xl border-2 border-[var(--primary)] bg-[var(--surface)] p-4 shadow-[var(--shadow)] sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold [overflow-wrap:anywhere]">Main Conversion — {tabNames[activeTab]}</h2>
            <span className="rounded-full bg-[var(--primary-soft)] px-3 py-1 text-sm font-bold text-[var(--primary-dark)]">
              {rateDateLabel}
            </span>
          </div>
          <p className="mt-1 text-sm font-semibold text-[var(--muted)] [overflow-wrap:anywhere]">
            {L("Tap a currency to select any currency — the conversion shows instantly 👇", "Currency par tap kar ke koi bhi currency select karain, conversion foran dikhega 👇")}
          </p>

          <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
            {conversionPairs.map((pair, i) => {
              const tone = barTones[i % barTones.length];
              const fromRate = pair.from === "PKR" ? 1 : rates[pair.from] || 0;
              const toRate = pair.to === "PKR" ? 1 : rates[pair.to] || 0;
              const cross = toRate ? fromRate / toRate : 0;
              const rightAmount = conversionAmount * cross;
              const cardPkr = conversionAmount * fromRate;
              const rateCurrenciesOnCard = [pair.from, pair.to].filter(
                (c, idx, all) => c !== "PKR" && all.indexOf(c) === idx,
              );
              const rateApprox =
                !savedRateRecord ||
                rateCurrenciesOnCard.some(
                  (c) =>
                    !["USD", "EUR", "GBP"].includes(c) && rates[c] === currencyInfo(c).rate,
                );
              const selectorCls =
                "w-full min-w-0 rounded-xl border-2 border-white/70 bg-white px-2 py-3 text-base font-black text-[var(--ink)] shadow sm:text-lg";
              return (
                <div key={i} className={`min-w-0 rounded-xl border border-[var(--border)] p-4 ${tone.bg}`}>
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-black uppercase tracking-wide text-white/85">
                      Card {i + 1} · {L("Change Currency", "Currency Change Karain")}
                    </p>
                    {conversionPairs.length > 1 && (
                      <button
                        type="button"
                        aria-label={`Remove conversion card ${i + 1} ${pair.from} to ${pair.to}`}
                        title={L("Remove this card", "Ye card hatayen")}
                        onClick={() => removeConversionCard(i)}
                        className="-mr-1 -mt-1 shrink-0 rounded-full bg-white/25 px-2.5 py-1 text-base font-black leading-none text-white transition hover:bg-white/45"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  {/* From -> To selectors, beech mai swap */}
                  <div className="mt-2 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-1.5">
                    <div className="min-w-0">
                      <p className="mb-1 text-[11px] font-black uppercase tracking-wide text-white/85">From</p>
                      <CurrencySelect
                        ariaLabel={`Conversion card ${i + 1} from currency`}
                        value={pair.from}
                        fullWidth
                        buttonClassName={selectorCls}
                        onChange={(c) => changeConversionPair(i, { from: c })}
                      />
                    </div>
                    <button
                      type="button"
                      aria-label={`Swap currencies card ${i + 1} ${pair.from} and ${pair.to}`}
                      title={L("Swap currencies ⇄", "Currencies ulta karain ⇄")}
                      onClick={() => swapConversionPair(i)}
                      className="mb-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-xl font-black text-[var(--ink)] shadow transition hover:scale-110"
                    >
                      ⇄
                    </button>
                    <div className="min-w-0">
                      <p className="mb-1 text-[11px] font-black uppercase tracking-wide text-white/85">To</p>
                      <CurrencySelect
                        ariaLabel={`Conversion card ${i + 1} to currency`}
                        value={pair.to}
                        align="right"
                        fullWidth
                        buttonClassName={selectorCls}
                        onChange={(c) => changeConversionPair(i, { to: c })}
                      />
                    </div>
                  </div>

                  {/* Bara conversion, foran update */}
                  <p className="mt-3 text-[clamp(1.2rem,4.5vw,1.55rem)] font-black leading-tight tabular-nums [overflow-wrap:anywhere]">
                    {fmt(conversionAmount, pair.from)} {pair.from} = {fmt(rightAmount, pair.to)} {pair.to}
                  </p>
                  <p className="mt-1 text-base font-bold tabular-nums [overflow-wrap:anywhere]">
                    1 {pair.from} = {fmtCross(cross)} {pair.to}
                  </p>

                  {/* Editable PKR rate(s) — edit karne se is Rate Date ke liye save */}
                  <div className="mt-2 space-y-1.5">
                    {rateCurrenciesOnCard.length === 0 ? (
                      <p className="text-base font-bold">1 PKR = 1 PKR</p>
                    ) : (
                      rateCurrenciesOnCard.map((c) => (
                        <p key={c} className="flex flex-wrap items-center gap-1.5 text-base font-bold">
                          <span aria-hidden="true">{currencyInfo(c).flag}</span> 1 {c} =
                          <input
                            aria-label={`Main conversion card ${i + 1} rate for 1 ${c} in PKR`}
                            type="number"
                            inputMode="decimal"
                            min="0"
                            step="any"
                            value={rates[c] || ""}
                            placeholder="0"
                            onChange={(e) => updateRate(c, Number(e.target.value) || 0)}
                            onBlur={(e) => commitCardRate(c, e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") (e.target as HTMLInputElement).blur();
                            }}
                            className="w-24 min-w-0 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-base font-bold text-[var(--ink)] outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-soft)]"
                          />
                          PKR
                        </p>
                      ))
                    )}
                  </div>
                  {rateApprox && (
                    <p className="mt-1.5 text-xs font-bold text-white/90">
                      {L("Approximate rate, please edit ✏️", "Rate approx hai, edit kar lain ✏️")}
                    </p>
                  )}

                  <p className="mt-2.5 rounded-lg bg-[var(--surface)] px-2.5 py-1.5 text-lg font-bold tabular-nums text-[var(--primary-dark)] [overflow-wrap:anywhere]">
                    Main Panel: {fmt(cardPkr / (rates[displayCurrency] || 1), displayCurrency)} {displayCurrency}
                    <span className="block text-xs font-semibold text-[var(--muted)]">
                      {fmt(conversionAmount, pair.from)} {pair.from} ·{" "}
                      {fmt(cardPkr / (rates[secondaryCurrency] || 1), secondaryCurrency)} {secondaryCurrency} · Rate
                      Date: {shortDate(selectedRateDate)}
                    </span>
                  </p>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={addConversionCard}
            className="mt-3 rounded-full border-2 border-dashed border-[var(--primary)] bg-[var(--primary-soft)] px-5 py-2.5 text-base font-black text-[var(--primary-dark)] transition hover:border-solid"
          >
            ➕ {L("Add Another Conversion Card", "Aur Conversion Card Add Karain")}
          </button>
        </section>

        {/* ------------------- today's currency rate by calendar ------------------- */}
        <section aria-label="Today's currency rate" className="mt-4 rounded-2xl border-2 border-[var(--primary)] bg-[var(--surface)] p-4 shadow-[var(--shadow)] sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <CalendarDays className="h-5 w-5 text-[var(--primary)]" /> Today&apos;s Currency Rate
            </h2>
            <span className="rounded-full bg-[var(--primary-soft)] px-3 py-1 text-sm font-bold text-[var(--primary-dark)]">
              {rateDateLabel}
            </span>
            <button type="button" aria-expanded={showRateCalendar} onClick={() => setShowRateCalendar((v) => !v)}
              className="rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-black text-white">
              {showRateCalendar ? L("▲ Close", "▲ Band Karain") : L("▼ Open Rate Calendar", "▼ Rate Calendar Kholain")}
            </button>
          </div>

          <div className={`mt-4 grid grid-cols-1 gap-5 lg:grid-cols-[17rem_minmax(0,1fr)_minmax(0,1fr)] ${showRateCalendar ? "" : "hidden"}`}>
            {/* calendar picker */}
            <div className="min-w-0">
              <label className={labelCls} htmlFor="rate-date">Pick a Date</label>
              <div className="mt-1 flex items-stretch gap-2">
                <input
                  id="rate-date"
                  type="date"
                  value={selectedRateDate}
                  onChange={(e) => selectRateDate(e.target.value)}
                  className={`${inputCls} flex-1 py-2.5 text-base font-semibold`}
                />
                <button
                  type="button"
                  disabled={selectedRateDate === todayIso}
                  onClick={() => selectRateDate(todayIso)}
                  className="shrink-0 rounded-lg bg-[var(--primary)] px-4 text-sm font-semibold text-white transition hover:bg-[var(--primary-dark)] disabled:cursor-default disabled:opacity-40"
                >
                  Today
                </button>
              </div>
              <p className="mt-2 text-base font-bold">{longDate(selectedRateDate)}</p>
              <button
                type="button"
                onClick={() => void saveDailyRate()}
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[var(--primary)] px-4 py-2.5 text-base font-semibold text-white transition hover:bg-[var(--primary-dark)]"
              >
                <Save className="h-5 w-5" /> Save Rate For This Date
              </button>
              <p
                aria-live="polite"
                className={`mt-3 rounded-xl px-3 py-2.5 text-sm font-semibold [overflow-wrap:anywhere] ${
                  savedRateRecord && !rateDirty && !rateMessage?.startsWith("Could not")
                    ? "bg-[var(--primary-soft)] text-[var(--primary-dark)]"
                    : rateMessage?.startsWith("Could not")
                      ? "bg-[var(--red-soft)] text-[var(--red)]"
                      : "bg-[var(--amber-soft)] text-[var(--amber)]"
                }`}
              >
                {rateStatus}
              </p>
            </div>

            {/* editable rates for the selected date */}
            <div className="min-w-0">
              <p className="text-sm font-bold">Edit rates for this date</p>
              <p className="mt-0.5 text-xs font-semibold text-[var(--muted)]">
                🇵🇰 PKR base = 1 · {L("Approximate rate — edit it to your day's correct rate.", "Rate approx hai, apne din ka sahi rate edit kar lain.")}
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {rateCurrencies.map((c) => (
                  <div key={c}>
                    <label className={labelCls} htmlFor={`daily-rate-${c}`}>
                      {currencyInfo(c).flag} {c} {currencyInfo(c).symbol} → PKR
                    </label>
                    <input
                      id={`daily-rate-${c}`}
                      aria-label={`${c} to PKR rate for selected date`}
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="any"
                      value={rates[c] || ""}
                      placeholder="0"
                      onChange={(e) => updateRate(c, Number(e.target.value) || 0)}
                      className={`${inputCls} mt-1 py-2 text-base font-semibold`}
                    />
                  </div>
                ))}
              </div>
              <p className="mt-2 text-xs text-[var(--muted)]">1 unit of each currency = this many PKR.</p>
              <div className="mt-3">
                <p className="text-sm font-bold">{L("Add Another Currency's Rate", "Aur Currency Ka Rate Add Karain")}</p>
                <CurrencySelect
                  ariaLabel={L("Add another currency's rate", "Aur currency ka rate add karain")}
                  value=""
                  placeholder={L(`+ Choose currency — All Currencies (${CURRENCIES.length})`, `+ Currency chunein — Sari Currencies (${CURRENCIES.length})`)}
                  fullWidth
                  buttonClassName="mt-1.5 w-full rounded-xl border-2 border-dashed border-[var(--primary)] bg-[var(--primary-soft)] px-3 py-2.5 text-sm font-bold text-[var(--primary-dark)]"
                  onChange={(c) => {
                    if (c === "PKR") return;
                    setExtraRateCurrencies((prev) => (prev.includes(c) ? prev : [...prev, c]));
                    if (!(rates[c] > 0)) updateRate(c, currencyInfo(c).rate);
                  }}
                />
              </div>
            </div>

            {/* rate history */}
            <div className="min-w-0">
              <p className="text-sm font-bold">Rate History</p>
              <div className="mt-2 grid grid-cols-[minmax(0,1fr)_3.9rem_3.9rem_3.9rem] gap-x-1.5 px-2 text-[11px] font-semibold uppercase text-[var(--muted)]">
                <span>Date</span>
                <span className="text-right">USD→PKR</span>
                <span className="text-right">EUR→PKR</span>
                <span className="text-right">GBP→PKR</span>
              </div>
              <div className="mt-1 max-h-56 space-y-1 overflow-y-auto">
                {rateHistory.map((row) => {
                  const selected = row.date === selectedRateDate;
                  return (
                    <button
                      key={row.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => selectRateDate(row.date)}
                      className={`grid w-full grid-cols-[minmax(0,1fr)_3.9rem_3.9rem_3.9rem] gap-x-1.5 rounded-lg border px-2 py-2 text-left text-sm transition ${
                        selected
                          ? "border-[var(--primary)] bg-[var(--primary-soft)] font-bold text-[var(--primary-dark)]"
                          : "border-[var(--border)] bg-[var(--surface-soft)] hover:border-[var(--primary)]"
                      }`}
                    >
                      <span className="min-w-0 truncate">
                        {shortDate(row.date)}{row.date === todayIso ? " (Today)" : ""}
                      </span>
                      <span className="text-right tabular-nums">{fmtRate(row.rates.USD)}</span>
                      <span className="text-right tabular-nums">{fmtRate(row.rates.EUR)}</span>
                      <span className="text-right tabular-nums">{fmtRate(row.rates.GBP)}</span>
                      {historyExtraCurrencies.length > 0 && (
                        <span className="col-span-4 text-xs font-medium text-[var(--muted)] [overflow-wrap:anywhere]">
                          {historyExtraCurrencies
                            .map((c) => `1 ${c} = ${fmtRate(row.rates[c] ?? currencyInfo(c).rate)} PKR`)
                            .join(" · ")}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------- Summary (read-only) ------------------------- */}
        {isSummary && (
          <>
            <section id="summary-anchor" aria-label="Summary" className="mt-6">
              <h2 className="text-[clamp(1.8rem,6vw,2.6rem)] font-black leading-tight">📊 Summary</h2>
              <p className="mt-1 inline-block rounded-full bg-[var(--primary)] px-4 py-1.5 text-base font-black text-white">
                {L("Total Summary of All Tabs", "Sab Tabs Ka Total Summary")}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" onClick={downloadTotalXls}
                  className="min-w-0 flex-1 basis-64 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-3.5 text-base font-black text-white shadow-[0_10px_30px_-10px_rgba(0,214,159,0.8)] transition hover:scale-[1.01] sm:text-lg">
                  📥 {L("Download Total Summary (XLS)", "Total Summary Download Karain (XLS)")}
                </button>
                <button type="button" onClick={copyTotalSummary}
                  className="rounded-full border-2 border-amber-300/70 bg-[var(--amber-soft)] px-5 py-3.5 text-base font-black text-[var(--amber)] transition hover:border-amber-300 sm:text-lg">
                  📋 {L("Copy Total Summary", "Total Summary Copy Karain")}
                </button>
              </div>
              {exportToastEl}
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {tabs.map((tab, i) => (
                  <Fragment key={tab.id}>
                    {i > 0 && <span aria-hidden="true" className="font-black text-[var(--muted)]">+</span>}
                    <span style={{ backgroundColor: tab.soft, color: tab.dark, borderColor: tab.color }} className="rounded-full border-2 px-3 py-1 text-sm font-black [overflow-wrap:anywhere]">
                      {tab.icon} <span data-no-translate={tab.custom ? "true" : undefined}>{tab.name}</span>
                    </span>
                  </Fragment>
                ))}
                <span aria-hidden="true" className="font-black text-[var(--muted)]">=</span>
                <span className="rounded-full bg-[var(--primary-soft)] px-3 py-1 text-sm font-black text-[var(--primary-dark)]">
                  {tabs.length} {L("Tabs Total", "Tabs Total")}
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold text-[var(--muted)]">
                Showing Main Panel in: {displayCurrency} · Rate Date: {shortDate(selectedRateDate)}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  {
                    label: "Total Received Together",
                    pkr: combinedTotals.receivedPKR,
                    sub: tabs.map((t) => `${t.name} ${fmt(tabCalcs[t.id].receivedPKR, "PKR")} PKR`).join(" · "),
                  },
                  {
                    label: "Total Expenses Together",
                    pkr: combinedTotals.expensesPKR,
                    sub: tabs.map((t) => `${t.name} ${fmt(tabCalcs[t.id].expensesPKR, "PKR")} PKR`).join(" · "),
                  },
                  {
                    label: "Total To Return Together",
                    pkr: combinedTotals.toReturnPKR,
                    sub: tabs.map((t) => `${t.name} to return ${fmt(tabCalcs[t.id].toReturnPKR, "PKR")} PKR`).join(" · "),
                  },
                  {
                    label: "Total Balance Together",
                    pkr: combinedTotals.balancePKR,
                    sub: `Net Saved After Returning Together: ${fmt(combinedTotals.netSavedPKR, "PKR")} PKR (${fmt(combinedTotals.netSavedPKR / (rates.USD || 1), "USD")} USD · ${fmt(combinedTotals.netSavedPKR / (rates.EUR || 1), "EUR")} EUR)`,
                  },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="min-w-0 rounded-2xl border-2 border-[var(--primary)] bg-[var(--surface)] p-3 shadow-[var(--shadow)] sm:p-4"
                  >
                    <p className={labelCls}>{kpi.label}</p>
                    <p className="mt-2 text-[clamp(1.1rem,4vw,1.6rem)] font-bold leading-tight tabular-nums text-[var(--primary-dark)] [overflow-wrap:anywhere]">
                      {fmt(inDisplay(kpi.pkr), displayCurrency)}{" "}
                      <span className="text-sm font-semibold">{displayCurrency}</span>
                    </p>
                    <p className="mt-1 text-sm font-semibold tabular-nums text-[var(--muted)] [overflow-wrap:anywhere]">
                      {(["USD", "EUR", "PKR"] as Currency[])
                        .filter((c) => c !== displayCurrency)
                        .map((c) => `${fmt(kpi.pkr / (rates[c] || 1), c)} ${c}`)
                        .join(" · ")}
                    </p>
                    <p className="mt-2 text-xs font-medium text-[var(--muted)] [overflow-wrap:anywhere]">{kpi.sub}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* One-line glance strips */}
            <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-2 text-sm font-semibold">
              {tabs.map((tab, i) => (
                <Fragment key={tab.id}>
                  {i > 0 && <span aria-hidden="true" className="text-[var(--muted)]">|</span>}
                  <span className="[overflow-wrap:anywhere]">
                    {tab.icon} <span data-no-translate={tab.custom ? "true" : undefined}>{tab.name}</span> Balance {fmt(inDisplay(tabCalcs[tab.id].balancePKR), displayCurrency)}{" "}
                    {displayCurrency} ({fmt(tabCalcs[tab.id].balancePKR, "PKR")} PKR)
                  </span>
                </Fragment>
              ))}
            </p>

            <div className="mt-3 flex items-center justify-end gap-4 text-sm font-semibold">
              <button
                type="button"
                onClick={() => setAllSummarySections(true)}
                className="text-[var(--primary-dark)] underline-offset-2 hover:underline"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={() => setAllSummarySections(false)}
                className="text-[var(--muted)] underline-offset-2 hover:underline"
              >
                Close All
              </button>
            </div>

            {/* One summary card per tab inside click-down bars */}
            <div className="mt-3 grid grid-cols-1 gap-3">
              {tabs.map((tab) => {
                const card = { ...tab, c: tabCalcs[tab.id] };
                return (
                <SummaryAccordion
                  key={card.id}
                  title={`${card.icon} ${tabNames[card.id]} Summary Details`}
                  amount={`${fmt(inDisplay(card.c.balancePKR), displayCurrency)} ${displayCurrency}`}
                  open={!!openSummarySections[card.id]}
                  onToggle={() => toggleSummarySection(card.id)}
                >
                <div
                  style={{ borderColor: card.color }}
                  className="min-w-0 rounded-2xl border-2 bg-[var(--surface)] p-4 shadow-[var(--shadow)] sm:p-5"
                >
                  <h3 style={{ backgroundColor: card.soft, color: card.dark }} className="rounded-xl px-3 py-2 text-lg font-bold [overflow-wrap:anywhere]">{card.icon} <span data-no-translate={card.custom ? "true" : undefined}>{tabNames[card.id]}</span> Summary</h3>
                  <dl className="mt-3 divide-y divide-[var(--border)]">
                    {(
                      [
                        ["Received", card.c.receivedPKR],
                        [L("➕ Money Received", "➕ Paisay Milay / Liye"), card.c.borrowedPKR],
                        ["− Expenses Used", card.c.expensesPKR],
                        [L("➖ Money Given", "➖ Paisay Diye"), card.c.givenPKR],
                        ["Balance Remaining", card.c.balancePKR],
                        ["Amount To Return", card.c.toReturnPKR],
                        ["Net Saved After Returning", card.c.netSavedPKR],
                      ] as [string, number][]
                    ).map(([label, pkr]) => (
                      <div key={label} className="flex items-baseline justify-between gap-3 py-2">
                        <dt className="min-w-0 text-sm font-semibold [overflow-wrap:anywhere]">{label}</dt>
                        <dd className="shrink-0 text-right">
                          <span className="block text-base font-bold tabular-nums text-[var(--primary-dark)]">
                            {label.startsWith("➕") ? "+" : label.startsWith("➖") ? "−" : ""}{fmt(inDisplay(pkr), displayCurrency)} {displayCurrency}
                          </span>
                          <span className="block text-xs tabular-nums text-[var(--muted)]">
                            {(["USD", "EUR", "PKR"] as Currency[])
                              .filter((c) => c !== displayCurrency)
                              .map((c) => `${fmt(pkr / (rates[c] || 1), c)} ${c}`)
                              .join(" · ")}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => switchTab(card.id)}
                      style={{ backgroundColor: card.color }}
                      className="min-w-0 flex-1 basis-48 rounded-full px-4 py-2.5 text-base font-semibold text-white transition hover:opacity-90"
                    >
                      Open <span data-no-translate={card.custom ? "true" : undefined}>{tabNames[card.id]}</span> Tab
                    </button>
                    <button
                      type="button"
                      aria-label={`${L("Download This Tab Summary (XLS)", "Is Tab Ki Summary Download Karain (XLS)")} — ${tabNames[card.id]}`}
                      onClick={() => downloadTabXls(card.id)}
                      className="shrink-0 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-2.5 text-base font-black text-white shadow transition hover:scale-[1.03]"
                    >
                      📥 XLS
                    </button>
                  </div>
                </div>
                </SummaryAccordion>
                );
              })}
            </div>

            <SummaryAccordion
              title="Combined Table Details - All Tabs | Total"
              amount={`${fmt(inDisplay(combinedTotals.expensesPKR), displayCurrency)} ${displayCurrency}`}
              open={!!openSummarySections.combined}
              onToggle={() => toggleSummarySection("combined")}
            >
            <section aria-label="Combined summary table" className="mt-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-bold">Combined Summary</h2>
                <div className="inline-flex overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)]" role="group" aria-label="Summary currency">
                  {summaryOptions.map((c) => (
                    <button
                      key={c}
                      type="button"
                      aria-pressed={summaryCurrency === c}
                      onClick={() => setSummaryCurrency(c)}
                      className={`px-4 py-2 text-sm font-bold transition ${
                        summaryCurrency === c
                          ? "bg-[var(--primary)] text-white"
                          : "text-[var(--muted)] hover:text-[var(--primary-dark)]"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <CurrencySelect
                  ariaLabel={L("Combined summary currency, all currencies", "Combined summary currency, sari currencies")}
                  value={summaryCurrency}
                  onChange={setSummaryCurrency}
                  align="right"
                  buttonClassName="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm font-bold"
                />
              </div>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow)]">
                <table className="w-full min-w-[34rem] border-collapse text-sm sm:text-base">
                  <thead>
                    <tr className="border-b border-[var(--border)] bg-[var(--surface-soft)] text-left">
                      <th className="px-4 py-3 font-semibold">Item</th>
                      {tabs.map((tab) => (
                        <th key={tab.id} className="px-4 py-3 text-right font-semibold [overflow-wrap:anywhere]">{tab.icon} <span data-no-translate={tab.custom ? "true" : undefined}>{tab.name}</span></th>
                      ))}
                      <th className="bg-[var(--primary-soft)] px-4 py-3 text-right font-bold text-[var(--primary-dark)]">
                        TOTAL Together
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {combinedRows.map((row) => {
                      const rowCls =
                        row.kind === "balance"
                          ? "bg-[var(--primary-soft)]/60 font-bold text-[var(--green)]"
                          : row.kind === "return"
                            ? "bg-[var(--amber-soft)] font-bold text-[var(--amber)]"
                            : row.kind === "total" || row.kind === "net"
                              ? "bg-[var(--surface-soft)] font-bold"
                              : "";
                      return (
                        <tr key={row.label} className={`border-b border-[var(--border)] last:border-0 ${rowCls}`}>
                          <td className="px-4 py-3 [overflow-wrap:anywhere]">{row.label}</td>
                          {tabs.map((tab) => (
                            <td key={tab.id} className="px-4 py-3 text-right tabular-nums">
                              {row.sign ?? ""}{fmt(inSummaryCurrency(row.perTab[tab.id] ?? 0), summaryCurrency)}
                            </td>
                          ))}
                          <td className="bg-[var(--primary-soft)] px-4 py-3 text-right font-bold tabular-nums text-[var(--primary-dark)]">
                            {row.sign ?? ""}{fmt(inSummaryCurrency(row.total), summaryCurrency)} {summaryCurrency}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
            </SummaryAccordion>

            {/* total expenses bifurcation together */}
            <SummaryAccordion
              title="Expenses Bifurcation Details - Travel, Food, Stay..."
              amount={`${fmt(inDisplay(combinedTotals.expensesPKR), displayCurrency)} ${displayCurrency}`}
              open={!!openSummarySections.bifurcation}
              onToggle={() => toggleSummarySection("bifurcation")}
            >
            <section aria-label="Total expenses bifurcation together" className="mt-0">
              <h2 className="flex items-center gap-2 text-xl font-bold">
                <Layers className="h-5 w-5 text-[var(--primary)]" /> Total Expenses Bifurcation — Together
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <div className="inline-flex overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)]" role="group" aria-label="Bifurcation currency">
                  {summaryOptions.map((c) => (
                    <button
                      key={c}
                      type="button"
                      aria-pressed={summaryCurrency === c}
                      onClick={() => setSummaryCurrency(c)}
                      className={`px-4 py-1.5 text-sm font-bold transition ${
                        summaryCurrency === c
                          ? "bg-[var(--primary)] text-white"
                          : "text-[var(--muted)] hover:text-[var(--primary-dark)]"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <CurrencySelect
                  ariaLabel={L("Bifurcation currency, all currencies", "Bifurcation currency, sari currencies")}
                  value={summaryCurrency}
                  onChange={setSummaryCurrency}
                  buttonClassName="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm font-bold"
                />
                <p className="text-sm text-[var(--muted)]">
                  Amounts in {currencyInfo(summaryCurrency).flag} {summaryCurrency} {currencyInfo(summaryCurrency).symbol} — {L("All Currencies", "Sari Currencies")} ({CURRENCIES.length})
                </p>
              </div>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow)]">
                <table className="w-full min-w-[34rem] border-collapse text-sm sm:text-base">
                  <thead>
                    <tr className="border-b border-[var(--border)] bg-[var(--surface-soft)] text-left">
                      <th className="px-4 py-3 font-semibold">Group / Category</th>
                      {tabs.map((tab) => (
                        <th key={tab.id} className="px-4 py-3 text-right font-semibold [overflow-wrap:anywhere]">{tab.icon} <span data-no-translate={tab.custom ? "true" : undefined}>{tab.name}</span></th>
                      ))}
                      <th className="bg-[var(--primary-soft)] px-4 py-3 text-right font-bold text-[var(--primary-dark)]">
                        Total Together
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {summaryGroupStats.map((group) => (
                      <Fragment key={group.name}>
                        <tr className="border-b border-[var(--border)] bg-[var(--surface-soft)] font-bold">
                          <td className="px-4 py-3 [overflow-wrap:anywhere]">
                            {group.name}
                            <span className="block text-xs font-medium text-[var(--muted)]">
                              {tabs.map((t) => `${tabNames[t.id]} ${group.perTabCount[t.id] ?? 0}`).join(" + ")} ={" "}
                              {group.totalCount} entries
                            </span>
                          </td>
                          {tabs.map((t) => (
                            <td key={t.id} className="px-4 py-3 text-right tabular-nums">
                              {fmt(inSummaryCurrency(group.perTabPkr[t.id] ?? 0), summaryCurrency)}
                            </td>
                          ))}
                          <td className="bg-[var(--primary-soft)] px-4 py-3 text-right font-bold tabular-nums text-[var(--primary-dark)]">
                            {fmt(inSummaryCurrency(group.totalPkr), summaryCurrency)} {summaryCurrency}
                          </td>
                        </tr>
                        {group.subs.map((sub) => (
                          <tr
                            key={`${group.name}-${sub.name}`}
                            className={`border-b border-[var(--border)] ${sub.totalCount === 0 ? "opacity-55" : ""}`}
                          >
                            <td className="py-2.5 pl-8 pr-4 [overflow-wrap:anywhere]">
                              {sub.name}
                              <span className="block text-xs text-[var(--muted)]">
                                {tabs.map((t) => `${tabNames[t.id]} ${sub.perTabCount[t.id] ?? 0}`).join(" + ")} ={" "}
                                {sub.totalCount} entries
                              </span>
                            </td>
                            {tabs.map((t) => (
                              <td key={t.id} className="px-4 py-2.5 text-right tabular-nums">
                                {fmt(inSummaryCurrency(sub.perTabPkr[t.id] ?? 0), summaryCurrency)}
                              </td>
                            ))}
                            <td className="bg-[var(--primary-soft)]/60 px-4 py-2.5 text-right font-semibold tabular-nums">
                              {fmt(inSummaryCurrency(sub.totalPkr), summaryCurrency)} {summaryCurrency}
                            </td>
                          </tr>
                        ))}
                      </Fragment>
                    ))}
                    <tr className="bg-[var(--primary-soft)] font-bold text-[var(--primary-dark)]">
                      <td className="px-4 py-3 [overflow-wrap:anywhere]">
                        Grand Total Expenses
                        <span className="block text-xs font-medium">
                          {tabs.map((t) => `${tabNames[t.id]} ${expenses.filter((r) => (r.dashboard ?? "personal") === t.id).length}`).join(" + ")} ={" "}
                          {expenses.filter((r) => tabIdSet.has(r.dashboard ?? "personal")).length} entries
                        </span>
                      </td>
                      {tabs.map((t) => (
                        <td key={t.id} className="px-4 py-3 text-right tabular-nums">
                          {fmt(inSummaryCurrency(tabCalcs[t.id].expensesPKR), summaryCurrency)}
                        </td>
                      ))}
                      <td className="px-4 py-3 text-right tabular-nums">
                        {fmt(inSummaryCurrency(combinedTotals.expensesPKR), summaryCurrency)} {summaryCurrency}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
            </SummaryAccordion>

            <SummaryAccordion
              title={L("👥 Person-Wise Account Details - All Tabs Combined", "👥 Banda-Wise Hisab Details - Sare Tabs Mila Kar")}
              amount={`${combinedTotals.toReturnPKR < 0 ? "-" : "+"}${fmt(Math.abs(inDisplay(combinedTotals.toReturnPKR)), displayCurrency)} ${displayCurrency}`}
              open={!!openSummarySections.banda}
              onToggle={() => toggleSummarySection("banda")}
            >
              {combinedPersonStats.length === 0 ? (
                <p className="rounded-[20px] border-2 border-dashed border-[var(--border)] bg-[var(--surface-soft)] px-4 py-5 text-center font-semibold text-[var(--muted)]">
                  {L("Example: received ➕ 100 from Ahmed, gave ➖ 50 to Bilal — each person's account will appear here separately.", "Maslan: Ahmed se ➕ 100 milay, Bilal ko ➖ 50 diye, dono ka hisab yahan alag alag ayega.")}
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {combinedPersonStats.map((person) => (
                    <div key={person.name} className="min-w-0 rounded-[20px] border-[3px] border-[var(--border)] bg-white p-4 shadow-[var(--shadow)]">
                      <div className="flex items-center gap-3">
                        <span aria-hidden="true" className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${avatarGradient(person.name)} text-2xl font-black text-white`}>
                          {person.name.trim().charAt(0).toUpperCase() || "?"}
                        </span>
                        <p className="min-w-0 flex-1 text-xl font-black leading-tight [overflow-wrap:anywhere]">{person.name}</p>
                        <span className="shrink-0 text-sm font-bold text-[var(--muted)]">{person.count} {person.count === 1 ? "entry" : "entries"}</span>
                      </div>
                      <p className="mt-3 font-bold leading-relaxed [overflow-wrap:anywhere]">
                        <span className="text-emerald-600">➕ {L("Received", "Liye")}: +{fmt(inDisplay(person.inPkr), displayCurrency)} {displayCurrency}</span>
                        {" | "}
                        <span className="text-rose-600">➖ {L("Given", "Diye")}: -{fmt(inDisplay(person.outPkr), displayCurrency)} {displayCurrency}</span>
                      </p>
                      <p className={`mt-1 text-lg font-black [overflow-wrap:anywhere] ${person.netPkr > 0.005 ? "text-emerald-700" : person.netPkr < -0.005 ? "text-rose-700" : "text-[var(--muted)]"}`}>
                        {netWording(person.netPkr, person.name)}
                      </p>
                      <p className="mt-0.5 text-xs font-bold tabular-nums text-[var(--muted)] [overflow-wrap:anywhere]">
                        {tabs.map((t) => {
                          const v = person.perTabNetPkr[t.id] ?? 0;
                          return `${t.icon} ${tabNames[t.id]}: ${v < 0 ? "-" : "+"}${fmt(Math.abs(inDisplay(v)), displayCurrency)} ${displayCurrency}`;
                        }).join(" · ")}
                        {" · "}Net {person.netPkr < 0 ? "-" : "+"}{fmt(Math.abs(person.netPkr), "PKR")} PKR
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </SummaryAccordion>
          </>
        )}

        {!isSummary && (
          <>
        {/* ------------------------- 1. amount received ------------------------ */}
        <section aria-label="Amount received" className="mt-6">
          <div className="grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
            {/* box 1 */}
            <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
              <p className={labelCls}>1 · {!isPersonal ? `Amount Received From ${tabNames[dashTab]}` : "Amount I Received"}</p>
              <div className="mt-3 flex items-stretch gap-2">
                <input
                  aria-label="Amount received"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  value={receivedAmount || ""}
                  placeholder="0"
                  onChange={(e) => updateSettings({ receivedAmount: Number(e.target.value) || 0 })}
                  onBlur={() => void persistSettings(settings)}
                  className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-2 text-[clamp(1.6rem,5vw,2.2rem)] font-bold leading-none outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-soft)]"
                />
                <CurrencySelect
                  ariaLabel="Received currency"
                  value={baseCurrency}
                  onChange={(c) => updateSettings({ baseCurrency: c }, true)}
                  align="right"
                  buttonClassName="rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-2.5 py-2 text-base font-bold"
                />
              </div>
              <div className="mt-3">
                <label className={labelCls} htmlFor="received-date">Received Date</label>
                <input
                  id="received-date"
                  type="date"
                  value={receivedDate}
                  onChange={(e) => handleReceivedDateChange(e.target.value)}
                  className={`${inputCls} mt-1 py-2 text-base font-semibold`}
                />
                <p className="mt-2 text-sm font-semibold text-[var(--primary-dark)] [overflow-wrap:anywhere]">
                  Converted on {shortDate(receivedDate)} at 1 {baseCurrency} = {fmtRate(receivedBaseRate)} PKR, 1{" "}
                  {baseCurrency} = {(receivedBaseRate / (receivedConvertRate || 1)).toFixed(4)} {convertCurrency}
                </p>
              </div>
              <p className="mt-3 text-sm text-[var(--muted)]">
                {!isPersonal
                  ? `Total amount received from ${tabNames[dashTab]}, in ${baseCurrency}.`
                  : `Total amount you received, in ${baseCurrency}.`}
              </p>
            </div>

            <div className="flex items-center justify-center text-[var(--primary)]" aria-hidden="true">
              <ArrowRight className="hidden h-7 w-7 lg:block" />
              <ArrowDown className="h-6 w-6 lg:hidden" />
            </div>

            {/* box 2 */}
            <div className="min-w-0 rounded-2xl border-2 border-[var(--primary)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
              <p className={labelCls}>2 · Convert To</p>
              <div className="mt-3 flex items-stretch gap-2">
                <p className="min-w-0 flex-1 truncate rounded-xl bg-[var(--primary-soft)] px-3 py-2 text-[clamp(1.6rem,5vw,2.2rem)] font-bold leading-none text-[var(--primary-dark)]">
                  {fmt(convertedAmount, convertCurrency)}
                </p>
                <CurrencySelect
                  ariaLabel="Convert to currency"
                  value={convertCurrency}
                  onChange={(c) => updateSettings({ convertCurrency: c }, true)}
                  align="right"
                  buttonClassName="rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-2.5 py-2 text-base font-bold"
                />
              </div>
              <p className="mt-3 text-sm font-semibold text-[var(--ink)]">
                1 {baseCurrency} = {crossRate.toFixed(4)} {convertCurrency}
              </p>
              <p className="mt-1 text-base font-bold text-[var(--primary-dark)] [overflow-wrap:anywhere]">
                {L("In Main Panel", "Main Panel mai")}: {fmt(inDisplay(calc.receivedPKR), displayCurrency)} {displayCurrency}
                <span className="block text-xs font-semibold text-[var(--muted)]">
                  {fmt(inSecondary(calc.receivedPKR), secondaryCurrency)} {secondaryCurrency} · Converted on{" "}
                  {shortDate(receivedDate)}
                </span>
              </p>
            </div>

            <div className="flex items-center justify-center text-[var(--primary)]" aria-hidden="true">
              <ArrowRight className="hidden h-7 w-7 lg:block" />
              <ArrowDown className="h-6 w-6 lg:hidden" />
            </div>

            {/* box 3 — always PKR, always dark glass (never blank).
                Root cause of the white card: this box used bg-[var(--ink)],
                and --ink is white in the dark theme, so white text sat on a
                white background. It now uses the same dark glass as boxes 1-2
                and always renders its content (0 / -- when empty). */}
            <div className="min-w-0 rounded-2xl border-2 border-[var(--primary)] bg-[var(--surface)] p-5 text-white shadow-[var(--shadow)]">
              <p className={labelCls}>3 · {L("Always PKR", "Hamesha PKR")}</p>
              <div className="mt-3 flex items-stretch gap-2">
                <p className="min-w-0 flex-1 rounded-xl bg-[var(--primary-soft)] px-3 py-2 text-[clamp(1.6rem,5vw,2.2rem)] font-bold leading-none text-[var(--primary-dark)] [overflow-wrap:anywhere]">
                  {fmt(receivedAmount * receivedBaseRate, "PKR")}
                </p>
                <span className="flex shrink-0 items-center rounded-xl bg-[var(--amber)] px-3 py-2 text-base font-black text-[#241a02]">
                  🇵🇰 PKR Rs
                </span>
              </div>
              <p className="mt-3 text-sm font-semibold text-[var(--ink)] [overflow-wrap:anywhere]">
                1 {baseCurrency} = {receivedBaseRate > 0 ? fmtRate(receivedBaseRate) : "--"} PKR
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--muted)] [overflow-wrap:anywhere]">
                Converted on {shortDate(receivedDate)}
              </p>
              <p className="mt-3 text-sm text-[var(--muted)] [overflow-wrap:anywhere]">
                {L("Third box is always PKR.", "Teesra box hamesha PKR hai.")}
              </p>
            </div>
          </div>

        </section>

        {/* ------------------------- add category by myself ------------------------ */}
        <section aria-label="Add category" className="mt-8 rounded-2xl border-2 border-[var(--primary)] bg-[var(--surface)] p-4 shadow-[var(--shadow)] sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <FolderPlus className="h-5 w-5 text-[var(--primary)]" /> ✨ Add Category by Myself
            </h2>
            <button type="button" aria-expanded={showAddCategory} onClick={() => setShowAddCategory((v) => !v)}
              className="rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-black text-white">
              {showAddCategory ? L("▲ Close", "▲ Band Karain") : L("▼ Open", "▼ Kholain")}
            </button>
          </div>
          <div className={showAddCategory ? "" : "hidden"}>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Type a new category, choose its group, and it appears in the expense dropdown and the group breakdown below.
            Categories are shared by both dashboards; expenses and totals stay separate.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] sm:items-end">
            <div>
              <label className={labelCls} htmlFor="new-category-name">New Category Name</label>
              <input
                id="new-category-name"
                type="text"
                value={newCatName}
                placeholder="e.g. Rickshaw, Pharmacy"
                onChange={(e) => setNewCatName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") void addCategory();
                }}
                className={`${inputCls} mt-1 py-2.5 text-base`}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="new-category-group">Under Group</label>
              <select
                id="new-category-group"
                value={newCatGroup}
                onChange={(e) => setNewCatGroup(e.target.value)}
                className={`${inputCls} mt-1 py-2.5 text-base font-semibold`}
              >
                {allGroups.map((g) => (
                  <option key={g.name} value={g.name}>{g.name}</option>
                ))}
                <option value="__new__">+ New Group</option>
              </select>
            </div>
            <button
              type="button"
              onClick={() => void addCategory()}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--primary)] px-5 py-2.5 text-base font-semibold text-white transition hover:bg-[var(--primary-dark)]"
            >
              <Plus className="h-5 w-5" /> Add Category
            </button>
          </div>

          {newCatGroup === "__new__" && (
            <div className="mt-3 max-w-sm">
              <label className={labelCls} htmlFor="new-group-name">New Group Name</label>
              <input
                id="new-group-name"
                type="text"
                value={newGroupName}
                placeholder="e.g. Medical"
                onChange={(e) => setNewGroupName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") void addCategory();
                }}
                className={`${inputCls} mt-1 py-2.5 text-base`}
              />
            </div>
          )}

          <div className="mt-4">
            <p className="text-sm font-black">{L("Choose an Icon 👇", "Icon Chunein 👇")}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {ICON_CHOICES.map((icon) => (
                <button key={icon} type="button" aria-label={`Icon ${icon}`} aria-pressed={newCatIcon === icon}
                  onClick={() => setNewCatIcon(icon)}
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl border-2 text-2xl transition ${newCatIcon === icon ? "border-[var(--primary)] bg-[var(--primary-soft)] scale-110" : "border-[var(--border)] bg-[var(--surface-soft)]"}`}>
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {catMessage && (
            <p aria-live="polite" className="mt-3 rounded-xl bg-[var(--primary-soft)] px-4 py-2.5 text-sm font-semibold text-[var(--primary-dark)] [overflow-wrap:anywhere]">
              {catMessage}
            </p>
          )}

          <div className="mt-4 space-y-2.5">
            {allGroups.map((group) => (
              <div key={group.name} className="flex flex-wrap items-center gap-1.5">
                <span className="w-20 shrink-0 text-sm font-bold">{group.name}</span>
                {group.subs.map((sub) => {
                  const custom = isCustomCategory(group.name, sub);
                  return (
                    <span
                      key={`${group.name}-${sub}`}
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-sm ${
                        custom
                          ? "border-[var(--primary)] bg-[var(--primary-soft)] font-semibold text-[var(--primary-dark)]"
                          : "border-[var(--border)] bg-[var(--surface-soft)] text-[var(--muted)]"
                      }`}
                    >
                      <span className="[overflow-wrap:anywhere]">{iconForCategory(sub)} {sub}</span>
                      {custom && (
                        <button
                          type="button"
                          aria-label={`Delete category ${sub} from ${group.name}`}
                          onClick={() => void deleteCategory(custom)}
                          className="rounded-full p-0.5 transition hover:bg-[var(--surface)] hover:text-[var(--red)]"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-[var(--muted)]">Green categories are yours — tap × to delete one.</p>
          </div>
        </section>

        {/* ----------------------------- 2. expenses ---------------------------- */}
        <section id="expenses-section" aria-label="Expenses" className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow)] sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <Receipt className="h-5 w-5 shrink-0 text-[var(--primary)]" /> <span className="[overflow-wrap:anywhere]">{tabNames[dashTab]} Expenses</span>
            </h2>
            <button
              type="button"
              onClick={() => openWizard()}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-5 py-3 text-base font-black text-white shadow transition hover:scale-[1.03]"
            >
              <Plus className="h-5 w-5 shrink-0" /> <span className="[overflow-wrap:anywhere]">➕ {L("Add Expense", "Kharcha Add Karain")} — {tabNames[dashTab]}</span>
            </button>
          </div>

          <p className="mt-1 text-sm font-semibold text-[var(--muted)] [overflow-wrap:anywhere]">
            Amount in {displayCurrency} — Showing Main Panel in: {displayCurrency} · Rate Date:{" "}
            {shortDate(selectedRateDate)} · {L("Each expense is converted at its entry-date rate.", "Har expense apni entry date ke rate par convert hua hai.")}
          </p>

          {filterLabel && (
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border-2 border-[var(--primary)] bg-[var(--primary-soft)] px-4 py-3">
              <Filter className="h-5 w-5 shrink-0 text-[var(--primary)]" />
              <p className="min-w-0 flex-1 text-base font-bold text-[var(--primary-dark)] [overflow-wrap:anywhere]">
                Showing: {filterLabel} — Total: {fmt(inDisplay(filteredPKR), displayCurrency)} {displayCurrency} (
                {visibleExpenses.length} {visibleExpenses.length === 1 ? "entry" : "entries"})
                <span className="block text-sm font-semibold text-[var(--muted)]">
                  {fmt(inOther(filteredPKR), otherCurrency)} {otherCurrency} · {fmt(inSecondary(filteredPKR), secondaryCurrency)}{" "}
                  {secondaryCurrency}
                </span>
              </p>
              <button
                type="button"
                onClick={clearFilter}
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--primary-dark)]"
              >
                <X className="h-4 w-4" /> Clear / Show All
              </button>
            </div>
          )}

          <div className="mt-4 space-y-3">
            {visibleExpenses.length === 0 && (
              <p className="py-4 text-sm text-[var(--muted)]">
                {filterLabel ? `No expenses in ${filterLabel} yet.` : "No expenses yet."}
              </p>
            )}
            {visibleExpenses.map((row) => {
              const pkr = calc.toPKR(row.amount || 0, row.currency, row.date);
              const rowSavedRate = calc.savedRateFor(row.date);
              return (
                <div key={row.id} className="rounded-[20px] border-2 border-[var(--border)] bg-[var(--surface)] p-3 shadow-[var(--shadow)]">
                  <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-rose-500 text-2xl sm:h-14 sm:w-14 sm:text-3xl">{iconForCategory(row.category)}</span>
                    <div className="min-w-0 flex-1 basis-40">
                      <p className="text-[clamp(1rem,4.5vw,1.125rem)] font-black leading-tight [overflow-wrap:anywhere]">{row.category}{row.details ? ` · ${row.details}` : ""}</p>
                      <p className="text-[clamp(0.8rem,3.8vw,0.875rem)] font-semibold text-[var(--muted)] [overflow-wrap:anywhere]">{prettyDate(row.date)}{row.receiptNo ? ` · 🧾 Bill No: ${row.receiptNo}` : ""}{row.proofNote ? ` · ${row.proofNote}` : ""}</p>
                    </div>
                    <p className="ml-auto shrink-0 text-right text-[clamp(1rem,4.5vw,1.25rem)] font-black tabular-nums [overflow-wrap:anywhere]">{fmt(row.amount || 0, row.currency)} <span className="text-sm">{row.currency}</span></p>
                    <button type="button" aria-label={`Edit expense ${row.category}`} onClick={() => openWizard(row)}
                      className="shrink-0 rounded-full bg-[var(--primary-soft)] p-3 text-[var(--primary-dark)]"><Pencil className="h-5 w-5" /></button>
                  </div>
                <div
                  className="grid grid-cols-2 gap-x-3 gap-y-3 rounded-xl bg-[var(--surface-soft)] p-3 [&>div]:min-w-0"
                >
                  <div>
                    <label className={labelCls} htmlFor={`exp-date-${row.id}`}>Date</label>
                    <input
                      id={`exp-date-${row.id}`}
                      type="date"
                      value={row.date}
                      onChange={(e) => handleExpenseDateChange(row, e.target.value)}
                      className={`${inputCls} mt-1`}
                    />
                    <p className="mt-1 text-xs text-[var(--muted)]">{prettyDate(row.date)}</p>
                  </div>
                  <div>
                    <label className={labelCls} htmlFor={`exp-cat-${row.id}`}>Category</label>
                    <select
                      id={`exp-cat-${row.id}`}
                      value={row.category}
                      onChange={(e) => {
                        const next = { ...row, category: e.target.value };
                        setExpenses((prev) => prev.map((r) => (r.id === row.id ? next : r)));
                        void persistExpense(next);
                      }}
                      className={`${inputCls} mt-1`}
                    >
                      {allGroups.map((group) => (
                        <optgroup key={group.name} label={group.name}>
                          {group.subs.map((sub) => (
                            <option key={`${group.name}-${sub}`} value={sub}>{sub}</option>
                          ))}
                        </optgroup>
                      ))}
                      {!allGroups.some((g) => g.subs.includes(row.category)) && (
                        <option value={row.category}>{row.category}</option>
                      )}
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className={labelCls} htmlFor={`exp-det-${row.id}`}>Details</label>
                    <input
                      id={`exp-det-${row.id}`}
                      type="text"
                      value={row.details}
                      placeholder="e.g. Hotel, 2 nights"
                      onChange={(e) =>
                        setExpenses((prev) => prev.map((r) => (r.id === row.id ? { ...r, details: e.target.value } : r)))
                      }
                      onBlur={() => void persistExpense(row)}
                      className={`${inputCls} mt-1`}
                    />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor={`exp-amt-${row.id}`}>Amount</label>
                    <input
                      id={`exp-amt-${row.id}`}
                      type="number"
                      inputMode="decimal"
                      min="0"
                      value={row.amount || ""}
                      placeholder="0"
                      onChange={(e) =>
                        setExpenses((prev) =>
                          prev.map((r) => (r.id === row.id ? { ...r, amount: Number(e.target.value) || 0 } : r)),
                        )
                      }
                      onBlur={() => void persistExpense(row)}
                      className={`${inputCls} mt-1 text-right font-semibold`}
                    />
                  </div>
                  <div>
                    <span className={labelCls}>Currency</span>
                    <CurrencySelect
                      ariaLabel={`Expense currency ${row.category}`}
                      value={row.currency}
                      align="right"
                      fullWidth
                      buttonClassName="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 text-sm font-semibold"
                      onChange={(c) => {
                        const next = { ...row, currency: c };
                        setExpenses((prev) => prev.map((r) => (r.id === row.id ? next : r)));
                        void persistExpense(next);
                      }}
                    />
                  </div>
                  <div className="col-span-2 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-base font-bold text-[var(--primary-dark)]">
                      = {fmt(pkr / (calc.rateOn(row.date, displayCurrency) || 1), displayCurrency)} {displayCurrency}
                      <span className="block text-xs font-medium text-[var(--muted)]">
                        {fmt(pkr / (calc.rateOn(row.date, secondaryCurrency) || 1), secondaryCurrency)}{" "}
                        {secondaryCurrency}
                        {secondaryCurrency !== "PKR" && <> · {fmt(pkr, "PKR")} PKR</>}
                      </span>
                      <span className="block text-[11px] font-medium text-[var(--muted)]">
                        {shortDate(row.date)} rate: 1 {row.currency} = {fmtRate(calc.rateOn(row.date, row.currency))}{" "}
                        PKR{rowSavedRate ? "" : L(" (no rate saved for this date, selected date's rate applied)", " (is date ka rate save nahi, selected date ka rate laga hai)")}
                      </span>
                      {displayCurrency !== row.currency && (
                        <span className="block text-[11px] font-medium text-[var(--muted)]">
                          = {fmt(pkr / (calc.rateOn(row.date, displayCurrency) || 1), displayCurrency)}{" "}
                          {displayCurrency} on {shortDate(row.date)} rate
                        </span>
                      )}
                    </p>
                    <button
                      type="button"
                      aria-label={`Delete expense ${row.category}`}
                      onClick={() => void deleteExpense(row.id)}
                      className="rounded-full p-2 text-[var(--muted)] transition hover:bg-[var(--red-soft)] hover:text-[var(--red)]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="col-span-2">
                    <ProofInfoLine />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className={labelCls} htmlFor={`exp-bill-${row.id}`}>🧾 Bill / Receipt No. (text)</label>
                    <input id={`exp-bill-${row.id}`} type="text" value={row.receiptNo ?? ""} placeholder="e.g. INV-1234"
                      onChange={(e) => setExpenses((prev) => prev.map((r) => (r.id === row.id ? { ...r, receiptNo: e.target.value } : r)))}
                      onBlur={() => void persistExpense(row)} className={`${inputCls} mt-1`} />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className={labelCls} htmlFor={`exp-proof-${row.id}`}>Proof Note (text)</label>
                    <input id={`exp-proof-${row.id}`} type="text" value={row.proofNote ?? ""} placeholder={L("e.g. Slip is in my wallet", "e.g. Slip wallet mein hai")}
                      onChange={(e) => setExpenses((prev) => prev.map((r) => (r.id === row.id ? { ...r, proofNote: e.target.value } : r)))}
                      onBlur={() => void persistExpense(row)} className={`${inputCls} mt-1`} />
                  </div>
                </div>
                </div>
              );
            })}
          </div>

          <SubtotalBar
            label={filterLabel ? "Total Expenses (all, unfiltered)" : "Total Expenses"}
            pkr={calc.expensesPKR}
            displayCurrency={displayCurrency}
            secondaryCurrency={secondaryCurrency}
            otherCurrency={otherCurrency}
            rates={rates}
          />
        </section>

        {/* --------------------- expense bifurcation - group wise --------------------- */}
        <section aria-label="Expense bifurcation group wise" className="mt-6 rounded-2xl border-2 border-[var(--primary)] bg-[var(--surface)] p-4 shadow-[var(--shadow)] sm:p-5">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <Layers className="h-5 w-5 text-[var(--primary)]" /> Expense Bifurcation — Group Wise
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Tap a group like Travel to see Plane + Train + Taxi + Bus + Metro together. Tap a sub-category like Taxi to
            see only Taxi expenses. Filtering never changes the Final Summary.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            <button
              type="button"
              aria-pressed={bifGroup === "All"}
              onClick={() => selectBifGroup("All")}
              className={`min-w-0 rounded-xl border-2 p-3 text-left transition ${
                bifGroup === "All"
                  ? "border-[var(--primary)] bg-[var(--primary-soft)]"
                  : "border-[var(--border)] bg-[var(--surface-soft)] hover:border-[var(--primary)]"
              }`}
            >
              <span className="block text-base font-bold">All</span>
              <span className="mt-1 block truncate text-lg font-bold text-[var(--primary-dark)]">
                {fmt(inDisplay(calc.expensesPKR), displayCurrency)} {displayCurrency}
              </span>
              <span className="block text-xs text-[var(--muted)]">
                {activeExpenses.length} {activeExpenses.length === 1 ? "entry" : "entries"} · {fmt(calc.expensesPKR, "PKR")} PKR
              </span>
            </button>
            {groupStats.map((group) => {
              const selected = bifGroup === group.name;
              return (
                <button
                  key={group.name}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => selectBifGroup(group.name)}
                  className={`min-w-0 rounded-xl border-2 p-3 text-left transition ${
                    selected
                      ? "border-[var(--primary)] bg-[var(--primary-soft)]"
                      : "border-[var(--border)] bg-[var(--surface-soft)] hover:border-[var(--primary)]"
                  } ${group.count === 0 && !selected ? "opacity-60" : ""}`}
                >
                  <span className="block truncate text-base font-bold [overflow-wrap:anywhere]">{group.name}</span>
                  <span className="mt-1 block truncate text-lg font-bold text-[var(--primary-dark)]">
                    {fmt(inDisplay(group.pkr), displayCurrency)} {displayCurrency}
                  </span>
                  <span className="block text-xs text-[var(--muted)]">
                    {group.count} {group.count === 1 ? "entry" : "entries"} · {fmt(group.pkr, "PKR")} PKR
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] p-3 sm:p-4">
            {selectedGroupStats ? (
              <>
                <p className="text-base font-bold [overflow-wrap:anywhere]">
                  {selectedGroupStats.name}: {selectedGroupStats.subs.map((s) => s.name).join(" + ")}
                </p>
                <p className="mt-0.5 text-sm text-[var(--muted)]">
                  Total{" "}
                  <strong className="text-base text-[var(--primary-dark)]">
                    {fmt(inDisplay(selectedGroupStats.pkr), displayCurrency)} {displayCurrency}
                  </strong>{" "}
                  · {fmt(inOther(selectedGroupStats.pkr), otherCurrency)} {otherCurrency} ·{" "}
                  {fmt(inSecondary(selectedGroupStats.pkr), secondaryCurrency)} {secondaryCurrency} (
                  {selectedGroupStats.count} {selectedGroupStats.count === 1 ? "entry" : "entries"})
                </p>
                <div className="mt-3 space-y-2">
                  {selectedGroupStats.subs.map((sub) => {
                    const pct = selectedGroupStats.pkr > 0 ? (sub.pkr / selectedGroupStats.pkr) * 100 : 0;
                    const selected =
                      filter.kind === "sub" && filter.group === selectedGroupStats.name && filter.sub === sub.name;
                    return (
                      <button
                        key={`${selectedGroupStats.name}-${sub.name}`}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => selectSubCategory(selectedGroupStats.name, sub.name)}
                        className={`block w-full rounded-xl border-2 bg-[var(--surface)] px-3 py-2.5 text-left transition ${
                          selected
                            ? "border-[var(--primary)] bg-[var(--primary-soft)]"
                            : "border-[var(--border)] hover:border-[var(--primary)]"
                        } ${sub.count === 0 && !selected ? "opacity-55" : ""}`}
                      >
                        <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                          <span className="min-w-0 text-base font-bold [overflow-wrap:anywhere]">
                            {sub.name}{" "}
                            <span className="text-sm font-semibold text-[var(--muted)]">
                              ({sub.count} {sub.count === 1 ? "entry" : "entries"})
                            </span>
                          </span>
                          <span className="text-base font-bold tabular-nums text-[var(--primary-dark)]">
                            {fmt(inDisplay(sub.pkr), displayCurrency)} {displayCurrency}
                            <span className="ml-2 text-xs font-semibold text-[var(--muted)]">
                              {fmt(inOther(sub.pkr), otherCurrency)} {otherCurrency} ·{" "}
                              {fmt(inSecondary(sub.pkr), secondaryCurrency)} {secondaryCurrency} · {pct.toFixed(0)}%
                            </span>
                          </span>
                        </span>
                        <span className="mt-2 block h-2 overflow-hidden rounded-full bg-[var(--border)]">
                          <span
                            className="block h-full rounded-full bg-[var(--primary)] transition-all"
                            style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
                          />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <>
                <p className="text-base font-bold">All groups together</p>
                <p className="mt-0.5 text-sm text-[var(--muted)]">Tap a group to see its sub-categories separated.</p>
                <div className="mt-3 space-y-2">
                  {groupStats.map((group) => {
                    const pct = calc.expensesPKR > 0 ? (group.pkr / calc.expensesPKR) * 100 : 0;
                    return (
                      <button
                        key={group.name}
                        type="button"
                        onClick={() => selectBifGroup(group.name)}
                        className={`block w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-left transition hover:border-[var(--primary)] ${
                          group.count === 0 ? "opacity-55" : ""
                        }`}
                      >
                        <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                          <span className="min-w-0 text-base font-bold [overflow-wrap:anywhere]">
                            {group.name}{" "}
                            <span className="text-sm font-semibold text-[var(--muted)]">
                              ({group.count} {group.count === 1 ? "entry" : "entries"})
                            </span>
                          </span>
                          <span className="text-base font-bold tabular-nums text-[var(--primary-dark)]">
                            {fmt(inDisplay(group.pkr), displayCurrency)} {displayCurrency}
                            <span className="ml-2 text-xs font-semibold text-[var(--muted)]">
                              {fmt(inOther(group.pkr), otherCurrency)} {otherCurrency} ·{" "}
                              {fmt(inSecondary(group.pkr), secondaryCurrency)} {secondaryCurrency} · {pct.toFixed(0)}%
                            </span>
                          </span>
                        </span>
                        <span className="mt-2 block h-2 overflow-hidden rounded-full bg-[var(--border)]">
                          <span
                            className="block h-full rounded-full bg-[var(--primary)] transition-all"
                            style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
                          />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </section>

        {/* ----------------- 3. paisay milay (➕) / diye (➖) ----------------- */}
        <section id="borrow-section" aria-label={L("Money received and given", "Paisay milay aur diye")} className="mt-6 rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow)] sm:p-5">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <Scale className="h-5 w-5 shrink-0 text-[var(--primary)]" />
            <span className="[overflow-wrap:anywhere]">{tabNames[dashTab]} — {L("Money Received ➕ / Given ➖", "Paisay Milay ➕ / Diye ➖")}</span>
          </h2>
          <p className="mt-1 text-sm font-semibold text-[var(--muted)]">
            <span className="font-black text-emerald-600">➕ Plus</span> = {L("money received, this is to return", "paisay milay / liye, ye wapis dene hain")} ·{" "}
            <span className="font-black text-rose-600">➖ Minus</span> = {L("money given, this is to receive back. Each person's account is separate.", "paisay diye, ye wapis lene hain. Har bande ka hisab alag hai.")}
          </p>

          {personFilter && (
            <div className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl border-2 border-amber-400 bg-amber-50 px-4 py-2.5">
              <p className="min-w-0 flex-1 font-black [overflow-wrap:anywhere]">👤 {L(`Only ${personFilter}'s account is highlighted`, `Sirf ${personFilter} ka hisab highlight hai`)}</p>
              <button type="button" onClick={() => setPersonFilter(null)}
                className="shrink-0 rounded-full bg-amber-500 px-4 py-2 font-black text-white">{L("Show All Persons", "Sab Bande Dikhao")}</button>
            </div>
          )}

          <div className="mt-4 grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
            {([
              {
                direction: "in" as const, title: L("➕ Money Received", "➕ Paisay Milay / Liye"), sub: L("Received from whom? This is to return", "Kis se milay? Ye wapis dene hain"),
                totalPkr: calc.borrowedPKR, sign: "+", button: L("➕ Money Received", "➕ Paisay Milay"),
                boxCls: "border-emerald-400 bg-emerald-50", headCls: "from-emerald-500 to-teal-600",
                btnCls: "from-emerald-500 to-teal-600", empty: L("No money received from anyone yet.", "Abhi kisi se paisay nahi milay."),
              },
              {
                direction: "out" as const, title: L("➖ Money Given", "➖ Paisay Diye"), sub: L("Given to whom? This is to receive back", "Kis ko diye? Ye wapis lene hain"),
                totalPkr: calc.givenPKR, sign: "-", button: L("➖ Money Given", "➖ Paisay Diye"),
                boxCls: "border-rose-400 bg-rose-50", headCls: "from-rose-500 to-red-600",
                btnCls: "from-rose-500 to-red-600", empty: L("No money given to anyone yet.", "Abhi kisi ko paisay nahi diye."),
              },
            ]).map((box) => {
              const rows = activeTransfers.filter((r) => r.direction === box.direction);
              return (
                <div key={box.direction} className={`min-w-0 rounded-[24px] border-[3px] p-3 sm:p-4 ${box.boxCls}`}>
                  <div className={`rounded-[18px] bg-gradient-to-br ${box.headCls} p-4 text-white shadow`}>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-[clamp(1.25rem,5vw,1.6rem)] font-black leading-tight">{box.title}</h3>
                        <p className="font-semibold text-white/90">{box.sub}</p>
                      </div>
                      {box.direction === "in"
                        ? <ArrowUp className="h-8 w-8 shrink-0" aria-hidden="true" />
                        : <ArrowDown className="h-8 w-8 shrink-0" aria-hidden="true" />}
                    </div>
                    <p className="mt-2 text-[clamp(1.5rem,6vw,2.1rem)] font-black leading-tight tabular-nums [overflow-wrap:anywhere]">
                      {box.sign} {fmt(inDisplay(box.totalPkr), displayCurrency)} <span className="text-base">{displayCurrency}</span>
                    </p>
                    <p className="text-sm font-bold text-white/90 tabular-nums">
                      {box.sign} {fmt(box.totalPkr, "PKR")} PKR · {rows.length} {rows.length === 1 ? "entry" : "entries"}
                    </p>
                  </div>
                  <div className="mt-3 space-y-3">
                    {rows.length === 0 && <p className="py-3 text-center font-bold text-[var(--muted)]">{box.empty}</p>}
                    {rows.map(renderTransferCard)}
                  </div>
                  <button type="button" onClick={() => openTransferForm(box.direction)}
                    className={`mt-3 w-full rounded-full bg-gradient-to-r ${box.btnCls} py-4 text-xl font-black text-white shadow transition hover:scale-[1.02]`}>
                    {box.button}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Net hisab bar */}
          <div className={`mt-4 rounded-[20px] px-4 py-3.5 text-center shadow-[var(--shadow)] ${netPkr > 0.005 ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white" : netPkr < -0.005 ? "bg-gradient-to-r from-rose-500 to-red-600 text-white" : "bg-[var(--surface-soft)] text-[var(--ink)]"}`}>
            <p className="text-[clamp(1.1rem,4.5vw,1.5rem)] font-black leading-tight [overflow-wrap:anywhere]">
              {L("Net Account", "Net Hisab")}: {netWording(netPkr)}
            </p>
            <p className={`text-sm font-bold tabular-nums ${Math.abs(netPkr) > 0.005 ? "text-white/90" : "text-[var(--muted)]"}`}>
              ➕ {fmt(inDisplay(calc.borrowedPKR), displayCurrency)} − ➖ {fmt(inDisplay(calc.givenPKR), displayCurrency)} {displayCurrency}
              {" · "}{netPkr < 0 ? "-" : "+"}{fmt(Math.abs(netPkr), "PKR")} PKR
            </p>
          </div>

          {/* Banda-wise hisab */}
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-black">👥 {L("Person-Wise Account", "Banda-Wise Hisab")}</h3>
              {personFilter && (
                <button type="button" onClick={() => setPersonFilter(null)}
                  className="rounded-full border-2 border-[var(--primary)] px-4 py-1.5 font-black text-[var(--primary-dark)]">
                  {L("Show All Persons", "Sab Bande Dikhao")}
                </button>
              )}
            </div>
            {personStats.length === 0 ? (
              <p className="mt-3 rounded-[20px] border-2 border-dashed border-[var(--border)] bg-[var(--surface-soft)] px-4 py-5 text-center font-semibold text-[var(--muted)]">
                {L("Example: received ➕ 100 from Ahmed, gave ➖ 50 to Bilal — each person's account will appear here separately.", "Maslan: Ahmed se ➕ 100 milay, Bilal ko ➖ 50 diye, dono ka hisab yahan alag alag ayega.")}
              </p>
            ) : (
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {personStats.map((person) => {
                  const selected = personFilter?.toLowerCase() === person.name.toLowerCase();
                  return (
                    <button key={person.name} type="button" aria-pressed={selected}
                      onClick={() => setPersonFilter(selected ? null : person.name)}
                      className={`min-w-0 rounded-[20px] border-[3px] bg-white p-4 text-left shadow-[var(--shadow)] transition hover:scale-[1.01] ${selected ? "border-amber-400 ring-4 ring-amber-200" : "border-[var(--border)]"}`}>
                      <span className="flex items-center gap-3">
                        <span aria-hidden="true" className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${avatarGradient(person.name)} text-2xl font-black text-white`}>
                          {person.name.trim().charAt(0).toUpperCase() || "?"}
                        </span>
                        <span className="min-w-0 flex-1 text-xl font-black leading-tight [overflow-wrap:anywhere]">{person.name}</span>
                        <span className="shrink-0 text-sm font-bold text-[var(--muted)]">{person.count} {person.count === 1 ? "entry" : "entries"}</span>
                      </span>
                      <span className="mt-3 block font-bold leading-relaxed [overflow-wrap:anywhere]">
                        <span className="text-emerald-600">➕ {L("Received", "Liye")}: +{fmt(inDisplay(person.inPkr), displayCurrency)} {displayCurrency}</span>
                        {" | "}
                        <span className="text-rose-600">➖ {L("Given", "Diye")}: -{fmt(inDisplay(person.outPkr), displayCurrency)} {displayCurrency}</span>
                      </span>
                      <span className={`mt-1 block text-lg font-black [overflow-wrap:anywhere] ${person.netPkr > 0.005 ? "text-emerald-700" : person.netPkr < -0.005 ? "text-rose-700" : "text-[var(--muted)]"}`}>
                        {netWording(person.netPkr, person.name)}
                      </span>
                      <span className="mt-0.5 block text-xs font-bold tabular-nums text-[var(--muted)]">
                        Net {person.netPkr < 0 ? "-" : "+"}{fmt(Math.abs(person.netPkr), "PKR")} PKR
                        {selected ? L(" · Tap again to show everyone", " · Dobara tap karain, sab dikhega") : L(" · Tap to highlight only this person's entries", " · Tap karain, sirf is bande ki entries highlight hongi")}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>



        {/* ------------------------------ 4. summary ------------------------------ */}
        <section id="final-summary-section" aria-label="Final summary" className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <Wallet className="h-5 w-5 shrink-0 text-[var(--primary)]" /> <span className="[overflow-wrap:anywhere]">{tabNames[dashTab]} Final Summary</span>
            </h2>
            <CurrencySelect
              ariaLabel={L("Final summary currency, all currencies", "Final summary currency, sari currencies")}
              value={displayCurrency}
              onChange={changeDisplayCurrency}
              align="right"
              buttonClassName="rounded-full border-2 border-[var(--primary)] bg-[var(--surface)] px-3 py-2 text-sm font-bold text-[var(--primary-dark)]"
            />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow)]">
                <p className={labelCls}>{kpi.label}</p>
                <p className={`mt-2 truncate text-[clamp(1.25rem,4vw,1.7rem)] font-bold leading-tight ${kpi.tone}`}>
                  {fmt(inDisplay(kpi.pkr), displayCurrency)}{" "}
                  <span className="text-sm font-semibold text-[var(--muted)]">{displayCurrency}</span>
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {fmt(inSecondary(kpi.pkr), secondaryCurrency)} {secondaryCurrency} · {fmt(inOther(kpi.pkr), otherCurrency)}{" "}
                  {otherCurrency}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow)]">
            <table className="w-full min-w-[34rem] border-collapse text-sm sm:text-base">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-soft)] text-left">
                  <th className="px-4 py-3 font-semibold">Item</th>
                  {summaryColumns.map((col) => (
                    <th
                      key={col}
                      className={
                        col === displayCurrency
                          ? "bg-[var(--primary-soft)] px-4 py-3 text-right text-base font-bold text-[var(--primary-dark)]"
                          : "px-4 py-3 text-right text-sm font-semibold text-[var(--muted)]"
                      }
                    >
                      {col}
                      {col === displayCurrency ? " ★ Main" : ""}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {summaryRows.map((row) => {
                  const rowCls =
                    row.kind === "balance"
                      ? "bg-[var(--primary-soft)] font-bold text-[var(--green)]"
                      : row.kind === "return"
                        ? "bg-[var(--amber-soft)] font-bold text-[var(--amber)]"
                        : row.kind === "total" || row.kind === "net"
                          ? "bg-[var(--surface-soft)] font-bold"
                          : "";
                  return (
                    <tr key={row.label} className={`border-b border-[var(--border)] last:border-0 ${rowCls}`}>
                      <td className="px-4 py-3">{row.label}</td>
                      {summaryColumns.map((col) => (
                        <td
                          key={col}
                          className={
                            col === displayCurrency
                              ? "bg-[var(--primary-soft)] px-4 py-3 text-right font-bold tabular-nums text-[var(--primary-dark)]"
                              : "px-4 py-3 text-right text-sm tabular-nums text-[var(--muted)]"
                          }
                        >
                          {row.sign ?? ""}{fmt(row.pkr / (rates[col] || 1), col)}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => downloadTabXls(dashTab)}
              className="min-w-0 flex-1 basis-64 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-3.5 text-base font-black text-white shadow-[0_10px_30px_-10px_rgba(0,214,159,0.8)] transition hover:scale-[1.01] sm:text-lg">
              📥 {L("Download This Tab Summary (XLS)", "Is Tab Ki Summary Download Karain (XLS)")}
            </button>
            <button type="button" onClick={() => copyTabSummary(dashTab)}
              className="rounded-full border-2 border-amber-300/70 bg-[var(--amber-soft)] px-5 py-3.5 text-base font-black text-[var(--amber)] transition hover:border-amber-300 sm:text-lg">
              📋 {L("Copy Summary", "Summary Copy Karain")}
            </button>
          </div>
          {exportToastEl}

          <p className="mt-4 rounded-xl bg-[var(--primary-soft)] px-4 py-3 text-sm font-semibold text-[var(--primary-dark)] [overflow-wrap:anywhere]">
            Showing Main Panel in: {displayCurrency}. {L("Each expense is converted at its entry-date rate.", "Har expense apni entry date ke rate par convert hua hai.")} Main
            panel rate date: {shortDate(selectedRateDate)}, 1 USD = {fmtRate(rates.USD)} PKR, 1 EUR ={" "}
            {fmtRate(rates.EUR)} PKR.
          </p>

          <p className="mt-4 flex items-start gap-2 text-sm text-[var(--muted)]">
            <Landmark className="mt-0.5 h-4 w-4 shrink-0" />
            {L("Check this draft and tell me what to change — amounts, currencies, categories, or layout — before the final version.", "Is draft ko check kar ke batayen kya change karna hai — amounts, currencies, categories, ya layout — final version se pehle.")}
          </p>
        </section>
          </>
        )}
          </div>
        </div>

        {/* ---------- easy expense wizard ---------- */}
        {wizard && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]">
            <div className="flex min-h-full items-center justify-center">
              <div role="dialog" aria-modal="true" aria-label={L("Add expense", "Kharcha add karain")} className="w-full max-w-lg rounded-[24px] bg-white p-5 shadow-[var(--shadow)]">
                {wizard.step === 1 ? (
                  <>
                    <h2 className="text-2xl font-black">🤔 {L("What is the expense?", "Kya kharcha hai?")}</h2>
                    <p className="font-semibold text-[var(--muted)]">{L("Tap an icon 👇", "Ek icon tap karain 👇")}</p>
                    {allGroups.map((group, gi) => (
                      <div key={group.name} className="mt-4">
                        <p className="font-black">{GROUP_ICONS[group.name] ?? "✨"} {group.name}</p>
                        <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
                          {group.subs.map((sub) => (
                            <button key={`${group.name}-${sub}`} type="button" aria-pressed={wizard.category === sub}
                              onClick={() => setWizard({ ...wizard, category: sub, step: 2 })}
                              className={`relative rounded-[20px] bg-gradient-to-br ${TILE_GRADIENTS[gi % TILE_GRADIENTS.length]} p-3 text-white shadow transition hover:scale-105 ${wizard.category === sub ? "ring-4 ring-black/30" : ""}`}>
                              <span className="block text-4xl" aria-hidden="true">{iconForCategory(sub)}</span>
                              <span className="mt-1 block text-sm font-black leading-tight [overflow-wrap:anywhere]">{sub}</span>
                              {wizard.category === sub && <span className="absolute right-1.5 top-1.5 rounded-full bg-white px-1.5 text-sm font-black text-emerald-600">✓</span>}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                    <button type="button" onClick={() => setWizard(null)} className="mt-5 w-full rounded-full border-2 border-[var(--border)] py-3 text-lg font-black text-[var(--muted)]">Cancel</button>
                  </>
                ) : (
                  <>
                    <h2 className="text-2xl font-black">{iconForCategory(wizard.category)} {wizard.category} — {L("How much money?", "Kitnay paisay?")}</h2>
                    <div className="mt-4 space-y-3">
                      <div className="flex items-stretch gap-2">
                        <input aria-label="Amount" type="number" inputMode="decimal" min="0" autoFocus value={wizard.amount} placeholder="0"
                          onChange={(e) => setWizard({ ...wizard, amount: e.target.value })}
                          className="min-w-0 flex-1 rounded-2xl border-2 border-[var(--primary)] bg-[var(--surface-soft)] px-4 py-3 text-4xl font-black outline-none" />
                        <CurrencySelect ariaLabel="Wizard currency" value={wizard.currency} align="right"
                          onChange={(c) => setWizard({ ...wizard, currency: c })}
                          buttonClassName="rounded-2xl border-2 border-[var(--border)] bg-[var(--surface-soft)] px-3 py-2 text-lg font-black" />
                      </div>
                      <div><label className={labelCls}>Date</label>
                        <input aria-label="Expense date" type="date" value={wizard.date}
                          onChange={(e) => setWizard({ ...wizard, date: e.target.value })} className={`${inputCls} mt-1 py-3 text-lg font-bold`} /></div>
                      <div><label className={labelCls}>Details</label>
                        <input aria-label="Details" type="text" value={wizard.details} placeholder="e.g. Hotel, 2 nights"
                          onChange={(e) => setWizard({ ...wizard, details: e.target.value })} className={`${inputCls} mt-1 py-3 text-lg`} /></div>
                      <ProofInfoLine />
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="min-w-0"><label className={labelCls}>🧾 Bill / Receipt No. (text)</label>
                          <input aria-label="Bill receipt number text" type="text" value={wizard.receiptNo} placeholder="e.g. INV-1234"
                            onChange={(e) => setWizard({ ...wizard, receiptNo: e.target.value })} className={`${inputCls} mt-1 py-3 text-lg`} /></div>
                        <div className="min-w-0"><label className={labelCls}>Proof Note (text)</label>
                          <input aria-label="Proof note text" type="text" value={wizard.proofNote} placeholder={L("e.g. Slip is in my wallet", "e.g. Slip wallet mein hai")}
                            onChange={(e) => setWizard({ ...wizard, proofNote: e.target.value })} className={`${inputCls} mt-1 py-3 text-lg`} /></div>
                      </div>
                    </div>
                    <button type="button" onClick={saveWizard}
                      className="mt-5 w-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 py-4 text-xl font-black text-white shadow">✅ {L("Save", "Save Karain")}</button>
                    <div className="mt-2 flex gap-2">
                      <button type="button" onClick={() => setWizard({ ...wizard, step: 1 })}
                        className="flex-1 rounded-full border-2 border-[var(--border)] py-3 text-lg font-black">⬅️ Back</button>
                      <button type="button" onClick={() => setWizard(null)}
                        className="flex-1 rounded-full border-2 border-[var(--border)] py-3 text-lg font-black text-[var(--muted)]">Cancel</button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ---------- paisay milay / diye form ---------- */}
        {transferForm && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]">
            <div className="flex min-h-full items-center justify-center">
              <div role="dialog" aria-modal="true"
                aria-label={transferForm.direction === "in" ? L("Money received entry", "Paisay milay entry") : L("Money given entry", "Paisay diye entry")}
                className={`w-full max-w-lg rounded-[24px] border-[3px] bg-white p-5 shadow-[var(--shadow)] ${transferForm.direction === "in" ? "border-emerald-400" : "border-rose-400"}`}>
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-4xl ${transferForm.direction === "in" ? "bg-emerald-500" : "bg-rose-500"}`}>
                    {transferForm.direction === "in" ? "➕" : "➖"}
                  </span>
                  <div className="min-w-0">
                    <h2 className={`text-2xl font-black leading-tight ${transferForm.direction === "in" ? "text-emerald-700" : "text-rose-700"}`}>
                      {transferForm.direction === "in" ? L("➕ Money Received", "➕ Paisay Milay / Liye") : L("➖ Money Given", "➖ Paisay Diye")}
                    </h2>
                    <p className="font-semibold text-[var(--muted)]">
                      {transferForm.direction === "in" ? L("This money is to return", "Ye paisay wapis dene hain") : L("This money is to receive back", "Ye paisay wapis lene hain")}
                      {transferForm.editingId ? L(" · Edit entry", " · Entry edit karain") : ""}
                    </p>
                  </div>
                </div>
                <div className="mt-4 space-y-3">
                  <div>
                    <label className={labelCls} htmlFor="transfer-person">
                      {transferForm.direction === "in" ? L("Received from whom? Person Name", "Kis se milay? Bande ka naam") : L("Given to whom? Person Name", "Kis ko diye? Bande ka naam")}
                    </label>
                    <input id="transfer-person" aria-label={L("Person name", "Bande ka naam")} type="text" autoFocus
                      list="bande-ke-naam" value={transferForm.person} placeholder="e.g. Ahmed"
                      onChange={(e) => setTransferForm({ ...transferForm, person: e.target.value, error: null })}
                      className={`${inputCls} mt-1 py-3 text-xl font-black`} />
                    <datalist id="bande-ke-naam">
                      {personNames.map((name) => <option key={name} value={name} />)}
                    </datalist>
                  </div>
                  <div>
                    <label className={labelCls}>Amount — {L("How much money?", "Kitnay paisay?")} {transferForm.direction === "in" ? "(➕ plus)" : "(➖ minus)"}</label>
                    <div className="mt-1 flex items-stretch gap-2">
                      <span aria-hidden="true" className={`flex shrink-0 items-center rounded-2xl px-3 text-3xl font-black text-white ${transferForm.direction === "in" ? "bg-emerald-500" : "bg-rose-500"}`}>
                        {transferForm.direction === "in" ? "+" : "-"}
                      </span>
                      <input aria-label="Amount" type="number" inputMode="decimal" min="0" value={transferForm.amount} placeholder="0"
                        onChange={(e) => setTransferForm({ ...transferForm, amount: e.target.value, error: null })}
                        className="min-w-0 flex-1 rounded-2xl border-2 border-[var(--primary)] bg-[var(--surface-soft)] px-4 py-3 text-4xl font-black outline-none" />
                      <CurrencySelect ariaLabel={L("Money received given currency", "Paisay milay diye currency")} value={transferForm.currency} align="right"
                        onChange={(c) => setTransferForm({ ...transferForm, currency: c })}
                        buttonClassName="rounded-2xl border-2 border-[var(--border)] bg-[var(--surface-soft)] px-3 py-2 text-lg font-black" />
                    </div>
                  </div>
                  <div><label className={labelCls}>Date</label>
                    <input aria-label={L("Money received given date", "Paisay milay diye date")} type="date" value={transferForm.date}
                      onChange={(e) => setTransferForm({ ...transferForm, date: e.target.value })} className={`${inputCls} mt-1 py-3 text-lg font-bold`} /></div>
                  <div><label className={labelCls}>Details</label>
                    <input aria-label="Details" type="text" value={transferForm.details}
                      placeholder={transferForm.direction === "in" ? L("e.g. Ahmed gave it", "e.g. Ahmed ne diye") : L("e.g. Returned to Ahmed", "e.g. Ahmed ko wapis diye")}
                      onChange={(e) => setTransferForm({ ...transferForm, details: e.target.value })} className={`${inputCls} mt-1 py-3 text-lg`} /></div>
                  <ProofInfoLine />
                  <div><label className={labelCls}>🧾 Bill / Receipt No. (text)</label>
                    <input aria-label="Bill receipt number text" type="text" value={transferForm.receiptNo} placeholder="e.g. Slip No. 42"
                      onChange={(e) => setTransferForm({ ...transferForm, receiptNo: e.target.value })} className={`${inputCls} mt-1 py-3 text-lg`} /></div>
                </div>
                {transferForm.error && (
                  <p aria-live="polite" className="mt-3 rounded-xl bg-[var(--red-soft)] px-3 py-2 font-bold text-[var(--red)]">{transferForm.error}</p>
                )}
                <button type="button" onClick={saveTransferForm}
                  className={`mt-5 w-full rounded-full bg-gradient-to-r py-4 text-xl font-black text-white shadow ${transferForm.direction === "in" ? "from-emerald-500 to-teal-600" : "from-rose-500 to-red-600"}`}>
                  ✅ {L("Save", "Save Karain")} {transferForm.direction === "in" ? "➕" : "➖"}
                </button>
                <button type="button" onClick={() => setTransferForm(null)}
                  className="mt-2 w-full rounded-full border-2 border-[var(--border)] py-3 text-lg font-black text-[var(--muted)]">Cancel</button>
              </div>
            </div>
          </div>
        )}

        {/* ---------- journey modals ---------- */}
        {journeyModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]">
            <div className="flex min-h-full items-center justify-center">
              <div role="dialog" aria-modal="true" aria-label="Journey" className="w-full max-w-2xl rounded-[24px] bg-white p-5 shadow-[var(--shadow)]">
                {journeyModal === "end" && journey && (
                  <>
                    <h2 className="text-2xl font-black">🏁 {L("End Trip — Save?", "Travel End — Save Karain?")}</h2>
                    <p className="mt-1 font-semibold text-[var(--muted)] [overflow-wrap:anywhere]">{journey.name}{journey.destination ? ` · 📍 ${journey.destination}` : ""} · {shortDate(journey.startDate)} → {shortDate(journey.endDate)} · {journeyDays(journey)} {L("days", "din")}</p>
                    <dl className="mt-4 space-y-2 text-lg font-bold">
                      {tabs.map((t) => (
                        <div key={t.id} className="flex justify-between gap-3"><dt>{t.icon} {tabNames[t.id]} {L("Expenses", "Kharcha")}</dt><dd className="tabular-nums">{fmt(inDisplay(tabCalcs[t.id].expensesPKR), displayCurrency)} {displayCurrency}</dd></div>
                      ))}
                      <div className="flex justify-between gap-3"><dt>📊 {L("Total Summary of All Tabs — Total Expenses", "Sab Tabs Ka Total Summary — Total Kharcha")}</dt><dd className="tabular-nums">{fmt(inDisplay(combinedTotals.expensesPKR), displayCurrency)} {displayCurrency}</dd></div>
                      <div className="flex justify-between gap-3 text-emerald-700"><dt>🏦 {L("Balance Saved", "Balance Bacha")}</dt><dd className="tabular-nums">{fmt(inDisplay(combinedTotals.balancePKR), displayCurrency)} {displayCurrency}</dd></div>
                    </dl>
                    <p className="mt-3 font-semibold text-[var(--muted)]">{L("After saving, this dashboard will stay safe in 📁 Saved Journeys, and the new journey will start from zero.", "Save karne ke baad ye dashboard 📁 Purana Record mein safe rahega, aur nayi journey zero se start hogi.")}</p>
                    {journeyError && <p aria-live="polite" className="mt-2 rounded-xl bg-[var(--red-soft)] px-3 py-2 font-bold text-[var(--red)]">{journeyError}</p>}
                    <button type="button" disabled={journeyBusy} onClick={() => void endJourney()}
                      className="mt-4 w-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 py-4 text-xl font-black text-white shadow disabled:opacity-50">{journeyBusy ? L("Saving…", "Save ho raha hai…") : L("✅ Save and End Trip", "✅ Save Kar Ke Travel End Karain")}</button>
                    <button type="button" disabled={journeyBusy} onClick={() => setJourneyModal(null)}
                      className="mt-2 w-full rounded-full border-2 border-[var(--border)] py-3 text-lg font-black text-[var(--muted)]">Cancel</button>
                  </>
                )}
                {journeyModal === "newWarn" && (
                  <>
                    <h2 className="text-2xl font-black">⚠️ {L("Save the current journey first?", "Pehle current journey save karain?")}</h2>
                    <p className="mt-1 font-semibold text-[var(--muted)] [overflow-wrap:anywhere]">“{journey?.name}” {L("is still in progress.", "abhi chal rahi hai.")}</p>
                    {!discardConfirm ? (
                      <div className="mt-4 space-y-2">
                        <button type="button" disabled={journeyBusy} onClick={() => void endJourney()}
                          className="w-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 py-3.5 text-lg font-black text-white shadow disabled:opacity-50">💾 Save &amp; New</button>
                        <button type="button" onClick={() => setDiscardConfirm(true)}
                          className="w-full rounded-full bg-[var(--red-soft)] py-3.5 text-lg font-black text-[var(--red)]">{L("New Without Saving", "Bina Save New")}</button>
                        <button type="button" onClick={() => setJourneyModal(null)}
                          className="w-full rounded-full border-2 border-[var(--border)] py-3 text-lg font-black text-[var(--muted)]">Cancel</button>
                      </div>
                    ) : (
                      <div className="mt-4 space-y-2">
                        <p className="rounded-xl bg-[var(--red-soft)] px-3 py-2 font-bold text-[var(--red)]">{L("Are you sure? Current entries will be lost without saving.", "Pakka? Bina save kiye current entries khatam ho jayengi.")}</p>
                        <button type="button" onClick={() => { setJourneyForm({ name: "", destination: "", startDate: isoDaysAgo(0), endDate: isoDaysAgo(0) }); setJourneyModal("newForm"); }}
                          className="w-full rounded-full bg-[var(--red)] py-3.5 text-lg font-black text-white">{L("Yes, New Journey Without Saving", "Haan, Bina Save New Journey")}</button>
                        <button type="button" onClick={() => setDiscardConfirm(false)}
                          className="w-full rounded-full border-2 border-[var(--border)] py-3 text-lg font-black text-[var(--muted)]">⬅️ Back</button>
                      </div>
                    )}
                    {journeyError && <p aria-live="polite" className="mt-2 font-bold text-[var(--red)]">{journeyError}</p>}
                  </>
                )}
                {(journeyModal === "newForm" || journeyModal === "edit") && (
                  <>
                    <h2 className="text-2xl font-black">{journeyModal === "edit" ? L("✏️ Edit Journey", "✏️ Journey Edit Karain") : L("✈️ New Journey", "✈️ Nayi Journey")}</h2>
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="sm:col-span-2"><label className={labelCls}>{L("Journey Name", "Journey ka naam")}</label>
                        <input aria-label={L("Journey name modal", "Journey ka naam modal")} type="text" value={journeyForm.name} placeholder="e.g. Germany Trip"
                          onChange={(e) => setJourneyForm((f) => ({ ...f, name: e.target.value }))} className={`${inputCls} mt-1 py-3 text-lg font-bold`} /></div>
                      <div className="sm:col-span-2"><label className={labelCls}>{L("Destination", "Kahan ja rahe hain / Destination")}</label>
                        <input aria-label="Destination modal" type="text" value={journeyForm.destination}
                          onChange={(e) => setJourneyForm((f) => ({ ...f, destination: e.target.value }))} className={`${inputCls} mt-1 py-3 text-lg font-bold`} /></div>
                      <div><label className={labelCls}>Traveling Start Date</label>
                        <input aria-label="Start date modal" type="date" value={journeyForm.startDate}
                          onChange={(e) => setJourneyForm((f) => ({ ...f, startDate: e.target.value }))} className={`${inputCls} mt-1 py-3 text-lg font-bold`} /></div>
                      <div><label className={labelCls}>Traveling End Date</label>
                        <input aria-label="End date modal" type="date" value={journeyForm.endDate}
                          onChange={(e) => setJourneyForm((f) => ({ ...f, endDate: e.target.value }))} className={`${inputCls} mt-1 py-3 text-lg font-bold`} /></div>
                    </div>
                    <p className="mt-3 text-lg font-black text-indigo-700">Total: {journeyDays(journeyForm)} {L("days", "din")}</p>
                    {journeyError && <p aria-live="polite" className="mt-2 rounded-xl bg-[var(--red-soft)] px-3 py-2 font-bold text-[var(--red)]">{journeyError}</p>}
                    <button type="button" disabled={journeyBusy}
                      onClick={() => void (journeyModal === "edit" ? saveJourneyEdit() : startNewJourney(!!journey))}
                      className="mt-4 w-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 py-4 text-xl font-black text-white shadow disabled:opacity-50">
                      {journeyModal === "edit" ? L("✅ Save", "✅ Save Karain") : L("🚀 Start New Journey — From Zero", "🚀 Nayi Journey Start Karain — Zero Se")}</button>
                    <button type="button" onClick={() => setJourneyModal(null)}
                      className="mt-2 w-full rounded-full border-2 border-[var(--border)] py-3 text-lg font-black text-[var(--muted)]">Cancel</button>
                  </>
                )}
                {journeyModal === "records" && (() => {
                  const view = archives.find((a) => a.id === archiveViewId);
                  if (view) {
                    const proofs = [
                      ...view.expenses.filter((r) => r.receiptNo || r.proofNote).map((r) => ({ label: `${iconForCategory(r.category)} ${r.category}`, date: r.date, receiptNo: r.receiptNo, proofNote: r.proofNote })),
                      ...view.transfers.filter((r) => r.receiptNo || r.proofNote).map((r) => ({ label: `${r.direction === "in" ? "➕" : "➖"} ${personNameOf(r)}`, date: r.date, receiptNo: r.receiptNo, proofNote: r.proofNote })),
                    ];
                    return (
                      <>
                        <button type="button" onClick={() => setArchiveViewId(null)} className="rounded-full border-2 border-[var(--border)] px-4 py-2 font-black">⬅️ Back</button>
                        <h2 className="mt-3 text-2xl font-black [overflow-wrap:anywhere]">✈️ {view.journey.name}</h2>
                        <p className="font-semibold text-[var(--muted)] [overflow-wrap:anywhere]">{view.journey.destination ? `📍 ${view.journey.destination} · ` : ""}{shortDate(view.journey.startDate)} → {shortDate(view.journey.endDate)} · {journeyDays(view.journey)} {L("days", "din")} · Saved: {shortDate(view.savedAt)}</p>
                        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                          {([
                            ...((view.tabs && view.tabs.length > 0)
                              ? view.tabs.map((t) => ({ label: `${t.icon} ${t.name}`, s: t.summary }))
                              : ([["👤 Personal", view.summaries.personal], ["🏢 Company", view.summaries.company]] as [string, Record<string, number> | undefined][]).filter(([, s]) => !!s).map(([label, s]) => ({ label, s: s as Record<string, number> }))),
                            { label: "📊 Summary", s: view.summaries.combined },
                          ]).map(({ label, s }) => (
                            <div key={label} className="rounded-[20px] bg-[var(--surface-soft)] p-3">
                              <p className="font-black">{label}</p>
                              <p className="text-sm font-semibold">🧾 {L("Expenses", "Kharcha")}: {fmt(s.expensesPKR ?? 0, "PKR")} PKR</p>
                              <p className="text-sm font-semibold">🏦 Balance: {fmt(s.balancePKR ?? 0, "PKR")} PKR</p>
                              <p className="text-sm font-semibold">↩️ {L("To Return", "Wapis")}: {fmt(s.toReturnPKR ?? 0, "PKR")} PKR</p>
                            </div>
                          ))}
                        </div>
                        <h3 className="mt-5 text-lg font-black">🧾 {L("Expenses", "Kharchay")} ({view.expenses.length})</h3>
                        <ul className="mt-2 space-y-1.5">
                          {view.expenses.map((r) => (
                            <li key={r.id} className="flex flex-wrap justify-between gap-2 rounded-xl bg-[var(--surface-soft)] px-3 py-2 font-semibold">
                              <span className="[overflow-wrap:anywhere]">{iconForCategory(r.category)} {r.category}{r.details ? ` · ${r.details}` : ""} <span className="text-sm text-[var(--muted)]">({tabNames[r.dashboard ?? "personal"] ?? r.dashboard ?? "personal"} · {shortDate(r.date)})</span>{r.receiptNo ? ` · 🧾 ${r.receiptNo}` : ""}</span>
                              <span className="tabular-nums">{fmt(r.amount, r.currency)} {r.currency}</span>
                            </li>
                          ))}
                        </ul>
                        <h3 className="mt-5 text-lg font-black">{L("➕ Money Received / ➖ Given", "➕ Paisay Milay / ➖ Diye")} ({view.transfers.length})</h3>
                        <ul className="mt-2 space-y-1.5">
                          {view.transfers.map((r) => (
                            <li key={r.id} className="flex flex-wrap justify-between gap-2 rounded-xl bg-[var(--surface-soft)] px-3 py-2 font-semibold">
                              <span className="[overflow-wrap:anywhere]">{r.direction === "in" ? "➕" : "➖"} {personNameOf(r)}{r.details && r.details.trim() !== personNameOf(r) ? ` · ${r.details}` : ""} <span className="text-sm text-[var(--muted)]">({shortDate(r.date)})</span>{r.receiptNo ? ` · 🧾 ${r.receiptNo}` : ""}</span>
                              <span className="tabular-nums">{r.direction === "in" ? "+" : "-"}{fmt(r.amount, r.currency)} {r.currency}</span>
                            </li>
                          ))}
                        </ul>
                        <h3 className="mt-5 text-lg font-black">📊 Bifurcation</h3>
                        <ul className="mt-2 space-y-1.5">
                          {view.bifurcation.map((b) => (
                            <li key={b.group} className="flex flex-wrap justify-between gap-2 rounded-xl bg-[var(--surface-soft)] px-3 py-2 font-semibold">
                              <span>{GROUP_ICONS[b.group] ?? "✨"} {b.group}</span>
                              <span className="tabular-nums">{fmt(b.totalPkr, "PKR")} PKR</span>
                            </li>
                          ))}
                        </ul>
                        <h3 className="mt-5 text-lg font-black">🧾 Proofs List (Bill No.)</h3>
                        {proofs.length === 0 ? <p className="mt-1 font-semibold text-[var(--muted)]">{L("No Bill No. was written.", "Koi Bill No. likha nahi gaya.")}</p> : (
                          <ul className="mt-2 space-y-1.5">
                            {proofs.map((p, i) => (
                              <li key={i} className="rounded-xl bg-amber-50 px-3 py-2 font-semibold [overflow-wrap:anywhere]">
                                {p.label} · {shortDate(p.date)}{p.receiptNo ? ` · 🧾 Bill No: ${p.receiptNo}` : ""}{p.proofNote ? ` · ${p.proofNote}` : ""}
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    );
                  }
                  return (
                    <>
                      <h2 className="text-2xl font-black">📁 {L("Saved Journeys", "Purana Record")}</h2>
                      {archives.length === 0 && <p className="mt-3 font-semibold text-[var(--muted)]">{L("No saved journey yet. On End Trip, the dashboard will be saved here.", "Abhi koi saved journey nahi hai. Travel End par dashboard yahan save hoga.")}</p>}
                      <div className="mt-4 space-y-3">
                        {archives.map((a, i) => (
                          <div key={a.id} className={`rounded-[20px] bg-gradient-to-br ${TILE_GRADIENTS[i % TILE_GRADIENTS.length]} p-4 text-white shadow`}>
                            <p className="text-xl font-black [overflow-wrap:anywhere]">✈️ {a.journey.name}</p>
                            <p className="text-sm font-semibold text-white/90 [overflow-wrap:anywhere]">{a.journey.destination ? `📍 ${a.journey.destination} · ` : ""}{shortDate(a.journey.startDate)} → {shortDate(a.journey.endDate)} · {journeyDays(a.journey)} {L("days", "din")} · Saved: {shortDate(a.savedAt)}</p>
                            <p className="mt-1 font-bold tabular-nums">🧾 {L("Total Expenses", "Total Kharcha")}: {fmt(a.summaries.combined.expensesPKR, "PKR")} PKR · 🏦 Balance: {fmt(a.summaries.combined.balancePKR, "PKR")} PKR</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              <button type="button" onClick={() => setArchiveViewId(a.id)} className="rounded-full bg-white px-5 py-2.5 font-black text-indigo-700">👀 View</button>
                              {archiveDeleteId === a.id ? (
                                <>
                                  <button type="button" onClick={() => void deleteArchive(a.id)} className="rounded-full bg-red-600 px-4 py-2.5 font-black text-white">{L("Delete for Sure?", "Pakka Delete?")}</button>
                                  <button type="button" onClick={() => setArchiveDeleteId(null)} className="rounded-full bg-white/25 px-4 py-2.5 font-black text-white">Cancel</button>
                                </>
                              ) : (
                                <button type="button" aria-label={`Delete saved journey ${a.journey.name}`} onClick={() => setArchiveDeleteId(a.id)} className="rounded-full bg-white/25 px-4 py-2.5 font-black text-white">🗑️</button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                      <button type="button" onClick={() => setJourneyModal(null)}
                        className="mt-4 w-full rounded-full border-2 border-[var(--border)] py-3 text-lg font-black text-[var(--muted)]">{L("Close", "Band Karain")}</button>
                    </>
                  );
                })()}
              </div>
            </div>
          </div>
        )}

        {/* ---------- tab ⋮ menu (rename / remove) ---------- */}
        {tabMenuId && (() => {
          const menuTab = tabs.find((t) => t.id === tabMenuId);
          if (!menuTab) return null;
          return (
            <div className="fixed inset-0 z-[95] overflow-y-auto bg-black/50 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]"
              onClick={() => setTabMenuId(null)}>
              <div className="flex min-h-full items-center justify-center">
                <div role="dialog" aria-modal="true" aria-label={`${tabNames[menuTab.id]} tab menu`}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-sm rounded-[24px] bg-white p-5 shadow-[var(--shadow)]">
                  <p className="flex items-center gap-2 text-xl font-black [overflow-wrap:anywhere]">
                    <span aria-hidden="true" style={{ backgroundColor: menuTab.soft }}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-2xl">{menuTab.icon}</span>
                    <span data-no-translate={menuTab.custom ? "true" : undefined}>{tabNames[menuTab.id]}</span>
                  </p>
                  <div className="mt-4 space-y-2">
                    <button type="button" onClick={() => openEditTab(menuTab)}
                      className="w-full rounded-full bg-gradient-to-r from-sky-500 to-blue-700 py-3.5 text-lg font-black text-white shadow">
                      ✏️ {L("Rename Tab", "Tab Ka Naam Badlain")}
                    </button>
                    <button type="button" onClick={() => requestRemoveTab(menuTab)}
                      className="w-full rounded-full bg-gradient-to-r from-rose-500 to-red-600 py-3.5 text-lg font-black text-white shadow">
                      ➖ {L("Remove Tab", "Tab Remove Karain")}
                    </button>
                    <button type="button" onClick={() => setTabMenuId(null)}
                      className="w-full rounded-full border-2 border-[var(--border)] py-3 text-lg font-black text-[var(--muted)]">Cancel</button>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* ---------- add / edit tab modal ---------- */}
        {tabModal && (
          <div className="fixed inset-0 z-[95] overflow-y-auto bg-black/50 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]"
            onClick={() => setTabModal(null)}>
            <div className="flex min-h-full items-center justify-center">
              <div role="dialog" aria-modal="true"
                aria-label={tabModal.mode === "add" ? L("Add new tab", "Naya tab add karain") : L("Edit tab", "Tab edit karain")}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-[24px] bg-white p-5 shadow-[var(--shadow)]">
                <h2 className="text-2xl font-black">
                  {tabModal.mode === "add" ? `➕ ${L("Add New Tab", "Naya Tab Add Karain")}` : `✏️ ${L("Rename Tab", "Tab Ka Naam Badlain")}`}
                </h2>
                {tabModal.mode === "add" && (
                  <>
                    <p className="mt-2 text-sm font-black text-[var(--muted)]">{L("Tap an example 👇", "Ek example tap karain 👇")}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {TAB_EXAMPLES.map((ex) => (
                        <button key={ex.name} type="button"
                          aria-pressed={tabForm.name === ex.name && tabForm.icon === ex.icon}
                          onClick={() => setTabForm((f) => ({ ...f, name: ex.name, icon: ex.icon, error: null }))}
                          className={`rounded-full border-2 px-3.5 py-2 text-base font-black transition ${
                            tabForm.name === ex.name && tabForm.icon === ex.icon
                              ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                              : "border-[var(--border)] bg-[var(--surface-soft)]"
                          }`}>
                          {ex.icon} {ex.name}
                        </button>
                      ))}
                    </div>
                  </>
                )}
                <div className="mt-4">
                  <label className={labelCls} htmlFor="tab-name-input">{L("Tab Name", "Tab Ka Naam")}</label>
                  <input id="tab-name-input" aria-label={L("Tab name", "Tab ka naam")} type="text" autoFocus
                    value={tabForm.name} maxLength={MAX_TAB_NAME} placeholder="e.g. Mom, Dad, Brother"
                    onChange={(e) => setTabForm((f) => ({ ...f, name: e.target.value, error: null }))}
                    onKeyDown={(e) => { if (e.key === "Enter") saveTabModal(); if (e.key === "Escape") setTabModal(null); }}
                    className={`mt-1 w-full min-w-0 rounded-2xl border-[3px] bg-[var(--surface-soft)] px-4 py-3 text-xl font-black outline-none ${
                      tabForm.error ? "border-red-500 ring-4 ring-red-200" : "border-[var(--primary)]"
                    }`} />
                </div>
                <p className="mt-4 text-sm font-black text-[var(--muted)]">{L("Choose an Icon 👇", "Icon Chunein 👇")}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TAB_ICONS.map((icon) => (
                    <button key={icon} type="button" aria-label={`Tab icon ${icon}`} aria-pressed={tabForm.icon === icon}
                      onClick={() => setTabForm((f) => ({ ...f, icon }))}
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border-2 text-2xl transition ${
                        tabForm.icon === icon ? "scale-110 border-emerald-500 bg-emerald-50" : "border-[var(--border)] bg-[var(--surface-soft)]"
                      }`}>
                      {icon}
                    </button>
                  ))}
                </div>
                <p className="mt-4 text-sm font-black text-[var(--muted)]">{L("Choose a Color 👇", "Color Chunein 👇")}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TAB_COLORS.map((c, i) => (
                    <button key={c.color} type="button" aria-label={`Tab color ${i + 1}`} aria-pressed={tabForm.colorIndex === i}
                      onClick={() => setTabForm((f) => ({ ...f, colorIndex: i }))}
                      style={{ backgroundColor: c.color }}
                      className={`flex h-11 w-11 items-center justify-center rounded-full text-lg font-black text-white transition ${
                        tabForm.colorIndex === i ? "scale-110 ring-4 ring-black/25" : ""
                      }`}>
                      {tabForm.colorIndex === i ? "✓" : ""}
                    </button>
                  ))}
                </div>
                <p className="mt-4 flex items-center gap-2 rounded-2xl px-4 py-3 font-black [overflow-wrap:anywhere]"
                  style={{ backgroundColor: TAB_COLORS[tabForm.colorIndex % TAB_COLORS.length].soft, color: TAB_COLORS[tabForm.colorIndex % TAB_COLORS.length].dark }}>
                  <span aria-hidden="true" className="text-2xl">{tabForm.icon}</span>
                  {tabForm.name.trim() || L("New Tab", "Naya Tab")}
                </p>
                {tabForm.error && (
                  <p aria-live="polite" className="mt-3 rounded-xl bg-[var(--red-soft)] px-3 py-2 font-bold text-[var(--red)] [overflow-wrap:anywhere]">{tabForm.error}</p>
                )}
                <button type="button" onClick={saveTabModal}
                  className="mt-4 w-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 py-4 text-xl font-black text-white shadow">
                  {tabModal.mode === "add" ? `✅ ${L("Create Tab", "Tab Banayen")}` : `✅ ${L("Save Tab", "Tab Save Karain")}`}
                </button>
                <button type="button" onClick={() => setTabModal(null)}
                  className="mt-2 w-full rounded-full border-2 border-[var(--border)] py-3 text-lg font-black text-[var(--muted)]">Cancel</button>
              </div>
            </div>
          </div>
        )}

        {/* ---------- remove tab confirm ---------- */}
        {removeTabId && (() => {
          const removeTabInfo = tabs.find((t) => t.id === removeTabId);
          if (!removeTabInfo) return null;
          const expCount = expenses.filter((r) => (r.dashboard ?? "personal") === removeTabId).length;
          const trCount = transfers.filter((r) => (r.dashboard ?? "personal") === removeTabId).length;
          const expPkr = tabCalcs[removeTabId]?.expensesPKR ?? 0;
          return (
            <div className="fixed inset-0 z-[95] overflow-y-auto bg-black/50 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]"
              onClick={() => setRemoveTabId(null)}>
              <div className="flex min-h-full items-center justify-center">
                <div role="dialog" aria-modal="true" aria-label={`${L("Remove tab", "Tab remove karain")} ${tabNames[removeTabId]}`}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-md rounded-[24px] border-[3px] border-red-300 bg-white p-5 shadow-[var(--shadow)]">
                  <h2 className="text-2xl font-black [overflow-wrap:anywhere]">
                    ➖ {L("Remove this tab?", "Ye tab remove karain?")}
                  </h2>
                  <p className="mt-3 flex items-center gap-2 rounded-2xl px-4 py-3 text-lg font-black [overflow-wrap:anywhere]"
                    style={{ backgroundColor: removeTabInfo.soft, color: removeTabInfo.dark }}>
                    <span aria-hidden="true" className="text-2xl">{removeTabInfo.icon}</span>
                    <span data-no-translate={removeTabInfo.custom ? "true" : undefined}>{tabNames[removeTabId]}</span>
                  </p>
                  <p className="mt-3 font-bold [overflow-wrap:anywhere]">
                    🧾 {L("Total Expenses", "Total Kharcha")}: {fmt(inDisplay(expPkr), displayCurrency)} {displayCurrency}
                    {" "}({fmt(expPkr, "PKR")} PKR) · {expCount} {expCount === 1 ? "entry" : "entries"}
                    {" · "}🤝 {trCount} {L("money entries", "paisay entries")}
                  </p>
                  <p className="mt-2 font-semibold text-[var(--muted)]">
                    {L("This tab, its received amount, expenses and money entries will all be deleted.", "Ye tab, is ki received amount, kharchay aur paisay entries sab delete ho jayengi.")}
                  </p>
                  <button type="button" onClick={() => void removeTab(removeTabId)}
                    className="mt-4 w-full rounded-full bg-gradient-to-r from-rose-500 to-red-600 py-4 text-xl font-black text-white shadow">
                    🗑️ {L("Remove Tab", "Tab Remove Karain")}
                  </button>
                  <button type="button" onClick={() => setRemoveTabId(null)}
                    className="mt-2 w-full rounded-full border-2 border-[var(--border)] py-3 text-lg font-black text-[var(--muted)]">Cancel</button>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}

/* Searchable currency dropdown used everywhere a currency is selected:
   Popular section first, then the full A-Z list. Search matches code,
   English name, symbol and common aliases (Dirham, Taka, Zloty...). */
function CurrencySelect({
  value,
  onChange,
  ariaLabel,
  buttonClassName = "",
  align = "left",
  fullWidth = false,
  placeholder,
}: {
  value: Currency;
  onChange: (currency: Currency) => void;
  ariaLabel: string;
  buttonClassName?: string;
  align?: "left" | "right";
  fullWidth?: boolean;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const info = value ? currencyInfo(value) : null;
  const q = query.trim().toLowerCase();
  const matches = (c: CurrencyInfo) =>
    !q || `${c.code} ${c.name} ${c.symbol} ${c.aliases}`.toLowerCase().includes(q);
  const popular = POPULAR_CURRENCIES.map(currencyInfo).filter(matches);
  const all = [...CURRENCY_LIST].sort((a, b) => a.code.localeCompare(b.code)).filter(matches);

  const close = () => {
    setOpen(false);
    setQuery("");
  };
  const pick = (code: string) => {
    onChange(code);
    close();
  };
  const row = (c: CurrencyInfo) => {
    const selected = c.code === value;
    return (
      <button
        key={c.code}
        type="button"
        role="option"
        aria-selected={selected}
        onClick={() => pick(c.code)}
        className={`flex w-full items-center gap-2.5 px-3 py-2.5 text-left transition hover:bg-[var(--primary-soft)] ${
          selected ? "bg-[var(--primary-soft)] font-bold text-[var(--primary-dark)]" : ""
        }`}
      >
        <span aria-hidden="true" className="w-7 shrink-0 text-center text-xl leading-none">
          {c.flag}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] font-bold">
            {c.code} <span className="font-semibold text-[var(--muted)]">{c.symbol}</span>
          </span>
          <span className="block truncate text-xs text-[var(--muted)]">{c.name}</span>
        </span>
        {selected && <Check className="h-5 w-5 shrink-0 text-[var(--primary)]" aria-hidden="true" />}
      </button>
    );
  };

  return (
    <div className={`relative ${fullWidth ? "w-full" : "shrink-0"}`}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => (open ? close() : setOpen(true))}
        className={`inline-flex items-center justify-between gap-1.5 transition hover:border-[var(--primary)] ${buttonClassName}`}
      >
        <span className="min-w-0 truncate [overflow-wrap:anywhere]">
          {info ? `${info.flag} ${info.code} ${info.symbol}` : (placeholder ?? tr("Choose currency", "Currency chunein"))}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <>
          <div aria-hidden="true" className="fixed inset-0 z-40" onClick={close} />
          <div
            role="listbox"
            aria-label={`${ariaLabel} — ${tr("all currencies", "sari currencies")} ${CURRENCIES.length}`}
            className={`absolute z-50 mt-1.5 w-[19rem] max-w-[85vw] overflow-hidden rounded-2xl border-2 border-[var(--primary)] bg-[var(--surface)] shadow-[var(--shadow)] ${
              align === "right" ? "right-0" : "left-0"
            }`}
          >
            <div className="border-b border-[var(--border)] bg-[var(--surface-soft)] p-2">
              <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2.5">
                <Search className="h-4 w-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") close();
                    if (e.key === "Enter" && all[0]) pick(all[0].code);
                  }}
                  placeholder={tr("Search currency - USD, Euro, Dirham, Pound...", "Currency search karain - USD, Euro, Dirham, Pound...")}
                  aria-label={tr("Search currency", "Currency search karain")}
                  className="min-w-0 flex-1 bg-transparent py-2.5 text-sm outline-none"
                />
              </div>
              <p className="px-1 pt-1.5 text-[11px] font-semibold text-[var(--muted)]">
                {tr("All Currencies", "Sari Currencies")} ({CURRENCIES.length})
              </p>
            </div>
            <div className="max-h-80 overflow-y-auto pb-2">
              {popular.length > 0 && (
                <>
                  <p className="px-3 pb-1 pt-2.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--primary)]">
                    {tr("Popular", "Aksar Use Hone Wali / Popular")}
                  </p>
                  {popular.map(row)}
                </>
              )}
              {all.length > 0 && (
                <>
                  <p className="px-3 pb-1 pt-2.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--primary)]">
                    {tr("All Currencies A-Z", "Sari Currencies A-Z")} ({CURRENCIES.length})
                  </p>
                  {all.map(row)}
                </>
              )}
              {all.length === 0 && (
                <p className="px-3 py-4 text-sm text-[var(--muted)]">{tr("No currency found — type again.", "Koi currency nahi mili — dobara likhen.")}</p>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* Click-down bar used on Summary: title + amount + chevron on the bar,
   detail content only rendered while open. */
function SummaryAccordion({
  title,
  amount,
  open,
  onToggle,
  children,
}: {
  title: string;
  amount: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <section
      className={`rounded-2xl border-2 bg-[var(--surface)] shadow-[var(--shadow)] ${
        open ? "border-[var(--primary)]" : "border-[var(--border)]"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition sm:px-5 ${
          open
            ? "rounded-t-2xl bg-[var(--primary-soft)]"
            : "rounded-2xl bg-[var(--surface-soft)] hover:bg-[var(--primary-soft)]/60"
        }`}
      >
        <span className="flex min-w-0 items-center gap-2 text-[15px] font-bold sm:text-lg">
          <span aria-hidden="true" className="shrink-0 text-[var(--primary)]">
            {open ? "▼" : "▶"}
          </span>
          <span className="[overflow-wrap:anywhere]">{title}</span>
        </span>
        <span className="flex shrink-0 items-center gap-1.5 text-sm font-bold tabular-nums text-[var(--primary-dark)]">
          <span className="[overflow-wrap:anywhere]">{amount}</span>
          <ChevronDown
            className={`h-5 w-5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </span>
      </button>
      {open && <div className="border-t border-[var(--border)] p-4 sm:p-5">{children}</div>}
    </section>
  );
}

function SubtotalBar({
  label,
  pkr,
  displayCurrency,
  secondaryCurrency,
  otherCurrency,
  rates,
}: {
  label: string;
  pkr: number;
  displayCurrency: Currency;
  secondaryCurrency: Currency;
  otherCurrency: Currency;
  rates: Rates;
}) {
  const inCur = (c: Currency) => pkr / (rates[c] || 1);
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 rounded-xl bg-[var(--surface-soft)] px-4 py-3">
      <span className="font-bold">{label}</span>
      <span className="text-lg tabular-nums text-[var(--primary-dark)]">
        <strong>{fmt(inCur(displayCurrency), displayCurrency)}</strong> {displayCurrency}
      </span>
      <span className="text-sm tabular-nums text-[var(--muted)]">
        {fmt(inCur(otherCurrency), otherCurrency)} {otherCurrency}
      </span>
      <span className="text-sm tabular-nums text-[var(--muted)]">
        {fmt(inCur(secondaryCurrency), secondaryCurrency)} {secondaryCurrency}
      </span>
    </div>
  );
}
