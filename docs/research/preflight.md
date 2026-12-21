# Preflight tadqiqoti — 2026-12-21

- [GitHub Actions permissions](https://docs.github.com/en/rest/actions/permissions#get-github-actions-permissions-for-a-repository) va [Secrets](https://docs.github.com/en/rest/actions/secrets): `gh repo view` ADMIN qaytardi; `git push --dry-run` muvaffaqiyatli. `gh secret list` va Actions permissions GET `HTTP 403: Resource not accessible by integration` qaytardi. Repo huquqi integratsiya tokeni huquqini isbotlamaydi. Workflow yozish tekshirilmagan.
- Google Drive: papkalar va eski jurnal o'qildi; CI identifikatori sozlanganligi tasdiqlanmadi.
- Sandbox Linux x86_64; Node v22.22.3, Python 3.11.2. `rustc`, `cargo`, `java`, `adb`, `xcodebuild` PATHda yo'q. Bu bosqich native build bajarmaydi. Zaxira: mos GitHub runner va fizik telefonlar.

## Dastlabki nomzodlar, dependency tanlanmagan

GitHub API snapshoti; issue soniga ochiq PR ham kirishi mumkin. Har modul oldidan hujjat, litsenziya matni, reliz/tag, tegishli ochiq issue va platforma mosligi alohida ko'rib chiqiladi.

| Repo | GitHub latest release | SPDX | Ochiq issue/PR |
|---|---|---|---|
| [rustypipe](https://github.com/TeamPiped/rustypipe) | API 404; tag/paket versiyasi aniqlanmagan | GPL-3.0 | 25 |
| [shazamio-core](https://github.com/shazamio/shazamio-core) | 2.0.0 | MIT | 4 |
| [SongRec](https://github.com/marin-m/SongRec) | 0.8.4 | GPL-3.0 | 64 |
| [Haze](https://github.com/chrisbanes/haze) | 2.2.0 | Apache-2.0 | 21 |

[YouTube rasmiy siyosat qo'llanmasi](https://developers.google.com/youtube/terms/developer-policies-guide) audio ajratish, fon ijrosi va reklama bloklashga zid cheklovlarni ko'rsatadi. Zaxira: ruxsatli audio katalogi; tanishda ruxsatli katalog yoki lokal moslik; dizaynda shaffofliksiz yuqori kontrastli sirt. GPL komponent tanlansa, tarqatishdan oldin loyiha litsenziyasi va barcha dependency mosligi tekshiriladi.
