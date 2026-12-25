/*
 * "Who is" text in Portuguese, shown centred 50px below the top menu labels, with the video
 * (sources/media/video.mkv) to its left, when the first label is clicked (the second label shows the
 * "what is" text, sources/whatis/pt.js, in its place, without the video).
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
window.RITA_TEXTS['whois/pt'] = `
Olá! Eu sou a Rita Margarida de Jesus Morais.
Sou psicóloga investigadora, profissão que exerci deste o meu doutoramento.
Aqui fica a minha bio.
`;
