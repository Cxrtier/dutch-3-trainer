// Flashcards per lesson: "dutch = english", one per line. Key = deel.les
const WORDS = {
'7.1': `het lichaam = the body
de arm = the arm
het been = the leg
de borst = the chest
de hals = the neck (front, throat side)
de nek = the back of the neck
de keel = the throat
de knie = the knee
de lip = the lip
de maag = the stomach
de mond = the mouth
het oor = the ear
de rug = the back
de teen = the toe
de vinger = the finger
de voet = the foot
het gezicht = the face
het haar = the hair
de hoofdpijn = the headache
de keelpijn = the sore throat
de koorts = the fever
de patiënt = the patient
de verpleegster = the nurse (f)
de verpleger = the nurse (m)
het medicijn = the medicine
de dienst = the department, service
ademen = to breathe
huilen = to cry
eruitzien = to look (appearance)
opendoen = to open
zich voelen = to feel
halflang = medium-length
pijn doen = to hurt
last hebben van = to be bothered by, suffer from
pijn hebben aan / in = to have pain in`,
'7.2': `de griep = the flu
de operatie = the operation
de tandarts = the dentist
de verwarming = the heating
de verzekering = the insurance
de reisverzekering = the travel insurance
de ziekenwagen = the ambulance
de strip = the comic book
het ongeluk = the accident; bad luck
verkouden = having a cold
vreselijk = terrible
eigenlijk = actually
gauw = soon, quickly
helemaal niet = not at all
zich aankleden = to get dressed
zich uitkleden = to get undressed
zich amuseren = to have fun
zich bewegen = to move
zich haasten = to hurry
zich herinneren = to remember
zich kammen = to comb one's hair
zich scheren = to shave
zich vergissen = to be mistaken
zich vervelen = to be bored
zich wassen = to wash (oneself)
aanstaan = to be on (heating, radio)
breken = to break
hoesten = to cough
meebrengen = to bring along
opereren = to operate
uitgaan = to go out
Wat erg! = How awful!`,
'7.3': `het bedrijf = the company
de werkgever = the employer
de werknemer = the employee
de werkloze = the unemployed person
de werkloosheid = the unemployment
het loon = the wage
de loonkosten = the wage costs
het resultaat = the result
de concurrentie = the competition
de herstructurering = the restructuring
de daling = the decrease
de stijging = the increase
de groei = the growth
de helft = the half
het aantal = the number (amount)
de invloed = the influence
de richting = the direction
de rijstrook = the lane
de staking = the strike
het ongeval = the accident
de gewonde = the injured person
de dode = the dead person
de vrieskou = the frost, freezing cold
de kou = the cold
jongste = latest, most recent
voorlopig = for the time being
werkloos = unemployed
zopas = just now
bekijken = to look at, examine
dalen = to go down
stijgen = to go up
groeien = to grow
ontslaan = to fire, dismiss
verdienen = to earn; to deserve
verwachten = to expect
men = one, people (formal)
helemaal geen = no … at all`,
'7.4': `de baan = the job
de oplossing = the solution
de wachtzaal = the waiting room
de zorg = the worry, care
het ijsje = the ice cream
het koekje = the biscuit
het onderzoek = the research, examination
het spuitje = the injection
bezig = busy, in progress
braaf = well-behaved, good
pessimistisch = pessimistic
onmiddellijk = immediately
binnenroepen = to call in
weglopen = to run away
vertrouwen = to trust
in slaap vallen = to fall asleep
in orde komen = to turn out fine
zich druk maken (over) = to get worked up (about)
zich zorgen maken (over) = to worry (about)
koffie zetten = to make coffee
iets kwijt zijn = to have lost something`,
'7.5': `de apotheker = the pharmacist
de arts = the doctor
de huisarts = the GP
de beterschap = the recovery
de dame = the lady
de heer = the gentleman
de rust = the rest
de spier = the muscle
de spierpijn = the muscle pain
de zelfstandige = the self-employed person
het advies = the advice
het attest = the (medical) certificate
het spreekuur = the consulting hours
bleek = pale
volledig = complete, full
anders = otherwise, or else
daarbij = besides
niet eens = not even
onderzoeken = to examine
openhouden = to keep open
oppassen = to be careful
rusten = to rest
sluiten = to close
spellen = to spell
verzorgen = to look after, nurse
zorgen voor = to take care of
Wat scheelt er? = What's wrong?
Wat is er aan de hand? = What's the matter?
Hoe heet hij ook alweer? = What's his name again?`,
'7.6': `de apotheek = the pharmacy
de alcohol = the alcohol
de druppel = the drop
de hoest = the cough
de maaltijd = the meal
de pil = the pill
de ziekteverzekering = the health insurance
het ziekenfonds = the health insurance fund
het antibioticum = the antibiotic
het drankje = the liquid medicine
het voorschrift = the prescription
het verstand = the mind, common sense
ongerust = worried
voorbij = over, past
hopelijk = hopefully
allebei = both
hopen = to hope
innemen = to take (medicine)
opsturen = to send (by post)
uitrusten = to rest up
voorschrijven = to prescribe
waarschuwen = to warn, notify
wensen = to wish
in elk geval = in any case
zich ongerust maken (over) = to worry (about)`,
'7.7': `de sociale zekerheid = the social security
de bevolking = the population
de hulp = the help
de kinderbijslag = the child benefit
de kosten = the costs
de partij = the party (political)
de politicus = the politician
de reden = the reason
de steun = the support
de welvaart = the prosperity
het welzijn = the well-being
de ziekte = the illness
het inkomen = the income
het leven = the life
het pensioen = the pension
bijzonder = particularly; special
noodzakelijk = necessary
mogelijk = possible
uitgebreid = extensive
verplicht = compulsory
sommige = some
zichzelf = himself, herself, oneself
afstaan = to give up, hand over
verzekeren = to insure
met pensioen gaan = to retire
voor een deel = partly
uit de boot vallen = to be left out`,
'8.1': `de leeftijd = the age
de moed = the courage
de moeilijkheid = the difficulty
de winst = the profit
het kostuum = the suit
het personeel = the staff
wijs = wise
zelfstandig = independent
klinken = to sound
langskomen = to drop by
solliciteren = to apply for a job
vechten = to fight
verhuizen = to move house
mekaar = each other
uit elkaar = separated, apart
uit het oog verliezen = to lose touch with
Kop op! = Cheer up!
Hou moed! = Keep your spirits up!`,
'8.2': `de schuld = the fault, blame; debt
Dat is jouw schuld. = That's your fault.
depressief = depressed
zelfstandig = independent
liegen = to lie (not tell the truth)
oplossen = to solve
even belangrijk als = just as important as
of liever = or rather
Hoezo? = How do you mean?`,
'8.3': `de crisis = the crisis
de miserie = the misery
de situatie = the situation
de toestand = the state of affairs
het cijfer = the figure, number; mark
arrogant = arrogant
nat = wet
ongelukkig = unhappy
voorste = front
achterste = back, rear
bovenste = top
onderste = bottom
genezen = to recover; to cure
meemaken = to experience
nadenken = to think (it over)
voorbijgaan = to pass
vieren = to celebrate
vrezen = to fear
zo snel mogelijk = as quickly as possible`,
'8.4': `de attractie = the attraction
de binnenstad = the inner city
de diamant = the diamond
de handel = the trade
de hoed = the hat
de nationaliteit = the nationality
de religie = the religion
de rok = the skirt
de traditie = the tradition
de winkelstraat = the shopping street
het uitgaanscentrum = the nightlife centre
gastvrij = hospitable
koel = cool
levendig = lively
tolerant = tolerant
lijken op = to look like, resemble
genieten van = to enjoy
zwijgen = to be silent
een hoed ophebben = to be wearing a hat`,
'8.5': `de beha = the bra
de bloes = the blouse
de broek = the trousers
de das = the tie; scarf
de jurk = the dress
de kous = the stocking
de sok = the sock
de muts = the woolly hat
de pet = the cap
de onderbroek = the underpants
de overjas = the overcoat
de riem = the belt
de sjaal = the scarf
de trui = the sweater
het hemd = the shirt
het overhemd = the dress shirt
het onderhemd = the vest, undershirt
het jasje = the jacket
het vest = the cardigan, waistcoat
de knoop = the button
de mouw = the sleeve
de maat = the size
de spiegel = the mirror
de stof = the fabric
de zijde = the silk
het katoen = the cotton
het leer = the leather
het gat = the hole
het prijskaartje = the price tag
de kwaliteit = the quality
de ramp = the disaster
de rekening = the bill
eenvoudig = simple
kapot = broken, torn
opvallend = striking, eye-catching
achteraan = at the back
binnenkort = soon
aanhebben = to be wearing
aantrekken = to put on
dragen = to wear; to carry
opvallen = to stand out
passen = to fit; to try on
passen bij = to go with, match
rechtstaan = to stand up
rondkijken = to look around
Het staat je goed. = It suits you.`,
'8.6': `de bediening = the service
de BTW = the VAT
de fantasie = the imagination
de genezing = the recovery
de gezondheid = the health
de kaars = the candle
de keuze = the choice
de realiteit = the reality
de rekening = the bill
het dessert = the dessert
het gerecht = the dish
inclusief = included
aannemen = to take, accept
reserveren = to book, reserve
smaken = to taste
verliefd op = in love with
met ons tweeën = the two of us
Proost! = Cheers!
Smakelijk! = Enjoy your meal!
Heeft het gesmaakt? = Did you enjoy your meal?`,
'8.7': `de landbouw = the agriculture
de handel = the trade
de export = the export
de haven = the port
de productie = the production
de ruimte = the space
de sector = the sector
de sluiting = the closure
de vakbond = the trade union
de vereniging = the association
de vervuiling = the pollution
de weide = the meadow
de instelling = the institution
het gebied = the area
het lid (de leden) = the member (members)
divers = varied
enig = only
stabiel = stable
vanaf = from, starting from
bieden = to offer
ontwikkelen = to develop
ontstaan = to come into being
zorgen voor = to cause; to provide`,
'9.1': `de aankomst = the arrival
de bank = the bank
de grootmoeder = the grandmother
de haast = the hurry
de jeugd = the youth
de kleinzoon = the grandson
het kleinkind = the grandchild
de koers = the exchange rate
het diploma = the diploma
het examen = the exam
het kleingeld = the small change
het verdriet = the sorrow
het wisselkantoor = the exchange office
pas = only, just
tegenwoordig = nowadays
verschillende = several, different
slagen (voor) = to pass (an exam)
zakken (voor) = to fail (an exam)
wisselen = to change (money)
beslissen = to decide
in de wolken zijn = to be over the moon`,
'9.2': `de achterbank = the back seat
de chauffeur = the driver
de kapper = the hairdresser
de rechterkant = the right-hand side
de vrachtwagen = the truck
de file = the traffic jam
de wasbeurt = the wash
het geduld = the patience
het gevaar = the danger
het kapsel = the hairstyle
het product = the product
de afspraak = the appointment
speciaal = special
vooraan = at the front
achteraan = at the back
ieder = every, each
doorlopen = to walk on
drogen = to dry
gebruiken = to use
hoeven = to need to (with a negative)
instappen = to get in
knippen = to cut (hair)
verkopen = to sell
haast hebben = to be in a hurry
tot uw dienst = at your service
zo'n = such a
zulk(e) = such
wat voor (een) = what kind of`,
'9.3': `de aangifte = the report (to the police)
de dief = the thief
de diefstal = the theft
de herinnering = the memory
de hond = the dog
de kat = the cat
de kerel = the fellow, guy
de kraan = the tap
de lucifer = the match
de politie = the police
de politieagent = the police officer
de zeep = the soap
het dier = the animal
het huisdier = the pet
het formulier = the form
het karakter = the character
het politiebureau = the police station
het proces-verbaal = the official report
het slot = the lock
het verschil = the difference
allemaal = all (of them)
namelijk = you see, namely
ooit = ever
wel eens = sometimes, now and then
werkelijk = really
zowat = about, more or less
achterlaten = to leave behind
buigen = to bow, bend
invullen = to fill in
onderbreken = to interrupt
stelen = to steal
wegrijden = to drive or ride off
op slot = locked
Dat is het einde! = That's fantastic!`,
'9.4': `de kus = the kiss
de vacature = the vacancy
nieuwsgierig = curious
tenminste = at least
vlakbij = close by
zich afvragen = to wonder
besluiten = to decide
langskomen = to drop by
oefenen = to practise
onthouden = to remember, keep in mind
trouwen = to get married
je weet nooit = you never know`,
'9.5': `de dorst = the thirst
de hoop = the hope
de markt = the market
de ochtend = the morning
de omroep = the broadcasting company
de zender = the channel
het gebruik = the use
het imago = the image
het snoepje = the sweet, candy
het voetbal = the football
bepaald = certain
buitenlands = foreign
legaal = legal
publiek = public
regionaal = regional
toevallig = by chance
eerder = before, earlier
ondertekenen = to sign
ontvangen = to receive
opvangen = to take care of, support
doorkijken = to look through
schrikken = to be startled
van alles = all sorts of things
gebruik maken van = to make use of
niet voor mogelijk houden = to find unbelievable
op straat staan = to be out on the street (jobless)`,
'9.6': `de abonnee = the subscriber
het abonnement = the subscription
de lezer = the reader
de liefhebber = the enthusiast
de tekening = the drawing
de statistiek = the statistic
het artikel = the article
het blad = the magazine; sheet
het dagblad = the daily newspaper
het orkest = the orchestra
het programma = the programme
het succes = the success
aangenaam = pleasant
dagelijks = daily
dubbel = double
geïnteresseerd in = interested in
ingesloten = enclosed
komend = coming, next
populair = popular
uitverkocht = sold out
geacht = dear (formal letter)
hoogachtend = yours faithfully
hierbij = hereby
omhoog = up
slechts = only (formal)
aanbieden = to offer
kennismaken met = to get to know
in plaats van = instead of`,
'9.7': `de vrije tijd = the free time
de hobby = the hobby
de kunstenaar = the artist
de ontmoetingsplaats = the meeting place
de plaat = the record (music)
de postzegel = the stamp
de prentbriefkaart = the picture postcard
de vereniging = the association, club
de kermis = the fair
het dorp = the village
het koppel = the couple
het stamcafé = the local (regular café)
het werelddeel = the continent
jaarlijks = yearly
wekelijks = weekly
onbekend = unknown
plaatselijk = local
minstens = at least
achteruitgaan = to decline
kaarten = to play cards
schaken = to play chess
schilderen = to paint
tekenen = to draw
verzamelen = to collect`,
'10.1': `de boekhouding = the bookkeeping
de chaos = the chaos
de logica = the logic
de onzin = the nonsense
de papiermand = the wastepaper basket
de streep = the line, stripe
de fout = the mistake
compleet = complete
beide = both
enige = any, some; only
behalve = except
kortom = in short
babbelen = to chat
regelen = to arrange
scheuren = to tear
meeluisteren = to listen in
het hebben over = to be talking about
het hebben tegen = to be talking to
het druk hebben = to be busy
het naar zijn zin hebben = to be enjoying oneself
het zien zitten = to feel positive about it
met een half oor luisteren = to half listen
bekend in de oren klinken = to sound familiar`,
'10.2': `de buitenlander = the foreigner
de cursus = the course
de verklaring = the explanation
de voorrang = the priority, right of way
de moedertaal = the mother tongue
het accent = the accent
het verhaal = the story
gesloten = reserved, closed
raar = strange
soepel = flexible
bovendien = moreover
zomaar = just like that
zoiets = something like that
zich aanpassen = to adapt
aanspreken = to speak to, address
antwoorden = to answer
lukken = to succeed, work out
overnemen = to take over
aan huis komen bij = to visit someone at home
te maken hebben met = to have to do with
tot nog toe = so far
ten eerste = firstly
ten slotte = finally
Ik zou het niet weten. = I wouldn't know.`,
'10.3': `de bel = the bell
de carrière = the career
daarnet = just now
plotseling = suddenly
zolang = as long as
zacht = soft, gentle
sommigen = some (people)
velen = many (people)
beloven = to promise
besluiten = to decide
blijken = to turn out, prove
schijnen = to seem, appear
lijken = to seem
proberen = to try
vergeten = to forget
stoppen met = to stop (doing)
opdrinken = to drink up
Niet te geloven! = Unbelievable!`,
'10.4': `de gewoonte = the habit, custom
de neef = the cousin (m); nephew
de nicht = the cousin (f); niece
de oom = the uncle
de tante = the aunt
de relatie = the relationship
de kunstgeschiedenis = the history of art
grappig = funny
verre familie = distant relatives
haten = to hate
aanbellen = to ring the doorbell
duwen = to push
reageren = to react
uitnodigen = to invite
iemand iets cadeau doen = to give someone a present
niemand anders dan = no one other than`,
'10.5': `de band = the bond, tie
de drukte = the bustle
de godsdienst = the religion
de handdoek = the towel
de pastoor = the parish priest
het recht = the right
Pasen = Easter
christelijk = Christian
regelmatig = regular
stout = naughty
tweetalig = bilingual
verkeerd = wrong
volwassen = adult
afdrogen = to dry (dishes)
afwassen = to do the dishes
begraven = to bury
bidden = to pray
lachen = to laugh
springen = to jump
sterven = to die
verdwijnen = to disappear
zich verontschuldigen = to apologise
weigeren = to refuse
gelijk hebben = to be right
recht hebben op = to be entitled to
nog lang niet = not by a long way
ook al = even though
zich boos maken op = to get angry with`,
'10.6': `de feestdag = the public holiday
de geboorte = the birth
de dood = the death
de drank = the drink
de herdenking = the commemoration
de kerstavond = Christmas Eve
Kerstmis = Christmas
de kroon = the crown
de laars = the boot
de pannenkoek = the pancake
de snoep = the sweets
de stal = the stable
de ster = the star
de stoet = the parade
de streek = the region
de verjaardag = the birthday
de wens = the wish
de wenskaart = the greeting card
de wereldoorlog = the world war
het dak (de daken) = the roof (roofs)
het geschenk = the gift
het paard = the horse
het verlangen = the desire
het vuur = the fire
het zakgeld = the pocket money
kleurig = colourful
waard = worth
zalig = blessed; blissful
bovenaan = at the top
volgens = according to
bloeien = to bloom
herdenken = to commemorate
klaarzetten = to put ready
samenhangen met = to be connected with
wijzen = to point, show`,
'10.7': `de ambtenaar = the civil servant
de identiteit = the identity
de indruk = the impression
de meerderheid = the majority
de rechtspraak = the administration of justice
de taalgrens = the language border
het decennium (de decennia) = the decade (decades)
het gewest = the region
het initiatief = the initiative
het midden = the middle
het taalgebied = the language area
aanwezig = present
eentalig = monolingual
Franstalig = French-speaking
Nederlandstalig = Dutch-speaking
vernieuwd = renewed, renovated
loslaten = to let go
zijn best doen = to do one's best
zich bewust zijn van = to be aware of`
};
// infinitive, past singular, past plural, participle with auxiliary, English, deel
const VERBS = `beginnen,begon,begonnen,is begonnen,to begin,10
begraven,begroef,begroeven,heeft begraven,to bury,10
begrijpen,begreep,begrepen,heeft begrepen,to understand,9
bekijken,bekeek,bekeken,heeft bekeken,to look at,7
besluiten,besloot,besloten,heeft besloten,to decide,9
bewegen,bewoog,bewogen,heeft bewogen,to move,7
bidden,bad,baden,heeft gebeden,to pray,10
bieden,bood,boden,heeft geboden,to offer,8
blijken,bleek,bleken,is gebleken,to turn out,10
blijven,bleef,bleven,is gebleven,to stay,9
breken,brak,braken,heeft gebroken,to break,7
brengen,bracht,brachten,heeft gebracht,to bring,9
buigen,boog,bogen,heeft gebogen,to bow,9
denken,dacht,dachten,heeft gedacht,to think,9
doen,deed,deden,heeft gedaan,to do,9
dragen,droeg,droegen,heeft gedragen,to wear; to carry,8
drinken,dronk,dronken,heeft gedronken,to drink,9
eten,at,aten,heeft gegeten,to eat,9
gaan,ging,gingen,is gegaan,to go,9
genezen,genas,genazen,is genezen,to recover,8
genieten,genoot,genoten,heeft genoten,to enjoy,8
geven,gaf,gaven,heeft gegeven,to give,9
hangen,hing,hingen,heeft gehangen,to hang,9
hebben,had,hadden,heeft gehad,to have,9
helpen,hielp,hielpen,heeft geholpen,to help,9
houden,hield,hielden,heeft gehouden,to hold; to keep,9
kiezen,koos,kozen,heeft gekozen,to choose,8
kijken,keek,keken,heeft gekeken,to look,9
klinken,klonk,klonken,heeft geklonken,to sound,8
komen,kwam,kwamen,is gekomen,to come,9
kopen,kocht,kochten,heeft gekocht,to buy,9
krijgen,kreeg,kregen,heeft gekregen,to get,9
kunnen,kon,konden,heeft gekund,to be able to,9
laten,liet,lieten,heeft gelaten,to let; to leave,9
lezen,las,lazen,heeft gelezen,to read,9
liegen,loog,logen,heeft gelogen,to lie,8
liggen,lag,lagen,heeft gelegen,to lie (position),9
lijken,leek,leken,heeft geleken,to seem,8
lopen,liep,liepen,heeft gelopen,to walk,9
moeten,moest,moesten,heeft gemoeten,to have to,9
mogen,mocht,mochten,heeft gemogen,to be allowed to,9
nemen,nam,namen,heeft genomen,to take,9
onderbreken,onderbrak,onderbraken,heeft onderbroken,to interrupt,9
onderzoeken,onderzocht,onderzochten,heeft onderzocht,to examine,7
ontslaan,ontsloeg,ontsloegen,heeft ontslagen,to fire,7
ontvangen,ontving,ontvingen,heeft ontvangen,to receive,9
rijden,reed,reden,heeft gereden,to drive,9
roepen,riep,riepen,heeft geroepen,to call,7
schijnen,scheen,schenen,heeft geschenen,to shine; to seem,10
schrijven,schreef,schreven,heeft geschreven,to write,9
schrikken,schrok,schrokken,is geschrokken,to be startled,9
slapen,sliep,sliepen,heeft geslapen,to sleep,9
sluiten,sloot,sloten,heeft gesloten,to close,7
snijden,sneed,sneden,heeft gesneden,to cut,9
spreken,sprak,spraken,heeft gesproken,to speak,9
springen,sprong,sprongen,heeft gesprongen,to jump,10
staan,stond,stonden,heeft gestaan,to stand,9
stelen,stal,stalen,heeft gestolen,to steal,9
sterven,stierf,stierven,is gestorven,to die,10
stijgen,steeg,stegen,is gestegen,to go up,7
vallen,viel,vielen,is gevallen,to fall,9
vechten,vocht,vochten,heeft gevochten,to fight,8
verbieden,verbood,verboden,heeft verboden,to forbid,7
verdwijnen,verdween,verdwenen,is verdwenen,to disappear,10
vergeten,vergat,vergaten,heeft vergeten,to forget,10
verkopen,verkocht,verkochten,heeft verkocht,to sell,9
verliezen,verloor,verloren,heeft verloren,to lose,8
vertrekken,vertrok,vertrokken,is vertrokken,to leave,9
vinden,vond,vonden,heeft gevonden,to find,9
vliegen,vloog,vlogen,heeft gevlogen,to fly,9
vragen,vroeg,vroegen,heeft gevraagd,to ask,9
wassen,waste,wasten,heeft gewassen,to wash,7
weten,wist,wisten,heeft geweten,to know,9
wijzen,wees,wezen,heeft gewezen,to point,10
winnen,won,wonnen,heeft gewonnen,to win,9
worden,werd,werden,is geworden,to become,9
zeggen,zei,zeiden,heeft gezegd,to say,9
zien,zag,zagen,heeft gezien,to see,9
zijn,was,waren,is geweest,to be,9
zitten,zat,zaten,heeft gezeten,to sit,9
zoeken,zocht,zochten,heeft gezocht,to look for,9
zwijgen,zweeg,zwegen,heeft gezwegen,to be silent,8`.split('\n').map(l=>{const [i,s,p,v,e,d]=l.split(',');return{i,s,p,v,e,d:+d}});
