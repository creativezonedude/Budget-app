import { DICT_POPULAR_1 } from "./dictPopular1";
import { DICT_POPULAR_2 } from "./dictPopular2";
import { DICT_WORLD_1 } from "./dictWorld1";
import { DICT_WORLD_2 } from "./dictWorld2";

/* code|English name|native name|flag|rtl(1/0) */
const LANG_DATA = `en|English|English|🇬🇧|0
ur-Latn|Roman Urdu|Roman Urdu|🇵🇰|0
ur|Urdu|اردو|🇵🇰|1
ar|Arabic|العربية|🇸🇦|1
hi|Hindi|हिन्दी|🇮🇳|0
bn|Bengali|বাংলা|🇧🇩|0
pa|Punjabi|ਪੰਜਾਬੀ|🇮🇳|0
sd|Sindhi|سنڌي|🇵🇰|1
ps|Pashto|پښتو|🇦🇫|1
fa|Persian|فارسی|🇮🇷|1
prs|Dari|دری|🇦🇫|1
bal|Balochi|بلوچی|🇵🇰|1
tr|Turkish|Türkçe|🇹🇷|0
de|German|Deutsch|🇩🇪|0
fr|French|Français|🇫🇷|0
es|Spanish|Español|🇪🇸|0
it|Italian|Italiano|🇮🇹|0
pt|Portuguese|Português|🇵🇹|0
nl|Dutch|Nederlands|🇳🇱|0
ru|Russian|Русский|🇷🇺|0
uk|Ukrainian|Українська|🇺🇦|0
be|Belarusian|Беларуская|🇧🇾|0
pl|Polish|Polski|🇵🇱|0
cs|Czech|Čeština|🇨🇿|0
sk|Slovak|Slovenčina|🇸🇰|0
hu|Hungarian|Magyar|🇭🇺|0
ro|Romanian|Română|🇷🇴|0
bg|Bulgarian|Български|🇧🇬|0
el|Greek|Ελληνικά|🇬🇷|0
hr|Croatian|Hrvatski|🇭🇷|0
sr|Serbian|Српски|🇷🇸|0
bs|Bosnian|Bosanski|🇧🇦|0
sl|Slovenian|Slovenščina|🇸🇮|0
mk|Macedonian|Македонски|🇲🇰|0
sq|Albanian|Shqip|🇦🇱|0
lt|Lithuanian|Lietuvių|🇱🇹|0
lv|Latvian|Latviešu|🇱🇻|0
et|Estonian|Eesti|🇪🇪|0
sv|Swedish|Svenska|🇸🇪|0
no|Norwegian|Norsk|🇳🇴|0
da|Danish|Dansk|🇩🇰|0
fi|Finnish|Suomi|🇫🇮|0
is|Icelandic|Íslenska|🇮🇸|0
ga|Irish|Gaeilge|🇮🇪|0
cy|Welsh|Cymraeg|🏴󠁧󠁢󠁷󠁬󠁳󠁿|0
gd|Scots Gaelic|Gàidhlig|🏴󠁧󠁢󠁳󠁣󠁴󠁿|0
ca|Catalan|Català|🇪🇸|0
eu|Basque|Euskara|🇪🇸|0
gl|Galician|Galego|🇪🇸|0
mt|Maltese|Malti|🇲🇹|0
lb|Luxembourgish|Lëtzebuergesch|🇱🇺|0
fy|Frisian|Frysk|🇳🇱|0
co|Corsican|Corsu|🇫🇷|0
oc|Occitan|Occitan|🇫🇷|0
br|Breton|Brezhoneg|🇫🇷|0
fo|Faroese|Føroyskt|🇫🇴|0
he|Hebrew|עברית|🇮🇱|1
yi|Yiddish|ייִדיש|🌍|1
ku|Kurdish|کوردی|🌍|1
az|Azerbaijani|Azərbaycanca|🇦🇿|0
hy|Armenian|Հայերեն|🇦🇲|0
ka|Georgian|ქართული|🇬🇪|0
kk|Kazakh|Қазақша|🇰🇿|0
uz|Uzbek|Oʻzbekcha|🇺🇿|0
ky|Kyrgyz|Кыргызча|🇰🇬|0
tg|Tajik|Тоҷикӣ|🇹🇯|0
tk|Turkmen|Türkmençe|🇹🇲|0
tt|Tatar|Татарча|🌍|0
mn|Mongolian|Монгол|🇲🇳|0
bo|Tibetan|བོད་སྐད|🌍|0
ug|Uyghur|ئۇيغۇرچە|🌍|1
zh|Chinese Simplified|简体中文|🇨🇳|0
zh-TW|Chinese Traditional|繁體中文|🇹🇼|0
ja|Japanese|日本語|🇯🇵|0
ko|Korean|한국어|🇰🇷|0
ms|Malay|Bahasa Melayu|🇲🇾|0
id|Indonesian|Bahasa Indonesia|🇮🇩|0
jv|Javanese|Basa Jawa|🇮🇩|0
su|Sundanese|Basa Sunda|🇮🇩|0
ceb|Cebuano|Bisaya|🇵🇭|0
hmn|Hmong|Hmoob|🌍|0
th|Thai|ไทย|🇹🇭|0
vi|Vietnamese|Tiếng Việt|🇻🇳|0
fil|Filipino|Filipino|🇵🇭|0
my|Burmese|မြန်မာ|🇲🇲|0
km|Khmer|ខ្មែរ|🇰🇭|0
lo|Lao|ລາວ|🇱🇦|0
ta|Tamil|தமிழ்|🇮🇳|0
te|Telugu|తెలుగు|🇮🇳|0
mr|Marathi|मराठी|🇮🇳|0
gu|Gujarati|ગુજરાતી|🇮🇳|0
kn|Kannada|ಕನ್ನಡ|🇮🇳|0
ml|Malayalam|മലയാളം|🇮🇳|0
or|Odia|ଓଡ଼ିଆ|🇮🇳|0
as|Assamese|অসমীয়া|🇮🇳|0
ne|Nepali|नेपाली|🇳🇵|0
si|Sinhala|සිංහල|🇱🇰|0
ks|Kashmiri|کٔشیر|🌍|1
dv|Dhivehi|ދިވެހި|🇲🇻|1
mai|Maithili|मैथिली|🇮🇳|0
kok|Konkani|कोंकणी|🇮🇳|0
sw|Swahili|Kiswahili|🇰🇪|0
ha|Hausa|Hausa|🇳🇬|0
yo|Yoruba|Yorùbá|🇳🇬|0
ig|Igbo|Igbo|🇳🇬|0
am|Amharic|አማርኛ|🇪🇹|0
so|Somali|Soomaali|🇸🇴|0
zu|Zulu|isiZulu|🇿🇦|0
xh|Xhosa|isiXhosa|🇿🇦|0
af|Afrikaans|Afrikaans|🇿🇦|0
st|Sesotho|Sesotho|🇱🇸|0
sn|Shona|chiShona|🇿🇼|0
mg|Malagasy|Malagasy|🇲🇬|0
rw|Kinyarwanda|Kinyarwanda|🇷🇼|0
ny|Chichewa|Chichewa|🇲🇼|0
ht|Haitian Creole|Kreyòl Ayisyen|🇭🇹|0
qu|Quechua|Runasimi|🇵🇪|0
gn|Guarani|Avañe'ẽ|🇵🇾|0
mi|Maori|Te Reo Māori|🇳🇿|0
haw|Hawaiian|ʻŌlelo Hawaiʻi|🌺|0
sm|Samoan|Gagana Sāmoa|🇼🇸|0
eo|Esperanto|Esperanto|🌍|0
la|Latin|Latina|🏛️|0`;

