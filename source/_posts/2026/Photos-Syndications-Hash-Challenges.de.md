---
hidden: true
isLocale: true
permalink: post/Photos-Syndications-Hash-Challenges/de
#-----------------------------------------------------
title: Fotos, Syndizierungen, Hash Challenges
subtitle: Ein wenig Geschichte zu den Fotos hier
date: 2026-12-01 18:58:07
photograph:
  file: 26-07-Potsdam-0167-D50.jpg
  name: St.Nikolai Dome I
  socialmedia: /static/images/social-media/Photos-Syndications-Hash-Challenges.jpg
categories:
  - Misc
tags:
  - Photography
  - Publishing
  - Syndication
related:
  - Mentions-United-3-2-1-go
  - Exploit-the-feedback-potential-with-syndication-links
  - Knowember-2026
bandcamp:
  artist: Sons of Arrakis
  album: Volume I|2739230125
  track: Omniscient Messiah|2403672688
---

Ich bin glaube ich momentan ein klein wenig besessen von meinen Fotos und investiere fast jede freie Minute in sie. Das sind bei mir mehr Aspekte als man vielleicht zunächst denkt. Nicht nur das ich die Bilder vom Sommerurlaub in Polen gerade erst fertig bearbeitet habe, sondern ich habe vor Jahren begonnen meine, diese Website Stück für Stück zur Präsentationsplattform meiner Fotos auszubauen und werkele ständig an neuen Features herum. Das Neueste ist [Fotovorschlag](/photos/fotovorschlag) und ich möchte mit diesem Post kurz innehalten, um zu rekapitulieren wie sich das mit den Fotos auf kiko.io alles entwickelt hat.

<!-- more -->

---

## Fotos

Es beginnt alles mit dem Foto selbst. Auf Reisen schleppe ich immer meine Nikon D500 mit mir herum und wenn ich sie mal nicht zur Hand habe, nehme ich das Smartphone, obwohl die Qualität dieser Bilder für meinen Geschmack immer zu wünschen übrig lässt. Wieder Zuhause landen die RAW-Bilder in einem eigenen Ordner mit Datum und Reiseziel auf einer großen, doppelt gesicherten Festplatte, von wo aus ich sie in Lightroom importiere und teils wochenlang bearbeite, eben bis ich zufrieden bin. Weißabgleich, Saturation, Kontrast, Vignette, vieles über Masken, Titel und nicht zu vergessen die Geo-Koordinaten. Über ein Sterne-System werden sie dann von mir bewertet und die 3er bis 5er als JPEG zur weiteren Verwendung exportiert.

Jahrelang habe ich meine Bilder ausschließlich auf Plattformen wie Flickr, 500px und anderen veröffentlicht, Fotoalben daraus gemacht oder auf Leinwand drucken lassen und verschenkt. Bis ich 2019 mein Blog für Tech-Themen gestartet habe und mir dachte: eines meiner eigenen Bilder als Header-Bild wäre doch nett. Das erste und zunächst einzige, namens [Sea Wall](/photos/$19-05-Israel-0228/), ist immer noch auf der [Startseite](/) zu sehen. Kurze Zeit später hatten jedoch alle Seiten ihr eigenes Header-Bild und ich habe begonnen jeden Post ebenfalls mit einem individuellen Foto zu versehen. Bei der Erstellung eines neuen Posts hat sich zu Anfang ein Script per Zufall eine Bilddatei aus einem Pool-Ordner geschnappt, umkopiert und die Referenz dazu im Markdown des Posts gespeichert.

