// Practice sets. k: in = type the answer, ch = choose, or = put the blocks in order.
// in: question | answer / other accepted answer | explanation
// ch: question | *right ; wrong ; wrong | explanation     or: English | block + block | other accepted sentence
const SETS = [
// ---------- DEEL 7
{id:'7a',d:7,u:'1B',t:'Pain and prepositions',k:'ch',n:'Kies het juiste woord.',i:`
Ik heb pijn ___ mijn rug. | *in ; van ; door | pijn hebben in / aan + body part
Hij heeft last ___ zijn maag. | *van ; aan ; met | last hebben van
Dokter, mijn knie ___ pijn. | *doet ; heeft ; is | Body part + doet pijn. Person + heeft pijn.
Mijn ogen ___ pijn. | *doen ; hebben ; doet | Plural subject: doen pijn
Ik kan niet slapen, want ik ___ keelpijn. | *heb ; ben ; doe | You have keelpijn, hoofdpijn, rugpijn
Ze ligt al een week ___ bed. | *in ; aan ; uit | in bed liggen
Heb je iets ___ de koorts? | *tegen ; voor ; van | medicine tegen something
De zieke heeft geen zin ___ eten. | *in ; om ; aan | zin hebben in + noun
Doe het raam open. Ik heb ___ zo warm. | *het ; me ; er | het warm / koud hebben
Hoe ___ hij eruit? - Groot en mager. | *ziet ; kijkt ; lijkt | eruitzien = to look`},
{id:'7b',d:7,u:'2A',t:'Reflexive pronouns',k:'in',n:'Vul het reflexief pronomen in: me, je, zich of ons.',i:`
Ik voel ___ vandaag veel beter. | me / mij | ik: me
Jullie moeten ___ haasten. | je | jullie: je
Mijn broer scheert ___ elke ochtend. | zich | hij: zich
Wij hebben ___ goed geamuseerd op het feest. | ons | wij: ons
Vergis je ___ niet? | je | jij: je. Here the first je is the subject.
De kinderen vervelen ___ als het regent. | zich | ze: zich
Mevrouw, voelt u ___ niet goed? | zich / u | u: zich (u is also used)
Ik herinner ___ zijn naam niet meer. | me / mij | zich herinneren
Kleed ___ vlug aan, we zijn te laat! | je | Imperative of a reflexive verb always takes je
We moeten ___ nog wassen. | ons | wij: ons`},
{id:'7c',d:7,u:'2A',t:'Reflexive verbs: word order',k:'or',n:'Zet de woorden in de juiste volgorde.',i:`
Yesterday I had a good time. | Gisteren + heb + ik + me + goed + geamuseerd
Don't you shave any more? | Scheer + je + je + niet + meer
He says that he does not feel well. | Hij + zegt + dat + hij + zich + niet + goed + voelt
We hurried to the station. | We + hebben + ons + naar het station + gehaast
I think that you are mistaken. | Ik + denk + dat + je + je + vergist
Has she already washed? | Heeft + ze + zich + al + gewassen
On Sunday they are always bored. | Op zondag + vervelen + ze + zich + altijd
Do you know if he remembers me? | Weet je + of + hij + zich + mij + herinnert`},
{id:'7d',d:7,u:'2B',t:'Perfectum with deel 7 verbs',k:'in',n:'Vul het participium in.',i:`
Hij heeft bij het skiën zijn been ___ . (breken) | gebroken | breken, brak, gebroken
De chirurg heeft haar gisteren ___ . (opereren) | geopereerd | -eren verbs: ge- + stem + d
We hebben ons vreselijk ___ . (vervelen) | verveeld | ver- : no ge-
De arts heeft de patiënt lang ___ . (onderzoeken) | onderzocht | onder- without stress: no ge-
De firma heeft tien mensen ___ . (ontslaan) | ontslagen | ont- : no ge-
Ze hebben hem met de ziekenwagen ___ . (wegbrengen) | weggebracht | Separable: weg + ge + bracht
Wat is er vannacht ___ ? (gebeuren) | gebeurd | gebeuren takes zijn; ge- is already there
Ik heb het rapport nog niet ___ . (bekijken) | bekeken | be- : no ge-
Heb je je al ___ ? (aankleden) | aangekleed | aan + ge + kleed
De dokter heeft pillen ___ . (voorschrijven) | voorgeschreven | voor + ge + schreven
De lonen zijn ___ . (stijgen) | gestegen | stijgen takes zijn
Paolo is op de bank in slaap ___ . (vallen) | gevallen | vallen takes zijn`},
{id:'7e',d:7,u:'3B',t:'helemaal niet or helemaal geen',k:'ch',n:'Kies: helemaal niet of helemaal geen.',i:`
Ik ben ___ moe. | *helemaal niet ; helemaal geen | Before an adjective: niet
Zij heeft ___ auto. | *helemaal geen ; helemaal niet | een auto becomes geen auto
Dat boek vind ik ___ interessant. | *helemaal niet ; helemaal geen | Adjective: niet
We hebben vandaag ___ tijd. | *helemaal geen ; helemaal niet | Noun without article: geen
Hij woont ___ in Gent. | *helemaal niet ; helemaal geen | Before a preposition group: niet
Er zijn ___ problemen. | *helemaal geen ; helemaal niet | Indefinite plural: geen
Ik ken die man ___ . | *helemaal niet ; helemaal geen | Definite object: niet, after the object
Ze drinkt ___ koffie. | *helemaal geen ; helemaal niet | Uncountable noun without article: geen`},
{id:'7f',d:7,u:'4A',t:'Imperative: forming orders',k:'in',n:'Maak een bevel zonder subject. Voorbeeld: Je moet wachten. → Wacht!',i:`
Je moet hier komen. | Kom hier | Imperative = stem
Je moet je haasten. | Haast je | Reflexive: always + je
Je moet stil zijn. | Wees stil | zijn is irregular: wees
Je mag niet weglopen. (loop …) | Loop niet weg | Separable: prefix goes to the end
Je moet dit boek lezen. | Lees dit boek | lezen: stem lees
Je moet de deur opendoen. | Doe de deur open | open goes to the end
Je moet op die stoel gaan zitten. | Ga op die stoel zitten | ga … zitten
Je mag niet bang zijn. | Wees niet bang | wees + niet
Je moet het licht uitdoen. | Doe het licht uit | uit goes to the end
Je moet je tanden poetsen. | Poets je tanden | stem: poets`},
{id:'7g',d:7,u:'4B',t:'eens even, maar or toch',k:'ch',n:'Welk woord past bij de situatie?',i:`
Friendly request: Kom ___ hier, ik wil je iets tonen. | *eens even ; maar ; toch | eens / even = friendly request
Permission: Neem ___ een koekje. Er zijn er genoeg. | *maar ; toch ; eens even | maar = advice, permission, encouragement
Pleading, irritated: Luister ___ naar mij! Ik vraag het al drie keer. | *toch ; maar ; eens even | toch = compelling request
Encouraging: Vertel het ___ . Ik luister. | *maar ; toch alsjeblieft ; even | maar encourages
Pleading: Wees ___ niet zo pessimistisch! | *toch ; even ; eens | toch = strong appeal
Friendly request: Wacht ___ , ik ben bijna klaar. | *even ; toch ; maar niet | even = a moment
Reassuring advice: Maak je ___ geen zorgen. | *maar ; even ; eens even | maar = advice
Compelling: Help me ___ ! | *toch alsjeblieft ; maar even niet ; eens maar | toch alsjeblieft is the strongest`},
{id:'7h',d:7,u:'5A',t:'Polite imperative with u',k:'in',n:'Maak een beleefd verzoek met u. Voorbeeld: (binnenkomen) → Komt u binnen.',i:`
(gaan zitten, met maar) | Gaat u maar zitten | verb + t, then u, then maar
(even wachten) | Wacht u even | stem already ends in t: wacht
(het raam dichtdoen, met alstublieft) | Doet u alstublieft het raam dicht / Doet u het raam dicht, alstublieft / Doet u het raam alstublieft dicht | dicht at the end
(eens luisteren) | Luistert u eens | luistert u
(veel rusten, met maar) | Rust u maar veel | stem ends in t: rust
(uw naam spellen, met even) | Spelt u even uw naam / Spelt u uw naam even | spelt u
(het maar zeggen) | Zegt u het maar | standard phrase in shops
(naar huis gaan, met nu maar) | Gaat u nu maar naar huis | gaat u`},
{id:'7i',d:7,u:'5C',t:'Orders with moeten and mogen',k:'in',n:'Herschrijf met moeten of mogen. Begin met het gegeven woord.',i:`
Rust veel. (Je …) | Je moet veel rusten | moeten + infinitive at the end
Drink geen alcohol. (Je …) | Je mag geen alcohol drinken | Forbidding: mogen + geen
Ga eens naar de dokter. (Je …) | Je moet eens naar de dokter / Je moet eens naar de dokter gaan | friendly: moet eens
Rook hier niet. (U …) | U mag hier niet roken | Forbidding: mogen + niet
Verzorg je goed. (Je …) | Je moet je goed verzorgen | reflexive je stays
Eet geen chocolade. (Jullie …) | Jullie mogen geen chocolade eten | jullie mogen
Luister eens even. (Je …) | Je moet eens even luisteren | eens even before the infinitive
Kom niet te laat. (Je …) | Je mag niet te laat komen | mogen + niet`},
{id:'7j',d:7,u:'6B',t:'Hope, sympathy and warnings',k:'ch',n:'Kies de juiste reactie of het juiste woord.',i:`
___ wordt het morgen mooi weer. | *Hopelijk ; Ik hoop ; Hoop ik | Hopelijk + verb
___ dat je snel beter wordt. | *Ik hoop ; Hopelijk ; Hoop ik | Ik hoop dat …
Je komt toch op tijd, ___ ? | *hoop ik ; hopelijk dat ; ik hoop | …, hoop ik at the end
"Komt hij morgen?" - "___" | *Ik hoop het. ; Ik hoop dat. ; Hopelijk ik. | Ik hoop het / Dat hoop ik
"Ik lig met griep in bed." | *Veel beterschap! ; Graag gedaan! ; Smakelijk! | Wishing a good recovery
"Mijn been is gebroken." | *Wat erg! ; Dat valt mee. ; Proost! | Expressing compassion
You see a car coming: | *Pas op! ; Laat eens horen! ; Kop op! | Warning
Your friend looks unhappy: | *Wat scheelt er? ; Hoe spel je dat? ; Dat geeft niet. | Asking what's wrong
You want to hear someone's story: | *Vertel eens! ; Voorzichtig! ; Arme jongen! | Inviting to speak`},
{id:'7k',d:7,u:'H',t:'From verb to noun',k:'in',n:'Geef het substantief met de of het.',i:`
stijgen | de stijging | All nouns in -ing are de-words
verzekeren | de verzekering | -ing: de
onderzoeken | het onderzoek | het
ontslaan | het ontslag | het
helpen | de hulp | de
hopen | de hoop | stem
leven | het leven | infinitive as noun: het
groeien | de groei | stem: de
oplossen | de oplossing | -ing: de
antwoorden | het antwoord | het
kiezen | de keuze | de
wensen | de wens | stem: de
voorschrijven | het voorschrift | het
waarschuwen | de waarschuwing | -ing: de`},
{id:'7l',d:7,u:'7A',t:'Social security in Belgium',k:'ch',n:'Lezen: wat klopt volgens de tekst in het tekstboek (p. 194-195)?',i:`
Wie betaalt voor de sociale zekerheid van werknemers? | *werknemers, werkgevers en de staat ; alleen de staat ; alleen de werknemers | All three pay
Wat krijgen gezinnen met kinderen elke maand? | *kinderbijslag ; pensioen ; een attest | kinderbijslag = child benefit
Wat krijgt een zelfstandige niet als hij werkloos wordt? | *financiële steun ; later een pensioen ; kinderbijslag | No unemployment support
Wie helpt mensen die uit de boot vallen? | *het O.C.M.W. ; het VBO ; de vakbond | There is one in every municipality
Waarom wordt de groep actieven kleiner? | *De bevolking wordt ouder. ; De lonen dalen. ; Er zijn te veel jongeren. | More pensioners, fewer people working
Wat is een gevolg van de hoge loonkosten? | *België kan moeilijk concurreren met lage-loonlanden. ; Er zijn meer werknemers nodig. ; Pensioenen verdwijnen. | See the second text
Wat willen de politieke partijen? | *de sociale zekerheid hervormen ; de sociale zekerheid stoppen ; de lonen verhogen | hervormen = reform`},
{id:'7m',d:7,u:'3A',t:'Work and news vocabulary',k:'in',n:'Vul het juiste woord in. De eerste letter is gegeven.',i:`
Iemand zonder werk is w___ . | werkloos | 
De baas van een bedrijf is de w___ . | werkgever | werkgever gives work, werknemer takes it
50 procent is de h___ . | helft | 
Als je veel werkt, wil je ook goed v___ . | verdienen | 
De treinen rijden niet: er is een s___ . | staking | 
Het aantal werklozen is niet gestegen maar g___ . | gedaald | dalen, gedaald, with zijn
Er is een zwaar o___ gebeurd op de E40: twee doden. | ongeval / ongeluk | 
De baas heeft hem o___ . Nu zoekt hij een nieuwe baan. | ontslagen | 
Hij heeft een goede b___ bij een bank. | baan | 
Voor die pillen heb je een v___ van de dokter nodig. | voorschrift | 
Voor je werkgever schrijft de dokter een a___ . | attest | `},
// ---------- DEEL 8
{id:'8a',d:8,u:'1A',t:'Comparative forms',k:'in',n:'Geef de comparatief.',i:`
groot | groter | open syllable: one o
dik | dikker | double the consonant
duur | duurder | ends in -r: + der
goed | beter | irregular
veel | meer | irregular
weinig | minder | irregular
graag | liever | irregular
lief | liever | f becomes v
wijs | wijzer | s becomes z
ver | verder | ends in -r: + der
vaak | vaker | open syllable
gezellig | gezelliger | + er
donker | donkerder | ends in -r: + der
boos | bozer | s becomes z, one o`},
{id:'8b',d:8,u:'1B',t:'Comparative before a noun',k:'in',n:'Vul de comparatief in de juiste vorm in.',i:`
Ze zoeken een ___ appartement. (groot) | groter | een + het-word: no -e
We willen een ___ kamer. (licht) | lichtere | de-word: + e
Dit is het ___ boek van de twee. (interessant) | interessantere | het + adjective: + e
Er zijn dit jaar ___ werklozen. (weinig) | minder | minder and meer never get -e
Hij rijdt met een ___ auto dan ik. (duur) | duurdere | de auto: + e
Jongeren willen ___ lonen. (hoog) | hogere | plural: + e
Ik heb nog nooit ___ bier gedronken. (goed) | beter | het bier, no article: no -e
We hebben ___ tijd nodig. (veel) | meer | meer never gets -e
Het bedrijf zoekt ___ personeel. (goedkoop) | goedkoper | het personeel, no article: no -e
Dat zijn ___ mensen dan wij. (oud) | oudere | plural: + e`},
{id:'8c',d:8,u:'2B',t:'dan or als, hij or hem',k:'ch',n:'Kies het juiste woord.',i:`
Mijn zus is ouder ___ ik. | *dan ; als | After a comparative: dan
Hij is even groot ___ zijn vader. | *als ; dan | even … als
Dit boek is niet zo dik ___ dat boek. | *als ; dan | niet zo … als
Ze werkt minder ___ haar collega. | *dan ; als | minder is a comparative
Jan is sterker dan ___ . | *zij ; haar | Compared with the subject: subject form
Ik vind Lisa aardiger dan ___ . | *hem ; hij | Compared with the object: object form
Paolo is even oud als ___ . | *ik ; mij | Compared with the subject
Ik ken jou beter dan ___ . | *haar ; zij | Compared with the object jou
Bier is hier goedkoper ___ water. | *dan ; als | Comparative: dan
Ze is net ___ slim als haar broer. | *zo ; dan | net zo … als`},
{id:'8d',d:8,u:'3A',t:'Superlatives',k:'in',n:'Vul de superlatief in.',i:`
In de winter zijn de dagen het ___ . (kort) | kortst | het + -st
Welke wijn drink je het ___ ? (graag) | liefst | graag, liever, het liefst
Dit is de ___ straat van de stad. (lang) | langste | before a noun: -ste
Van al mijn vrienden is Bert het ___ . (pessimistisch) | meest pessimistisch | -isch: het meest
Zij heeft de ___ fouten gemaakt. (weinig) | minste | weinig, minder, minst
Dat was het ___ restaurant van Antwerpen. (goed) | beste | goed, beter, best
Wie eet het ___ ? (veel) | meest | veel, meer, meest
Oude mensen zijn vaak het ___ . (wijs) | wijst | only one s: wijst
Dat is de ___ oplossing. (praktisch) | meest praktische | meest + adjective + e
Het boek ligt op het ___ rek. (boven) | bovenste | prepositions can get -ste
Ik zie hem het ___ op maandag. (vaak) | vaakst | vaak, vaker, vaakst`},
{id:'8e',d:8,u:'3B',t:'die or dat',k:'ch',n:'Vul het relatief pronomen in.',i:`
Het boek ___ op de tafel ligt, is van mij. | *dat ; die | het boek: dat
De vrouw ___ daar staat, is mijn tante. | *die ; dat | de vrouw: die
De kinderen ___ buiten spelen, maken veel lawaai. | *die ; dat | plural: die
Een bedrijf ___ winst maakt, zoekt personeel. | *dat ; die | het bedrijf: dat
Ken je iemand ___ Spaans spreekt? | *die ; dat | person: die
Het huis ___ ze gekocht hebben, is oud. | *dat ; die | het huis: dat
De boeken ___ ik lees, zijn in het Nederlands. | *die ; dat | plural is always die
Het meisje ___ naast me zit, komt uit Brazilië. | *dat ; die | het meisje: dat
De trein ___ om acht uur vertrekt, is altijd vol. | *die ; dat | de trein: die
Dit is het hemd ___ me het best staat. | *dat ; die | het hemd: dat`},
{id:'8f',d:8,u:'3B',t:'Building relative clauses',k:'or',n:'Zet de woorden in de juiste volgorde.',i:`
The man who lives here is a doctor. | De man + die + hier + woont + is + dokter
The jacket that you bought is beautiful. | Het jasje + dat + je + hebt gekocht + is + mooi
That is the best film that I have ever seen. | Dat is + de beste film + die + ik + ooit + heb gezien
He works for a boss who likes his staff. | Hij werkt + voor een baas + die + van zijn personeel + houdt
The shoes that are standing there are mine. | De schoenen + die + daar + staan + zijn + van mij
I am looking for a job that is not boring. | Ik zoek + een job + die + niet vervelend + is
The report that he wrote is wrong. | Het rapport + dat + hij + heeft geschreven + klopt + niet`},
{id:'8g',d:8,u:'3C',t:'Purpose with om … te',k:'in',n:'Herschrijf met om … te + infinitief. Begin met Om.',i:`
Omdat ik brood wil kopen. | Om brood te kopen | om + object + te + infinitive
Omdat hij wil uitrusten. | Om uit te rusten | separable: te goes in the middle
Omdat we een film willen zien. | Om een film te zien | 
Omdat ze haar verjaardag wil vieren. | Om haar verjaardag te vieren | 
Omdat ik even wil nadenken. | Om even na te denken | na + te + denken
Omdat ik me niet wil vergissen. | Om me niet te vergissen | reflexive pronoun right after om
Omdat hij op tijd wil komen. | Om op tijd te komen | 
Omdat we met de baas willen afspreken. | Om met de baas af te spreken | af + te + spreken
Omdat ze meer geld wil verdienen. | Om meer geld te verdienen | `},
{id:'8h',d:8,u:'4A',t:'waarover or over wie',k:'in',n:'Maak het vraagwoord bij het onderstreepte deel. Voorbeeld: Ik denk aan [mijn werk]. → Waaraan',i:`
We praten over [de vakantie]. | Waarover | thing: waar + preposition
Ze wacht op [haar vriend]. | Op wie | person: preposition + wie
Hij kijkt naar [een film]. | Waarnaar | thing
Ik schrijf met [een pen]. | Waarmee | met becomes mee
Ik denk aan [mijn moeder]. | Aan wie | person
Dit boek gaat over [Antwerpen]. | Waarover | thing or topic
Hij lijkt op [zijn vader]. | Op wie | person
De sleutel zit in [die tas]. | Waarin | waar + in
Hij houdt van [muziek]. | Waarvan | waar + van
Ze is getrouwd met [een Belg]. | Met wie | person`},
{id:'8i',d:8,u:'5C',t:'Materials',k:'in',n:'Vul het stofadjectief in.',i:`
een ___ rok (wol) | wollen | noun + en
een ___ hemd (katoen) | katoenen | + en, never -e
een ___ riem (leer) | leren | one e in open syllable
een ___ zak (plastic) | plastic | plastic does not change
een ___ das (zijde) | zijden | zijden
een ___ ring (goud) | gouden | + en
___ kousen (nylon) | nylon | nylon does not change
een ___ tafel (hout) | houten | + en
een ___ lepel (zilver) | zilveren | + en`},
{id:'8j',d:8,u:'5C',t:'In the clothes shop',k:'ch',n:'Kies het juiste woord.',i:`
Welke ___ hebt u? - Medium. | *maat ; mouw ; stof | maat = size
Mag ik dit jasje even ___ ? | *passen ; staan ; dragen | passen = try on
Die kleur ___ je heel goed. | *staat ; draagt ; zit | het staat je = it suits you
Deze schoenen ___ niet comfortabel. | *zitten ; staan ; kijken | comfortabel zitten
Deze das past goed ___ je hemd. | *bij ; aan ; op | passen bij = match
Hoeveel kost dit? Ik zie geen ___ . | *prijskaartje ; spiegel ; knoop | price tag
Hij ___ altijd een hoed. | *draagt ; past ; trekt | dragen = wear
Het is koud. ___ een trui aan! | *Trek ; Draag ; Pas | aantrekken = put on
De ___ van dit hemd zijn te kort. | *mouwen ; maten ; knopen | sleeves
Een rode broek? Daarmee ___ je zeker op. | *val ; sta ; zit | opvallen = stand out`},
{id:'8k',d:8,u:'6A',t:'wat or wat een',k:'ch',n:'Kies: wat of wat een.',i:`
___ mooi! | *Wat ; Wat een | Adjective alone: wat
___ lekkere soep! | *Wat een ; Wat | Adjective + noun: wat een
___ mooie kleuren! | *Wat een ; Wat | Plural also takes wat een
___ gezellig hier! | *Wat ; Wat een | Adjective alone
___ duur restaurant! | *Wat een ; Wat | Adjective + noun
Ik zou graag nog ___ water hebben. | *wat ; wat een | wat = a little, some
___ leuk dat je er bent! | *Wat ; Wat een | Adjective alone
___ toestand! | *Wat een ; Wat | Noun: wat een`},
{id:'8l',d:8,u:'6B',t:'zou or zouden',k:'in',n:'Vul in: zou of zouden.',i:`
Ik ___ graag een koffie willen. | zou | singular: zou
___ jullie met ons willen meegaan? | Zouden | plural: zouden
Hij ___ liever in Gent wonen. | zou | wish or preference
We ___ beter een taxi nemen. | zouden | suggestion
___ ze ziek zijn? Ze neemt haar telefoon niet op. | Zou | doubt; neemt shows that ze is singular
Mijn ouders ___ graag een groter huis hebben. | zouden | plural
___ je me even kunnen helpen? | Zou | polite request
Wat ___ jij doen? | zou | singular`},
{id:'8m',d:8,u:'2A',t:'Reacting: blame, courage, toasts',k:'ch',n:'Wat zeg je?',i:`
Your friend lost his job and has no hope left: | *Kop op! ; Proost! ; Pas op! | Encouraging
The food arrives. You say to your guests: | *Smakelijk! ; Beterschap! ; Hou moed! | Enjoy your meal
You raise your glass: | *Op je gezondheid! ; Eet smakelijk! ; Dat is jouw schuld! | Toast
You missed the train because he was slow: | *Dat is jouw schuld! ; Zal ik doen. ; Proost! | Accusing
You correct yourself: Hij komt morgen. ___ , overmorgen. | *Of nee ; Kop op ; Zou ik zeggen | Correcting your own words
You state your conviction: Dat is veel gezonder, ___ . | *zou ik zeggen ; hopelijk ; of liever | zou ik zeggen / denken
You correct yourself: Ik zie hem niet vaak. ___ , nooit. | *Of beter ; Echt waar ; Hoezo | of beter, of liever
The waiter asks if you liked the meal: | *Heeft het gesmaakt? ; Hebt u gereserveerd? ; Past het? | smaken = to taste`},
{id:'8n',d:8,u:'7A',t:'The Belgian economy',k:'ch',n:'Lezen: wat klopt volgens de tekst in het tekstboek (p. 224-226)?',i:`
In welke sector werken de meeste Belgen? | *in de diensten ; in de landbouw ; in de industrie | About 70% in services
Waar vind je de grootste landbouwbedrijven? | *in het noorden van Wallonië ; in Vlaanderen ; aan de kust | Rich soil there
Hoe zijn landbouwbedrijven in Vlaanderen meestal? | *klein en familiaal ; heel groot ; er zijn er geen | Small family farms, intensive
Welke industrie is typisch voor Zuidwest-Vlaanderen? | *de textielindustrie ; de staalindustrie ; de steenkool | Many small and medium-sized companies
Welke Waalse steden waren belangrijke industriële centra? | *Luik en Charleroi ; Gent en Zeebrugge ; Namen en Bergen | Coal, iron and steel
Naar welke landen exporteert België het meest? | *de buurlanden ; Amerika en Azië ; Zweden | The neighbouring countries
Waarom zijn er in België weinig stakingsdagen? | *door de automatische indexkoppeling ; omdat staken verboden is ; omdat er geen vakbonden zijn | Wages follow prices automatically
Hoeveel grote vakbonden zijn er? | *drie ; één ; zeven | Catholic, socialist and liberal`},
{id:'8o',d:8,u:'H',t:'Prepositions',k:'ch',n:'Kies de juiste prepositie.',i:`
Ik wacht al een uur ___ de bus. | *op ; voor ; aan | wachten op
Hij is getrouwd ___ een Spaanse. | *met ; aan ; op | getrouwd met
We gaan ___ de trein naar zee. | *met ; in ; op | transport: met
Ze denkt veel na ___ haar toekomst. | *over ; aan ; op | nadenken over
Hij houdt niet ___ vis. | *van ; aan ; met | houden van
Zijn huis staat ___ de kust. | *aan ; op ; in | aan de kust
Ze heeft geen interesse ___ sport. | *in ; aan ; van | interesse in
We gaan volgende week ___ vakantie. | *op ; in ; naar | op vakantie, or met vakantie
Bert was verliefd ___ Els. | *op ; met ; aan | verliefd op
We genieten ___ de zon. | *van ; aan ; met | genieten van`},
{id:'8p',d:8,u:'5B',t:'Clothes and daily words',k:'in',n:'Vul het juiste woord in. De eerste letter is gegeven.',i:`
Een r___ houdt je broek op. | riem | 
Als je iets past, kijk je in de s___ . | spiegel | 
Een broek met een gat is k___ . | kapot | 
Niet moeilijk, heel simpel: e___ . | eenvoudig | 
Aan je voeten draag je s___ en schoenen. | sokken | 
In de winter draag je een warme m___ op je hoofd. | muts | 
Over een korte tijd = b___ . | binnenkort | 
In een restaurant vraag je op het einde de r___ . | rekening | 
Er is een k___ van mijn hemd gevallen. | knoop | 
Een andere baan zoeken = s___ . | solliciteren | `},
{id:'8q',d:8,u:'H',t:'Adjectives in -end',k:'in',n:'Vorm het adjectief van het werkwoord. Voorbeeld: een jas die opvalt → een opvallende jas',i:`
een kleur die opvalt: een ___ kleur | opvallende | infinitive + d, + e before a de-word
een kind dat slaapt: een ___ kind | slapend | een + het-word: no -e
water dat kookt: ___ water | kokend | het water, no article: no -e
de week die volgt: de ___ week | volgende | 
prijzen die stijgen: ___ prijzen | stijgende | plural: + e
resultaten die tegenvallen: ___ resultaten | tegenvallende | 
een verhaal dat boeit: een ___ verhaal | boeiend | het verhaal: no -e`},
{id:'8r',d:8,u:'5B',t:'moeten, willen, kunnen, zullen',k:'ch',n:'Kies het hulpwerkwoord dat hetzelfde zegt.',i:`
Het is tijd om te vertrekken. = Ik ___ vertrekken. | *moet ; wil ; mag | obligation: moeten
Ik heb zin om te dansen. = Ik ___ dansen. | *wil ; moet ; kan | wanting: willen
Ik heb geen tijd om te koken. = Ik ___ niet koken. | *kan ; wil ; zal | possibility: kunnen
Goed, ik neem de bus wel. = Ik ___ de bus nemen. | *zal ; moet ; mag | promise or decision: zullen
Het is verboden te parkeren. = Je ___ hier niet parkeren. | *mag ; wil ; zal | permission: mogen
Ze heeft leren zwemmen. = Ze ___ zwemmen. | *kan ; zal ; moet | ability: kunnen`},
// ---------- DEEL 9
{id:'9a',d:9,u:'1',t:'Imperfectum: regular verbs',k:'in',n:'Geef het imperfectum in de juiste vorm.',i:`
ik (werken) | werkte | k is in 't fokschaap: -te
wij (bellen) | belden | -den
hij (wachten) | wachtte | stem ends in t: tt
zij, enkelvoud (antwoorden) | antwoordde | stem ends in d: dd
jullie (praten) | praatten | praat + ten
ik (reizen) | reisde | z in the infinitive: -de, written s
wij (leven) | leefden | v in the infinitive: -de, written f
hij (missen) | miste | s: -te
ik (studeren) | studeerde | -de
ze, meervoud (dansen) | dansten | s: -te
zij, enkelvoud (beloven) | beloofde | v in the infinitive: -de
wij (koken) | kookten | k: -te
het (regenen) | regende | -de
ik (zich haasten) | haastte me | haast + te`},
{id:'9b',d:9,u:'3A',t:'Imperfectum: irregular verbs',k:'in',n:'Zet het werkwoord in het imperfectum.',i:`
Hij ___ ziek en bleef thuis. (zijn) | was | was, waren
Wij ___ geen tijd. (hebben) | hadden | had, hadden
Ze ___ dat ze moe was. (zeggen) | zei | zei, zeiden
Ik ___ een oude vriend in de stad. (zien) | zag | zag, zagen
De kinderen ___ naar huis. (gaan) | gingen | ging, gingen
Hij ___ het antwoord niet. (weten) | wist | wist, wisten
We ___ een taxi. (nemen) | namen | short a becomes long: namen
Toen ___ de telefoon. (gaan) | ging | 
Ze ___ te laat. (komen, meervoud) | kwamen | kwam, kwamen
Ik ___ niet slapen. (kunnen) | kon | kon, konden
Hij ___ een cadeau voor haar. (kopen) | kocht | kocht, kochten
Wie ___ de deur open? (doen) | deed | deed, deden
We ___ de hele avond thuis. (blijven) | bleven | bleef, bleven
Ze ___ naar de sterren. (kijken, enkelvoud) | keek | keek, keken`},
{id:'9c',d:9,u:'1',t:'toen, dan, als or wanneer',k:'ch',n:'Kies het juiste woord.',i:`
___ ik klein was, woonde ik in een dorp. | *Toen ; Als ; Dan | One period in the past: toen
Eerst eten we en ___ gaan we wandelen. | *dan ; toen ; als | Present or future: dan
Hij belde aan. ___ ging de deur open. | *Toen ; Dan ; Als | Past: toen
___ ik ziek was, bracht mijn moeder altijd soep. (telkens) | *Als ; Toen ; Dan | Every time in the past: als
___ hij thuiskwam, was het al donker. | *Toen ; Als ; Dan | One moment in the past
___ het morgen regent, blijven we thuis. | *Als ; Toen ; Dan | Condition: als
Weet jij ___ de trein vertrekt? | *wanneer ; toen ; als | Indirect question: wanneer
Vorig jaar was ik in Rome. ___ was het heel warm. | *Toen ; Dan ; Als | Past: toen`},
{id:'9d',d:9,u:'3A',t:'Sentences with toen',k:'or',n:'Zet de woorden in de juiste volgorde.',i:`
When I came home, the phone rang. | Toen + ik + thuiskwam + ging + de telefoon
When she opened the door, she saw a dog. | Toen + ze + de deur + opendeed + zag + ze + een hond
I was ten when we moved. | Ik + was + tien + toen + we + verhuisden
When he was young, he never had money. | Toen + hij + jong + was + had + hij + nooit geld
Then she told me everything. | Toen + vertelde + ze + me + alles
When the match began, we were still eating. | Toen + de match + begon + waren + we + nog + aan het eten
Because he was late, he took a taxi. | Omdat + hij + te laat + was + nam + hij + een taxi`},
{id:'9e',d:9,u:'2A',t:'niet hoeven te',k:'in',n:'Zeg dat het niet nodig is. Gebruik hoeven.',i:`
Moet ik wachten? - Nee, je ___ niet te wachten. | hoeft | hoeven + niet + te
Moet ik betalen? - Nee, dat ___ niet. | hoeft | dat hoeft niet
Moeten we vroeg opstaan? - Nee, jullie hoeven niet vroeg ___ . | op te staan | te between the two parts
Moet hij komen? - Nee, hij hoeft niet ___ . | te komen | te + infinitive
Gisteren ___ ik niet te werken. | hoefde | past: hoefde
Je hoeft maar één tekst ___ lezen. | te | maar = only, so hoeven is possible
Moeten we iets meebrengen? - Nee, jullie hoeven niets ___ . | mee te brengen | mee + te + brengen
Je hoeft het licht niet ___ . (uitdoen) | uit te doen | uit + te + doen`},
{id:'9f',d:9,u:'2A',t:'hoeven or moeten',k:'ch',n:'Kies het juiste werkwoord.',i:`
Je ___ morgen niet te komen. | *hoeft ; moet | Negative with te: hoeven
Je ___ echt eens naar de dokter gaan. | *moet ; hoeft | Positive: moeten
Ik ___ alleen nog dit formulier in te vullen. | *hoef ; moet | alleen + te: hoeven
We ___ om acht uur op het werk zijn. | *moeten ; hoeven | Positive obligation
Hij ___ nooit af te wassen. | *hoeft ; moet | nooit + te: hoeven
Je ___ geen das te dragen. | *hoeft ; moet | geen + te: hoeven
Iedereen ___ belastingen betalen. | *moet ; hoeft | No te: moeten
Zij ___ pas om tien uur te beginnen. | *hoeft ; moet | pas + te: hoeven`},
{id:'9g',d:9,u:'2B',t:"wat voor, zo'n, zulk, zulke",k:'ch',n:'Kies het juiste woord.',i:`
___ boeken lees je graag? | *Wat voor ; Wat voor een | Plural: wat voor, no een
Ik wil ook ___ fiets. | *zo'n ; zulk ; zulke | Singular countable: zo'n
___ weer heb ik graag! | *Zulk ; Zo'n ; Zulke | het weer, uncountable: zulk
Met ___ mensen kan ik niet werken. | *zulke ; zo'n ; zulk | Plural: zulke
___ kaas is dit? | *Wat voor ; Wat voor een | Uncountable: wat voor
Zij heeft ___ mooi huis. | *zo'n ; zulk ; zulke | Singular countable: zo'n
___ wijn drink ik niet. | *Zulke ; Zulk ; Zo'n | de wijn, uncountable: zulke
___ kapsel wilt u? | *Wat voor een ; Wat een | Singular countable: wat voor (een)
Ik heb nog nooit ___ bier gedronken. | *zulk ; zulke ; zo'n | het bier, uncountable: zulk
Waarom draag je ___ hoge schoenen? | *zulke ; zulk ; zo'n | Plural: zulke`},
{id:'9h',d:9,u:'4A',t:'Imperfectum or perfectum',k:'ch',n:'Welke zin past het best?',i:`
Telling how your childhood was: Vroeger ___ | *woonden we in een dorp. ; hebben we in een dorp gewoond. | Situation in the past: imperfectum
News with a result now: | *Ik heb mijn sleutels verloren! ; Ik verloor mijn sleutels! | Result now: perfectum
A habit when you were young: Elke zomer ___ | *gingen we naar zee. ; zijn we naar zee gegaan. | Habit: imperfectum
Asking whether something ever happened: | *Ben je al eens in Parijs geweest? ; Was je al eens in Parijs? | Fact, moment not important: perfectum
Telling a story: Ik liep op straat en plots ___ | *zag ik Karel. ; heb ik Karel gezien. | Sequence in a story: imperfectum
Background: ___ en we gingen wandelen. | *Het was mooi weer ; Het is mooi weer geweest | Description: imperfectum
You see his new car in front of the house: | *Hij heeft een nieuwe auto gekocht. ; Hij kocht een nieuwe auto. | Result now: perfectum
Use with toen: Toen ik hem ___ , was hij moe. | *zag ; heb gezien | toen as link never takes the perfectum`},
{id:'9i',d:9,u:'4B',t:'het and dat with a person',k:'or',n:'Zet de woorden in de juiste volgorde.',i:`
Yes, I have told it to him. | Ja + ik + heb + het + hem + verteld
Yes, I have told him that. (stress on that) | Ja + ik + heb + hem + dat + verteld
She has asked it to me. | Ze + heeft + het + me + gevraagd
No, he has not said that to us. | Nee + hij + heeft + ons + dat + niet + gezegd
I have promised it to them. | Ik + heb + het + hun + beloofd
Will you tell it to him tomorrow? | Vertel + je + het + hem + morgen`},
{id:'9j',d:9,u:'5A',t:'was / waren aan het',k:'in',n:'Vul in met was of waren aan het + infinitief.',i:`
Toen je belde, ___ ik ___ . (koken) | was aan het koken | was + aan het + infinitive
De kinderen ___ toen papa thuiskwam. (spelen) | waren aan het spelen | plural: waren
Terwijl hij ___ , ging de bel. (douchen) | aan het douchen was / was aan het douchen | subclause: both orders are heard
Wij ___ toen het begon te regenen. (wandelen) | waren aan het wandelen | waren
Els ___ toen haar fiets gestolen werd. (praten) | was aan het praten | was
Wat ___ jij gisteren om acht uur ___ ? (doen) | was aan het doen | was
Ze ___ de papieren ___ . (doorkijken, meervoud) | waren aan het doorkijken | separable verb stays together`},
{id:'9k',d:9,u:'5B',t:'zien and horen + infinitive',k:'or',n:'Zet de woorden in de juiste volgorde.',i:`
I hear him singing. | Ik + hoor + hem + zingen
I saw Bert enter the shop. | Ik + zag + Bert + de winkel + binnengaan
I have heard him play. | Ik + heb + hem + horen + spelen
We have seen the bike standing there. | We + hebben + de fiets + daar + zien + staan
She felt her heart beating. | Ze + voelde + haar hart + kloppen
Have you heard the neighbours singing? | Heb + je + de buren + horen + zingen
He saw a sign hanging in front of the window. | Hij + zag + een bordje + voor het raam + hangen`},
{id:'9l',d:9,u:'6A',t:'Letters and interrupting',k:'ch',n:'Formeel of informeel? Kies.',i:`
Opening of a letter to a company: | *Geachte mevrouw, geachte heer, ; Dag Els, ; Hé allemaal, | Formal
Opening of a letter to a friend: | *Beste Jan, ; Geachte heer Jan, ; Hoogachtend, | Informal
Very formal closing: | *Hoogachtend, ; Tot gauw, ; Groetjes, | Formal
Closing to a friend: | *Tot kijk, ; Hoogachtend, ; Geachte, | Informal
Politely interrupting: | *Mag ik u even onderbreken? ; Zwijg! ; Dat hoeft niet. | Interrupting
Reacting when interrupted: | *Moment, ik wilde alleen nog zeggen dat … ; Beterschap! ; Op slot. | Response to an interruption
Je koopt één kaart voor alle concerten van het seizoen. Dat is een ___ . | *abonnement ; abonnee ; artikel | subscription
Er zijn geen tickets meer. De zaal is ___ . | *uitverkocht ; ingesloten ; verkocht uit | sold out`},
{id:'9m',d:9,u:'6B',t:'Compounds',k:'in',n:'Maak een samenstelling en geef het artikel. Voorbeeld: krant + lezer → de krantenlezer',i:`
huis + dier | het huisdier | article of the last part: het dier
politie + bureau | het politiebureau | het bureau
fiets + dief (meervoud eerste deel) | de fietsendief | de dief
wissel + kantoor | het wisselkantoor | het kantoor
televisie + programma | het televisieprogramma | het programma
aankomst + hal | de aankomsthal | de hal
vertrek + uur | het vertrekuur | het uur
prijs + stijging | de prijsstijging | de stijging, two s's
dames + fiets | de damesfiets | de fiets
klein + kind | het kleinkind | het kind`},
{id:'9n',d:9,u:'7',t:'Press and free time in Flanders',k:'ch',n:'Lezen: wat klopt volgens het tekstboek (p. 252-255)?',i:`
Wie leest meer kranten? | *Nederlanders ; Vlamingen ; evenveel | The readership is twice as large in the Netherlands
Waarom worden kranten duurder? | *door de papierkosten ; door de lonen ; door de BTW | Paper costs
Wat is Humo? | *een radio- en televisieblad ; een dagblad ; een zender | With popular cultural articles
Wat vult veel vrije uren van een Vlaming? | *de televisie ; de kerk ; de buren | About two hours a day
Wat is populair gebleven? | *sportclubs ; jeugdverenigingen ; dorpsbals | Other clubs are in decline
Waar kaarten mannen graag in het weekend? | *in hun stamcafé ; op het werk ; in de discotheek | stamcafé = regular café
Waar gaan Vlamingen vaak in het weekend naartoe? | *de kust of de Ardennen ; Azië ; Amerika | Closer to home
Wat is ROB? | *een regionale zender ; een krant ; een commerciële zender | For Oost-Brabant`},
{id:'9o',d:9,u:'H',t:'Question words',k:'in',n:'Vul het vraagwoord in.',i:`
___ vertrekt de bus? - Om vijf uur. | Hoe laat / Wanneer | time
___ is ze niet gekomen? - Omdat ze ziek was. | Waarom | reason
___ heb je gepraat? - Met Jan. | Met wie | person with preposition
___ woon je al in Leuven? - Drie jaar. | Hoe lang / Hoelang | duration
___ auto heb je? - Een kleine rode. | Wat voor / Wat voor een | kind
___ ga je naar huis? - Met de fiets. | Hoe / Waarmee | means
___ kost dat? - Tien euro. | Hoeveel / Wat | amount
___ keer per week sport je? - Twee keer. | Hoeveel | number
___ is het vandaag? - De tweeëntwintigste. | De hoeveelste | date`},
{id:'9p',d:9,u:'H',t:'Word building: on-, -ig, -ing',k:'in',n:'Vorm het juiste woord.',i:`
niet gelukkig = | ongelukkig | on- = not
niet bekend = | onbekend | 
niet belangrijk = | onbelangrijk | 
niet gevaarlijk = | ongevaarlijk | 
Wie dorst heeft, is … | dorstig | -ig
Wie honger heeft, is … | hongerig | -ig
Wie geduld heeft, is … | geduldig | -ig
Wie verdriet heeft, is … | verdrietig | -ig
het substantief van tekenen: de … | tekening | -ing
het substantief van herinneren: de … | herinnering | -ing
het substantief van gebruiken: het … | gebruik | stem`},
{id:'9q',d:9,u:'4B',t:'Verbs and words from deel 9',k:'in',n:'Vul het juiste woord in. De eerste letter is gegeven.',i:`
Als je een formulier krijgt, moet je het i___ . | invullen | 
Iemand die steelt, is een d___ . | dief | 
Ik kan die naam niet o___ . Hoe heet hij ook alweer? | onthouden | 
Karel en Mia gaan volgende maand t___ . | trouwen | 
Voor dat examen ben ik niet geslaagd maar g___ . | gezakt | zakken = fail
Ze s___ toen er plots iemand binnenkwam. | schrok | schrikken, schrok
Je moet elke dag o___ om goed piano te spelen. | oefenen | 
De deur is op s___ . | slot | 
We staan in de f___ : er is te veel verkeer. | file | 
Bij de kapper laat je je haar k___ . | knippen | 
Een hond of een kat is een h___ . | huisdier | `},
{id:'9r',d:9,u:'H',t:'Prepositions',k:'ch',n:'Kies de juiste prepositie.',i:`
We zitten ___ tafel. | *aan ; op ; bij | aan tafel zitten
___ maandag werk ik thuis. | *Op ; In ; Aan | days: op
Is de deur ___ slot? | *op ; in ; aan | op slot = locked
Hij is geslaagd ___ het examen. | *voor ; in ; op | slagen voor
De kans ___ regen is groot. | *op ; van ; aan | de kans op
Ze zwijgen ___ het ongeval. | *over ; van ; aan | zwijgen over
Hij vraagt het ___ zijn baas. | *aan ; tegen ; naar | vragen aan
Ik krijg vrienden ___ bezoek. | *op ; aan ; in | op bezoek krijgen
Dat is een middel ___ hoofdpijn. | *tegen ; over ; aan | tegen = against
In plaats ___ koffie neem ik thee. | *van ; voor ; op | in plaats van`},
// ---------- DEEL 10
{id:'10a',d:10,u:'1A',t:'Expressions with het',k:'ch',n:'Kies de juiste uitdrukking.',i:`
We hadden het net ___ jou. | *over ; tegen ; naar | het hebben over = talk about
Heb je het ___ mij? | *tegen ; van ; bij | het hebben tegen = talk to
Ik kan niet komen, ik heb het te ___ . | *druk ; zin ; vol | het druk hebben
Ze heeft het hier naar haar ___ . | *zin ; druk ; plezier | het naar zijn zin hebben
Een nieuwe job? Ik zie het wel ___ . | *zitten ; staan ; liggen | het zien zitten
Hij luisterde maar met een half ___ . | *oor ; oog ; woord | met een half oor
Die naam klinkt me ___ in de oren. | *bekend ; bekende ; kennis | bekend in de oren klinken
Alles is klaar, ___ de rekeningen. | *behalve ; kortom ; beide | behalve = except`},
{id:'10b',d:10,u:'1B',t:'The genitive',k:'in',n:'Zeg het met de genitief. Voorbeeld: de auto van Bert → Berts auto',i:`
de fiets van Els | Els' fiets | ends in -s: apostrophe only
de winkel van Elly | Elly's winkel | ends in -y: 's
de moeder van Bert | Berts moeder | + s, no apostrophe
de kamer van Paolo | Paolo's kamer | ends in -o: 's
het huis van oma | oma's huis | ends in -a: 's
de vrienden van Peter | Peters vrienden | + s
de boeken van Hans | Hans' boeken | ends in -s
de auto van vader | vaders auto | family member: + s
de tas van Anna | Anna's tas | ends in -a: 's`},
{id:'10c',d:10,u:'1B',t:'staan, zitten, liggen + te',k:'or',n:'Zet de woorden in de juiste volgorde.',i:`
He is (sitting) reading in the garden. | Hij + zit + in de tuin + te + lezen
What are you (standing) doing there? | Wat + staan + jullie + daar + te + doen
She is (lying) sleeping. | Ze + ligt + te + slapen
They have been (standing) chatting in the shop. | Ze + hebben + in de winkel + staan + praten
I have been (sitting) waiting for an hour. | Ik + heb + een uur + zitten + wachten
I saw her when she was (standing) waiting for the bus. | Ik zag haar + toen + ze + op de bus + stond + te + wachten
The coat is (hanging) drying. | De jas + hangt + te + drogen`},
{id:'10d',d:10,u:'2A',t:'After the final verbs',k:'ch',n:'Welke zin is niet correct?',i:`
Zoek de foute zin. | *Hij heeft gehad het naar zijn zin. ; Hij heeft het naar zijn zin gehad. ; Ze heeft het daar naar haar zin gehad. | Nothing but a preposition group may follow the ending
Zoek de foute zin. | *Ik heb gekocht een boek voor haar. ; Ik heb een boek gekocht voor haar. ; Ik heb een boek voor haar gekocht. | An object may not go after the ending
Zoek de foute zin. | *Ze zegt dat ze houdt van muziek niet. ; Ze zegt dat ze niet van muziek houdt. ; Ze zegt dat ze niet houdt van muziek. | niet stays before the ending
Zoek de foute zin. | *Hij is gegaan gisteren naar Gent. ; Hij is gisteren gegaan naar Gent. ; Hij is gisteren naar Gent gegaan. | Time may not go after the ending
Zoek de foute zin. | *We hebben gepraat met hem over het werk. ; We hebben met hem gepraat over het werk. ; We hebben met hem over het werk gepraat. | Only one preposition group after the ending
Zoek de foute zin. | *Ik weet dat hij werkt hard in Brussel. ; Ik weet dat hij hard in Brussel werkt. ; Ik weet dat hij hard werkt in Brussel. | hard stays before the verb`},
{id:'10e',d:10,u:'2A',t:'Impersonal je and ze',k:'in',n:'Herschrijf met het gegeven woord in plaats van men.',i:`
Men mag hier niet roken. (Je) | Je mag hier niet roken | je = people in general
Men spreekt hier Frans. (Ze) | Ze spreken hier Frans | ze + plural verb
In België drinkt men veel bier. (ze) | In België drinken ze veel bier | inversion: drinken ze
Men kan nooit weten. (Je) | Je kan nooit weten / Je kunt nooit weten | je kan or je kunt
Men moet hier Nederlands praten. (Je) | Je moet hier Nederlands praten | 
Men zegt dat het duurder wordt. (Ze) | Ze zeggen dat het duurder wordt | plural verb
Hier verkoopt men goede kaas. (ze) | Hier verkopen ze goede kaas | plural verb`},
{id:'10f',d:10,u:'2B',t:'Ordering arguments',k:'ch',n:'Kies het juiste woord.',i:`
Ten ___ is het te duur en ten tweede is het te ver. | *eerste ; slotte ; plaats | ten eerste, ten tweede
Het is ___ goedkoop, maar ook gezond. | *niet alleen ; bovendien ; ten slotte | niet alleen … maar ook
Hij is ziek en ___ heeft hij geen auto. | *bovendien ; niet alleen ; ten eerste | bovendien = moreover
En ten ___ wil ik iedereen bedanken. | *slotte ; laatste ; einde | ten slotte = finally
In de eerste ___ moet je goed luisteren. | *plaats ; keer ; tijd | in de eerste plaats
Ik heb geen zin, en ___: het regent. | *daarbij ; behalve ; hoewel | en daarbij = and besides
Ten derde ___ we te weinig tijd. | *hebben ; dat hebben ; we hebben | After ten derde: verb, then subject`},
{id:'10g',d:10,u:'3A',t:'sommige or sommigen',k:'ch',n:'Met of zonder -n?',i:`
___ mensen eten geen vlees. | *Sommige ; Sommigen | Noun follows: no -n
___ blijven altijd Engels spreken. | *Sommigen ; Sommige | Persons, no noun: + n
Ik heb veel foto's. ___ zijn heel oud. | *Sommige ; Sommigen | Things, no -n
De ___ studenten wonen op kamers. | *meeste ; meesten | Noun follows
Van de werknemers zijn er ___ ontslagen. | *velen ; vele | Persons, no noun: + n
Er waren ___ mensen op straat. | *duizenden ; duizende | duizenden always ends in -en
De ___ vrienden die hij heeft, wonen ver weg. | *weinige ; weinig ; weinigen | After de + noun: weinige
Hij heeft ___ vrienden. | *weinig ; weinige ; weinigen | Indefinite noun: weinig
Sommigen gaan te voet, ___ nemen de bus. | *anderen ; andere | Persons, no noun`},
{id:'10h',d:10,u:'3B',t:'te or no te',k:'ch',n:'Is te nodig?',i:`
Ik probeer elke dag ___ sporten. | *te ; geen te | proberen + te
Ik wil vanavond ___ dansen. | *geen te ; te | willen: no te
Het begint ___ regenen. | *te ; geen te | beginnen + te
We gaan morgen ___ zwemmen. | *geen te ; te | gaan: no te
Hij heeft beloofd ___ komen. | *te ; geen te | beloven + te
Ze blijft hier ___ wonen. | *geen te ; te | blijven: no te
Hij schijnt ziek ___ zijn. | *te ; geen te | schijnen + te
Ik hoor hem ___ lachen. | *geen te ; te | horen: no te
Vergeet niet het licht uit ___ doen. | *te ; geen te | vergeten + te
Je hoeft niets ___ betalen. | *te ; geen te | hoeven + te
Hij laat zijn haar ___ knippen. | *geen te ; te | laten: no te
Kan je even stoppen ___ praten? | *met ; te ; om | stoppen met + infinitive`},
{id:'10i',d:10,u:'3B',t:'te … om and genoeg om',k:'in',n:'Maak één zin met om … te.',i:`
Het is te koud. We zwemmen niet. (Het is te koud …) | Het is te koud om te zwemmen | te + adjective + om te
Hij is te jong. Hij rijdt niet met de auto. (Hij is te jong …) | Hij is te jong om met de auto te rijden | 
Ze is oud genoeg. Ze kan alleen reizen. (Ze is oud genoeg …) | Ze is oud genoeg om alleen te reizen | genoeg + om te
De koffer is te zwaar. Ik draag hem niet. (De koffer is te zwaar …) | De koffer is te zwaar om te dragen | 
Ik ben te moe. Ik ga niet uit. (Ik ben te moe …) | Ik ben te moe om uit te gaan | uit + te + gaan
Hij moet minder roken. Zeg hem dat. (Zeg hem …) | Zeg hem minder te roken | zeggen + te
Hij moet op tijd komen. Vraag hem dat. (Vraag hem …) | Vraag hem op tijd te komen | vragen + te`},
{id:'10j',d:10,u:'4A',t:'Verbs at the end',k:'ch',n:'Welke zin is correct?',i:`
Kies de correcte zin. | *Ik weet dat hij gisteren gekomen is. ; Ik weet dat hij is gisteren gekomen. ; Ik weet dat gisteren hij gekomen is. | Both gekomen is and is gekomen are fine, at the end
Kies de correcte zin. | *Omdat ik ziek was, bleef ik thuis. ; Omdat ik was ziek, bleef ik thuis. ; Omdat ik ziek was, ik bleef thuis. | Subclause: verb last. Then inversion.
Kies de correcte zin. | *Ze heeft haar zoon horen praten. ; Ze heeft haar zoon praten horen. ; Ze heeft haar zoon gehoord praten. | Auxiliary before the infinitive
Kies de correcte zin. | *Hij zei dat hij niet had kunnen komen. ; Hij zei dat hij niet kunnen komen had. ; Hij zei dat hij had niet kunnen komen. | had + kunnen + komen at the end
Kies de correcte zin. | *De zon scheen en we gingen wandelen. ; De zon scheen en gingen we wandelen. ; De zon scheen en we wandelen gingen. | en does not change the word order
Kies de correcte zin. | *Waarom hij boos is, weet ik niet. ; Waarom is hij boos, weet ik niet. ; Waarom hij boos is, ik weet niet. | Indirect question first, then inversion
Kies de correcte zin. | *Het is beginnen te sneeuwen. ; Het is te sneeuwen beginnen. ; Het heeft begonnen te sneeuwen. | beginnen te takes zijn and an infinitive here`},
{id:'10k',d:10,u:'5A',t:'Word order in the middle',k:'or',n:'Zet de woorden in de juiste volgorde.',i:`
I gave it to him yesterday. | Ik + heb + het + hem + gisteren + gegeven
She always leaves for Brussels at eight. | Ze + vertrekt + altijd + om acht uur + naar Brussel
We go to the market every Friday morning. | We + gaan + elke vrijdag + 's morgens + naar de markt
He met her last week at the hairdresser's. | Hij + heeft + haar + vorige week + bij de kapper + ontmoet
Tomorrow I want to take the train at nine. | Ik + wil + morgen + om negen uur + de trein + nemen
Bert will quietly work on at the office this afternoon. | Bert + zal + vanmiddag + rustig + op kantoor + voortwerken
They built a new house there in 1970. | Ze + hebben + er + in 1970 + een nieuw huis + gebouwd`},
{id:'10l',d:10,u:'6A',t:'al, alle, allemaal, alles',k:'ch',n:'Kies het juiste woord.',i:`
___ is klaar. | *Alles ; Allemaal ; Alle | alles = everything
___ de kinderen kregen een cadeau. | *Al ; Alle ; Alles | al + de
___ kinderen kregen een cadeau. | *Alle ; Al ; Alles | alle + noun without article
De kinderen kregen ___ een cadeau. | *allemaal ; alle ; alles | allemaal refers back
Ik heb zijn boeken ___ gelezen. | *allemaal ; alle ; al | refers to boeken
De fles is ___ leeg. | *helemaal ; allemaal ; alles | helemaal = completely
Ze zijn ___ drie ziek. | *alle ; al ; alles | alle drie
Begrijp je ___ wat hij zegt? | *alles ; allemaal ; al | everything
Ik ben het ___ vergeten. | *helemaal ; allemaal ; alle | completely
We gaan ___ samen naar het feest. | *allemaal ; helemaal ; alles | all of us`},
{id:'10m',d:10,u:'6B',t:'Diminutives',k:'in',n:'Geef het diminutief (zonder artikel).',i:`
het huis | huisje | + je
de boom | boompje | long vowel + m: -pje
de bal | balletje | short vowel + l: -etje
de schoen | schoentje | -n after a long vowel: -tje
de koning | koninkje | -ing, unstressed: -inkje
de kat | katje | + je
de deur | deurtje | -r after a long vowel: -tje
de man | mannetje | short vowel + n: -etje
de auto | autootje | double the o
het raam | raampje | long vowel + m: -pje
de zon | zonnetje | short vowel + n
de film | filmpje | -lm: -pje
het ei | eitje | vowel: -tje
de vriendin | vriendinnetje | short vowel + n`},
{id:'10n',d:10,u:'4B',t:'Family',k:'in',n:'Wie is dat? Geef het woord zonder artikel.',i:`
de broer van mijn moeder: mijn … | oom | 
de zus van mijn vader: mijn … | tante | 
de zoon van mijn oom: mijn … | neef | cousin and nephew: neef
de dochter van mijn broer: mijn … | nicht / nichtje | cousin and niece: nicht
de vader van mijn vader: mijn … | grootvader / opa | 
de kinderen van mijn kinderen: mijn … | kleinkinderen | 
de zoon van mijn dochter: mijn … | kleinzoon | 
de moeder van mijn moeder: mijn … | grootmoeder / oma | `},
{id:'10o',d:10,u:'7',t:'Religion, holidays and Brussels',k:'ch',n:'Lezen: wat klopt volgens het tekstboek (p. 275-285)?',i:`
Welke godsdienst is in België het belangrijkst? | *het katholicisme ; het protestantisme ; de islam | See p. 275
Wat hebben veel Vlamingen nog altijd graag? | *trouwen in de kerk ; bidden voor elke maaltijd ; alleen vis eten op vrijdag | A wedding without church is no real wedding, they say
Wanneer is de feestdag van de Vlaamse Gemeenschap? | *11 juli ; 21 juli ; 1 mei | 21 July is the Belgian national day
Wat herdenkt men op 11 november? | *de doden van de eerste wereldoorlog ; de tweede wereldoorlog ; Allerheiligen | 
Wat brengt Sinterklaas op 6 december? | *speelgoed en snoep ; paaseieren ; wenskaarten | He comes from Spain on his horse
Wat doen kinderen op Driekoningen? | *aan de deuren zingen ; eieren zoeken ; hun schoen zetten | 6 January
Hoe zijn de straatnamen in Brussel? | *in het Frans en het Nederlands ; alleen in het Frans ; alleen in het Nederlands | Officially bilingual
Waarom wonen weinig Vlamingen in Brussel? | *Ze voelen er zich niet altijd thuis. ; Er is geen werk. ; Het is verboden. | They prefer to commute
Waarom spreken Vlamingen snel Engels of Frans met buitenlanders? | *Hun geschiedenis en de kleine taal spelen een rol. ; Ze spreken geen Nederlands. ; Het moet van de wet. | See p. 264-265`},
{id:'10p',d:10,u:'H',t:'Linking words',k:'ch',n:'Kies het juiste linkwoord.',i:`
Ik weet niet ___ hij komt. | *of ; als ; dat | whether: of
___ je tijd hebt, kom dan langs. | *Als ; Of ; Toen | if, when: als
Hij komt niet, ___ hij is ziek. | *want ; omdat ; dus | want + main clause order
Hij komt niet ___ hij ziek is. | *omdat ; want ; maar | omdat + subclause order
Ik denk ___ ze gelijk heeft. | *dat ; of ; als | dat
___ ik in Gent studeerde, had ik geen auto. | *Toen ; Als ; Of | One period in the past
Het is mooi, ___ te duur. | *maar ; want ; of | but
Kom je morgen ___ overmorgen? | *of ; als ; dat | or`},
{id:'10q',d:10,u:'H',t:'Prepositions',k:'ch',n:'Kies de juiste prepositie.',i:`
Hij heeft zich boos gemaakt ___ zijn broer. | *op ; met ; tegen | zich boos maken op
Eén ___ vier Brusselaars is geen Belg. | *op ; van ; in | één op vier
Ze kan niet ___ haar telefoon. | *zonder ; met ; van | zonder = without
Stop ___ roken! | *met ; van ; op | stoppen met
Ze woont nog ___ haar ouders. | *bij ; met ; aan | bij je ouders wonen
___ al die drukte wil ik rust. | *Na ; Bij ; Op | after
Iedereen heeft recht ___ onderwijs. | *op ; aan ; voor | recht hebben op
Dat heeft niets te maken ___ mij. | *met ; van ; over | te maken hebben met
We zijn ons bewust ___ het probleem. | *van ; over ; op | zich bewust zijn van
___ de wet mag dat niet. (according to) | *Volgens ; Tijdens ; Behalve | volgens = according to`},
{id:'10r',d:10,u:'6A',t:'Word families',k:'in',n:'Vorm het juiste woord.',i:`
het adjectief van de kerk | kerkelijk | -elijk
het adjectief van de christen | christelijk | 
het adjectief van de kleur | kleurig | -ig
het adjectief van God | goddelijk | 
iemand die ziek is: de … | zieke | adjective as noun: + e
iemand die rijk is: de … | rijke | + e
het substantief van herdenken: de … | herdenking | -ing
het substantief van verklaren: de … | verklaring | -ing
het substantief van lachen: de … | lach | stem
het werkwoord van de reactie | reageren | 
het werkwoord van de sprong | springen | 
het werkwoord van de begrafenis | begraven | `},
{id:'10s',d:10,u:'5B',t:'Words from deel 10',k:'in',n:'Vul het juiste woord in. De eerste letter is gegeven.',i:`
Vanaf 18 jaar ben je v___ . | volwassen | 
Wie twee talen spreekt, is t___ . | tweetalig | 
Iets niet willen doen = w___ . | weigeren | 
Elk jaar op de dag van je geboorte vier je je v___ . | verjaardag | 
Je droogt je handen af met een h___ . | handdoek | 
Een kind dat niet braaf is, is s___ . | stout | 
Dat klopt. Je hebt g___ . | gelijk | 
Een koning draagt een k___ op zijn hoofd. | kroon | 
De eerste taal die je leert, is je m___ . | moedertaal | 
Op 25 december vieren we K___ . | Kerstmis | 
Wie voor de staat werkt, is een a___ . | ambtenaar | 
Wat hij zegt, klopt helemaal niet. Dat is o___ ! | onzin | `}
];
