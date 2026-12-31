/* VlaamsGoTaxi: de accountpagina (account.html): inloggen met een code of met Google, profiel, ritten, en voor bedrijven de offerte, gasten boeken en facturen. Hoort bij account.js. */
(function(){
"use strict";
var A=window.VGTacc;if(!A){location.replace("index.html");return} /* klantaccount staat uit */
var K=A.kit,LANG=K.LANG,$=K.$,Q=K.Q,QA=K.QA,esc=K.esc,tab=K.tab,ic=K.ic,call=K.call,put=K.put,gone=K.gone,isBiz=K.isBiz,top_=K.top_,TEL="+32 470 24 86 86";
var T={
nl:{goog:"Doorgaan met Google",or:"of",googP:"Van Google krijgen wij alleen uw naam en e-mailadres.",lead:"Zo ziet u uw ritten en boekt u sneller.",em:"Uw e-mailadres",send:"Stuur mij een code",guest:"Liever zonder account?",guestA:"Boek gewoon verder",priv:"Wij gebruiken uw gegevens enkel voor uw account en uw ritten. U kunt uw account altijd verwijderen.",
 code:"Vul de code in",codeL:function(e){return"We stuurden een code naar <b>"+e+"</b>."},codeLbl:"Code van 6 cijfers",ok:"Verder",no:"Geen code gekregen? Kijk ook bij spam.",again:"Stuur opnieuw",sent:"Nieuwe code verstuurd",other:"Ander e-mailadres",
 name:"Naam",tel:"Telefoon",
 homeP:"Thuisadres",workP:"Werkadres",nr:"Nr.",wis:"Wissen",loc:"Gebruik mijn huidige locatie",
 ck:"Mijn chauffeur mag mijn naam en adres bewaren voor volgende ritten.",ckS:"Niet verplicht",save:"Bewaren",saved:"Bewaard",ride:"Rit boeken",
 del:"Account verwijderen",delQ:"Uw account en adressen worden gewist. Gereden ritten blijven bewaard voor de boekhouding.",delY:"Ja, verwijderen",keep:"Nee",deld:"Uw account is verwijderd.",
 old:"Voorbij",st:{ok:"Bevestigd",wait:"In behandeling",pay:"Wacht op betaling",wish:"Wijziging gevraagd",done:"Gereden",off:"Geannuleerd",past:"Voorbij"},chg:"Wijzigen",can:"Annuleren",canQ:"Deze rit annuleren?",canY:"Ja, annuleren",cand:"Uw rit is geannuleerd.",canL:"Geannuleerd. Het is minder dan 2 uur voor vertrek, bel ons: ",
 rep:"Opnieuw boeken",pays:{cash:"Cash",card:"Kaart in de wagen",online:"Online vooraf",paid:"Betaald",inv:"Op uw maandfactuur"},find:"We zoeken uw chauffeur",none:"U hebt geen lopende ritten.",guests:function(n){return n+" gasten"},
 pers:function(n){return n+(n==1?" persoon":" personen")},
 pT:"Voor uzelf",pL:"U boekt af en toe of vaak een taxi voor uzelf.",pI:["Uw gegevens één keer invullen","Thuis en werk met één tik","Al uw ritten bij elkaar"],pB:"Account maken",
 bT:"Voor uw bedrijf",bL:"U boekt taxi’s voor gasten, klanten of collega’s.",bI:["Al uw gasten in één keer boeken","Eén factuur per maand, na goedkeuring","Alle ritten en facturen bij elkaar"],bB:"Bedrijfsaccount maken",has:"Al een account?",
 co:"Bedrijfsnaam",vat:"Btw-nummer",per:"Contactpersoon",cadr:"Bedrijfsadres",pay:"Betalen",p1:"Per rit",p1s:"Cash of kaart in de wagen",p2:"Eén factuur per maand",p2s:{"":"Kan nadat wij uw bedrijf goedkeuren",asked:"Aangevraagd. Wij bekijken uw bedrijf.",yes:"Goedgekeurd",no:"Niet mogelijk voor uw bedrijf. Vragen? Bel ons."},
 of:"Onze offerte",ofL:"Lees ze rustig. U krijgt ze ook per e-mail.",oi:[["Prijs","De prijs die u bij het boeken ziet"],["Annuleren","Gratis tot 2 uur voor vertrek"],["Factuur","Eén per maand, na goedkeuring"],["Betalen","Binnen 30 dagen"]],full:"Lees de volledige offerte",draft:"Dit is een ontwerp. Een advocaat kijkt de tekst nog na.",who:"Uw naam",role:"Uw functie",roleP:"bv. zaakvoerder",ofck:"Ik heb de offerte gelezen en ga akkoord. Ik mag beslissen voor mijn bedrijf.",ag:"Akkoord",ofok:"Bedankt. Uw bedrijfsaccount is klaar.",ofcode:"Bevestig met een code",
 date:"Datum",g:"Gasten",gn:"Naam van de gast",time:"Uur",ppl:"Personen",info:"Vlucht of opmerking",gtel:"Telefoon van de gast",opt:"niet verplicht",all:function(n){return"Toon alle "+n},less:"Toon minder",add:"Gast toevoegen",paste:"Lijst plakken",pasteL:"Kopieer uw lijst uit Excel. Eén gast per regel: naam, uur, vlucht, aantal personen.",pasteB:"Toevoegen",pasted:function(n){return n+(n==1?" gast toegevoegd":" gasten toegevoegd")},rm:"Verwijderen",okg:"Klaar",
 aP:"Ophaaladres of luchthaven",bP:"Bestemming",tot:function(n){return n+(n==1?" rit":" ritten")},totS:{inv:"Komt op uw maandfactuur",online:"Vooraf online, u krijgt een betaallink",cash:"Cash in de wagen",card:"Kaart in de wagen"},how:"Hoe betaalt u?",book:function(n){return n==1?"1 rit boeken":n+" ritten boeken"},booked:function(n){return n==1?"1 rit geboekt":n+" ritten geboekt"},bookedL:"Wij bevestigen telefonisch. U krijgt alle ritnummers per e-mail.",more:"Nog gasten boeken",calc:"Prijs wordt berekend…",nokm:"Afstand niet berekend. Bel ons gerust.",
 inv:"Facturen",r:function(n){return n+(n==1?" rit":" ritten")},run:"Loopt nog",paid:"Betaald",open:"Te betalen",pep:"Uw factuur komt via Peppol, rechtstreeks in uw boekhouding.",noinv:"Nog geen facturen.",
 ov:"Overzicht",pr:"Profiel",hi:function(n){return"Dag "+n+"."},hiNew:function(n){return"Dag "+n+", waar wilt u naartoe?"},hiBiz:function(n){return"Dag "+n+", voor wie boekt u een rit?"},hiWait:function(n){return"Dag "+n+", we hebben uw aanvraag goed ontvangen."},hiPay:function(n){return"Dag "+n+", uw rit wacht op betaling."},hiWish:function(n){return"Dag "+n+", we bekijken uw wijziging."},
 hiGo:function(n,w,p){return"Dag "+n+", "+w+" brengen we u "+p+"."},toX:function(p){return"naar "+p},toHome:"naar huis",toWork:"naar uw werk",day0:"vandaag",day1:"morgen",dayW:function(d){return d},dayD:function(d){return"op "+d},
 goBiz:function(w,n,g,p){return w+" vertrek"+(n>1?"ken "+n+"\u00a0gasten":"t "+g)+(p?" naar "+p:"")+"."},goUs:function(w,n,g){return w+" brengen we "+(n>1?n+"\u00a0gasten":g)+" naar u."},
 newR:"Nieuwe rit",newRs:"Nieuwe ritten",toH:"Naar huis",toW:"Naar werk",to40:"Tot 40 gasten in één keer, ook uit Excel.",also:"Ook gepland",plan:"Gepland",allR:"Alle ritten",allI:"Alle facturen",ridesH:"Uw ritten",invH:"Uw facturen",yours:"Uw gegevens",addrs:"Uw adressen",saveA:"Bewaar uw adressen",oneTap:"Daarna boekt u met één tik.",addH:"Thuis toevoegen",addW:"Werk toevoegen",
 from:function(p){return"vanaf "+p},toP:function(p){return"naar "+p},drvN:function(d){return d+" rijdt u"},drvP:function(d){return d+" reed u"},drvB:function(d){return"Chauffeur "+d},drvG:function(d){return d+" rijdt"},findB:"We zoeken een chauffeur",conf:"Wij bellen u om uw rit te bevestigen.",free:"Gratis annuleren tot 2 uur voor vertrek.",late:"Nog iets wijzigen? Bel",nrT:"Rit",retry:"Opnieuw proberen",
 welc:"Welkom",welcL:"Hoe heet u, en op welk nummer bereikt uw chauffeur u?",step:"Nog één stap",stepL:"Lees onze offerte en ga akkoord. Daarna boekt u ritten voor al uw gasten.",ofRead:"Offerte lezen",ofS:"In het kort",ofA:"Akkoord gaan",ofOk:"U ging akkoord met onze offerte.",
 busy:"Even geduld…",
 err:{google:"Inloggen met Google is niet gelukt. Probeer opnieuw of vraag een code per e-mail.",net:"Geen verbinding. Probeer opnieuw.",email:"Controleer het e-mailadres.",wait:"Er is net een code verstuurd. Wacht even.",limit:"Te veel pogingen. Probeer het later opnieuw.",mail:"De e-mail kon niet verstuurd worden. Probeer het later opnieuw.",bad:"Deze code klopt niet.",old:"Deze code werkt niet meer. Vraag een nieuwe.",login:"Log opnieuw in.",open:"Er staat nog een factuur open. Bel ons: "+TEL+".",name:"Vul uw naam in.",phone:"Controleer het telefoonnummer.",company:"Vul de bedrijfsnaam in.",vat:"Controleer het btw-nummer. Bv. BE 0123.456.789.",work:"Kies het adres uit de lijst en vul het huisnummer in.",role:"Vul uw naam en functie in.",tick:"Vink aan dat u akkoord gaat.",adr:"Kies beide adressen uit de lijst en vul het huisnummer in.",date:"Kies een datum.",g0:"Voeg minstens één gast toe.",g40:"U kunt 40 gasten per keer boeken.",gname:"Vul de naam in.",gtime:"Vul het uur in.",gsoon:"Reserveer minstens 1 uur vooraf.",gphone:"Controleer het telefoonnummer.",gpeople:"Kies 1 tot 8 personen.",credit:"Uw maandbedrag is bereikt. Kies een andere betaalwijze of bel ons.",dup:"Deze ritten zijn al geboekt.",offer:"Aanvaard eerst onze offerte.",notfound:"Deze rit kan niet meer gewijzigd worden.",street:"Geen straat gevonden. Controleer de spelling of typ ook de gemeente.",nosearch:"Zoeken lukt nu niet. Probeer het later opnieuw.",nonr:"Adres niet gevonden. Controleer het huisnummer.",noloc:"Uw locatie kon niet bepaald worden. Typ het adres.",other:"Dat lukte niet. Probeer opnieuw of bel ons."}},
fr:{goog:"Continuer avec Google",or:"ou",googP:"Google nous transmet uniquement votre nom et votre adresse e-mail.",lead:"Retrouvez vos courses et réservez plus vite.",em:"Votre adresse e-mail",send:"Envoyez-moi un code",guest:"Plutôt sans compte ?",guestA:"Réservez directement",priv:"Vos données servent uniquement à votre compte et à vos courses. Vous pouvez supprimer votre compte à tout moment.",
 code:"Entrez le code",codeL:function(e){return"Nous avons envoyé un code à <b>"+e+"</b>."},codeLbl:"Code à 6 chiffres",ok:"Continuer",no:"Pas reçu de code ? Regardez aussi dans les spams.",again:"Renvoyer",sent:"Nouveau code envoyé",other:"Autre adresse e-mail",
 name:"Nom",tel:"Téléphone",
 homeP:"Adresse du domicile",workP:"Adresse du travail",nr:"N°",wis:"Effacer",loc:"Utiliser ma position actuelle",
 ck:"Mon chauffeur peut garder mon nom et mon adresse pour mes prochaines courses.",ckS:"Facultatif",save:"Enregistrer",saved:"Enregistré",ride:"Réserver une course",
 del:"Supprimer mon compte",delQ:"Votre compte et vos adresses seront effacés. Les courses effectuées restent conservées pour la comptabilité.",delY:"Oui, supprimer",keep:"Non",deld:"Votre compte est supprimé.",
 old:"Passées",st:{ok:"Confirmée",wait:"En traitement",pay:"Paiement attendu",wish:"Modification demandée",done:"Effectuée",off:"Annulée",past:"Passée"},chg:"Modifier",can:"Annuler",canQ:"Annuler cette course ?",canY:"Oui, annuler",cand:"Votre course est annulée.",canL:"Annulée. Il reste moins de 2 heures avant le départ, appelez-nous : ",
 rep:"Réserver à nouveau",pays:{cash:"Cash",card:"Carte dans le taxi",online:"En ligne à l’avance",paid:"Payé",inv:"Sur votre facture du mois"},find:"Nous cherchons votre chauffeur",none:"Vous n’avez pas de course en cours.",guests:function(n){return n+" invités"},
 pers:function(n){return n+(n==1?" personne":" personnes")},
 pT:"Pour vous",pL:"Vous réservez un taxi pour vous-même.",pI:["Vos données, à remplir une seule fois","Maison et travail en un geste","Toutes vos courses au même endroit"],pB:"Créer un compte",
 bT:"Pour votre entreprise",bL:"Vous réservez pour des invités, clients ou collègues.",bI:["Tous vos invités en une seule fois","Une facture par mois, après accord","Courses et factures au même endroit"],bB:"Créer un compte entreprise",has:"Déjà un compte ?",
 co:"Nom de l’entreprise",vat:"Numéro de TVA",per:"Personne de contact",cadr:"Adresse de l’entreprise",pay:"Paiement",p1:"Par course",p1s:"Cash ou carte dans le taxi",p2:"Une facture par mois",p2s:{"":"Possible après notre accord",asked:"Demandée. Nous examinons votre entreprise.",yes:"Approuvée",no:"Pas possible pour votre entreprise. Des questions ? Appelez-nous."},
 of:"Notre offre",ofL:"Lisez-la à votre aise. Vous la recevez aussi par e-mail.",oi:[["Prix","Le prix affiché à la réservation"],["Annulation","Gratuite jusqu’à 2 h avant le départ"],["Facture","Une par mois, après accord"],["Paiement","Dans les 30 jours"]],full:"Lire l’offre complète (en néerlandais)",draft:"Ceci est un projet. Un avocat doit encore relire le texte.",who:"Votre nom",role:"Votre fonction",roleP:"p. ex. gérant",ofck:"J’ai lu l’offre et je l’accepte. Je peux décider pour mon entreprise.",ag:"J’accepte",ofok:"Merci. Votre compte entreprise est prêt.",ofcode:"Confirmez avec un code",
 date:"Date",g:"Invités",gn:"Nom de l’invité",time:"Heure",ppl:"Personnes",info:"Vol ou remarque",gtel:"Téléphone de l’invité",opt:"facultatif",all:function(n){return"Voir les "+n},less:"Voir moins",add:"Ajouter",paste:"Coller une liste",pasteL:"Copiez votre liste depuis Excel. Un invité par ligne : nom, heure, vol, nombre de personnes.",pasteB:"Ajouter",pasted:function(n){return n+(n==1?" invité ajouté":" invités ajoutés")},rm:"Supprimer",okg:"Terminé",
 aP:"Adresse de départ ou aéroport",bP:"Destination",tot:function(n){return n+(n==1?" course":" courses")},totS:{inv:"Sur votre facture du mois",online:"En ligne à l’avance, vous recevez un lien de paiement",cash:"Cash dans le taxi",card:"Carte dans le taxi"},how:"Comment payez-vous ?",book:function(n){return"Réserver "+n+(n==1?" course":" courses")},booked:function(n){return n+(n==1?" course réservée":" courses réservées")},bookedL:"Nous confirmons par téléphone. Vous recevez tous les numéros par e-mail.",more:"Réserver pour d’autres invités",calc:"Calcul du prix…",nokm:"Distance non calculée. N’hésitez pas à nous appeler.",
 inv:"Factures",r:function(n){return n+(n==1?" course":" courses")},run:"En cours",paid:"Payée",open:"À payer",pep:"Votre facture arrive par Peppol, directement dans votre comptabilité.",noinv:"Pas encore de factures.",
 ov:"Aperçu",pr:"Profil",hi:function(n){return"Bonjour "+n+"."},hiNew:function(n){return"Bonjour "+n+", où allez-vous ?"},hiBiz:function(n){return"Bonjour "+n+", pour qui réservez-vous ?"},hiWait:function(n){return"Bonjour "+n+", nous avons bien reçu votre demande."},hiPay:function(n){return"Bonjour "+n+", votre course attend votre paiement."},hiWish:function(n){return"Bonjour "+n+", nous examinons votre modification."},
 hiGo:function(n,w,p){return"Bonjour "+n+", "+w+" vous partez "+p+"."},toX:function(p){return"pour "+p},toHome:"pour la maison",toWork:"pour le travail",day0:"aujourd’hui",day1:"demain",dayW:function(d){return d},dayD:function(d){return"le "+d},
 goBiz:function(w,n,g,p){return w+", "+(n>1?n+"\u00a0invités partent":g+" part")+(p?" pour "+p:"")+"."},goUs:function(w,n,g){return w+", "+(n>1?n+"\u00a0invités arrivent":g+" arrive")+" chez vous."},
 newR:"Nouvelle course",newRs:"Nouvelles courses",toH:"À la maison",toW:"Au travail",to40:"Jusqu’à 40 invités à la fois, aussi depuis Excel.",also:"Aussi prévues",plan:"Prévues",allR:"Toutes les courses",allI:"Toutes les factures",ridesH:"Vos courses",invH:"Vos factures",yours:"Vos données",addrs:"Vos adresses",saveA:"Enregistrez vos adresses",oneTap:"Ensuite, vous réservez d’un geste.",addH:"Ajouter la maison",addW:"Ajouter le travail",
 from:function(p){return"depuis "+p},toP:function(p){return"vers "+p},drvN:function(d){return d+" vous conduit"},drvP:function(d){return d+" vous a conduit"},drvB:function(d){return"Chauffeur "+d},drvG:function(d){return d+" conduit"},findB:"Nous cherchons un chauffeur",conf:"Nous vous appelons pour confirmer.",free:"Annulation gratuite jusqu’à 2 heures avant le départ.",late:"Encore un changement ? Appelez le",nrT:"Course",retry:"Réessayer",
 welc:"Bienvenue",welcL:"Quel est votre nom, et à quel numéro votre chauffeur peut-il vous joindre ?",step:"Encore une étape",stepL:"Lisez notre offre et acceptez-la. Ensuite, vous réservez pour tous vos invités.",ofRead:"Lire l’offre",ofS:"En bref",ofA:"Accepter l’offre",ofOk:"Vous avez accepté notre offre.",
 busy:"Un instant…",
 err:{google:"La connexion avec Google n’a pas fonctionné. Réessayez ou demandez un code par e-mail.",net:"Pas de connexion. Réessayez.",email:"Vérifiez l’adresse e-mail.",wait:"Un code vient d’être envoyé. Patientez un instant.",limit:"Trop de tentatives. Réessayez plus tard.",mail:"L’e-mail n’a pas pu être envoyé. Réessayez plus tard.",bad:"Ce code n’est pas correct.",old:"Ce code ne fonctionne plus. Demandez-en un nouveau.",login:"Reconnectez-vous.",open:"Une facture est encore ouverte. Appelez-nous : "+TEL+".",name:"Indiquez votre nom.",phone:"Vérifiez le numéro de téléphone.",company:"Indiquez le nom de l’entreprise.",vat:"Vérifiez le numéro de TVA. P. ex. BE 0123.456.789.",work:"Choisissez l’adresse dans la liste et indiquez le numéro.",role:"Indiquez votre nom et votre fonction.",tick:"Cochez la case pour accepter.",adr:"Choisissez les deux adresses dans la liste et indiquez le numéro.",date:"Choisissez une date.",g0:"Ajoutez au moins un invité.",g40:"Vous pouvez réserver pour 40 invités à la fois.",gname:"Indiquez le nom.",gtime:"Indiquez l’heure.",gsoon:"Réservez au moins 1 heure à l’avance.",gphone:"Vérifiez le numéro de téléphone.",gpeople:"Choisissez 1 à 8 personnes.",credit:"Votre montant mensuel est atteint. Choisissez un autre paiement ou appelez-nous.",dup:"Ces courses sont déjà réservées.",offer:"Acceptez d’abord notre offre.",notfound:"Cette course ne peut plus être modifiée.",street:"Aucune rue trouvée. Vérifiez l’orthographe ou tapez aussi la commune.",nosearch:"La recherche ne fonctionne pas pour le moment. Réessayez plus tard.",nonr:"Adresse introuvable. Vérifiez le numéro.",noloc:"Votre position n’a pas pu être déterminée. Tapez l’adresse.",other:"Cela n’a pas marché. Réessayez ou appelez-nous."}},
en:{goog:"Continue with Google",or:"or",googP:"Google only gives us your name and email address.",lead:"See your rides and book faster.",em:"Your email address",send:"Send me a code",guest:"Rather not sign in?",guestA:"Just book",priv:"We only use your details for your account and your rides. You can delete your account at any time.",
 code:"Enter the code",codeL:function(e){return"We sent a code to <b>"+e+"</b>."},codeLbl:"6-digit code",ok:"Continue",no:"No code? Check your spam folder too.",again:"Send again",sent:"New code sent",other:"Other email address",
 name:"Name",tel:"Phone",
 homeP:"Home address",workP:"Work address",nr:"No.",wis:"Clear",loc:"Use my current location",
 ck:"My driver may keep my name and address for my next rides.",ckS:"Optional",save:"Save",saved:"Saved",ride:"Book a ride",
 del:"Delete my account",delQ:"Your account and addresses will be erased. Completed rides are kept for the accounts.",delY:"Yes, delete",keep:"No",deld:"Your account has been deleted.",
 old:"Past",st:{ok:"Confirmed",wait:"In progress",pay:"Awaiting payment",wish:"Change requested",done:"Done",off:"Cancelled",past:"Past"},chg:"Change",can:"Cancel",canQ:"Cancel this ride?",canY:"Yes, cancel",cand:"Your ride has been cancelled.",canL:"Cancelled. It is less than 2 hours before departure, please call us: ",
 rep:"Book again",pays:{cash:"Cash",card:"Card in the car",online:"Online in advance",paid:"Paid",inv:"On your monthly invoice"},find:"We are finding your driver",none:"You have no current rides.",guests:function(n){return n+" guests"},
 pers:function(n){return n+(n==1?" person":" people")},
 pT:"For yourself",pL:"You book a taxi for yourself.",pI:["Fill in your details only once","Home and work with one tap","All your rides in one place"],pB:"Create account",
 bT:"For your business",bL:"You book taxis for guests, clients or colleagues.",bI:["Book all your guests in one go","One invoice a month, after approval","All rides and invoices in one place"],bB:"Create business account",has:"Already have an account?",
 co:"Company name",vat:"VAT number",per:"Contact person",cadr:"Company address",pay:"Payment",p1:"Per ride",p1s:"Cash or card in the car",p2:"One invoice a month",p2s:{"":"Possible once we approve your company",asked:"Requested. We are reviewing your company.",yes:"Approved",no:"Not possible for your company. Questions? Call us."},
 of:"Our offer",ofL:"Take your time. You also get it by email.",oi:[["Price","The price you see when you book"],["Cancelling","Free up to 2 hours before departure"],["Invoice","One a month, after approval"],["Payment","Within 30 days"]],full:"Read the full offer (in Dutch)",draft:"This is a draft. A lawyer still has to check the text.",who:"Your name",role:"Your role",roleP:"e.g. manager",ofck:"I have read the offer and accept it. I may decide for my company.",ag:"I accept",ofok:"Thank you. Your business account is ready.",ofcode:"Confirm with a code",
 date:"Date",g:"Guests",gn:"Name of the guest",time:"Time",ppl:"People",info:"Flight or note",gtel:"Phone of the guest",opt:"optional",all:function(n){return"Show all "+n},less:"Show less",add:"Add guest",paste:"Paste a list",pasteL:"Copy your list from Excel. One guest per line: name, time, flight, number of people.",pasteB:"Add",pasted:function(n){return n+(n==1?" guest added":" guests added")},rm:"Remove",okg:"Done",
 aP:"Pickup address or airport",bP:"Destination",tot:function(n){return n+(n==1?" ride":" rides")},totS:{inv:"Goes on your monthly invoice",online:"Online in advance, you get a payment link",cash:"Cash in the car",card:"Card in the car"},how:"How will you pay?",book:function(n){return"Book "+n+(n==1?" ride":" rides")},booked:function(n){return n+(n==1?" ride booked":" rides booked")},bookedL:"We confirm by phone. You get all booking numbers by email.",more:"Book for more guests",calc:"Calculating the price…",nokm:"Distance could not be calculated. Feel free to call us.",
 inv:"Invoices",r:function(n){return n+(n==1?" ride":" rides")},run:"Still running",paid:"Paid",open:"To pay",pep:"Your invoice arrives through Peppol, straight into your accounts.",noinv:"No invoices yet.",
 ov:"Overview",pr:"Profile",hi:function(n){return"Hello "+n+"."},hiNew:function(n){return"Hello "+n+", where would you like to go?"},hiBiz:function(n){return"Hello "+n+", who are you booking for?"},hiWait:function(n){return"Hello "+n+", we have received your request."},hiPay:function(n){return"Hello "+n+", your ride is waiting for payment."},hiWish:function(n){return"Hello "+n+", we are looking at your change."},
 hiGo:function(n,w,p){return"Hello "+n+", "+w+" we take you "+p+"."},toX:function(p){return"to "+p},toHome:"home",toWork:"to work",day0:"today",day1:"tomorrow",dayW:function(d){return"on "+d},dayD:function(d){return"on "+d},
 goBiz:function(w,n,g,p){return w+" "+(n>1?n+"\u00a0guests leave":g+" leaves")+(p?" for "+p:"")+"."},goUs:function(w,n,g){return w+" we bring "+(n>1?n+"\u00a0guests":g)+" to you."},
 newR:"New ride",newRs:"New rides",toH:"Go home",toW:"Go to work",to40:"Up to 40 guests at once, also from Excel.",also:"Also planned",plan:"Planned",allR:"All rides",allI:"All invoices",ridesH:"Your rides",invH:"Your invoices",yours:"Your details",addrs:"Your addresses",saveA:"Save your addresses",oneTap:"Then you book with one tap.",addH:"Add home",addW:"Add work",
 from:function(p){return"from "+p},toP:function(p){return"to "+p},drvN:function(d){return d+" is your driver"},drvP:function(d){return d+" was your driver"},drvB:function(d){return"Driver "+d},drvG:function(d){return d+" is driving"},findB:"We are finding a driver",conf:"We will call you to confirm your ride.",free:"Free cancellation up to 2 hours before departure.",late:"Need to change something? Call",nrT:"Ride",retry:"Try again",
 welc:"Welcome",welcL:"What is your name, and on which number can your driver reach you?",step:"One more step",stepL:"Read our offer and accept it. After that you can book rides for all your guests.",ofRead:"Read the offer",ofS:"In short",ofA:"Accept the offer",ofOk:"You have accepted our offer.",
 busy:"One moment…",
 err:{google:"Signing in with Google did not work. Try again or ask for a code by email.",net:"No connection. Please try again.",email:"Check the email address.",wait:"A code was just sent. Please wait a moment.",limit:"Too many attempts. Please try again later.",mail:"The email could not be sent. Please try again later.",bad:"This code is not right.",old:"This code no longer works. Ask for a new one.",login:"Please sign in again.",open:"There is still an open invoice. Call us: "+TEL+".",name:"Enter your name.",phone:"Check the phone number.",company:"Enter the company name.",vat:"Check the VAT number. E.g. BE 0123.456.789.",work:"Choose the address from the list and enter the house number.",role:"Enter your name and role.",tick:"Tick the box to accept.",adr:"Choose both addresses from the list and enter the house number.",date:"Choose a date.",g0:"Add at least one guest.",g40:"You can book 40 guests at a time.",gname:"Enter the name.",gtime:"Enter the time.",gsoon:"Book at least 1 hour ahead.",gphone:"Check the phone number.",gpeople:"Choose 1 to 8 people.",credit:"Your monthly amount has been reached. Choose another payment or call us.",dup:"These rides are already booked.",offer:"Please accept our offer first.",notfound:"This ride can no longer be changed.",street:"No street found. Check the spelling or also type the town.",nosearch:"Search isn’t working right now. Please try again later.",nonr:"Address not found. Check the house number.",noloc:"Your location could not be determined. Type the address.",other:"That did not work. Please try again or call us."}}
},t=Object.assign({},A.txt,T[LANG]);


function eur(n,whole){n=+n||0;return"€"+new Intl.NumberFormat(LANG==="en"?"en-GB":"nl-BE",{minimumFractionDigits:whole&&n%1===0?0:2,maximumFractionDigits:2}).format(n)}
var LOC={nl:"nl-BE",fr:"fr-BE",en:"en-GB"}[LANG];
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function day(d){return cap(new Date(d+"T12:00:00").toLocaleDateString(LOC,{weekday:"short",day:"numeric",month:"long"}).replace(".","").replace(",",""))}
function p2(n){return("0"+n).slice(-2)}
function today(){var d=new Date();return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())}
function mailOk(v){return/^\S+@\S+\.\S+$/.test(v)}
function telOk(v){v=String(v||"");var n=v.replace(/\D/g,"").length;return/^\+?[0-9 ()./-]+$/.test(v)&&n>=9&&n<=15}
function vatOf(v){var n=String(v||"").toUpperCase().replace(/[^A-Z0-9]/g,"").replace(/^BE/,"");return/^[01]\d{9}$/.test(n)&&97-(+n.slice(0,8)%97)===+n.slice(8)?"BE "+n.slice(0,4)+"."+n.slice(4,7)+"."+n.slice(7):""}
function vatShow(v){return vatOf(v)||v}
function why(e){return t.err[e]||t.err.other}

/* ---------- adres zoeken: zelfde Google-aanroepen als het boekingsformulier, pas geladen als iemand typt ---------- */
var G=null,tok=null;
function loadG(){
  return G=G||new Promise(function(res,rej){
    window.__txa=function(){google.maps.importLibrary("places").then(res,rej)};
    var s=document.createElement("script");s.src="https://maps.googleapis.com/maps/api/js?key="+(window.VGT_GKEY||"")+"&loading=async&callback=__txa&v=weekly&language="+LANG+"&region=BE";
    s.onerror=function(){G=null;rej()};document.head.appendChild(s)})}
var LAND=/,?\s*(België|Belgium|Belgique|Nederland|Netherlands|Pays-Bas)\s*$/;
function find(q){
  return loadG().then(function(P){tok=tok||new P.AutocompleteSessionToken();
    return P.AutocompleteSuggestion.fetchAutocompleteSuggestions({input:q,includedRegionCodes:["be","nl"],language:LANG,region:"be",sessionToken:tok,origin:{lat:51.22,lng:4.40}})})
  .then(function(r){var seen={};return r.suggestions.filter(function(x){return x.placePrediction}).map(function(x){
    var p=x.placePrediction,main=p.mainText?p.mainText.text:p.text.text,sec=p.secondaryText?p.secondaryText.text:"",nr="",ty=p.types||[],place=["establishment","point_of_interest","transit_station","train_station"].some(function(y){return ty.indexOf(y)>-1});
    if(!place){var m=main.match(/^(.*?)\s+(\d{1,4}\s?[a-zA-Z]?)$/);if(m){main=m[1];nr=m[2].replace(/\s/g,"")}}
    return{name:main,city:sec.replace(LAND,"").replace(/^\d{4}(\s?[A-Z]{2})?\s*/,""),nr:nr,place:place,pred:p,cc:/(Nederland|Netherlands|Pays-Bas)$/.test(sec)?"NL":"BE"}})
    .filter(function(c){var k=c.name+"|"+c.city;return seen[k]?false:(seen[k]=1)}).slice(0,8)})}
function parts(r){var o={};r.address_components.forEach(function(a){var y=a.types;if(y.indexOf("route")>-1)o.route=a.long_name;if(y.indexOf("street_number")>-1)o.nr=a.long_name;if(y.indexOf("postal_code")>-1)o.zip=a.long_name;if(y.indexOf("sublocality")>-1||y.indexOf("sublocality_level_1")>-1)o.sub=a.long_name;if(y.indexOf("locality")>-1)o.loc=a.long_name});o.city=o.sub||o.loc||"";return o}
function geo(q){return loadG().then(function(){return new google.maps.Geocoder().geocode(q)}).then(function(r){if(!r.results[0])throw 0;return r.results})}
/* een adresveld: el = leeg blok, o = {icon,label,val,loc,on}. Geeft get() terug: {s,r,lat,lon}, null (leeg) of false (niet af) */
var uid=0;
function adr(el,o){
  var id="k"+(++uid),c=null,v=o.val||null,tm,seq=0;
  el.className="rf k-ad";
  el.innerHTML='<span class="rico2">'+(o.icon==="dot"||o.icon==="sq"?'<i class="'+o.icon+'"></i>':ic(o.icon))+'</span><div class="f s"><label class="sr" for="'+id+'S">'+esc(o.label)+'</label><input id="'+id+'S" type="text" autocomplete="off" placeholder="'+esc(o.label)+'"><button type="button" class="clr" aria-label="'+esc(o.label+", "+t.wis)+'" hidden><svg viewBox="0 0 24 24" width="10" height="10" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg></button><ul hidden></ul></div><div class="f n"><label class="sr" for="'+id+'N">'+esc(t.nr)+'</label><input id="'+id+'N" type="text" placeholder="'+esc(t.nr)+'" autocomplete="off" maxlength="8"></div>'
   +(o.loc?'<button type="button" class="locb" aria-label="'+esc(t.loc)+'" title="'+esc(t.loc)+'"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M20.5 3.5L3.8 10.6l7 2.6 2.6 7z" fill="currentColor"/></svg></button>':o.loc===0?'<span class="locb"></span>':"")+'<div class="info" aria-live="polite"></div>';
  var s=$(id+"S"),n=$(id+"N"),ul=Q("ul",el),x=Q(".clr",el),inf=Q(".info",el);
  function msg(m){inf.textContent=m||"";el.classList.toggle("err",!!m)}
  function nr(on){n.disabled=!on;n.placeholder=on?t.nr:"—"}
  function set(p,quiet){v=p;x.hidden=!s.value;el.classList.toggle("ok",!!p);if(!quiet&&o.on)o.on(p)}
  function show(p){var m=/^(.*\D)\s+(\d{1,4}[a-zA-Z]?)$/.exec(p.s);if(m){s.value=m[1]+(p.r?", "+p.r:"");n.value=m[2];nr(1)}else{s.value=p.s+(p.r?", "+p.r:"");n.value="";nr(0)}msg("");set(p,1)}
  function street(){var k=n.value.trim(),me=++seq;if(!c||c.place||!k)return;
    geo({address:c.name+" "+k+", "+c.city,componentRestrictions:{country:c.cc}}).then(function(r){if(me!==seq)return;var a=parts(r[0]),g=r[0].geometry.location,p={s:c.name+" "+k,r:((a.zip||"")+" "+(a.city||c.city)).trim(),lat:g.lat(),lon:g.lng()};s.value=c.name+", "+p.r;msg("");set(p)}).catch(function(){if(me===seq)msg(t.err.nonr)})}
  function pick(y){c=y;ul.hidden=true;msg("");
    if(y.place){var me=++seq,pl=y.pred.toPlace();s.value=y.name;n.value="";nr(0);pl.fetchFields({fields:["displayName","formattedAddress","location"]}).then(function(){if(me!==seq)return;tok=null;var p={s:pl.displayName||y.name,r:(pl.formattedAddress||"").replace(LAND,""),lat:pl.location.lat(),lon:pl.location.lng()};s.value=p.s+", "+p.r;set(p)}).catch(function(){msg(t.err.nonr)});return}
    var m=/(?:^|\s)(\d{1,3}[a-z]?)(?=\s|,|$)/i.exec(s.value.trim());s.value=y.name+", "+y.city;nr(1);if(y.nr)n.value=y.nr;else if(m&&!n.value)n.value=m[1];x.hidden=false;if(n.value.trim())street();else n.focus()}
  s.addEventListener("input",function(){c=null;seq++;nr(1);msg("");set(null);clearTimeout(tm);var q=s.value.trim();if(q.length<3){ul.hidden=true;return}
    tm=setTimeout(function(){var me=seq;find(q).then(function(li){if(me!==seq)return;ul.innerHTML="";li.forEach(function(y){var e=document.createElement("li");e.tabIndex=0;e.textContent=y.name+(y.city?", "+y.city:"");e.onclick=function(){pick(y)};e.onkeydown=function(z){if(z.key==="Enter"){z.preventDefault();pick(y)}};ul.appendChild(e)});
      ul.hidden=!li.length;if(!li.length)msg(t.err.street)}).catch(function(){msg(t.err.nosearch)})},350)});
  n.addEventListener("input",function(){if(!c&&v){var m=/^(.*\D)\s+\d{1,4}[a-zA-Z]?$/.exec(v.s);if(m)c={name:m[1],city:v.r,cc:/^\d{4}\s?[A-Z]{2}\b/.test(v.r)?"NL":"BE"}}set(null);clearTimeout(tm);tm=setTimeout(street,700)});
  x.onclick=function(){s.value="";n.value="";c=null;seq++;nr(1);msg("");ul.hidden=true;set(null);s.focus()};
  document.addEventListener("click",function(e){if(!el.contains(e.target))ul.hidden=true});
  var lb=Q("button.locb",el);if(lb)lb.onclick=function(){if(!navigator.geolocation){msg(t.err.noloc);return}navigator.geolocation.getCurrentPosition(function(g){var la=g.coords.latitude,lo=g.coords.longitude;
    geo({location:{lat:la,lng:lo},language:LANG}).then(function(r){var a=parts(r.filter(function(z){return z.types.indexOf("street_address")>-1||z.types.indexOf("premise")>-1})[0]||r[0]);if(!a.route)throw 0;c={name:a.route,city:a.city,cc:"BE"};s.value=a.route+", "+((a.zip||"")+" "+a.city).trim();nr(1);n.value=a.nr||"";msg("");if(a.nr)set({s:a.route+" "+a.nr,r:((a.zip||"")+" "+a.city).trim(),lat:la,lon:lo});else{set(null);n.focus()}}).catch(function(){msg(t.err.noloc)})},function(){msg(t.err.noloc)},{enableHighAccuracy:true,timeout:12000})};
  if(v)show(v);
  return{get:function(){return v?v:s.value.trim()?false:null},bad:function(m){msg(m);s.focus()}}}
function km(a,b){return Math.PI&&function(r,x,y){return 12742*Math.asin(Math.sqrt(Math.pow(Math.sin(x/2),2)+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.pow(Math.sin(y/2),2)))}(Math.PI/180,(b.lat-a.lat)*Math.PI/180,(b.lon-a.lon)*Math.PI/180)}
var RT={};
function road(a,b){var k=[a.lat,a.lon,b.lat,b.lon].join();
  return RT[k]=RT[k]||loadG().then(function(){return google.maps.importLibrary("routes")}).then(function(R){return R.Route.computeRoutes({origin:{lat:a.lat,lng:a.lon},destination:{lat:b.lat,lng:b.lon},travelMode:"DRIVING",fields:["distanceMeters"]})}).then(function(r){return r.routes[0].distanceMeters/1000})
   .catch(function(){return fetch("https://router.project-osrm.org/route/v1/driving/"+a.lon+","+a.lat+";"+b.lon+","+b.lat+"?overview=false").then(function(r){return r.json()}).then(function(j){return j.routes[0].distance/1000})}).catch(function(){RT[k]=null;throw 0})}

/* ================= accountpagina ================= */
var M=$("acc"),BOOK="bestel-rit-online.html",note="";
A.out=function(){go("inloggen")};
M.addEventListener("input",function(){say()}); /* wie verder typt, ziet de oude melding niet meer */
function go(h){if(location.hash.slice(1)===h)view();else location.hash=h}
/* ---------- de pagina's van wie ingelogd is: tabbladen en één zin in de donkere band, daaronder witte kaarten, op een computer in twee kolommen ---------- */
function plain(){M.parentNode.classList.remove("k-app");Q(".pg").classList.remove("k-bd")}
function page(on,title,left,right,sub){
  var tb=[["overzicht",t.ov],["ritten",t.brides]].concat(isBiz()?[["facturen",t.inv]]:[],[["profiel",t.pr]]),l=left.join(""),r=(right||[]).join("");
  M.className="k-n";M.parentNode.classList.add("k-app");Q(".pg").classList.add("k-bd");
  M.innerHTML='<div class="k-hi"><nav class="k-tb n'+tb.length+'" aria-label="'+esc(t.menu)+'">'+tb.map(function(x){return'<a href="#'+x[0]+'"'+(x[0]===on?' class="on" aria-current="page"':"")+">"+esc(x[1])+"</a>"}).join("")+"</nav>"
   +(sub?'<div class="k-who"><i aria-hidden="true">'+esc(K.initials())+'</i><div><h1 tabindex="-1">'+esc(title)+"</h1><p>"+esc(sub)+"</p></div></div>":'<h1 tabindex="-1">'+esc(title)+"</h1>")+(note?'<p class="k-note" role="status">'+esc(note)+"</p>":"")+"</div>"
   +((l+r).indexOf('id="msg"')<0?MSG:"")+'<div class="k-gr'+(r?"":" one")+'"><div class="k-col">'+l+"</div>"+(r?'<div class="k-col">'+r+"</div>":"")+"</div>";
  note="";band();return M}
/* de band loopt tot net onder de zin, hoe lang die ook is */
function band(){var h=Q(".k-hi",M),p=Q(".pg");if(h&&p)p.style.setProperty("--k-band",Math.round(h.getBoundingClientRect().bottom-p.getBoundingClientRect().top+(innerWidth>900?88:64))+"px")}
addEventListener("resize",band);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(band);
function box(h,html,cls,a){return'<section class="c'+(cls?" "+cls:"")+'">'+(h?'<div class="hd"><h2>'+esc(h)+"</h2>"+(a?'<a href="#'+a[0]+'">'+esc(a[1])+"</a>":"")+"</div>":"")+html+"</section>"}
function ul(li){return'<ul class="ls">'+li.join("")+"</ul>"}
function hi(){return A.me.name.trim().split(/\s+/)[0]}
function card(html,cls){plain();M.className="layout "+(cls||"k-one");M.innerHTML='<div class="card">'+(note?'<p class="k-note" role="status">'+esc(note)+"</p>":"")+html+"</div>";note="";return Q(".card",M)}
function fld(id,l,v,a,small){return'<div class="k-f"><label for="'+id+'">'+esc(l)+(small?" <small>"+esc(small)+"</small>":"")+'</label><input id="'+id+'" value="'+esc(v||"")+'" '+(a||'type="text"')+"></div>"}
var MSG='<p class="msg" id="msg" role="alert"></p>';
function say(m){var e=$("msg");if(e)e.textContent=m||""}
function busy(b,on){if(on){b.dataset.l=b.innerHTML;b.disabled=true;b.textContent=t.busy}else if(b.dataset.l){b.disabled=false;b.innerHTML=b.dataset.l}}
function enter(el,f){QA("input",el).forEach(function(i){i.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();f()}})})}
function inS(){return tab("vgt_in")||{}}

