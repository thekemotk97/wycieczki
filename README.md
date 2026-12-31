# Zwiedzajka – planer i kosztorys wyjazdów

Aplikacja bez budowania: wrzucasz pliki do repozytorium i działa na GitHub Pages.

- **Opcje i szacunek**: kandydaci (np. trzy loty) w jednej grupie, wybrana opcja liczy się do szacunku, historia ceny.
- **Koszty**: wiele walut z kursem NBP, statusy płatności, zaliczki, kwoty „za osobę / noc / dzień”.
- **Rezerwacje**: nazwa, gdzie zarezerwowane, numer, link, adres, godziny, termin bezpłatnej anulacji.
- **Planowanie**: zakładka Info, plan dni, checklista z podziałem na osoby, rozliczenie między osobami.
- **Ekran „Dziś”**: w trakcie wyjazdu aplikacja otwiera się na bieżącym dniu (plan, nocleg z nawigacją, rezerwacje, dokumenty, wydatki, przelicznik).
- **Wklejanie potwierdzeń**: tekst maila z rezerwacją zamienia się w wypełniony formularz (analiza lokalna, nic nie jest wysyłane).
- **Import z Tripomatic**: plan z eksportu PDF (albo KML/GPX) trafia do planu dni – z godzinami, opisami, hotelami, przejazdami, linkami do map i stron atrakcji, statusami rezerwacji i linkiem do planu w Tripomatic. Ponowny import aktualizuje plan.
- **Udostępnianie na Androidzie**: po zainstalowaniu aplikacji można udostępnić do niej PDF z Tripomatic, zdjęcie biletu albo treść maila z rezerwacją.
- **Zadania przed wyjazdem**: typowe sprawy z terminami liczonymi od daty wyjazdu i lotów, widoczne na stronie głównej i w kalendarzu.
- **Dokumenty**: zdjęcia i PDF-y biletów przy rezerwacjach, dostępne offline. Opcjonalnie synchronizowane przez prywatne repozytorium GitHub, szyfrowane na urządzeniu (AES-256, osobny klucz dla każdego pliku).
- **Bagaż**: limity i dopłaty przy lotach, przypomnienie w zakładce Pakowanie.
- **Szablony kosztów**: typowe pozycje (jedzenie za osobę dziennie, ubezpieczenie…) dodawane jednym kliknięciem.
- **Podgląd dla innych**: link tylko do odczytu, bez kosztów i numerów rezerwacji, aktualizowany na żywo.
- **Narzędzia**: porównanie wyjazdów, statystyki, przelicznik walut, eksport do kalendarza (.ics) i .xlsx.
- **Synchronizacja**: przez sekretnego GitHub Gista, opcjonalnie szyfrowana hasłem (AES-256).

## Pliki

| Plik | Po co |
|---|---|
| `index.html` | cała aplikacja |
| `sw.js` | działanie offline |
| `manifest.webmanifest`, `icon-192.png`, `icon-512.png` | instalacja na telefonie jako aplikacja |

## Uruchomienie na GitHub Pages

1. Utwórz repozytorium i wrzuć do niego wszystkie pliki.
2. Settings → Pages → Source: *Deploy from a branch*, gałąź `main`, folder `/ (root)`.
3. Aplikacja będzie pod adresem `https://<login>.github.io/<repo>/`.
4. Na telefonie: Chrome → menu → „Zainstaluj aplikację” albo Safari → Udostępnij → „Do ekranu początkowego”.

## Synchronizacja

1. Utwórz token: GitHub → Settings → Developer settings → Personal access tokens (classic), uprawnienie tylko `gist`.
2. W aplikacji: Ustawienia → wklej token → Połącz.
3. Opcjonalnie: Ustawienia → Szyfrowanie → ustaw hasło.
4. Na drugim urządzeniu wklej „kod dla rodziny”, a potem hasło szyfrowania (jeśli włączone).

