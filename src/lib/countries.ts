// Country names, their ISO 3166-1 alpha-2 codes, and the flag emoji
// derived from them.
//
// Extracted from JobsList.tsx, which built this table for the job
// board's country filter. The annual survey asks "Where are you in the
// world?" and needs the same list — inventing a second one would mean
// two lists drifting apart, and would make a survey answer impossible
// to line up against a job's country.
//
// Covers every UN-recognised country plus widely used aliases (UK /
// Britain / England → GB, Türkiye → TR), so any value the jobs sheet
// might contain resolves to a flag. Lookup is case-insensitive.

// Country-name → ISO 3166-1 alpha-2 code, used to derive a flag emoji from
// regional indicator letters. Covers every UN-recognised country plus widely
// used aliases (e.g. UK / Britain / England → GB, Türkiye → TR) so any value
// the sheet might add resolves to a flag. Lookup is case-insensitive via
// countryFlag(), so casing variations in the sheet still work.
export const COUNTRY_ISO_CODES: Record<string, string> = {
  Afghanistan: 'AF',
  Albania: 'AL',
  Algeria: 'DZ',
  Andorra: 'AD',
  Angola: 'AO',
  'Antigua and Barbuda': 'AG',
  Argentina: 'AR',
  Armenia: 'AM',
  Australia: 'AU',
  Austria: 'AT',
  Azerbaijan: 'AZ',
  Bahamas: 'BS',
  'The Bahamas': 'BS',
  Bahrain: 'BH',
  Bangladesh: 'BD',
  Barbados: 'BB',
  Belarus: 'BY',
  Belgium: 'BE',
  Belize: 'BZ',
  Benin: 'BJ',
  Bhutan: 'BT',
  Bolivia: 'BO',
  'Bosnia and Herzegovina': 'BA',
  Botswana: 'BW',
  Brazil: 'BR',
  Brunei: 'BN',
  'Brunei Darussalam': 'BN',
  Bulgaria: 'BG',
  'Burkina Faso': 'BF',
  Burundi: 'BI',
  'Cabo Verde': 'CV',
  'Cape Verde': 'CV',
  Cambodia: 'KH',
  Cameroon: 'CM',
  Canada: 'CA',
  'Central African Republic': 'CF',
  Chad: 'TD',
  Chile: 'CL',
  China: 'CN',
  Colombia: 'CO',
  Comoros: 'KM',
  Congo: 'CG',
  'Republic of the Congo': 'CG',
  'Democratic Republic of the Congo': 'CD',
  'DR Congo': 'CD',
  DRC: 'CD',
  'Costa Rica': 'CR',
  "Cote d'Ivoire": 'CI',
  "Côte d'Ivoire": 'CI',
  'Ivory Coast': 'CI',
  Croatia: 'HR',
  Cuba: 'CU',
  Cyprus: 'CY',
  Czechia: 'CZ',
  'Czech Republic': 'CZ',
  Denmark: 'DK',
  Djibouti: 'DJ',
  Dominica: 'DM',
  'Dominican Republic': 'DO',
  Ecuador: 'EC',
  Egypt: 'EG',
  'El Salvador': 'SV',
  England: 'GB',
  'Equatorial Guinea': 'GQ',
  Eritrea: 'ER',
  Estonia: 'EE',
  Eswatini: 'SZ',
  Swaziland: 'SZ',
  Ethiopia: 'ET',
  Fiji: 'FJ',
  Finland: 'FI',
  France: 'FR',
  Gabon: 'GA',
  Gambia: 'GM',
  'The Gambia': 'GM',
  Georgia: 'GE',
  Germany: 'DE',
  Ghana: 'GH',
  Greece: 'GR',
  Grenada: 'GD',
  Guatemala: 'GT',
  Guinea: 'GN',
  'Guinea-Bissau': 'GW',
  Guyana: 'GY',
  Haiti: 'HT',
  'Holy See': 'VA',
  'Vatican City': 'VA',
  Honduras: 'HN',
  'Hong Kong': 'HK',
  Hungary: 'HU',
  Iceland: 'IS',
  India: 'IN',
  Indonesia: 'ID',
  Iran: 'IR',
  Iraq: 'IQ',
  Ireland: 'IE',
  Israel: 'IL',
  Italy: 'IT',
  Jamaica: 'JM',
  Japan: 'JP',
  Jordan: 'JO',
  Kazakhstan: 'KZ',
  Kenya: 'KE',
  Kiribati: 'KI',
  Kuwait: 'KW',
  Kyrgyzstan: 'KG',
  Laos: 'LA',
  Latvia: 'LV',
  Lebanon: 'LB',
  Lesotho: 'LS',
  Liberia: 'LR',
  Libya: 'LY',
  Liechtenstein: 'LI',
  Lithuania: 'LT',
  Luxembourg: 'LU',
  Macao: 'MO',
  Macau: 'MO',
  Madagascar: 'MG',
  Malawi: 'MW',
  Malaysia: 'MY',
  Maldives: 'MV',
  Mali: 'ML',
  Malta: 'MT',
  'Marshall Islands': 'MH',
  Mauritania: 'MR',
  Mauritius: 'MU',
  Mexico: 'MX',
  Micronesia: 'FM',
  Moldova: 'MD',
  Monaco: 'MC',
  Mongolia: 'MN',
  Montenegro: 'ME',
  Morocco: 'MA',
  Mozambique: 'MZ',
  Myanmar: 'MM',
  Burma: 'MM',
  Namibia: 'NA',
  Nauru: 'NR',
  Nepal: 'NP',
  Netherlands: 'NL',
  'The Netherlands': 'NL',
  Holland: 'NL',
  'New Zealand': 'NZ',
  Nicaragua: 'NI',
  Niger: 'NE',
  Nigeria: 'NG',
  'North Korea': 'KP',
  'North Macedonia': 'MK',
  Macedonia: 'MK',
  'Northern Ireland': 'GB',
  Norway: 'NO',
  Oman: 'OM',
  Pakistan: 'PK',
  Palau: 'PW',
  Palestine: 'PS',
  'State of Palestine': 'PS',
  Panama: 'PA',
  'Papua New Guinea': 'PG',
  Paraguay: 'PY',
  Peru: 'PE',
  Philippines: 'PH',
  Poland: 'PL',
  Portugal: 'PT',
  'Puerto Rico': 'PR',
  Qatar: 'QA',
  Romania: 'RO',
  Russia: 'RU',
  'Russian Federation': 'RU',
  Rwanda: 'RW',
  'Saint Kitts and Nevis': 'KN',
  'Saint Lucia': 'LC',
  'Saint Vincent and the Grenadines': 'VC',
  Samoa: 'WS',
  'San Marino': 'SM',
  'Sao Tome and Principe': 'ST',
  'São Tomé and Príncipe': 'ST',
  'Saudi Arabia': 'SA',
  Scotland: 'GB',
  Senegal: 'SN',
  Serbia: 'RS',
  Seychelles: 'SC',
  'Sierra Leone': 'SL',
  Singapore: 'SG',
  Slovakia: 'SK',
  Slovenia: 'SI',
  'Solomon Islands': 'SB',
  Somalia: 'SO',
  'South Africa': 'ZA',
  'South Korea': 'KR',
  Korea: 'KR',
  'Republic of Korea': 'KR',
  'South Sudan': 'SS',
  Spain: 'ES',
  'Sri Lanka': 'LK',
  Sudan: 'SD',
  Suriname: 'SR',
  Sweden: 'SE',
  Switzerland: 'CH',
  Syria: 'SY',
  'Syrian Arab Republic': 'SY',
  Taiwan: 'TW',
  Tajikistan: 'TJ',
  Tanzania: 'TZ',
  Thailand: 'TH',
  'Timor-Leste': 'TL',
  'East Timor': 'TL',
  Togo: 'TG',
  Tonga: 'TO',
  'Trinidad and Tobago': 'TT',
  Tunisia: 'TN',
  Turkey: 'TR',
  Türkiye: 'TR',
  Turkmenistan: 'TM',
  Tuvalu: 'TV',
  Uganda: 'UG',
  UAE: 'AE',
  UK: 'GB',
  'Great Britain': 'GB',
  Britain: 'GB',
  Ukraine: 'UA',
  'United Arab Emirates': 'AE',
  'United Kingdom': 'GB',
  'United States': 'US',
  'United States of America': 'US',
  America: 'US',
  USA: 'US',
  US: 'US',
  Uruguay: 'UY',
  Uzbekistan: 'UZ',
  Vanuatu: 'VU',
  Venezuela: 'VE',
  Vietnam: 'VN',
  'Viet Nam': 'VN',
  Wales: 'GB',
  Yemen: 'YE',
  Zambia: 'ZM',
  Zimbabwe: 'ZW'
};

