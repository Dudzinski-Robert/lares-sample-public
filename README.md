# lares-sample-public

Ta sama aplikacja co `lares-sample-web`, ale **bez `Dockerfile`** — Lares buduje ją Railpackiem (quickstart 001, scenariusz 2, krok 6; D-107).

- `GET /` zwraca wersję z pliku `VERSION`,
- `GET /healthz` zwraca `200 ok`,
- słucha na `0.0.0.0:3000` (Railpack ustawia `PORT`; serwer go nie używa, bo test zakłada 3000).