Da ich allzu oft für bestimmte Posts bereits ein passendes Foto im Kopf hatte, habe ich irgendwann Einfluss auf den Zufallsalgorithmus genommen und verwende ihn heute nur noch selten. Dafür entstand eine eigene Seite unter [/photos](https://kiko.io/photos/), auf der nicht nur die bereits verwendeten Bilder aufgelistet werden, sondern auch die Pool-Fotos, zur bequemeren Auswahl des Header-Bilds für neue Posts, und jene mit dem Sonderstatus 'Reserved', von denen ich bereits weiß wo ich sie einsetzen möchte.

Nun stecken in jedem meiner Fotos eine Menge Informationen in Form von EXIF- und IPTC-Daten und ich dachte mir irgendwann es wäre zu schade diese ungenutzt zu lassen und außerdem wären ja einzelne Fotoseiten für die Bilder auch ganz schön. Also habe ich irgendwann das Hinzufügen neuer Pool-Fotos gescripted und lese dabei die Metadaten aus und lege sie für die weitere Verarbeitung neben dem Foto in einer JSON-Datei ab.

So sind in den Metadaten die Koordinaten des Fotos enthalten und ich habe die individuelle Fotoseite um eine interaktive, auf OpenStreetMap basierenden, Karte erweitert. Zudem inspirierte mich Nicolas mit seiner [Map of photo locations](https://nicolas-hoizey.photo/map/) dazu, etwas Ähnliches zu bauen: meine [/photos/map](https://kiko.io/photos/map), auf der die Standorte aller Fotos auf einer Weltkarte verzeichnet sind und zum Stöbern einladen.

---

## Syndizierung

Mit jedem neuen Skandal einer Internet-Plattform in den letzten Jahren wurde ich mehr in die Prinzipien des [IndieWeb](https://indieweb.org/) hineingezogen. Sollen die geld- und machtgierigen Bosse der Plattformen doch zum Teufel gehen. My website is my castle ... und ich setze mit meinen Inhalten konsequent auf [POSSE](https://indieweb.org/POSSE) (_**P**ublish on your **O**wn **S**ite, **S**yndicate **E**lsewhere_), so auch mit den Fotos. Alles was ich produziere wird zuerst auf kiko.io online gestellt und wenn ich Lust habe woanders mit Link aufs Original geteilt. Konsequent.

Nun hatte ich viele der Header- und Pool-Bilder in der Vergangenheit bereits irgendwo veröffentlicht und ich habe in den Meta-Dateien einen benutzerdefinierten Abschnitt eingeführt, um dort die bestehenden Links der [Inhaltssyndizierung](https://de.wikipedia.org/wiki/Content-Syndication) zu sammeln, auch wenn dort der notwendige Link zu meiner Fotoseite fehlte, den ich bei neuen Veröffentlichungen aber nun immer setze. Wo das nicht möglich war, habe ich die Plattform einfach verlassen. Grüße und ein herzliches FU u.a. an 500px.

Die Mechanik client-seitig über die Javascript-Lösung [Mentions United](https://github.com/kristofzerbe/Mentions-United) die Likes und Kommentare meiner Text-Posts, zum Beispiel auf Mastodon, auf meine Website zurückzuholen, habe ich dann auf meine Fotoseiten erweitert und dafür Plugins für [Pixelfed](https://github.com/kristofzerbe/Mentions-United#provider-pixelfed) und [Vernissage](https://github.com/kristofzerbe/Mentions-United#provider-vernissage) geschrieben. Jeder neue Syndizierung wird von mir manuell in die Linkliste der Metadatei eingetragen und taucht dann auf der Fotoseite mit den dazu eingesammelten Interaktionen auf.

Irgendwann stand ich allerdings vor dem Problem ein Foto veröffentlichen zu wollen, welches sich aber nicht unbedingt für ein Header-Bild eignete. Ich brauchte also neben den "Photos" und dem Pool eine neue Ecke für Bilder, aus denen ich Foto-Seiten generieren konnte, die aber nicht als Asset einem bestimmten Post zugeordnet und dort verwendet wurden. Wo hebt man Dinge auf, die man nicht ständig braucht? Klar, in einem **Schuppen** ([Shed](/photos/shed/)) ...

Vor drei Jahren habe dann damit begonnen spezielle Photo-Posts unter der Rubrik [New Photos](/series/new-photos) zu veröffentlichen, in denen ich die Bilder meiner verschiedenen Reisen und anderer Aktivitäten vorstelle und es gibt bereits sage und schreibe 35 Artikel dieser Art. Zudem treibe ich mich im Sommer mit meiner Kamera wahnsinnig gerne im Garten unseres Nachbarn herum, der ein begnadeter Gärtner ist, und mache daraus monatliche Fotoreportagen seiner wunderschönen Pflanzen unter der Artikelserie [Thomas Garden](/series/thomas-garden).

Stand heute habe ich 344 Fotos als Header-Bild in Verwendung, 311 liegen im Pool, 17 in Reserve und 821 in besagtem Schuppen. Weitere 1.413 Fotos sind als Asset-Bilder den den jeweiligen Posts zugeordnet. Über alle habe ich 1.796 Syndizierungen gemacht, wobei ich manche Bilder auf bis zu 6 verschiedenen Plattformen veröffentlicht habe.

---

## Hash Challenges

Die letzte Zahl steigt unter anderem deswegen kontinuierlich, weil ich im August 2026 die Hash Challenge #Fotovorschlag auf Mastodon entdeckt habe, wo ein Bot jeden Morgen um 08:00 Uhr das Thema des Tages ausgibt und die User dazu aufruft ein passendes Foto zu posten. Seit meiner ersten Teilnahme am 10. August 2026 musste ich nur 5 mal passen, weil ich tatsächlich nichts zum Thema gefunden habe, im Gegensatz zu den anderen 108 mal. Ich habe die Challenge inzwischen in meine Morgenroutine eingebaut und möchte bis Jahresende unter 10 Misses bleiben. Sportlich, aber machbar. Um den Überblick zu behalten, habe ich mir dafür eine eigene Seite gebaut: [/photos/fotovorschlag](https://kiko.io/photos/fotovorschlag/), auf der chronologisch alle Beiträge mit Datum gelistet sind.

---

Es macht Spaß meine beiden Leidenschaften auf diese Art und Weise zu kombinieren, auch wenn es einiges an "Arbeit" ist und ich mich momentan nach einem anderen Hoster umsehen muss, weil ich bald an die 1GB-Grenze von GitHub Pages stoße, wo kiko.io aktuell untergebracht ist. Aber solche Limits haben auch immer dazu geführt, dass ich das Speicher-Management und damit die Website selbst optimieren musste. In den letzten 3 Jahren sind meine Photo-Posts aber immer umfangreicher geworden und so ist es nunmehr Zeit, dass ich mir etwas mehr Platz verschaffe, auch um viel mehr alte Fotos, die aktuell nur auf irgendwelchen Festplatten herumliegen uns Licht der Öffentlichkeit zu zerren.

