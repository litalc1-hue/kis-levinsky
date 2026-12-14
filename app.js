/* =====================================================================
   כיס לוינסקי נווה שאנן — app logic
   All visible text comes from lang/*.js (I18N[lang][key]).
   ===================================================================== */

/* ---------- Icons (line icons, 2px stroke) ---------- */
const P={
 home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
 calendar:'<rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
 palette:'<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.7-.8 1.7-1.7 0-.5-.2-.8-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H16a5 5 0 0 0 5-5C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7.5" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.5 3.3-5.5 6.5-5.5s5.9 2 6.5 5.5"/><path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18.5 14.8c1.7.8 2.8 2.6 3 5.2"/>',
 heart:'<path d="M12 20s-7.5-4.6-9.2-9.4C1.6 7.2 3.8 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.4 0 5.6 3.2 4.4 6.6C19.5 15.4 12 20 12 20z"/>',
 map:'<path d="M9 4 3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
 music:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
 mic:'<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3.5"/>',
 pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 back:'<path d="M15 5 8 12l7 7"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
 box:'<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/>',
 flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
 wind:'<path d="M3 9h11a3 3 0 1 0-3-3M3 15h15a3 3 0 1 1-3 3M3 12h7"/>',
 phone:'<path d="M5 3.5h3.5l2 5-2.5 1.5a11 11 0 0 0 6 6l1.5-2.5 5 2V19a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5.5a2 2 0 0 1 2-2z"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 bench:'<path d="M3 10h18M5 10V6h14v4M4 14h16M6 14v5M18 14v5"/>',
 upload:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
 kis:'<circle cx="12" cy="5" r="2.1"/><circle cx="5" cy="17" r="2.1"/><circle cx="19" cy="17" r="2.1"/><path d="M15 6.5a8 8 0 0 1 4.6 7M16 19.6a8 8 0 0 1-8 0M4.4 13.5A8 8 0 0 1 9 6.5"/>',
 slide:'<path d="M5 21V4h6v5c1 5 4 9 10 10.5M11 9v12M5 9h6M5 13h6M5 17h6"/>',
 brush:'<path d="M14.5 4.5 19.5 9.5 11 18l-5-5z"/><path d="M6 13c-2 0-3 1.5-3 3.5S2 20 2 20s4 .5 5.5-1 1.5-3-1.5-6z"/>',
 drum:'<ellipse cx="12" cy="7" rx="8" ry="3"/><path d="M4 7v9c0 1.7 3.6 3 8 3s8-1.3 8-3V7"/>',
 guitar:'<path d="m20 4-6 6"/><path d="M14 10a4 4 0 0 0-5.5.5c-1 1-.8 2-2.5 2.5S3 14 3 16.5 5 21 7.5 21s3-1.5 3.5-3 1.5-1.5 2.5-2.5A4 4 0 0 0 14 10z"/><circle cx="9" cy="15" r="1.3"/>',
 speaker:'<rect x="5" y="2.5" width="14" height="19" rx="3"/><circle cx="12" cy="14.5" r="3.5"/><circle cx="12" cy="7" r="1.3"/>',
 easel:'<path d="M4 4h16v10H4zM8 21l2.5-7M16 21l-2.5-7M12 2v2"/>',
 sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
 book:'<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5V4.5"/>',
 cross:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/>',
 hand:'<path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V10M10 9.5V4a1.5 1.5 0 0 1 3 0v6M13 9.5V5a1.5 1.5 0 0 1 3 0v6M16 10a1.5 1.5 0 0 1 3 0v4a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-2.7L3.5 14a1.5 1.5 0 0 1 2.4-1.8L7 13.5"/>',
 scale:'<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
 building:'<path d="M4 21V5l8-3 8 3v16M9 21v-4h6v4M8 8h2M14 8h2M8 12h2M14 12h2"/>',
 siren:'<path d="M6 18v-6a6 6 0 0 1 12 0v6M4 18h16v3H4zM12 2v2M4.2 5.2l1.4 1.4M19.8 5.2l-1.4 1.4"/>',
 walk:'<circle cx="13" cy="4" r="1.8"/><path d="m8.5 21 2.8-6-.6-5.5L14 8l1.5 3.5 3 1M10.8 9.5 8 12v3M11.3 15l3.2 2 1.3 4"/>',
 external:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
};
const DIR_ICONS=['back','arrow'];
function ic(n,cls=''){return `<svg class="ic ${cls} ${DIR_ICONS.includes(n)?'ic-dir':''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${P[n]}</svg>`}
function flower(size,color,petals=8){let d='';const r1=size/2,r2=size*.36,c=size/2,n=petals*2;for(let i=0;i<=n;i++){const a=Math.PI*2*i/n-Math.PI/2,r=i%2?r2:r1;d+=(i?'L':'M')+(c+r*Math.cos(a)).toFixed(1)+' '+(c+r*Math.sin(a)).toFixed(1)}return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><path d="${d}Z" fill="${color}"/></svg>`}

/* ---------- Languages ---------- */
const LANGS=[ // code, native name, English name, direction, Intl locale
 ['he','עברית','Hebrew','rtl','he'],
 ['en','English','English','ltr','en'],
 ['ar','العربية','Arabic','rtl','ar-u-nu-latn'],
 ['ti','ትግርኛ','Tigrinya','ltr','ti'],
 ['am','አማርኛ','Amharic','ltr','am'],
 ['tl','Tagalog','Filipino','ltr','fil'],
 ['th','ไทย','Thai','ltr','th-u-ca-gregory'],
 ['hi','हिन्दी','Hindi','ltr','hi'],
 ['ru','Русский','Russian','ltr','ru'],
 ['es','Español','Spanish','ltr','es']
];
const langInfo=c=>LANGS.find(l=>l[0]===c)||LANGS[0];

/* ---------- Content (text lives in lang files; only data here) ---------- */
const MURALS=[
 {id:'knowhope',zone:'garden',artist:'KNOW HOPE',title:'WE ARE A BEACON',addr:{he:'לוינסקי 95 · קיר מקלט הספרייה',en:'95 Levinsky St · library shelter'}},
 {id:'delos',zone:'garden',artist:'DELOS · דלוס',addr:{he:'לוינסקי 95 · פאות המקלט',en:'95 Levinsky St · shelter sides'}},
 {id:'picnic',zone:'garden',artist:'Stefa Aifo & Antonia Lev',artistHe:'סטפה אייפו & אנטוניה לב',addr:{he:'לוינסקי 95 · מקלט לוינסקי',en:'95 Levinsky St · Levinsky shelter'}},
 {id:'tishbi',zone:'garden',artist:'Niv Tishbi',artistHe:'ניב תשבי',addr:{he:'לוינסקי 95 · בתוך הגינה',en:'95 Levinsky St · inside the garden'}},
 {id:'tant',zone:'streets',artist:'TANT (Broken Fingaz)',addr:{he:'הגדוד העברי 43 · אשכול גני הילדים',en:'43 HaGdud HaIvri St · kindergartens'}},
 {id:'spitzer',zone:'streets',artist:'Hila Spitzer',artistHe:'הילה שפיצר',addr:{he:'מטלון 79 · פינת הר ציון',en:'79 Matalon St · corner Har Zion'}},
 {id:'sugarminkx',zone:'streets',artist:'SUGAR MINKX',addr:{he:'וולפסון 72 · פינת שד׳ הר ציון',en:'72 Wolfson St · corner Har Zion Blvd'}},
 {id:'mor',zone:'streets',artist:'Alin Mor',artistHe:'אלין מור',addr:{he:'וולפסון 48',en:'48 Wolfson St'}},
 {id:'greenwald',zone:'streets',artist:'Ariel Gil Greenwald',artistHe:'אריאל גיל גרינוולד',addr:{he:'הקונגרס 30',en:'30 HaCongress St'}}
];
const CATS=['all','music','dance','art','kids','holiday','community'];
const EVENTS=[ // every = repeats after N days; the date moves forward by itself
 {id:'hanukkah',date:'2026-12-14',time:'17:00–18:30',place:'amphi',cat:'holiday',color:'lilac',culture:'il',icon:'sparkle'},
 {id:'drums',date:'2026-12-15',every:7,time:'17:00–18:30',place:'amphi',cat:'music',color:'orange',culture:'africa',icon:'drum'},
 {id:'bollywood',date:'2026-12-16',every:7,time:'18:00–19:00',place:'amphi',cat:'dance',color:'butter',culture:'in',icon:'music'},
 {id:'lang',date:'2026-12-17',every:7,time:'19:00–20:30',place:'art',cat:'community',color:'lilac',culture:'all',icon:'chat'},
 {id:'graff',date:'2026-12-18',every:14,time:'11:00–13:00',place:'art',cat:'art',color:'blush',culture:'all',icon:'brush'},
 {id:'coffee',date:'2026-12-18',every:14,time:'16:00–17:30',place:'art',cat:'community',color:'sage',culture:'er',icon:'users'},
 {id:'karaoke',date:'2026-12-19',every:14,time:'18:00–20:00',place:'amphi',cat:'music',color:'butter',culture:'ph',icon:'mic'},
 {id:'kids',date:'2026-12-20',every:7,time:'10:00–12:00',place:'art',cat:'kids',color:'butter',culture:'all',icon:'palette'},
 {id:'jam',date:'2026-12-20',every:14,time:'18:30–20:00',place:'amphi',cat:'music',color:'lilac',culture:'all',icon:'guitar'},
 {id:'paint',date:'2026-12-21',every:7,time:'16:30–18:30',place:'art',cat:'art',color:'sage',culture:'all',icon:'easel'},
 {id:'christmas',date:'2026-12-24',time:'18:30–20:00',place:'amphi',cat:'holiday',color:'blush',culture:'choirs',icon:'music'},
 {id:'genna',date:'2027-01-07',time:'17:00–19:00',place:'amphi',cat:'holiday',color:'sage',culture:'choirs',icon:'sparkle'}
];
const isoOf=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
{const today=isoOf(new Date());EVENTS.forEach(e=>{while(e.every&&e.date<today)e.date=isoOf(addDays(e.date+'T12:00:00',e.every))});EVENTS.sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))}
const EQUIP=[
 {id:'drums',icon:'drum',color:'orange-s',free:true},
 {id:'guitar',icon:'guitar',color:'butter-s',free:true},
 {id:'speaker',icon:'speaker',color:'lilac-s',free:false},
 {id:'easel',icon:'easel',color:'sage-s',free:true},
 {id:'paints',icon:'palette',color:'blush-s',free:true}
];
let SONGS=[
 {c:'ph',k:'song_ph',by:'Maria',color:'butter-s'},
 {c:'er',k:'song_er',by:'Yonas',color:'sage-s'},
 {c:'th',k:'song_th',by:'Somchai',color:'orange-s'},
 {c:'ns',k:'song_ns',by:'Rachel',color:'lilac-s'}
];
/* Real neighborhood services — verified December 2026 (see README in reply) */
const HOOD_CATS=['all','orgs','health','aid','support','kids','emergency'];
const SERVICES=[
 {id:'kupot',cat:'health',icon:'cross',color:'blush',
  phones:[['Clalit · כללית','*2700','https://www.clalit.co.il'],['Maccabi · מכבי','*3555','https://www.maccabi4u.co.il'],['Meuhedet · מאוחדת','*3833','https://www.meuhedet.co.il'],['Leumit · לאומית','*507','https://www.leumit.co.il']]},
 {id:'terem',cat:'health',icon:'cross',color:'blush',addrKey:'sv_terem_a',map:'Tel Aviv Central Bus Station',hoursKey:'sv_terem_h',phone:'073-2255390'},
 {id:'phr',cat:'health',icon:'heart',color:'blush',addr:{he:'ברוך ספיר 4, תל אביב־יפו',en:'4 Baruch Sapir St, Tel Aviv-Yafo'},map:'Baruch Sapir 4, Tel Aviv-Yafo',hoursKey:'sv_phr_h',phone:'03-5133120',web:'https://www.phr.org.il'},
 {id:'mesila',cat:'aid',icon:'hand',color:'butter',addr:{he:'וולפסון 66, תל אביב־יפו',en:'66 Wolfson St, Tel Aviv-Yafo'},map:'Wolfson 66, Tel Aviv',sched:[[[0],'15:00–18:00'],[[3],'09:00–12:00']],phone:'03-7248238',web:'https://tel-aviv.gov.il/en/Live/Community/Pages/RefugeesandMigrantWorkersMesila.aspx'},
 {id:'kav',cat:'aid',icon:'scale',color:'butter',hoursKey:'byPhone',phone:'03-6883766',web:'https://www.kavlaoved.org.il'},
 {id:'106',cat:'aid',icon:'building',color:'butter',hoursKey:'allDay',phone:'106'},
 {id:'lib',cat:'kids',icon:'book',color:'sage',addrKey:'sv_lib_a',map:'התחנה המרכזית החדשה תל אביב',hoursKey:'sv_lib_h'},
 {id:'eran',cat:'support',icon:'chat',color:'lilac',hoursKey:'allDay',phone:'1201'}
];

/* Garden library: closed for over a year; its activity moved to the Central Bus Station (email from the library, 14 Dec 2026). */
/* Organizations already active around the garden. Phones, addresses and hours: contact panels on the official pages, December 2026.
   ll = coordinates (OpenStreetMap). Dror and CEC: position and role follow the students' own survey map (no official address was found). */
const LIB='https://www.thegardenlibrary.com/',TLV='https://www.tel-aviv.gov.il/Residents/';
const ORGS=[
 {id:'lib',icon:'book',color:'sage',ll:[32.05768,34.77838],shut:'cec',tKey:'sv_lib_t',addrKey:'gardenName',mail:'arteam.gl@gmail.com',web:LIB,vol:LIB+'copy-of-%D7%9C%D7%AA%D7%A8%D7%95%D7%9E%D7%94'},
 {id:'hagra',icon:'palette',color:'orange',ll:[32.05930,34.78180],addr:{he:'הגר״א 28, תל אביב־יפו',en:'28 HaGra St, Tel Aviv-Yafo'},map:'HaGra 28, Tel Aviv',sched:[[[0,1,2,3,4],'09:00–21:00']],phone:'03-7242942',web:TLV+'CommunityAndSports/Pages/Agra.aspx'},
 {id:'mesila',icon:'hand',color:'butter',ll:[32.05685,34.77574],tKey:'sv_mesila_t',dKey:'sv_mesila_d',addr:{he:'וולפסון 66, תל אביב־יפו',en:'66 Wolfson St, Tel Aviv-Yafo'},map:'Wolfson 66, Tel Aviv',sched:[[[0],'15:00–18:00'],[[3],'09:00–12:00']],phone:'03-7248238',web:TLV+'HealthAndSocial/Pages/Mesila.aspx'},
 {id:'haratzif',icon:'sparkle',color:'lilac',ll:[32.06090,34.77863],addr:{he:'הגליל 6, תל אביב־יפו',en:'6 HaGalil St, Tel Aviv-Yafo'},map:'HaGalil 6, Tel Aviv',phone:'03-6725215',web:'https://www.tel-aviv.gov.il/Business/BusinessLicense/Pages/Haratzif.aspx'},
 {id:'shapira',icon:'users',color:'orange',ll:[32.05029,34.78091],addr:{he:'ישראל מסלנט 27, תל אביב־יפו',en:'27 Israel MiSalant St, Tel Aviv-Yafo'},map:'ישראל מסלנט 27, תל אביב',sched:[[[0,1,2,3,4],'12:00–19:00']],phone:'03-7249299',web:TLV+'CommunityAndSports/Pages/Shapira.aspx'},
 {id:'dror',icon:'heart',color:'blush',ll:[32.06098,34.77838],addrKey:'or_dror_a',map:'32.06098,34.77838'},
 {id:'cec',icon:'chat',color:'lilac',ll:[32.05625,34.77963],addrKey:'or_cec_a',map:'התחנה המרכזית החדשה תל אביב',mail:'arteam.gl@gmail.com',web:LIB+'copy-of-%D7%9E%D7%A8%D7%9B%D7%96-%D7%99%D7%9C%D7%93%D7%99%D7%9D-%D7%95%D7%A0%D7%95%D7%A2%D7%A8'}
];
/* The health pocket itself: five areas, placed as on slide 28 of the students' proposal (aligned to the map by the kindergartens and the shelter). */
const KIS={id:'kis',kis:true,icon:'kis',ll:[32.05790,34.77862],map:'גינת לוינסקי תל אביב'};
const ZONES=[
 {id:'z_art',icon:'brush',ll:[32.05776,34.77822],go:'art'},
 {id:'z_anchor',icon:'hand',ll:[32.05780,34.77862],go:'hood/support',poly:[[32.057819,34.778561],[32.057839,34.778621],[32.057775,34.778668],[32.057754,34.778611]]},
 {id:'z_play',icon:'slide',ll:[32.05796,34.77852],go:'event/kids'},
 {id:'z_music',icon:'guitar',ll:[32.05806,34.77873],go:'community/stage',poly:[[32.058081,34.778682],[32.05806,34.778774],[32.058024,34.778769],[32.05804,34.778681]]},
 {id:'z_meet',icon:'users',ll:[32.05797,34.77888],go:'event/coffee'}
].map(z=>({...z,kis:true}));
const PLACES=[...ORGS,KIS,...ZONES];
/* Anchor people: invented examples. sh = weekly shifts [[days 0=Sunday], hours] */
const PEOPLE=[
 {id:'miriam',n:'anchorName',d:'ap1D',color:'butter',langs:['he','en','am'],sh:[[[0,2,4],'16:00–20:00']]},
 {id:'daniel',n:'apN2',d:'ap2D',color:'lilac',langs:['ti','ar','en'],sh:[[[1,3],'16:00–20:00']]},
 {id:'grace',n:'apN3',d:'ap3D',color:'sage',langs:['tl','en','es'],sh:[[[5],'10:00–14:00'],[[6],'17:00–20:00']]}
];
/* Language-exchange neighbors: invented demo nicknames [nickname, teaches, wants to learn] */
const SWAPS=[
 ['Selam','ti','he'],['Noa','he','ti'],['Yossi','he','ar'],['Amir','ar','he'],['Grace','tl','he'],['Dafna','he','tl'],
 ['Nok','th','he'],['Tomer','he','th'],['Asha','hi','he'],['Michal','he','hi'],['Hana','am','he'],['Roni','he','am'],
 ['Irina','ru','he'],['Gil','he','ru'],['Lucía','es','he'],['Maya','he','es'],['David','en','he'],['Shira','he','en'],
 ['Jun','tl','en'],['Samuel','en','ti'],['Musa','ar','en'],['Ploy','th','en'],['Ravi','hi','en'],['Abebe','am','en'],['Oleg','ru','en'],['Carlos','es','en'],['Filmon','ti','en']
];

/* ---------- State ---------- */
const store={get(k,d){try{const v=localStorage.getItem('kis_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('kis_'+k,JSON.stringify(v))}catch(e){}}};
let uiLang=store.get('uiLang',null);
let pendingLang='he';
/* ?lang=xx opens the app directly in that language (used for screenshots / demos) */
try{const q=new URLSearchParams(location.search).get('lang');if(q&&I18N[q])uiLang=q}catch(e){}
let rsvp=new Set(store.get('rsvp',['drums','coffee']));
let requested=new Set(store.get('req',[]));
let evFilter='all', comTab='lang', hoodFilter='all', orgSel=null;
let lgTeach=store.get('lgTeach',null), lgLearn=store.get('lgLearn',null), meets=new Set(store.get('meets',[]));
const cur=()=>uiLang||pendingLang;
function t(k,x){const v=(I18N[cur()]&&I18N[cur()][k])??I18N.en[k]??I18N.he[k]??k;return x===undefined?v:v.replace('{x}',x)}
const isHe=()=>cur()==='he';
/* keep time ranges (08:00–20:00) left-to-right inside RTL text */
const tm=s=>String(s).replace(/\d{1,2}:\d{2}(?:\s*[–-]\s*\d{1,2}:\d{2})?/g,m=>'<bdi dir="ltr">'+m+'</bdi>');
const addrOf=o=>isHe()?o.he:o.en;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const artistOf=m=>isHe()&&m.artistHe?m.artistHe:m.artist;
const muTitle=m=>m.title||t('mu_'+m.id+'_t');

const $dev=document.getElementById('device'),$screen=document.getElementById('screen'),$nav=document.getElementById('nav'),$toast=document.getElementById('toast');
function toast(msg){$toast.innerHTML=ic('check')+'<span>'+esc(msg)+'</span>';$toast.classList.add('show');clearTimeout(toast._t);toast._t=setTimeout(()=>$toast.classList.remove('show'),2600)}
function applyDir(){const L=langInfo(cur());$dev.lang=L[0];$dev.dir=L[3];$nav.setAttribute('aria-label',t('mainNav'));document.title=t('appName')+' · '+t('slogan1').replace(/[–-]\s*$/,'').trim()+' – '+t('slogan2')}

/* ---------- Dates via Intl (localised day / month names) ---------- */
function locale(){const l=langInfo(cur())[4];try{return Intl.DateTimeFormat.supportedLocalesOf([l]).length?l:'en'}catch(e){return 'en'}}
/* browsers have no Tigrinya calendar names, so they are written here */
const TI_D=['ሰንበት','ሰኑይ','ሰሉስ','ረቡዕ','ሓሙስ','ዓርቢ','ቀዳም'],TI_M=['ጥሪ','ለካቲት','መጋቢት','ሚያዝያ','ግንቦት','ሰነ','ሓምለ','ነሓሰ','መስከረም','ጥቅምቲ','ሕዳር','ታሕሳስ'];
function dparts(iso){const d=new Date(iso+'T12:00:00'),loc=locale();
 if(cur()==='ti')return{day:String(d.getDate()),mon:TI_M[d.getMonth()],dow:TI_D[d.getDay()]};
 const g=o=>new Intl.DateTimeFormat(loc,o).format(d);
 return {day:g({day:'numeric'}),mon:g({month:'short'}),dow:g({weekday:'short'})}}
function upcoming(){const now=new Date();now.setHours(0,0,0,0);const up=EVENTS.filter(e=>new Date(e.date+'T23:59:00')>=now);return up.length?up:EVENTS}

/* ---------- Shifts and opening hours ---------- */
const dayName=n=>cur()==='ti'?TI_D[n]:new Intl.DateTimeFormat(locale(),{weekday:'short'}).format(new Date(2026,11,6+n)); // 6 Dec 2026 = Sunday
const mins=s=>{const[a,b]=s.split(':');return a*60+ +b};
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const onNow=(iso,time)=>{const[a,b]=time.split('–').map(mins),n=nowMin();return iso===isoOf(new Date())&&n>=a&&n<b};
const ended=e=>e.date===isoOf(new Date())&&nowMin()>=mins(e.time.split('–')[1]);
const schedTxt=s=>s.map(([d,h])=>`${d.length>3?dayName(d[0])+'–'+dayName(d[d.length-1]):d.map(dayName).join(', ')} <bdi dir="ltr">${h}</bdi>`).join(' · ');
function onShift(){ // who is in the garden now, or whose shift is next
 const now=nowMin(),wd=new Date().getDay();
 for(let i=0;i<8;i++){const dow=(wd+i)%7;for(const p of PEOPLE)for(const[ds,h]of p.sh){if(!ds.includes(dow))continue;const[a,b]=h.split('–');
  if(i===0&&now>=mins(b))continue;return{p,dow,from:a,now:i===0&&now>=mins(a)}}}
}

/* ---------- Router ---------- */
const TABS=['home','events','art','community','hood'];
const go=h=>{location.hash=h};
window.addEventListener('hashchange',render);
function route(){const h=location.hash.slice(1);if(!uiLang)return['welcome'];if(!h)return['home'];return h.split('/')}
function topbar(title,{back=true}={}){return `<div class="topbar">${back?`<button class="iconbtn" data-back aria-label="${t('back')}">${ic('back')}</button>`:'<span></span>'}<span class="title">${title||''}</span><span style="width:48px"></span></div>`}
/* the students' logo (slide 25 of their deck): the full logo, and the three figures alone */
const MARK='<img class="mark" src="images/logo-mark.png" alt="" width="256" height="256">';
const logo=c=>`<img class="logo ${c}" src="images/logo.png" alt="${esc(t('appName'))}" width="720" height="679">`;
const slogan=()=>`${t('slogan1').replace(/\s*[–-]\s*$/,'').trim()} – ${t('slogan2')}`;
const brandName=()=>isHe()?'':`<p class="eyebrow">${t('appName')}</p>`; // the logo itself is in Hebrew
function head(){return `<div class="topbar"><p class="eyebrow brand">${MARK}<span>${t('appName')}</span></p><button class="iconbtn" data-go="welcome-lang" aria-label="${t('changeLang')}">${ic('globe')}</button></div>`}
function renderNav(active){
 if(!active){$nav.style.display='none';return}
 $nav.style.display='';
 const icons={home:'home',events:'calendar',art:'palette',community:'users',hood:'map'};
 $nav.innerHTML=TABS.map(k=>`<button data-go="${k}" ${k===active?'aria-current="page"':''}>${ic(icons[k])}<span>${t('nav_'+k)}</span></button>`).join('');
}
function render(){
 applyDir();
 const [r,arg]=route();let html='',tab=null;
 switch(r){
  case 'welcome':html=vWelcome();break;
  case 'events':html=vEvents();tab='events';break;
  case 'event':html=vEvent(arg);tab='events';break;
  case 'art':html=vArt();tab='art';break;
  case 'mural':html=vMural(arg);tab='art';break;
  case 'join':html=vJoin();tab='art';break;
  case 'joined':html=vJoined();tab='art';break;
  case 'community':if(arg)comTab=arg;html=vCommunity();tab='community';break;
  case 'hood':hoodFilter=arg||'all';html=vHood();tab='hood';break;
  default:html=vHome();tab='home';
 }
 $screen.className='screen'+(tab?'':' noNav');
 $screen.innerHTML=`<div class="fade">${html}</div>`;
 $screen.scrollTop=0;renderNav(tab);stopBreath();initMap();
 if(render._n++)$screen.focus({preventScroll:true});
}
render._n=0;

/* ---------- Views ---------- */
function vWelcome(){
 return `<div class="welcome">
  <div class="hero" aria-hidden="true">
   <div class="b blob1 bg-lilac" style="width:190px;height:170px;inset-inline-start:-14px;top:10px;font-size:15px">שלום · Hello<br>ሰላም · Salamat</div>
   <div class="b blob2 bg-butter" style="width:150px;height:150px;inset-inline-end:10px;top:0;font-size:15px">สวัสดี<br>नमस्ते</div>
   <div class="b blob3 bg-sage" style="width:180px;height:120px;inset-inline-end:60px;top:150px;font-size:15px">مرحبا · Привет<br>Hola</div>
   <div class="flower" style="inset-inline-start:24px;top:186px">${flower(64,'#F0A265',9)}</div>
  </div>
  <h1 class="wl">${logo('big')}</h1>
   <div style="text-align:center">${brandName()}<p class="small muted">${slogan()}</p></div>
  <p class="muted" style="margin-top:10px">${t('welcomeLead')}</p>
  <h2 class="h3 section" id="langq">${t('chooseLang')}</h2>
  <div class="lang-grid" role="group" aria-labelledby="langq">
   ${LANGS.map(([c,n,en,dir])=>`<button class="lang" data-lang="${c}" aria-pressed="${c===pendingLang}" lang="${c}" dir="${dir}"><b>${n}</b><span lang="en">${en}</span></button>`).join('')}
  </div>
  <button class="btn btn-dark btn-block" style="margin-top:20px" data-start>${t('start')} ${ic('arrow')}</button>
  <p class="muted small" style="text-align:center;margin-top:10px">${t('noSignup')}</p>
 </div>`;
}

function vHome(){
 const ev=upcoming(),next=ev.find(e=>!ended(e))||ev[0],np=dparts(next.date),active=onNow(next.date,next.time),ap=onShift();
 const tiles=[['community/lang','chat','butter','iwLang'],['events','calendar','sage','iwJoin'],['join','brush','orange','iwMake'],['community/stage','mic','lilac','iwStage'],['hood/orgs','hand','blush','iwGive'],['hood/support','bench','sage','iwTalk']];
 return `<div class="home-top">${logo('')}<button class="iconbtn" data-go="welcome-lang" aria-label="${t('changeLang')}">${ic('globe')}</button></div>
  ${brandName()}<h1 class="h2">${t('hello')}</h1><p class="small muted">${slogan()}</p>
 <section class="now section" aria-labelledby="nowT">
  <div class="flower" style="inset-inline-end:-26px;top:-26px;opacity:.9">${flower(110,'#F5E2A0',10)}</div>
  <div class="row" style="position:relative;z-index:1"><span class="dot ${active?'':'off'}" aria-hidden="true"></span><h2 id="nowT" class="small" style="font-weight:600">${t('gardenNow')} · ${active?t('activeNow'):t('nextUp')}</h2></div>
  <button class="tap" data-go="event/${next.id}" style="margin-top:10px">
   <p class="h2" style="max-width:85%">${esc(t('ev_'+next.id+'_t'))}</p>
   <p class="muted small" style="margin-top:4px">${np.dow} ${np.day} ${np.mon} · <span dir="ltr">${next.time}</span> · ${t('place_'+next.place)}</p>
  </button>
  <button class="tap anchor" data-go="hood/support"><span class="avatar bg-${ap.p.color}" aria-hidden="true">${t(ap.p.n)[0]}</span><span style="flex:1"><b>${t(ap.p.n)}</b><span class="small muted" style="display:block">${ap.now?t('apNow'):`${t('apNext')}: ${dayName(ap.dow)} <bdi dir="ltr">${ap.from}</bdi>`}</span></span>${ic('arrow','sm')}</button>
 </section>
 <section class="section" aria-labelledby="iwT">
  <h2 id="iwT" class="h2">${t('iwT')}</h2>
  <div class="tiles" style="margin-top:10px">
   ${tiles.map(([h,i,c,k])=>`<button class="tap tile bg-${c}" data-go="${h}"><span class="ic-wrap">${ic(i)}</span><span class="go"><span class="h3">${t(k)}</span>${ic('arrow','sm')}</span></button>`).join('')}
  </div>
  <button class="tap help-row" data-go="hood/health">${ic('cross')}<span class="h3">${t('iwHelp')}</span>${ic('arrow','sm')}</button>
 </section>
 <section class="section" aria-labelledby="upT">
  <div class="row between"><h2 id="upT" class="h2">${t('comingUp')}</h2><a href="#events" class="pill" style="background:var(--paper);text-decoration:none;min-height:44px;padding-inline:16px">${t('seeAll')} ${ic('arrow','sm')}</a></div>
  <div class="hscroll" style="margin-top:10px">
   ${ev.slice(0,5).map(e=>{const p=dparts(e.date);return `<button class="tap mini-ev bg-${e.color}" data-go="event/${e.id}">
    <div class="row between"><div class="datebadge blob${(parseInt(e.date.slice(-2))%3)+1}"><span>${p.day}<small>${p.mon}</small></span></div>${rsvp.has(e.id)?`<span class="rsvp-tag">${t('youreGoing')}</span>`:''}</div>
    <div><p class="h3">${esc(t('ev_'+e.id+'_t'))}</p><p class="small" style="margin-top:2px"><span dir="ltr">${e.time.split('–')[0]}</span> · ${t('place_'+e.place)}</p></div></button>`}).join('')}
  </div>
 </section>
 ${footNote()}`;
}
function footNote(){return `<p class="demo-note">${t('demoNote')}${t('transNote')?'<br>'+t('transNote'):''}</p>`}

function vEvents(){
 const list=upcoming().filter(e=>evFilter==='all'||e.cat===evFilter),top=upcoming().slice(0,3);
 const pos=[['inset-inline-start:8px;top:10px;width:200px;height:150px','blob1','rotate(-6deg)'],['inset-inline-end:6px;top:0;width:170px;height:170px','blob2','rotate(5deg)'],['inset-inline-start:140px;top:118px;width:180px;height:82px','blob3','rotate(-2deg)']];
 return `${head()}
 <h1 class="h1">${t('evTitle1')}<br><em>${t('evTitle2')}</em></h1>
 <p class="muted" style="margin-top:6px">${t('evLead')}</p>
 <div class="ev-hero" aria-hidden="true">
  ${top.map((e,i)=>{const p=dparts(e.date);return `<div class="b ${pos[i][1]} bg-${e.color}" style="${pos[i][0]};transform:${pos[i][2]}"><span style="font-size:${i===2?14:16}px">${esc(t('ev_'+e.id+'_t'))}</span><span style="font-size:12px;font-weight:500;margin-top:4px">${p.day} ${p.mon}</span></div>`}).join('')}
 </div>
 <div class="chips section" role="group" aria-label="${t('filterBy')}">
  ${CATS.filter(k=>k==='all'||upcoming().some(e=>e.cat===k)).map(k=>`<button class="chip" data-filter="${k}" aria-pressed="${k===evFilter}">${t('cat_'+k)}</button>`).join('')}
 </div>
 <div class="stack" style="margin-top:8px">
  ${list.map(e=>{const p=dparts(e.date);return `<button class="tap ev-card bg-${e.color}-s" data-go="event/${e.id}">
   <div class="datebadge blob${(parseInt(e.date.slice(-2))%3)+1} bg-${e.color}"><span>${p.day}<small>${p.mon}</small></span></div>
   <div style="flex:1;min-width:0"><p class="h3">${esc(t('ev_'+e.id+'_t'))}</p>
    <p class="meta"><span>${ic('clock','sm')}${p.dow} · <span dir="ltr">${e.time}</span></span><span>${ic('pin','sm')}${t('place_'+e.place)}</span></p></div>
   ${rsvp.has(e.id)?`<span class="rsvp-tag">${t('youreGoing')}</span>`:ic('arrow','sm')}</button>`}).join('')||'<p class="muted">—</p>'}
 </div>
 ${footNote()}`;
}

function vEvent(id){
 const e=EVENTS.find(x=>x.id===id)||EVENTS[0],p=dparts(e.date),on=rsvp.has(e.id);
 const busy=[2,4,7,9,8,5,2],hours=['15','16','17','18','19','20','21'],startH=parseInt(e.time,10);
 const wa='https://wa.me/?text='+encodeURIComponent(`${t('ev_'+e.id+'_t')} · ${p.day} ${p.mon} ${e.time} · ${t('place_'+e.place)}, ${t('gardenName')}`);
 return `${topbar(t('nav_events'))}
 <section class="detail-hero bg-${e.color}">
  <div class="flower" style="inset-inline-end:-20px;bottom:-30px;opacity:.85">${flower(120,'#FFFDF4',8)}</div>
  <span class="pill">${ic(e.icon,'sm')} ${t('cat_'+e.cat)}</span>
  <h1 class="h1" style="margin-top:12px;font-size:30px">${esc(t('ev_'+e.id+'_t'))}</h1>
  <div class="facts">
   <div class="fact"><p class="k">${ic('calendar','sm')}${t('when')}</p><p class="v">${p.dow} ${p.day} ${p.mon}</p><p class="small" dir="ltr" style="text-align:start">${e.time}</p></div>
   <div class="fact"><p class="k">${ic('pin','sm')}${t('where')}</p><p class="v">${t('place_'+e.place)}</p><p class="small">${t('gardenName')}</p></div>
  </div>
 </section>
 <p class="section" style="font-size:17px">${esc(t('ev_'+e.id+'_d'))}</p>
 <p class="muted small" style="margin-top:8px">${t('onStage')}: <b style="color:var(--ink)">${t('c_'+e.culture)}</b></p>
 <div class="stack section">
  <button class="btn btn-dark btn-block" data-rsvp="${e.id}" aria-pressed="${on}">${on?ic('check')+t('goingOn'):ic('plus')+t('going')}</button>
  <a class="btn btn-light btn-block" href="${wa}" target="_blank" rel="noopener">${ic('share')} ${t('shareWa')}</a>
 </div>
 <section class="chart section" aria-labelledby="busyT">
  <div class="row between"><h2 id="busyT" class="h3">${t('busy')}</h2><span class="small muted">${t('busyS')}</span></div>
  <div class="bars" role="img" aria-label="${t('busy')}: ${hours.map((h,i)=>h+':00 '+busy[i]*10+'%').join(', ')}">
   ${busy.map((v,i)=>`<div class="${+hours[i]===startH?'hi':''}" style="height:${v*11}%"></div>`).join('')}
  </div>
  <div class="bars-l" aria-hidden="true">${hours.map(h=>`<span>${h}</span>`).join('')}</div>
 </section>`;
}

function vArt(){
 const card=(m,wide)=>`<button class="tap mural ${wide?'wide':''}" data-go="mural/${m.id}">
   <div class="ph"><img src="images/murals/${m.id}.jpg" alt="${esc(muTitle(m))} – ${esc(artistOf(m))}" loading="lazy"></div>
   <div class="cap"><b>${esc(artistOf(m))}</b><span>${ic('pin','sm')}${esc(addrOf(m.addr).split('·')[0])}</span></div></button>`;
 const g=MURALS.filter(m=>m.zone==='garden'),s=MURALS.filter(m=>m.zone==='streets');
 return `${head()}
 <section class="art-hero">
  <div class="flower" style="inset-inline-end:-18px;top:-18px">${flower(96,'#FFFDF4',9)}</div>
  <h1 class="h1">${t('artTitle1')}<br><span style="color:var(--plum-night)">${t('artTitle2')}</span></h1>
  <p style="margin-top:8px;max-width:92%">${t('artLead')}</p>
 </section>
 <section class="cta-wall section">
  <div class="flower" style="inset-inline-end:-24px;bottom:-30px;opacity:.9">${flower(110,'#A9679D',8)}</div>
  <p class="h2">${t('wallCtaT')}</p>
  <p class="muted" style="margin-top:6px;max-width:85%">${t('wallCtaS')}</p>
  <button class="btn btn-light" style="margin-top:14px" data-go="join">${ic('brush')} ${t('wallCta')}</button>
 </section>
 <h2 class="h2 section">${t('zGarden')}</h2>
 <div class="mural-grid" style="margin-top:10px">${g.map((m,i)=>card(m,i===0)).join('')}</div>
 <h2 class="h2 section">${t('zStreets')}</h2>
 <div class="mural-grid" style="margin-top:10px">${s.map((m,i)=>card(m,i===0)).join('')}</div>
 <p class="credit section">${t('artSource')}</p>`;
}

function vMural(id){
 const m=MURALS.find(x=>x.id===id)||MURALS[0];
 const maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(m.addr.en.split('·')[0]+', Tel Aviv');
 return `${topbar(t('nav_art'))}
 <figure class="photo-lg"><img src="images/murals/${m.id}.jpg" alt="${esc(muTitle(m))} – ${esc(artistOf(m))}"></figure>
 <p class="credit">${t('photoCredit')}</p>
 <p class="eyebrow section">${esc(artistOf(m))}</p>
 <h1 class="h1" style="font-size:30px">${esc(muTitle(m))}</h1>
 <p class="row muted" style="margin-top:6px">${ic('pin','sm')} ${esc(addrOf(m.addr))}</p>
 <p class="section" style="font-size:17px">${esc(t('mu_'+m.id+'_d'))}</p>
 <div class="stack section">
  <a class="btn btn-light btn-block" href="${maps}" target="_blank" rel="noopener">${ic('pin')} ${t('directions')}</a>
  <button class="btn btn-dark btn-block" data-go="join">${ic('brush')} ${t('wallCtaT')}</button>
 </div>`;
}

function vJoin(){
 const days=[0,1,2,3,4,5].map(dayName);
 const opt=(name,val,label,type='radio')=>`<label class="chip" style="cursor:pointer"><input class="sr" type="${type}" name="${name}" value="${val}">${label}</label>`;
 return `${topbar(t('nav_art'))}
 <section class="card bg-orange" style="border-radius:var(--r-xl)">
  <div class="flower" style="inset-inline-end:-16px;top:-16px">${flower(80,'#FFFDF4',9)}</div>
  <h1 class="h1" style="font-size:28px;max-width:80%">${t('formTitle')}</h1>
  <p style="margin-top:6px">${t('formLead')}</p>
 </section>
 <form id="joinForm" class="stack section" novalidate>
  <div class="field" id="f-name"><label class="lbl" for="name">${t('fName')}</label>
   <input class="input" id="name" name="name" autocomplete="nickname" aria-describedby="name-h name-e">
   <p class="hint" id="name-h">${t('fNameHint')}</p><p class="err" id="name-e">${t('fNameErr')}</p></div>
  <fieldset class="field"><legend class="lbl">${t('fWho')}</legend>
   <div class="opt-grid">${opt('who','solo',t('solo'))}${opt('who','family',t('family'))}${opt('who','group',t('group'))}</div></fieldset>
  <fieldset class="field" id="f-day"><legend class="lbl">${t('fDay')}</legend>
   <div class="opt-grid">${days.map((d,i)=>opt('day',i,d,'checkbox')).join('')}</div><p class="err">${t('fDayErr')}</p></fieldset>
  <div class="field"><label class="lbl" for="idea">${t('fIdea')}</label>
   <textarea class="textarea" id="idea" name="idea" aria-describedby="idea-h"></textarea><p class="hint" id="idea-h">${t('fIdeaHint')}</p></div>
  <div class="field"><span class="lbl">${t('fSketch')}</span>
   <label class="upload" for="sketch">${ic('upload')}<span id="sketchTxt" class="small">${t('fSketchS')}</span></label>
   <input class="sr" type="file" id="sketch" accept="image/*"></div>
  <div class="field"><label class="lbl" for="plang">${t('fLang')}</label>
   <select class="input" id="plang">${LANGS.map(([c,n])=>`<option value="${c}" ${c===cur()?'selected':''}>${n}</option>`).join('')}</select></div>
  <button class="btn btn-dark btn-block" type="submit">${t('send')} ${ic('arrow')}</button>
  <p class="muted small" style="text-align:center">${t('demoForm')}</p>
 </form>`;
}
function vJoined(){
 return `${topbar('',{back:false})}<div class="success">
  <div class="burst">${flower(150,'#F0A265',10)}</div>
  <h1 class="h1">${t('sentT')}</h1><p class="muted" style="margin-top:8px">${t('sentS')}</p>
  <button class="btn btn-dark" style="margin-top:20px" data-go="events">${t('toEvents')} ${ic('arrow')}</button></div>`;
}

function vCommunity(){
 const tabs=[['lang','tabLang'],['stage','tabStage'],['equip','tabEquip'],['songs','tabSongs']];
 if(!tabs.some(x=>x[0]===comTab))comTab='lang';
 let body='';
 if(comTab==='lang'){
  body=vLang();
 }else if(comTab==='stage'){
  body=`<section class="card bg-orange-s section"><p>${t('stageLead')}</p></section>
  <form id="stageForm" class="stack section" novalidate>
   <fieldset class="field"><legend class="lbl">${t('stageWhat')}</legend><div class="opt-grid">
    ${[['music','sMusic','music'],['song','sSong','mic'],['dance','sDance','sparkle'],['story','sStory','book']].map(([v,k,i])=>`<label class="chip" style="cursor:pointer"><input class="sr" type="checkbox" name="what" value="${v}">${ic(i,'sm')}${t(k)}</label>`).join('')}
   </div></fieldset>
   <div class="field"><label class="lbl" for="sname">${t('fName')}</label><input class="input" id="sname" autocomplete="nickname"><p class="hint">${t('fNameHint')}</p></div>
   <button class="btn btn-dark btn-block" type="submit">${ic('mic')} ${t('stageSend')}</button></form>`;
 }else if(comTab==='equip'){
  body=`<p class="section muted">${t('equipLead')}</p><div class="stack" style="margin-top:12px">
   ${EQUIP.map(q=>{const r=requested.has(q.id);return `<div class="equip"><span class="ic-wrap bg-${q.color}">${ic(q.icon)}</span>
    <div class="grow"><b>${t('eq_'+q.id)}</b><p class="small ${q.free?'':'muted'}" style="${q.free?'color:#2F6B3B':''}">${q.free?'● '+t('avail'):'○ '+t('taken')}</p></div>
    <button class="btn ${r?'btn-light':'btn-dark'}" data-req="${q.id}" ${q.free?'':'disabled aria-disabled="true" style="opacity:.45;cursor:not-allowed"'} aria-pressed="${r}">${r?ic('check','sm')+t('requested'):t('request')}</button></div>`}).join('')}</div>`;
 }else{
  body=`<p class="section muted">${t('songsLead')}</p><div class="stack" style="margin-top:12px">
   ${SONGS.map(s=>`<div class="song bg-${s.color}"><span class="avatar" style="background:rgba(255,255,255,.7)">${ic('music')}</span><div><p class="from">${s.c?t('c_'+s.c):t('fromYou')}</p><p class="h3">${esc(s.k?t(s.k):s.title)}</p><p class="small muted">${esc(t('addedBy',s.by))}</p></div></div>`).join('')}</div>
   <form id="songForm" class="card section stack" novalidate><h2 class="h3">${t('addSong')}</h2>
    <div class="field"><label class="lbl" for="song">${t('songName')}</label><input class="input" id="song"></div>
    <div class="field"><label class="lbl" for="why">${t('songWhy')}</label><input class="input" id="why"></div>
    <button class="btn btn-dark btn-block" type="submit">${ic('plus')} ${t('addSong')}</button></form>`;
 }
 return `${head()}
 <h1 class="h1">${t('comTitle1')}<br><em>${t('comTitle2')}</em></h1>
 <div class="tabs section" role="tablist">${tabs.map(([k,l])=>`<button role="tab" aria-selected="${k===comTab}" data-tab="${k}">${t(l)}</button>`).join('')}</div>
 <div role="tabpanel">${body}</div>`;
}

/* ---------- שפה תמורת שפה ---------- */
const lname=c=>`<bdi lang="${c}">${langInfo(c)[1]}</bdi>`;
function lgDefaults(){ // start from the app language, so there is a result right away
 if(!lgTeach)lgTeach=cur();
 if(!lgLearn||lgLearn===lgTeach)lgLearn=lgTeach==='he'?'ti':'he';
}
function vLang(){
 lgDefaults();const e=EVENTS.find(x=>x.id==='lang'),p=dparts(e.date);
 const row=(kind,sel,label)=>`<div class="section"><p class="h3" id="${kind}L">${t(label)}</p><div class="chips lg-chips" role="group" aria-labelledby="${kind}L">
  ${LANGS.map(([c,n,,dir])=>`<button class="chip" data-${kind}="${c}" lang="${c}" dir="${dir}" aria-pressed="${c===sel}">${n}</button>`).join('')}</div></div>`;
 return `<section class="card bg-butter section" style="border-radius:var(--r-xl);padding:20px"><h2 class="h2">${t('lgT')}</h2><p style="margin-top:6px">${t('lgLead')}</p>
   <button class="tap lg-when" data-go="event/lang">${ic('calendar')}<span><b>${p.dow} ${p.day} ${p.mon} · <bdi dir="ltr">${e.time}</bdi></b><span class="small" style="display:block">${t('ev_lang_t')} · ${t('place_'+e.place)}</span></span>${ic('arrow','sm')}</button></section>
  ${row('teach',lgTeach,'lgTeach')}${row('learn',lgLearn,'lgLearn')}
  <section class="section" aria-labelledby="lgM"><h2 id="lgM" class="h2">${t('lgMatch')}</h2><div id="lgRes" class="stack" style="margin-top:10px" aria-live="polite">${lgResults()}</div></section>
  <p class="lg-safe section">${ic('heart','sm')}<span>${t('lgSafe')}</span></p>${footNote()}`;
}
function lgResults(){
 const two=SWAPS.filter(s=>s[1]===lgLearn&&s[2]===lgTeach),one=SWAPS.filter(s=>s[1]===lgLearn&&s[2]!==lgTeach);
 const list=[...two,...one].slice(0,3);
 if(!list.length)return `<p class="card">${t('lgNone')}</p>`;
 return list.map(s=>{const on=meets.has(s[0]),both=s[2]===lgTeach;
  return `<article class="card lg-card"><div class="row"><span class="avatar bg-${both?'sage':'lilac'}" aria-hidden="true">${s[0][0]}</span><div style="flex:1;min-width:0"><h3 class="h3"><bdi>${esc(s[0])}</bdi></h3>
   <p class="small">${t('lgTeaches')}: <b>${lname(s[1])}</b> · ${t('lgWants')}: <b>${lname(s[2])}</b></p>${both?`<span class="pill bg-sage-s" style="margin-top:6px">${ic('check','sm')}${t('lgTwo')}</span>`:''}</div></div>
   <button class="btn ${on?'btn-light':'btn-dark'} btn-block" style="margin-top:12px" data-meet="${esc(s[0])}" aria-pressed="${on}">${on?ic('check'):ic('chat')} ${t('lgMeet')}</button></article>`}).join('');
}
function pickLang(kind,c){
 if(kind==='teach'){if(c===lgLearn)lgLearn=lgTeach;lgTeach=c}else{if(c===lgTeach)lgTeach=lgLearn;lgLearn=c}
 store.set('lgTeach',lgTeach);store.set('lgLearn',lgLearn);
 $screen.querySelectorAll('[data-teach]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.teach===lgTeach));
 $screen.querySelectorAll('[data-learn]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.learn===lgLearn));
 document.getElementById('lgRes').innerHTML=lgResults();
}

/* ---------- מפת הארגונים ---------- */
const orgName=o=>t(o.tKey||(o.kis?'':'or_')+o.id+'_t');
function kisCard(o){
 const all=o===KIS;
 return `<article class="svc"><div class="row"><span class="ic-wrap bg-butter"${all?' style="background:var(--cream)"':''}>${all?MARK:ic(o.icon)}</span><h3 class="h3" tabindex="-1" style="flex:1;min-width:0">${orgName(o)}</h3></div>
  <p style="margin-top:12px">${t(o.id+'_d')}</p>
  ${all?`<div class="zlist">${ZONES.map(z=>`<button data-org="${z.id}"><span>${ic(z.icon)}</span><span>${orgName(z)}</span></button>`).join('')}</div>`:''}
  <p class="small muted" style="margin-top:10px">${t('kisNote')}</p>
  <div class="svc-actions">${all?`<a class="btn btn-light" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.map)}" target="_blank" rel="noopener">${ic('pin','sm')} ${t('directions')}</a>`:`<button class="btn btn-dark" data-go="${o.go}">${ic('arrow','ic-dir')} ${t('kisGo')}</button><button class="btn btn-light" data-org="kis">${ic('kis','sm')} ${t('kisAll')}</button>`}</div></article>`;
}
function orgCard(){
 const o=PLACES.find(o=>o.id===orgSel);if(o.kis)return kisCard(o);
 const addr=o.addr?addrOf(o.addr):t(o.addrKey);
 const maps=o.map?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(o.map):'';
 const link=(h,icn,txt,cls='btn-light')=>`<a class="btn ${cls}" href="${h}" ${/^(tel|mailto)/.test(h)?'':'target="_blank" rel="noopener"'}>${ic(icn,'sm')} ${txt}</a>`;
 const tel=n=>`<bdi dir="ltr">${n}</bdi>`;
 return `<article class="svc bg-${o.color}-s"><div class="row"><span class="ic-wrap bg-${o.color}">${ic(o.icon)}</span><h3 class="h3" tabindex="-1" style="flex:1;min-width:0">${orgName(o)}</h3></div>
  <div class="idea"><p class="small" style="font-weight:700">${o.shut?t('orShut'):t('orDo')}</p><p>${t(o.dKey||'or_'+o.id+'_d')}</p></div>
  <ul class="svc-meta"><li>${ic('pin','sm')}<span><bdi style="white-space:normal">${esc(addr)}</bdi></span></li>${MAPDATA.route[o.id]?`<li>${ic('walk','sm')}<span>${t('orWalk',MAPDATA.route[o.id][1])}</span></li>`:''}${o.sched?`<li>${ic('clock','sm')}<span>${schedTxt(o.sched)}</span></li>`:''}</ul>
  <div class="svc-actions">${o.shut?`<button class="btn btn-dark" data-org="${o.shut}">${ic('arrow','ic-dir')} ${t('orMoved')}</button>`:''}${o.phone?link('tel:'+o.phone,'phone',tel(o.phone),'btn-dark'):''}${o.ask?link('tel:'+o.ask,'phone',`${t('orAsk')} · ${tel(o.ask)}`,'btn-dark'):''}${o.vol?link(o.vol,'hand',t('orVol')):''}${o.mail?link('mailto:'+o.mail,'chat',t('orMail')):''}${maps?link(maps,'pin',t('directions')):''}${o.web?link(o.web,'external',t('website')):''}</div></article>`;
}
function vOrgs(){
 const lg=x=>`<svg width="26" height="16" viewBox="0 0 26 16" fill="none" aria-hidden="true">${x}</svg>`;
 return `<h2 class="h2 section">${t('orT')}</h2><p class="muted" style="margin-top:4px">${t('orLead')}</p>
 <div class="omap" id="omap" dir="ltr" role="region" aria-label="${esc(t('orMap'))}"></div>
 <ul class="mleg"><li>${MARK}${t('kis_t')}</li><li>${lg('<circle cx="13" cy="8" r="7" fill="#6B3A63"/>')}${t('orLgC')}</li><li>${lg('<rect x="2" y="2" width="22" height="12" rx="3" fill="#DCE6CF" stroke="#8FA577" stroke-width="1.5"/>')}${t('gardenName')}</li><li>${lg('<path d="M1 8h24" stroke="#E0762A" stroke-width="4" stroke-dasharray="6 3"/>')}${t('orLgW')}</li><li>${lg('<path d="M1 8h24" stroke="#A9679D" stroke-width="3" stroke-dasharray="9 5"/>')}${t('orLgR')}</li></ul>
 <div class="olist section">${[KIS,...ORGS].map(o=>`<button data-org="${o.id}" aria-pressed="false" aria-haspopup="dialog"${o.kis?' class="kis"':''}><span>${o.kis?MARK:ic(o.icon)}</span><span>${orgName(o)}</span></button>`).join('')}</div>`;
}
/* Tapping a center (pin, building or list row) opens its info sheet and shows the way there */
let orgBack=null;
function markOrg(){$screen.querySelectorAll('[data-org]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.org===orgSel))}
function pickOrg(id){
 const o=PLACES.find(x=>x.id===id),a=document.activeElement,m=document.getElementById('omap');if(!document.getElementById('osheet'))orgBack=a&&a.dataset&&a.dataset.org;
 orgSel=id;markOrg();document.getElementById('osheet')?.remove();
 const d=document.createElement('div');d.id='osheet';d.className='osheet';d.setAttribute('role','dialog');d.setAttribute('aria-label',orgName(o));
 d.innerHTML=`<button class="ox" data-orgx aria-label="${esc(t('orClose'))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>${orgCard()}`;
 $dev.append(d);d.querySelector('h3').focus({preventScroll:true});
 if(lmap&&!m.hidden){m.scrollIntoView({block:'start',behavior:calm()?'auto':'smooth'});showRoute(o)}
}
function closeOrg(whole=true){const d=document.getElementById('osheet');orgSel=null;if(!d)return;d.remove();markOrg();if(lmap){showRoute(null);if(whole)lmap.whole(true)}
 const b=orgBack&&$screen.querySelector(`.olist [data-org="${orgBack}"]`);if(b)b.focus({preventScroll:true})}
