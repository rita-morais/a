/*
 * Rita App - page script.
 *
 * The "source" files are in the sources folder at the project root (next to this script).
 * Page language: the language saved in localStorage (chosen in the language pop-up or with the
 *   language icons of the top menu), or Portuguese.
 *   The page texts are loaded from sources/<folder>/<language>.js, with <language> "en", "fr", "es" or "pt".
 * Top menu: loads the labels from sources/labels/<language>.js (one label per line) and shows them in
 *   the menu. The first, second and fourth labels are links that show a text below the menu
 *   (#page-text), in place of the previous one: the first shows sources/whois/<language>.js ("who is"),
 *   the second sources/whatis/<language>.js ("what is") and the fourth sources/docs/<language>.js
 *   ("documents"); the third label stays plain text (see LABEL_TEXTS). The text starts hidden, until one
 *   of these labels is clicked. The lines of these texts that start with an asterisk (*) are notes, shown
 *   in smaller letters (NOTE_MARK).
 * Image of the root page (#page-image, sources/media/rita.jpg with Rita's name above it, set in
 *   index.html): shown below the menu, centred, when the site opens; it is hidden (with the name) when
 *   one of these labels shows its text in its place.
 * Home icon (#top-menu-home, set in index.html), between the language icons and the menu labels: goes
 *   back to the root page (the image of Rita, in place of the text, the video and the report) without
 *   reloading the page. Its name (tooltip and alt of its image) is shown in the page language
 *   (HOME_TEXTS).
 * Video (#page-video, sources/media/video.mkv, set in index.html): shown to the left of the text, only
 *   with the "who is" text (VIDEO_TEXT). Each time it appears it starts playing automatically, from the
 *   beginning and muted (browsers only let a video start by itself without sound; its controls turn the
 *   sound on); it is paused when it is hidden.
 * Report (sources/docs/relatorio_<language>.pdf, in the page language: the original report in Portuguese,
 *   relatorio_pt.pdf, or its translation into English, French or Spanish; see getReportUrl): only with the
 *   "documents" text (REPORT_TEXT), its preview (#page-preview, set in index.html: the PDF in the browser's
 *   PDF viewer, which has its own download button) is shown below the text; its PDF is only loaded when
 *   the preview is shown (the first time, and again if the page language changed). In browsers that
 *   cannot show PDF files in the page (CAN_SHOW_PDF), the download link of the report (#page-download, set
 *   in index.html) is shown in its place.
 * Language icons (#top-menu-languages), to the left of the menu labels: clicking one saves its language
 *   (like the button of the language pop-up) and shows the page texts in it. The icon of the current
 *   language is marked with aria-current="true" (styles.css draws a white ring around it).
 * Language pop-up (#language-dialog): shown when the site opens only if no language is saved in
 *   localStorage yet (if one is, the page opens in it without the pop-up, and the language can be
 *   changed with the language icons). It has a dropdown of the 4 languages, with the language spoken
 *   in the visitor's country selected at first, found out from their IP address (COUNTRY_SERVICES,
 *   COUNTRY_LANGUAGES); English if the country speaks none of the 4 languages or cannot be found out.
 *   Its label and button are shown in the language selected in the dropdown, and the button saves
 *   the chosen language in localStorage and shows the page texts in that language.
 * The background image (sources/media/background.jpg) is set in styles.css.
 *
 * The texts are .js files loaded with <script> tags, so the page works when index.html is opened
 * directly from disk (file://), where browsers block fetch() of local .txt files.
 */
