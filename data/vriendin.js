/* ================================================================
   vriendin.js — kinderregeling van Marijke (Ella, Manou & Leon)
   Basisregel (stand 1 nov 2026):
     - elke week: maandag en dinsdag volledig, woensdag tot de middag
     - woensdagavond en donderdag: geen kinderen
     - weekend om de week: vrijdag na school, zaterdag en zondag
       volledig. In de andere weken ook vrijdag zonder.
       Tot en met week 53 van 2026 zijn dat de ONEVEN ISO-weken
       (ijkpunt: weekend 31 okt – 1 nov 2026, week 44, was zónder).
       Vanaf maandag 4 jan 2027 (CUTOVER_MK, week 1) wisselt dat naar
       de EVEN weken: eerste weekend mét kinderen 16–17 jan 2027,
       weekend 9–10 jan zonder. Zo vallen haar weekends vanaf dan
       samen met die van Robbe & Lore bij Stijn (zelfde omslag in
       kindregeling/regeling.js). Afgesproken 8 nov 2026.
   Een dag krijgt 'full' | 'am' | 'pm' | null  (null = geen kinderen).
   'am' = tot 12u (woensdag), 'pm' = na school (vrijdag).
   Uitzonderingen zeggen enkel het deel van de dag; of dat afwijkend is,
   wordt afgeleid door te vergelijken met base() — zelfde principe als
   dayInfo() in kindregeling/regeling.js.
   Vereist: fmt(), mondayOf() en isoWeekNum() uit kindregeling/regeling.js.
   ================================================================ */

const CUTOVER_MK = '2027-01-04';   // maandag van ISO-week 1 2027: vanaf hier weekends in even weken

