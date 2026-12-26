/*
 * "What is" text in Portuguese (what a glioblastoma is), shown centred below the top menu labels, under
 * the GoFundMe image (sources/media/gofundme.jpg, above all the texts), when the second label is clicked,
 * in place of the "who is" text (sources/whois/pt.js).
 * Write the text between the two backticks (`); the line breaks are kept.
 * Do not use the backtick character (`) inside the text.
 * A line that starts with an asterisk (*) is a note, shown in smaller letters.
 * Translations in this folder: en.js (English), fr.js (French) and es.js (Spanish); when the text
 * changes here, change it there too.
 *
 * This is a .js file (not .txt) because browsers block reading .txt files from a page
 * opened directly from disk (file://), but they do load .js files.
 */
window.RITA_TEXTS = window.RITA_TEXTS || {};
window.RITA_TEXTS['whatis/pt'] = `
O glioblastoma é um tipo de tumor maligno que se desenvolve no cérebro.
É considerado um dos tumores cerebrais mais agressivos e graves em adultos.
O glioblastoma é um tumor que nasce a partir de células do sistema nervoso chamadas células da glia,
que têm como função apoiar e proteger os neurónios.

É um tumor que:

- Cresce rapidamente.
- Pode infiltrar-se no tecido cerebral saudável.
- Nem sempre tem limites bem definidos.
- Pode afetar funções como a fala, a memória, os movimentos, a visão e o comportamento.

Quais são os sintomas?
Os sintomas variam consoante a localização do tumor no cérebro. Os mais frequentes incluem:

- Dores de cabeça persistentes ou progressivas.
- Náuseas e vómitos.
- Convulsões (epilepsia).
- Alterações da memória e da concentração.
- Dificuldade em falar ou compreender.
- Perda de força num braço ou numa perna.
- Alterações da personalidade ou do comportamento.
- Problemas de equilíbrio e coordenação.

Como é diagnosticado? Normalmente, através de:

1 - Ressonância magnética cerebral: permite visualizar o tumor e perceber a sua localização e dimensão.
2 - Biópsia ou cirurgia: permite recolher tecido tumoral.
3 - Análise anatomopatológica e molecular: confirma o diagnóstico e identifica 
características importantes do tumor, como alterações no gene IDH e no promotor MGMT.
`;
