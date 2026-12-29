# Wycieczki – organizer i kosztorys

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

## Dokumenty w chmurze (opcjonalnie)

1. Utwórz prywatne repozytorium, np. `wycieczki-dokumenty`.
2. Utwórz token fine-grained z dostępem tylko do tego repozytorium i uprawnieniem *Contents: Read and write*.
3. W aplikacji: Ustawienia → Dokumenty w chmurze → wklej token i nazwę repozytorium.

## Prywatność

- Token i hasło są zapisane tylko w przeglądarce.
- Bez szyfrowania gist jest czytelny dla każdego, kto zna jego adres. Z szyfrowaniem w giście jest tylko zaszyfrowany blok.
- Link podglądu prowadzi do osobnego gista zaszyfrowanego kluczem, który jest tylko w samym linku (po znaku #, nie trafia do serwera). Wyłączenie linku usuwa tego gista.
- Hasła szyfrowania nie da się odzyskać. Kopie danych zostają na urządzeniach i w „Pobierz kopię .json”.