// Case-insensitive index built once at module load, so "germany", "GERMANY",
// and "Germany" all resolve. Whitespace is collapsed so "United  States"
// matches "United States".
const COUNTRY_ISO_INDEX: Record<string, string> = Object.fromEntries(
  Object.entries(COUNTRY_ISO_CODES).map(([name, iso]) => [
    name.toLowerCase().replace(/\s+/g, ' ').trim(),
    iso
  ])
);

// Special-case override for the "All countries" sentinel. Regions
// render with no emoji prefix.
const SPECIAL_COUNTRY_FLAGS: Record<string, string> = {
  all: '🌍'
};

function isoToFlagEmoji(iso: string): string {
  if (iso.length !== 2) return '';
  const REGIONAL_A = 0x1f1e6;
  const c1 = iso.toUpperCase().charCodeAt(0) - 0x41;
  const c2 = iso.toUpperCase().charCodeAt(1) - 0x41;
  if (c1 < 0 || c1 > 25 || c2 < 0 || c2 > 25) return '';
  return String.fromCodePoint(REGIONAL_A + c1, REGIONAL_A + c2);
}

export function countryFlag(name: string): string {
  if (SPECIAL_COUNTRY_FLAGS[name]) return SPECIAL_COUNTRY_FLAGS[name];
  const key = name.toLowerCase().replace(/\s+/g, ' ').trim();
  const iso = COUNTRY_ISO_INDEX[key];
  return iso ? isoToFlagEmoji(iso) : '';
}

