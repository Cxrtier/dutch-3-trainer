// Theory. {quick:[...], les:[{n,t,p:[[title, html, setIds?]]}]}. T(head, rows) makes a table.
const T=(h,r)=>`<div class="scroll"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(x=>`<tr>${x.map(y=>`<td>${y}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const X=(...a)=>`<ul class="ex">${a.map(x=>{const [n,e]=x.split(' = ');return `<li><b lang="nl">${n}</b>${e?`<span>${e}</span>`:''}</li>`}).join('')}</ul>`;
const W=s=>`<p class="note">${s}</p>`;
const THEORY={
7:{name:'Wat is er aan de hand?',theme:'Body, health, work, giving orders',
quick:[
'<b>pijn:</b> body part + <i>doet pijn</i>. You + <i>hebt pijn in / aan</i>, <i>hebt last van</i>.',
'<b>Reflexive:</b> me, je, zich, ons, je, zich. In the perfectum always with <i>hebben</i>.',
'<b>Place of the reflexive:</b> right after the verb, or right after the subject if there is inversion or a subclause.',
'<b>helemaal niet</b> with adjectives and verbs, <b>helemaal geen</b> with nouns that have <i>een</i> or no article.',
'<b>Imperative = stem.</b> Kom! Lees! Exception: zijn becomes <i>Wees!</i>',
'<b>Softeners:</b> even / eens = friendly, maar = advice or permission, toch = pleading.',
'<b>Polite:</b> verb + t + u: <i>Gaat u maar zitten.</i>',
'<b>Forbid:</b> je mag niet / geen + infinitive.',
'<b>Nouns in -ing</b> are always <i>de</i>.'],
les:[
{t:'Hoe ziet hij eruit?',p:[
['Describing someone',X('Hoe ziet ze eruit? = What does she look like?','Ze is slank en ze heeft kort bruin haar. = She is slim and has short brown hair.','Hij draagt een bril. = He wears glasses.')+W('<i>eruitzien</i> is separable: hij <b>ziet</b> er goed <b>uit</b>.')],
['Pain and discomfort',T(['Pattern','Example'],[['body part + doet / doen pijn','Mijn rug doet pijn. Mijn ogen doen pijn.'],['ik heb + …pijn','Ik heb keelpijn, tandpijn, hoofdpijn.'],['ik heb pijn in / aan','Ik heb pijn in mijn borst, aan mijn voet.'],['ik heb last van','Ik heb last van mijn maag.'],['ik voel me …','Ik voel me niet lekker.']])+W('Do not say <i>ik ben pijn</i> or <i>mijn voet heeft last</i>.'),'7a'],
['Asking how someone feels',X('Hoe voel je je? / Hoe voelt u zich? = How do you feel?','Hoe gaat het ermee? = How are things?')]]},
{t:'Ik voel me ziek',p:[
['Reflexive pronouns',T(['Subject','Pronoun','Example'],[['ik','me','ik was me'],['jij','je','je wast je'],['u','zich (or u)','u wast zich'],['hij, zij','zich','hij wast zich'],['wij','ons','wij wassen ons'],['jullie','je','jullie wassen je'],['zij','zich','ze wassen zich']])+W('Subject and object are the same person. <i>Ik was de auto</i> has no reflexive, <i>ik was me</i> does.'),'7b'],
['Where does it go?',T(['Sentence','Order'],[['Subject first','Hij <b>heeft zich</b> niet geschoren.'],['Question or inversion','Gisteren <b>heb ik me</b> verslapen.'],['Subclause','… dat <b>hij zich</b> niet goed voelt.']])+W('Perfectum of a reflexive verb: always <b>hebben</b>.'),'7c'],
['Sometimes or always reflexive',T(['Sometimes','Always'],[['(zich) wassen','zich haasten'],['(zich) aankleden, uitkleden','zich vergissen'],['(zich) vervelen, amuseren','']])+X('Dat boek verveelt me. = That book bores me.','Ik verveel me. = I am bored.')],
['Cold, warm and sympathy',X('Ik heb het koud. = I am cold.','Ik heb het te warm. = I am too warm.','Wat erg! Wat vreselijk! = How awful!','Arme Lisa! = Poor Lisa!')+W('Never <i>ik ben koud</i>: use <b>het … hebben</b>.')]]},
{t:'Wat is er vandaag gebeurd?',p:[
['helemaal niet, helemaal geen',T(['Use','Example'],[['helemaal niet + adjective, verb, preposition group','Hij is helemaal niet tevreden.'],['helemaal geen + noun without de / het','Ze hebben helemaal geen geld.']])+W('<i>helemaal</i> makes the negation stronger: not at all.'),'7e'],
['Starting a statement',X('Wel, … = Well, …','Kijk, … = Look, …','Zeg, … = Say, … / By the way, …')],
['Talking about work and the news',X('Hij is ontslagen. = He has been fired.','De lonen zijn gestegen. = Wages have gone up.','Men verwacht een daling. = A decrease is expected.')+W('<i>stijgen</i> and <i>dalen</i> take <b>zijn</b> in the perfectum.'),'7m']]},
{t:'Kom hier!',p:[
['Imperative without a subject',T(['Infinitive','Imperative'],[['komen','Kom!'],['lezen','Lees!'],['blijven','Blijf!'],['weglopen','Loop weg!'],['zich haasten','Haast je!'],['zijn','Wees!']])+W('Same form for one person or more. A name is separated by a comma: <i>Jan, kom hier!</i>'),'7f'],
['Three ways to give an order',T(['Form','Example'],[['Imperative','Kom hier!'],['With jij / jullie','Blijf jij hier! Blijven jullie daar!'],['Infinitive','Niet lopen! Hier komen!']])],
['even, eens, maar, toch',T(['Word','Effect','Example'],[['even, eens, eens even','friendly order or request','Wacht even. Kijk eens even.'],['maar','advice, permission, encouragement','Neem maar een stoel.'],['toch, alsjeblieft','urgent or pleading','Wees toch niet boos!']])+W('This <i>toch</i> is never stressed.'),'7g'],
['Useful verbs',X('Maak je geen zorgen. = Do not worry.','Maak je niet druk. = Do not get worked up.','Hij is zijn sleutels kwijt. = He has lost his keys.')]]},
{t:'Wat scheelt er?',p:[
['Polite imperative with u',X('Komt u binnen. = Do come in.','Gaat u toch zitten. = Please sit down.','Vertelt u eens. = Do tell me.')+W('Verb form + <b>t</b>, then <b>u</b>, then <i>maar, even, eens, toch, alstublieft</i>.'),'7h'],
['Softer: moeten',T(['Meaning','Pattern','Example'],[['order','je moet + inf.','Je moet in bed blijven.'],['friendly request','je moet eens / even','Je moet eens luisteren.'],['advice','je moet maar','Je moet maar veel rusten.']]),'7i'],
['What is wrong?',X('Wat scheelt er? = What is wrong?','Wat is er aan de hand? = What is the matter?','Wat is er met je? = What is up with you?')],
['Attention, warning, spelling',X('Luister eens! Hoor eens! = Listen!','Pas op! Voorzichtig! = Watch out! Careful!','Hoe spel je dat? = How do you spell that?','Laat eens horen. Zeg het maar. = Tell me.','Veel beterschap! = Get well soon!')]]},
{t:'Dat mag absoluut niet!',p:[
['Forbidding',X('Je mag hier niet roken. = You may not smoke here.','U mag geen alcohol drinken. = You must not drink alcohol.')+W('<b>mogen + niet / geen + infinitive.</b> The noun rule for <i>geen</i> stays the same.'),'7i'],
['Hope',T(['Pattern','Example'],[['Hopelijk + verb','Hopelijk komt ze morgen.'],['Ik hoop dat + subclause','Ik hoop dat ze morgen komt.'],['…, hoop ik','Ze komt toch, hoop ik?'],['Reaction','Ik hoop het. Dat hoop ik ook.']]),'7j'],
['At the pharmacy',X('Hebt u een voorschrift? = Do you have a prescription?','Drie keer per dag, voor de maaltijd. = Three times a day, before meals.','een middel tegen de hoest = something for the cough')]]},
{t:'De sociale zekerheid',p:[
['What to remember from the text',`<ul><li>Employees, employers and the state all pay for social security.</li><li>It covers illness, unemployment, child benefit (<i>kinderbijslag</i>) and pension.</li><li>The self-employed must insure themselves. They get child benefit and a pension, but no support when they lose their work.</li><li>People who fall through the net (<i>uit de boot vallen</i>) can turn to the <i>O.C.M.W.</i> for a minimum income.</li><li>The problem: fewer working people, more pensioners, high wage costs. All parties want reform.</li></ul>`+W('Figures and institutions in the book date from its 1996-2003 editions. Learn them as reading comprehension.'),'7l'],
['Verb to noun',T(['Type','Examples'],[['-ing: always de','de verzekering, de stijging, de oplossing'],['stem: mostly de','de groei, de hoop, de wens'],['learn by heart','het ontslag, het onderzoek, de keuze, de hulp']]),'7k']]}]},
8:{name:'Uit eten',theme:'Comparing, relative clauses, clothes, restaurant',
quick:[
'<b>Comparative:</b> adjective + er. After r: + der (<i>duurder</i>).',
'<b>Superlative:</b> het + -st, or de / het + -ste before a noun. Ends in -isch: <i>het meest</i>.',
'<b>Irregular:</b> goed, beter, best. veel, meer, meest. weinig, minder, minst. graag, liever, liefst.',
'<b>dan</b> after a comparative, <b>als</b> after <i>even, zo, net zo</i>.',
'<b>die</b> for de-words and all plurals, <b>dat</b> for het-words. The verb goes to the end.',
'<b>om … te</b> = in order to. Separable: <i>om uit te rusten</i>.',
'<b>Thing: waar + preposition</b> (waarover). <b>Person: preposition + wie</b> (over wie).',
'<b>Materials end in -en</b> and never get -e: <i>een leren riem</i>. Plastic and nylon do not change.',
'<b>Wat een</b> + noun, <b>wat</b> + adjective alone.',
'<b>zou / zouden</b> + infinitive = wish, suggestion, doubt.'],
les:[
{t:'Dat is veel gezonder!',p:[
['Comparative: forms',T(['Rule','Example'],[['+ er','moeilijk, moeilijker'],['spelling changes','dik, dikker. groot, groter. lief, liever. wijs, wijzer'],['ends in r: + der','duur, duurder. ver, verder'],['irregular','goed, beter. veel, meer. weinig, minder. graag, liever. vaak, vaker']]),'8a'],
['Comparative before a noun',T(['Without -e','With -e'],[['een groter huis','het grotere huis'],['goedkoper personeel','een grotere kamer'],['','grotere kamers']])+W('Same rule as every adjective: no -e only with a singular het-word after <i>een, geen</i> or nothing. <b>meer</b> and <b>minder</b> never get -e.'),'8b'],
['Conviction and courage',X('Dat is beter, zou ik zeggen. = That is better, I would say.','Kop op! = Cheer up!','Hou moed! = Keep your spirits up!'),'8m']]},
{t:'Dat is jouw schuld!',p:[
['Comparing two things',T(['Meaning','Pattern','Example'],[['equal','even … als','Jan is even groot als Piet.'],['less','niet zo … als','Jan is niet zo groot als Piet.'],['less','minder … dan','Jan is minder sterk dan Piet.'],['more','comparative + dan','Jan is groter dan Piet.']]),'8c'],
['dan hij or dan hem?',X('Bert is groter dan hij. = than he is: compared with the subject','Ik zie Bert vaker dan hem. = than I see him: compared with the object')+W('Finish the sentence in your head: <i>groter dan hij (is)</i>.'),'8c'],
['Correcting yourself and blaming',X('Hij komt niet. Of beter, hij kan niet komen. = Or rather …','Of nee, … / Of liever, … = Or no … / Or rather …','Dat is jouw schuld. = That is your fault.'),'8m']]},
{t:'Wat een toestand!',p:[
['Superlative',T(['Use','Form','Example'],[['alone','het + -st','Zij loopt het snelst.'],['before a noun','de / het + -ste','de langste nacht, het beste boek'],['-isch','het meest','Hij is het meest optimistisch.'],['irregular','','best, meest, minst, liefst, vaakst']])+W('Place words: de voorste rij, de achterste rij, het bovenste rek, het onderste rek.'),'8d'],
['Relative pronoun: die or dat',T(['Refers to','Use','Example'],[['de-word','die','de man die daar staat'],['het-word','dat','het boek dat ik lees'],['plural','die','de boeken die ik lees']]),'8e'],
['Order in the relative clause',X('De trein die om acht uur vertrekt, is vol. = The train that leaves at eight is full.','Ik zoek een kamer die niet te duur is. = I am looking for a room that is not too expensive.')+W('The relative clause is a subclause: verb at the end. After it, the main clause goes on.'),'8f'],
['Purpose: om … te',X('Hij spaart om een auto te kopen. = He is saving to buy a car.','Ik neem vakantie om uit te rusten. = I am taking a break to rest.')+W('Everything goes between <b>om</b> and <b>te</b>. With separable verbs, <b>te</b> stands in the middle.'),'8g']]},
{t:'Naar Antwerpen!',p:[
['Asking with a preposition',T(['About','Pattern','Example'],[['a thing','waar + preposition','Waarover praat je?'],['a person','preposition + wie','Over wie praat je?'],['a place','waar','Waar ligt Gent?']])+W('Not <i>over wat</i>. <b>met</b> becomes <b>mee</b>: waarmee.'),'8h'],
['Verbs with a fixed preposition',T(['Verb','Example'],[['denken aan','Ik denk aan je.'],['wachten op','We wachten op de bus.'],['kijken naar','Ze kijkt naar tv.'],['lijken op','Hij lijkt op zijn vader.'],['genieten van','Geniet van je dag!'],['praten over','We praten over het werk.']]),'8o']]},
{t:'Nieuwe kleren',p:[
['Materials',T(['Noun','Adjective'],[['wol','een wollen trui'],['katoen','een katoenen hemd'],['leer','een leren tas'],['zijde','een zijden das'],['plastic, nylon','een plastic zak, nylon kousen']])+W('Never an extra -e: <i>het wollen jasje</i>. Or use <b>van</b>: <i>een trui van wol</i>.'),'8i'],
['In the shop',X('Welke maat hebt u? = What size are you?','Mag ik dit even passen? = May I try this on?','Het zit goed. = It feels comfortable.','Het past niet. = It does not fit.','Het staat je goed. = It suits you.','De das past bij je hemd. = The tie goes with your shirt.'),'8j'],
['Giving your opinion',T(['Fact','Opinion'],[['Het is een mooi jasje.','Ik vind het een mooi jasje.'],['Dat zijn dure schoenen.','Ik vind dat dure schoenen.']]),'8r'],
['Adjectives in -end',X('een opvallende jas = an eye-catching coat (opvallen)','de volgende trein = the next train (volgen)')+W('Infinitive + <b>d</b>, then the normal -e rule.'),'8q']]},
{t:'Eet smakelijk!',p:[
['Surprise: wat, wat een',T(['Pattern','Example'],[['wat / hoe + adjective','Wat lekker! Hoe leuk!'],['wat een (+ adjective) + noun','Wat een mooie avond! Wat een toestand!']])+W('Also in the plural: <i>Wat een mooie bloemen!</i>'),'8k'],
['zou, zouden',T(['Use','Example'],[['wish','Ik zou graag vis willen.'],['preference','We zouden liever thuisblijven.'],['suggestion','Zou je niet beter een taxi nemen?'],['doubt','Zou hij ziek zijn?']])+W('Singular <b>zou</b>, plural <b>zouden</b>, infinitive at the end.'),'8l'],
['In the restaurant',X('Hebt u gereserveerd? = Did you book?','Mogen we de kaart? = May we see the menu?','Smakelijk! = Enjoy!','Op je gezondheid! Proost! = Cheers!','Heeft het gesmaakt? = Did you enjoy it?','De rekening, alstublieft. = The bill, please.'),'8m']]},
{t:'De Belgische economie',p:[
['What to remember from the text',`<ul><li>Most Belgians work in services. Farming is a very small share.</li><li>Farms: large in northern Wallonia, small and intensive family farms in Flanders.</li><li>Industry: Wallonia (Luik, Charleroi) lost coal and steel. Flanders modernised after the Second World War. Textiles are typical of southwest Flanders.</li><li>Trade: export economy, ports of Antwerp, Ghent and Zeebrugge. Main customers are the neighbouring countries.</li><li>Social climate: automatic indexation, few strike days, three political trade unions, very high membership.</li></ul>`,'8n']]}]},
9:{name:'Solliciteren voor een nieuwe baan',theme:'The past tense, not having to, letters',
quick:[
"<b>'t fokschaap:</b> stem ends in t, f, k, s, ch, p: <b>-te(n)</b>. Otherwise <b>-de(n)</b>.",
'<b>Look at the infinitive:</b> reizen, reisde. leven, leefde.',
'<b>Irregular:</b> plural is usually singular + en. Short a becomes long: <i>zag, zagen</i>.',
'<b>toen</b> only for the past: one time or period. <b>als</b> in the past = every time.',
'<b>Imperfectum</b> for stories, habits and descriptions. <b>Perfectum</b> for a fact or result now.',
'<b>niet hoeven te</b> = not have to. Also with geen, nooit, niets, alleen, maar, pas, zelden.',
"<b>zo'n</b> + singular countable. <b>zulk</b> + het-word. <b>zulke</b> + de-word or plural.",
'<b>Wat voor een</b> only with a singular countable noun.',
'<b>het</b> before the person (het hem), <b>dat</b> after the person (hem dat).',
'<b>was aan het</b> + infinitive = was doing.'],
les:[
{t:'Ik maakte me zorgen!',p:[
['Imperfectum: regular',T(['Stem ends in','Ending','Example'],[['t, f, k, s, ch, p','-te, -ten','werken: werkte, werkten'],['anything else','-de, -den','bellen: belde, belden']])+W('Stem already ends in t or d: double it. <i>praten, praatte. antwoorden, antwoordde.</i><br>v and z in the infinitive: <b>-de</b>. <i>leven, leefde. reizen, reisde.</i>'),'9a'],
['toen, two uses',T(['Use','Example'],[['= then','Toen ging de telefoon. (inversion)'],['= when, linking word','Toen ik thuiskwam, sliep hij. (verb last)']])+W('Never with the present: use <b>dan</b>. As a linking word, never with the perfectum.'),'9c'],
['Separable verbs',X('Hij belde me gisteren op. = main clause: separated','Toen hij me opbelde, sliep ik. = subclause: together'),'9d']]},
{t:'Dat hoeft niet',p:[
['niet hoeven te',X('Moet ik wachten? Nee, dat hoeft niet. = No, that is not necessary.','Je hoeft niet te betalen. = You do not have to pay.','Je hoeft alleen even te bellen. = You only need to call.')+W('Use it with a negative or restrictive word: <b>niet, geen, nooit, niets, zelden, alleen, maar, pas</b>. Positive obligation: <b>moeten</b> without te.'),'9e,9f'],
['wat voor (een)',T(['Noun','Use'],[['singular countable','Wat voor (een) auto heb je?'],['plural','Wat voor boeken lees je?'],['uncountable','Wat voor kaas is dit?']]),'9g'],
["zo'n, zulk, zulke",T(['Noun','Use','Example'],[['singular countable',"zo'n","zo'n fiets, zo'n huis"],['uncountable het-word','zulk','zulk weer, zulk haar'],['uncountable de-word','zulke','zulke wijn'],['plural','zulke','zulke mensen']]),'9g']]},
{t:'In Parijs ging Elly dansen!',p:[
['Imperfectum: irregular',T(['Infinitive','Singular','Plural'],[['zijn','was','waren'],['hebben','had','hadden'],['gaan','ging','gingen'],['komen','kwam','kwamen'],['zien','zag','zagen'],['zeggen','zei','zeiden'],['doen','deed','deden'],['kunnen','kon','konden'],['weten','wist','wisten'],['staan','stond','stonden']])+W('One form for all singular persons, one for the plural. The full list is in Flashcards, under Irregular verbs.'),'9b'],
['Use 1: habits and situations',X('Vroeger woonde ik in een dorp. = I used to live in a village.','Elke zomer gingen we naar zee. = Every summer we went to the seaside.'),'9h'],
['Interrupting and carrying on',X('Mag ik u even onderbreken? = May I interrupt you?','Neem me niet kwalijk, maar … = Excuse me, but …','Moment, ik wilde nog zeggen dat … = One moment, I still wanted to say …'),'9l']]},
{t:'Een baan voor Bert?',p:[
['Use 2: telling a story',X('Ik liep op straat, zag een vacature en ging binnen. = I was walking, saw a vacancy and went in.')+T(['Imperfectum','Perfectum'],[['what happened at a moment in the past, step by step','a fact or result that matters now'],['Ik zag gisteren een mooie jas.','Ik heb hem niet gekocht.']]),'9h'],
['het and dat for a whole sentence',X('Weet je dat ze trouwt? Ja, ik weet het. = Yes, I know.','Dat weet ik. = That I know. (stress)')+W('<b>het</b> cannot open the sentence, <b>dat</b> can.')],
['Two pronouns together',T(['Order','Example'],[['het + person','Ze heeft het hem verteld.'],['person + dat','Ze heeft hem dat verteld.'],['with aan','Ze heeft het / dat aan hem verteld.']]),'9i']]},
{t:'Bert heeft een snoepje gekocht',p:[
['was / waren aan het',X('Ik was aan het koken toen je belde. = I was cooking when you called.','Ze waren aan het praten. = They were talking.')+W('Combine it with <b>toen</b> or <b>terwijl</b>.'),'9j'],
['zien, horen, voelen + infinitive',T(['Tense','Example'],[['present','Ik hoor hem zingen.'],['past','Ik zag haar binnenkomen.'],['perfectum','Ik heb hem horen zingen.']])+W('No <b>te</b>. In the perfectum you get two infinitives, not a participle.'),'9k']]},
{t:'Lees je wel eens de krant?',p:[
['Letters',T(['','Formal','Informal'],[['Opening','Geachte mevrouw, Geachte heer,','Beste Els, Dag Els,'],['Closing','Hoogachtend, Met vriendelijke groeten,','Groeten, Tot gauw, Tot kijk,']]),'9l'],
['Compounds',X('de krant + de lezer = de krantenlezer','de televisie + het programma = het televisieprogramma')+W('One word. The article is that of the <b>last</b> part.'),'9m'],
['What to remember from the texts',`<ul><li>The Dutch read more newspapers than the Flemish.</li><li>Papers got dearer because of paper costs.</li><li>Humo is a radio and TV magazine, not a daily.</li></ul>`,'9n']]},
{t:'Vrije tijd',p:[
['What to remember from the text',`<ul><li>The Flemish work less than before and have more free time. Television fills most of it.</li><li>Hobbies: collecting, painting, chess, playing cards in the <i>stamcafé</i>.</li><li>Village life and clubs are in decline. Sports clubs and music festivals are popular.</li><li>Holidays: far countries and the Mediterranean. Weekends: the coast and the Ardennes.</li></ul>`,'9n'],
['Word building',T(['Pattern','Example'],[['on- = not','onbekend, ongelukkig'],['-ig = who has it','dorstig, geduldig, verdrietig'],['-ing, de','de tekening, de herinnering']]),'9p,9o']]}]},
10:{name:'En hoe ging het verder?',theme:'Word order, te + infinitive, small words',
quick:[
'<b>Genitive:</b> name + s. After a, i, o, u, y: \'s. After s: apostrophe. <i>Berts, Anna\'s, Els\'</i>.',
'<b>staan / zitten / liggen / lopen / hangen + te + infinitive.</b> In the perfectum <b>te</b> disappears.',
'<b>After the final verbs</b> only one group may stand, and it must begin with a preposition.',
'<b>sommigen, velen, anderen:</b> + n for people when no noun follows.',
'<b>te:</b> after proberen, beginnen, beloven, vergeten, besluiten, hoeven, lijken, schijnen.',
'<b>No te:</b> after kunnen, willen, mogen, moeten, zullen, gaan, komen, blijven, laten, zien, horen, voelen.',
'<b>te … om te</b> and <b>genoeg om te:</b> om is obligatory.',
'<b>End group:</b> gekomen is or is gekomen, both fine. With an infinitive the auxiliary comes first.',
'<b>Middle:</b> pronouns, time (general before specific), then the rest.',
'<b>alle</b> kinderen, <b>al</b> de kinderen, ze komen <b>allemaal</b>, <b>alles</b> is klaar.',
'<b>Diminutives</b> are always <i>het</i>: -je, -tje, -pje, -etje, -kje.'],
les:[
{t:'Bert ziet het wel zitten',p:[
['Expressions with het',T(['Expression','Meaning'],[['het hebben over','to be talking about'],['het hebben tegen','to be talking to'],['het druk hebben','to be busy'],['het naar zijn zin hebben','to be enjoying oneself'],['het zien zitten','to feel positive about it']])+X('Ik heb het hier naar mijn zin. = I like it here.'),'10a'],
['Possession',T(['Ends in','Genitive'],[['most names','Berts moeder, Peters fiets'],['a, i, o, u, y',"Anna's tas, Elly's winkel"],['s',"Els' boek, Hans' kamer"]])+W('Only for names and family members. You can also say <i>de tas van Anna</i> or, informally, <i>Anna haar tas</i>.'),'10b'],
['Posture verb + te',T(['Tense','Example'],[['present','Hij zit te lezen.'],['question','Wat sta je daar te doen?'],['subclause','… die in de winkel staat te praten'],['perfectum','Hij heeft zitten lezen.']])+W('This also means: he is reading. In the perfectum <b>te</b> drops.'),'10c']]},
{t:'Rare mensen, die Vlamingen!',p:[
['After the end group',X('Hij heeft lang gepraat met zijn baas. = also: Hij heeft lang met zijn baas gepraat.','Ze zegt dat ze niet houdt van vis. = also: dat ze niet van vis houdt.')+W('Only <b>one</b> group, and only with a preposition. Not with fixed expressions: <i>Hij heeft het naar zijn zin gehad.</i>'),'10d'],
['je, ze, men',X('Je mag hier niet parkeren. = You (anyone) cannot park here.','Ze spreken hier Frans. = They (people) speak French here.','Men spreekt hier Frans. = formal')+W('<b>ze</b> excludes the speaker and takes a plural verb.'),'10e'],
['Ordering arguments',T(['Function','Words'],[['listing','ten eerste, ten tweede, ten slotte'],['adding','bovendien, daarbij, verder'],['pairing','niet alleen … maar ook']])+W('After <i>ten eerste</i> or <i>bovendien</i> at the start: verb, then subject.'),'10f']]},
{t:'Moeder zijn is moeilijk',p:[
['sommige or sommigen',T(['Situation','Form','Example'],[['noun follows','-e','Sommige mensen roken.'],['people, no noun','-en','Sommigen roken.'],['things, no noun','-e','Sommige zijn duur.'],['big numbers','always -en','honderden, duizenden']])+W('<b>weinig / veel</b> vrienden, but <b>de weinige / de vele</b> vrienden.'),'10g'],
['With te or without',T(['With te','Without te'],[['proberen, beginnen','kunnen, willen, mogen, moeten, zullen'],['beloven, vergeten, besluiten','gaan, komen, blijven, laten'],['hoeven, lijken, schijnen, blijken','zien, horen, voelen'],['zeggen, vragen, denken','']])+W('<b>stoppen met</b> + infinitive: <i>Hij stopt met roken.</i>'),'10h'],
['Adjective + (om) te',X('Het is moeilijk (om) te kiezen. = It is hard to choose.','Hij is te moe om te werken. = He is too tired to work.','Ze is oud genoeg om te stemmen. = She is old enough to vote.')+W('Keep <b>om</b> after <i>te …</i> and <i>… genoeg</i>.'),'10i']]},
{t:'Gewoonten',p:[
['Order of the final verbs',T(['Final group','Correct'],[['auxiliary + participle','dat hij <b>is gekomen</b> / dat hij <b>gekomen is</b>'],['auxiliary + infinitive','dat hij niet <b>kan komen</b>'],['three verbs','dat hij niet <b>heeft kunnen komen</b>']])+W('The participle may stand first or last. An infinitive always follows its auxiliary.'),'10j'],
['Family',T(['Dutch','English'],[['de neef','cousin or nephew'],['de nicht','cousin or niece'],['de oom, de tante','uncle, aunt'],['het kleinkind','grandchild']]),'10n']]},
{t:'Vlaamse gewoonten',p:[
['Order in the middle of the sentence',T(['Position','What','Example'],[['1','pronouns','Ik heb <b>het je</b> gezegd.'],['2','time: general, then specific','<b>morgen om negen uur</b>'],['3','other groups and objects','<b>de trein naar Gent</b>']])+X('Ik heb hem gisteren na de les in de stad gezien. = I saw him in town yesterday after class.')+W('<i>altijd, nooit, soms, ook, nog</i> stand where <i>niet</i> would stand.'),'10k'],
['Useful expressions',X('Je hebt gelijk. = You are right.','Hij heeft recht op vakantie. = He is entitled to a holiday.','Ze zijn nog lang niet klaar. = They are far from ready.'),'10s'],
['Religion: what to remember',`<ul><li>You choose your religion freely. Catholicism is the largest.</li><li>Few people still go to church regularly, but many marry and are buried there.</li><li>Ties remain in politics and in schools.</li></ul>`,'10o']]},
{t:'Feesten in Vlaanderen',p:[
['al, alle, allemaal, alles',T(['Word','Use','Example'],[['alle','+ noun','alle kinderen'],['al','+ de, het, mijn','al de kinderen'],['allemaal','refers back to a noun','De kinderen lachen allemaal.'],['alles','= everything','Alles is in orde.'],['helemaal','= completely','De fles is helemaal leeg.']]),'10l'],
['Diminutives',T(['Ending','Example'],[['-je','huisje, katje'],['-tje','schoentje, deurtje, eitje'],['-pje','boompje, filmpje'],['-etje','balletje, mannetje'],['-kje','koninkje']])+W('Always <b>het</b>. The meaning can be small or dear.'),'10m'],
['Holidays',T(['Date','Holiday'],[['6 december','Sinterklaas'],['25 december','Kerstmis'],['1 januari','Nieuwjaar'],['6 januari','Driekoningen'],['1 mei','Feest van de Arbeid'],['11 juli','Vlaamse feestdag'],['21 juli','Belgische nationale feestdag'],['11 november','herdenking van de eerste wereldoorlog']]),'10o,10r']]},
{t:'Brussel',p:[
['What to remember from the text',`<ul><li>Brussels lies north of the language border and has a Flemish past.</li><li>It is officially bilingual, but in practice you mostly hear French.</li><li>Many inhabitants are not Belgian.</li><li>Many Flemish people work there but prefer not to live there.</li><li>Dutch-language schools and culture are growing.</li></ul>`,'10o'],
['Last check',X('Hij doet zijn best. = He does his best.','Ze is zich bewust van het probleem. = She is aware of the problem.')+W('Finish with linking words and prepositions: they come back in every exam.'),'10p,10q']]}]}
};
