// Emla-smeerinstructie — tekst en tekeningen.
//
// HERKOMST VAN DE TEKST: de regio's en de instructies komen van de poster van
// het Centrum voor Revalidatie, overgetypt uit een schermafbeelding — niet uit
// het bronbestand zelf.
//
// DIE VERMELDING STAAT MET OPZET NERGENS MEER IN DE APP: niet op het scherm,
// niet op het briefje en niet in de tekst voor het dossier. Dat is een
// uitdrukkelijke keuze van de gebruiker ("alle bronnen weg"). Zet er dus geen
// bronregel terug. Hij staat hier alleen nog zodat duidelijk is waarom de
// zinnen hieronder niet vrij te herschrijven zijn.
//
// De zinnen zijn NIET meer letterlijk die van de poster. Op verzoek van de
// gebruiker zijn de spiernamen eruit gehaald (rectus femoris, quadricepsregio,
// adductorenregio, hamstringsregio, triceps surae-regio, gastrocnemius, soleus,
// abductor hallucis) omdat het briefje voor ouders is. De rest van de bewoording
// is onveranderd: er is niets bij verzonnen en niets herschreven dat er niet
// stond. De spiernamen staan nog wel bij 'arts', dat alleen op het scherm komt.
//
// Ook samengevoegd op verzoek: "rectus femoris" en "quadricepsregio" waren twee
// regio's en zijn nu één — "Voorzijde bovenbeen".
//
// EEN INSTRUCTIE IS VERVANGEN op aanwijzing van de behandelend arts. De poster
// zegt: "Verwijder de zalf of veeg overtollige crème af vlak voor de
// behandeling." Zo gaat het niet; de folie blijft zitten. Daarvoor in de plaats
// staat er nu, in de woorden van de arts: "De folie blijft om tot aan de
// behandeling." Zet de posterregel hier dus niet terug — tests/test_emla.py
// valt om als dat toch gebeurt.
//
// Twee dingen uit die poster zijn bewust niet gladgestreken:
//  - de poster gebruikt "zalf" en "crème" door elkaar, ook binnen één zin;
//  - links/rechts staat er niet op. Dat onderscheid komt uit deze app, omdat
//    botulinetoxine vaak eenzijdig wordt gegeven. Het is een keuze van de arts,
//    geen uitspraak uit de bron.
//
// TWEE REGIO'S ZIJN TOEGEVOEGD die niet op de poster staan. Allebei op verzoek
// van de gebruiker, allebei met een zin die door mij is geschreven, in dezelfde
// bewoording als de zeven posterregio's:
//  - "Bovenkant van de voet", op haar uitdrukkelijke aanwijzing ("die mag je
//    zelf naar inzicht invullen");
//  - "Liesregio", met een eigen foto van haar. De zin is kort gehouden, zoals
//    "Smeer de binnenzijde van de voet in.": over hoe ver de lies doorloopt
//    staat niets vast, dus daar wordt niets over beweerd.
// Alles wat van de poster komt staat er nog letterlijk; dit zijn de enige twee
// die dat niet zijn.
//
// HERKOMST VAN DE FOTO'S: aangeleverd door de gebruiker, eigen materiaal; het paarse
// vlak zit al op de foto. De drie voetbeelden zijn renders, de vijf beenfoto's
// zijn fotografie. Zeven beelden tonen de RECHTERkant; de voetzool toont als
// enige de LINKERvoet (zie de aantekening bij die regio). De foto's zijn alleen verkleind, niet
// bijgesneden. Op verzoek zijn huid en paars van alle beelden daarna op een
// kleur gebracht (tests/kleur_gelijk.py); vorm en reliëf zijn niet aangeraakt.
// De lies is onbewerkt: het paars loopt daar zacht uit en kreeg anders een rand. Bij de drie voetbeelden is alleen de witte rand eromheen
// weggehaald - geen inhoud, geen been, geen voet. Dat
// is een uitdrukkelijke afspraak — het hele been hoort in beeld te blijven, en
// alle vijf de foto's hebben daardoor dezelfde uitsnede en schaal. Snijd er dus
// niets af om een vlak groter te laten lijken. Een regio met een 'foto' toont die in plaats van de tekening. Zo'n foto
// laat één been zien, dus links/rechts kleurt daar niet mee — dat staat alleen
// in de tekst van het briefje. De regel bij 'arts' is een aantekening van de
// gebruiker voor zichzelf; die staat wel op het scherm en niet op het briefje.
//
// HERKOMST VAN DE TEKENINGEN: anatomie-data.js (@musclemap/assets, MIT). De
// licentietekst in dat bestand moet blijven staan zolang de tekeningen gebruikt
// worden; dat is een voorwaarde van de MIT-licentie en geen bronvermelding die
// hier weg kan. Op het scherm staat hij niet meer. Een regio
// beschrijft hier alleen wélk stuk van dat lichaam moet oplichten; emla.html
// tekent het. Vier soorten:
//   spier         - een of meer spierpaden lichten op
//   spierband     - een spierpad, afgeknipt tot een band (rectus femoris in de quadriceps)
//   lichaamsband  - de lichaamsomtrek, afgeknipt tot een band (binnenzijde dij, voorste onderbeen)
//   schets        - een eigen tekening; alleen de twee voeten, die zitten niet in de bron
// Banden staan als [x, y, breedte, hoogte] in de maten van het grote vlak
// (1024 x 1536), per kant van de AFBEELDING.

