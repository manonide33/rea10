{
cours.push({theme:"Médicaments",titre:"Lexique médical",html:`
<h3>Effets sur le cœur</h3>
<p>« <b>Positif</b> » signifie que la fonction augmente, « <b>négatif</b> » qu'elle diminue.</p>
<p><b>Inotrope</b> : force de contraction.<br>
<b>Chronotrope</b> : fréquence cardiaque.<br>
<b>Dromotrope</b> : vitesse de conduction de l'influx électrique.<br>
<b>Bathmotrope</b> : excitabilité du muscle cardiaque.<br>
<b>Lusitrope</b> : relâchement du cœur en diastole.</p>
<h3>Effets sur les vaisseaux et les bronches</h3>
<p><b>Vasoconstriction</b> : les vaisseaux se resserrent.<br>
<b>Vasodilatation</b> : les vaisseaux se dilatent.<br>
<b>Bronchodilatation</b> : les bronches s'ouvrent.</p>
<h3>Pharmacologie</h3>
<p><b>Pharmacocinétique</b> : ce que le corps fait au médicament (absorption, distribution, métabolisme, élimination).<br>
<b>Pharmacodynamie</b> : ce que le médicament fait au corps.<br>
<b>Sympathomimétique</b> : qui imite l'action du système nerveux sympathique.<br>
<b>Hypnotique</b> : qui fait dormir.<br>
<b>Analgésique</b> : qui supprime ou diminue la douleur.<br>
<b>Amnésiant</b> : qui empêche de mémoriser.</p>`});

const termes={
"Noradrénaline":"Vasoconstricteur puissant (alpha 1). Inotrope positif modéré (bêta 1). Une bradycardie réflexe est possible.",
"Adrénaline":"Inotrope, chronotrope, dromotrope et bathmotrope positifs (bêta 1). Vasoconstriction (alpha 1) et bronchodilatation (bêta 2).",
"Dobutamine":"Inotrope positif surtout, aussi chronotrope, dromotrope et bathmotrope positifs. Vasodilatation modérée.",
"Propofol":"Hypnotique et amnésiant, sans effet analgésique. Inotrope négatif et vasodilatateur.",
"Midazolam":"Hypnotique, amnésiant, anxiolytique et anticonvulsivant, sans effet analgésique.",
"Kétamine":"Hypnotique et analgésique. Effet sympathomimétique indirect : chronotrope positif et hausse de la PA.",
"Sufentanil":"Analgésique morphinique. Chronotrope négatif (bradycardie) et dépresseur respiratoire.",
"Rocuronium":"Curare non dépolarisant : antagoniste compétitif, donnant une myorelaxation.",
"Suxaméthonium":"Curare dépolarisant : agoniste, donnant des fasciculations puis une myorelaxation. Effet chronotrope négatif possible."
};
cours.forEach(c=>{
const nom=Object.keys(termes).find(n=>c.titre.startsWith(n));
if(nom)c.html=c.html.replace("<h3>Cinétique</h3>","<p><b>En termes médicaux :</b> "+termes[nom]+"</p><h3>Cinétique</h3>");
});
}
