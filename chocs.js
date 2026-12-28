const coeur=`<svg viewBox="0 0 320 250">
<path d="M160 230C40 160 60 60 125 65L190 65C270 60 280 160 160 230Z" fill="#e8838a"/>
<path d="M150 70V25Q190 0 215 45" stroke="#c0392b" stroke-width="18" fill="none"/>
<path d="M105 15V85" stroke="#3b6fb6" stroke-width="16"/>
<path d="M158 75Q110 95 100 165M165 75Q180 140 165 215M168 85Q220 95 240 140" stroke="#8b0000" stroke-width="4" fill="none"/>
<text x="220" y="35">Aorte</text><text x="35" y="30">Veine cave</text>
<text x="10" y="175">Coronaire droite</text><text x="175" y="190">IVA</text><text x="225" y="130">Circonflexe</text>
<text x="110" y="135">VD</text><text x="200" y="135">VG</text></svg>`;

cours.push(
{theme:"Chocs",titre:"Comprendre le choc",html:`<p><b>Choc</b> : les organes ne reçoivent plus assez d'oxygène pour leurs besoins.</p>
<p><b>Signes</b> : hypotension (souvent PAM < 65 mmHg), marbrures, oligurie, confusion, lactate > 2 mmol/L.</p>
<p><b>PAM</b> ≈ (PAS + 2 × PAD) / 3. <b>Débit cardiaque</b> = fréquence × volume d'éjection (normale 4 à 8 L/min).</p>`},
{theme:"Chocs",titre:"Choc septique",html:`<p><b>Théorie</b> : infection avec réponse inadaptée. Vasodilatation et fuite capillaire. Défini par le besoin de vasopresseur pour PAM ≥ 65 avec lactate > 2 malgré le remplissage.</p>
<p><b>Pratique</b> : hémocultures puis antibiotiques dans l'heure, cristalloïdes (repère 30 ml/kg en 3 h, à réévaluer), noradrénaline précoce, contrôle du foyer. Hydrocortisone 200 mg/j si noradrénaline ≥ 0,25 µg/kg/min de façon persistante.</p>
<p><b>Surveillance</b> : PAM, lactate, diurèse, marbrures, signes de surcharge.</p>`},
{theme:"Chocs",titre:"Choc hémorragique",html:`<p><b>Théorie</b> : perte de sang, donc précharge et transport d'oxygène effondrés.</p>
<p><b>Pratique</b> : arrêter le saignement, transfuser tôt (CGR, plasma, plaquettes), réchauffer, corriger le calcium. Traumatisé : acide tranexamique 1 g en 10 min dans les 3 h, puis 1 g sur 8 h.</p>
<p><b>Objectifs</b> : PAS 80 à 90 mmHg avant hémostase (sauf traumatisme crânien), Hb 7 à 9 g/dL, fibrinogène > 1,5 g/L.</p>`},
{theme:"Chocs",titre:"Choc cardiogénique",html:coeur+`<p><b>Théorie</b> : la pompe est défaillante (infarctus, arythmie, myocardite). Débit bas, pressions de remplissage hautes, peau froide, OAP.</p>
<p><b>Pratique</b> : ECG, échographie, coronarographie urgente si infarctus. Noradrénaline, dobutamine 2 à 20 µg/kg/min, remplissage très prudent, assistance si réfractaire.</p>
<p><b>Surveillance</b> : scope (troubles du rythme), PAM, lactate, diurèse.</p>`},
{theme:"Chocs",titre:"Choc anaphylactique",html:`<p><b>Théorie</b> : allergie massive, vasodilatation, fuite capillaire, bronchospasme.</p>
<p><b>Pratique</b> : arrêter l'allergène, <b>adrénaline</b> IM 0,5 mg chez l'adulte (cuisse), à répéter après 5 min. En réanimation, titration IV par un médecin entraîné. O2, jambes surélevées, remplissage.</p>
<p><b>Surveillance</b> : rechute possible, tryptase à prélever.</p>`},
{theme:"Chocs",titre:"Choc obstructif",html:`<p><b>Théorie</b> : un obstacle empêche le remplissage ou l'éjection du cœur.</p>
<p><b>Trois causes et leur geste</b> : embolie pulmonaire (anticoagulation, thrombolyse si choc) ; tamponnade (drainage péricardique) ; pneumothorax compressif (décompression immédiate).</p>`}
);

qcm.push(
{theme:"Chocs",q:"Cas : fièvre, PA 75/40, lactate 4. Que fais-tu dans la première heure ?",r:["Hémocultures puis antibiotiques","Cristalloïdes","Diurétiques"],ok:[0,1],e:"Suspicion de choc septique."},
{theme:"Calcul de dose",q:"Noradrénaline 8 mg dans 40 ml, 70 kg, 0,2 µg/kg/min. Vitesse ?",r:["2,1 ml/h","4,2 ml/h","8,4 ml/h"],ok:[1],e:"0,2 × 70 × 60 = 840 µg/h ; 840 / 200 µg/ml = 4,2."},
{theme:"Gaz du sang",q:"pH 7,25, PaCO2 28 mmHg, HCO3 12 mmol/L.",r:["Acidose métabolique","Acidose respiratoire","Compensation respiratoire adaptée"],ok:[0,2],e:"PaCO2 attendue : 1,5 × 12 + 8 = 26 ± 2."}
);
