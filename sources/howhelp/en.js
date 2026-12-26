/*
 * "How to help" text in English (the vaccine and the crowdfunding campaign to pay for it; translation
 * of pt.js, in this folder), shown centred below the top menu labels, under the GoFundMe image
 * (sources/media/gofundme.jpg, above all the texts), when the third label is clicked, in place of the
 * other texts. Write the text between the two backticks (`); the line breaks are kept.
 * Do not use the backtick character (`) inside the text.
 * A line that starts with an asterisk (*) is a note, shown in smaller letters.
 * \n at the end of a line (as in pt.js) adds an empty line after it, between two paragraphs.
 *
 * This is a .js file (not .txt) because browsers block reading .txt files from a page
 * opened directly from disk (file://), but they do load .js files.
 */
window.RITA_TEXTS = window.RITA_TEXTS || {};
window.RITA_TEXTS['howhelp/en'] = `
Rita's brother is organising this campaign.\n
The vaccine for this type of tumour costs around 100,000 euros.
It is a promising vaccine when compared with other available treatments.
It is only available in Germany and is not funded by the Portuguese health system.\n
We are running a crowdfunding campaign to raise the necessary funds.
If 100,000 people give one euro, or if 10,000 give 10 euros, we will reach our goal.
Maybe this campaign will reach a millionaire who wants to help. :-D\n
Thank you in advance.
`;