/* Information map: the drawing is ours (mapdata.js, from OpenStreetMap geometry); Leaflet only gives pan, zoom and pins. If it cannot load, the list and cards still work. */
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/* side of the pin where its name goes, so names do not cover each other */
const MAPLAB={lib:'r',hagra:'t',mesila:'b',haratzif:'t',shapira:'t',dror:'b',cec:'r',kis:'l',z_art:'l',z_anchor:'b',z_play:'l',z_music:'t',z_meet:'b'};
const MAPST={levinsky:'Levinsky',gdud:'HaGdud HaIvri',harzion:'Har Zion',begin:'Begin',salame:'Salame',hagana:'HaHagana',levanda:'Levanda',ns:'Neve Shaanan',salant:'Israel MiSalant',chlenov:'Chlenov',wolfson:'Wolfson',rakevet:'HaRakevet'};
let lmap=null,leafletP=null,walkTag=null;
function loadLeaflet(){return leafletP||=new Promise((ok,no)=>{const u='https://unpkg.com/leaflet@1.9.4/dist/leaflet';
 const c=document.createElement('link');c.rel='stylesheet';c.href=u+'.css';c.integrity='sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';c.crossOrigin='';
 const s=document.createElement('script');s.src=u+'.js';s.integrity='sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';s.crossOrigin='';
 let n=0;const done=()=>++n===2&&ok();c.onload=done;s.onload=done;c.onerror=s.onerror=()=>{leafletP=null;no()};document.head.append(c,s)})}
