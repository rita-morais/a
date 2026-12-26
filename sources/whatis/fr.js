/*
 * "What is" text in French (what a glioblastoma is; translation of pt.js, in this folder), shown
 * centred below the top menu labels, under the GoFundMe image (sources/media/gofundme.jpg, above all the
 * texts), when the second label is clicked, in place of the "who is" text. Write the text between the
 * two backticks (`); the line breaks are kept.
 * Do not use the backtick character (`) inside the text.
 * A line that starts with an asterisk (*) is a note, shown in smaller letters.
 *
 * This is a .js file (not .txt) because browsers block reading .txt files from a page
 * opened directly from disk (file://), but they do load .js files.
 */
window.RITA_TEXTS = window.RITA_TEXTS || {};
window.RITA_TEXTS['whatis/fr'] = `
Le glioblastome est un type de tumeur maligne qui se développe dans le cerveau.
Il est considéré comme l'une des tumeurs cérébrales les plus agressives et les plus graves chez l'adulte.
Le glioblastome est une tumeur qui naît à partir de cellules du système nerveux appelées cellules gliales,
dont la fonction est de soutenir et de protéger les neurones.

C'est une tumeur qui :

- Croît rapidement.
- Peut s'infiltrer dans le tissu cérébral sain.
- N'a pas toujours de limites bien définies.
- Peut affecter des fonctions comme la parole, la mémoire, les mouvements, la vision et le comportement.

Quels sont les symptômes ?
Les symptômes varient selon la localisation de la tumeur dans le cerveau. Les plus fréquents sont :

- Maux de tête persistants ou progressifs.
- Nausées et vomissements.
- Convulsions (épilepsie).
- Troubles de la mémoire et de la concentration.
- Difficulté à parler ou à comprendre.
- Perte de force dans un bras ou une jambe.
- Changements de personnalité ou de comportement.
- Troubles de l'équilibre et de la coordination.

Comment est-il diagnostiqué ? En général, grâce à :

1 - IRM cérébrale (imagerie par résonance magnétique) : permet de visualiser la tumeur et de connaître sa localisation et sa taille.
2 - Biopsie ou chirurgie : permet de prélever du tissu tumoral.
3 - Analyse anatomopathologique et moléculaire : confirme le diagnostic et identifie
des caractéristiques importantes de la tumeur, comme des altérations du gène IDH et du promoteur MGMT.
`;
