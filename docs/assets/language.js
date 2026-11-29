/* Sprachwahl: beim Einstieg über die Startseite die Sprache des Browsers zeigen.
   Merkt sich nur im eigenen Browser: die selbst gewählte Sprache (localStorage) und dass in diesem Tab schon
   eine Seite offen war (sessionStorage). Keine Cookies, keine Anfragen, nichts wird übertragen. */
(function () {
  "use strict";
  var CHOICE = "inboxvault.language", VISITED = "inboxvault.visited";

  function read(store, key) {
    try { return window[store].getItem(key); } catch (e) { return null; }
  }
  function write(store, key, value) {
    try { window[store].setItem(key, value); return window[store].getItem(key) === value; } catch (e) { return false; }
  }
  /* Eigene Wahl, sonst die erste Sprache des Browsers, die es hier gibt, sonst Englisch. */
  function preferred() {
    var choice = read("localStorage", CHOICE);
    if (choice === "de" || choice === "en") return choice;
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < list.length; i++) {
      var base = String(list[i]).toLowerCase().split(/[-_]/)[0];
      if (base === "de" || base === "en") return base;
    }
    return "en";
  }

  var english = document.documentElement.getAttribute("data-english-home");
  var visited = read("sessionStorage", VISITED) !== null;
  /* Lässt sich das nicht merken, wird nie umgeleitet – sonst käme man nicht mehr auf die deutsche Seite. */
  var remembered = write("sessionStorage", VISITED, "1");
  var robot = /bot|crawl|spider|slurp/i.test(navigator.userAgent);
  if (english && remembered && !visited && !robot && !location.hash && preferred() === "en") {
    location.replace(english + location.search);
    return;
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest ? event.target.closest("a[data-language]") : null;
    if (link) write("localStorage", CHOICE, link.getAttribute("data-language"));
  });
})();