/* keuze: voor uzelf of voor uw bedrijf; op een computer naast elkaar */
function choice(k){
  var one=function(p,on){var x=p?["pT","pL","pI","pB"]:["bT","bL","bI","bB"],i=p?["p","h","car"]:["u","f","car"];
    return'<div class="card'+(on?" on":"")+'"><h2>'+esc(t[x[0]])+'</h2><p class="k-lead">'+esc(t[x[1]])+'</p><ul class="k-ls">'+t[x[2]].map(function(y,j){return"<li><i>"+ic(i[j])+"</i>"+esc(y)+"</li>"}).join("")+'</ul><button type="button" class="k-btn" data-k="'+(p?"personal":"business")+'">'+esc(t[x[3]])+'</button><p class="k-ln">'+esc(t.has)+' <a href="#inloggen" data-in>'+esc(t.in)+"</a></p></div>"};
  plain();M.className="layout k-wide";M.innerHTML='<div class="k-two">'+one(1,k==="p")+one(0,k==="b")+"</div>";
  QA("[data-k]",M).forEach(function(b){b.onclick=function(){tab("vgt_in",{kind:b.dataset.k,make:1});go("inloggen")}});
  QA("[data-in]",M).forEach(function(b){b.onclick=function(){tab("vgt_in",null)}})}

