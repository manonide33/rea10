{
qcm.length = 0;
const mix = a => [...a].sort(() => Math.random() - 0.5);
const cas = (theme, q, bonnes, fausses, e) => {
  const r = mix([...bonnes, ...fausses]);
  qcm.push({theme, q, r, ok: r.flatMap((x, i) => bonnes.includes(x) ? [i] : []), e});
};
const C = "Chocs", M = "Médicaments", D = "Calcul de dose";

cas(C, "Mme L., 74 ans, est admise pour une infection urinaire. Elle est à 39,4 °C, confuse, avec des marbrures aux genoux. Sa PA est à 78/42 et son lactate à 4,1 mmol/L. Que fais-tu dans la première heure ?",
  ["Prélever des hémocultures puis débuter les antibiotiques", "Débuter un remplissage par cristalloïdes"],
  ["Donner un diurétique", "Attendre les résultats des hémocultures pour traiter"],
  "C'est un sepsis avec hypoperfusion. Les antibiotiques ne doivent pas attendre les résultats.");
cas(C, "Après 30 mL/kg de cristalloïdes, la PAM de votre patient septique reste à 55 mmHg. Quelle est l'étape suivante ?",
  ["Débuter la noradrénaline"],
  ["Poursuivre le remplissage sans limite", "Débuter la dobutamine seule", "Donner du furosémide"],
  "Quand le remplissage ne suffit pas, on ajoute un vasopresseur pour viser une PAM d'au moins 65 mmHg.");
cas(C, "Un homme de 80 ans, pris en charge pour un sepsis, a une température de 35,2 °C. Qu'en penses-tu ?",
  ["L'hypothermie peut être un signe de gravité", "Le sepsis reste tout à fait possible"],
  ["L'absence de fièvre élimine une infection", "La température n'a plus besoin d'être surveillée"],
  "Un sepsis peut se présenter sans fièvre, surtout chez la personne âgée.");
cas(C, "M. D., 28 ans, arrive après un accident de moto. Il est pâle et agité, sa FC est à 135, sa PA à 75/40 et son bassin est instable. Quelles sont les priorités ?",
  ["Contenir le bassin et contrôler le saignement", "Transfuser rapidement", "Administrer de l'acide tranexamique"],
  ["Remplir avec plusieurs litres de cristalloïdes", "Attendre l'hémoglobine avant de transfuser"],
  "Au début d'une hémorragie, l'hémoglobine peut être faussement rassurante.");
cas(C, "Votre patient a reçu de nombreux culots et le saignement continue. Il est à 34,5 °C. Que faut-il corriger ?",
  ["La température", "Le calcium ionisé", "Les troubles de la coagulation"],
  ["Rien tant que l'hémoglobine dépasse 7 g/dL"],
  "L'hypothermie, l'hypocalcémie et les troubles de la coagulation entretiennent le saignement.");
cas(C, "M. R., 66 ans, a une douleur thoracique. Il est froid et marbré, avec une PA à 80/60 et des crépitants aux deux bases. Que proposes-tu ?",
  ["Faire un ECG et une échographie cardiaque", "Préparer une revascularisation en urgence"],
  ["Remplir rapidement avec 2 litres", "L'installer jambes surélevées et attendre"],
  "Le tableau évoque un choc cardiogénique sur infarctus. Un remplissage massif aggraverait l'œdème pulmonaire.");
cas(C, "Deux minutes après le début d'un antibiotique, une patiente a un érythème, un bronchospasme et une PA à 60/30. Quels sont tes premiers gestes ?",
  ["Arrêter l'antibiotique", "Injecter de l'adrénaline", "Appeler à l'aide"],
  ["Commencer par un corticoïde seul", "Terminer la perfusion plus lentement"],
  "L'adrénaline est le traitement urgent de l'anaphylaxie. Les corticoïdes ne la remplacent pas.");
cas(C, "Un patient ventilé se dégrade brutalement : la PA chute, la SpO2 baisse, les jugulaires sont gonflées et le murmure a disparu à droite. À quoi penses-tu ?",
  ["Un pneumothorax compressif à décompresser en urgence"],
  ["Un choc hémorragique", "Un choc septique", "Une simple agitation"],
  "C'est un choc obstructif. La décompression ne doit pas être retardée par la radiographie.");
cas(C, "Un patient opéré de la hanche a une dyspnée brutale, une tachycardie et une PA à 75/45. L'échographie montre un ventricule droit dilaté. Que suspectes-tu ?",
  ["Une embolie pulmonaire grave"],
  ["Une hypovolémie isolée", "Une anaphylaxie", "Une hypoglycémie"],
  "L'obstacle sur l'artère pulmonaire dilate le ventricule droit.");

cas(M, "Votre patient est sous noradrénaline et le point de perfusion devient blanc et froid. Que fais-tu ?",
  ["Changer de voie en assurant la continuité de l'amine", "Prévenir le médecin"],
  ["Poursuivre sur la même voie", "Purger rapidement la tubulure"],
  "Il faut penser à une extravasation, qui peut entraîner une nécrose.");
cas(M, "Sur quels récepteurs la noradrénaline agit-elle surtout pour faire monter la PA ?",
  ["Alpha 1"], ["Bêta 2", "GABA-A", "Nicotiniques"],
  "L'activation des récepteurs alpha 1 resserre les vaisseaux.");
cas(M, "Un patient est en arrêt cardiaque. Quelle dose d'adrénaline prépares-tu ?",
  ["1 mg IV ou intra-osseux, toutes les 3 à 5 min"], ["0,5 mg IM une seule fois", "5 mg IV en continu", "0,1 µg/kg IM"],
  "La dose de 0,5 mg IM est celle de l'anaphylaxie chez l'adulte.");
cas(M, "Après un bolus de propofol, la PA de votre patient passe à 70/40. Quelle explication est la plus probable ?",
  ["Un effet indésirable du propofol"], ["Un effet antalgique", "Une hyperkaliémie", "Une action sur les récepteurs alpha 1"],
  "Le propofol fait baisser la PA, surtout chez le patient âgé ou instable.");
cas(M, "Votre patient est curarisé par rocuronium. Qu'est-ce qui est indispensable ?",
  ["Une sédation", "Une analgésie", "Une surveillance au TOF"], ["Laisser le patient conscient pour évaluer sa douleur"],
  "Un curare paralyse, mais il n'endort pas et ne soulage pas.");
cas(M, "Un patient immobilisé depuis trois semaines avec une kaliémie à 6 mmol/L doit être intubé. Quel curare évites-tu ?",
  ["Le suxaméthonium"], ["Le rocuronium"],
  "Le suxaméthonium peut aggraver l'hyperkaliémie et provoquer un arrêt cardiaque.");
cas(M, "Trois jours après l'arrêt du midazolam, un patient insuffisant rénal tarde à se réveiller. Quelle explication évoques-tu ?",
  ["Une accumulation du médicament et de son métabolite actif"], ["Une élimination trop rapide", "Un effet du sugammadex"],
  "Après une perfusion prolongée, le midazolam et son métabolite peuvent s'accumuler.");
cas(M, "Un médicament a une demi-vie de 2 heures. Quelle proportion reste dans le sang après 4 heures ?",
  ["25 %"], ["50 %", "0 %", "12,5 %"],
  "Il reste 50 % après une demi-vie et 25 % après deux.");

cas(D, "Vous préparez 12 mg de noradrénaline dans une seringue de 48 mL. La prescription est de 0,2 µg/kg/min pour un patient de 70 kg. À quelle vitesse réglez-vous la seringue ?",
  ["3,4 mL/h"], ["1,7 mL/h", "6,7 mL/h", "16,8 mL/h"],
  "0,2 × 70 × 60 = 840 µg/h. La concentration est de 250 µg/mL, soit 3,4 mL/h.");
cas(D, "Votre seringue contient 250 mg de dobutamine dans 50 mL. Le patient pèse 70 kg et la prescription est de 5 µg/kg/min. Quelle vitesse choisissez-vous ?",
  ["4,2 mL/h"], ["2,1 mL/h", "8,4 mL/h", "21 mL/h"],
  "5 × 70 × 60 = 21 mg/h. La seringue contient 5 mg/mL.");
cas(D, "Le médecin va intuber un patient de 80 kg et demande 1,2 mg/kg de rocuronium. Combien de milligrammes préparez-vous ?",
  ["96 mg"], ["48 mg", "80 mg", "120 mg"], "1,2 × 80 = 96 mg.");
cas(D, "Votre seringue contient 250 µg de sufentanil dans 50 mL. La prescription est de 0,2 µg/kg/h pour un patient de 70 kg. Quelle est la vitesse ?",
  ["2,8 mL/h"], ["1,4 mL/h", "5,6 mL/h", "14 mL/h"],
  "0,2 × 70 = 14 µg/h. La seringue contient 5 µg/mL.");
cas(D, "Un patient de 60 kg reçoit du propofol à 1 % à la dose de 2 mg/kg/h. Quelle vitesse réglez-vous ?",
  ["12 mL/h"], ["6 mL/h", "24 mL/h", "120 mL/h"],
  "2 × 60 = 120 mg/h. La solution contient 10 mg/mL.");

const gds = ["Acidose respiratoire", "Acidose métabolique", "Alcalose respiratoire", "Alcalose métabolique", "Acidose mixte", "Alcalose mixte", "Pas du tout compensé", "Partiellement compensé", "Compensé"];
[
  ["Un patient est somnolent après une dose de morphine.", "7,28", "60", "8,0", "25", 0, 6],
  ["Un patient diabétique respire vite et profondément.", "7,25", "28", "3,7", "12", 1, 7],
  ["Un patient BPCO est vu en consultation, dans un état stable.", "7,37", "55", "7,3", "31", 0, 8],
  ["Une patiente très anxieuse hyperventile depuis quelques minutes.", "7,52", "28", "3,7", "23", 2, 6],
  ["Un patient vomit abondamment depuis trois jours.", "7,50", "47", "6,3", "36", 3, 7],
  ["Un patient est pris en charge après un arrêt cardiaque.", "7,10", "60", "8,0", "18", 4, 6],
  ["Un patient ventilé a aussi une sonde gastrique en aspiration.", "7,62", "30", "4,0", "30", 5, 6],
  ["Un patient BPCO arrive plus essoufflé que d'habitude.", "7,33", "68", "9,1", "35", 0, 7],
  ["Un patient insuffisant rénal est suivi depuis longtemps.", "7,36", "30", "4,0", "16,5", 1, 8],
  ["Une personne vit en haute altitude depuis plusieurs semaines.", "7,43", "30", "4,0", "19,5", 2, 8]
].forEach(([contexte, ph, co2, kpa, hco3, t, c]) => qcm.push({
  theme: "Gaz du sang",
  q: contexte + "<br>pH " + ph + "<br>PaCO2 " + co2 + " mmHg (" + kpa + " kPa)<br>HCO3 " + hco3 + " mmol/L<br>Cochez le trouble et la compensation.",
  r: gds,
  ok: [t, c],
  e: "Normes : pH 7,35 à 7,45 ; PaCO2 35 à 45 mmHg (4,7 à 6 kPa) ; HCO3 22 à 26 mmol/L."
}));
}