(function () {
  'use strict';

  // Files are looked up relative to this script (like url() in the CSS), not to the page,
  // so it keeps working wherever index.html is placed.
  const SCRIPT_URL = (document.currentScript && document.currentScript.src) || document.baseURI;

  /** Folder with the source files: sources/ at the project root, next to this script. */
  const SOURCES_URL = new URL('sources/', SCRIPT_URL).href;

  /** id of the text shown below the menu in index.html; it starts hidden (hidden attribute). */
  const PAGE_TEXT_ID = 'page-text';

  /**
   * The lines of the texts (sources/<folder>/<language>.js) that start with this character are notes,
   * shown in smaller letters on their own line (see fillText), e.g. "* Relatório Original em Português"
   * below the "documents" text.
   */
  const NOTE_MARK = '*';

  /**
   * id of the image of the root page in index.html (a figure: sources/media/rita.jpg with Rita's name
   * above it): shown below the menu when the site opens, until a menu label shows its text in its place
   * (see showText); the home icon shows it again (see showRootPage).
   */
  const PAGE_IMAGE_ID = 'page-image';

  /** id of the home icon in index.html: a link of the top menu that goes back to the root page. */
  const HOME_LINK_ID = 'top-menu-home';

  /**
   * Name of the home icon (HOME_LINK_ID) in each page language: shown when the mouse is over it (title)
   * and read by screen readers (alt of its image). index.html has the Portuguese one.
   */
  const HOME_TEXTS = {
    en: 'Home',
    fr: 'Accueil',
    es: 'Inicio',
    pt: 'Página inicial',
  };

  /**
   * id of the video in index.html, to the left of the text (PAGE_TEXT_ID); it starts hidden (hidden
   * attribute) and is only shown with the text in VIDEO_TEXT.
   */
  const PAGE_VIDEO_ID = 'page-video';

  /** Text shown with the video (PAGE_VIDEO_ID) to its left: the "who is" text (see LABEL_TEXTS). */
  const VIDEO_TEXT = 'whois';

  /**
   * id of the download link of the report in index.html, below the text (PAGE_TEXT_ID); showReport points
   * it to the report in the page language (getReportUrl). It starts hidden (hidden attribute) and is only
   * shown with the text in REPORT_TEXT, in browsers that cannot show PDF files in the page (not
   * CAN_SHOW_PDF), in place of the preview.
   */
  const PAGE_DOWNLOAD_ID = 'page-download';

  /**
   * id of the preview of the report in index.html (an iframe), below the text (PAGE_TEXT_ID); showReport
   * loads in it the report in the page language (getReportUrl). It starts hidden (hidden attribute) and is
   * only shown with the text in REPORT_TEXT, if CAN_SHOW_PDF.
   */
  const PAGE_PREVIEW_ID = 'page-preview';

  /**
   * Added to the address of the report in the preview (PAGE_PREVIEW_ID): its pages are shown at 100% zoom
   * (their real size, centred), not enlarged to the width of the preview; the zoom can still be changed in
   * the PDF viewer.
   */
  const REPORT_PREVIEW_HASH = '#zoom=100';

  /**
   * Text shown with the report below it (its preview, PAGE_PREVIEW_ID, or, in browsers that cannot show
   * it, its download link, PAGE_DOWNLOAD_ID): the "documents" text (see LABEL_TEXTS).
   */
  const REPORT_TEXT = 'docs';

  /**
   * Whether the browser shows PDF files in the page (navigator.pdfViewerEnabled), so that the preview of
   * the report (PAGE_PREVIEW_ID) can be shown: not e.g. Chrome on Android, which can only download them
   * (there the download link, PAGE_DOWNLOAD_ID, is shown in its place). Older browsers do not tell
   * (undefined): the preview is shown.
   */
  const CAN_SHOW_PDF = navigator.pdfViewerEnabled !== false;

  /** Language of the page while no language is saved in localStorage (see LANGUAGE_STORAGE_KEY). */
  const DEFAULT_LANGUAGE = 'pt';

  /**
   * Texts shown by the menu labels, by the position of the label in sources/labels/<language>.js:
   * the first label shows sources/whois/<language>.js, the second sources/whatis/<language>.js and the
   * fourth sources/docs/<language>.js. These labels are links; the other labels (null: the third, "how to
   * help") stay plain text.
   */
  const LABEL_TEXTS = ['whois', 'whatis', null, 'docs'];

  /** Language of the page texts: "en", "fr", "es" or "pt" (see setPageLanguage). */
  let pageLanguage = DEFAULT_LANGUAGE;

  /**
   * Text chosen with the menu labels ("whois", "whatis" or "docs"), or null on the root page (no label
   * clicked yet, or the home icon clicked after it).
   */
  let currentText = null;

  /**
   * localStorage key where the chosen language (in the pop-up or with the language icons) is saved:
   * "en", "fr", "es" or "pt". If it has one of these when the site opens, the page is shown in that
   * language and the language pop-up is not shown.
   */
  const LANGUAGE_STORAGE_KEY = 'rita-app-language';

  /**
   * Texts of the language pop-up (label and button) in each language of the dropdown: the pop-up
   * is shown in the selected language, and changes when another language is selected.
   * In French, \u00a0 is the non-breaking space that goes before ":" (so ":" never starts a line).
   */
  const LANGUAGE_DIALOG_TEXTS = {
    en: { label: 'Choose the language you want to see the site in:', button: 'Save' },
    fr: { label: 'Choisissez la langue dans laquelle vous voulez voir le site\u00a0:', button: 'Enregistrer' },
    es: { label: 'Elija el idioma en el que quiere ver el sitio:', button: 'Guardar' },
    pt: { label: 'Escolha a língua em que quer ver o site:', button: 'Guardar' },
  };

  /**
   * Language preselected in the pop-up for visitors from a country where none of the other 3
   * languages is spoken, or whose country could not be found out.
   */
  const DEFAULT_DIALOG_LANGUAGE = 'en';

  /**
   * Countries where Portuguese, Spanish or French is spoken (ISO 3166-1 codes, as returned by the
   * COUNTRY_SERVICES): the pop-up preselects that language for visitors from those countries.
   * Visitors from any other country (including Canada and others where English is also spoken)
   * get DEFAULT_DIALOG_LANGUAGE (English).
   */
  const COUNTRY_LANGUAGES = {
    // Portugal, Brazil, Angola, Mozambique, Cape Verde, Guinea-Bissau, Sao Tome and Principe,
    // East Timor, Macau
    pt: ['PT', 'BR', 'AO', 'MZ', 'CV', 'GW', 'ST', 'TL', 'MO'],
    // Spain, Mexico, Central America, Cuba, Dominican Republic, Puerto Rico, South America,
    // Equatorial Guinea, Andorra
    es: ['ES', 'MX', 'GT', 'HN', 'SV', 'NI', 'CR', 'PA', 'CU', 'DO', 'PR', 'CO', 'VE', 'EC', 'PE',
      'BO', 'CL', 'AR', 'UY', 'PY', 'GQ', 'AD'],
    // France and its overseas territories, Belgium, Switzerland, Luxembourg, Monaco, Haiti,
    // French-speaking Africa, Madagascar, Mauritius and the Maghreb (where French is widely spoken)
    fr: ['FR', 'GP', 'MQ', 'GF', 'RE', 'YT', 'PM', 'BL', 'MF', 'NC', 'PF', 'WF', 'TF', 'BE', 'CH',
      'LU', 'MC', 'HT', 'SN', 'CI', 'ML', 'BF', 'NE', 'GN', 'BJ', 'TG', 'CM', 'GA', 'CG', 'CD', 'CF',
      'TD', 'DJ', 'KM', 'BI', 'MG', 'MU', 'MA', 'DZ', 'TN', 'MR'],
  };

  /**
   * Free services (no account needed) that tell the visitor's country from their IP address, tried
   * in this order: the second one only if the first does not answer. Both answer JSON with the
   * country code, e.g. {"country":"PT"}. Note: they receive the visitor's IP address.
   */
  const COUNTRY_SERVICES = ['https://api.country.is/', 'https://get.geojs.io/v1/ip/country.json'];

  /** Maximum time to wait for each country service, in milliseconds (then the next one is tried). */
  const COUNTRY_SERVICE_TIMEOUT = 1500;

  /**
   * Loads sources/<name>.js, which stores its text in window.RITA_TEXTS[name], and returns that text.
   * A text that is already loaded is returned at once, without loading its file again.
   */
  function loadText(name) {
    const loadedText = window.RITA_TEXTS && window.RITA_TEXTS[name];
    if (typeof loadedText === 'string') {
      return Promise.resolve(loadedText);
    }
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = new URL(name + '.js', SOURCES_URL).href;
      script.onload = () => {
        script.remove();
        const text = window.RITA_TEXTS && window.RITA_TEXTS[name];
        if (typeof text === 'string') {
          resolve(text);
        } else {
          reject(new Error('"' + script.src + '" did not define RITA_TEXTS["' + name + '"]'));
        }
      };
      script.onerror = () => {
        script.remove();
        reject(new Error('Could not load "' + script.src + '"'));
      };
      document.head.appendChild(script);
    });
  }

  /** Returns the non-empty lines of a text, without surrounding spaces. */
  function toLines(text) {
    return text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line !== '');
  }

  /**
   * Puts a text in an element, in place of its content, keeping its line breaks (shown by styles.css,
   * white-space: pre-line). Its lines that start with NOTE_MARK are notes: each one goes in a
   * <small class="page-note"> element (styles.css: smaller letters, on its own line).
   * Only text nodes and textContent (not innerHTML), so the file cannot inject HTML.
   */
  function fillText(element, text) {
    const fragment = document.createDocumentFragment();
    let lines = []; // lines of text since the previous note
    const appendLines = () => {
      if (lines.length > 0) {
        fragment.append(lines.join('\n'));
        lines = [];
      }
    };
    text.split(/\r?\n/).forEach((line) => {
      if (line.trimStart().startsWith(NOTE_MARK)) {
        appendLines();
        const note = document.createElement('small');
        note.className = 'page-note';
        note.textContent = line.trim();
        fragment.append(note);
      } else {
        lines.push(line);
      }
    });
    appendLines();
    element.replaceChildren(fragment);
  }

  /**
   * Shows the video (#page-video), to the left of the text, or hides it. Each time it appears it starts
   * playing automatically, from the beginning and muted (browsers only let a video start by itself
   * without sound; its controls turn the sound on). When it is hidden it is paused.
   */
  function showVideo(show) {
    const video = document.getElementById(PAGE_VIDEO_ID);
    if (show === !video.hidden) {
      return; // already shown (e.g. the language was changed) or already hidden: nothing to do
    }
    video.hidden = !show;
    if (!show) {
      video.pause();
      video.muted = true; // if the sound was turned on: muted again, so it can start by itself next time
      return;
    }
    video.currentTime = 0;
    video.play().catch((error) => {
      if (error.name !== 'AbortError') { // AbortError: hidden again before it started, not a problem
        console.error('Could not play the video "' + video.src + '".', error);
      }
    });
  }

  /**
   * Returns the address of the report in the given language: sources/docs/relatorio_<language>.pdf, the
   * original report in Portuguese (relatorio_pt.pdf) or its translation into English, French or Spanish
   * (relatorio_en.pdf, relatorio_fr.pdf, relatorio_es.pdf).
   */
  function getReportUrl(language) {
    return new URL('docs/relatorio_' + language + '.pdf', SOURCES_URL).href;
  }

  /**
   * Shows the report in the page language below the text, or hides it: its preview (#page-preview) in
   * browsers that show PDF files in the page (CAN_SHOW_PDF), otherwise its download link (#page-download)
   * in its place. The preview only loads its PDF when it is shown (not when the site opens), and loads it
   * again only if the page language changed since (the PDF of the new language).
   */
  function showReport(show) {
    const url = getReportUrl(pageLanguage);
    const preview = document.getElementById(PAGE_PREVIEW_ID);
    const showPreview = show && CAN_SHOW_PDF;
    if (showPreview && preview.src !== url + REPORT_PREVIEW_HASH) {
      preview.src = url + REPORT_PREVIEW_HASH;
    }
    preview.hidden = !showPreview;
    const download = document.getElementById(PAGE_DOWNLOAD_ID);
    const showDownload = show && !CAN_SHOW_PDF;
    if (showDownload) {
      download.href = url;
      download.hreflang = pageLanguage; // the language of the linked file
      // the file name, shown after the download icon (textContent, not innerHTML)
      download.querySelector('span').textContent = url.slice(url.lastIndexOf('/') + 1);
    }
    download.hidden = !showDownload;
  }

  /**
   * Shows a text below the menu (#page-text), in place of the previous text (or of the image of the root
   * page, which is hidden): "whois", "whatis" or "docs", from sources/<text>/<language>.js in the page
   * language. styles.css (.page-text) keeps its line breaks; its notes (lines that start with NOTE_MARK)
   * are shown in smaller letters (fillText).
   * The video is shown to its left only with the "who is" text (VIDEO_TEXT), and the report in the page
   * language (its preview, or its download link) below it only with the "documents" text (REPORT_TEXT).
   */
  function showText(text) {
    currentText = text;
    const name = text + '/' + pageLanguage;
    loadText(name)
      .then((content) => {
        if (name !== currentText + '/' + pageLanguage) {
          return; // another label or language was chosen while this text was loading
        }
        const element = document.getElementById(PAGE_TEXT_ID);
        fillText(element, content.trim()); // trim() drops the empty lines around the text
        document.getElementById(PAGE_IMAGE_ID).hidden = true; // the text takes the place of the image
        element.hidden = false;
        // in the same step as the text, so that they all appear together
        showVideo(text === VIDEO_TEXT);
        showReport(text === REPORT_TEXT);
      })
      .catch((error) => {
        console.error('Could not load the text "' + name + '".', error);
      });
  }

  /**
   * Goes back to the root page, as when the site opens: shows the image of Rita (#page-image) in place
   * of the text, the video and the report (its preview or its download link), which are hidden (the video
   * is paused). Used by the home icon.
   */
  function showRootPage() {
    currentText = null; // no text chosen: a text still loading is not shown, nor shown again with the language
    document.getElementById(PAGE_TEXT_ID).hidden = true;
    showVideo(false);
    showReport(false);
    document.getElementById(PAGE_IMAGE_ID).hidden = false;
  }

  /**
   * Creates a menu link with the given label that shows a text ("whois", "whatis" or "docs") when
   * clicked.
   */
  function createTextLink(label, text) {
    const link = document.createElement('a');
    link.href = '#' + PAGE_TEXT_ID; // a real link, so it can be focused and used with the keyboard (Enter)
    link.setAttribute('aria-controls', PAGE_TEXT_ID); // tells screen readers which element the link changes
    link.textContent = label; // textContent (not innerHTML), so the file cannot inject HTML
    link.addEventListener('click', (event) => {
      event.preventDefault(); // do not jump to the text nor change the page address
      showText(text);
    });
    return link;
  }

  /** Shows one menu item per label; the labels with a text in LABEL_TEXTS are links. */
  function showLabels(labels) {
    const list = document.getElementById('top-menu-labels');
    const fragment = document.createDocumentFragment();
    labels.forEach((label, index) => {
      const item = document.createElement('li');
      const text = LABEL_TEXTS[index];
      if (text) {
        item.appendChild(createTextLink(label, text));
      } else {
        item.textContent = label; // textContent (not innerHTML), so the file cannot inject HTML
      }
      fragment.appendChild(item);
    });
    list.replaceChildren(fragment);
  }

  /** Shows the menu labels in the given language (sources/labels/<language>.js). */
  function loadLabels(language) {
    loadText('labels/' + language)
      .then(toLines)
      .then((labels) => {
        if (language === pageLanguage) { // not if another language was chosen while they were loading
          showLabels(labels);
        }
      })
      .catch((error) => {
        console.error('Could not load the menu labels.', error);
      });
  }

  /**
   * Marks the icon of the given language, to the left of the menu labels, as the current one
   * (aria-current="true": screen readers say "current", and styles.css draws a white ring around it).
   */
  function markLanguageIcon(language) {
    document.querySelectorAll('#top-menu-languages button').forEach((button) => {
      if (button.dataset.language === language) {
        button.setAttribute('aria-current', 'true');
      } else {
        button.removeAttribute('aria-current');
      }
    });
  }

  /**
   * Shows the name of the home icon (title of the link and alt of its image) in the given language
   * (HOME_TEXTS).
   */
  function translateHomeLink(language) {
    const text = HOME_TEXTS[language];
    if (!text) {
      return; // no name in this language: keep the current one
    }
    const link = document.getElementById(HOME_LINK_ID);
    link.title = text;
    link.querySelector('img').alt = text;
  }

  /**
   * Shows the page in the given language ("en", "fr", "es" or "pt"): marks its icon in the top menu,
   * translates the name of the home icon, loads the menu labels and, if a label was clicked, the text
   * below the menu from their sources/<folder>/<language>.js files (with the "documents" text, the report
   * in that language too: see showText).
   */
  function setPageLanguage(language) {
    pageLanguage = language;
    document.documentElement.lang = language; // <html lang>: screen readers read the page in this language
    markLanguageIcon(language);
    translateHomeLink(language);
    loadLabels(language);
    if (currentText) {
      showText(currentText);
    }
  }

  /**
   * Returns the language saved in localStorage, or null if there is none
   * (or if the browser does not allow localStorage, e.g. when cookies are blocked).
   */
  function readSavedLanguage() {
    try {
      return window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    } catch (error) {
      console.error('Could not read the language from localStorage.', error);
      return null;
    }
  }

  /** Saves the language in localStorage. */
  function saveLanguage(language) {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch (error) {
      console.error('Could not save the language in localStorage.', error);
    }
  }

  /** Returns the language saved in localStorage if it is one of the dropdown options, otherwise null. */
  function getSavedLanguage() {
    const savedLanguage = readSavedLanguage();
    const options = Array.from(document.getElementById('language-select').options);
    return options.some((option) => option.value === savedLanguage) ? savedLanguage : null;
  }

  /**
   * Finds out the visitor's country from their IP address with the COUNTRY_SERVICES (the first one
   * that answers) and returns its code, e.g. "PT"; null if none answers (offline, blocked, slow...).
   */
  async function fetchCountry() {
    for (const url of COUNTRY_SERVICES) {
      try {
        const response = await fetch(url, { signal: AbortSignal.timeout(COUNTRY_SERVICE_TIMEOUT) });
        const country = response.ok ? (await response.json()).country : null;
        if (typeof country === 'string' && /^[A-Za-z]{2}$/.test(country)) {
          return country.toUpperCase();
        }
      } catch (error) {
        console.warn('Could not get the country from ' + url, error);
      }
    }
    return null;
  }

  /** Returns the language spoken in the given country (COUNTRY_LANGUAGES), or DEFAULT_DIALOG_LANGUAGE. */
  function getCountryLanguage(country) {
    const languages = Object.keys(COUNTRY_LANGUAGES);
    return languages.find((language) => COUNTRY_LANGUAGES[language].includes(country)) || DEFAULT_DIALOG_LANGUAGE;
  }

  /** Shows the label and the button of the language pop-up in the given language (LANGUAGE_DIALOG_TEXTS). */
  function translateLanguageDialog(language) {
    const texts = LANGUAGE_DIALOG_TEXTS[language];
    if (!texts) {
      return; // no texts for this language: keep the current ones
    }
    // lang attribute: screen readers read the texts with the pronunciation of that language
    document.getElementById('language-dialog').lang = language;
    document.getElementById('language-label').textContent = texts.label;
    document.getElementById('language-save').textContent = texts.button;
  }

  /**
   * Shows the language pop-up (#language-dialog in index.html), with the given language selected
   * and its label and button in that language. Its button saves the selected language, shows the
   * page texts in that language and closes the pop-up.
   */
  function showLanguageDialog(language) {
    const dialog = document.getElementById('language-dialog');
    const form = document.getElementById('language-form');
    const select = document.getElementById('language-select');
    select.value = language;
    translateLanguageDialog(select.value);
    // When another language is selected, the label and the button change to that language
    select.addEventListener('change', () => {
      translateLanguageDialog(select.value);
    });
    // The button submits the form: the chosen language is saved and the page texts are loaded in it;
    // then, as the form has method="dialog", the browser closes the pop-up.
    form.addEventListener('submit', () => {
      saveLanguage(select.value);
      if (select.value !== pageLanguage) {
        setPageLanguage(select.value);
      }
    });
    dialog.showModal(); // modal: the page behind cannot be used while the pop-up is open
  }

  /**
   * Makes the language icons to the left of the menu labels (#top-menu-languages in index.html) work:
   * clicking one saves its language (data-language), like the button of the language pop-up, and
   * shows the page texts in it.
   */
  function setUpLanguageIcons() {
    document.querySelectorAll('#top-menu-languages button').forEach((button) => {
      button.addEventListener('click', () => {
        const language = button.dataset.language;
        saveLanguage(language);
        if (language !== pageLanguage) {
          setPageLanguage(language);
        }
      });
    });
  }

  /**
   * Makes the home icon of the top menu (#top-menu-home in index.html) go back to the root page
   * (showRootPage) without reloading the page.
   */
  function setUpHomeLink() {
    document.getElementById(HOME_LINK_ID).addEventListener('click', (event) => {
      event.preventDefault(); // do not load index.html again: the root page is shown at once
      showRootPage();
    });
  }

  // If a language is saved in localStorage (chosen before in the pop-up or with the language icons),
  // the page opens in it and the pop-up is not shown.
  // Otherwise the page opens in Portuguese and the pop-up opens with the language of the visitor's
  // country selected (English if the country speaks none of the 4 languages or cannot be found out),
  // as soon as the country is known (usually a fraction of a second; at most about 3 s if the services
  // do not answer); but not if a language icon was clicked meanwhile, as that already saved a language.
  setUpLanguageIcons();
  setUpHomeLink();
  const savedLanguage = getSavedLanguage();
  setPageLanguage(savedLanguage || DEFAULT_LANGUAGE);
  if (!savedLanguage) {
    fetchCountry().then((country) => {
      if (!getSavedLanguage()) {
        showLanguageDialog(getCountryLanguage(country));
      }
    });
  }
})();
