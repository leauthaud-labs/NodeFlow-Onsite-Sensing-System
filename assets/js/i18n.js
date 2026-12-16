/*
   i18n.js - the site's English text, and the language menu.

   HOW IT WORKS
   static page text carries data-i18n="key". attributes carry
   data-i18n-attr="placeholder:key, aria-label:key". strings built
   in JavaScript call t("key").

   text that comes from the sensor spreadsheet (sensor names, measurement
   names, tooltips, setting labels, survey questions) goes through
   tData(), keyed on the stable identifier rather than on the English
   wording, so rewording a cell in Excel does not drop a translation.

   WHERE THE OTHER LANGUAGES LIVE
   in data/translations.xlsx, one column per language. tools/
   build_translations.py turns that sheet into assets/js/translations.js,
   which this file reads. do not edit translations.js by hand.

   anything without a translation falls back to the English here, so a
   half-translated language still shows a complete page. a language only
   appears in the menu once its column has at least one translation.
    */

(function (root) {
  "use strict";

  var LANG_KEY = "nodeflow_lang_v1";

  var EN = {
    /*  page chrome */
    "page.title": "NodeFlow On-site Sensing System Code Generator",
    "page.skip": "Skip to the form",
    "lang.label": "Language",
    "logo.alt":
      "NodeFlow logo: a water drop over a fan of soil layers with three sensor nodes",

    /*  summary box */
    "info.title": "Summary & Instructions",
    "info.p1":
      "This website allows you to configure the code which the NodeFlow On-site Sensing System uses to interpret and display sensor readings.",
    "info.p1b":
      "For each port on the Arduino board, you will select which sensor you are using, what variable you would like to see displayed, and how you would like to have this variable visualized. This website then generates your specified code, which you then upload to your hardware.",
    "info.guideIntro":
      "For complete instructions, from installing the Arduino software to reading the screen, please see the user guide.",
    "info.guideLink": "Open the user guide (PDF)",
    "info.guidePending": "The printable guide is being prepared.",
    "info.p2": "Videos on how to use the device are still to be added.",
    "info.p3":
      "To generate the code for your NodeFlow On-site device, you fill in one section for each port you plan to use (for example A1, A2, A3). In each section you choose three things: the sensor connected to that port, the measurement shown on the LCD screen, and how that measurement is shown. Each port can only have one sensor.",
    "info.addPorts":
      "Once you have filled in the section \u201cSensor-Arduino port connection specifications\u201d for one port, you will be able to configure other ports. You can configure up to five ports, changing either the sensor or the soil conditions in which they will live. To do so, click on \u201c+ Add another \u2018Sensor-Arduino port connection specifications\u2019\u201d and another section will appear. Do so until you have configured all your ports.",
    "info.research":
      "Please note that this service is part of an ongoing research project. Before you download, you will be asked for your name, email address and country, and to agree that the configuration you built may be recorded. The project team uses this to see which sensors and settings people actually use, so we know what to improve, and to reach you if there is a problem with a configuration you generated. It goes to a spreadsheet only the project team can open, and it is never sold or used for advertising.",
    "info.researchLink": "Read what is recorded and how to have it removed",
    "info.upload":
      "Once you download your code, you will be taken to a <a class=\"info-inline-link\" href=\"thank-you.html\">page with instructions on how to upload it onto your Arduino board</a>. For that step you will need your Arduino board, the <a class=\"info-inline-link\" href=\"https://www.arduino.cc/en/software\" target=\"_blank\" rel=\"noopener\">Arduino IDE application</a>, and a USB B to USB A cable, the square-ended kind that comes with most printers.",
    "info.offlineTitle": "Working offline?",
    "info.offline":
      "Once you have opened this page online once, your browser keeps a copy of it, so you can fill in the form and download your code with no connection. If you download while offline, the details you agreed to send are held in your browser and sent automatically the next time you are online.",
    "info.offline2":
      "Clearing your browser's cache or site data for this page removes that copy, along with your saved details and anything still waiting to be sent. If that happens, just open this page again while online to restore it.",

    /*  form */
    "form.requiredNote": "Fields marked * are required",
    "form.noscript":
      "This generator builds your Arduino file inside the browser, so it needs JavaScript switched on. Everything still happens on your own machine: turning JavaScript on does not send your work anywhere.",
    "form.blockTitle": "Sensor-Arduino port connection specifications",
    "form.remove": "Remove",
    "form.duplicate": "Duplicate",
    "form.duplicateTip":
      "Copy this sensor onto the next free port, keeping the measurement, the visualization and the parameter values.",
    "form.blockIntro":
      "For each sensor, select the items you want from the lists below. Leaving the default values will generate a default code that may not meet your requirements.",
    "form.pairCaption":
      "The sensor specified below will be plugged into the Arduino board port specified below.",
    "form.sensorType": "Sensor type",
    "form.port": "Port",
    "form.required": "Required.",
    "form.outputLabel":
      "For this sensor and this port, I want to see the variable specified below on my screen:",
    "form.vizLabel":
      "For this sensor and this port, I want this variable to appear as:",
    "form.partnerLabel": "Deep (partner) sensor port",
    "form.partnerHelp1": "Wetting front needs two sensors at different depths. This block is the",
    "form.partnerHelpShallow": "shallow",
    "form.partnerHelp2": "sensor. Add a second sensor block for the",
    "form.partnerHelpDeep": "deep",
    "form.partnerHelp3": "sensor, then choose its port here.",
    "form.paramsLabel":
      "The information listed below is necessary to configure your NodeFlow On-site. Please fill in each case to the best of your knowledge.",
    "form.calHintTitle": "Calibration values.",
    "form.calHint":
      "If you don't know these numbers yet: generate a code with the output \"Raw Sensor Value (ADC)\" for this sensor first, read the value shown with the probe held in open air, then with the probe submerged in water, and enter those two numbers here.",
    "form.parameter": "Parameter",
    "form.value": "Value",
    "form.units": "Units",
    "form.addBlock": "+ Add another \"Sensor-Arduino port connection specifications\"",
    "form.generate": "Generate the code for my NodeFlow On-site Sensing System",
    "form.generating": "Generating your code...",
    "form.costQuestion": "Do you want to estimate the cost of your system?",
    "form.costSoon": "Cost estimator, coming soon",
    "form.selectPort": "Select the port",
    "form.tempProbe": "soil temperature probe",
    "form.addSecondBlock": "Add a second sensor block first",
    "form.ready": "Ready when you are",
    "form.noAnalogPort": "No analog port available",

    /*  tooltips on the form itself */
    "tip.sensorType":
      "The sensors that can be used with the NodeFlow On-site Sensing System are listed in our written guidelines.",
    "tip.port":
      "The letter and number of the port are written on the left side of each port. The ports associated to the Arduino board are shown on the LCD screen.",
    "tip.output":
      "The sensor will send out a raw value that can be transformed into other variables that may be easier to understand and read on a regular basis. Please choose how you want to read your data.",
    "tip.viz":
      "You can display your variable in different ways. For example, you may want it to appear as a number, or a percentage, or a percentage bar. Please select.",
    "tip.params":
      "In the configuration you specified in the boxes above, we need to know the value of the parameters listed below. Default values are specified but they may not be suitable for your specific situation. Please refer to the guidelines to learn how to measure these values.",
    "tip.prefix": "Explanation:",

    /*  saved information */
    "saved.welcome": "Welcome back,",
    "saved.infoSaved": ". Your info is saved.",
    "saved.edit": "Edit my info",
    "saved.clear": "Clear",
    "saved.loadTitle": "Load a previous configuration",
    "saved.loadHelp":
      "Reloads the sensors, ports and values you used for that file so you can adjust them.",
    "saved.load": "Load",
    "saved.sensor": "sensor",
    "saved.sensors": "sensors",
    "saved.forgetConfig": "Forget this configuration",
    "saved.forgetName": "Forget this filename",
    "saved.confirmLoad":
      "Load the configuration saved as \"{name}\"? This replaces what is currently in the form.",
    "saved.confirmDelete":
      "Delete saved configuration \"{name}\"? This only removes it from your browser.",

    /*  download dialog */
    "dialog.title": "Before you download",
    "dialog.close": "Cancel and close this dialog",
    "dialog.cancel": "Cancel",
    "dialog.confirm": "Confirm + download",
    "dialog.generating": "Generating...",
    "dialog.consent1": "I have read the",
    "dialog.consentLink": "consent form (PDF, opens in a new tab)",
    "dialog.consent2":
      "and agree to my information being collected by NodeFlow for research purposes.",
    "dialog.option1": "Option 1: reuse a previous name",
    "dialog.option1Help":
      "Click to fill in the name below. Your browser will not overwrite the earlier download. It saves alongside it as name-2.ino, so delete the old one if you don't want both.",
    "dialog.lastUsed": "Last used:",
    "dialog.clickToUse": "Click to use",
    "dialog.or": "OR",
    "dialog.option2": "Option 2: make a new file",
    "dialog.option2Help": "Type a new name to create a separate file.",
    "dialog.filename": "Name of file to generate",
    "dialog.filenameOrPrevious": "Name of file to generate (new or selected from above)",
    "dialog.filenameHelp":
      "Letters, numbers, dashes and underscores. Anything else is removed.",
    "dialog.filenamePlaceholder": "e.g. apples_field2 (no spaces, no .ino)",
    "dialog.stamp":
      "Add a date and time to the filename so it never overwrites an earlier download",
    "dialog.comment": "Comment to include in the code (optional)",
    "dialog.commentPlaceholder": "e.g. Orchard block 2, installed June 2026",
    "dialog.submittingAs": "Submitting as",
    "dialog.notYou": "Not you?",
    "dialog.badEmail": "That does not look like an email address.",
    "dialog.badFilename":
      "Use letters or numbers in the name. Symbols on their own will not do.",

    /*  results */
    "result.downloaded": "The code has successfully downloaded as",
    "result.viewBelow": "You can visualize it below, or read",
    "result.whatNext": "what to do next",
    "result.preview": "Code preview",
    "result.copy": "Copy",
    "result.copied": "Copied!",

    /*  messages */
    "msg.duplicatePort":
      "Two sensor blocks are using port {port}. Each port can hold only one sensor, so give one of them a different port.",
    "msg.emptyRequired":
      "Some required values are still empty. The fields that need filling in are outlined in red.",
    "msg.samePort":
      "The soil temperature sensor and the Watermark cannot share the same port ({port}). Pick a different port for the temperature sensor.",
    "msg.tempPortTaken":
      "Port {port} is chosen for the soil temperature sensor, but another sensor block also uses {port}. One port can only read one sensor. Choose a different port for one of them.",
    "msg.needTempPort":
      "This sensor uses two probes. Choose the port your soil temperature sensor is plugged into.",
    "msg.needDeepSensor":
      "Wetting front and flow rate readings need a second, deeper sensor. Add another sensor block and choose its port as the deep partner.",
    "msg.blockLimit":
      "You have reached the limit of {n} sensor blocks. Remove one before adding another.",
    "msg.tooFast": "That was quick. Wait a few seconds before generating another file.",
    "msg.hourlyLimit":
      "You have generated {n} files in the last hour, which is the limit. Try again a little later, or get in touch if you genuinely need more.",
    "msg.generateFailed":
      "Something went wrong while generating your code. Please check your entries and try again.",
    "msg.tooLarge":
      "Your configuration is too large to record, so it was not sent. Your file downloaded normally.",
    "msg.portsDuplicate": "Port{s} {ports} used in more than one block. Each port must be unique.",
    "msg.portsFull":
      "All five analog ports (A1 to A5) are in use. This board reads up to five sensors, one per port. Sensors on a 200SS-VA3 adapter each still need their own port. For more sensors, use a second device.",
    "msg.offline":
      "You are offline. The form still works and your file will download. Research information is sent when you reconnect.",
    "msg.update": "A new version of this page is available.",
    "msg.refresh": "Refresh",


    /*  footer */
    "foot.privacy": "Privacy policy",
    "foot.terms": "Terms of use",
    "foot.consentForm": "Research consent form (PDF)",
    "foot.afterDownload": "After you download",
    "foot.generator": "Code generator",
    "foot.legal":
      "A research and outreach project of UC Agriculture and Natural Resources and UC Santa Cruz.",
    "foot.contactSoon": "Contact details coming soon.",
    "foot.contactLabel": "Contact us:",
    "foot.contactLab": "Leauthaud Lab website",
    "foot.copyright": "The NodeFlow project.",

    /*  privacy, terms, after-download and 404 pages  */
    "page.skipMain": "Skip to the main content",
    "page.logoHome": "NodeFlow On-site code generator, home",
    "page.subtitle": "NodeFlow On-site Sensing System Code Generator",
    "page.ucanrAlt": "University of California, Agriculture and Natural Resources",
    "page.ucscAlt": "University of California, Santa Cruz",
    "page.backToGenerator": "Back to the code generator",
    "foot.contactTeam": "The project team",
    "bar.offline":
      "You are offline. The form still works and your file will download. Research information is sent when you reconnect.",
    "terms.pageTitle": "Terms of Use | NodeFlow On-site Sensing System",
    "terms.h1": "Terms of use",
    "terms.updated": "Last updated: 29 August 2026",
    "terms.h2a": "What this site is",
    "terms.p1":
      "NodeFlow On-site is a free research and outreach tool from UC Agriculture and Natural Resources and UC Santa Cruz. It assembles Arduino source code from the choices you make in a form. Using it costs nothing, and there is no account to create.",
    "terms.h2b": "The code you download",
    "terms.p2":
      "The generated <code>.ino</code> file is yours. You may use, change, share and redistribute it freely, including on commercial farms and in commercial work. We ask, but do not require, that you keep the attribution comment at the top so other people can find the project.",
    "terms.h2c": "No warranty",
    "terms.p3":
      "The generator and the code it produces are provided as is, with no warranty of any kind, express or implied, including any warranty of merchantability or fitness for a particular purpose. Sensor calibration, wiring, soil variability and hardware faults all affect what the readings mean.",
    "terms.p4":
      "<strong>Irrigation decisions stay yours.</strong> Check the readings against your own knowledge of the field before you act on them. Do not treat a number on the display as a substitute for inspecting the soil. To the fullest extent the law allows, the project team and the universities are not liable for crop loss, water waste, equipment damage or any other loss arising from use of this tool or the code it produces.",
    "terms.h2d": "Electrical and site safety",
    "terms.p5":
      "You are responsible for wiring your own hardware safely, for the batteries and power supplies you use, and for anything you install in a field. Follow the manufacturer's documentation for the Arduino board, the LCD board, the Irrometer adapter and every sensor.",
    "terms.h2e": "Acceptable use",
    "terms.use1": "Do not try to overload, disrupt or probe the site or the submission endpoint.",
    "terms.use2":
      "Do not submit automated or bulk requests. The form is rate limited and abusive traffic is blocked.",
    "terms.use3": "Do not submit other people's personal information in the form fields.",
    "terms.use4":
      "Do not present the tool as your own or as endorsed by the universities without written permission.",
    "terms.h2f": "Research participation",
    "terms.p6":
      "Downloading a file records the form details described in the <a href=\"privacy.html\">privacy policy</a>, after you have read the consent form and ticked the box. Participation is voluntary; you can ask for your records to be deleted at any time.",
    "terms.h2g": "Availability",
    "terms.p7":
      "This is a research project, not a commercial service. The site may change or stop being available. Because it runs entirely in your browser, a copy you have already loaded keeps working offline, and a file you have already downloaded keeps working regardless.",
    "terms.h2h": "Third-party services",
    "terms.p8":
      "Pages are hosted on GitHub Pages. Form submissions are recorded through Google Apps Script into a Google Sheet. Both providers handle data under their own terms.",
    "terms.h2i": "Changes to these terms",
    "terms.p9":
      "We may update this page. The date at the top shows when it last changed. Continuing to use the site after a change means you accept the updated terms.",
    "terms.h2j": "Contact",
    "privacy.pageTitle": "Privacy Policy | NodeFlow On-site Sensing System",
    "privacy.h1": "Privacy policy",
    "privacy.updated": "Last updated: 29 August 2026",
    "privacy.h2a": "The short version",
    "privacy.p1":
      "This site builds your Arduino file inside your own browser. When you download a generated file, the details you typed into the form are also sent to a spreadsheet the project team keeps, so we can see how the system is being used and improve it. We do not sell that information and we do not use it for advertising.",
    "privacy.h2b": "What is collected when you download a file",
    "privacy.p2": "When you press <strong>Confirm and download</strong>, this is recorded:",
    "privacy.c1": "Your name",
    "privacy.c2": "Your email address",
    "privacy.c3": "Your country",
    "privacy.c4": "The file name you chose",
    "privacy.c5": "Any comment you asked to be written into the code",
    "privacy.c6":
      "The sensor configuration you generated: which sensors, which ports, which measurements, and the parameter values you entered",
    "privacy.c7": "The date and time of the download",
    "privacy.p3":
      "Nothing is sent while you fill in the form. It is sent at the moment you confirm the download, and only then. You see the consent form and tick the box before that happens.",
    "privacy.h2d": "What is never collected",
    "privacy.n1":
      "No advertising or tracking cookies, and no third-party trackers embedded in the page.",
    "privacy.n2":
      "No sensor readings from your device. The board is not connected to this website in any way, and the code it runs sends nothing back to us.",
    "privacy.n3": "No location data beyond the country you type in yourself.",
    "privacy.n4": "No payment details. Nothing on this site is for sale.",
    "privacy.h2e": "Why it is collected",
    "privacy.p5":
      "NodeFlow On-site is a research and outreach project. Knowing which sensors and settings people actually use tells us which parts of the system to improve, which defaults are wrong, and where the instructions are unclear. The email address lets us reach you if there is a problem with a configuration you generated, or a fix you should know about.",
    "privacy.h2f": "Where it is stored",
    "privacy.p6":
      "Submissions go to a Google Sheet reachable only by the project team, through a Google Apps Script endpoint. Google's handling of that data is covered by their own terms. The endpoint accepts the fields listed above and rejects anything larger or malformed.",
    "privacy.h2g": "How long it is kept",
    "privacy.p7":
      "Submissions are kept for as long as the project runs, because the point of them is to see how use changes over time. You can ask for yours to be removed at any point, and you do not need to give a reason.",
    "privacy.h2h": "Information kept in your browser",
    "privacy.p8":
      "So you do not retype it, your name, email and country are stored locally in your own browser, along with the configurations you have generated. This stays on your device. We cannot read it.",
    "privacy.p9":
      "Remove it at any time with <strong>Clear</strong> in the welcome banner on the generator page, or by clearing this site's data in your browser. Clearing site data also removes the offline copy of the page, which comes back the next time you open the site online.",
    "privacy.h2i": "Offline use",
    "privacy.p10":
      "If you generate a file while offline, the submission waits in your browser and is sent the next time you have a connection. Nothing leaves your device while you have no connection.",
    "privacy.h2j": "Requesting removal or a copy",
    "privacy.p11":
      "Ask us to delete, correct or send you the information tied to your email address, and we will. Use the contact address in the footer of this page.",
    "privacy.h2k": "Children",
    "privacy.p12":
      "This is a tool for agricultural and research use and is not directed at children.",
    "privacy.h2l": "Changes",
    "privacy.p13":
      "If what we collect changes, this page changes with it and the date at the top moves.",
    "next.pageTitle": "After You Download | NodeFlow On-site Sensing System",
    "next.h1": "Your file is downloaded",
    "next.lede":
      "Thank you. Your configuration choice helps us understand how the system is being used.",
    "next.lede2":
      "This page will walk you through the process of uploading this code onto your Arduino board. You will need a USB B to USB A cable, the square-ended kind that comes with most printers, to connect the board to your computer.",
    "next.s0h":
      "Download the Arduino IDE",
    "next.s0p":
      "If you do not have it already, <a href=\"https://www.arduino.cc/en/software\" target=\"_blank\" rel=\"noopener\">download the Arduino IDE application here</a> and install it. No additional software, packages or configuration are needed.",
    "next.s1h": "Open the file",
    "next.s1p":
      "Find the <code>.ino</code> file in your downloads folder and open it with the Arduino IDE. The Arduino IDE will ask to move this file into a new folder. Select yes or OK.",
    "next.s2h": "Choose the board and the port",
    "next.s2p":
      "Before you plug anything in, put the system together: attach the LCD screen to the Arduino board and connect your sensors to the ports you chose in the form. Then plug the Arduino into your computer with the USB cable. In the Arduino IDE software, set <strong>Tools &rsaquo; Board</strong> to <em>Arduino Uno</em>. On some versions of the Arduino IDE it sits one level deeper, under <strong>Tools &rsaquo; Board &rsaquo; Arduino AVR Boards &rsaquo; Arduino Uno</strong>. Then set <strong>Tools &rsaquo; Port</strong> to the port that appeared when you plugged the board in.",
    "next.s2p2":
      "If no port appeared, try a different USB cable, since many cables carry power but no data, and try the other USB ports on your computer. If you are unsure which port is the Arduino, open <strong>Tools &rsaquo; Port</strong> before plugging the board in and note which ports are listed. Then plug the board in: the new port that appears is the one to select. You can also do it the other way around: unplug the board and see which port disappears from the list.",
    "next.s3h": "Upload",
    "next.s3p":
      "Press the upload arrow. When the Arduino IDE says <em>Done uploading</em>, the display starts showing readings.",
    "next.s4h": "Read the screen",
    "next.s4p":
      "The top line of the Arduino screen shows the port number, the abbreviated sensor name and the value, like <code>A2 WM 34 kPa</code>. The bottom line shows the bar, state or warning you chose. Press the board's left and right buttons to step through your sensors. The backlight goes out after five minutes without a button press; any button wakes it.",
    "next.s4p2":
      "Some choices leave the bottom line blank, and that is normal. <em>Raw value</em>, <em>Transformed Raw Value (%)</em> and <em>Temperature</em> put everything on the top line. <em>No visualization</em> goes further: the sensor is still read, but nothing about it appears on the screen at all. If you want the bottom line used, choose a visualization that draws there, such as <em>Percentage bar</em> or one of the <em>State</em> options.",
    "next.s4p3":
      "To save battery, unplug the battery when you are not using the system. The backlight already turns off after five minutes without a button press, but the board keeps using power as long as the battery is connected.",
    "next.faqH": "If something looks wrong",
    "next.q1": "The screen is blank or shows blocks",
    "next.a1":
      "Near one corner of the LCD board there is a small blue box with a screw slot in the middle. That is the contrast dial. Turn it slowly with a small screwdriver until the text appears. A new board is often set to full contrast, which shows a row of solid blocks, or to none, which shows nothing at all.",
    "next.q2": "A port reads <code>No Sensor</code>",
    "next.a2":
      "Nothing is detected on that pin. Check the wiring at both ends. On a Watermark going through the 200SS-VA3 adapter: the adapter gives a reading about half a second after it is switched on, so there is no need to wait after plugging in. But if you connect or reconnect a sensor while the device is already on, the adapter only notices it at its next update, up to five minutes later. To check straight away, unplug the power and plug it back in.",
    "next.q3": "The percentage looks backwards",
    "next.a3":
      "Higher percentages always mean wetter soil, in every measurement except the raw reading, which reports the sensor faithfully. If a capacitive probe reads backwards, your air and water calibration values are probably swapped. Generate a file with the raw value as the measurement, note the reading in open air and in water, then put those two numbers back into the form.",
    "next.q4": "A battery warning appears",
    "next.a4":
      "When the 9&nbsp;V battery is running low, a low-battery warning appears on the bottom line of the screen. This warning only applies when the Arduino runs on a battery plugged into the barrel jack (the round power socket). On USB power, including a USB power bank, the warning is not meaningful and can be ignored.",
    "next.q5":
      "The calibration values in the form or the display values do not match my soil",
    "next.a5":
      "Sensor calibration values and soil-texture thresholds belong to your field, not to us. The values already filled in when you are asked for calibration values (for example, Air value) are defaults: they approximate a typical sensor and average soil conditions. It is better to measure these values with your own sensor. Change them in the form and generate the file again. It may take a few rounds of adjusting to get them right, and we recommend always checking the readings against your own knowledge of your field's soil water conditions. This tool helps you monitor your soil water status, but it cannot replace your own knowledge of your field and farm. One approach is to start with the simplest measurements, which need the fewest calibration values, and move on to the more complex calculations as you learn. The measurements are listed under the question “For this sensor and this port, I want to see the variable specified below on my screen:”, with the simplest ones, such as Raw Sensor Value, near the top.",
    "next.laterH": "Coming back later",
    "next.laterP":
      "Your configuration is saved in this browser. Open the generator again and load it from the list at the top of the form, adjust what changed, and download a new file. Nothing is overwritten: tick the date-stamp option if you want each download kept separately.",
    "next.again": "Generate another file",
    "nf404.pageTitle": "Page Not Found | NodeFlow On-site Sensing System",
    "nf404.h1": "That page is not here",
    "nf404.lede":
      "The address may have changed, or the link that brought you here may be out of date. Nothing is broken on your end.",
    "nf404.h2": "Where you probably meant to go",
    "nf404.l1":
      "<a href=\"index.html\">The code generator</a>: pick your sensors and download your code",
    "nf404.l2":
      "<a href=\"thank-you.html\">After you download</a>: getting the file onto the board",
    "nf404.l3":
      "<a href=\"privacy.html\">Privacy policy</a> and <a href=\"terms.html\">terms of use</a>",
    "nf404.p":
      "If a link on this site sent you here, we would like to fix it. Tell us which page you came from.",
    "nf404.back": "Back to the generator",
  };

  var PACK = root.NODEFLOW_TRANSLATIONS || { languages: [], strings: {} };

  /* english first, then every language that has something translated */
  var LANGUAGES = [{ code: "en", name: "English", htmlLang: "en" }].concat(
    (PACK.languages || []).filter(function (l) {
      var table = PACK.strings[l.code];
      return table && Object.keys(table).length > 0;
    }),
  );

  function known(code) {
    return LANGUAGES.some(function (l) {
      return l.code === code;
    });
  }

  var current = "en";

  /* english unless someone has picked another language on the menu. the
     browser's language is not used to switch automatically, because most
     translations are still waiting for review. */
  function detect() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved && known(saved)) return saved;
    } catch (_) {}
    return "en";
  }

  function lookup(key) {
    if (current !== "en") {
      var table = PACK.strings[current];
      if (table && table[key]) return table[key];
    }
    return undefined;
  }

  function t(key, vars) {
    var text = lookup(key);
    if (text === undefined) text = EN[key];
    if (text === undefined) return key;
    if (vars) {
      Object.keys(vars).forEach(function (name) {
        text = text.split("{" + name + "}").join(vars[name]);
      });
    }
    return text;
  }

  /*
   spreadsheet text. `fallback` is the English the sheet supplies, which is
     what shows when there is no translation yet. `sensor` picks the wording
     written for one sensor when sensors describe the same thing differently.
                */
  var DATA_KEYS = {
    sensors: "data.sensor.{k}.name",
    outputs: "data.output.{k}.name",
    outputTips: "data.output.{k}.tip",
    viz: "data.viz.{k}.name",
    vizTips: "data.viz.{k}.tip",
    params: "data.param.{k}.name",
    paramTips: "data.param.{k}.tip",
    choices: "data.param.{k}",
    survey: "data.survey.{k}.name",
    surveyPlaceholders: "data.survey.{k}.placeholder",
    ports: "data.port.{k}.tip",
  };

  function tData(group, key, fallback, sensor) {
    if (current === "en") return fallback;
    var shape = DATA_KEYS[group];
    if (!shape) return fallback;
    var base = shape.replace("{k}", String(key).trim());
    return (sensor && lookup(base + "@" + sensor)) || lookup(base) || fallback;
  }

  function apply(root) {
    var scope = root || document;

    scope.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });

    scope.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });

    scope.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr")
        .split(",")
        .forEach(function (pair) {
          var bits = pair.split(":");
          if (bits.length === 2) {
            el.setAttribute(bits[0].trim(), t(bits[1].trim()));
          }
        });
    });

    /* elements that belong to one language only, such as a note telling a
       spanish reader the guide is still in english. */
    scope.querySelectorAll("[data-i18n-lang]").forEach(function (el) {
      el.hidden = el.getAttribute("data-i18n-lang") !== current;
    });

    /* the html lang attribute matters beyond screen readers: it is how the
       browser picks japanese rather than chinese shapes for shared characters */
    var info = LANGUAGES.filter(function (l) {
      return l.code === current;
    })[0];
    document.documentElement.lang = (info && info.htmlLang) || current;
    /* every page but the generator names its own title key on <html> */
    var titleKey = document.documentElement.getAttribute("data-title-key") || "page.title";
    var title = t(titleKey);
    if (title !== titleKey) document.title = title;

    var menu = document.getElementById("lang-toggle");
    if (menu) {
      menu.value = current;
      menu.setAttribute("aria-label", t("lang.label"));
    }
  }

  function setLanguage(lang, rerender) {
    current = known(lang) ? lang : "en";
    try {
      localStorage.setItem(LANG_KEY, current);
    } catch (_) {}
    apply();
    if (rerender && typeof root.rebuildForLanguage === "function") {
      root.rebuildForLanguage();
    }
    /* text that site.js builds itself (contact line, offline and update
       bars) is not in the markup, so it listens for this and redraws. */
    try {
      document.dispatchEvent(new CustomEvent("nodeflow:language", { detail: current }));
    } catch (_) {}
  }

  /* the menu is added here rather than written into each page, so every
     page gets the same one. with only english available it stays out. */
  function initToggle() {
    if (LANGUAGES.length < 2 || document.getElementById("lang-toggle")) return;
    var menu = document.createElement("select");
    menu.id = "lang-toggle";
    menu.className = "lang-toggle";
    LANGUAGES.forEach(function (l) {
      var opt = document.createElement("option");
      opt.value = l.code;
      opt.lang = l.htmlLang || l.code;
      opt.textContent = l.name;
      menu.appendChild(opt);
    });
    menu.value = current;
    menu.setAttribute("aria-label", t("lang.label"));
    menu.addEventListener("change", function () {
      setLanguage(menu.value, true);
    });
    /* after the skip link, so that stays the first thing a keyboard reaches */
    var skip = document.querySelector(".skip-link");
    if (skip) skip.insertAdjacentElement("afterend", menu);
    else document.body.insertBefore(menu, document.body.firstChild);
  }

  current = detect();

  root.NodeFlowI18n = {
    t: t,
    tData: tData,
    apply: apply,
    init: function () {
      initToggle();
      apply();
    },
    get lang() {
      return current;
    },
    languages: LANGUAGES,
    setLanguage: setLanguage,
    /* read by tools/i18n_extract.js to fill the English column */
    english: EN,
  };

  /* short aliases for main.js */
  root.t = t;
  root.tData = tData;
})(typeof self !== "undefined" ? self : this);
