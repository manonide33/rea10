{
const meds=[
["Noradrénaline","Catécholamine vasopressive : elle resserre les vaisseaux et remonte la pression artérielle.","0,05 à 1 µg/kg/min ou plus, adaptée à la PAM (souvent ≥ 65 mmHg). Seringue de 48 ml.","Troubles du rythme, ischémie des extrémités, nécrose en cas d'extravasation.","PA invasive, scope, extrémités, point de perfusion, diurèse. Voie dédiée, pas de bolus, relais sans interruption."],
["Adrénaline","Catécholamine qui augmente la force et la fréquence du cœur, resserre les vaisseaux et ouvre les bronches.","Anaphylaxie adulte : 0,5 mg IM. Arrêt cardiaque : 1 mg IV toutes les 3 à 5 min. Continu : 0,05 à 1 µg/kg/min.","Tachycardie, troubles du rythme, hyperglycémie, hausse des lactates.","Scope, PA, glycémie, lactates."],
["Dobutamine","Inotrope : elle augmente la force de contraction du cœur.","2 à 20 µg/kg/min.","Tachycardie, troubles du rythme, hypotension.","Scope, PA, diurèse, marbrures, débit cardiaque."],
["Propofol","Hypnotique : il fait dormir, sans traiter la douleur.","Sédation : 0,3 à 4 mg/kg/h. Solution à 1 % = 10 mg/ml.","Hypotension, dépression respiratoire, hypertriglycéridémie, syndrome de perfusion du propofol (acidose, atteinte du muscle et du cœur).","PA, score de sédation (RASS), triglycérides, CPK. Tubulure changée au moins toutes les 12 h."],
["Midazolam","Benzodiazépine : sédative, anxiolytique et anticonvulsivante.","Sédation : 0,02 à 0,2 mg/kg/h.","Dépression respiratoire, hypotension, accumulation, retard de réveil, confusion.","RASS, respiration, PA. Antidote : flumazénil (prudence)."],
["Sufentanil","Morphinique puissant : il traite la douleur.","0,1 à 0,5 µg/kg/h.","Dépression respiratoire, constipation, hypotension, bradycardie.","Douleur (BPS si patient intubé), transit, respiration. Antidote : naloxone."],
["Kétamine","Anesthésique qui endort et soulage la douleur, avec peu d'effet sur la pression.","Induction : 1 à 2 mg/kg IV.","Hallucinations, hypertension, tachycardie, hypersalivation.","PA, scope, comportement au réveil."],
["Rocuronium","Curare non dépolarisant : il paralyse les muscles, sans endormir ni soulager.","Intubation en séquence rapide : 1 à 1,2 mg/kg IV.","Allergie, paralysie prolongée.","Toujours avec une sédation. TOF. Antidote : sugammadex."],
["Suxaméthonium","Curare dépolarisant d'action très rapide et courte.","Intubation en séquence rapide : 1 mg/kg IV.","Hyperkaliémie, hyperthermie maligne, allergie, bradycardie.","Contre-indiqué si hyperkaliémie, brûlure ou immobilisation prolongée, maladie musculaire, antécédent d'hyperthermie maligne."]
];
const mix=a=>[...a].sort(()=>Math.random()-.5);
const add=(theme,q,r,ok,e)=>qcm.push({theme,q,r,ok,e});
const choix=(theme,q,bon,autres,e)=>{const r=mix([bon,...mix(autres).slice(0,3)]);add(theme,q,r,[r.indexOf(bon)],e)};
meds.forEach(m=>{
const [nom,def,dose,eff,surv]=m;
cours.push({theme:"Médicaments",titre:nom,html:"<h3>Définition</h3><p>"+def+"</p><h3>Dose adulte</h3><p>"+dose+"</p><h3>Effets indésirables</h3><p>"+eff+"</p><h3>Surveillance</h3><p>"+surv+"</p><p><em>À vérifier avec la prescription et le protocole du service.</em></p>"});
const a=meds.filter(x=>x!==m);
choix("Médicaments","Quel médicament correspond à : « "+def+" » ?",nom,a.map(x=>x[0]),def);
choix("Médicaments","Effets indésirables de : "+nom+" ?",eff,a.map(x=>x[3]),eff);
choix("Médicaments","Surveillance de : "+nom+" ?",surv,a.map(x=>x[4]),surv);
});
add("Calcul de dose","Propofol 1 % (10 mg/ml), 70 kg, 2 mg/kg/h. Vitesse ?",["7 ml/h","14 ml/h","28 ml/h"],[1],"2 × 70 = 140 mg/h, divisé par 10 = 14 ml/h.");
add("Calcul de dose","Dobutamine 250 mg dans 50 ml, 70 kg, 5 µg/kg/min. Vitesse ?",["2,1 ml/h","4,2 ml/h","8,4 ml/h"],[1],"5 × 70 × 60 = 21 mg/h. Concentration 5 mg/ml : 4,2 ml/h.");
add("Calcul de dose","Rocuronium 1,2 mg/kg pour 80 kg. Dose ?",["48 mg","80 mg","96 mg"],[2],"1,2 × 80 = 96 mg.");
}