/* coordinates -> drawing units */
function mxy(ll){const b=MAPDATA.b,c=L.CRS.EPSG3857,A=c.project(L.latLng(b[0])),B=c.project(L.latLng(b[1])),q=c.project(L.latLng(ll));return[((q.x-A.x)/(B.x-A.x)*MAPDATA.w).toFixed(1),((B.y-q.y)/(B.y-A.y)*MAPDATA.h).toFixed(1)]}
function mapSvg(){
 const D=MAPDATA,s=document.createElementNS('http://www.w3.org/2000/svg','svg'),ln=(d,c,w,x='')=>`<path class="ln" d="${d}" stroke="${c}" stroke-width="${w}" ${x}/>`;
 s.setAttribute('viewBox',`0 0 ${D.w} ${D.h}`);s.setAttribute('class','nmap');s.setAttribute('preserveAspectRatio','none');
 s.innerHTML=`<rect width="${D.w}" height="${D.h}" fill="#FFFDF4"/>
  <path d="${D.park}" fill="#EDF2E5"/><path d="${D.garden}" fill="#DCE6CF" stroke="#8FA577" stroke-width="4"/>
  ${ln(D.path,'#fff',5,'class="ln fine"')}
  ${ln(D.st,'#CBA6C5',15)}${ln(D.ped,'#CBA6C5',15)}${ln(D.big,'#B988AF',25)}${ln(D.hw,'#B988AF',32)}
  ${ln(D.st,'#fff',11.5)}${ln(D.ped,'#FCE3CF',11.5)}${ln(D.big,'#fff',20)}${ln(D.hw,'#fff',27)}
  ${ln(D.train,'#B988AF',4)}
  ${ln(D.lrt,'#A9679D',7,'stroke-dasharray="26 16" style="stroke-linecap:butt"')}
  <path class="b" d="${D.bld}"/><path class="b" d="${D.foot.cbs}" style="fill:#EFE5ED;stroke:#A9679D"/>
  <g id="mKis">${ZONES.map(z=>{const[x,y]=mxy(z.ll);return `<circle class="z" data-foot="${z.id}" cx="${x}" cy="${y}" r="${(11*D.w/((D.b[1][1]-D.b[0][1])*94300)).toFixed(1)}"/>${z.poly?`<path class="zb" data-foot="${z.id}" d="M${z.poly.map(p=>mxy(p).join(' ')).join('L')}Z"/>`:''}`}).join('')}</g>
  <g id="mRoute"></g>
  ${ORGS.map(o=>D.foot[o.id]?`<path class="f" data-foot="${o.id}" d="${D.foot[o.id]}"/>`:'').join('')}
  <g id="mLab">${D.lab.filter(l=>MAPST[l[0]]).map(l=>`<text class="st ${['levinsky','harzion','begin'].includes(l[0])?'':'fine'}" transform="translate(${l[2]} ${l[3]}) rotate(${l[4]})">${esc(isHe()?l[1]:MAPST[l[0]])}</text>`).join('')}
  <text class="gd" transform="translate(${D.gl})">${esc(t('gardenName'))}</text><text transform="translate(${D.cl})">${esc(t('orCbs'))}</text></g>`;
 return s;
}
function mapScale(){const s=lmap&&lmap.getPane('overlayPane').querySelector('.nmap');if(!s)return;const z=lmap.getZoom(),u=MAPDATA.w/(lmap.latLngToLayerPoint([MAPDATA.b[0][0],MAPDATA.b[1][1]]).x-lmap.latLngToLayerPoint(MAPDATA.b[0]).x);
 lmap.getContainer().dataset.z=s.dataset.z=z<15.6?'far':z<16.6?'mid':'near';lmap.getContainer().toggleAttribute('data-close',z>=17.9);s.querySelector('#mLab').setAttribute('font-size',((z<15.6?11.5:13.5)*u).toFixed(1));s.querySelector('.gd').setAttribute('dy',z<15.6?'-1.5em':'0')}