(function (global) {
  'use strict';

  // ---- uitsnedes uit het grote vlak ----
  var BOX_DIJ_VOOR   = '336 662 352 400';   // bovenbeen: heup tot net onder de knie
  var BOX_DIJ_ACHTER = '336 766 352 390';   // bovenbeen achter: bilplooi tot net onder de knie
  var BOX_KUIT       = '318 996 388 420';   // knieplooi tot de hiel
  var BOX_SCHEEN     = '318 976 388 372';   // knie tot enkel

  // uitsnedes voor arm en schouder (zie de meetnotitie bij die regio's)
  var BOX_SCHOUDER_VOOR   = '240 220 544 320';   // borst en schouders, voor
  var BOX_SCHOUDER_ACHTER = '272 160 480 280';   // nek en schouderranden, achter
  var BOX_ARM_BOVEN       = '150 420 724 300';   // beide bovenarmen, met romp ertussen
  var BOX_ARM_ONDER       = '150 590 724 230';   // beide onderarmen
  var BOX_HAND            = '140 680 744 170';   // beide handen

  var REGIOS = [
    {
      // NEGENDE REGIO, een toevoeging van de gebruiker; stond niet in de
      // oorspronkelijke instructie. De foto is door haar aangeleverd. De zin
      // hieronder is kort gehouden, in dezelfde vorm als "Smeer de binnenzijde
      // van de voet in.": over hoe ver de lies doorloopt staat niets vast, dus
      // daar wordt niets over beweerd. De foto laat het gebied zien.
      // Staat vooraan omdat de regio's van boven naar beneden lopen.
      id: 'lies',
      groep: 'been',
      titel: 'Liesregio',
      sub: '',
      zin: 'Smeer de liesregio in.',
      arts: 'Iliopsoas.',
      foto: 'smeer-lies.webp',
      fotoKant: 'R',
    },
    {
      id: 'bovenbeenvoor',
      groep: 'been',
      titel: 'Voorzijde bovenbeen',
      sub: '',
      zin: 'Smeer de volledige voorzijde van het bovenbeen in, van heup tot net boven de knie.',
      arts: 'Rectus femoris.',
      foto: 'smeer-bovenbeen-voor.webp',
      fotoKant: 'R',
      tekening: {
        soort: 'spier', aanzicht: 'voor', box: BOX_DIJ_VOOR, paden: ['QUADRICEPS_%'],
      },
    },
    {
      id: 'adductoren',
      groep: 'been',
      titel: 'Binnenzijde bovenbeen',
      sub: '',
      zin: 'Smeer de binnenzijde van het bovenbeen in, van lies tot knie.',
      arts: 'Adductoren.',
      foto: 'smeer-bovenbeen-binnen.webp',
      fotoKant: 'R',          // de foto toont het rechterbeen; links wordt gespiegeld
      tekening: {
        soort: 'lichaamsband', aanzicht: 'voor', box: BOX_DIJ_VOOR,
        band: { LEFT: [444, 770, 68, 250], RIGHT: [512, 770, 68, 250] },
        bij: ['ADDUCTOR_%'],
      },
    },
    {
      id: 'hamstrings',
      groep: 'been',
      titel: 'Achterzijde bovenbeen',
      sub: '',
      zin: 'Smeer de achterzijde van het bovenbeen in, van bilplooi tot net boven de knie.',
      arts: 'Hamstrings.',
      foto: 'smeer-bovenbeen-achter.webp',
      fotoKant: 'R',
      tekening: {
        soort: 'spier', aanzicht: 'achter', box: BOX_DIJ_ACHTER, paden: ['HAMSTRINGS_%'],
        flauw: ['GLUTEUS_LEFT', 'GLUTEUS_RIGHT'],
      },
    },
    {
      id: 'kuit',
      groep: 'been',
      titel: 'Kuitregio',
      sub: '',
      zin: 'Smeer de volledige kuit in, van net onder de knieplooi tot aan de hiel.',
      arts: 'Gastrocnemius en soleus (triceps surae).',
      foto: 'smeer-kuit.webp',
      fotoKant: 'R',
      tekening: {
        soort: 'spier', aanzicht: 'achter', box: BOX_KUIT, paden: ['CALVES_%'],
      },
    },
    {
      id: 'scheen',
      groep: 'been',
      titel: 'Voorzijde onderbeen',
      sub: '',
      zin: 'Smeer de voorzijde van het onderbeen in, over de volledige voorste onderbeenregio (van knie tot enkel).',
      arts: 'Dekt de tibialis anterior en ook de tibialis posterior (ventrale benadering).',
      foto: 'smeer-onderbeen-voor.webp',
      fotoKant: 'R',
      tekening: {
        soort: 'lichaamsband', aanzicht: 'voor', box: BOX_SCHEEN,
        band: { LEFT: [318, 1004, 194, 300], RIGHT: [512, 1004, 194, 300] },
      },
    },
    {
      // ACHTSTE REGIO, STAAT NIET OP DE POSTER. Toevoeging van de gebruiker;
      // de zin hieronder is van mij, op haar aanwijzing geschreven in dezelfde
      // bewoording als de andere zeven. Zie de kop van dit bestand.
      id: 'voetrug',
      groep: 'been',
      titel: 'Bovenkant van de voet',
      sub: '',
      zin: 'Smeer de bovenkant van de voet in, van de enkel tot aan de tenen.',
      foto: 'smeer-voet-boven.webp',
      fotoKant: 'R',
    },
    {
      id: 'voetmediaal',
      groep: 'been',
      titel: 'Binnenzijde van de voet',
      sub: '',
      zin: 'Smeer de binnenzijde van de voet in.',
      arts: 'Spierbuik van de abductor hallucis.',
      foto: 'smeer-voet-binnen.webp',
      fotoKant: 'R',
      // Als enige een liggend beeld (1747 x 1100); de andere zeven zijn staand.
      // Daardoor komt dit beeld op het briefje kleiner uit dan de rest: het
      // wordt op breedte begrensd en niet op hoogte.
    },
    {
      id: 'voetzool',
      groep: 'been',
      titel: 'Onderkant van de voet',
      sub: '',
      zin: 'Smeer de onderkant van de voet in, van de hiel tot aan de tenen.',
      foto: 'smeer-voet-zool.webp',
      // LET OP: dit is de enige foto van de LINKERvoet. Een zoolaanzicht is het
      // spiegelbeeld van een bovenaanzicht; op het bovenaanzicht en op dit beeld
      // staat de grote teen aan dezelfde kant van het plaatje, dus het kan niet
      // dezelfde voet zijn. De arts heeft bevestigd dat deze de linker is en de
      // andere zeven de rechter. Zet hem dus niet 'gelijk' met de rest.
      fotoKant: 'L',
    },

    // ---- ARM EN SCHOUDER ----
    //
    // TOEGEVOEGD OP VERZOEK VAN DE GEBRUIKER; deze zes staan niet op de poster.
    // De zinnen zijn door mij geschreven, in de bewoording van de posterregio's.
    // De keuze van de regio's volgt de gebruikelijke bovenste-extremiteit-
    // doelspieren bij spasticiteit en dystonie; de arts moet ze nalopen en
    // schrappen of aanvullen wat niet klopt. De spiernamen staan alleen bij
    // 'arts' (keuzescherm), nooit op het briefje.
    //
    // Alle zes hebben een eigen beeld van de RECHTERkant: gemaakte beelden (geen fotografie), in de stijl van de benen.
    // Kant herkennen: handpalm naar je toe en vingers omlaag = duim links in
    // beeld; handrug naar je toe = duim rechts in beeld. Romp van voren: rechter-
    // schouder links in beeld; van achteren rechts.
    //
    // De tekening uit anatomie-data.js blijft staan als terugval, met een band
    // die op de omtrek wordt afgeknipt. Het beeld wint.
    //
    // De banden staan in beeldcoördinaten (vlak van 1024 x 1536), opgemeten op
    // het silhouet: armen los van de romp vanaf y±500, elleboog ±655, pols
    // ±748, hand tot ±836. De band mag ruim zijn; alles buiten de omtrek wordt
    // weggeknipt. Hij mag alleen de romp niet raken.
    {
      id: 'schouderborst',
      groep: 'arm',
      titel: 'Schouder en borst, voorzijde',
      sub: '',
      zin: 'Smeer de voorzijde van de schouder en de borst in.',
      arts: 'Pectoralis major; voorste deel deltoideus.',
      foto: 'smeer-schouder-borst.webp',
      fotoKant: 'R',
      tekening: {
        soort: 'lichaamsband', aanzicht: 'voor', box: BOX_SCHOUDER_VOOR,
        band: { LEFT: [280, 292, 232, 180], RIGHT: [512, 292, 232, 180] },
      },
    },
    {
      id: 'schoudernek',
      groep: 'arm',
      titel: 'Bovenrand van de schouder',
      sub: '',
      zin: 'Smeer de bovenrand van de schouder in, van nek tot schouderkop.',
      arts: 'Trapezius, bovenste deel.',
      foto: 'smeer-schouder-rand.webp',
      fotoKant: 'R',
      tekening: {
        soort: 'lichaamsband', aanzicht: 'achter', box: BOX_SCHOUDER_ACHTER,
        band: { LEFT: [300, 238, 212, 135], RIGHT: [512, 238, 212, 135] },
      },
    },
    {
      id: 'bovenarmvoor',
      groep: 'arm',
      titel: 'Voorzijde bovenarm',
      sub: '',
      zin: 'Smeer de voorzijde van de bovenarm in, van schouder tot elleboog.',
      arts: 'Biceps en brachialis.',
      foto: 'smeer-bovenarm-voor.webp',
      fotoKant: 'R',
      tekening: {
        soort: 'lichaamsband', aanzicht: 'voor', box: BOX_ARM_BOVEN,
        band: { LEFT: [190, 500, 170, 158], RIGHT: [664, 500, 170, 158] },
      },
    },
    {
      id: 'bovenarmachter',
      groep: 'arm',
      titel: 'Achterzijde bovenarm',
      sub: '',
      zin: 'Smeer de achterzijde van de bovenarm in, van schouder tot elleboog.',
      arts: 'Triceps.',
      foto: 'smeer-bovenarm-achter.webp',
      fotoKant: 'R',
      tekening: {
        soort: 'lichaamsband', aanzicht: 'achter', box: BOX_ARM_BOVEN,
        band: { LEFT: [190, 500, 170, 158], RIGHT: [664, 500, 170, 158] },
      },
    },
    {
      id: 'onderarmbinnen',
      groep: 'arm',
      titel: 'Binnenzijde onderarm',
      sub: '',
      // In de anatomische houding (handpalmen naar voren) wijst de buigzijde
      // van de onderarm naar voren; vandaar het vooraanzicht.
      zin: 'Smeer de binnenzijde van de onderarm in, van elleboog tot pols.',
      arts: 'Pols- en vingerbuigers; pronator teres.',
      foto: 'smeer-onderarm-binnen.webp',
      fotoKant: 'R',
      tekening: {
        soort: 'lichaamsband', aanzicht: 'voor', box: BOX_ARM_ONDER,
        band: { LEFT: [180, 658, 170, 90], RIGHT: [674, 658, 170, 90] },
      },
    },
    {
      id: 'hand',
      groep: 'arm',
      titel: 'Handpalm en duimmuis',
      sub: '',
      zin: 'Smeer de handpalm en de duimmuis in.',
      arts: 'Duimmuis; adductor pollicis.',
      foto: 'smeer-hand.webp',
      fotoKant: 'R',
      tekening: {
        soort: 'lichaamsband', aanzicht: 'voor', box: BOX_HAND,
        band: { LEFT: [170, 748, 180, 88], RIGHT: [674, 748, 180, 88] },
      },
    },

    {
      // DE OPEN PLEK. Als enige regio zonder meegeleverde foto en zonder
      // tekening. Hier zet de gebruiker zelf een foto in — camera of bestand —
      // en markeert daarop waar de creme moet komen, met hetzelfde vlak als bij
      // de andere regio's. Bedoeld voor alles wat niet onder de vijftien
      // regio's hierboven valt.
      //
      // Zonder foto heeft deze regio niets te laten zien: op het scherm staat
      // er dan een leeg vak, en printen wordt tegengehouden. Zie emPrint in
      // index.html.
      id: 'eigen',
      groep: 'anders',
      titel: 'Andere locatie',
      sub: '',
      zin: 'Smeer het gemarkeerde gebied op de foto in.',
    },
  ];

  // Het kader bovenaan de oorspronkelijke instructie. In de schermafbeelding staan de woorden
  // "over het" in lichtere letters, alsof ze zijn doorgehaald; de zin is hier
  // overgenomen zoals hij gelezen hoort te worden.
  var INTRO = [
    "Smeer de zalf op de aangegeven regio('s), over het gehele gekleurde gebied.",
    "Bij injecties in meerdere spieren: smeer alle relevante regio's in.",
  ];

  var VOORAF = 'Minimaal 60 minuten voor de behandeling aanbrengen.';

  var ALGEMEEN = [
    "Breng een dikke laag Emla® crème aan op de aangegeven regio('s) en smeer goed uit.",
    'Dek eventueel af met een niet-luchtdoorlatende folie (bijv. huishoudfolie) en fixeer met een pleister.',
    'Laat minimaal 60 minuten zitten (langer mag, maximaal 4 uur).',
    'De folie blijft om tot aan de behandeling.',
    'Alleen op de huid aanbrengen. Niet op open wonden of geïrriteerde huid.',
    'Bij vragen kunt u contact opnemen met het revalidatieteam.',
  ];

  var LETOP = [
    'Gebruik uitsluitend Emla® crème (lidocaïne/prilocaïne).',
    'Vermijd contact met ogen, mond en slijmvliezen.',
    'Bij huidirritatie: afspoelen en contact opnemen.',
    'Niet aanbrengen bij bekende overgevoeligheid voor lidocaïne, prilocaïne of andere amide-type lokale anaesthetica.',
    'Volg altijd het persoonlijke advies van de behandelend arts.',
  ];

  // "Hoe dik is een dikke laag" — doorsnede: huid, laag crème, folie erover.
  var DIKTE_SVG =
    '<svg viewBox="0 0 200 86" role="img" aria-label="Doorsnede: een dikke laag crème met folie erover">' +
    '<path class="em-folie" d="M18,30 Q100,8 182,30"/>' +
    '<path class="em-creme" d="M30,60 Q36,30 60,30 L140,30 Q164,30 170,60 Z"/>' +
    '<rect class="em-huidlaag" x="14" y="60" width="172" height="14" rx="5"/>' +
    '<path class="em-pleister" d="M14,30 L30,26"/>' +
    '<path class="em-pleister" d="M186,30 L170,26"/>' +
    '<path class="em-maat" d="M24,30 L24,60"/>' +
    '<text class="em-maattekst" x="8" y="48">dik</text>' +
    '<text class="em-maattekst" x="86" y="13">folie</text>' +
    '<text class="em-maattekst" x="84" y="71">huid</text>' +
    '</svg>';

  global.EMLA = {
    vooraf: VOORAF,
    intro: INTRO,
    regios: REGIOS,
    algemeen: ALGEMEEN,
    letop: LETOP,
    dikteSvg: DIKTE_SVG,
  };
})(typeof window !== 'undefined' ? window : this);
