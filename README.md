# Wycieczki – organizer i kosztorys

Aplikacja bez budowania: wrzucasz pliki do repozytorium i działa na GitHub Pages.

- **Opcje i szacunek**: kandydaci (np. trzy loty) w jednej grupie, wybrana opcja liczy się do szacunku, historia ceny.
- **Koszty**: wiele walut z kursem NBP, statusy płatności, zaliczki, kwoty „za osobę / noc / dzień”.
- **Rezerwacje**: nazwa, gdzie zarezerwowane, numer, link, adres, godziny, termin bezpłatnej anulacji.
- **Planowanie**: zakładka Info, plan dni, checklista, rozliczenie między osobami.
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

## Prywatność

- Token i hasło są zapisane tylko w przeglądarce.
- Bez szyfrowania gist jest czytelny dla każdego, kto zna jego adres. Z szyfrowaniem w giście jest tylko zaszyfrowany blok.
- Hasła szyfrowania nie da się odzyskać. Kopie danych zostają na urządzeniach i w „Pobierz kopię .json”.