/* Dotted walking route from the garden to the chosen place, along real streets */
function showRoute(o){
 if(!lmap)return;const s=lmap.getPane('overlayPane').querySelector('.nmap'),r=o&&MAPDATA.route[o.id],all=document.querySelector('.mall');
 s.querySelectorAll('[data-foot]').forEach(f=>f.classList.toggle('on',!!o&&f.dataset.foot===o.id));
 s.querySelector('#mRoute').innerHTML=r?`<path class="rh" d="${r[0]}"/><path class="rt" d="${r[0]}"/>`:'';
 if(walkTag){walkTag.remove();walkTag=null}
 if(r){const p=s.querySelector('.rt'),q=p.getPointAtLength(p.getTotalLength()*.5),b=MAPDATA.b,c=lmap.options.crs,A=c.project(L.latLng(b[0])),B=c.project(L.latLng(b[1]));
  walkTag=L.marker(c.unproject(L.point(A.x+(B.x-A.x)*q.x/MAPDATA.w,B.y+(A.y-B.y)*q.y/MAPDATA.h)),{interactive:false,keyboard:false,icon:L.divIcon({className:'owalk',html:`<span aria-hidden="true">${ic('walk','sm')}${r[1]}′</span>`,iconSize:null})}).addTo(lmap)}
 if(!o||!o.ll)return;
 const opt={animate:!calm(),duration:.8};all.hidden=false;
 if(o.kis)lmap.flyToBounds(ZONES.map(z=>z.ll),{...opt,paddingTopLeft:[78,84],paddingBottomRight:[44,134]});else if(r)lmap.flyToBounds([ORGS[0].ll,o.ll],{...opt,paddingTopLeft:[62,112],paddingBottomRight:[62,96],maxZoom:17});else lmap.flyTo(o.ll,17,opt);
}
function initMap(){
 document.getElementById('osheet')?.remove();orgSel=null;
 if(lmap){lmap.remove();lmap=null;walkTag=null}
 if(!document.getElementById('omap'))return;
 loadLeaflet().then(()=>{
  const el=document.getElementById('omap');if(!el||lmap)return;
  const pins=ORGS.filter(o=>o.ll);
  lmap=L.map(el,{scrollWheelZoom:false,zoomSnap:.25,maxZoom:19.5,maxBounds:MAPDATA.b,maxBoundsViscosity:1});
  lmap.attributionControl.setPrefix('').addAttribution('&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>');
  lmap.setMinZoom(lmap.getBoundsZoom(MAPDATA.b,true));
  const whole=a=>lmap.fitBounds(pins.map(o=>o.ll),{paddingTopLeft:[58,56],paddingBottomRight:[58,66],animate:!!a&&!calm()});lmap.whole=whole;whole();
  const svg=mapSvg();L.svgOverlay(svg,MAPDATA.b).addTo(lmap);svg.style.pointerEvents='auto';
  svg.addEventListener('click',e=>{const f=e.target.closest('[data-foot]');if(f&&f.dataset.foot!=='cbs')pickOrg(f.dataset.foot)});
  lmap.on('zoomend',mapScale);mapScale();
  const C=L.control({position:'topright'});C.onAdd=()=>{const b=L.DomUtil.create('button','mall');b.type='button';b.textContent=t('orAll');b.hidden=true;L.DomEvent.disableClickPropagation(b);b.onclick=()=>{closeOrg();whole(true);b.hidden=true};return b};C.addTo(lmap);
  PLACES.forEach(o=>{const m=L.marker(o.ll,{icon:L.divIcon({className:'opin'+(o.shut?' shut':'')+(o.kis?o===KIS?' kpin':' kpin zpin':''),html:(o===KIS?MARK:ic(o.icon))+`<b class="l-${MAPLAB[o.id]}" dir="auto">${o.kis&&o!==KIS?t(o.id+'_s'):(orgName(o).match(/\((\w+)\)/)||[,orgName(o).split(' – ')[0]])[1]}${o.shut?`<small>${t('orShut')}</small>`:''}</b>`,iconSize:[44,44]})}).addTo(lmap).on('click',()=>pickOrg(o.id)),e=m.getElement();
   e.dataset.org=o.id;e.setAttribute('aria-label',orgName(o));e.setAttribute('aria-haspopup','dialog');e.setAttribute('aria-pressed','false')});
 }).catch(e=>{console.warn(e);const el=document.getElementById('omap');if(el)el.hidden=true});
}

