/*
 * "Who is" text in Portuguese, shown centred below the top menu labels, under the GoFundMe image
 * (sources/media/gofundme.jpg, above all the texts), with the slideshow of photos of Rita
 * (sources/media/rita.jpg and rita_2.jpg to rita_6.jpg) to its left and the video (sources/media/video.mp4)
 * to its right, when the site opens and when the first label is clicked (the second label shows the "what
 * is" text, sources/whatis/pt.js, in its place, without the slideshow and the video).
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
A Rita Morais tem 38 anos e é mãe de duas lindas meninas, que são o centro do seu coração. :-)\n
É doutorada em Psicologia e trabalha na área da investigação.
Ao longo da sua carreira, publicou vários artigos científicos (papers) que têm ajudado muitas pessoas.\n
Agora, é ela quem precisa de um pouco da vossa ajuda.
`;
