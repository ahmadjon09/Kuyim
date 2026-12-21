# Yetkazish rejasi

0-bosqich, 2026-12-21. Baza: `b5d0705b688065a5b61ab35d8a90d4b380ae0132`.

| Bosqich | Natija va o'tish mezoni |
|---|---|
| 0 | Repo, GitHub va Drive preflight; manba cheklovlari, sinov rejasi va davom etish jurnali |
| 1 | UI'siz CLI: trek/ijrochi/albom qidiruvi, muqova, ruxsatli audio dekodlash va real namunadan tanish; natija dalillari |
| 2 | Rust core: `StreamResolver`, `Recognizer`, SQLite migratsiyasi, navbat, tarix va pleylistlar; format, lint va unit/integratsiya testlari |
| 3 | Android Compose va UniFFI, Media3 sessiyasi, bildirishnoma, lock screen, taymer; qurilma sinovi |
| 4 | Tauri 2 va React; Windows/macOS/Linux ijrosi, platforma boshqaruvlari va paket buildlari |
| 5 | iOS Compose va UniFFI, AVFoundation, ruxsatlar, sessiya uzilishlari va iPhone sinovi |
| 6 | Lokal reyting: ijro, skip, sevimli va yangilik; bir ijrochini ketma-ket qo'ymaslik; deterministik testlar |
| 7 | Platformalararo regressiya, tezlik o'lchovi, imzolangan APK, desktop paketlari, unsigned IPA yo'riqnomasi va SHA-256 checksumli GitHub Release |

## Prototip darvozasi

Avval ijro: litsenziyasi tekshirilgan treklar bilan real HTTPS audio va dekodlangan namunalarni isbotlash. Keyin bo'sh va xato qidiruvlar, metadata/muqova, muddati tugagan URLni bir marta qayta resolve qilish va pozitsiyadan davom etish. Tanib olishda ma'lum trek, shovqinli namuna va katalogda yo'q trek alohida sinaladi. Logga status, kechikish va natija yoziladi, audio yozuvi yoki imzolangan URL emas. Lokal katalog sinovi YouTube integratsiyasi sifatida belgilanmaydi. To'liq prototip darvozasi o'tmaguncha UI kodi yozilmaydi.

## Dizayn va o'lchov

UI kodidan oldin kamida 8 pleyer, Apple HIG va Material 3 o'rganiladi; uch yo'nalish qulaylik, o'qilish va tezlik bo'yicha `docs/design.md` da baholanadi. Muqovaga mos glass va yengil fallback, telefon/planshet/desktop, modalni avval yopish, uz/ru/en tarjimalari tekshiriladi.

O'rta Android qurilmada sovuq start <1.5 s, yaxshi tarmoqda bosishdan eshitiladigan ovozgacha <2 s, scroll/animatsiya uchun 60 fps. Model, OS, build turi, tarmoq, namuna soni va taqsimot yoziladi. Chegaralangan metadata/muqova keshi, prefetch va UI threaddan tashqari ish alohida tekshiriladi. O'lchanmagan natija o'tgan hisoblanmaydi.

## GitHub va davom ettirish

Har bosqich uchun Arena tayinlagan alohida ish branchi, oldingi bosqich ustiga qurilgan stacked PR. Keyingi branch bu sessiyada qo'lda yaratilmaydi. Yakuniy tekshiruv va self-reviewdan oldin `main` ga merge yo'q. CI bosqich kodiga mos lint/test/build, cache va eski runlarni bekor qiluvchi concurrency ishlatadi. Reliz oldidan Android signing, native runnerlar, IPA o'rnatish yo'riqnomasi va real qurilmada sinalmagan bandlar `PROJECT_LOGS/FINAL_REPORT.md` da tekshiriladi.

Davom etishda avval Drive `state.json`, lokal jurnal va `git status`/`git log` solishtiriladi. Branch yoki commit mos kelmasa eski jurnal implementatsiya isboti emas. Bir xil xato besh martaga yetganda yo'l to'xtatilib, sabab va muqobil yondashuv qayd etiladi.