/* ---------- דמויות העוגן + קביעת פגישה ---------- */
let apSel={who:null,day:null,hour:null},apNick='',apErr='',apBooked=store.get('ap',null);
function apDays(p){const out=[],now=new Date();for(let i=0;i<7;i++){const d=addDays(now,i);for(const[ds,h]of p.sh)if(ds.includes(d.getDay())){
 const[a,b]=h.split('–').map(x=>parseInt(x,10)),hs=[];for(let x=a;x<b;x++)if(i||x*60>nowMin())hs.push(x+':00');if(hs.length)out.push({iso:isoOf(d),hs})}}return out}
function apBox(){
 if(apBooked&&new Date(apBooked.day+'T'+apBooked.hour.padStart(5,'0'))<new Date(Date.now()-36e5)){apBooked=null;store.set('ap',null)}
 if(apBooked){const p=PEOPLE.find(x=>x.id===apBooked.who)||PEOPLE[0],d=dparts(apBooked.day);
  return `<div class="ap-ok"><p class="h3 row" style="gap:8px">${ic('check')}${t('apDone')}</p><p style="margin-top:8px"><b>${t(p.n)}</b> · ${d.dow} ${d.day} ${d.mon} · <bdi dir="ltr">${apBooked.hour}</bdi></p><p class="small">${ic('pin','sm')} ${t('apPlace')}</p>
   <button class="btn btn-light btn-block" style="margin-top:12px" data-ap="cancel">${t('apCancel')}</button></div><p class="small muted" style="margin-top:10px;text-align:center">${t('demoForm')}</p>`}
 const p=PEOPLE.find(x=>x.id===apSel.who)||onShift().p,days=apDays(p),day=days.find(x=>x.iso===apSel.day);apSel.who=p.id;
 const chip=(k,v,on,txt)=>`<button type="button" class="chip" data-ap="${k}" data-v="${v}" aria-pressed="${on}">${txt}</button>`;
 const row=(k,label,html)=>`<div role="group" aria-labelledby="ap-${k}" style="margin-top:14px"><p class="lbl" id="ap-${k}">${t(label)}</p><div class="opt-grid">${html}</div></div>`;
 return row('who','apWho',PEOPLE.map(x=>chip('who',x.id,x===p,t(x.n))).join(''))
  +row('day','apDay',days.map(x=>{const d=dparts(x.iso);return chip('day',x.iso,x===day,`${d.dow} ${d.day} ${d.mon}`)}).join(''))
  +(day?row('hour','apHour',day.hs.map(h=>chip('hour',h,h===apSel.hour,`<bdi dir="ltr">${h}</bdi>`)).join('')):'')
  +`<div style="margin-top:14px"><label class="lbl" for="apNick">${t('fName')}</label><input class="input" id="apNick" autocomplete="nickname" value="${esc(apNick)}" aria-describedby="apNickH"><p class="hint small muted" id="apNickH">${t('fNameHint')}</p></div>
  <p class="ap-err" role="alert">${apErr}</p>
  <button type="button" class="btn btn-dark btn-block" data-ap="send">${ic('calendar')} ${t('apSend')}</button><p class="small muted" style="margin-top:10px;text-align:center">${t('demoForm')}</p>`;
}
function apClick(b){
 const k=b.dataset.ap,v=b.dataset.v;apErr='';
 if(k==='who')apSel={who:v,day:null,hour:null};
 if(k==='day')apSel={...apSel,day:v,hour:null};
 if(k==='hour')apSel.hour=v;
 if(k==='send'){if(!apSel.day||!apSel.hour)apErr=t('apPick');else if(!apNick.trim())apErr=t('fNameErr');else{apBooked={...apSel};store.set('ap',apBooked);toast(t('apDone'))}}
 if(k==='cancel'){apBooked=null;apSel={who:null,day:null,hour:null};store.set('ap',null);toast(t('apCanceled'))}
 const box=document.getElementById('apBox');box.innerHTML=apBox();
 const f=v?box.querySelector(`[data-ap="${k}"][data-v="${v}"]`):k==='send'&&apErr&&apSel.hour?box.querySelector('#apNick'):box.querySelector('[data-ap=cancel],[data-ap=send]');f?.focus({preventScroll:k!=='send'});
}
function vPeople(){
 const s=onShift();
 return `<section class="ap-now section"><div class="row" style="gap:10px">${ic('phone')}<h2 class="h3">${t('apUrgT')}</h2></div><p class="small" style="margin-top:4px">${t('sv_eran_t')}. ${t('sv_eran_d')}</p>
   <a class="btn btn-light btn-block" style="margin-top:12px" href="tel:1201">${ic('phone','sm')} <bdi dir="ltr">1201</bdi> · ${t('allDay')}</a></section>
 <section class="section" aria-labelledby="apT"><h2 class="h2" id="apT">${t('apT')}</h2><p class="muted" style="margin-top:4px">${t('apLead')}</p>
  <div class="stack" style="margin-top:12px">${PEOPLE.map(p=>`<article class="card bg-${p.color}-s ap-card"><span class="avatar blob1 bg-${p.color}" aria-hidden="true">${t(p.n)[0]}</span><div style="flex:1;min-width:0">
    <h3 class="h3">${t(p.n)}</h3>${s.p===p&&s.now?`<span class="pill" style="margin:4px 0"><span class="dot" aria-hidden="true"></span>${t('apNow')}</span>`:''}
    <p>${t(p.d)}</p><ul class="svc-meta"><li>${ic('clock','sm')}<span>${schedTxt(p.sh)}</span></li><li>${ic('chat','sm')}<span>${p.langs.map(lname).join(' · ')}</span></li></ul></div></article>`).join('')}</div></section>
 <section class="card section" aria-labelledby="apB" style="border-radius:var(--r-xl);padding:20px"><h2 class="h2" id="apB">${t('apBook')}</h2><div id="apBox">${apBox()}</div></section>`;
}