// The canonical name to show when several map to one ISO code.
//
// 25 codes have aliases, because the jobs sheet might say any of them.
// Picking the first listed name gets the right answer for most
// (Bahamas, Czechia, Netherlands, Vietnam…) because the table happens to
// list the common form first — but it is alphabetical, not canonical, so
// GB resolves to "England" and AE to "UAE". These are the cases where
// that heuristic is wrong or where the accented spelling is the correct
// one.
const CANONICAL_COUNTRY_NAMES: Record<string, string> = {
  GB: 'United Kingdom',
  AE: 'United Arab Emirates',
  CI: "Côte d'Ivoire",
  ST: 'São Tomé and Príncipe'
};

// Every country, once each, alphabetical — the list behind the survey's
// "Where are you in the world?" dropdown and the allowlist its answers
// are validated against.
//
// Note this offers "United Kingdom" rather than England / Scotland /
// Wales / Northern Ireland separately. Those are aliases onto GB in the
// table above and all still resolve for the jobs board; a picker just
// has to offer each country exactly once.
export const COUNTRY_NAMES: readonly string[] = (() => {
  const chosen = new Map<string, string>();
  for (const [name, iso] of Object.entries(COUNTRY_ISO_CODES)) {
    if (!chosen.has(iso)) chosen.set(iso, name);
  }
  for (const [iso, name] of Object.entries(CANONICAL_COUNTRY_NAMES)) {
    if (chosen.has(iso)) chosen.set(iso, name);
  }
  const names = [...chosen.values()].sort((a, b) => a.localeCompare(b));
  // Every chosen name must still be a key of the table above, or it
  // loses its flag and — more importantly — the survey would offer a
  // country whose answer its own validator rejects. An override with a
  // curly apostrophe instead of a straight one did exactly that once.
  for (const name of names) {
    if (!(name in COUNTRY_ISO_CODES)) {
      throw new Error(`Country "${name}" is not a key of COUNTRY_ISO_CODES`);
    }
  }
  return names;
})();