function login(){
  var s=inS();if(s.email&&s.at>Date.now()-6e5){code();return}
  var c=card("<h2>"+esc(!s.make?t.in:s.kind==="business"?t.bB:t.pB)+'</h2><p class="k-lead">'+esc(s.kind==="business"?t.bL:t.lead)+"</p>"+(GID?'<button type="button" class="k-goog" id="goog">'+GLOGO+"<span>"+esc(t.goog)+'</span></button><p class="k-or"><span>'+esc(t.or)+"</span></p>":"")+fld("em",t.em,"",'type="email" autocomplete="email" inputmode="email"')+MSG+'<button type="button" class="k-btn" id="go">'+esc(t.send)+'</button><p class="k-pr">'+esc(t.priv+(GID?" "+t.googP:""))+'</p><p class="k-ln">'+esc(t.guest)+'<br><a href="'+BOOK+'">'+esc(t.guestA)+"</a></p>");
  var f=function(){var e=$("em").value.trim().toLowerCase();if(!mailOk(e)){say(t.err.email);$("em").focus();return}
    say();busy($("go"),1);call("acc.code",{email:e}).then(function(j){if(!j.ok&&j.error!=="wait"){busy($("go"));say(why(j.error));return}tab("vgt_in",Object.assign(s,{email:e,at:Date.now()}));code()})};
  $("go").onclick=f;enter(c,f);if(GID)$("goog").onclick=toGoogle}