/* ---------- נווה שאנן שלי ---------- */
function svcCard(s){
 const addr=s.addr?addrOf(s.addr):(s.addrKey?t(s.addrKey):'');
 const maps=s.map?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s.map):'';
 let actions='';
 if(s.phones){
  actions=`<div class="stack" style="margin-top:10px">${s.phones.map(([n,ph,w])=>`<div class="hot"><span>${esc(n)}</span><span class="row" style="gap:6px"><a class="mini" href="${w}" target="_blank" rel="noopener" aria-label="${t('website')} – ${esc(n)}">${ic('external','sm')}</a><a class="mini dark" href="tel:${ph.replace('*','%2A')}" aria-label="${t('call')} ${esc(n)} ${ph}">${ic('phone','sm')}<b dir="ltr">${ph}</b></a></span></div>`).join('')}</div>`;
 }else{
  actions=`<div class="svc-actions">
   ${s.phone?`<a class="btn btn-dark" href="tel:${s.phone}">${ic('phone','sm')} <span dir="ltr">${s.phone}</span></a>`:''}
   ${maps?`<a class="btn btn-light" href="${maps}" target="_blank" rel="noopener">${ic('pin','sm')} ${t('directions')}</a>`:''}
   ${s.web?`<a class="btn btn-light" href="${s.web}" target="_blank" rel="noopener">${ic('external','sm')} ${t('website')}</a>`:''}
  </div>`;
 }
 return `<article class="svc bg-${s.color}-s">
  <div class="row" style="align-items:flex-start"><span class="ic-wrap bg-${s.color}">${ic(s.icon)}</span>
   <div style="flex:1;min-width:0"><h3 class="h3">${t('sv_'+s.id+'_t')}</h3><p class="small" style="margin-top:2px">${t('sv_'+s.id+'_d')}</p></div></div>
  ${addr||s.hoursKey||s.sched?`<ul class="svc-meta">${addr?`<li>${ic('pin','sm')}<span>${esc(addr)}</span></li>`:''}${s.hoursKey?`<li>${ic('clock','sm')}<span>${tm(t(s.hoursKey))}</span></li>`:''}${s.sched?`<li>${ic('clock','sm')}<span>${schedTxt(s.sched)}</span></li>`:''}</ul>`:''}
  ${actions}
 </article>`;
}
function vHood(){
 if(!HOOD_CATS.includes(hoodFilter))hoodFilter='all';
 const f=hoodFilter,show=c=>f==='all'||f===c;
 const svcs=SERVICES.filter(s=>show(s.cat)&&s.id!=='eran'); // ERAN appears at the top of the support part
 const support=show('support')?`
  ${vPeople()}
  <section class="card bg-butter section" style="border-radius:var(--r-xl)"><h2 class="h3">${t('writeAnon')}</h2>
   <form id="anonForm" class="stack" style="margin-top:12px" novalidate>
    <label class="sr" for="anon">${t('writeAnon')}</label>
    <textarea class="textarea" id="anon" placeholder="${t('anonPh')}"></textarea>
    <button class="btn btn-dark btn-block" type="submit">${ic('chat')} ${t('writeAnon')}</button></form>
  </section>
  <section class="card bg-sage-s section"><div class="row">${ic('bench')}<h2 class="h3">${t('benchT')}</h2></div><p style="margin-top:6px">${t('benchS')}</p><p class="small" style="margin-top:6px;font-weight:600">${tm(t('benchHours'))}</p></section>
  <section class="card bg-lilac-s section" aria-labelledby="brT"><div class="row">${ic('wind')}<h2 id="brT" class="h3">${t('breathT')}</h2></div><p style="margin-top:6px">${t('breathS')}</p>
   <div class="breath"><div class="ring" id="ring" aria-live="polite">${t('breathStart')}</div></div>
   <button class="btn btn-plum btn-block" id="breathBtn" aria-pressed="false">${t('breathStart')}</button></section>`:'';
 const emergency=show('emergency')?`
  <h2 class="h3 section">${t('urgent')}</h2>
  <div class="stack" style="margin-top:10px">
   <a class="hot" href="tel:101"><span class="row" style="gap:8px">${ic('siren')} ${t('mada')}</span><b dir="ltr">101</b></a>
   <a class="hot" href="tel:100"><span class="row" style="gap:8px">${ic('siren')} ${t('police')}</span><b dir="ltr">100</b></a>
   <a class="hot" href="tel:102"><span class="row" style="gap:8px">${ic('siren')} ${t('fire')}</span><b dir="ltr">102</b></a>
  </div>`:'';
 const report=f==='all'?`
  <section class="card section"><div class="row">${ic('flag')}<h2 class="h3">${t('reportT')}</h2></div><p class="muted small" style="margin-top:4px">${t('reportS')}</p>
   <form id="reportForm" novalidate><div class="opt-grid" style="margin-top:10px">${[['light','rLight'],['clean','rClean'],['broken','rBroken'],['other','rOther']].map(([v,k])=>`<label class="chip" style="cursor:pointer;background:var(--cream)"><input class="sr" type="radio" name="rep" value="${v}">${t(k)}</label>`).join('')}</div>
   <button class="btn btn-dark btn-block" style="margin-top:12px" type="submit">${t('reportSend')}</button></form></section>`:'';
 return `${head()}
 <h1 class="h1">${t('hoodTitle1')}<br><em>${t('hoodTitle2')}</em></h1>
 <p class="muted" style="margin-top:6px">${t('hoodLead')}</p>
 <div class="chips section" role="group" aria-label="${t('filterBy')}">
  ${HOOD_CATS.map(k=>`<button class="chip" data-hood="${k}" aria-pressed="${k===f}">${t('h_'+k)}</button>`).join('')}
 </div>
 ${f==='orgs'?vOrgs():''}${f==='all'?`<button class="tap help-row bg-lilac" data-go="hood/orgs" style="margin:8px 0 12px">${ic('map')}<span class="h3">${t('orT')}</span>${ic('arrow','sm')}</button>`:''}
 ${f==='support'?support:''}
 <div class="stack" style="margin-top:8px">${svcs.map(svcCard).join('')}</div>
 ${f!=='support'?support:''}
 ${emergency}${report}
 <p class="credit section">${t('verified')}</p>
 ${footNote()}`;
}

