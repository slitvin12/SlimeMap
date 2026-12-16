<p align="center">
  <a href="https://slitvin12.github.io/SlimeMap/"><img src="docs/media/banner.webp" width="100%" alt="SlimeMap 1.2.0 — автономная мини-карта, атлас, компас и Остров Классики для Slime Rancher 2"></a>
</p>

<p align="center">
  <a href="https://github.com/slitvin12/SlimeMap/releases/download/v1.2.0/SlimeMap-1.2.0.zip"><img src="docs/media/btn-download.png" width="33%" alt="Скачать SlimeMap v1.2.0"></a>
  <a href="docs/MANUAL.md"><img src="docs/media/btn-manual.png" width="29%" alt="Открыть полное руководство"></a>
  <a href="https://slitvin12.github.io/SlimeMap/"><img src="docs/media/btn-site.png" width="31%" alt="Открыть веб-страницу мода"></a>
</p>

<p align="center">
  <strong>Автономная мини-карта, атлас, радар и компас для Slime Rancher 2. Без читов, без Harmony-хуков — настройки по F7.</strong><br>
  <a href="#установка">Установка</a> · <a href="https://github.com/slitvin12/SlimeMap/releases/tag/v1.2.0">Релиз 1.2.0</a> · <a href="docs/MANUAL.md">Полное руководство</a> · <a href="https://slitvin12.github.io/SlimeMap/?lang=en" lang="en">English</a>
</p>

## Навигация без лишнего

Загрузи сохранение и нажми **F7** (клавишу можно сменить в окне настроек или через `hotkey.cfg`) — откроется компактная панель на **9 языках** (`RU`, `EN`, `FR`, `DE`, `ES`, `ZH`, `JA`, `KO`, `PT`) с автоопределением языка игры/ОС (`en-GB`, `zh-Hans`, `pt-BR`, `es-419`) и кнопкой переключения языка в 1 клик прямо в заголовке окна.

<p align="center">
  <a href="https://slitvin12.github.io/SlimeMap/#features"><img src="docs/media/showcase-settings.webp" width="49%" alt="Окно настроек SlimeMap (F7), живая мини-карта и полоса компаса в Оранжерее"></a>
  <a href="https://slitvin12.github.io/SlimeMap/#spotlight"><img src="docs/media/showcase-island.webp" width="49%" alt="Топографическая мини-карта Острова Классики (Classic Slimes 1.4.0) с биомами и Древним порталом"></a>
</p>