export interface LanguageInfo { code: string; english: string; native: string; flag: string; rtl: boolean }
export const LANGUAGES: LanguageInfo[] = LANG_DATA.split("\n").map((line) => {
  const [code, english, native, flag, rtl] = line.split("|");
  return { code, english, native, flag, rtl: rtl === "1" };
});
export const LANGUAGE_MAP: Record<string, LanguageInfo> = Object.fromEntries(LANGUAGES.map((l) => [l.code, l]));
export const POPULAR_LANGUAGES = ["en","ur","ur-Latn","ar","hi","bn","pa","sd","ps","fa","tr","de","fr","es","zh"];

/* UI phrase keys. First 48 = core (every language), rest = extended
   (popular languages in full; others fall back to a related language). */
export const KEYS = [
"Add Expense","Money Received","Money Given","Summary","Saved Journeys","New Journey","Edit","Save","Cancel","Close","Back","Total Received","Total Expenses","Balance Saved","To Return","Expenses","Date","Details","Amount","Currency","Category","Today","Rate Date","Main Conversion","Search language...","Popular","All Languages","Journey Name","Destination","Start a New Journey?","End Trip - Save Dashboard","Person-Wise Account","Final Summary","Total Available","Balance Remaining","Amount To Return","Net Saved After Returning","Received","Given","View","Delete","Add Category","Group","entry","entries","days","Open","Language",
"Travel Budget Calculator","Personal Traveling Expense","Company Travel Expense","Both Summary","Dashboard","Main Panel Currency - View In?","All Currencies","Showing Main Panel in:","Today's Date","Total Used","To Receive Back","Add a new expense","Money Received / Given","Total Account","Old saved trips","Edit Tab Names","Save Names","Reset to Default Names","Change Currency","From","To","Approximate rate, please edit","Add Another Conversion Card","Today's Currency Rate","Open Rate Calendar","Pick a Date","Save Rate For This Date","Edit rates for this date","Rate History","Amount I Received","Convert To","PKR Value","Received Date","In Main Panel","Add Category by Myself","New Category Name","Under Group","New Group Name","Choose an Icon","Expense Bifurcation — Group Wise","All","Clear / Show All","No expenses yet.","Bill / Receipt No. (text)","Proof Note (text)","What is the expense?","Tap an icon","How much money?","Enter Today's Conversion Rate","Use Last Rate","Save Rate","Search currency","No currency found — type again.","Expand All","Close All","Combined Summary","Item","Grand Total Expenses","Net Account","Show All Persons","Traveling Start Date","Traveling End Date","Edit Journey","Save and End Trip","Delete for Sure?","Proofs List (Bill No.)","Loading your saved entries…","Travel","Food","Stay","Shopping","Other","Plane","Train","Taxi","Bus","Metro","Breakfast","Lunch","Dinner","Coffee","Hotel Bill","Gifts","SIM / Internet","Saved for","Converted on","Main Panel:","Rate Date:","This day's rate is not saved yet. Enter the rate, then the entry will be added.","Enter a rate above 0 for every currency, then Save.","Could not save that change. Check your connection and try again.","Journey dates have ended. Save it and start a new one?","No saved journey yet. On End Trip, the dashboard will be saved here.","No Bill No. was written.","Enter the journey name, e.g. Germany Trip.","End date cannot be before the start date.","Enter the person name — received from whom / given to whom?","Enter the amount — how much money?","Change language","Together Totals — Personal + Company","Total Received Together","Total Expenses Together","Total To Return Together","Total Balance Together","Amount Received From","Amount I Need To Return","Received from whom? Person Name","Given to whom? Person Name","This money is to return","This money is to receive back",
"Download This Tab Summary (XLS)","Copy Summary","Download Total Summary (XLS)","Copy Total Summary","XLS file downloading...","Summary copied","Attachment option is not available in this app yet. Write bill no. and proof note here.",
];