const VRIENDIN = {
  id: 'marijke',
  parent: 'Marijke',
  label: 'Ella, Manou & Leon',
  color: { bg: '#dcfce7', bgAfwijking: '#86efac', border: '#16a34a', text: '#14532d' },
  // Tekst per dagdeel, gebruikt door planning/index.html
  partLabels: { full: 'Marijke', am: 'tot 12u', pm: 'na school' },
  vrijLabels: { am: 'vanaf 12u vrij', pm: 'overdag vrij' },

  base(date){
    const wd = (date.getDay() + 6) % 7;          // 0 = maandag … 6 = zondag
    const odd = isoWeekNum(date) % 2 === 1;
    const weekend = fmt(mondayOf(date)) >= CUTOVER_MK ? !odd : odd;   // weekendweek: oneven tot de omslag, even erna
    if (wd <= 1) return 'full';                   // ma, di
    if (wd === 2) return 'am';                    // woe tot 12u
    if (wd === 3) return null;                    // do
    if (wd === 4) return weekend ? 'pm' : null;   // vr na school (weekendweek)
    return weekend ? 'full' : null;               // za, zo
  },

  // Uitzonderingen (chronologisch). Datums 'YYYY-MM-DD', inclusief.
  // part: 'full' | 'am' | 'pm' | null
  exceptions: [
    // voorbeeld: {start:'2026-12-24', end:'2026-12-25', part:'full', label:'🎄 Kerst bij Marijke'},
    // 23 nov 2026: vakantieregeling van Marijke (per kalenderjaar; een kerstvakantie hoort bij het jaar
    // waarin ze begint). Een vakantieweek loopt van maandag t/m zondag; "week 1 van augustus" begint
    // op de eerste maandag van augustus. Buiten deze weken loopt de gewone weekregeling.
    //   Oneven jaren: krokus bij Marijke · Pasen week 1 papa, week 2 Marijke · aug week 1-2 Marijke,
    //                 week 3-4 papa · herfst papa · Kerst week 1 Marijke, week 2 papa.
    //   Even jaren:   omgekeerd (krokus papa · Pasen week 1 Marijke · aug week 1-2 papa, week 3-4
    //                 Marijke · herfst Marijke · Kerst week 1 papa, week 2 Marijke).
    // 23 nov 2026: elk jaar, los van de weekverdeling: kerstavond (24 dec) bij David, kerstdag (25 dec)
    // bij Marijke. Valt 24 dec in een week bij Marijke, dan heeft ze de kinderen tot de middag ('am').
    // 23 nov 2026: de wissel bij vakantieweken is op zondag om 17u30. Begint een week bij Marijke (of
    // komen de kinderen terug na een week bij papa), dan is die zondag 'pm' (overdag vrij, kinderen vanaf
    // 17u30). Gaan ze zondag naar papa, dan blijft de zondag 'full' (kinderen tot 17u30).
    // --- 2026 (even) ---
    {start:'2026-12-21', end:'2026-12-23', part:null,   label:'🎄 Kerstvakantie week 1 bij papa'},
    {start:'2026-12-24', end:'2026-12-24', part:null,   label:'🎄 Kerstavond bij David'},
    {start:'2026-12-25', end:'2026-12-25', part:'full', label:'🎄 Kerstdag'},
    {start:'2026-12-26', end:'2026-12-26', part:null,   label:'🎄 Kerstvakantie week 1 bij papa'},
    {start:'2026-12-27', end:'2026-12-27', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2026-12-28', end:'2027-01-03', part:'full', label:'🎄 Kerstvakantie week 2'},
    // 9 nov 2026: weekend 15–17 jan 2027 gewisseld met 22–24 jan. Zo is Marijke vrij in hetzelfde weekend
    // dat Robbe & Lore bij Marlies zijn (wissel in regeling.js) → samen vrij 15–17 jan.
    {start:'2027-01-15', end:'2027-01-17', part:null,   label:'Weekend gewisseld'},
    {start:'2027-01-22', end:'2027-01-22', part:'pm',   label:'Wissel terug'},
    {start:'2027-01-23', end:'2027-01-24', part:'full', label:'Wissel terug'},
    // --- 2027 (oneven) ---
    {start:'2027-02-07', end:'2027-02-07', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2027-02-08', end:'2027-02-14', part:'full', label:'💠 Krokusvakantie'},
    {start:'2027-03-29', end:'2027-04-03', part:null,   label:'🐣 Paasvakantie week 1 bij papa'},
    {start:'2027-04-04', end:'2027-04-04', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2027-04-05', end:'2027-04-11', part:'full', label:'🐣 Paasvakantie week 2'},
    // 29 nov 2026: weekend 23–25 apr 2027 gewisseld met 30 apr–2 mei (meidenweekend 23–25 apr).
    {start:'2027-04-23', end:'2027-04-25', part:null,   label:'Weekend gewisseld'},
    {start:'2027-04-30', end:'2027-04-30', part:'pm',   label:'Wissel terug'},
    {start:'2027-05-01', end:'2027-05-02', part:'full', label:'Wissel terug'},
    {start:'2027-08-02', end:'2027-08-08', part:'full', label:'☀️ Zomervakantie (aug week 1)'},
    // 9 nov 2026: vakantie in Cadzand, de kinderen zijn de hele week bij Marijke (valt samen met aug week 2).
    {start:'2027-08-09', end:'2027-08-16', part:'full', label:'🏖️ Vakantie Cadzand'},
    {start:'2027-08-17', end:'2027-08-28', part:null,   label:'☀️ Zomervakantie bij papa'},
    {start:'2027-08-29', end:'2027-08-29', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2027-11-01', end:'2027-11-06', part:null,   label:'🍂 Herfstvakantie bij papa'},
    {start:'2027-11-07', end:'2027-11-07', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2027-12-24', end:'2027-12-24', part:null,   label:'🎄 Kerstavond bij David'},
    {start:'2027-12-25', end:'2027-12-25', part:'full', label:'🎄 Kerstdag'},
    {start:'2027-12-26', end:'2027-12-26', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2027-12-27', end:'2028-01-02', part:'full', label:'🎄 Kerstvakantie week 1'},
    {start:'2028-01-03', end:'2028-01-08', part:null,   label:'🎄 Kerstvakantie week 2 bij papa'},
    {start:'2028-01-09', end:'2028-01-09', part:'pm',   label:'🔁 Wissel zo 17u30'},
    // --- 2028 (even) ---
    {start:'2028-02-28', end:'2028-03-04', part:null,   label:'💠 Krokusvakantie bij papa'},
    {start:'2028-03-05', end:'2028-03-05', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2028-04-02', end:'2028-04-02', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2028-04-03', end:'2028-04-09', part:'full', label:'🐣 Paasvakantie week 1'},
    {start:'2028-04-10', end:'2028-04-15', part:null,   label:'🐣 Paasvakantie week 2 bij papa'},
    {start:'2028-04-16', end:'2028-04-16', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2028-08-07', end:'2028-08-19', part:null,   label:'☀️ Zomervakantie bij papa'},
    {start:'2028-08-20', end:'2028-08-20', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2028-08-21', end:'2028-09-03', part:'full', label:'☀️ Zomervakantie (aug week 3-4)'},
    {start:'2028-10-29', end:'2028-10-29', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2028-10-30', end:'2028-11-05', part:'full', label:'🍂 Herfstvakantie'},
    {start:'2028-12-24', end:'2028-12-24', part:null,   label:'🎄 Kerstavond bij David'},
    {start:'2028-12-25', end:'2028-12-25', part:'full', label:'🎄 Kerstdag'},
    {start:'2028-12-26', end:'2028-12-30', part:null,   label:'🎄 Kerstvakantie week 1 bij papa'},
    {start:'2028-12-31', end:'2028-12-31', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2029-01-01', end:'2029-01-07', part:'full', label:'🎄 Kerstvakantie week 2'},
    // --- 2029 (oneven) ---
    {start:'2029-02-12', end:'2029-02-18', part:'full', label:'💠 Krokusvakantie'},
    {start:'2029-04-02', end:'2029-04-07', part:null,   label:'🐣 Paasvakantie week 1 bij papa'},
    {start:'2029-04-08', end:'2029-04-08', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2029-04-09', end:'2029-04-15', part:'full', label:'🐣 Paasvakantie week 2'},
    {start:'2029-08-05', end:'2029-08-05', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2029-08-06', end:'2029-08-19', part:'full', label:'☀️ Zomervakantie (aug week 1-2)'},
    {start:'2029-08-20', end:'2029-09-01', part:null,   label:'☀️ Zomervakantie bij papa'},
    {start:'2029-09-02', end:'2029-09-02', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2029-10-29', end:'2029-11-03', part:null,   label:'🍂 Herfstvakantie bij papa'},
    {start:'2029-11-04', end:'2029-11-04', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2029-12-23', end:'2029-12-23', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2029-12-24', end:'2029-12-24', part:'am',   label:'🎄 Kerstavond bij David'},
    {start:'2029-12-25', end:'2029-12-25', part:'full', label:'🎄 Kerstdag'},
    {start:'2029-12-26', end:'2029-12-30', part:'full', label:'🎄 Kerstvakantie week 1'},
    {start:'2029-12-31', end:'2030-01-05', part:null,   label:'🎄 Kerstvakantie week 2 bij papa'},
    {start:'2030-01-06', end:'2030-01-06', part:'pm',   label:'🔁 Wissel zo 17u30'},
    // --- 2030 (even) ---
    {start:'2030-03-04', end:'2030-03-09', part:null,   label:'💠 Krokusvakantie bij papa'},
    {start:'2030-03-10', end:'2030-03-10', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2030-04-08', end:'2030-04-14', part:'full', label:'🐣 Paasvakantie week 1'},
    {start:'2030-04-15', end:'2030-04-20', part:null,   label:'🐣 Paasvakantie week 2 bij papa'},
    {start:'2030-04-21', end:'2030-04-21', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2030-08-05', end:'2030-08-17', part:null,   label:'☀️ Zomervakantie bij papa'},
    {start:'2030-08-18', end:'2030-08-18', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2030-08-19', end:'2030-09-01', part:'full', label:'☀️ Zomervakantie (aug week 3-4)'},
    {start:'2030-10-27', end:'2030-10-27', part:'pm',   label:'🔁 Wissel zo 17u30'},
    // vanaf hier zijn de vakantiedata berekend (zie INFO_EVENTS in kindregeling/regeling.js)
    {start:'2030-10-28', end:'2030-11-03', part:'full', label:'🍂 Herfstvakantie'},
    {start:'2030-12-23', end:'2030-12-23', part:null,   label:'🎄 Kerstvakantie week 1 bij papa'},
    {start:'2030-12-24', end:'2030-12-24', part:null,   label:'🎄 Kerstavond bij David'},
    {start:'2030-12-25', end:'2030-12-25', part:'full', label:'🎄 Kerstdag'},
    {start:'2030-12-26', end:'2030-12-28', part:null,   label:'🎄 Kerstvakantie week 1 bij papa'},
    {start:'2030-12-29', end:'2030-12-29', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2030-12-30', end:'2031-01-05', part:'full', label:'🎄 Kerstvakantie week 2'},
    // --- 2031 (oneven) ---
    {start:'2031-02-24', end:'2031-03-02', part:'full', label:'💠 Krokusvakantie'},
    {start:'2031-04-07', end:'2031-04-12', part:null,   label:'🐣 Paasvakantie week 1 bij papa'},
    {start:'2031-04-13', end:'2031-04-13', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2031-04-14', end:'2031-04-20', part:'full', label:'🐣 Paasvakantie week 2'},
    {start:'2031-08-03', end:'2031-08-03', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2031-08-04', end:'2031-08-17', part:'full', label:'☀️ Zomervakantie (aug week 1-2)'},
    {start:'2031-08-18', end:'2031-08-30', part:null,   label:'☀️ Zomervakantie bij papa'},
    {start:'2031-08-31', end:'2031-08-31', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2031-10-27', end:'2031-11-01', part:null,   label:'🍂 Herfstvakantie bij papa'},
    {start:'2031-11-02', end:'2031-11-02', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2031-12-21', end:'2031-12-21', part:'pm',   label:'🔁 Wissel zo 17u30'},
    {start:'2031-12-22', end:'2031-12-23', part:'full', label:'🎄 Kerstvakantie week 1'},
    {start:'2031-12-24', end:'2031-12-24', part:'am',   label:'🎄 Kerstavond bij David'},
    {start:'2031-12-25', end:'2031-12-25', part:'full', label:'🎄 Kerstdag'},
    {start:'2031-12-26', end:'2031-12-28', part:'full', label:'🎄 Kerstvakantie week 1'},
    {start:'2031-12-29', end:'2032-01-03', part:null,   label:'🎄 Kerstvakantie week 2 bij papa'},
    {start:'2032-01-04', end:'2032-01-04', part:'pm',   label:'🔁 Wissel zo 17u30'},
  ],

  dayInfo(date){
    const iso = fmt(date);
    const ex = this.exceptions.find(e => iso >= e.start && iso <= e.end) || null;
    const base = this.base(date);
    const part = ex ? ex.part : base;
    return { part, afwijkend: ex ? ex.part !== base : false, label: ex ? (ex.label || '') : '' };
  },
};