/* ---------- Interactions ---------- */
document.addEventListener('click',e=>{
 const b=e.target.closest('button,[data-go]');if(!b)return;
 if(b.hasAttribute('data-back')){history.length>1?history.back():go('home');return}
 if(b.dataset.go){if(b.dataset.go==='welcome-lang'){pendingLang=cur();uiLang=null;store.set('uiLang',null);history.replaceState(null,'',location.pathname);render();return}go(b.dataset.go);return}
 if(b.dataset.lang){pendingLang=b.dataset.lang;render();document.querySelector(`.lang[data-lang="${pendingLang}"]`)?.focus();return}
 if(b.hasAttribute('data-start')){uiLang=pendingLang;if(store.get('lgTeach',null)===null)lgTeach=lgLearn=null;store.set('uiLang',uiLang);location.hash='home';render();return}
 if(b.dataset.filter){evFilter=b.dataset.filter;render();return}
 if(b.dataset.hood){hoodFilter=b.dataset.hood;history.replaceState(null,'','#hood/'+hoodFilter);render();return}
 if(b.dataset.rsvp){const id=b.dataset.rsvp;rsvp.has(id)?rsvp.delete(id):rsvp.add(id);store.set('rsvp',[...rsvp]);render();if(rsvp.has(id))toast(t('goingOn'));return}
 if(b.dataset.req){requested.add(b.dataset.req);store.set('req',[...requested]);render();toast(t('requested'));return}
 if(b.dataset.tab){comTab=b.dataset.tab;history.replaceState(null,'','#community/'+comTab);render();return}
 if(b.dataset.teach){pickLang('teach',b.dataset.teach);return}
 if(b.dataset.learn){pickLang('learn',b.dataset.learn);return}
 if(b.dataset.meet){const id=b.dataset.meet,on=!meets.has(id);on?meets.add(id):meets.delete(id);store.set('meets',[...meets]);
  if(on){rsvp.add('lang');store.set('rsvp',[...rsvp]);toast(t('lgSent'))}
  document.getElementById('lgRes').innerHTML=lgResults();document.querySelector(`[data-meet="${id}"]`)?.focus({preventScroll:true});return}
 if('orgx' in b.dataset){closeOrg();return}
 if(b.dataset.org){pickOrg(b.dataset.org);return}
 if(b.dataset.ap){apClick(b);return}
 if(b.id==='breathBtn'){breathing?stopBreath():startBreath();return}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('osheet')){closeOrg();return}const tab=e.target.closest('[role=tab]');if(!tab)return;const all=[...tab.parentElement.children];let i=all.indexOf(tab);const fwd=$dev.dir==='rtl'?'ArrowLeft':'ArrowRight',bwd=fwd==='ArrowLeft'?'ArrowRight':'ArrowLeft';if(e.key===fwd)i=(i+1)%all.length;else if(e.key===bwd)i=(i-1+all.length)%all.length;else return;e.preventDefault();all[i].click();setTimeout(()=>document.querySelector('[role=tab][aria-selected=true]')?.focus(),0)});