const DICT: Record<string, string> = { ...DICT_POPULAR_1, ...DICT_POPULAR_2, ...DICT_WORLD_1, ...DICT_WORLD_2 };

/* Extended phrases a language does not cover yet come from its closest
   relative instead of staying in English. Core phrases are its own. */
const FALLBACK: Record<string, string> = {
  prs: "fa", bal: "ur", it: "es", pt: "es", ca: "es", gl: "es", co: "fr", oc: "fr", br: "fr",
  nl: "de", af: "nl", fy: "nl", lb: "de", fo: "da", ga: "en", cy: "en", gd: "en", eu: "es", mt: "it",
  uk: "ru", be: "ru", bg: "ru", mk: "sr", bs: "hr", sl: "hr", sk: "cs", lt: "en", lv: "en", et: "fi",
  is: "da", yi: "de", ku: "fa", az: "tr", kk: "tr", ky: "tr", tk: "tr", tt: "tr", tg: "fa", ug: "tr",
  bo: "hi", "zh-TW": "zh", jv: "id", su: "id", ceb: "fil", hmn: "vi", mr: "hi", ne: "hi", as: "bn",
  or: "hi", mai: "hi", kok: "hi", ks: "ur", dv: "ar", rw: "sw", ny: "sw", ht: "fr", qu: "es", gn: "es",
  mi: "en", haw: "en", sm: "en", eo: "es", la: "it", mg: "fr", sn: "sw", st: "zu", xh: "zu",
};

const cache = new Map<string, Map<string, string>>();
export function translationMap(code: string): Map<string, string> {
  const hit = cache.get(code);
  if (hit) return hit;
  const map = new Map<string, string>();
  const chain: string[] = [];
  let cur: string | undefined = code;
  while (cur && !chain.includes(cur)) { chain.unshift(cur); cur = FALLBACK[cur]; }
  for (const lang of chain) {
    const raw = DICT[lang];
    if (!raw) continue;
    raw.split("|").forEach((text, i) => {
      const key = KEYS[i];
      if (key && text.trim()) map.set(key, text.trim());
    });
  }
  cache.set(code, map);
  return map;
}