Следи за рельефом, капсулами с сокровищами, гордо, дронами, напарниками в **Lycoreia** и биомами **Острова Классики** прямо в углу экрана. Мод собран из общей кодовой базы [Creator Toolkit](https://github.com/slitvin12/SR2-CreatorToolkit), работает полностью самостоятельно и не изменяет файлы сохранений.

## Главные возможности

| Модуль | Что умеет | Где настроить |
| :--- | :--- | :--- |
| <img src="docs/media/icon-minimap.webp" width="40" alt="" align="absmiddle"> **Мини-карта и компас** | Режимы **Выкл / Рельеф / Радар**, размер `S/M/L`, масштаб `30–300 м`, любой угол, прозрачность, **Север сверху** или по взгляду, полоса компаса (`50–1000 м`, `1–16` меток). | Клавиша **F7** · `navigation.cfg` |
| <img src="docs/media/icon-atlas.webp" width="40" alt="" align="absmiddle"> **450+ меток атласа и капсул** | Капсулы с сокровищами, гордо, телепорты, узлы карты, исследовательские и фантомные дроны (12 маршрутов), ресурсы, двери, горшочки и автономный радар (`25–250 м`). | Автоматически на диске и компасе |
| <img src="docs/media/icon-island.webp" width="40" alt="" align="absmiddle"> **Поддержка Острова Классики** | Контурный рельеф острова из [Classic Slimes 1.4.0+](https://github.com/slitvin12/ClassicSlimes), пины всех 6 биомов, метка Древнего портала, 2 узла карты и классические гордо (`Rad`, `Quantum`, `Mosaic`). | Автоматически при наличии мода |
| <img src="docs/media/icon-coop.webp" width="40" alt="" align="absmiddle"> **Кооператив Lycoreia** | Официальный **Lycoreia SDK v1** (`2.2.0-rc1`): маркеры друзей в реальном времени, взгляд, `StreamerMode`, гейты ввода (`ChatHud`, `CoopWheel`, `LycoreiaMenu`) и метки гостя по серверу. | Подключается автоматически |
| <img src="docs/media/icon-lang.webp" width="40" alt="" align="absmiddle"> **9 языков и свои метки** | До **32** пользовательских меток на сейв (6 цветов), автоопределение локали (`en-GB`, `zh-Hans`, `pt-BR`, `es-419`), кнопка **переключения языка в 1 клик** (`Авто / EN / RU / …`, сохраняется в `language.cfg`) и динамическая CJK-типографика. | Кнопка языка в **F7** · `language.cfg` |

[Посмотреть все возможности на сайте →](https://slitvin12.github.io/SlimeMap/#features)

## Установка

Нужны **Slime Rancher 2 1.3.0** для Windows и [MelonLoader 0.7+](https://github.com/LavaGang/MelonLoader/releases).

1. Закрой игру и при желании сделай копию сохранений.
2. Установи MelonLoader, один раз запусти игру и закрой её, чтобы появилась папка `Mods`.
3. [Скачай SlimeMap-1.2.0.zip](https://github.com/slitvin12/SlimeMap/releases/download/v1.2.0/SlimeMap-1.2.0.zip) (или отдельный `SlimeMap.dll`) и положи `SlimeMap.dll` прямо в `Slime Rancher 2\Mods`.
4. Загрузи сохранение, нажми **F7** и выбери режим **Рельеф** или **Радар** (по умолчанию мини-карта выключена).

```text
Slime Rancher 2/
└── Mods/
    └── SlimeMap.dll
```

<details>
<summary><b>Как проверить загрузку или сменить F7 на ноутбуке?</b></summary>

- В файле `MelonLoader\Latest.log` найди строку `SlimeMap 1.2.0 initialized; minimap only, settings key F7.`. Контрольные суммы лежат в [SHA256SUMS.txt](https://github.com/slitvin12/SlimeMap/releases/download/v1.2.0/SHA256SUMS.txt).
- Если клавиша **F7** перехватывается ноутбуком, открой блокнотом `UserData\SlimeMap\hotkey.cfg` и замени `menu.key=F7`, например, на `menu.key=Home`, затем перезапусти игру. Внутри игры клавишу можно сменить кнопкой **«F7 · изменить…»**.

</details>

<details>
<summary><b>Как работает с Creator Toolkit, Classic Slimes, Lycoreia и SlimeFPS?</b></summary>

- **[Creator Toolkit](https://github.com/slitvin12/SR2-CreatorToolkit):** при совместной установке Creator Toolkit автоматически отключает собственную мини-карту и компас и передаёт экран SlimeMap — двойных оверлеев не бывает. Без Creator Toolkit SlimeMap полностью автономен.
- **[Classic Slimes 1.4.0+](https://github.com/slitvin12/ClassicSlimes):** без жёсткой зависимости открывает контурный рельеф Острова Классики, 6 биомов, Древний портал, 2 узла карты и классические гордо (при отсутствии мода полностью скрыто без предупреждений).
- **Lycoreia 2.x (`2.2.0-rc1`):** подключается через официальный публичный SDK v1 (без зависимости от `Lycoreia.dll`), отображает напарников с поддержкой `StreamerMode`, уважает `ChatHud`/`InputGate`/`CoopWheel`/`LycoreiaMenu` и сохраняет метки гостя отдельно для каждого сервера (`waypoints-coop_<HostId>.json`).
- **[SlimeFPS](https://github.com/slitvin12/SlimeFPS) и Starlight:** работают рядом без конфликтов; окна настроек автоматически уступают друг другу.

</details>

<details>
<summary><b>Есть ли читы и меняется ли сохранение?</b></summary>

Нет. В SlimeMap **0 Harmony-хуков** и нет игровых читов. Файлы `.sav` не изменяются — все настройки хранятся отдельно в `UserData\SlimeMap\navigation.cfg`, `hotkey.cfg` и `language.cfg`. Для удаления достаточно закрыть игру и убрать `SlimeMap.dll` из папки `Mods`.

</details>

## Документация и экосистема

[Новое в 1.2.0](docs/MANUAL.md#новое-в-120) · [Все настройки F7](docs/MANUAL.md#настройки-окна-f7) · [Сборка из исходников](docs/MANUAL.md#сборка-из-исходников) · [Сообщить об ошибке](https://github.com/slitvin12/SlimeMap/issues)

Другие моды серии: [Creator Toolkit](https://github.com/slitvin12/SR2-CreatorToolkit) · [SlimeFPS](https://github.com/slitvin12/SlimeFPS) · [Classic Slimes](https://github.com/slitvin12/ClassicSlimes)

---

Автор мода — [slitvin12](https://github.com/slitvin12). SlimeMap — бесплатный неофициальный фанатский мод под лицензией [MIT](LICENSE). Slime Rancher 2 и игровые материалы © Monomi Park. [Подробнее о материалах](THIRD-PARTY-NOTICES.md).