/* ---------- inloggen met Google: heen en terug naar Google, zonder script van Google op onze pagina. Google stuurt altijd terug naar één adres (VGT_GOOGLE_BACK), de taal onthouden we zelf.
   Google krijgt alleen de hash van een getal dat in dit tabblad blijft; zonder dat getal is het antwoord van Google niets waard ---------- */
var GBACK=window.VGT_GOOGLE_BACK||"",GID=window.crypto&&crypto.subtle&&GBACK.indexOf(location.origin+"/")===0&&window.VGT_GOOGLE_ID||"";
var GLOGO='<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
function rnd(){return Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(24)),function(x){return("0"+x.toString(16)).slice(-2)}).join("")}
function toGoogle(){
  var g={state:rnd(),secret:rnd(),lang:LANG};
  crypto.subtle.digest("SHA-256",new TextEncoder().encode(g.secret)).then(function(h){
    tab("vgt_goog",g);
    location.href="https://accounts.google.com/o/oauth2/v2/auth?"+new URLSearchParams({client_id:GID,redirect_uri:GBACK,response_type:"id_token",scope:"openid email profile",state:g.state,nonce:btoa(String.fromCharCode.apply(null,new Uint8Array(h))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),prompt:"select_account"})})
  .catch(function(){say(t.err.google)})}
