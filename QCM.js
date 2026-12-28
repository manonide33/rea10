{
qcm.length=0;
const mix=a=>[...a].sort(()=>Math.random()-.5);
const cas=(theme,q,bonnes,fausses,e)=>{const r=mix([...bonnes,...fausses]);qcm.push({theme,q,r,ok:r.flatMap((x,i)=>bonnes.includes(x)?[i]:[]),e})};
const C="Chocs",M="Médicaments",D="Calcul de dose";

cas(C,"Mme L., 74 ans, est admise pour une infection urinaire. Elle est à 39,4 °C, confuse, avec des marbrures aux genoux. Sa PA est à 78/42 et son lactate à 4,1 mmol/L. Que fais-tu dans la première heure ?",["Prélever des hémocultures puis débuter les antibiotiques","Débuter un remplissage par cristalloïdes"],["Donner un diurétique","Attendre les résultats des hémocultures pour traiter"],"C'est un tableau de sepsis avec hypoperfusion. Les antibiotiques ne doivent pas attendre les résultats.");
cas(C,"Après 30 ml/kg de cristalloïdes, la PAM d'un patient septique reste à 55 mmHg. Quelle est l'étape suivante ?",["Débuter la noradrénaline"],["Poursuivre le remplissage sans limite","Débuter la dobutamine seule","Donner du furosémide"],"Quand le remplissage ne suffit pas, il faut un vasopresseur pour viser une PAM d'au moins 65 mmHg.");
cas(C,"Un patient de 80 ans en sepsis est à 35,2 °C. Il n'a pas de fièvre. Qu'en penses-tu ?",["L'hypothermie peut être un signe de gravité","Le sepsis reste tout à fait possible"],["L'absence de fièvre élimine une infection","La température n'a plus besoin d'être surveillée"],"Chez la personne âgée en particulier, un sepsis peut se présenter sans fièvre.");
cas(C,"M. D., 28 ans, arrive après un accident de moto. Il est pâle, agité, avec une FC à 135, une PA à 75/40 et un bassin instable. Quelles sont tes priorités ?",["Contenir le bassin et contrôler le saignement","Transfuser rapidement","Administrer l'acide tranexamique"],["Remplir avec plusieurs litres de cristalloïdes","Attendre l'hémoglobine avant de transfuser"],"Au début d'une hémorragie, l'hémoglobine peut être faussement rassurante.");
cas(C,"Ton patient polytransfusé est à 34,5 °C et le saignement continue. Que corriges-tu ?",["La température","Le calcium ionisé","Les troubles de la coagulation"],["Rien tant que l'hémoglobine dépasse 7 g/dL"],"L'hypothermie, l'hypocalcémie et les troubles de la coagulation entretiennent le saignement.");
cas(C,"M. R., 66 ans, a une douleur thoracique depuis 3 heures. Il est froid, marbré, à 80/55, avec des crépitants dans les deux poumons. Quel choc suspectes-tu ?",["Choc cardiogénique"],["Choc septique","Choc hémorragique","Choc anaphylactique"],"La douleur thoracique, la peau froide et l'œdème du poumon orientent vers une défaillance de la pompe.");
cas(C,"Ce même patient a un infarctus confirmé à l'ECG. Que prépares-tu ?",["Une coronarographie en urgence","La noradrénaline","Une échographie cardiaque, sans retarder la coronarographie"],["Un remplissage rapide de 2 litres"],"Il faut déboucher l'artère. Un gros remplissage aggraverait l'œdème du poumon.");
cas(C,"Un patient en choc cardiogénique est bradycarde à 32/min et hypotendu. L'ECG montre un bloc auriculo-ventriculaire complet. Que fais-tu ?",["Appeler le médecin en urgence","Préparer un entraînement électrosystolique","Poser les patchs du défibrillateur"],["Donner un bêtabloquant"],"Ici la bradycardie fait chuter le débit : il faut accélérer le cœur.");
cas(C,"Cinq minutes après le début d'un antibiotique, une patiente a une urticaire, un sifflement expiratoire et une PA à 65/35. Quels sont tes premiers gestes ?",["Arrêter la perfusion d'antibiotique","Administrer de l'adrénaline","Donner de l'oxygène et remplir"],["Commencer par un antihistaminique et attendre"],"L'adrénaline est le traitement à donner sans délai.");
cas(C,"La même patiente va mieux après l'adrénaline. Que prévois-tu ?",["Doser la tryptase 30 min à 2 h après le début","Surveiller une rechute","Noter l'allergie suspectée dans le dossier"],["La laisser sortir immédiatement","Refaire une dose test de l'antibiotique"],"Une rechute est possible et l'allergie devra être confirmée.");
cas(C,"Un patient ventilé se dégrade brutalement : SpO2 à 78 %, PA à 60/30, jugulaires gonflées et plus de murmure vésiculaire à droite. Que suspectes-tu ?",["Un pneumothorax compressif"],["Un choc septique","Un choc hémorragique","Une réaction au sédatif"],"C'est une urgence : décompression immédiate, sans attendre la radio.");
cas(C,"Deux jours après une chirurgie cardiaque, un patient devient hypotendu et tachycarde, avec des jugulaires gonflées. Ses drains ne donnent brutalement plus rien. À quoi penses-tu ?",["Une tamponnade"],["Une amélioration du saignement","Un choc anaphylactique","Une hypovolémie simple"],"Des drains bouchés peuvent laisser le sang s'accumuler autour du cœur.");

cas(M,"Un patient sous noradrénaline a l'avant-bras blanc et froid autour de sa voie périphérique. Que fais-tu ?",["Suspecter une extravasation","Changer de voie sans interrompre la noradrénaline","Prévenir le médecin"],["Augmenter le débit","Poser un garrot"],"La noradrénaline peut entraîner une nécrose. Le relais doit se faire sans rupture.");
cas(M,"Une patiente sédatée par propofol à forte dose depuis 3 jours devient hypotendue, avec une acidose et des CPK en hausse. À quoi penses-tu ?",["Un syndrome de perfusion du propofol"],["Un réveil normal","Une hyperthermie maligne due au midazolam","Un surdosage en sufentanil"],"Il faut alerter tout de suite, car le propofol doit être arrêté.");
cas(M,"Un patient sous sufentanil, non intubé, respire à 7/min et se réveille difficilement. Que fais-tu ?",["Stimuler le patient et soutenir sa ventilation","Arrêter la perfusion et appeler le médecin","Préparer la naloxone"],["Préparer le flumazénil en premier"],"C'est un surdosage en morphinique probable.");
cas(M,"Un patient hyperkaliémique à 6,4 mmol/L doit être intubé en urgence. Quel curare est adapté ?",["Rocuronium"],["Suxaméthonium","Aucune précaution : les deux se valent"],"Le suxaméthonium fait monter le potassium.");
cas(M,"Un patient curarisé est tachycarde et hypertendu pendant un soin. Que vérifies-tu ?",["La profondeur de la sédation","L'analgésie"],["Rien, puisqu'il ne bouge pas","Seulement le TOF"],"Un curare n'endort pas et ne soulage pas.");

cas(D,"Tu prépares une seringue de 8 mg de noradrénaline dans 48 mL. Quelle concentration obtiens-tu ?",["167 µg/mL"],["125 µg/mL","200 µg/mL","16,7 µg/mL"],"8000 µg divisés par 48 mL = 167 µg/mL.");
cas(D,"Ton patient pèse 70 kg. Le médecin prescrit 0,2 µg/kg/min de noradrénaline, avec 8 mg dans 48 mL. À quelle vitesse règles-tu le pousse-seringue ?",["5 mL/h"],["2,5 mL/h","10 mL/h","14 mL/h"],"0,2 × 70 × 60 = 840 µg/h, puis 840 / 167 = 5 mL/h.");
cas(D,"À la relève, la noradrénaline (8 mg dans 48 mL) tourne à 10 mL/h chez un patient de 80 kg. Quelle dose reçoit-il ?",["0,35 µg/kg/min"],["0,17 µg/kg/min","0,70 µg/kg/min","2,1 µg/kg/min"],"10 × 167 = 1667 µg/h. Divise par 80 kg puis par 60 min.");
cas(D,"Un patient de 70 kg doit recevoir 2 mg/kg/h de propofol à 1 %, soit 10 mg/mL. Quelle vitesse programmes-tu ?",["14 mL/h"],["7 mL/h","28 mL/h","140 mL/h"],"2 × 70 = 140 mg/h, puis 140 / 10 = 14 mL/h.");
cas(D,"Tu disposes de 250 mg de dobutamine dans 50 mL. Le patient pèse 70 kg et la prescription est de 5 µg/kg/min. Quelle vitesse choisis-tu ?",["4,2 mL/h"],["2,1 mL/h","8,4 mL/h","21 mL/h"],"5 × 70 × 60 = 21 mg/h. La seringue contient 5 mg/mL.");
cas(D,"Le médecin va intuber un patient de 80 kg et demande 1,2 mg/kg de rocuronium. Combien de milligrammes prépares-tu ?",["96 mg"],["48 mg","80 mg","120 mg"],"1,2 × 80 = 96 mg.");
cas(D,"Ta seringue contient 250 µg de sufentanil dans 50 mL. La prescription est de 0,2 µg/kg/h pour un patient de 70 kg. Quelle vitesse ?",["2,8 mL/h"],["1,4 mL/h","5,6 mL/h","14 mL/h"],"0,2 × 70 = 14 µg/h. La seringue contient 5 µg/mL.");
cas(D,"Une patiente septique de 65 kg doit recevoir 30 mL/kg de cristalloïdes. Quel volume cela représente-t-il ?",["1950 mL"],["650 mL","1300 mL","3000 mL"],"30 × 65 = 1950 mL, avec une réévaluation régulière.");

const gds=["Acidose respiratoire","Acidose métabolique","Alcalose respiratoire","Alcalose métabolique","Acidose mixte","Alcalose mixte","Pas du tout compensé","Partiellement compensé","Compensé"];
[
["Un patient est somnolent après une dose de morphine.","7,28",60,"8,0",25,0,6],
["Un patient diabétique respire vite et profondément.","7,25",28,"3,7",12,1,7],
["Un patient BPCO est vu en consultation, en état stable.","7,37",55,"7,3",31,0,8],
["Une patiente très anxieuse hyperventile depuis quelques minutes.","7,52",28,"3,7",23,2,6],
["Un patient vomit abondamment depuis trois jours.","7,50",47,"6,3",36,3,7],
["Un patient est pris en charge après un arrêt cardiaque.","7,10",60,"8,0",18,4,6],
["Un patient ventilé a aussi une sonde gastrique en aspiration.","7,62",30,"4,0",30,5,6],
["Un patient BPCO arrive plus essoufflé que d'habitude.","7,33",68,"9,1",35,0,7],
["Un patient insuffisant rénal est suivi depuis longtemps.","7,36",30,"4,0","16,5",1,8],
["Une personne vit en haute altitude depuis plusieurs semaines.","7,43",30,"4,0","19,5",2,8]
].forEach(([contexte,ph,co2,kpa,hco3,t,c])=>qcm.push({theme:"Gaz du sang",q:contexte+"<br>pH "+ph+"<br>PaCO2 "+co2+" mmHg ("+kpa+" kPa)<br>HCO3 "+hco3+" mmol/L<br>Coche le trouble et la compensation.",r:gds,ok:[t,c],e:"Normes : pH 7,35 à 7,45 ; PaCO2 35 à 45 mmHg (4,7 à 6 kPa) ; HCO3 22 à 26 mmol/L."}));
}
