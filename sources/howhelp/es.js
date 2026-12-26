/*
 * "How to help" text in Spanish (the vaccine and the crowdfunding campaign to pay for it; translation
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
window.RITA_TEXTS['howhelp/es'] = `
El hermano de Rita está organizando esta campaña.\n
La vacuna para este tipo de tumor cuesta alrededor de 100\u00a0000 euros.
Es una vacuna prometedora en comparación con otros tratamientos disponibles.
Solo existe en Alemania y no está financiada por el sistema de salud portugués.\n
Estamos haciendo un crowdfunding para recaudar los fondos necesarios.
Si 100\u00a0000 personas donan un euro, o si 10\u00a0000 donan 10 euros, conseguiremos alcanzar el objetivo.
Quizás esta campaña llegue a algún millonario que quiera ayudar. :-D\n
Gracias de antemano.
`;