document.addEventListener('input',e=>{if(e.target.id==='apNick')apNick=e.target.value});
document.addEventListener('change',e=>{
 const inp=e.target;
 if(inp.matches('.chip input')){inp.form.querySelectorAll(`input[name="${inp.name}"]`).forEach(x=>x.closest('.chip').setAttribute('aria-pressed',x.checked))}
 if(inp.id==='sketch'&&inp.files[0]){const url=URL.createObjectURL(inp.files[0]);const lab=document.querySelector('.upload');lab.querySelector('img')?.remove();lab.insertAdjacentHTML('afterbegin',`<img src="${url}" alt="">`);document.getElementById('sketchTxt').textContent=inp.files[0].name}
});
document.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target;
 const clearChips=()=>f.querySelectorAll('.chip').forEach(c=>c.removeAttribute('aria-pressed'));
 if(f.id==='joinForm'){
  const name=f.querySelector('#name'),fn=document.getElementById('f-name'),fd=document.getElementById('f-day');
  const nameOk=name.value.trim().length>0;fn.classList.toggle('invalid',!nameOk);name.setAttribute('aria-invalid',!nameOk);
  const dayOk=f.querySelectorAll('input[name=day]:checked').length>0;fd.classList.toggle('invalid',!dayOk);
  if(!nameOk){name.focus();return}if(!dayOk){f.querySelector('input[name=day]').focus();return}
  go('joined');return}
 if(f.id==='stageForm'){toast(t('stageSent'));f.reset();clearChips();return}
 if(f.id==='songForm'){const s=f.querySelector('#song').value.trim();if(!s){f.querySelector('#song').focus();return}SONGS.unshift({title:s,by:f.querySelector('#why').value.trim()||'—',color:'blush-s'});render();toast(t('songSent'));return}
 if(f.id==='anonForm'){if(!f.querySelector('#anon').value.trim()){f.querySelector('#anon').focus();return}f.reset();toast(t('anonSent'));return}
 if(f.id==='reportForm'){if(!f.querySelector('input:checked')){f.querySelector('input').focus();return}f.reset();clearChips();toast(t('reportSent'));return}
});

/* ---------- Breathing: 3s in / 6s out ---------- */
let breathing=false,bt=null;
function startBreath(){const ring=document.getElementById('ring'),btn=document.getElementById('breathBtn');if(!ring)return;breathing=true;btn.textContent=t('breathStop');btn.setAttribute('aria-pressed','true');
 const cycle=()=>{if(!breathing)return;ring.className='ring in';ring.textContent=t('inhale');bt=setTimeout(()=>{if(!breathing)return;ring.className='ring out';ring.textContent=t('exhale');bt=setTimeout(cycle,6000)},3000)};cycle()}
function stopBreath(){breathing=false;clearTimeout(bt);const ring=document.getElementById('ring'),btn=document.getElementById('breathBtn');if(ring){ring.className='ring';ring.textContent=t('breathStart')}if(btn){btn.textContent=t('breathStart');btn.setAttribute('aria-pressed','false')}}

render();