/* terug van Google? Dan staat het antwoord achter de # */
function back(){
  if(!/[#&]state=/.test(location.hash))return false;
  var h=new URLSearchParams(location.hash.slice(1)),g=tab("vgt_goog");
  if(g&&g.lang!==LANG&&g.state===h.get("state")){location.replace(new URL((g.lang==="nl"?"":g.lang+"/")+"account.html",GBACK).href+location.hash);return true}
  history.replaceState(null,"","#inloggen");tab("vgt_goog",null);
  if(A.me)return false;
  var fail=function(e){login();say(why(e))};
  if(!g||g.state!==h.get("state")||!h.get("id_token")){login();if(h.get("error")!=="access_denied")say(t.err.google);return true}
  card('<p class="k-lead" role="status">'+esc(t.busy)+"</p>");
  var s=inS();call("acc.google",{token:h.get("id_token"),secret:g.secret,kind:s.kind}).then(function(j){
    if(j.ok){if(j.name)tab("vgt_name",{e:j.me.email,n:j.name});into(j,s);return}
    if(j.error!=="google_code"){fail(j.error);return}
    /* geen Gmail: Google staat niet in voor dit adres, dus toch nog een code */
    call("acc.code",{email:j.email}).then(function(k){if(!k.ok&&k.error!=="wait"){fail(k.error);return}tab("vgt_in",Object.assign(s,{email:j.email,at:Date.now()}));code()})});
  return true}
function myName(){var n=tab("vgt_name");return A.me.name||(n&&n.e===A.me.email?n.n:"")}
/* de code of Google klopt: naar de juiste pagina */
function into(j,s){
  A.t=j.t;put(j.me,j.t);R=null;
  var b=j.me.kind==="business"||s.kind==="business",more=b?!j.me.company:!j.me.name||!j.me.phone;
  tab("vgt_in",b&&more?{kind:"business"}:more&&s.from?{from:1}:null);
  if(!more&&!b&&s.from)location.href=BOOK;else go(more?"profiel":b&&!j.me.offer?"offerte":"overzicht")}

/* zes vakjes, één echt veld erboven: plakken en automatisch invullen werken zo gewoon */
function codeBox(title,mail,send,ok,back){
  var c=card("<h2>"+esc(title)+'</h2><p class="k-lead">'+t.codeL(esc(mail))+'</p><div class="k-code"><input id="cd" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="7" aria-label="'+esc(t.codeLbl)+'"><span></span><span></span><span></span><span></span><span></span><span></span></div>'+MSG+'<button type="button" class="k-btn" id="go">'+esc(t.ok)+'</button><p class="k-ln">'+esc(t.no)+'<br><button type="button" class="k-a" id="ag">'+esc(t.again)+'</button> <button type="button" class="k-a" id="bk">'+esc(t.other)+"</button></p>");
  var i=$("cd"),sp=QA(".k-code span",c),run=0;if(!back)$("bk").remove();else $("bk").onclick=back;
  function draw(){var v=i.value;sp.forEach(function(e,k){e.textContent=v.charAt(k);e.classList.toggle("on",document.activeElement===i&&k===Math.min(v.length,5))})}
  function f(){if(run)return;if(i.value.length!==6){say(t.err.bad);i.focus();return}run=1;say();busy($("go"),1);ok(i.value).then(function(e){run=0;if(!e)return;busy($("go"));say(why(e));i.value="";draw();i.focus()})}
  i.oninput=function(){i.value=i.value.replace(/\D/g,"").slice(0,6);say();draw();if(i.value.length===6)f()};i.onfocus=i.onblur=draw;$("go").onclick=f;enter(c,f);i.focus();draw();
  $("ag").onclick=function(){var b=this;busy(b,1);send().then(function(j){busy(b);say(j.ok?"":why(j.error));if(j.ok){b.textContent=t.sent;b.disabled=true;setTimeout(function(){b.textContent=t.again;b.disabled=false},30000)}})}}
function code(){
  var s=inS();
  codeBox(t.code,s.email,function(){return call("acc.code",{email:s.email})},function(k){
    return call("acc.login",{email:s.email,code:k,kind:s.kind}).then(function(j){if(!j.ok)return j.error;into(j,s)})},
   function(){tab("vgt_in",Object.assign(s,{email:null}));login()})}

var DEL='<div id="delb"><p class="k-ln"><button type="button" class="k-a k-sm" id="del">'+esc(t.del)+"</button></p></div>";
function del(){
  $("del").onclick=function(){$("delb").innerHTML='<div class="c"><p class="k-pr">'+esc(t.delQ)+'</p><div class="k-act"><button type="button" id="dy">'+esc(t.delY)+'</button><button type="button" id="dn">'+esc(t.keep)+"</button></div></div>";$("delb").className="";
    $("dn").focus();$("dn").onclick=view;$("dy").onclick=function(){busy(this,1);call("acc.remove").then(function(j){if(j.ok){gone();tab("vgt_in",null);note=t.deld;go("inloggen")}else{view();say(why(j.error))}})}}}

/* ---------- profiel: rijen, wie iets wil wijzigen tikt op die ene rij ---------- */
var ed="",flash="";
var PF='type="text" autocomplete="name" maxlength="80"',PT='type="tel" autocomplete="tel" inputmode="tel" placeholder="0470 12 34 56" maxlength="30"',PC='type="text" autocomplete="organization" maxlength="100"',PV='type="text" autocomplete="off" placeholder="BE 0123.456.789" maxlength="20"';
function place(p){return p?addr(p.s+(p.r?", "+p.r:"")):""}
function prow(k,icon,label,val,add){
  if(ed===k)return'<li class="ed">'+({name:fld("f",label,A.me.name,PF),phone:fld("f",label,A.me.phone,PT),company:fld("f",label,A.me.company,PC),vat:fld("f",label,vatShow(A.me.vat),PV),monthly:payOpts()}[k]||'<h3>'+esc(label)+'</h3><div id="fa"></div>')+MSG+'<div class="k-act"><button type="button" class="y" id="ok">'+esc(t.save)+'</button><button type="button" id="no">'+esc(t.can)+"</button></div></li>";
  return'<li><button type="button" class="rw" data-ed="'+k+'"><span class="ic">'+ic(icon)+'</span><span class="m"><b>'+esc(val||add)+"</b>"+(val?"<small>"+esc(label)+(flash===k?' <span class="k-st" role="status">'+esc(t.saved)+"</span>":"")+"</small>":"")+"</span>"+ic(val?"pen":"plus",20)+"</button></li>"}
function payOpts(){var mo=A.me.monthly;return'<div role="radiogroup" aria-label="'+esc(t.pay)+'">'+radio("mo","",mo!=="asked"&&mo!=="yes",t.p1,t.p1s)+radio("mo","1",mo==="asked"||mo==="yes",t.p2,t.p2s[mo],mo==="no")+"</div>"}
function monthly(){var mo=A.me.monthly;return mo==="asked"||mo==="yes"?t.p2:t.p1}
function profile(){
  var me=A.me,biz=isBiz();
  if(!me.company&&(biz||inS().kind==="business")){bizSetup();return}
  if(!biz&&(!me.name||!me.phone)){setup();return}
  var sw=biz?"":box("",'<label class="k-sw"><span>'+esc(t.ck)+"<small>"+esc(t.ckS)+'</small></span><input type="checkbox" role="switch" id="ck"'+(me.keep?" checked":"")+"><i></i></label>"),
   c=page("profiel",biz?me.company:me.name,biz
    ?[box(t.yours,ul([prow("company","b",t.co,me.company),prow("vat","f",t.vat,vatShow(me.vat)),prow("work","w",t.cadr,place(me.work)),prow("monthly","card",t.pay,monthly())])),box(t.per,ul([prow("name","p",t.name,me.name),prow("phone","tel",t.tel,me.phone)]))]
    :[box(t.yours,ul([prow("name","p",t.name,me.name),prow("phone","tel",t.tel,me.phone)])),box(t.addrs,ul([prow("home","h",t.home,place(me.home),t.addH),prow("work","w",t.work,place(me.work),t.addW)]))],
    [biz?box(t.of,'<p class="mt">'+esc(me.offer?t.ofOk:t.err.offer)+'</p><a class="k-btn wh" href="#offerte">'+esc(t.ofRead)+"</a>"):sw,'<div class="end" id="delb"><button type="button" class="k-a" id="out">'+esc(t.out)+'</button><button type="button" class="k-a k-sm" id="del">'+esc(t.del)+"</button></div>"],me.email);
  var fw=null;flash="";del();$("out").onclick=function(){call("acc.out");gone();go("inloggen")};
  function open(k){ed=k;profile();var i=$("f")||Q("#fa input");if(!i)return;i.focus();if(!$("f")){i.setSelectionRange(0,0);i.scrollLeft=0}}
  function shut(){var k=ed;ed="";profile();var b=Q('[data-ed="'+k+'"]',M);if(b)b.focus()}
  function send(o){return call("acc.save",Object.assign(biz?{kind:"business",company:me.company,vat:me.vat,monthly:me.monthly==="asked"||me.monthly==="yes"}:{kind:"personal",home:me.home,keep:me.keep},{name:me.name,phone:me.phone,work:me.work},o))}
  QA("[data-ed]",c).forEach(function(b){b.onclick=function(){open(b.dataset.ed)}});
  if($("ck"))$("ck").onchange=function(){var e=this;e.disabled=true;send({keep:e.checked}).then(function(j){e.disabled=false;if(!j.ok){e.checked=!e.checked;say(why(j.error))}})};
  if(!ed||!$("ok"))return;
  if($("fa"))fw=adr($("fa"),{icon:ed==="home"?"h":biz?"b":"w",label:ed==="home"?t.homeP:biz?t.cadr:t.workP,val:me[ed],loc:biz?undefined:1});
  var f=function(){var o={},v=$("f")?$("f").value.trim():"";
    if(fw){v=fw.get();if(v===false||biz&&!v){say();fw.bad(t.err.work);return}}
    else if(ed==="monthly")v=Q("input[name=mo]:checked").value==="1";
    else{if(ed==="vat")v=vatOf(v);if(!v||ed==="phone"&&!telOk(v)){say(t.err[ed]);$("f").focus();return}}
    o[ed]=v;say();busy($("ok"),1);send(o).then(function(j){if(!A.me)return;if(!j.ok){busy($("ok"));say(why(j.field||j.error));return}flash=ed;if(biz&&!j.me.offer&&me.offer){ed="";note=t.err.offer;go("offerte");return}shut()})};
  $("ok").onclick=f;$("no").onclick=shut;Q(".ed",c).onkeydown=function(e){if(e.key==="Escape")shut()};if($("f"))enter(Q(".ed",c),f)}

/* de eerste keer: alleen naam en telefoon, de rest kan later */
function setup(){
  var c=card("<h2>"+esc(t.welc)+'</h2><p class="k-lead">'+esc(t.welcL)+"</p>"+fld("nm",t.name,myName(),PF)+fld("ph",t.tel,A.me.phone,PT)+MSG+'<button type="button" class="k-btn" id="go">'+esc(t.ok)+"</button>"+DEL);del();
  var f=function(){var n=$("nm").value.trim(),p=$("ph").value.trim();if(!n){say(t.err.name);$("nm").focus();return}if(!telOk(p)){say(t.err.phone);$("ph").focus();return}
    say();busy($("go"),1);call("acc.save",{kind:"personal",name:n,phone:p,home:A.me.home,work:A.me.work,keep:A.me.keep}).then(function(j){if(!j.ok){busy($("go"));say(why(j.field||j.error));return}
      var s=inS();tab("vgt_in",null);if(s.from)location.href=BOOK;else go("overzicht")})};
  $("go").onclick=f;enter(c,f)}

function radio(name,v,on,a,b,off){return'<label class="k-op"><input type="radio" name="'+name+'" value="'+v+'"'+(on?" checked":"")+(off?" disabled":"")+"><i></i><span>"+esc(a)+(b?"<small>"+esc(b)+"</small>":"")+"</span></label>"}
function bizSetup(){
  var me=A.me;
  card("<h2>"+esc(t.bprof)+"</h2>"+fld("co",t.co,me.company,PC)+fld("vt",t.vat,vatShow(me.vat),PV)+fld("nm",t.per,myName(),PF)+fld("ph",t.tel,me.phone,PT)
   +'<h3 class="k-h">'+esc(t.cadr)+'</h3><div id="aw"></div><h3 class="k-h">'+esc(t.pay)+"</h3>"+payOpts()+MSG+'<button type="button" class="k-btn" id="go">'+esc(t.ok)+"</button>"+DEL);
  var w=adr($("aw"),{icon:"b",label:t.cadr,val:me.work});del();
  $("vt").onblur=function(){var v=vatOf(this.value);if(v)this.value=v};
  $("go").onclick=function(){var b=this,v={co:$("co").value.trim(),vt:vatOf($("vt").value),nm:$("nm").value.trim(),ph:$("ph").value.trim()},bad=!v.co?["co","company"]:!v.vt?["vt","vat"]:!v.nm?["nm","name"]:!telOk(v.ph)?["ph","phone"]:null;
    if(bad){say(t.err[bad[1]]);$(bad[0]).focus();return}if(!w.get()){say();w.bad(t.err.work);return}
    say();busy(b,1);call("acc.save",{kind:"business",name:v.nm,phone:v.ph,company:v.co,vat:v.vt,work:w.get(),monthly:Q("input[name=mo]:checked").value==="1"}).then(function(j){if(!j.ok){busy(b);say(why(j.field||j.error));return}tab("vgt_in",null);go(j.me.offer?"overzicht":"offerte")})}}

function offer(){
  if(!isBiz()||!A.me.company){go("profiel");return}
  var got=0,done=A.me.offer;
  page("",t.of,[box(t.ofS,'<p class="mt">'+esc(done?t.ofOk:t.ofL)+"</p>"+ul(t.oi.map(function(x){return'<li><span class="m"><small>'+esc(x[0])+"</small><b>"+esc(x[1])+"</b></span></li>"}))+'<details class="k-of" id="fu"><summary>'+esc(t.full)+'</summary><div id="ft">'+esc(t.busy)+"</div></details>")],
   done?[]:[box(t.ofA,fld("nm",t.who,A.me.name,PF)+fld("ro",t.role,"",'type="text" autocomplete="organization-title" maxlength="80" placeholder="'+esc(t.roleP)+'"')+'<label class="k-ck"><input type="checkbox" id="ck"><i></i><span>'+esc(t.ofck)+"</span></label>"+MSG+'<button type="button" class="k-btn" id="go">'+esc(t.ag)+"</button>")]);
  $("fu").ontoggle=function(){if(got||!this.open)return;got=1;call("acc.offertext").then(function(j){if(!j.ok){got=0;$("ft").textContent=why(j.error);return}$("ft").innerHTML=(j.draft?'<p class="k-dr">'+esc(t.draft)+"</p>":"")+'<ol lang="nl">'+j.clauses.map(function(x){return"<li><b>"+esc(x[0])+".</b> "+esc(x[1])+"</li>"}).join("")+"</ol>"})};
  if(done)return;
  $("go").onclick=function(){var b=this,n=$("nm").value.trim(),r=$("ro").value.trim();if(!n||!r){say(t.err.role);$(n?"ro":"nm").focus();return}if(!$("ck").checked){say(t.err.tick);return}
    var send=function(){return call("acc.code",{why:"offer"})};say();busy(b,1);send().then(function(j){if(!j.ok&&j.error!=="wait"){busy(b);say(why(j.error));return}
      codeBox(t.ofcode,A.me.email,send,function(k){return call("acc.offer",{name:n,role:r,code:k}).then(function(x){if(!x.ok)return x.error;note=t.ofok;go("overzicht")})})})}}

/* ---------- ritten ---------- */
var R=null,got=0,run=0,wide={};
function state(r){var over=new Date(r.at)<Date.now()-3*36e5;if(r.status==="cancelled")return["off","x"];if(r.status==="done"||(over&&r.status==="accepted"))return["done",""];if(over)return["past","m"];if(r.wish)return["wish","w"];if(r.prepay)return["pay","w"];return r.status==="accepted"?["ok",""]:["wait","w"]}
function isPast(r){return r.status==="cancelled"||r.status==="done"||new Date(r.at)<Date.now()-3*36e5}
function plan(){return R.rides.filter(function(r){return!isPast(r)}).reverse()}
/* "Luchthaven Zaventem, 1930 Zaventem" wordt Brussels Airport en Zaventem; "Meir 50, 2000 Antwerpen" wordt Meir 50 en Antwerpen */
function cut(s){var p=String(s||"").split(",").map(function(x){return x.trim()}).filter(Boolean),a=p[0]||"",c=p.length>1?p[p.length-1].replace(/^\d{4}(\s?[A-Z]{2}\b)?\s*/,""):"";
  if(/luchthaven|airport|aéroport/i.test(a))a=/charleroi/i.test(s)?"Charleroi Airport":/schiphol|amsterdam/i.test(s)?"Schiphol":/zaventem|brussel|brux/i.test(s)?"Brussels Airport":a;
  return[a,a.indexOf(c.split(" (")[0])<0?c:""]}
function addr(s){return cut(s).filter(Boolean).join(", ")}
function short(s){return cut(s)[0]}
function long(d){return cap(new Date(d+"T12:00:00").toLocaleDateString(LOC,{weekday:"long",day:"numeric",month:"long"}).replace(",",""))}
/* vandaag, morgen, maandag, op 14 januari */
function when(d){var x=new Date(d+"T12:00:00"),n=Math.round((x-new Date(today()+"T12:00:00"))/864e5);return n<1?t.day0:n===1?t.day1:n<7?t.dayW(x.toLocaleDateString(LOC,{weekday:"long"})):t.dayD(x.toLocaleDateString(LOC,{day:"numeric",month:"long"}))}
function near(a,b){return!!(a&&b&&km(a,b)<.15)}
function route(r){return'<div class="k-rt"><p>'+esc(addr(r.pickup))+"</p><p>"+esc(addr(r.dropoff))+"</p></div>"}
function who(r){var p=isPast(r),d=r.driver;
  if(d)return'<div class="fx"><i aria-hidden="true">'+esc(d.first.charAt(0))+"</i><span><b>"+esc((isBiz()?p?t.drvB:t.drvG:p?t.drvP:t.drvN)(d.first))+"</b>"+(!p&&(d.car||d.plate)?"<small>"+esc(d.car||"")+(d.car&&d.plate?", ":"")+'<span class="k-nw">'+esc(d.plate||"")+"</span></small>":"")+"</span></div>";
  return p||r.prepay||r.status==="accepted"?"":'<div class="fx"><i aria-hidden="true">'+ic("car",22)+"</i><span><b>"+esc(t.find)+"</b><small>"+esc(t.conf)+"</small></span></div>"}
function pay(r){return'<div class="pr"><b>'+(r.price!=null?esc(eur(r.price,1)):"")+"</b><span>"+esc([r.invoice?t.pays.inv:t.pays[r.payment],t.pers(r.people||1)].filter(Boolean).join(", "))+"</span></div>"}
function acts(r){return isPast(r)?'<div class="k-act one"><button type="button" data-do="again" data-nr="'+esc(r.nr)+'">'+esc(t.rep)+"</button></div>":'<div class="k-act"><button type="button" data-do="chg" data-nr="'+esc(r.nr)+'">'+esc(t.chg)+'</button><button type="button" data-do="can" data-nr="'+esc(r.nr)+'">'+esc(t.can)+"</button></div>"}
function foot(r){return'<p class="foot">'+esc(t.nrT)+' <span class="k-nw">'+esc(r.nr)+"</span>. "+(isPast(r)?"":new Date(r.at)-Date.now()<72e5?esc(t.late)+' <a class="k-nw" href="tel:'+TEL.replace(/ /g,"")+'">'+TEL+"</a>.":esc(t.free))+"</p>"}
function whole(r){return route(r)+who(r)+pay(r)+acts(r)+foot(r)}
function dbox(d){var x=new Date(d+"T12:00:00");return'<span class="d"><b>'+x.getDate()+"</b><small>"+esc(x.toLocaleDateString(LOC,{month:"short"}).replace(".",""))+"</small></span>"}
function rowB(k,lead,a,b,price,st,inside){var o=!!wide[k];return'<li><button type="button" class="rw" data-w="'+esc(k)+'" aria-expanded="'+o+'">'+lead+'<span class="m"><span class="ab"><b>'+esc(a)+"</b>"+(price?"<em>"+price+"</em>":"")+"</span>"+(b?"<small>"+esc(b)+"</small>":"")+(st||"")+"</span>"+ic("ch",20)+"</button>"+(o?'<div class="dt">'+inside()+"</div>":"")+"</li>"}
function stat(r){var s=state(r);return'<small class="k-st '+s[1]+'">'+esc(s[0]==="ok"&&r.driver?t.drvG(r.driver.first):s[0]==="wait"&&isBiz()?t.findB:t.st[s[0]])+"</small>"}
/* één rit als regel; een tik toont de hele rit */
function row(r){var p=isPast(r),off=r.status==="cancelled",in_=function(){return whole(r)},dst=cut(r.dropoff),pr=!p?"":off?'<span class="k-st x">'+esc(t.st.off)+"</span>":r.price!=null?esc(eur(r.price,1)):"";
  if(isBiz()&&!p)return rowB(r.nr,'<span class="t">'+esc(r.time)+"</span>",r.name,"","",stat(r),in_);
  if(isBiz())return rowB(r.nr,dbox(r.date),r.name,r.time+", "+t.toP(dst[0]),pr,"",in_);
  return rowB(r.nr,dbox(r.date),/\d/.test(dst[0])?addr(r.dropoff):dst[0],r.time+", "+t.from(short(r.pickup)),pr,p||state(r)[0]==="ok"?"":stat(r),in_)}
/* een bedrijf dat 20 gasten boekte, ziet bij de voorbije ritten één regel met 20 gasten */
function group1(k,g){if(g.length<2)return row(g[0]);
  return rowB(k,dbox(g[0].date),t.guests(g.length),t.toP(short(g[0].dropoff)),esc(eur(g.reduce(function(a,r){return a+(r.status==="cancelled"?0:+r.price||0)},0),1)),"",function(){return g.slice().reverse().map(function(r){var s=state(r);return'<div class="k-g"><span><b>'+esc(r.name)+"</b><small>"+esc(r.time)+(r.driver?", "+esc(t.drvB(r.driver.first)):"")+'</small></span><span class="r">'+(s[0]==="off"?'<small class="k-st x">'+esc(t.st.off)+"</small>":"<b>"+(r.price!=null?esc(eur(r.price,1)):"")+"</b>")+"</span></div>"}).join("")})}
/* lange lijsten: de eerste regels, de rest na een tik */
function some(k,li,max){var o=wide[k]||li.length<=max+1;return ul(o?li:li.slice(0,max))+(o?"":'<button type="button" class="k-a k-more" data-w="'+esc(k)+'">'+esc(t.all(li.length))+"</button>")}
function live(c){
  QA("[data-w]",c).forEach(function(b){b.onclick=function(){var k=b.dataset.w;wide[k]=!wide[k];view();var n=QA("[data-w]",M).filter(function(x){return x.dataset.w===k})[0];if(n)n.focus({preventScroll:true})}});
  QA("[data-do]",c).forEach(function(b){var r=R.rides.filter(function(x){return x.nr===b.dataset.nr})[0];b.onclick=function(){act(b,r)}});
  QA("[data-to]",c).forEach(function(b){b.onclick=function(){tab("vgt_again",{b:A.me[b.dataset.to]});location.href=BOOK}});
  QA("[data-new]",c).forEach(function(b){b.onclick=function(){ed=b.dataset.new;go("profiel")}})}
function days(up){var ks=[],by={};up.forEach(function(r){if(!by[r.date]){by[r.date]=[];ks.push(r.date)}by[r.date].push(r)});return ks.map(function(k){return[k,by[k]]})}
function bookBox(cls){
  if(isBiz())return A.me.offer?box(t.newRs,'<a class="k-btn" href="#gasten">'+esc(t.grp)+'</a><p class="foot">'+esc(t.to40)+"</p>",cls):box(t.step,'<p class="mt">'+esc(t.stepL)+'</p><a class="k-btn" href="#offerte">'+esc(t.ofRead)+"</a>",cls);
  return box(t.newR,'<a class="k-btn" href="'+BOOK+'">'+esc(t.ride)+"</a>"+quick(),cls)}
function quick(){var li=[["home","h",t.toH],["work","w",t.toW]].filter(function(x){return A.me[x[0]]});return li.length?'<div class="k-act">'+li.map(function(x){return'<button type="button" data-to="'+x[0]+'">'+ic(x[1],20)+esc(x[2])+"</button>"}).join("")+"</div>":""}
function rides(){
  if(!need("ritten"))return;
  var up=plan(),old=R.rides.filter(isPast),biz=isBiz(),keys=[],by={},L=[],html="",m="",li=[];
  if(!up.length)L.push(box(t.plan,'<p class="mt">'+esc(t.none)+"</p>","o1"));
  else if(biz)days(up).forEach(function(d,i){L.push(box(long(d[0]),some("d"+d[0],d[1].map(row),5),i?"o3":"o1"))});
  else L.push(box(t.plan,ul(up.map(row)),"o1"));
  old.forEach(function(r){var k=biz?r.date+"|"+r.pickup+"|"+r.dropoff:r.nr;if(!by[k]){by[k]=[];keys.push(k)}by[k].push(r)});
  var max=wide.old||keys.length<=12?keys.length:10,flush=function(){if(li.length)html+='<h3 class="mo">'+esc(cap(new Date(m+"-15T12:00:00").toLocaleDateString(LOC,{month:"long",year:"numeric"})))+"</h3>"+ul(li);li=[]};
  keys.slice(0,max).forEach(function(k){var x=by[k][0].date.slice(0,7);if(x!==m){flush();m=x}li.push(group1(k,by[k]))});flush();
  if(html)L.push(box(t.old,html+(max<keys.length?'<button type="button" class="k-a k-more" data-w="old">'+esc(t.all(keys.length))+"</button>":""),"o4"));
  live(page("ritten",t.ridesH,L,[bookBox("o2")]))}
function act(b,r){
  var w=b.dataset.do,o={nr:r.nr,a:r.geo&&r.geo.a,b:r.geo&&r.geo.b,at:r.pickup,bt:r.dropoff,date:r.date,time:r.time,pp:r.people,nm:r.name,ph:r.phone,op:r.note&&!r.invoice?r.note:""};
  if(w==="again"){tab("vgt_again",o);location.href=BOOK;return}
  if(w==="chg"){tab("vgt_chg",o);location.href="rezervatie-wijzigen.html?nr="+encodeURIComponent(r.nr);return}
  var q=b.closest(".k-act");q.className="k-act k-q";q.innerHTML="<p>"+esc(t.canQ)+'</p><button type="button">'+esc(t.canY)+'</button><button type="button">'+esc(t.keep)+"</button>";
  var bs=QA("button",q);bs[0].focus();bs[1].onclick=view;
  bs[0].onclick=function(){busy(bs[0],1);call("change",{nr:r.nr,actie:"Annuleren",taal:LANG}).then(function(j){if(!A.me)return;if(!j.ok){view();say(why(j.error));return}note=j.late?t.canL+TEL:t.cand;load();scrollTo(0,0)})}}
/* de ritten ophalen; wie van tabblad wisselt, ziet meteen wat er al was, en zo nodig wordt dat op de achtergrond ververst */
function need(on){
  if(R){if(Date.now()-got>2e4)load(1);return true}
  var n=note;page(on,on==="overzicht"?t.hi(hi()):on==="ritten"?t.ridesH:t.invH,['<section class="c k-sk" aria-busy="true"><i></i><i></i><i></i><span class="sr">'+esc(t.busy)+"</span></section>"]);note=n;load();return false}
function load(quiet){
  if(run)return;run=1;got=Date.now();
  call("acc.rides").then(function(j){run=0;if(!A.me)return;
    if(!j.ok){if(quiet)return;page("",t.hi(hi()),[box("",'<p class="mt">'+esc(why(j.error))+'</p><button type="button" class="k-btn" id="go">'+esc(t.retry)+"</button>")]);$("go").onclick=view;return}
    var same=quiet&&R&&JSON.stringify([R.rides,R.paid])===JSON.stringify([j.rides,j.paid]);R=j;if(!same&&!(quiet&&(Q(".k-q",M)||/^#(profiel|gasten|offerte)/.test(location.hash))))view()})}

/* ---------- overzicht: wat komt eraan, en boeken ---------- */
function overview(){
  if(isBiz()&&!A.me.company){go("profiel");return}
  if(!need("overzicht"))return;
  if(isBiz()){bizHome();return}
  var me=A.me,up=plan(),x=up[0],has=me.home||me.work,seen={},ag=[],L=[],S=[];
  R.rides.forEach(function(r){var k=r.pickup+"|"+r.dropoff;if(!isPast(r)||r.status==="cancelled"||seen[k])return;seen[k]=1;ag.push(r)});ag=ag.slice(0,3);
  if(x){var s=state(x);L.push(box("",'<div class="top"><div><h2 class="tm">'+esc(x.time)+"</h2><p>"+esc(long(x.date))+'</p></div><span class="k-st '+s[1]+'">'+esc(t.st[s[0]])+"</span></div>"+whole(x),"o1"));S.push(bookBox("o2"))}
  else L.push(box(t.newR,'<div class="route k-rte"><div id="oa"></div><div id="ob"></div></div>'+MSG+'<button type="button" class="k-btn" id="go">'+esc(t.ok)+"</button>"+quick(),"o1"));
  if(up.length>1)L.push(box(t.also,ul(up.slice(1,4).map(row)),"o3",up.length>4?["ritten",t.allR]:null));
  if(ag.length)L.push(box(t.rep,ul(ag.map(function(r){return'<li><button type="button" class="rw" data-do="again" data-nr="'+esc(r.nr)+'"><span class="m"><b>'+esc(addr(r.dropoff))+"</b><small>"+esc(t.from(addr(r.pickup)))+"</small></span>"+ic("ch",20)+"</button></li>"})),"o4"));
  var add=function(k,i,l){return'<li><button type="button" class="rw" data-new="'+k+'"><span class="ic">'+ic(i)+'</span><span class="m"><b>'+esc(l)+"</b></span>"+ic("plus",20)+"</button></li>"},have=function(i,l,v){return'<li><span class="ic">'+ic(i)+'</span><span class="m"><b>'+esc(v)+"</b><small>"+esc(l)+"</small></span></li>"};
  if(!has)S.push(box(t.saveA,ul([add("home","h",t.addH),add("work","w",t.addW)])+'<p class="mt end1">'+esc(t.oneTap)+"</p>","o5"));
  else S.push(box(t.yours,ul([have("tel",t.tel,me.phone),me.home?have("h",t.home,place(me.home)):add("home","h",t.addH),me.work?have("w",t.work,place(me.work)):add("work","w",t.addW)]),"o6 dk",["profiel",t.chg]));
  var st=x&&state(x)[0],b=x&&x.geo&&x.geo.b;
  live(page("overzicht",!x?t.hiNew(hi()):st==="ok"?t.hiGo(hi(),when(x.date),near(b,me.home)?t.toHome:near(b,me.work)?t.toWork:t.toX(short(x.dropoff))):st==="pay"?t.hiPay(hi()):st==="wish"?t.hiWish(hi()):t.hiWait(hi()),L,S));
  if(!x){var a=adr($("oa"),{icon:"dot",label:t.aP,loc:1}),z=adr($("ob"),{icon:"sq",label:t.bP,loc:0});
    $("go").onclick=function(){var p=a.get(),q=z.get();if(p===false){a.bad(t.err.work);return}if(q===false){z.bad(t.err.work);return}if(p||q)tab("vgt_again",{a:p,b:q});location.href=BOOK}}}
function bizHome(){
  var me=A.me,up=plan(),d=days(up),L=[],S=[],ms=months(),h=t.hiBiz(hi());
  d.slice(0,3).forEach(function(x,i){L.push(box(long(x[0]),some("d"+x[0],x[1].map(row),5),i?"o3":"o1",i?null:["ritten",t.allR]))});
  if(d.length)S.push(bookBox("o2"));else L.push(bookBox("o1"));
  if(ms.length)S.push(box(t.inv,ul(ms.slice(0,3).map(function(x){return'<li><span class="m"><b>'+esc(x.name)+"</b><small>"+esc(t.r(x.li.length)+", "+t[x.st[0]].toLowerCase())+'</small></span><span class="r">'+esc(eur(x.sum,1))+"</span></li>"})),"o4",["facturen",t.allI]));
  if(!ms.length||!d.length)S.push(box(me.company,ul([["b",place(me.work),t.cadr],["card",monthly(),monthly()===t.p2?t.p2s[me.monthly]:t.p1s]].map(function(x){return'<li><span class="ic">'+ic(x[0])+'</span><span class="m"><b>'+esc(x[1])+"</b><small>"+esc(x[2])+"</small></span></li>"})),"o5",["profiel",t.chg]));
  if(d.length){var g=d[0][1],one=g.every(function(r){return r.dropoff===g[0].dropoff}),b=g[0].geo&&g[0].geo.b;h=cap((one&&near(b,me.work)?t.goUs:t.goBiz)(when(d[0][0]),g.length,g[0].name,one?short(g[0].dropoff):""))}
  live(page("overzicht",h,L,S))}

/* ---------- facturen: per maand, uit de ritten op maandfactuur ---------- */
function months(){var m={},ks=[],now=today().slice(0,7);R.rides.forEach(function(r){if(!r.invoice||r.status==="cancelled")return;var k=r.date.slice(0,7);if(!m[k]){m[k]=[];ks.push(k)}m[k].push(r)});
  return ks.sort().reverse().map(function(k){return{k:k,li:m[k],name:cap(new Date(k+"-15T12:00:00").toLocaleDateString(LOC,{month:"long",year:"numeric"})),sum:m[k].reduce(function(a,r){return a+(+r.price||0)},0),st:k>=now?["run","w"]:R.paid.indexOf(k)>-1?["paid",""]:["open","x"]}})}
function invoices(){
  if(!isBiz()){go("ritten");return}
  if(!need("facturen"))return;
  var ms=months(),mo=A.me.monthly;
  live(page("facturen",t.invH,[box("",ms.length?ul(ms.map(function(x){return rowB("m"+x.k,"",x.name,t.r(x.li.length),esc(eur(x.sum,1)),'<small class="k-st '+x.st[1]+'">'+esc(t[x.st[0]])+"</small>",function(){return x.li.slice().reverse().map(function(r){return'<div class="k-g"><span><b>'+esc(r.name)+"</b><small>"+esc(day(r.date))+", "+esc(r.time)+', <span class="k-nw">'+esc(r.nr)+"</span><br>"+esc(addr(r.pickup))+"<br>"+esc(addr(r.dropoff))+'</small></span><span class="r"><b>'+esc(eur(r.price,1))+"</b></span></div>"}).join("")})})):'<p class="mt">'+esc(t.noinv)+"</p>")],
   [box(t.pay,ul(['<li><span class="ic">'+ic("f")+'</span><span class="m"><b>'+esc(t.p2)+"</b><small>"+esc(t.p2s[mo])+"</small></span></li>"])+(mo==="yes"?'<p class="mt end1">'+esc(t.pep)+"</p>":""),"",["profiel",t.chg])]))}

/* ---------- gasten boeken ---------- */
var AP=[{lat:50.9010,lon:4.4844,p:110},{lat:50.4592,lon:4.4538,p:220},{lat:52.3105,lon:4.7683,p:340}],ANT={lat:51.2194,lon:4.4025};
function price(b,k,tm){for(var i=0;i<3;i++)if(km(b,AP[i])<2.5)return AP[i].p;var h=parseInt(tm,10),x=h>=22||h<6?[8.5,3.7]:[7.5,3];return Math.round((x[0]+k*x[1])*100)/100}
/* één regel uit Excel, een mail of met de hand: naam, uur, vlucht, personen, telefoon, in om het even welke volgorde */
function guestOf(l){
  var g={n:"",t:"",i:"",p:1,f:""},cells=(l.indexOf("\t")>-1?l.split("\t"):l.split(/[;,|]/)).map(function(x){return x.trim()}).filter(Boolean),rest=[];
  cells.forEach(function(c){var m;
    if(!g.t&&(m=/^(\d{1,2})\s?[:.uh]\s?(\d{2})(?::\d\d)?$/i.exec(c))&&+m[1]<24&&+m[2]<60)g.t=p2(+m[1])+":"+m[2];
    else if((m=/^([1-8])(\s*(p|pers|pax|personen|persoon|personnes?|people|person)\.?)?$/i.exec(c)))g.p=+m[1];
    else if(/^\+?[\d\s()./-]{9,}$/.test(c)&&telOk(c))g.f=c;
    else rest.push(c)});
  if(!g.t){rest=rest.map(function(c){var m=/(^|\s)(\d{1,2})[:.uh](\d{2})(?=\s|$)/i.exec(c);if(m&&!g.t&&+m[2]<24&&+m[3]<60){g.t=p2(+m[2])+":"+m[3];return c.replace(m[0]," ").trim()}return c}).filter(Boolean)}
  var ix=rest.findIndex(function(c){return!/^[A-Z0-9]{2,3}\s?\d{2,4}[A-Z]?$/.test(c)&&/[^\W\d_]|[À-ž]/.test(c)});g.n=ix<0?"":rest.splice(ix,1)[0];g.i=rest.join(", ");return g}
function group(){
  if(!isBiz()||!A.me.company){go("profiel");return}if(!A.me.offer){note=t.err.offer;go("offerte");return}
  var D=tab("vgt_group")||{a:null,b:null,d:"",g:[]},ed=-1,all=false,kmv=null,far=false,seq=0,inv=A.inv();
  page("",t.grp,[box("",'<div class="route k-rte"><div id="ga"></div><div id="gb"></div></div>'+fld("gd",t.date,D.d,'type="date" min="'+today()+'"')+'<div id="gl"></div>')],
   [box("",'<div id="gp"></div><div class="k-tot" id="gt" aria-live="polite" hidden></div>'+MSG+'<button type="button" class="k-btn" id="go"></button>')]);
  function keepIt(){tab("vgt_group",D)}
  function dist(){kmv=null;far=false;var me=++seq;keepIt();if(!D.a||!D.b){total();return}total();
    var sl=km(ANT,D.a);Promise.all([road(D.a,D.b),sl>30?31:sl<18?0:road(ANT,D.a)]).then(function(r){if(me!==seq)return;kmv=Math.round(r[0]*10)/10;far=r[1]>30&&!inv;pays();total()}).catch(function(){if(me!==seq)return;kmv=false;total()})}
  function sum(){return D.g.reduce(function(a,g){return a+(g.t?price(D.b,kmv,g.t):0)},0)}
  function how(){if(far)return"online";var r=Q("input[name=gp]:checked");return r?r.value:inv?"inv":"card"}
  function pays(){var h=how(),e=$("gp");if(far){e.innerHTML='<p class="k-pr">'+esc(t.totS.online)+".</p>";return}
    var o=[["card",t.totS.card],["cash",t.totS.cash]];if(inv)o.unshift(["inv",t.invP]);if(!o.some(function(x){return x[0]===h}))h=o[0][0];
    e.innerHTML='<h3 class="k-h">'+esc(t.how)+'</h3><div role="radiogroup" aria-label="'+esc(t.how)+'">'+o.map(function(x){return radio("gp",x[0],x[0]===h,x[1])}).join("")+"</div>";QA("input",e).forEach(function(r){r.onchange=total})}
  function total(){var e=$("gt"),n=D.g.length,b=$("go");b.textContent=n?t.book(n):t.ride;e.hidden=!(n&&D.a&&D.b);
    e.innerHTML="<span><b>"+esc(t.tot(n))+"</b><small>"+esc(kmv===false?t.nokm:kmv===null?t.calc:t.totS[how()])+"</small></span><strong>"+(kmv?esc(eur(sum(),1)):"")+"</strong>"}
  function small(g){return[g.t||"?",g.i,t.pers(g.p)].filter(Boolean).join(", ")}
  function form(g,i){return'<div class="k-ed">'+fld("g_n",t.gn,g.n,'type="text" maxlength="80" autocomplete="off"')+'<div class="k-2">'+fld("g_t",t.time,g.t,'type="time"')+'<div class="k-f"><label for="g_p">'+esc(t.ppl)+'</label><select id="g_p">'+[1,2,3,4,5,6,7,8].map(function(x){return"<option"+(x===g.p?" selected":"")+">"+x+"</option>"}).join("")+"</select></div></div>"+fld("g_i",t.info,g.i,'type="text" maxlength="120" autocomplete="off"',t.opt)+fld("g_f",t.gtel,g.f,'type="tel" inputmode="tel" maxlength="30" autocomplete="off"',t.opt)+'<p class="msg" id="g_m" role="alert"></p><div class="k-act"><button type="button" id="g_ok">'+esc(t.okg)+'</button><button type="button" id="g_rm">'+esc(t.rm)+"</button></div></div>"}
  function list(){
    var n=D.g.length,sh=all||n<=5?n:3,e=$("gl");
    e.innerHTML='<div class="k-hd"><h3 class="k-h">'+esc(t.g)+(n?" ("+n+")":"")+"</h3>"+(n>5?'<button type="button" class="k-a" id="g_all">'+esc(all?t.less:t.all(n))+"</button>":"")+"</div>"
     +D.g.map(function(g,i){return i===ed?form(g,i):i>=sh&&ed<0||i>=sh&&i!==ed?"":'<button type="button" class="k-g k-gb" data-i="'+i+'"><span><b>'+esc(g.n||"?")+'</b><small'+(g.t&&g.n?"":' class="k-st x"')+">"+esc(small(g))+"</small></span>"+ic("ch",20)+"</button>"}).join("")
     +(ed===-2?'<div class="k-ed"><p class="k-pr">'+esc(t.pasteL)+'</p><textarea id="g_x" rows="6" aria-label="'+esc(t.paste)+'" placeholder="Anna Schmidt&#9;09:40&#9;SN2588&#9;1"></textarea><div class="k-act"><button type="button" id="g_xb">'+esc(t.pasteB)+'</button><button type="button" id="g_xc">'+esc(t.can)+"</button></div></div>":ed>=0?"":'<div class="k-act"><button type="button" id="g_add">'+esc(t.add)+'</button><button type="button" id="g_pa">'+esc(t.paste)+"</button></div>");
    var on=function(id,f){if($(id))$(id).onclick=f};
    on("g_all",function(){all=!all;list()});
    QA("[data-i]",e).forEach(function(b){b.onclick=function(){if(ed>=0&&!take())return;ed=+b.dataset.i;list();$("g_n").focus()}});
    on("g_add",function(){D.g.push({n:"",t:"",i:"",p:1,f:""});ed=D.g.length-1;list();$("g_n").focus()});
    on("g_ok",function(){if(take()){ed=-1;list()}});on("g_rm",function(){D.g.splice(ed,1);ed=-1;list();keepIt()});
    on("g_pa",function(){ed=-2;list();$("g_x").focus()});on("g_xc",function(){ed=-1;list()});
    on("g_xb",function(){var li=$("g_x").value.split(/\r?\n/).map(function(x){return x.trim()}).filter(Boolean).map(guestOf).filter(function(g){return g.n&&(g.t||!/^(naam|name|nom|gast|guest|invité)s?$/i.test(g.n))});ed=-1;D.g=D.g.concat(li);keepIt();list();say(D.g.length>40?t.err.g40:"")});
    if($("g_n"))enter($("gl"),function(){$("g_ok").click()});
    total()}
  function take(){var g=D.g[ed],m;g.n=$("g_n").value.trim();g.t=$("g_t").value;g.p=+$("g_p").value;g.i=$("g_i").value.trim();g.f=$("g_f").value.trim();keepIt();m=!g.n?["g_n","gname"]:!g.t?["g_t","gtime"]:g.f&&!telOk(g.f)?["g_f","gphone"]:null;if(m){$("g_m").textContent=t.err[m[1]];$(m[0]).focus();return false}return true}
  function open(i,m){ed=i;all=true;list();$("g_m").textContent=m;$("g_n").closest(".k-ed").scrollIntoView({block:"center"})}
  var fa=adr($("ga"),{icon:"dot",label:t.aP,val:D.a,on:function(p){D.a=p;dist()}}),fb=adr($("gb"),{icon:"sq",label:t.bP,val:D.b,on:function(p){D.b=p;dist()}});
  $("gd").onchange=function(){D.d=this.value;keepIt();say()};
  pays();list();dist();
  $("go").onclick=function(){var b=this,bad;
    if(ed>=0){if(!take())return;ed=-1;list()}
    if(!D.a||!D.b){say(t.err.adr);return}if(!D.d||D.d<today()){say(t.err.date);$("gd").focus();return}if(!D.g.length){say(t.err.g0);return}if(D.g.length>40){say(t.err.g40);return}
    D.g.some(function(g,i){var m=!g.n?"gname":!g.t?"gtime":"";if(m){bad=[i,t.err[m]];return true}});if(bad){open(bad[0],bad[1]);return}
    if(!kmv){say(kmv===false?t.nokm:t.calc);return}
    say();busy(b,1);var h=how();call("acc.group",{a:D.a,b:D.b,km:kmv,datum:D.d,maand:h==="inv",vooraf:far,betaling:h,gasten:D.g.map(function(g){return{naam:g.n,uur:g.t,info:g.i,personen:String(g.p),telefoon:g.f}})}).then(function(j){
      busy(b);if(!j.ok){if(j.error==="guest")open(j.i,why("g"+j.why));else say(why(j.error));return}
      tab("vgt_group",null);R=null;
      page("",t.booked(j.rides.length),[box("",ul(j.rides.map(function(r){return'<li><span class="t">'+esc(r.time)+'</span><span class="m"><b>'+esc(r.name)+"</b><small>"+esc(r.nr)+'</small></span><span class="r">'+esc(eur(r.price,1))+"</span></li>"})))],
       [box("",'<p class="mt">'+esc(t.bookedL)+'</p><a class="k-btn" href="#ritten">'+esc(t.ridesH)+'</a><button type="button" class="k-btn wh" id="mo">'+esc(t.more)+"</button>")]);$("mo").onclick=group;scrollTo(0,0)})}}

/* ---------- welke pagina ---------- */
var V={overzicht:overview,ritten:rides,profiel:profile,offerte:offer,facturen:invoices,gasten:group};
function view(){
  var h=location.hash.slice(1);top_();
  QA(".lang a,.flang a").forEach(function(a){a.hash=location.hash}); /* andere taal, zelfde pagina */
  if(h==="particulier"||h==="bedrijf"){if(!A.me){choice(h==="bedrijf"?"b":"p");return}if(h==="bedrijf"&&!isBiz()){tab("vgt_in",{kind:"business"});h="profiel"}else h=""}
  if(!A.me){R=null;if(V[h]){history.replaceState(null,"","#inloggen")}login();return}
  if(!isBiz()){if(h!=="profiel"&&inS().kind)tab("vgt_in",null);if(!A.me.name||!A.me.phone)h="profiel"}
  if(h!=="profiel")ed="";
  (V[h]||overview)()}
window.addEventListener("hashchange",function(){view();scrollTo(0,0);var x=Q(".k-hi h1",M);if(x&&!M.contains(document.activeElement))x.focus({preventScroll:true})});
document.addEventListener("DOMContentLoaded",function(){M=$("acc");
  if(document.referrer&&/bestel-rit-online/.test(document.referrer)&&!A.me&&!inS().make)tab("vgt_in",Object.assign(inS(),{from:1}));
  function sig(){return A.me?[A.me.monthly,A.me.offer,A.me.kind].join():""}
  if(back())return;
  var was=sig();view();if(A.t)call("acc.me").then(function(j){if(j.ok&&A.me&&(/^#?$/.test(location.hash)||sig()!==was))view()})}); /* intussen goedgekeurd? dan meteen tonen */
})();
