/*
 * "How to help" text in French (the vaccine and the crowdfunding campaign to pay for it; translation
 * of pt.js, in this folder), shown centred below the top menu labels, under the GoFundMe image
 * (sources/media/gofundme.jpg, above all the texts), when the third label is clicked, in place of the
 * other texts. Write the text between the two backticks (`); the line breaks are kept.
 * Do not use the backtick character (`) inside the text.
 * A line that starts with an asterisk (*) is a note, shown in smaller letters.
 * \u00a0 is a non-breaking space: it separates the thousands of the numbers (100\u00a0000 is shown as
 * "100 000"), so that a number is never split across two lines.
 * \n at the end of a line (as in pt.js) adds an empty line after it, between two paragraphs.
 *
 * This is a .js file (not .txt) because browsers block reading .txt files from a page
 * opened directly from disk (file://), but they do load .js files.
 */
window.RITA_TEXTS = window.RITA_TEXTS || {};
window.RITA_TEXTS['howhelp/fr'] = `
Le frère de Rita organise cette campagne.\n
Le vaccin contre ce type de tumeur coûte environ 100\u00a0000 euros.
C'est un vaccin prometteur par rapport aux autres traitements disponibles.
Il n'existe qu'en Allemagne et n'est pas pris en charge par le système de santé portugais.\n
Nous menons une campagne de financement participatif pour réunir les fonds nécessaires.
Si 100\u00a0000 personnes donnent un euro, ou si 10\u00a0000 donnent 10 euros, nous atteindrons notre objectif.
Peut-être que cette campagne arrivera jusqu'à un millionnaire qui voudra nous aider. :-D\n
Merci d'avance.
`;
