{
const R=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${c}"/>`;
const T=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
const L=(d,c,w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const S=(h,x)=>`<svg viewBox="0 0 360 ${h}">${x}</svg>`;
const bleu="#b9d3f0",rouge="#f4b8b8";

const circulation=S(390,
R(110,10,140,50,"#e4d6f0")+T(180,40,"POUMONS")+
R(70,140,105,45,bleu)+T(122,167,"Oreillette D")+R(185,140,105,45,rouge)+T(237,167,"Oreillette G")+
R(70,195,105,55,bleu)+T(122,227,"Ventricule D")+R(185,195,105,55,rouge)+T(237,227,"Ventricule G")+
R(110,330,140,50,"#eee")+T(180,360,"ORGANES")+
L("M70 220H30V35H110","#2465b0")+T(75,100,"Artère pulm. ↑")+
L("M250 35H330V160H290","#c0392b")+T(288,100,"Veines pulm. ↓")+
L("M290 225H330V355H250","#c0392b")+T(305,300,"Aorte ↓")+
L("M110 355H12V160H70","#2465b0")+T(65,300,"Veines caves ↑"));

const valve=(x,y,n,nom)=>{let s=`<circle cx="${x}" cy="${y}" r="42" fill="#fde9c8" stroke="#8a5a00" stroke-width="3"/>`;
if(n===3)[-90,30,150].forEach(a=>s+=L(`M${x} ${y}l${42*Math.cos(a*Math.PI/180)} ${42*Math.sin(a*Math.PI/180)}`,"#8a5a00"));
else s+=L(`M${x-40} ${y-8}Q${x} ${y+28} ${x+40} ${y-8}`,"#8a5a00");
return s+T(x,y+60,nom)+T(x,y+76,n+" feuillets")};
const valves=S(270,valve(90,50,3,"Tricuspide (OD→VD)")+valve(270,50,2,"Mitrale (OG→VG)")+valve(90,185,3,"Pulmonaire (VD→AP)")+valve(270,185,3,"Aortique (VG→aorte)"));

const coro=S(320,
`<path d="M180 300C60 240 40 120 90 80C130 50 170 80 180 90C200 60 290 60 300 130C310 210 240 270 180 300Z" fill="#f7d4d4"/>`+
R(155,20,50,70,"#c0392b")+T(180,15,"Aorte")+
L("M160 80C110 90 85 130 90 180C95 230 130 260 165 275","#8e1b10",5)+
L("M200 80L225 105","#8e1b10",7)+L("M225 105C215 160 200 230 185 290","#8e1b10",5)+L("M225 105C275 110 295 150 290 200","#8e1b10",5)+
L("M213 160L260 195M93 190L130 205","#8e1b10")+
T(55,75,"Coronaire D")+T(270,85,"Tronc commun G")+T(195,240,"IVA")+T(310,225,"Circonflexe")+T(255,212,"Diagonale")+T(130,225,"Marginale D")+T(135,290,"IVP (derrière)"));

const starling=S(190,L("M40 10V160H340","#1d2b36",2)+L("M40 160C90 60 170 40 330 40","#2a7d46")+L("M40 160C100 120 190 110 330 125","#c0392b")+T(200,30,"Cœur normal")+T(230,105,"Cœur défaillant")+T(190,180,"Précharge →")+T(90,15,"↑ VES"));

const g=(t,c,s,a)=>a*Math.exp(-(((t-c)/s)**2));
const tri=(t,c,h,a)=>Math.max(0,1-Math.abs(t-c)/h)*a;
const P=(s,a=.15)=>t=>g(t,s+.05,.03,a);
const Q=(s,ta=.3,st=0)=>t=>tri(t,s+.015,.012,-.1)+tri(t,s+.04,.022,1.1)+tri(t,s+.07,.018,-.25)+g(t,s+.28,.05,ta)+(t>s+.08&&t<s+.25?st:0);
const W=s=>t=>g(t,s+.08,.04,1.1)+g(t,s+.32,.07,-.4);
const seq=(rr,f)=>{let a=[];for(let s=.1;s<6;s+=rr)a.push(...f(s));return a};
const normal=(rr=.8,pr=.16,pa=.15,ta=.3,st=0)=>seq(rr,s=>[P(s,pa),Q(s+pr,ta,st)]);
const ecg=(titre,f)=>{let gr="",d="";for(let x=0;x<=600;x+=20)gr+=`M${x} 0V140`;for(let y=0;y<=140;y+=20)gr+=`M0 ${y}H600`;
for(let i=0;i<=1200;i++){const t=i/200;d+=(i?"L":"M")+(i/2)+" "+(80-40*f.reduce((v,h)=>v+h(t),0)).toFixed(1)}
return `<p><b>${titre}</b></p><svg viewBox="0 0 600 140">${L(gr,"#f3c4c4",1)}${L(d,"#111",2)}</svg>`};
const temoin=ecg("ECG normal (75/min)",normal());

const fiche=(titre,expl,coeur,reco,cat,f)=>({theme:"Cardio",partie:"ECG",titre,html:`<h3>Explication</h3><p>${expl}</p><h3>Lien ECG / cœur</h3><p>${coeur}</p><h3>Comment le reconnaître</h3><p>${reco}</p><h3>Conduite</h3><p>${cat}</p>${temoin}${ecg("ECG anormal : "+titre,f)}<p><small>Tracés schématiques. Glisse le téléphone en mode paysage pour les agrandir.</small></p>`});

const irr=[.2,.75,1.6,2.05,2.95,3.4,4.3,5.3];
const sin=(f,t)=>Math.sin(2*Math.PI*f*t);
const bloc=prs=>seq(.8,s=>{const pr=prs[Math.round((s-.1)/.8)%prs.length];return pr?[P(s),Q(s+pr)]:[P(s)]});

cours.push(
{theme:"Cardio",partie:"Rappel",titre:"Anatomie du cœur",html:`<h3>Petite et grande circulation</h3>${circulation}
<p><b>Petite circulation (pulmonaire)</b> : VD → artère pulmonaire → poumons (le sang s'oxygène) → veines pulmonaires → OG. Basse pression.</p>
<p><b>Grande circulation (systémique)</b> : VG → aorte → organes → veines caves → OD. Haute pression, d'où la paroi épaisse du VG.</p>
<h3>Les valves</h3>${valves}
<p>Les <b>valves auriculo-ventriculaires</b> (tricuspide, mitrale) sont ouvertes en diastole. Elles sont retenues par des cordages et des muscles papillaires.</p>
<p>Les <b>valves sigmoïdes</b> (pulmonaire, aortique) sont ouvertes en systole.</p>
<p>B1 = fermeture des valves auriculo-ventriculaires. B2 = fermeture des sigmoïdes.</p>
<h3>Les coronaires</h3>${coro}
<p>Elles naissent de l'<b>aorte</b>, au niveau des sinus de Valsalva, juste au-dessus de la valve aortique. La coronaire gauche vient du sinus gauche, la droite du sinus droit. Le VG est perfusé surtout en <b>diastole</b>.</p>
<p><b>Tronc commun gauche</b> : il se divise en IVA et circonflexe.</p>
<p><b>IVA</b> (branches diagonales et septales) : paroi antérieure du VG, deux tiers antérieurs du septum, apex. ECG : V1 à V4.</p>
<p><b>Circonflexe</b> (branches marginales) : paroi latérale du VG. ECG : DI, aVL, V5, V6.</p>
<p><b>Coronaire droite</b> : VD, OD et, le plus souvent, paroi inférieure du VG et tiers postérieur du septum par l'IVP. Elle irrigue en général le nœud sinusal et le nœud auriculo-ventriculaire. ECG : DII, DIII, aVF.</p>
<p><b>Dominance</b> : l'artère qui donne l'IVP. C'est la coronaire droite dans la majorité des cas, sinon la circonflexe, ou les deux.</p>`},
{theme:"Cardio",partie:"Rappel",titre:"Physiologie cardiaque",html:`<h3>Cycle cardiaque</h3><p><b>Systole</b> : contraction et éjection. <b>Diastole</b> : relâchement et remplissage. La systole auriculaire termine le remplissage.</p>
<h3>Volumes</h3><p><b>VTD</b> (volume télédiastolique) : sang dans le ventricule à la fin du remplissage, environ 120 mL.<br><b>VTS</b> (volume télésystolique) : sang restant après l'éjection, environ 50 mL.<br><b>VES</b> (volume d'éjection systolique) = VTD − VTS, soit 60 à 100 mL.</p>
<h3>Débit cardiaque (DC)</h3><p>Volume de sang éjecté par un ventricule en une minute. <b>DC = FC × VES</b>. Norme : 4 à 8 L/min.<br>Exemple : 70/min × 70 mL = 4,9 L/min.<br>Une tachycardie augmente le DC jusqu'à un certain point ; trop rapide, elle raccourcit la diastole : le remplissage et la perfusion coronaire diminuent.</p>
<h3>Index (indice) cardiaque</h3><p>DC rapporté à la surface corporelle : <b>IC = DC / SC</b>. Norme : 2,5 à 4 L/min/m². Il permet de comparer des patients de tailles différentes.</p>
<h3>FEVG</h3><p>Fraction d'éjection du ventricule gauche : <b>FEVG = VES / VTD</b>. Mesurée à l'échographie. Normale à partir de 50 % (souvent 55 à 70 %) ; 41 à 49 % : modérément diminuée ; 40 % ou moins : altérée. Une FEVG normale ne garantit pas un débit suffisant.</p>
<h3>Précharge</h3><p>Étirement des fibres du ventricule à la fin de la diastole, lié au volume de remplissage. Elle dépend de la volémie, du retour veineux, de la systole auriculaire et de la durée de la diastole. Repères : PVC (2 à 8 mmHg) pour le cœur droit, PAPO (6 à 12 mmHg) pour le cœur gauche. Ces pressions estiment mal la réponse au remplissage.<br>Elle augmente avec le remplissage et diminue avec les diurétiques, les dérivés nitrés et la ventilation en pression positive.</p>
<p><b>Loi de Frank-Starling</b> : plus la fibre est étirée, plus elle se contracte fort, jusqu'à un plateau. Au-delà, remplir n'augmente plus le VES et favorise l'œdème.</p>${starling}
<p><b>Précharge-dépendance</b> : le VES augmente d'au moins 10 à 15 % après remplissage ou lever de jambe passif.</p>
<h3>Postcharge</h3><p>Force que le ventricule doit vaincre pour éjecter. Pour le VG : pression artérielle, résistances vasculaires systémiques (RVS, 800 à 1200 dyn·s·cm⁻⁵), rétrécissement aortique. Pour le VD : résistances pulmonaires (embolie, hypoxémie).<br><b>RVS = 80 × (PAM − PVC) / DC</b>.<br>Si la postcharge augmente, le VES diminue et le cœur consomme plus d'oxygène, surtout s'il est défaillant.</p>
<h3>Inotropisme</h3><p>Force de contraction propre du muscle, indépendante des charges. Augmenté par la dobutamine et l'adrénaline ; diminué par l'ischémie, l'acidose et les bêtabloquants.</p>
<h3>Pression artérielle moyenne</h3><p><b>PAM ≈ (PAS + 2 × PAD) / 3</b>. Objectif habituel en choc septique : au moins 65 mmHg.</p>
<h3>Transport de l'oxygène</h3><p><b>CaO2 = 1,34 × Hb (g/dL) × SaO2 + 0,003 × PaO2 (mmHg)</b>, environ 20 mL/dL.<br><b>DaO2</b> (O2 délivré) = DC × CaO2 × 10, environ 1000 mL/min.<br><b>VO2</b> (O2 consommé) : environ 250 mL/min.</p>
<h3>SvO2 et ScvO2</h3><p><b>SvO2</b> : saturation en O2 du sang veineux mêlé, prélevé dans l'artère pulmonaire (cathéter de Swan-Ganz). Norme : 65 à 75 %.<br><b>ScvO2</b> : prélevée dans la veine cave supérieure sur une voie centrale, repère usuel de 70 % ou plus.<br><b>Basse</b> : apport insuffisant (DC, Hb ou SaO2 bas) ou consommation élevée (fièvre, frissons, douleur, agitation).<br><b>Haute</b> : mauvaise extraction (sepsis, intoxication au cyanure) ou faible consommation (hypothermie, sédation).</p>
<h3>Lactate</h3><p>Norme inférieure à 2 mmol/L. Son élévation fait rechercher une hypoperfusion.</p>`},
{theme:"Cardio",partie:"ECG",titre:"L'ECG normal",html:`${temoin}
<h3>Conduction</h3><p>Nœud sinusal → oreillettes → nœud auriculo-ventriculaire → faisceau de His → branches droite et gauche → réseau de Purkinje → ventricules.</p>
<h3>Ondes</h3><p><b>P</b> : dépolarisation des oreillettes. Moins de 0,12 s et de 2,5 mm.<br><b>PR (ou PQ)</b> : du début de P au début de QRS, traversée du nœud AV. 0,12 à 0,20 s.<br><b>QRS</b> : dépolarisation des ventricules. Moins de 0,12 s (souvent 0,06 à 0,10 s). La repolarisation des oreillettes y est cachée.<br><b>Segment ST</b> : ventricules entièrement dépolarisés. Normalement sur la ligne de base.<br><b>T</b> : repolarisation des ventricules.<br><b>QT corrigé</b> = QT / √RR (en secondes). Allongé au-delà de 0,44 s chez l'homme et 0,46 s chez la femme.</p>
<h3>Papier (25 mm/s)</h3><p>Petit carreau = 0,04 s. Grand carreau = 0,20 s. 10 mm = 1 mV.<br><b>FC</b> = 300 / nombre de grands carreaux entre deux R (si rythme régulier).</p>
<h3>Lecture</h3><p>Fréquence, régularité, P devant chaque QRS, PR, largeur du QRS, ST, T, QT. Rythme sinusal normal : 60 à 100/min.</p>`},
fiche("Bradycardie sinusale","Rythme sinusal à moins de 60/min. Peut être normal chez le sportif ou pendant le sommeil.","Le nœud sinusal décharge lentement ; la conduction reste normale.","P devant chaque QRS, régulier, RR allongé.","Si mauvaise tolérance (hypotension, malaise, troubles de la conscience) : appel médical, atropine sur prescription.",normal(1.5)),
fiche("Tachycardie sinusale","Rythme sinusal à plus de 100/min, souvent réactionnel.","Le nœud sinusal s'accélère : fièvre, douleur, hypovolémie, anémie, hypoxie.","P devant chaque QRS, régulier, RR court.","Traiter la cause.",normal(.5)),
fiche("Fibrillation atriale (FA)","Activité auriculaire anarchique. Risque de thrombus et d'AVC.","Les oreillettes fibrillent : pas d'onde P. Le nœud AV laisse passer les influx au hasard.","Pas de P, ligne de base tremblée, RR totalement irréguliers, QRS fins.","ECG, hémodynamique, kaliémie. Anticoagulation et contrôle de la fréquence ou du rythme ; choc synchronisé si mauvaise tolérance.",[...irr.map(s=>Q(s)),t=>.05*sin(7,t)+.03*sin(11.3,t)]),
fiche("Flutter auriculaire","Activité auriculaire rapide et organisée, environ 300/min.","Un circuit tourne dans l'oreillette (souvent droite). Le nœud AV bloque une partie des influx.","Ondes F en dents de scie, souvent QRS à 150/min (2/1). Le tracé montre un 4/1, plus lisible.","Comme la FA : anticoagulation, ralentissement ou réduction.",[...seq(.8,s=>[Q(s,0)]),t=>.3*((t/.2)%1-.5)]),
fiche("Tachycardie supraventriculaire (jonctionnelle)","Tachycardie régulière à début et fin brusques, souvent 150 à 220/min.","Un circuit passe par le nœud AV ; les P sont cachées dans les QRS.","Très rapide, régulière, QRS fins, P non visibles.","Manœuvres vagales puis adénosine sur prescription ; choc synchronisé si instable.",seq(.34,s=>[Q(s,.2)])),
fiche("Extrasystole ventriculaire (ESV)","Battement prématuré né dans un ventricule.","L'influx passe de cellule en cellule, sans les voies rapides : QRS large. Pas de P avant.","QRS précoce, large, T inversée, suivi d'une pause.","Vérifier K+ et Mg2+, rechercher une ischémie. Alerter si répétées, en salves ou polymorphes.",[...[.1,.9,1.7,3.3,4.1,4.9].flatMap(s=>[P(s),Q(s+.16)]),W(2.4)]),
fiche("Tachycardie ventriculaire (TV)","Au moins 3 complexes ventriculaires successifs à plus de 100/min. Urgence vitale.","Un foyer ou un circuit ventriculaire commande le cœur ; le remplissage chute.","Rapide, régulière, QRS larges, P dissociées ou invisibles.","Chercher le pouls. Sans pouls : réanimation et choc. Avec pouls : appel médical immédiat, choc synchronisé si instable.",[t=>.9*sin(3,t)+.25*sin(6,t)]),
fiche("Fibrillation ventriculaire (FV)","Activité ventriculaire anarchique : arrêt cardiaque.","Les ventricules tremblent sans se contracter : débit nul.","Tracé désorganisé, aucun QRS identifiable.","Massage cardiaque et défibrillation immédiate ; adrénaline et amiodarone selon le protocole.",[t=>.4*sin(4.3,t)+.3*sin(6.7,t)+.2*sin(2.1,t)]),
fiche("Torsades de pointes","TV polymorphe sur un QT long.","La repolarisation ventriculaire est anormale.","QRS larges dont l'amplitude et le sens tournent autour de la ligne de base.","Magnésium, corriger K+, arrêter les médicaments allongeant le QT. Sans pouls : défibrillation.",[t=>1.1*sin(4.5,t)*sin(.4,t)]),
fiche("Asystolie","Absence d'activité électrique : arrêt cardiaque.","Le cœur ne se dépolarise plus.","Ligne quasi plate. Vérifier le patient et les électrodes.","Massage cardiaque et adrénaline. Pas de choc.",[t=>.02*sin(.7,t)]),
fiche("BAV du 1er degré","Conduction auriculo-ventriculaire ralentie.","L'influx traîne dans le nœud AV mais passe toujours.","PR supérieur à 0,20 s et constant.","Surveillance, revoir les traitements.",normal(.9,.32)),
fiche("BAV 2 Mobitz 1","Allongement progressif de la conduction (Luciani-Wenckebach).","Le nœud AV se fatigue puis bloque un influx.","PR de plus en plus long puis une P sans QRS.","Surveillance, traiter si symptômes.",bloc([.16,.26,.36,0])),
fiche("BAV 2 Mobitz 2","Blocage brutal, risque de BAV complet.","Atteinte le plus souvent sous le nœud AV.","PR constant puis une P sans QRS.","Appel médical, patchs d'entraînement externe, pacemaker.",bloc([.16,.16,0])),
fiche("BAV du 3e degré (complet)","Aucun influx auriculaire n'atteint les ventricules.","Oreillettes et ventricules battent chacun de leur côté.","P et QRS dissociés, ventricules lents.","Urgence : entraînement externe, médicaments selon prescription, pacemaker.",[...seq(.75,s=>[P(s)]),...seq(1.6,s=>[W(s+.4)])]),
fiche("Bloc de branche droit (vu en V1)","La branche droite ne conduit plus.","Le VD se dépolarise en retard.","QRS d'au moins 0,12 s, aspect rSR' (oreilles de lapin) en V1.","Rechercher une cause, dont l'embolie pulmonaire s'il est récent.",seq(.8,s=>[P(s),t=>tri(t,s+.18,.025,.4)+tri(t,s+.215,.025,-.4)+tri(t,s+.26,.035,1)+g(t,s+.43,.05,-.25)])),
fiche("Bloc de branche gauche (vu en V1)","La branche gauche ne conduit plus.","Le VG se dépolarise en retard.","QRS d'au moins 0,12 s, grande négativité en V1, R large en V6.","S'il y a une douleur thoracique, avis urgent.",seq(.8,s=>[P(s),t=>g(t,s+.23,.045,-1)+g(t,s+.45,.06,.35)])),
fiche("Sus-décalage du segment ST","Évoque une occlusion coronaire aiguë.","Une zone du myocarde en souffrance sur toute son épaisseur.","ST au-dessus de la ligne de base dans au moins deux dérivations contiguës.","Urgence : appel médical, reperfusion (coronarographie).",normal(.8,.16,.15,.35,.35)),
fiche("Sous-décalage du segment ST","Évoque une ischémie.","Souffrance surtout des couches profondes du myocarde.","ST sous la ligne de base.","ECG répété, troponine, avis médical.",normal(.8,.16,.15,.2,-.25)),
fiche("Hyperkaliémie","Excès de potassium, risque de troubles du rythme mortels.","Le potassium modifie la repolarisation puis la conduction.","T amples, pointues et étroites ; puis P aplatie et QRS élargi.","Urgence : gluconate ou chlorure de calcium, insuline + glucose, salbutamol, épuration si besoin, sur prescription.",seq(.8,s=>[P(s,.06),Q(s+.18,0),t=>tri(t,s+.45,.08,1)]))
);
}