- **Plan dni**: edycja punktów (nazwa, godzina, czas zwiedzania, notatka), przenoszenie między dniami i zmiana kolejności, rodzaj wizyty (w środku / z zewnątrz / po drodze), kopiowanie listy miejsc dnia.
- **Godziny otwarcia**: z PDF Tripomatic oraz aktualne z OpenStreetMap, z ostrzeżeniem, gdy miejsce może być zamknięte w zaplanowanym czasie.
- **Ekran „Dziś”**: karta „Następny punkt” z nawigacją i odhaczaniem zwiedzonych miejsc.
- **Bezpieczeństwo danych**: „Cofnij” po usunięciu, przywracanie wcześniejszych wersji z historii gista, przypomnienie o wygasającym tokenie.
- **Offline**: przycisk „Przygotuj na offline” (dokumenty, kursy, mapy okolic miejsc, trasy piesze).
- **Pogoda i zachód słońca** przy dniach planu i na ekranie „Dziś”, **drukowanie planu** (także zapis do PDF).
- **Moje dokumenty**: dowody, paszporty, ubezpieczenia i inne dokumenty wspólne dla wszystkich wyjazdów, dostępne ze strony głównej i z zakładki Info. Zakładka Info grupuje rezerwacje (loty i transport, noclegi, atrakcje, dokumenty wyjazdu, inne) i pozwala ręcznie dodać wpis spoza kosztów, z wyborem kategorii i plikami.
- **Porównanie kierunków** na stronie głównej: szacunkowe ceny lotów, noclegów i reszty dla kilku miejsc (z dokładnymi datami, godzinami lotów tam i z powrotem, czasem spędzonym na miejscu, linkami do ofert i nazwami hoteli), ranking od najtańszego na osobę i „Zaplanuj” jednym kliknięciem.
- **Czytelność**: zwarte wiersze planu (szczegóły po dotknięciu), zwijane dni z paskiem dni, karta „Do ogarnięcia”, menu „⋯ Więcej” na rzadziej używane akcje, dolny pasek nawigacji na telefonie.
- **Wyszukiwarka** w wyjeździe, **plan a rzeczywistość** w podsumowaniu, **udostępnianie rozliczenia**.

## Dokumenty w chmurze (opcjonalnie)

1. Utwórz prywatne repozytorium, np. `zwiedzajka-dokumenty`.
2. Utwórz token fine-grained z dostępem tylko do tego repozytorium i uprawnieniem *Contents: Read and write*.
3. W aplikacji: Ustawienia → Dokumenty w chmurze → wklej token i nazwę repozytorium.

## Prywatność

- Token i hasło są zapisane tylko w przeglądarce.
- Bez szyfrowania gist jest czytelny dla każdego, kto zna jego adres. Z szyfrowaniem w giście jest tylko zaszyfrowany blok.
- Link podglądu prowadzi do osobnego gista zaszyfrowanego kluczem, który jest tylko w samym linku (po znaku #, nie trafia do serwera). Wyłączenie linku usuwa tego gista.
- Hasła szyfrowania nie da się odzyskać. Kopie danych zostają na urządzeniach i w „Pobierz kopię .json”.


## Bezpieczeństwo

Strona ma politykę bezpieczeństwa treści (Content-Security-Policy), która pozwala uruchamiać tylko kod aplikacji i bibliotek z cdnjs/jsDelivr oraz łączyć się wyłącznie z potrzebnymi usługami. Jeśli kiedyś zmienisz kod w `index.html`, trzeba przeliczyć skrót (`sha256`) skryptu w tym nagłówku, inaczej przeglądarka zablokuje aplikację.

## Autor i prawa autorskie

Autor: **Tomasz Krępa**

© 2026 Tomasz Krępa. Wszelkie prawa zastrzeżone. Kopiowanie, rozpowszechnianie i wykorzystywanie kodu lub jego części bez zgody autora jest zabronione. Szczegóły w pliku `LICENSE.txt`.

Aplikacja korzysta z zewnętrznych usług i bibliotek na ich własnych licencjach: mapy i wyszukiwanie miejsc © współtwórcy OpenStreetMap (ODbL), trasy piesze – FOSSGIS/OSRM, pogoda – Open-Meteo (CC BY 4.0), kursy walut – NBP, biblioteki Leaflet (BSD-2), PDF.js (Apache 2.0), SheetJS (Apache 2.0).
