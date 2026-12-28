const coeur=`<svg viewBox="0 0 320 250">
<path d="M160 230C40 160 60 60 125 65L190 65C270 60 280 160 160 230Z" fill="#e8838a"/>
<path d="M150 70V25Q190 0 215 45" stroke="#c0392b" stroke-width="18" fill="none"/>
<path d="M105 15V85" stroke="#3b6fb6" stroke-width="16"/>
<path d="M158 75Q110 95 100 165M165 75Q180 140 165 215M168 85Q220 95 240 140" stroke="#8b0000" stroke-width="4" fill="none"/>
<text x="220" y="35">Aorte</text><text x="35" y="30">Veine cave</text>
<text x="10" y="175">Coronaire droite</text><text x="175" y="190">IVA</text><text x="225" y="130">Circonflexe</text>
<text x="110" y="135">VD</text><text x="200" y="135">VG</text></svg>`;

const defs=[
["Choc","Insuffisance circulatoire aiguë : les organes ne reçoivent ou n'utilisent plus assez d'oxygène"],
["PAM","Pression artérielle moyenne qui perfuse les organes, en mmHg"],
["Débit cardiaque","Volume de sang éjecté par le cœur par minute, normale 4 à 8 L/min"],
["Volume d'éjection","Volume de sang éjecté à chaque battement, environ 60 à 100 ml"],
["Précharge","Remplissage du ventricule avant sa contraction"],
["Postcharge","Résistance que le ventricule doit vaincre pour éjecter le sang"],
["Contractilité","Force propre de contraction du muscle cardiaque"],
["Lactate","Marqueur produit en excès notamment quand l'oxygène manque, normale < 2 mmol/L"],
["Oligurie","Diurèse inférieure à 0,5 ml/kg/h"],
["Choc septique","Sepsis nécessitant un vasopresseur pour PAM ≥ 65 mmHg avec lactate > 2 mmol/L malgré le remplissage"],
["Choc hémorragique","Choc dû à une perte de sang qui diminue la précharge et le transport d'oxygène"],
["Choc cardiogénique","Choc dû à la défaillance de la pompe cardiaque"],
["Choc anaphylactique","Choc dû à une réaction allergique grave et brutale"],
["Choc obstructif","Choc dû à un obstacle au remplissage ou à l'éjection du cœur"],
["Tryptase","Enzyme libérée par les mastocytes, cellules de l'allergie, dosée dans le sang"]
];

const fiche=(titre,html)=>cours.push({theme:"Chocs",titre,html});

fiche("Définitions",defs.map(d=>"<p><b>"+d[0]+"</b> : "+d[1]+".</p>").join("")+"<p>PAM ≈ (PAS + 2 × PAD) / 3. Débit = fréquence × volume d'éjection.</p>");

fiche("Choc septique",`<p><b>Sepsis</b> : infection entraînant une défaillance d'organe. Le <b>choc septique</b> en est la forme grave : les vaisseaux se dilatent et fuient, la pression chute.</p>
<p><b>Traitement</b> : hémocultures puis antibiotiques dans l'heure, cristalloïdes (repère 30 ml/kg en 3 h, à réévaluer), noradrénaline, contrôle du foyer infectieux. Hydrocortisone 200 mg/j si noradrénaline ≥ 0,25 µg/kg/min de façon persistante.</p>
<p><b>Surveillance</b> : <b>température</b> (fièvre > 38,3 °C ou hypothermie < 36 °C, signe de gravité possible), PAM, fréquence cardiaque, SpO2, diurèse, marbrures, conscience, lactate, glycémie, signes de surcharge.</p>`);

fiche("Choc hémorragique",`<p><b>Définition</b> : perte de sang assez importante pour que les organes manquent d'oxygène. Volume sanguin adulte : environ 70 ml/kg.</p>
<p><b>Hémorragie massive</b> (repères) : perte d'un volume sanguin en 24 h, de la moitié en 3 h, ou débit > 150 ml/min.</p>
<p><b>Traitement</b> : arrêter le saignement, transfuser tôt (globules rouges, plasma, plaquettes), réchauffer, corriger le calcium. Traumatisé : acide tranexamique 1 g en 10 min dans les 3 h, puis 1 g sur 8 h.</p>
<p><b>Objectifs</b> : PAS 80 à 90 mmHg avant hémostase (sauf traumatisme crânien), Hb 7 à 9 g/dL, fibrinogène > 1,5 g/L.</p>
<p><b>Surveillance</b> : PAM, fréquence cardiaque, température, saignement, diurèse, Hb, coagulation, calcium.</p>`);