// International dialling code for each country, keyed by the same ISO
// 3166-1 alpha-2 codes as the table above, so the two cannot describe
// different sets of countries. Generated from the `world-countries`
// dataset: root plus suffix where a country has exactly one (GB → +44),
// root alone where it shares a code with others (US, Canada and the
// Caribbean all → +1).
//
// Used to prefill the dialling code on the book-draw claim form once a
// winner picks their country, so nobody has to remember theirs.
const COUNTRY_DIAL_CODES: Record<string, string> = {
  AD: '+376',
  AE: '+971',
  AF: '+93',
  AG: '+1268',
  AL: '+355',
  AM: '+374',
  AO: '+244',
  AR: '+54',
  AT: '+43',
  AU: '+61',
  AZ: '+994',
  BA: '+387',
  BB: '+1246',
  BD: '+880',
  BE: '+32',
  BF: '+226',
  BG: '+359',
  BH: '+973',
  BI: '+257',
  BJ: '+229',
  BN: '+673',
  BO: '+591',
  BR: '+55',
  BS: '+1242',
  BT: '+975',
  BW: '+267',
  BY: '+375',
  BZ: '+501',
  CA: '+1',
  CD: '+243',
  CF: '+236',
  CG: '+242',
  CH: '+41',
  CI: '+225',
  CL: '+56',
  CM: '+237',
  CN: '+86',
  CO: '+57',
  CR: '+506',
  CU: '+53',
  CV: '+238',
  CY: '+357',
  CZ: '+420',
  DE: '+49',
  DJ: '+253',
  DK: '+45',
  DM: '+1767',
  DO: '+1',
  DZ: '+213',
  EC: '+593',
  EE: '+372',
  EG: '+20',
  ER: '+291',
  ES: '+34',
  ET: '+251',
  FI: '+358',
  FJ: '+679',
  FM: '+691',
  FR: '+33',
  GA: '+241',
  GB: '+44',
  GD: '+1473',
  GE: '+995',
  GH: '+233',
  GM: '+220',
  GN: '+224',
  GQ: '+240',
  GR: '+30',
  GT: '+502',
  GW: '+245',
  GY: '+592',
  HK: '+852',
  HN: '+504',
  HR: '+385',
  HT: '+509',
  HU: '+36',
  ID: '+62',
  IE: '+353',
  IL: '+972',
  IN: '+91',
  IQ: '+964',
  IR: '+98',
  IS: '+354',
  IT: '+39',
  JM: '+1876',
  JO: '+962',
  JP: '+81',
  KE: '+254',
  KG: '+996',
  KH: '+855',
  KI: '+686',
  KM: '+269',
  KN: '+1869',
  KP: '+850',
  KR: '+82',
  KW: '+965',
  KZ: '+7',
  LA: '+856',
  LB: '+961',
  LC: '+1758',
  LI: '+423',
  LK: '+94',
  LR: '+231',
  LS: '+266',
  LT: '+370',
  LU: '+352',
  LV: '+371',
  LY: '+218',
  MA: '+212',
  MC: '+377',
  MD: '+373',
  ME: '+382',
  MG: '+261',
  MH: '+692',
  MK: '+389',
  ML: '+223',
  MM: '+95',
  MN: '+976',
  MO: '+853',
  MR: '+222',
  MT: '+356',
  MU: '+230',
  MV: '+960',
  MW: '+265',
  MX: '+52',
  MY: '+60',
  MZ: '+258',
  NA: '+264',
  NE: '+227',
  NG: '+234',
  NI: '+505',
  NL: '+31',
  NO: '+47',
  NP: '+977',
  NR: '+674',
  NZ: '+64',
  OM: '+968',
  PA: '+507',
  PE: '+51',
  PG: '+675',
  PH: '+63',
  PK: '+92',
  PL: '+48',
  PR: '+1',
  PS: '+970',
  PT: '+351',
  PW: '+680',
  PY: '+595',
  QA: '+974',
  RO: '+40',
  RS: '+381',
  RU: '+7',
  RW: '+250',
  SA: '+966',
  SB: '+677',
  SC: '+248',
  SD: '+249',
  SE: '+46',
  SG: '+65',
  SI: '+386',
  SK: '+421',
  SL: '+232',
  SM: '+378',
  SN: '+221',
  SO: '+252',
  SR: '+597',
  SS: '+211',
  ST: '+239',
  SV: '+503',
  SY: '+963',
  SZ: '+268',
  TD: '+235',
  TG: '+228',
  TH: '+66',
  TJ: '+992',
  TL: '+670',
  TM: '+993',
  TN: '+216',
  TO: '+676',
  TR: '+90',
  TT: '+1868',
  TV: '+688',
  TW: '+886',
  TZ: '+255',
  UA: '+380',
  UG: '+256',
  US: '+1',
  UY: '+598',
  UZ: '+998',
  VA: '+3',
  VC: '+1784',
  VE: '+58',
  VN: '+84',
  VU: '+678',
  WS: '+685',
  YE: '+967',
  ZA: '+27',
  ZM: '+260',
  ZW: '+263'
};

/**
 * Dialling code for a country name, e.g. `'United Kingdom'` → `'+44'`.
 * Case-insensitive, and accepts the same aliases as `countryFlag`
 * (UK / Britain / England all resolve to GB). Null for a name the
 * table does not know.
 */
export function countryDialCode(
  name: string | undefined | null
): string | null {
  if (!name) return null;
  const iso =
    COUNTRY_ISO_CODES[name] ??
    COUNTRY_ISO_CODES[
      Object.keys(COUNTRY_ISO_CODES).find(
        (k) => k.toLowerCase() === name.trim().toLowerCase()
      ) ?? ''
    ];
  return (iso && COUNTRY_DIAL_CODES[iso]) || null;
}