fiche("Choc cardiogénique",coeur+`<p><b>Définition</b> : le cœur n'arrive plus à assurer un débit suffisant, alors que le volume de sang est suffisant.</p>
<p><b>Mécanisme</b> : 1. la contractilité baisse, donc le volume d'éjection et le débit chutent. 2. Le cœur accélère et les vaisseaux se resserrent pour maintenir la pression, ce qui augmente la postcharge et fatigue encore le cœur. 3. Le sang stagne en amont.</p>
<p><b>Signes</b> : si le ventricule gauche (VG) lâche, œdème aigu du poumon (eau dans les alvéoles, dyspnée, crépitants). Si le droit (VD) lâche, turgescence jugulaire et foie congestif. Dans les deux cas : hypotension, peau froide, marbrures, oligurie.</p>
<p><b>Causes</b> : infarctus (une coronaire bouchée ; l'IVA, interventriculaire antérieure, irrigue l'avant du VG), troubles du rythme, myocardite, atteinte d'une valve.</p>
<p><b>Mesure</b> : index cardiaque (débit divisé par la surface corporelle), bas si < 2,2 L/min/m².</p>
<p><b>Traitement</b> : traiter la cause (coronarographie urgente si infarctus). Noradrénaline pour la pression. Dobutamine 2 à 20 µg/kg/min pour la contractilité. Remplissage très prudent. Assistance si échec.</p>
<p><b>Surveillance</b> : scope, PAM, SpO2, diurèse, lactate, échographie.</p>`);

fiche("Choc anaphylactique",`<p><b>Définition</b> : allergie brutale et grave. Les mastocytes libèrent de l'histamine : vasodilatation, fuite capillaire, bronchospasme.</p>
<p><b>Traitement</b> : arrêter l'allergène, adrénaline IM 0,5 mg chez l'adulte, à répéter après 5 min (en réanimation, titration IV par un médecin entraîné), O2, jambes surélevées, remplissage.</p>
<p><b>Tryptase</b> : enzyme libérée par les mastocytes. Un taux élevé aide à confirmer l'anaphylaxie. Prise de sang 30 min à 2 h après le début, puis un taux de base au moins 24 h après pour comparer. Ne retarde jamais le traitement.</p>
<p><b>Surveillance</b> : PAM, SpO2, respiration, peau, rechute possible.</p>`);

fiche("Choc obstructif",`<p><b>Définition</b> : un obstacle empêche le cœur de se remplir ou d'éjecter.</p>
<p><b>Causes et gestes</b> : embolie pulmonaire (anticoagulation, thrombolyse si choc) ; tamponnade, liquide qui comprime le cœur (drainage) ; pneumothorax compressif, air sous pression dans la plèvre (décompression immédiate).</p>`);

const ajout=(theme,q,r,ok,e="")=>qcm.push({theme,q,r,ok,e});
const melange=a=>a.sort(()=>Math.random()-.5);

defs.forEach(([mot,def])=>{
const r=melange([def,...melange(defs.filter(d=>d[0]!==mot).map(d=>d[1])).slice(0,3)]);
ajout("Définitions","Quelle est la définition de : "+mot+" ?",r,[r.indexOf(def)]);
const m=melange([mot,...melange(defs.filter(d=>d[0]!==mot).map(d=>d[0])).slice(0,3)]);
ajout("Définitions","À quoi correspond : « "+def+" » ?",m,[m.indexOf(mot)]);
});

ajout("Chocs","Fièvre, PA 75/40, lactate 4. Dans la première heure ?",["Hémocultures puis antibiotiques","Cristalloïdes","Diurétiques"],[0,1],"Suspicion de choc septique.");

const nora="Noradrénaline 8 mg dans 48 ml. ";
ajout("Calcul de dose",nora+"Concentration ?",["125 µg/ml","167 µg/ml","200 µg/ml"],[1],"8000 / 48 = 167.");
ajout("Calcul de dose",nora+"70 kg, 0,2 µg/kg/min. Vitesse ?",["2,5 ml/h","5 ml/h","10 ml/h"],[1],"0,2 × 70 × 60 = 840 µg/h, divisé par 167 = 5.");
ajout("Calcul de dose",nora+"80 kg, vitesse 10 ml/h. Dose ?",["0,17 µg/kg/min","0,35 µg/kg/min","0,70 µg/kg/min"],[1],"10 × 167 / 80 / 60 = 0,35.");

const gds=["Acidose respiratoire","Acidose métabolique","Alcalose respiratoire","Alcalose métabolique","Acidose mixte","Alcalose mixte","Pas du tout compensé","Partiellement compensé","Compensé"];
[["7,28",60,25,0,6],["7,25",28,12,1,7],["7,37",55,31,0,8],["7,52",28,23,2,6],["7,50",47,36,3,7],["7,10",60,18,4,6],["7,62",30,30,5,6]].forEach(([ph,co2,hco3,t,c])=>
ajout("Gaz du sang","pH "+ph+", PaCO2 "+co2+" mmHg, HCO3 "+hco3+" mmol/L. Coche le trouble ET la compensation.",gds,[t,c],"Normes : pH 7,35–7,45 ; PaCO2 35–45 ; HCO3 22–26."));
