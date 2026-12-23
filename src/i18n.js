// порядок строк одинаков во всех языках; @ключ@ подставляет надпись кнопки
const K = `app mask open save openT saveT how empty row hints all frees orgs files addF addD apply pick pickD drop mText mTextT mArea mAreaT src srcT res resT check good back pass close cancel save2 saveAll ai h1 h1t h2t h3t h4 h4t h5 h5t leg legOk legW legN legM needPw noOpen changed glyph found find to frame allP allPT del addMT notP inName inTax nf unskip replace opened notMask read repl notHid like scanP scan scanS more pwS err notSaved left savedOld noNew isScan hello hello2 enterPw badPw willSave nothing restNo wontSave unseen where1 where2 where3 dl wAll wOne noDir saving saved notSavedN onlyOne oneMask clickH hid isRes working cant done ocr page hidden doc kPerson kAcc kCard kTel kNum kAdr kCity kDoc kDob kTax kKin kText lang`.split(" ");
const S = {
en: `Lastik
Mask
open
save
Open a saved mask
The mask holds your real data. Never share it together with the documents
How to use
Select text in the document and it will appear here.
row
Not hidden yet, looks personal
Add all to mask
Recipients and payment notes, please read
Organizations, can stay
Files
files
folder
Apply
Choose PDF
Choose folder
or drop files here, one or many. Everything stays on this computer.
Select text
Name, number, address: select it with the mouse and it is hidden in all files
Cover area
Signature, QR code, stamp, scan: draw a frame around it
Original
The document as it was. Select here
Result
How the document will look with the mask
Check it: this is how the finished file will look.
Looks right, save
Back to editing
PDF password
Close
Cancel
Save
Save all {0}
text for AI
Open files
Drop one PDF, a batch, or choose a folder. They appear in the list at the bottom left. One mask works for all files.
Name, number, address: drag over it with the mouse. It goes into the mask on the left; type a replacement next to it. Empty means erase. A click takes one word.
For things you cannot type: signature, QR code, stamp, scan. Draw a frame. It works on this page only; to cover the same place on every page, tick "@allP@" in the frame's row.
Check the hints
A dashed box with "?" means the program found something that looks personal but has NOT hidden it yet. Click it and it turns yellow, so it is in the mask. The same works in the list on the left. Red "!" is the most important.
Check and save
"@src@" is the document as it was, "@res@" is what it becomes. When you press "@save2@" you first see the result. If it looks right, the finished files go into a new folder. Originals are never changed.
Stripe next to a file
no hints
look at the hints
something important is not hidden, or a scan
The mask is not remembered by itself. Save it with the button at the top left.
password needed
cannot be opened
The mask has changed. "@apply@" shows the new result.
These characters are not in the font and will become boxes: {0}
Found in all files. Click to show
hide
replace with
Frame, p. {0}
all
Cover this place on every page
Remove
Hide in all files
Not personal, do not show again
in the file name
contains PESEL or NIP
files: {0}
Restore dismissed ({0})
The current mask is not saved. Replace it?
Mask opened, rows: {0}.
This is not a mask file.
Reading {0} of {1}...
replaced: {0}
important and not hidden: {0}
looks personal: {0}
p. {0} is a picture with no frame
scan, check by eye
scan
{0} more
password
error
not saved
still there: {0}
The mask changed after saving. Save again.
No new PDFs here.
This is a picture, there is no text. Press "@mArea@" and draw a frame.
A dashed box with "?" is NOT hidden yet: click it and it turns yellow. Yellow is already in the mask. Select anything else with the mouse.
Yellow is already in the mask. To hide more, select it with the mouse.
{0}: enter the password. It will be tried on the other files too.
Wrong password.
Will be saved: {0}.
Choose PDF or text
Other files ({0}) will not be saved.
Will not be saved (scan without a frame, password or error): {0}
Files with unread hints or scans: {0}. You can save, but it is better to go through the list first.
You will choose the place in the next window.
Where: a new folder inside "{0}". Originals are not changed.
Where: you choose a folder and a new one appears inside it. Originals are not changed.
browser downloads
all files: {0}
only the open one: {0}
The folder could not be opened: {0}
Saving {0} of {1}
Files saved: {0}. Where: {1}
Not saved: {0}
Only the open file was chosen. Others not saved: {0}
One mask for all files: {0}. You can open the others on the left and check them too.
Not hidden yet. Click to hide
Hidden: {0} → {1}. You can change the replacement on the left.
This is the result. To select more, press "@src@".
Applying...
Cannot save, still there: {0}
Done. Files: {0}, replaced in total: {1}. Open now: {2}, replaced: {3}.
scan with text, p. {0} - check by eye that everything is erased
Page {0}
hidden
document
Person
Account
Card
Phone
Number
Address
City
ID
Birth date
Tax account
Similar to mask
Text
English`,
ru: `Ластик
Маска
открыть
сохранить
Открыть сохранённую маску
В маске твои настоящие данные, не отдавай её вместе с документами
Как пользоваться
Выдели текст на документе, и он попадёт сюда.
строка
Ещё не спрятано, похоже на личное
Все в маску
Получатели и назначения, прочитай
Организации, можно оставить
Файлы
файлы
папка
Применить
Выбрать PDF
Выбрать папку
или брось файлы сюда, один или сразу пачку. Всё остаётся на этом компьютере.
Выделить текст
Имя, номер, адрес: выдели мышкой, спрячется во всех файлах
Закрасить место
Подпись, QR-код, печать, скан: обведи рамкой
Исходный
Документ как был, здесь выделяем
Результат
Каким документ станет после маски
Проверь: так будет выглядеть готовый файл.
Всё верно, сохранить
Вернуться к правке
Пароль от PDF
Закрыть
Отмена
Сохранить
Сохранить все {0}
текст для ИИ
Открой файлы
Брось сюда один PDF, пачку или выбери папку. Они появятся списком слева внизу. Маска одна на все файлы.
Имя, номер, адрес: проведи по нему мышкой. Он попадёт в маску слева, рядом впиши, на что заменить. Пусто - сотрётся. Щелчок берёт одно слово.
Для того, что словами не написать: подпись, QR-код, печать, скан. Обведи рамкой. Она действует на этой странице; чтобы закрасить то же место на всех, поставь в строке рамки галочку «@allP@».
Проверь подсказки
Пунктир с «?» - программа нашла похожее на личное, но ещё НЕ спрятала. Щёлкни по нему, и он станет жёлтым, то есть попадёт в маску. То же самое в списке слева. Красный «!» - самое важное.
Проверить и сохранить
«@src@» - документ как был, «@res@» - каким он станет. Нажмёшь «@save2@» - сначала покажется результат. Всё верно - готовые файлы лягут в новую папку. Оригиналы не меняются.
Полоска у файла
подсказок нет
посмотри подсказки
не спрятано важное или скан
Маска сама не запоминается, сохрани её кнопкой вверху слева.
нужен пароль
не открывается
Маска изменилась. «@apply@» покажет новый результат.
Этих знаков нет в шрифте, вместо них будут квадратики: {0}
Найдено во всех файлах. Нажми, чтобы показать
спрятать
заменить на
Рамка, стр. {0}
все
Закрасить это место на всех страницах
Удалить
Спрятать во всех файлах
Не личное, больше не показывать
в имени файла
внутри него PESEL или NIP
файлов: {0}
Вернуть скрытые ({0})
Текущая маска не сохранена. Заменить её?
Маска открыта, строк: {0}.
Это не файл маски.
Читаю {0} из {1}...
замен: {0}
не спрятано важное: {0}
похоже на личное: {0}
стр. {0} - картинка без рамки
скан, проверь глазами
скан
ещё {0}
пароль
ошибка
не сохранён
осталось: {0}
Маска изменилась после сохранения. Сохрани ещё раз.
Новых PDF тут нет.
Тут картинка, текста нет. Нажми «@mArea@» и обведи рамкой.
Пунктир с «?» ещё НЕ спрятан: щёлкни по нему, и он станет жёлтым. Жёлтое - уже в маске. Остальное выделяй мышкой.
Жёлтое - уже в маске. Чтобы спрятать ещё что-то, выдели мышкой.
{0}: впиши пароль. Он подойдёт и к остальным файлам, если у них такой же.
Пароль не подошёл.
Будет сохранено: {0}.
Выбери PDF или текст
Остальные файлы ({0}) не сохранятся.
Не сохранятся (скан без рамки, пароль или ошибка): {0}
Файлов с непросмотренными подсказками или сканом: {0}. Сохранить можно, но лучше сначала пройти список слева.
Место выберешь в следующем окне.
Куда: новая папка внутри «{0}». Оригиналы не меняются.
Куда: выберешь папку, внутри неё появится новая. Оригиналы не меняются.
загрузки браузера
все файлы: {0}
только открытый: {0}
Папка не открылась: {0}
Сохраняю {0} из {1}
Сохранено файлов: {0}. Где: {1}
Не сохранено: {0}
Выбран только открытый файл. Остальные не сохранены: {0}
Маска одна на все файлы: {0}. Другие можно открыть слева и тоже посмотреть.
Ещё не спрятано. Щёлкни, чтобы спрятать
Спрятано: {0} → {1}. Заменить на другое можно слева.
Это результат. Чтобы выделять дальше, нажми «@src@».
Применяю...
Сохранять нельзя, осталось: {0}
Готово. Файлов: {0}, замен всего: {1}. Открыт {2}, замен: {3}.
скан с текстом, стр. {0} - проверь глазами, всё ли стёрто
Страница {0}
скрыто
документ
Человек
Счёт
Карта
Телефон
Номер
Адрес
Город
Документ
Дата рождения
Налоговый счёт
Похоже на маску
Текст
Русский`,
uk: `Ластик
Маска
відкрити
зберегти
Відкрити збережену маску
У масці твої справжні дані, не віддавай її разом із документами
Як користуватися
Виділи текст у документі, і він потрапить сюди.
рядок
Ще не сховано, схоже на особисте
Усе в маску
Отримувачі та призначення, прочитай
Організації, можна залишити
Файли
файли
папка
Застосувати
Вибрати PDF
Вибрати папку
або кинь файли сюди, один чи одразу пачку. Усе залишається на цьому комп'ютері.
Виділити текст
Ім'я, номер, адреса: виділи мишкою, сховається в усіх файлах
Зафарбувати місце
Підпис, QR-код, печатка, скан: обведи рамкою
Початковий
Документ як був, тут виділяємо
Результат
Яким документ стане після маски
Перевір: так виглядатиме готовий файл.
Усе правильно, зберегти
Повернутися до правки
Пароль від PDF
Закрити
Скасувати
Зберегти
Зберегти всі {0}
текст для ШІ
Відкрий файли
Кинь сюди один PDF, пачку або вибери папку. Вони з'являться списком ліворуч унизу. Маска одна на всі файли.
Ім'я, номер, адреса: проведи мишкою. Текст потрапить у маску ліворуч, поруч впиши, на що замінити. Порожньо - зітреться. Клік бере одне слово.
Для того, що словами не напишеш: підпис, QR-код, печатка, скан. Обведи рамкою. Вона діє на цій сторінці; щоб зафарбувати те саме місце на всіх, постав у рядку рамки галочку «@allP@».
Перевір підказки
Пунктир із «?» - програма знайшла схоже на особисте, але ще НЕ сховала. Клікни по ньому, і він стане жовтим, тобто потрапить у маску. Те саме у списку ліворуч. Червоний «!» - найважливіше.
Перевірити і зберегти
«@src@» - документ як був, «@res@» - яким він стане. Натиснеш «@save2@» - спершу побачиш результат. Усе правильно - готові файли ляжуть у нову папку. Оригінали не змінюються.
Смужка біля файлу
підказок немає
подивись підказки
не сховано важливе або скан
Маска сама не запам'ятовується, збережи її кнопкою вгорі ліворуч.
потрібен пароль
не відкривається
Маска змінилася. «@apply@» покаже новий результат.
Цих знаків немає у шрифті, замість них будуть квадратики: {0}
Знайдено в усіх файлах. Натисни, щоб показати
сховати
замінити на
Рамка, стор. {0}
усі
Зафарбувати це місце на всіх сторінках
Видалити
Сховати в усіх файлах
Не особисте, більше не показувати
у назві файлу
всередині PESEL або NIP
файлів: {0}
Повернути приховані ({0})
Поточна маска не збережена. Замінити її?
Маску відкрито, рядків: {0}.
Це не файл маски.
Читаю {0} з {1}...
замін: {0}
не сховано важливе: {0}
схоже на особисте: {0}
стор. {0} - картинка без рамки
скан, перевір очима
скан
ще {0}
пароль
помилка
не збережено
залишилось: {0}
Маска змінилася після збереження. Збережи ще раз.
Нових PDF тут немає.
Тут картинка, тексту немає. Натисни «@mArea@» й обведи рамкою.
Пунктир із «?» ще НЕ сховано: клікни по ньому, і він стане жовтим. Жовте - вже в масці. Решту виділяй мишкою.
Жовте - вже в масці. Щоб сховати ще щось, виділи мишкою.
{0}: впиши пароль. Він підійде й до інших файлів, якщо в них такий самий.
Пароль не підійшов.
Буде збережено: {0}.
Вибери PDF або текст
Інші файли ({0}) не збережуться.
Не збережуться (скан без рамки, пароль або помилка): {0}
Файлів із непереглянутими підказками або сканом: {0}. Зберегти можна, але краще спершу пройти список ліворуч.
Місце вибереш у наступному вікні.
Куди: нова папка всередині «{0}». Оригінали не змінюються.
Куди: вибереш папку, всередині з'явиться нова. Оригінали не змінюються.
завантаження браузера
усі файли: {0}
лише відкритий: {0}
Папка не відкрилася: {0}
Зберігаю {0} з {1}
Збережено файлів: {0}. Де: {1}
Не збережено: {0}
Вибрано лише відкритий файл. Інші не збережені: {0}
Маска одна на всі файли: {0}. Інші можна відкрити ліворуч і теж переглянути.
Ще не сховано. Клікни, щоб сховати
Сховано: {0} → {1}. Змінити заміну можна ліворуч.
Це результат. Щоб виділяти далі, натисни «@src@».
Застосовую...
Зберігати не можна, залишилось: {0}
Готово. Файлів: {0}, замін усього: {1}. Відкрито {2}, замін: {3}.
скан із текстом, стор. {0} - перевір очима, чи все стерто
Сторінка {0}
приховано
документ
Людина
Рахунок
Картка
Телефон
Номер
Адреса
Місто
Документ
Дата народження
Податковий рахунок
Схоже на маску
Текст
Українська`,
pl: `Lastik
Maska
otwórz
zapisz
Otwórz zapisaną maskę
W masce są twoje prawdziwe dane, nie oddawaj jej razem z dokumentami
Jak używać
Zaznacz tekst w dokumencie, a trafi tutaj.
wiersz
Jeszcze nie ukryte, wygląda na dane osobowe
Wszystko do maski
Odbiorcy i tytuły, przeczytaj
Organizacje, mogą zostać
Pliki
pliki
folder
Zastosuj
Wybierz PDF
Wybierz folder
albo upuść pliki tutaj, jeden lub całą paczkę. Wszystko zostaje na tym komputerze.
Zaznacz tekst
Imię, numer, adres: zaznacz myszką, zniknie we wszystkich plikach
Zamaluj miejsce
Podpis, kod QR, pieczątka, skan: obrysuj ramką
Oryginał
Dokument taki, jaki był. Tu zaznaczamy
Wynik
Jak dokument będzie wyglądał po masce
Sprawdź: tak będzie wyglądał gotowy plik.
Wszystko dobrze, zapisz
Wróć do edycji
Hasło do PDF
Zamknij
Anuluj
Zapisz
Zapisz wszystkie {0}
tekst dla AI
Otwórz pliki
Upuść tu jeden PDF, paczkę albo wybierz folder. Pojawią się na liście po lewej na dole. Jedna maska działa na wszystkie pliki.
Imię, numer, adres: przeciągnij po nim myszką. Trafi do maski po lewej, obok wpisz, na co zamienić. Puste - zostanie wymazane. Kliknięcie bierze jedno słowo.
Do tego, czego nie da się wpisać: podpis, kod QR, pieczątka, skan. Obrysuj ramką. Działa na tej stronie; aby zamalować to samo miejsce na każdej, zaznacz „@allP@" w wierszu ramki.
Sprawdź podpowiedzi
Przerywana ramka z „?" - program znalazł coś, co wygląda na dane osobowe, ale jeszcze tego NIE ukrył. Kliknij, a zrobi się żółte, czyli trafi do maski. To samo działa na liście po lewej. Czerwony „!" jest najważniejszy.
Sprawdź i zapisz
„@src@" to dokument taki, jaki był, „@res@" - jaki będzie. Po naciśnięciu „@save2@" najpierw zobaczysz wynik. Jeśli wszystko dobrze, gotowe pliki trafią do nowego folderu. Oryginały się nie zmieniają.
Pasek przy pliku
brak podpowiedzi
zobacz podpowiedzi
nie ukryto czegoś ważnego albo skan
Maska sama się nie zapamiętuje, zapisz ją przyciskiem u góry po lewej.
potrzebne hasło
nie otwiera się
Maska się zmieniła. „@apply@" pokaże nowy wynik.
Tych znaków nie ma w czcionce, będą kwadraciki: {0}
Znaleziono we wszystkich plikach. Kliknij, aby pokazać
ukryj
zamień na
Ramka, str. {0}
wszystkie
Zamaluj to miejsce na każdej stronie
Usuń
Ukryj we wszystkich plikach
To nie dane osobowe, nie pokazuj więcej
w nazwie pliku
w środku jest PESEL lub NIP
plików: {0}
Przywróć pominięte ({0})
Obecna maska nie jest zapisana. Zastąpić ją?
Maska otwarta, wierszy: {0}.
To nie jest plik maski.
Czytam {0} z {1}...
zamian: {0}
nie ukryto ważnego: {0}
wygląda na dane osobowe: {0}
str. {0} - obraz bez ramki
skan, sprawdź wzrokiem
skan
jeszcze {0}
hasło
błąd
nie zapisano
zostało: {0}
Maska zmieniła się po zapisaniu. Zapisz jeszcze raz.
Nie ma tu nowych PDF.
To obraz, nie ma tu tekstu. Naciśnij „@mArea@" i obrysuj ramką.
Przerywana ramka z „?" NIE jest jeszcze ukryta: kliknij, a zrobi się żółta. Żółte jest już w masce. Resztę zaznaczaj myszką.
Żółte jest już w masce. Aby ukryć coś jeszcze, zaznacz myszką.
{0}: wpisz hasło. Sprawdzimy je też w pozostałych plikach.
Hasło nie pasuje.
Zostanie zapisane: {0}.
Wybierz PDF lub tekst
Pozostałe pliki ({0}) nie zostaną zapisane.
Nie zostaną zapisane (skan bez ramki, hasło lub błąd): {0}
Plików z nieprzejrzanymi podpowiedziami lub skanem: {0}. Można zapisać, ale lepiej najpierw przejść listę po lewej.
Miejsce wybierzesz w następnym oknie.
Gdzie: nowy folder w „{0}". Oryginały się nie zmieniają.
Gdzie: wybierzesz folder, w nim pojawi się nowy. Oryginały się nie zmieniają.
pobrane w przeglądarce
wszystkie pliki: {0}
tylko otwarty: {0}
Folder się nie otworzył: {0}
Zapisuję {0} z {1}
Zapisano plików: {0}. Gdzie: {1}
Nie zapisano: {0}
Wybrano tylko otwarty plik. Pozostałe niezapisane: {0}
Jedna maska na wszystkie pliki: {0}. Inne możesz otworzyć po lewej i też sprawdzić.
Jeszcze nie ukryte. Kliknij, aby ukryć
Ukryto: {0} → {1}. Zamianę można zmienić po lewej.
To jest wynik. Aby zaznaczać dalej, naciśnij „@src@".
Stosuję...
Nie można zapisać, zostało: {0}
Gotowe. Plików: {0}, zamian razem: {1}. Otwarty {2}, zamian: {3}.
skan z tekstem, str. {0} - sprawdź wzrokiem, czy wszystko wymazane
Strona {0}
ukryte
dokument
Osoba
Konto
Karta
Telefon
Numer
Adres
Miasto
Dokument
Data urodzenia
Konto podatkowe
Podobne do maski
Tekst
Polski`,
de: `Lastik
Maske
öffnen
speichern
Gespeicherte Maske öffnen
Die Maske enthält deine echten Daten. Gib sie nie zusammen mit den Dokumenten weiter
So geht's
Markiere Text im Dokument, dann erscheint er hier.
Zeile
Noch nicht verborgen, sieht persönlich aus
Alles in die Maske
Empfänger und Verwendungszwecke, bitte lesen
Organisationen, können bleiben
Dateien
Dateien
Ordner
Anwenden
PDF wählen
Ordner wählen
oder Dateien hier ablegen, eine oder viele. Alles bleibt auf diesem Computer.
Text markieren
Name, Nummer, Adresse: mit der Maus markieren, wird in allen Dateien verborgen
Stelle abdecken
Unterschrift, QR-Code, Stempel, Scan: Rahmen ziehen
Original
Das Dokument wie es war. Hier markieren
Ergebnis
So sieht das Dokument mit der Maske aus
Prüfe: So wird die fertige Datei aussehen.
Passt, speichern
Zurück zur Bearbeitung
PDF-Passwort
Schließen
Abbrechen
Speichern
Alle {0} speichern
Text für KI
Dateien öffnen
Lege eine PDF, mehrere oder einen Ordner ab. Sie erscheinen links unten in der Liste. Eine Maske gilt für alle Dateien.
Name, Nummer, Adresse: mit der Maus darüberziehen. Der Text kommt links in die Maske, daneben steht der Ersatz. Leer heißt löschen. Ein Klick nimmt ein Wort.
Für alles, was man nicht tippen kann: Unterschrift, QR-Code, Stempel, Scan. Rahmen ziehen. Er gilt nur auf dieser Seite; für dieselbe Stelle auf jeder Seite in der Rahmenzeile "@allP@" ankreuzen.
Hinweise prüfen
Ein gestrichelter Rahmen mit "?" heißt: gefunden, aber noch NICHT verborgen. Klick darauf, dann wird er gelb und steht in der Maske. Das geht auch in der Liste links. Das rote "!" ist am wichtigsten.
Prüfen und speichern
"@src@" ist das Dokument wie es war, "@res@" wie es wird. Nach "@save2@" siehst du zuerst das Ergebnis. Passt alles, kommen die fertigen Dateien in einen neuen Ordner. Originale bleiben unverändert.
Streifen neben der Datei
keine Hinweise
Hinweise ansehen
Wichtiges nicht verborgen oder Scan
Die Maske wird nicht automatisch gemerkt. Speichere sie mit dem Knopf oben links.
Passwort nötig
lässt sich nicht öffnen
Die Maske wurde geändert. "@apply@" zeigt das neue Ergebnis.
Diese Zeichen fehlen in der Schrift und werden zu Kästchen: {0}
In allen Dateien gefunden. Klicken zum Anzeigen
verbergen
ersetzen durch
Rahmen, S. {0}
alle
Diese Stelle auf jeder Seite abdecken
Entfernen
In allen Dateien verbergen
Nicht persönlich, nicht mehr zeigen
im Dateinamen
enthält PESEL oder NIP
Dateien: {0}
Ausgeblendete zurückholen ({0})
Die aktuelle Maske ist nicht gespeichert. Ersetzen?
Maske geöffnet, Zeilen: {0}.
Das ist keine Maskendatei.
Lese {0} von {1}...
ersetzt: {0}
Wichtiges nicht verborgen: {0}
sieht persönlich aus: {0}
S. {0} ist ein Bild ohne Rahmen
Scan, bitte selbst prüfen
Scan
noch {0}
Passwort
Fehler
nicht gespeichert
noch da: {0}
Die Maske wurde nach dem Speichern geändert. Bitte erneut speichern.
Keine neuen PDFs hier.
Das ist ein Bild ohne Text. Drücke "@mArea@" und ziehe einen Rahmen.
Gestrichelt mit "?" ist noch NICHT verborgen: Klick darauf, dann wird es gelb. Gelb steht schon in der Maske. Alles andere mit der Maus markieren.
Gelb steht schon in der Maske. Um mehr zu verbergen, mit der Maus markieren.
{0}: Passwort eingeben. Es wird auch bei den anderen Dateien versucht.
Falsches Passwort.
Wird gespeichert: {0}.
PDF oder Text wählen
Andere Dateien ({0}) werden nicht gespeichert.
Werden nicht gespeichert (Scan ohne Rahmen, Passwort oder Fehler): {0}
Dateien mit offenen Hinweisen oder Scan: {0}. Speichern geht, besser zuerst die Liste links durchgehen.
Den Ort wählst du im nächsten Fenster.
Wohin: neuer Ordner in "{0}". Originale bleiben unverändert.
Wohin: du wählst einen Ordner, darin entsteht ein neuer. Originale bleiben unverändert.
Browser-Downloads
alle Dateien: {0}
nur die geöffnete: {0}
Ordner ließ sich nicht öffnen: {0}
Speichere {0} von {1}
Dateien gespeichert: {0}. Wo: {1}
Nicht gespeichert: {0}
Nur die geöffnete Datei war gewählt. Nicht gespeichert: {0}
Eine Maske für alle Dateien: {0}. Die anderen kannst du links öffnen und auch prüfen.
Noch nicht verborgen. Klicken zum Verbergen
Verborgen: {0} → {1}. Den Ersatz kannst du links ändern.
Das ist das Ergebnis. Zum Markieren "@src@" drücken.
Wird angewendet...
Speichern nicht möglich, noch da: {0}
Fertig. Dateien: {0}, insgesamt ersetzt: {1}. Offen: {2}, ersetzt: {3}.
Scan mit Text, S. {0} - selbst prüfen, ob alles gelöscht ist
Seite {0}
verborgen
Dokument
Person
Konto
Karte
Telefon
Nummer
Adresse
Ort
Ausweis
Geburtsdatum
Steuerkonto
Ähnlich wie Maske
Text
Deutsch`,
fr: `Lastik
Masque
ouvrir
enregistrer
Ouvrir un masque enregistré
Le masque contient vos vraies données. Ne le partagez jamais avec les documents
Mode d'emploi
Sélectionnez du texte dans le document, il apparaîtra ici.
ligne
Pas encore masqué, semble personnel
Tout masquer
Destinataires et motifs, à lire
Organisations, peuvent rester
Fichiers
fichiers
dossier
Appliquer
Choisir un PDF
Choisir un dossier
ou déposez les fichiers ici, un ou plusieurs. Tout reste sur cet ordinateur.
Sélectionner
Nom, numéro, adresse : sélectionnez à la souris, masqué dans tous les fichiers
Couvrir une zone
Signature, QR code, tampon, scan : tracez un cadre
Original
Le document tel quel. On sélectionne ici
Résultat
Le document une fois le masque appliqué
Vérifiez : voici à quoi ressemblera le fichier final.
C'est bon, enregistrer
Revenir à l'édition
Mot de passe du PDF
Fermer
Annuler
Enregistrer
Tout enregistrer ({0})
texte pour l'IA
Ouvrir les fichiers
Déposez un PDF, plusieurs, ou choisissez un dossier. Ils apparaissent dans la liste en bas à gauche. Un seul masque pour tous les fichiers.
Nom, numéro, adresse : glissez la souris dessus. Le texte va dans le masque à gauche, écrivez à côté le remplacement. Vide = effacé. Un clic prend un mot.
Pour ce qui ne s'écrit pas : signature, QR code, tampon, scan. Tracez un cadre. Il vaut pour cette page ; pour couvrir le même endroit partout, cochez « @allP@ » sur la ligne du cadre.
Vérifier les suggestions
Un cadre en pointillés avec « ? » : trouvé, mais PAS encore masqué. Cliquez, il devient jaune et entre dans le masque. Même chose dans la liste à gauche. Le « ! » rouge est le plus important.
Vérifier et enregistrer
« @src@ » est le document tel quel, « @res@ » ce qu'il devient. Avec « @save2@ » vous voyez d'abord le résultat. Si tout va bien, les fichiers vont dans un nouveau dossier. Les originaux ne changent pas.
Bande à côté du fichier
aucune suggestion
voir les suggestions
donnée importante non masquée ou scan
Le masque n'est pas mémorisé. Enregistrez-le avec le bouton en haut à gauche.
mot de passe requis
impossible d'ouvrir
Le masque a changé. « @apply@ » montre le nouveau résultat.
Ces caractères manquent dans la police et deviendront des carrés : {0}
Trouvé dans tous les fichiers. Cliquez pour voir
masquer
remplacer par
Cadre, p. {0}
toutes
Couvrir cet endroit sur chaque page
Supprimer
Masquer dans tous les fichiers
Pas personnel, ne plus montrer
dans le nom du fichier
contient PESEL ou NIP
fichiers : {0}
Rétablir les ignorés ({0})
Le masque actuel n'est pas enregistré. Le remplacer ?
Masque ouvert, lignes : {0}.
Ce n'est pas un fichier de masque.
Lecture {0} sur {1}...
remplacements : {0}
important non masqué : {0}
semble personnel : {0}
p. {0} : image sans cadre
scan, vérifiez à l'œil
scan
encore {0}
mot de passe
erreur
non enregistré
reste : {0}
Le masque a changé après l'enregistrement. Enregistrez à nouveau.
Pas de nouveau PDF ici.
C'est une image, sans texte. Appuyez sur « @mArea@ » et tracez un cadre.
Le pointillé avec « ? » n'est PAS encore masqué : cliquez, il devient jaune. Le jaune est déjà dans le masque. Sélectionnez le reste à la souris.
Le jaune est déjà dans le masque. Pour masquer autre chose, sélectionnez-le à la souris.
{0} : entrez le mot de passe. Il sera essayé sur les autres fichiers aussi.
Mot de passe incorrect.
Sera enregistré : {0}.
Choisissez PDF ou texte
Les autres fichiers ({0}) ne seront pas enregistrés.
Ne seront pas enregistrés (scan sans cadre, mot de passe ou erreur) : {0}
Fichiers avec suggestions non vues ou scan : {0}. Vous pouvez enregistrer, mais mieux vaut parcourir la liste d'abord.
Vous choisirez l'endroit dans la fenêtre suivante.
Où : un nouveau dossier dans « {0} ». Les originaux ne changent pas.
Où : choisissez un dossier, un nouveau y sera créé. Les originaux ne changent pas.
téléchargements du navigateur
tous les fichiers : {0}
seulement l'ouvert : {0}
Impossible d'ouvrir le dossier : {0}
Enregistrement {0} sur {1}
Fichiers enregistrés : {0}. Où : {1}
Non enregistrés : {0}
Seul le fichier ouvert était choisi. Non enregistrés : {0}
Un seul masque pour tous les fichiers : {0}. Vous pouvez aussi ouvrir et vérifier les autres à gauche.
Pas encore masqué. Cliquez pour masquer
Masqué : {0} → {1}. Le remplacement se change à gauche.
C'est le résultat. Pour sélectionner, appuyez sur « @src@ ».
Application...
Impossible d'enregistrer, reste : {0}
Terminé. Fichiers : {0}, remplacements : {1}. Ouvert : {2}, remplacements : {3}.
scan avec texte, p. {0} - vérifiez à l'œil que tout est effacé
Page {0}
masqué
document
Personne
Compte
Carte
Téléphone
Numéro
Adresse
Ville
Identité
Date de naissance
Compte fiscal
Proche du masque
Texte
Français`,
es: `Lastik
Máscara
abrir
guardar
Abrir una máscara guardada
La máscara contiene tus datos reales. No la compartas junto con los documentos
Cómo se usa
Selecciona texto en el documento y aparecerá aquí.
fila
Aún sin ocultar, parece personal
Todo a la máscara
Destinatarios y conceptos, léelos
Organizaciones, pueden quedarse
Archivos
archivos
carpeta
Aplicar
Elegir PDF
Elegir carpeta
o suelta los archivos aquí, uno o muchos. Todo se queda en este ordenador.
Seleccionar texto
Nombre, número, dirección: selecciónalo con el ratón y se oculta en todos los archivos
Tapar zona
Firma, código QR, sello, escaneo: dibuja un marco
Original
El documento como era. Aquí se selecciona
Resultado
Cómo quedará el documento con la máscara
Revisa: así quedará el archivo final.
Está bien, guardar
Volver a editar
Contraseña del PDF
Cerrar
Cancelar
Guardar
Guardar todos ({0})
texto para IA
Abre los archivos
Suelta un PDF, varios o elige una carpeta. Aparecen en la lista abajo a la izquierda. Una sola máscara sirve para todos.
Nombre, número, dirección: pasa el ratón por encima arrastrando. Va a la máscara de la izquierda; escribe al lado el reemplazo. Vacío = se borra. Un clic toma una palabra.
Para lo que no se puede escribir: firma, código QR, sello, escaneo. Dibuja un marco. Vale para esta página; para tapar el mismo sitio en todas, marca "@allP@" en la fila del marco.
Revisa las sugerencias
Un recuadro discontinuo con "?" indica algo encontrado que aún NO está oculto. Haz clic y se vuelve amarillo: ya está en la máscara. Lo mismo en la lista de la izquierda. El "!" rojo es lo más importante.
Revisar y guardar
"@src@" es el documento como era, "@res@" es como quedará. Al pulsar "@save2@" verás primero el resultado. Si está bien, los archivos van a una carpeta nueva. Los originales no cambian.
Franja junto al archivo
sin sugerencias
mira las sugerencias
algo importante sin ocultar o escaneo
La máscara no se recuerda sola. Guárdala con el botón de arriba a la izquierda.
hace falta contraseña
no se puede abrir
La máscara ha cambiado. "@apply@" muestra el nuevo resultado.
Estos caracteres no están en la fuente y serán cuadritos: {0}
Encontrado en todos los archivos. Clic para mostrar
ocultar
cambiar por
Marco, pág. {0}
todas
Tapar este sitio en todas las páginas
Quitar
Ocultar en todos los archivos
No es personal, no mostrar más
en el nombre del archivo
contiene PESEL o NIP
archivos: {0}
Recuperar descartados ({0})
La máscara actual no está guardada. ¿Reemplazarla?
Máscara abierta, filas: {0}.
Esto no es un archivo de máscara.
Leyendo {0} de {1}...
cambios: {0}
importante sin ocultar: {0}
parece personal: {0}
pág. {0}: imagen sin marco
escaneo, revísalo a ojo
escaneo
faltan {0}
contraseña
error
no guardado
queda: {0}
La máscara cambió después de guardar. Guarda otra vez.
No hay PDF nuevos aquí.
Es una imagen, no hay texto. Pulsa "@mArea@" y dibuja un marco.
El recuadro con "?" aún NO está oculto: haz clic y se vuelve amarillo. Lo amarillo ya está en la máscara. Lo demás selecciónalo con el ratón.
Lo amarillo ya está en la máscara. Para ocultar más, selecciónalo con el ratón.
{0}: escribe la contraseña. Se probará también en los demás archivos.
Contraseña incorrecta.
Se guardará: {0}.
Elige PDF o texto
Los demás archivos ({0}) no se guardarán.
No se guardarán (escaneo sin marco, contraseña o error): {0}
Archivos con sugerencias sin ver o escaneo: {0}. Puedes guardar, pero mejor repasa antes la lista.
Elegirás el lugar en la siguiente ventana.
Dónde: carpeta nueva dentro de "{0}". Los originales no cambian.
Dónde: eliges una carpeta y dentro aparece una nueva. Los originales no cambian.
descargas del navegador
todos los archivos: {0}
solo el abierto: {0}
No se pudo abrir la carpeta: {0}
Guardando {0} de {1}
Archivos guardados: {0}. Dónde: {1}
No guardados: {0}
Solo se eligió el archivo abierto. Sin guardar: {0}
Una máscara para todos los archivos: {0}. Puedes abrir los demás a la izquierda y revisarlos.
Aún sin ocultar. Clic para ocultar
Oculto: {0} → {1}. El reemplazo se cambia a la izquierda.
Este es el resultado. Para seleccionar, pulsa "@src@".
Aplicando...
No se puede guardar, queda: {0}
Listo. Archivos: {0}, cambios en total: {1}. Abierto: {2}, cambios: {3}.
escaneo con texto, pág. {0} - comprueba a ojo que todo esté borrado
Página {0}
oculto
documento
Persona
Cuenta
Tarjeta
Teléfono
Número
Dirección
Ciudad
Documento
Fecha de nacimiento
Cuenta fiscal
Parecido a la máscara
Texto
Español`,
it: `Lastik
Maschera
apri
salva
Apri una maschera salvata
La maschera contiene i tuoi dati reali. Non condividerla insieme ai documenti
Come si usa
Seleziona il testo nel documento e apparirà qui.
riga
Non ancora nascosto, sembra personale
Tutto nella maschera
Destinatari e causali, da leggere
Organizzazioni, possono restare
File
file
cartella
Applica
Scegli PDF
Scegli cartella
oppure trascina qui i file, uno o tanti. Tutto resta su questo computer.
Seleziona testo
Nome, numero, indirizzo: selezionalo col mouse e sparisce in tutti i file
Copri zona
Firma, codice QR, timbro, scansione: disegna un riquadro
Originale
Il documento com'era. Qui si seleziona
Risultato
Come sarà il documento con la maschera
Controlla: ecco come sarà il file finito.
Va bene, salva
Torna alla modifica
Password del PDF
Chiudi
Annulla
Salva
Salva tutti ({0})
testo per l'IA
Apri i file
Trascina un PDF, tanti o scegli una cartella. Appaiono nell'elenco in basso a sinistra. Una sola maschera vale per tutti.
Nome, numero, indirizzo: passaci sopra col mouse. Finisce nella maschera a sinistra, accanto scrivi con cosa sostituirlo. Vuoto = cancellato. Un clic prende una parola.
Per ciò che non si può scrivere: firma, codice QR, timbro, scansione. Disegna un riquadro. Vale per questa pagina; per coprire lo stesso punto ovunque, spunta "@allP@" nella riga del riquadro.
Controlla i suggerimenti
Un riquadro tratteggiato con "?" indica qualcosa di trovato ma NON ancora nascosto. Cliccalo e diventa giallo: è nella maschera. Lo stesso vale nell'elenco a sinistra. Il "!" rosso è il più importante.
Controlla e salva
"@src@" è il documento com'era, "@res@" è come sarà. Con "@save2@" vedi prima il risultato. Se va bene, i file finiti vanno in una cartella nuova. Gli originali non cambiano.
Striscia accanto al file
nessun suggerimento
guarda i suggerimenti
qualcosa di importante non nascosto o scansione
La maschera non viene ricordata. Salvala con il pulsante in alto a sinistra.
serve la password
non si apre
La maschera è cambiata. "@apply@" mostra il nuovo risultato.
Questi caratteri mancano nel font e diventeranno quadratini: {0}
Trovato in tutti i file. Clicca per mostrare
nascondi
sostituisci con
Riquadro, p. {0}
tutte
Copri questo punto in ogni pagina
Rimuovi
Nascondi in tutti i file
Non è personale, non mostrare più
nel nome del file
contiene PESEL o NIP
file: {0}
Ripristina ignorati ({0})
La maschera attuale non è salvata. Sostituirla?
Maschera aperta, righe: {0}.
Questo non è un file maschera.
Leggo {0} di {1}...
sostituzioni: {0}
importante non nascosto: {0}
sembra personale: {0}
p. {0}: immagine senza riquadro
scansione, controlla a occhio
scansione
ancora {0}
password
errore
non salvato
resta: {0}
La maschera è cambiata dopo il salvataggio. Salva di nuovo.
Nessun nuovo PDF qui.
È un'immagine, non c'è testo. Premi "@mArea@" e disegna un riquadro.
Il tratteggio con "?" NON è ancora nascosto: cliccalo e diventa giallo. Il giallo è già nella maschera. Il resto selezionalo col mouse.
Il giallo è già nella maschera. Per nascondere altro, selezionalo col mouse.
{0}: inserisci la password. Verrà provata anche sugli altri file.
Password errata.
Verrà salvato: {0}.
Scegli PDF o testo
Gli altri file ({0}) non verranno salvati.
Non verranno salvati (scansione senza riquadro, password o errore): {0}
File con suggerimenti non visti o scansioni: {0}. Puoi salvare, ma è meglio scorrere prima l'elenco.
Sceglierai il posto nella finestra successiva.
Dove: una nuova cartella in "{0}". Gli originali non cambiano.
Dove: scegli una cartella, dentro ne apparirà una nuova. Gli originali non cambiano.
download del browser
tutti i file: {0}
solo quello aperto: {0}
Impossibile aprire la cartella: {0}
Salvo {0} di {1}
File salvati: {0}. Dove: {1}
Non salvati: {0}
Era scelto solo il file aperto. Non salvati: {0}
Una maschera per tutti i file: {0}. Puoi aprire gli altri a sinistra e controllarli.
Non ancora nascosto. Clicca per nascondere
Nascosto: {0} → {1}. Puoi cambiare la sostituzione a sinistra.
Questo è il risultato. Per selezionare premi "@src@".
Applico...
Impossibile salvare, resta: {0}
Fatto. File: {0}, sostituzioni totali: {1}. Aperto: {2}, sostituzioni: {3}.
scansione con testo, p. {0} - controlla a occhio che sia tutto cancellato
Pagina {0}
nascosto
documento
Persona
Conto
Carta
Telefono
Numero
Indirizzo
Città
Documento
Data di nascita
Conto fiscale
Simile alla maschera
Testo
Italiano`,
pt: `Lastik
Máscara
abrir
salvar
Abrir uma máscara salva
A máscara contém seus dados reais. Não a compartilhe junto com os documentos
Como usar
Selecione texto no documento e ele aparecerá aqui.
linha
Ainda não oculto, parece pessoal
Tudo na máscara
Destinatários e descrições, leia
Organizações, podem ficar
Arquivos
arquivos
pasta
Aplicar
Escolher PDF
Escolher pasta
ou solte os arquivos aqui, um ou vários. Tudo fica neste computador.
Selecionar texto
Nome, número, endereço: selecione com o mouse e some em todos os arquivos
Cobrir área
Assinatura, QR code, carimbo, digitalização: desenhe uma moldura
Original
O documento como era. Selecione aqui
Resultado
Como o documento ficará com a máscara
Confira: assim ficará o arquivo final.
Está certo, salvar
Voltar à edição
Senha do PDF
Fechar
Cancelar
Salvar
Salvar todos ({0})
texto para IA
Abra os arquivos
Solte um PDF, vários ou escolha uma pasta. Eles aparecem na lista abaixo à esquerda. Uma máscara vale para todos.
Nome, número, endereço: arraste o mouse por cima. O texto vai para a máscara à esquerda; escreva ao lado a substituição. Vazio = apagado. Um clique pega uma palavra.
Para o que não dá para digitar: assinatura, QR code, carimbo, digitalização. Desenhe uma moldura. Vale nesta página; para cobrir o mesmo lugar em todas, marque "@allP@" na linha da moldura.
Confira as sugestões
Uma caixa tracejada com "?" indica algo encontrado que ainda NÃO está oculto. Clique e ela fica amarela: já está na máscara. O mesmo vale na lista à esquerda. O "!" vermelho é o mais importante.
Conferir e salvar
"@src@" é o documento como era, "@res@" é como ficará. Ao apertar "@save2@" você vê primeiro o resultado. Se estiver certo, os arquivos vão para uma pasta nova. Os originais não mudam.
Faixa ao lado do arquivo
sem sugestões
veja as sugestões
algo importante não oculto ou digitalização
A máscara não é lembrada sozinha. Salve-a com o botão no canto superior esquerdo.
precisa de senha
não abre
A máscara mudou. "@apply@" mostra o novo resultado.
Estes caracteres não existem na fonte e virarão quadradinhos: {0}
Encontrado em todos os arquivos. Clique para mostrar
ocultar
trocar por
Moldura, p. {0}
todas
Cobrir este lugar em todas as páginas
Remover
Ocultar em todos os arquivos
Não é pessoal, não mostrar mais
no nome do arquivo
contém PESEL ou NIP
arquivos: {0}
Restaurar dispensados ({0})
A máscara atual não está salva. Substituir?
Máscara aberta, linhas: {0}.
Isto não é um arquivo de máscara.
Lendo {0} de {1}...
trocas: {0}
importante não oculto: {0}
parece pessoal: {0}
p. {0}: imagem sem moldura
digitalização, confira a olho
digitalização
mais {0}
senha
erro
não salvo
restou: {0}
A máscara mudou depois de salvar. Salve de novo.
Nenhum PDF novo aqui.
É uma imagem, não há texto. Aperte "@mArea@" e desenhe uma moldura.
O tracejado com "?" ainda NÃO está oculto: clique e fica amarelo. O amarelo já está na máscara. O resto selecione com o mouse.
O amarelo já está na máscara. Para ocultar mais, selecione com o mouse.
{0}: digite a senha. Ela será testada nos outros arquivos também.
Senha incorreta.
Será salvo: {0}.
Escolha PDF ou texto
Os outros arquivos ({0}) não serão salvos.
Não serão salvos (digitalização sem moldura, senha ou erro): {0}
Arquivos com sugestões não vistas ou digitalização: {0}. Dá para salvar, mas é melhor percorrer a lista antes.
Você escolherá o lugar na próxima janela.
Onde: pasta nova dentro de "{0}". Os originais não mudam.
Onde: escolha uma pasta e dentro dela surgirá uma nova. Os originais não mudam.
downloads do navegador
todos os arquivos: {0}
só o aberto: {0}
Não foi possível abrir a pasta: {0}
Salvando {0} de {1}
Arquivos salvos: {0}. Onde: {1}
Não salvos: {0}
Só o arquivo aberto foi escolhido. Não salvos: {0}
Uma máscara para todos os arquivos: {0}. Você pode abrir os outros à esquerda e conferir.
Ainda não oculto. Clique para ocultar
Oculto: {0} → {1}. A substituição pode ser mudada à esquerda.
Este é o resultado. Para selecionar, aperte "@src@".
Aplicando...
Não dá para salvar, restou: {0}
Pronto. Arquivos: {0}, trocas no total: {1}. Aberto: {2}, trocas: {3}.
digitalização com texto, p. {0} - confira a olho se tudo foi apagado
Página {0}
oculto
documento
Pessoa
Conta
Cartão
Telefone
Número
Endereço
Cidade
Documento
Data de nascimento
Conta fiscal
Parecido com a máscara
Texto
Português`,
nl: `Lastik
Masker
openen
opslaan
Opgeslagen masker openen
Het masker bevat je echte gegevens. Deel het nooit samen met de documenten
Hoe werkt het
Selecteer tekst in het document en die verschijnt hier.
rij
Nog niet verborgen, lijkt persoonlijk
Alles in het masker
Ontvangers en omschrijvingen, lees even na
Organisaties, mogen blijven
Bestanden
bestanden
map
Toepassen
PDF kiezen
Map kiezen
of zet bestanden hier neer, één of veel. Alles blijft op deze computer.
Tekst selecteren
Naam, nummer, adres: selecteer met de muis, verdwijnt in alle bestanden
Plek afdekken
Handtekening, QR-code, stempel, scan: trek een kader
Origineel
Het document zoals het was. Hier selecteer je
Resultaat
Zo wordt het document met het masker
Controleer: zo gaat het bestand eruitzien.
Klopt, opslaan
Terug naar bewerken
PDF-wachtwoord
Sluiten
Annuleren
Opslaan
Alle {0} opslaan
tekst voor AI
Bestanden openen
Zet een PDF, een hele stapel of een map neer. Ze verschijnen linksonder in de lijst. Eén masker geldt voor alle bestanden.
Naam, nummer, adres: sleep er met de muis overheen. De tekst komt links in het masker, typ ernaast de vervanging. Leeg = gewist. Eén klik pakt één woord.
Voor wat je niet kunt typen: handtekening, QR-code, stempel, scan. Trek een kader. Het geldt op deze pagina; vink "@allP@" aan in de kaderrij om dezelfde plek overal af te dekken.
Hints nalopen
Een stippelkader met "?" betekent: gevonden, maar nog NIET verborgen. Klik erop en het wordt geel, dan staat het in het masker. Dat kan ook in de lijst links. De rode "!" is het belangrijkst.
Controleren en opslaan
"@src@" is het document zoals het was, "@res@" zoals het wordt. Na "@save2@" zie je eerst het resultaat. Klopt het, dan komen de bestanden in een nieuwe map. Originelen veranderen niet.
Streep naast het bestand
geen hints
bekijk de hints
iets belangrijks niet verborgen of scan
Het masker wordt niet onthouden. Sla het op met de knop linksboven.
wachtwoord nodig
gaat niet open
Het masker is gewijzigd. "@apply@" toont het nieuwe resultaat.
Deze tekens ontbreken in het lettertype en worden blokjes: {0}
Gevonden in alle bestanden. Klik om te tonen
verbergen
vervangen door
Kader, p. {0}
alle
Deze plek op elke pagina afdekken
Verwijderen
In alle bestanden verbergen
Niet persoonlijk, niet meer tonen
in de bestandsnaam
bevat PESEL of NIP
bestanden: {0}
Overgeslagen terughalen ({0})
Het huidige masker is niet opgeslagen. Vervangen?
Masker geopend, rijen: {0}.
Dit is geen maskerbestand.
Lezen {0} van {1}...
vervangen: {0}
belangrijk en niet verborgen: {0}
lijkt persoonlijk: {0}
p. {0} is een afbeelding zonder kader
scan, controleer zelf
scan
nog {0}
wachtwoord
fout
niet opgeslagen
nog aanwezig: {0}
Het masker is na het opslaan gewijzigd. Sla opnieuw op.
Geen nieuwe PDF's hier.
Dit is een afbeelding zonder tekst. Druk op "@mArea@" en trek een kader.
Stippels met "?" zijn nog NIET verborgen: klik erop en ze worden geel. Geel staat al in het masker. Selecteer de rest met de muis.
Geel staat al in het masker. Selecteer met de muis om meer te verbergen.
{0}: vul het wachtwoord in. Het wordt ook op de andere bestanden geprobeerd.
Onjuist wachtwoord.
Wordt opgeslagen: {0}.
Kies PDF of tekst
Andere bestanden ({0}) worden niet opgeslagen.
Worden niet opgeslagen (scan zonder kader, wachtwoord of fout): {0}
Bestanden met onbekeken hints of scan: {0}. Opslaan kan, maar loop liever eerst de lijst na.
De plek kies je in het volgende venster.
Waar: nieuwe map in "{0}". Originelen veranderen niet.
Waar: je kiest een map, daarin komt een nieuwe. Originelen veranderen niet.
browserdownloads
alle bestanden: {0}
alleen het geopende: {0}
De map ging niet open: {0}
Opslaan {0} van {1}
Bestanden opgeslagen: {0}. Waar: {1}
Niet opgeslagen: {0}
Alleen het geopende bestand was gekozen. Niet opgeslagen: {0}
Eén masker voor alle bestanden: {0}. De andere kun je links openen en ook bekijken.
Nog niet verborgen. Klik om te verbergen
Verborgen: {0} → {1}. De vervanging kun je links wijzigen.
Dit is het resultaat. Druk op "@src@" om te selecteren.
Toepassen...
Opslaan kan niet, nog aanwezig: {0}
Klaar. Bestanden: {0}, totaal vervangen: {1}. Geopend: {2}, vervangen: {3}.
scan met tekst, p. {0} - controleer zelf of alles gewist is
Pagina {0}
verborgen
document
Persoon
Rekening
Kaart
Telefoon
Nummer
Adres
Plaats
Identiteit
Geboortedatum
Belastingrekening
Lijkt op masker
Tekst
Nederlands`,
cs: `Lastik
Maska
otevřít
uložit
Otevřít uloženou masku
V masce jsou tvoje skutečné údaje, nedávej ji spolu s dokumenty
Jak to použít
Označ text v dokumentu a objeví se tady.
řádek
Ještě neskryto, vypadá osobně
Vše do masky
Příjemci a účely, přečti si
Organizace, mohou zůstat
Soubory
soubory
složka
Použít
Vybrat PDF
Vybrat složku
nebo sem přetáhni soubory, jeden či celou dávku. Vše zůstává v tomto počítači.
Označit text
Jméno, číslo, adresa: označ myší, skryje se ve všech souborech
Zakrýt místo
Podpis, QR kód, razítko, sken: nakresli rámeček
Originál
Dokument, jak byl. Tady se označuje
Výsledek
Jak bude dokument vypadat s maskou
Zkontroluj: takhle bude vypadat hotový soubor.
V pořádku, uložit
Zpět k úpravám
Heslo k PDF
Zavřít
Zrušit
Uložit
Uložit všechny ({0})
text pro AI
Otevři soubory
Přetáhni sem jedno PDF, dávku nebo vyber složku. Objeví se v seznamu vlevo dole. Jedna maska platí pro všechny.
Jméno, číslo, adresa: přejeď myší. Text se dostane do masky vlevo, vedle napiš náhradu. Prázdné = smaže se. Kliknutí vezme jedno slovo.
Pro to, co nejde napsat: podpis, QR kód, razítko, sken. Nakresli rámeček. Platí na této stránce; pro stejné místo na všech zaškrtni v řádku rámečku „@allP@".
Projdi nápovědy
Čárkovaný rámeček s „?" - nalezeno, ale ještě NENÍ skryto. Klikni a zežloutne, tedy je v masce. Stejně to funguje v seznamu vlevo. Červený „!" je nejdůležitější.
Zkontrolovat a uložit
„@src@" je dokument, jak byl, „@res@" jaký bude. Po stisku „@save2@" nejdřív uvidíš výsledek. Když je v pořádku, hotové soubory půjdou do nové složky. Originály se nemění.
Proužek u souboru
žádné nápovědy
podívej se na nápovědy
neskryto něco důležitého nebo sken
Maska se sama nepamatuje, ulož ji tlačítkem vlevo nahoře.
je potřeba heslo
nelze otevřít
Maska se změnila. „@apply@" ukáže nový výsledek.
Tyto znaky v písmu nejsou, budou z nich čtverečky: {0}
Nalezeno ve všech souborech. Klikni pro zobrazení
skrýt
nahradit
Rámeček, s. {0}
všechny
Zakrýt toto místo na každé stránce
Odebrat
Skrýt ve všech souborech
Není osobní, už neukazovat
v názvu souboru
obsahuje PESEL nebo NIP
souborů: {0}
Vrátit skryté nápovědy ({0})
Současná maska není uložená. Nahradit ji?
Maska otevřena, řádků: {0}.
Tohle není soubor masky.
Čtu {0} z {1}...
náhrad: {0}
neskryto důležité: {0}
vypadá osobně: {0}
s. {0} - obrázek bez rámečku
sken, zkontroluj očima
sken
ještě {0}
heslo
chyba
neuloženo
zbývá: {0}
Maska se po uložení změnila. Ulož znovu.
Nejsou tu nová PDF.
Tohle je obrázek bez textu. Stiskni „@mArea@" a nakresli rámeček.
Čárkované s „?" ještě NENÍ skryto: klikni a zežloutne. Žluté už je v masce. Ostatní označuj myší.
Žluté už je v masce. Chceš-li skrýt další, označ to myší.
{0}: zadej heslo. Vyzkouší se i u ostatních souborů.
Špatné heslo.
Uloží se: {0}.
Vyber PDF nebo text
Ostatní soubory ({0}) se neuloží.
Neuloží se (sken bez rámečku, heslo nebo chyba): {0}
Souborů s neprojitými nápovědami nebo skenem: {0}. Uložit lze, ale raději nejdřív projdi seznam vlevo.
Místo vybereš v dalším okně.
Kam: nová složka v „{0}". Originály se nemění.
Kam: vybereš složku a v ní vznikne nová. Originály se nemění.
stažené soubory prohlížeče
všechny soubory: {0}
jen otevřený: {0}
Složku nelze otevřít: {0}
Ukládám {0} z {1}
Uloženo souborů: {0}. Kde: {1}
Neuloženo: {0}
Byl vybrán jen otevřený soubor. Neuloženo: {0}
Jedna maska pro všechny soubory: {0}. Ostatní můžeš otevřít vlevo a také zkontrolovat.
Ještě neskryto. Klikni pro skrytí
Skryto: {0} → {1}. Náhradu lze změnit vlevo.
Tohle je výsledek. Pro označování stiskni „@src@".
Používám...
Nelze uložit, zbývá: {0}
Hotovo. Souborů: {0}, náhrad celkem: {1}. Otevřen {2}, náhrad: {3}.
sken s textem, s. {0} - zkontroluj očima, zda je vše smazáno
Strana {0}
skryto
dokument
Osoba
Účet
Karta
Telefon
Číslo
Adresa
Město
Doklad
Datum narození
Daňový účet
Podobné masce
Text
Čeština`,
ro: `Lastik
Mască
deschide
salvează
Deschide o mască salvată
Masca are datele tale reale. Nu o da împreună cu documentele
Cum se folosește
Selectează text în document și va apărea aici.
rând
Încă neascuns, pare personal
Tot în mască
Destinatari și descrieri, citește
Organizații, pot rămâne
Fișiere
fișiere
dosar
Aplică
Alege PDF
Alege dosar
sau trage fișierele aici, unul sau mai multe. Totul rămâne pe acest calculator.
Selectează text
Nume, număr, adresă: selectează cu mouse-ul și dispare în toate fișierele
Acoperă zona
Semnătură, cod QR, ștampilă, scan: desenează un chenar
Original
Documentul așa cum era. Aici selectăm
Rezultat
Cum va arăta documentul cu masca
Verifică: așa va arăta fișierul final.
E bine, salvează
Înapoi la editare
Parola PDF
Închide
Anulează
Salvează
Salvează toate ({0})
text pentru AI
Deschide fișierele
Trage un PDF, mai multe sau alege un dosar. Apar în lista din stânga jos. O singură mască pentru toate.
Nume, număr, adresă: trage mouse-ul peste ele. Textul intră în masca din stânga, scrie alături înlocuirea. Gol = șters. Un clic ia un cuvânt.
Pentru ce nu se poate scrie: semnătură, cod QR, ștampilă, scan. Desenează un chenar. E valabil pe pagina asta; ca să acoperi același loc peste tot, bifează „@allP@" pe rândul chenarului.
Verifică sugestiile
Un chenar punctat cu „?" înseamnă găsit, dar încă NEascuns. Apasă pe el și devine galben, adică e în mască. La fel în lista din stânga. „!" roșu este cel mai important.
Verifică și salvează
„@src@" este documentul așa cum era, „@res@" cum va fi. La „@save2@" vezi întâi rezultatul. Dacă e bine, fișierele merg într-un dosar nou. Originalele nu se schimbă.
Dunga de lângă fișier
fără sugestii
vezi sugestiile
ceva important neascuns sau scan
Masca nu se ține minte singură. Salveaz-o cu butonul din stânga sus.
trebuie parolă
nu se deschide
Masca s-a schimbat. „@apply@" arată noul rezultat.
Aceste caractere lipsesc din font și vor fi pătrățele: {0}
Găsit în toate fișierele. Apasă pentru a vedea
ascunde
înlocuiește cu
Chenar, p. {0}
toate
Acoperă locul acesta pe fiecare pagină
Elimină
Ascunde în toate fișierele
Nu e personal, nu mai arăta
în numele fișierului
conține PESEL sau NIP
fișiere: {0}
Readu sugestiile ignorate ({0})
Masca actuală nu e salvată. O înlocuiești?
Mască deschisă, rânduri: {0}.
Acesta nu e un fișier de mască.
Citesc {0} din {1}...
înlocuiri: {0}
important neascuns: {0}
pare personal: {0}
p. {0} - imagine fără chenar
scan, verifică din ochi
scan
încă {0}
parolă
eroare
nesalvat
a rămas: {0}
Masca s-a schimbat după salvare. Salvează din nou.
Nu sunt PDF-uri noi aici.
E o imagine, nu are text. Apasă „@mArea@" și desenează un chenar.
Punctatul cu „?" încă NU e ascuns: apasă și devine galben. Galbenul e deja în mască. Restul selectează cu mouse-ul.
Galbenul e deja în mască. Ca să ascunzi altceva, selectează cu mouse-ul.
{0}: scrie parola. Va fi încercată și la celelalte fișiere.
Parolă greșită.
Se va salva: {0}.
Alege PDF sau text
Celelalte fișiere ({0}) nu se vor salva.
Nu se vor salva (scan fără chenar, parolă sau eroare): {0}
Fișiere cu sugestii nevăzute sau scan: {0}. Poți salva, dar mai bine parcurge întâi lista.
Vei alege locul în fereastra următoare.
Unde: dosar nou în „{0}". Originalele nu se schimbă.
Unde: alegi un dosar și în el apare unul nou. Originalele nu se schimbă.
descărcările browserului
toate fișierele: {0}
doar cel deschis: {0}
Dosarul nu s-a deschis: {0}
Salvez {0} din {1}
Fișiere salvate: {0}. Unde: {1}
Nesalvate: {0}
A fost ales doar fișierul deschis. Nesalvate: {0}
O mască pentru toate fișierele: {0}. Pe celelalte le poți deschide în stânga și verifica.
Încă neascuns. Apasă pentru a ascunde
Ascuns: {0} → {1}. Înlocuirea se schimbă în stânga.
Acesta e rezultatul. Ca să selectezi, apasă „@src@".
Aplic...
Nu se poate salva, a rămas: {0}
Gata. Fișiere: {0}, înlocuiri în total: {1}. Deschis: {2}, înlocuiri: {3}.
scan cu text, p. {0} - verifică din ochi dacă totul e șters
Pagina {0}
ascuns
document
Persoană
Cont
Card
Telefon
Număr
Adresă
Oraș
Act
Data nașterii
Cont fiscal
Asemănător cu masca
Text
Română`,
tr: `Lastik
Maske
aç
kaydet
Kayıtlı maskeyi aç
Maskede gerçek bilgilerin var, belgelerle birlikte paylaşma
Nasıl kullanılır
Belgede metin seç, burada görünür.
satır
Henüz gizlenmedi, kişisel görünüyor
Hepsini maskeye ekle
Alıcılar ve açıklamalar, oku
Kurumlar, kalabilir
Dosyalar
dosya
klasör
Uygula
PDF seç
Klasör seç
veya dosyaları buraya bırak, bir tane ya da toplu. Her şey bu bilgisayarda kalır.
Metin seç
Ad, numara, adres: fareyle seç, tüm dosyalarda gizlenir
Alanı kapat
İmza, QR kod, mühür, tarama: çerçeve çiz
Orijinal
Belgenin ilk hali. Seçim burada yapılır
Sonuç
Maskeden sonra belge nasıl olacak
Kontrol et: hazır dosya böyle görünecek.
Doğru, kaydet
Düzenlemeye dön
PDF parolası
Kapat
İptal
Kaydet
Tümünü kaydet ({0})
yapay zeka için metin
Dosyaları aç
Bir PDF, toplu dosya bırak ya da klasör seç. Sol altta listede görünürler. Tek maske tüm dosyalar için geçerli.
Ad, numara, adres: fareyle üzerinden geç. Metin soldaki maskeye girer, yanına yerine ne yazılacağını yaz. Boşsa silinir. Tıklama tek kelime alır.
Yazılamayan şeyler için: imza, QR kod, mühür, tarama. Çerçeve çiz. Bu sayfada geçerlidir; aynı yeri her sayfada kapatmak için çerçeve satırında "@allP@" kutusunu işaretle.
İpuçlarını kontrol et
"?" işaretli kesikli çerçeve: bulundu ama henüz GİZLENMEDİ. Tıkla, sarı olur ve maskeye girer. Soldaki listede de aynı. Kırmızı "!" en önemlisidir.
Kontrol et ve kaydet
"@src@" belgenin ilk hali, "@res@" olacağı hali. "@save2@" dediğinde önce sonucu görürsün. Doğruysa hazır dosyalar yeni bir klasöre gider. Orijinaller değişmez.
Dosyanın yanındaki şerit
ipucu yok
ipuçlarına bak
önemli bir şey gizlenmedi veya tarama
Maske kendiliğinden saklanmaz, sol üstteki düğmeyle kaydet.
parola gerekli
açılmıyor
Maske değişti. "@apply@" yeni sonucu gösterir.
Bu karakterler yazı tipinde yok, kutucuk olacak: {0}
Tüm dosyalarda bulundu. Göstermek için tıkla
gizle
yerine yaz
Çerçeve, s. {0}
tümü
Bu yeri her sayfada kapat
Kaldır
Tüm dosyalarda gizle
Kişisel değil, bir daha gösterme
dosya adında
içinde PESEL veya NIP var
dosya: {0}
Geçilenleri geri getir ({0})
Mevcut maske kaydedilmedi. Değiştirilsin mi?
Maske açıldı, satır: {0}.
Bu bir maske dosyası değil.
Okunuyor {0} / {1}...
değişiklik: {0}
önemli, gizlenmedi: {0}
kişisel görünüyor: {0}
s. {0} çerçevesiz resim
tarama, gözle kontrol et
tarama
{0} daha
parola
hata
kaydedilmedi
kalan: {0}
Maske kayıttan sonra değişti. Yeniden kaydet.
Burada yeni PDF yok.
Bu bir resim, metin yok. "@mArea@" düğmesine bas ve çerçeve çiz.
"?" işaretli kesikli alan henüz GİZLENMEDİ: tıkla, sarı olur. Sarı zaten maskede. Kalanını fareyle seç.
Sarı zaten maskede. Başka bir şey gizlemek için fareyle seç.
{0}: parolayı yaz. Diğer dosyalarda da denenecek.
Parola yanlış.
Kaydedilecek: {0}.
PDF veya metin seç
Diğer dosyalar ({0}) kaydedilmeyecek.
Kaydedilmeyecek (çerçevesiz tarama, parola veya hata): {0}
Bakılmamış ipucu veya tarama olan dosya: {0}. Kaydedebilirsin, ama önce listeye bakmak daha iyi.
Yeri sonraki pencerede seçeceksin.
Nereye: "{0}" içinde yeni klasör. Orijinaller değişmez.
Nereye: bir klasör seçersin, içinde yenisi oluşur. Orijinaller değişmez.
tarayıcı indirmeleri
tüm dosyalar: {0}
yalnızca açık olan: {0}
Klasör açılamadı: {0}
Kaydediliyor {0} / {1}
Kaydedilen dosya: {0}. Yer: {1}
Kaydedilmedi: {0}
Yalnızca açık dosya seçildi. Kaydedilmeyen: {0}
Tüm dosyalar için tek maske: {0}. Diğerlerini soldan açıp kontrol edebilirsin.
Henüz gizlenmedi. Gizlemek için tıkla
Gizlendi: {0} → {1}. Yerine yazılanı solda değiştirebilirsin.
Bu sonuç. Seçmeye devam için "@src@" düğmesine bas.
Uygulanıyor...
Kaydedilemez, kalan: {0}
Hazır. Dosya: {0}, toplam değişiklik: {1}. Açık: {2}, değişiklik: {3}.
metinli tarama, s. {0} - her şey silinmiş mi gözle bak
Sayfa {0}
gizli
belge
Kişi
Hesap
Kart
Telefon
Numara
Adres
Şehir
Kimlik
Doğum tarihi
Vergi hesabı
Maskeye benziyor
Metin
Türkçe`,
zh: `Lastik
遮罩
打开
保存
打开已保存的遮罩
遮罩里有你的真实信息，不要和文档一起交给别人
使用方法
在文档中选中文字，它会出现在这里。
行
尚未隐藏，疑似个人信息
全部加入遮罩
收款人和附言，请看一遍
机构，可以保留
文件
文件
文件夹
应用
选择 PDF
选择文件夹
或把文件拖到这里，一个或一批都行。所有内容都留在这台电脑上。
选中文字
姓名、号码、地址：用鼠标选中，所有文件里都会隐藏
遮盖区域
签名、二维码、印章、扫描件：画一个框
原文
原来的文档，在这里选择
结果
加上遮罩后的文档
请检查：完成的文件就是这个样子。
没问题，保存
返回编辑
PDF 密码
关闭
取消
保存
全部保存 {0}
给 AI 的文本
打开文件
拖入一个 PDF、一批文件或选择文件夹。它们会显示在左下方的列表中。一个遮罩适用于所有文件。
姓名、号码、地址：用鼠标拖过它。文字会进入左侧遮罩，在旁边填写替换内容。留空则擦除。单击选中一个词。
用于无法输入的内容：签名、二维码、印章、扫描件。画一个框。只对本页有效；要遮盖每一页的同一位置，请在该框的行里勾选“@allP@”。
查看提示
带“?”的虚线框表示已找到但尚未隐藏。点击后变黄，即已加入遮罩。左侧列表也一样。红色“!”最重要。
检查并保存
“@src@”是原来的文档，“@res@”是处理后的样子。按“@save2@”会先显示结果。确认后，文件会放进新文件夹。原文件不会改动。
文件旁的色条
没有提示
请查看提示
重要信息未隐藏或为扫描件
遮罩不会自动记住，请用左上角的按钮保存。
需要密码
无法打开
遮罩已更改。按“@apply@”查看新结果。
字体中没有这些字符，会显示为方框：{0}
在所有文件中找到。点击显示
隐藏
替换为
框，第 {0} 页
全部
在每一页遮盖此位置
移除
在所有文件中隐藏
不是个人信息，不再显示
在文件名中
内含 PESEL 或 NIP
文件：{0}
恢复已忽略的 ({0})
当前遮罩尚未保存。要替换吗？
遮罩已打开，行数：{0}。
这不是遮罩文件。
正在读取 {0} / {1}...
替换：{0}
重要信息未隐藏：{0}
疑似个人信息：{0}
第 {0} 页是没有框的图片
扫描件，请目视检查
扫描件
还有 {0}
密码
错误
未保存
仍存在：{0}
保存后遮罩有更改，请重新保存。
这里没有新的 PDF。
这是图片，没有文字。请按“@mArea@”画一个框。
带“?”的虚线尚未隐藏：点击后变黄。黄色表示已在遮罩中。其他内容用鼠标选中。
黄色表示已在遮罩中。要隐藏更多内容，请用鼠标选中。
{0}：请输入密码。其他文件也会尝试同一密码。
密码不正确。
将保存：{0}。
请选择 PDF 或文本
其他文件 ({0}) 不会保存。
不会保存（无框扫描件、密码或错误）：{0}
有未查看提示或扫描件的文件：{0}。可以保存，但最好先看一遍左侧列表。
在下一个窗口选择位置。
位置：“{0}”中的新文件夹。原文件不会改动。
位置：选择一个文件夹，其中会新建一个。原文件不会改动。
浏览器下载
所有文件：{0}
仅当前打开的：{0}
无法打开文件夹：{0}
正在保存 {0} / {1}
已保存文件：{0}。位置：{1}
未保存：{0}
只选择了当前文件。未保存：{0}
所有文件共用一个遮罩：{0}。也可以在左侧打开其他文件检查。
尚未隐藏。点击隐藏
已隐藏：{0} → {1}。可在左侧更改替换内容。
这是结果。要继续选择，请按“@src@”。
正在应用...
无法保存，仍存在：{0}
完成。文件：{0}，共替换：{1}。当前打开 {2}，替换：{3}。
带文字的扫描件，第 {0} 页 - 请目视检查是否全部擦除
第 {0} 页
已隐藏
文档
人员
账户
卡
电话
号码
地址
城市
证件
出生日期
税务账户
与遮罩相似
文本
中文`,
ja: `Lastik
マスク
開く
保存
保存したマスクを開く
マスクには本当の情報が入っています。文書と一緒に渡さないでください
使い方
文書の文字を選ぶと、ここに表示されます。
行
まだ隠していません（個人情報の可能性）
すべてマスクへ
受取人と摘要、確認してください
組織、残して大丈夫
ファイル
ファイル
フォルダー
適用
PDF を選ぶ
フォルダーを選ぶ
またはここにファイルをドロップ。1 つでも複数でも可。すべてこのパソコンに残ります。
文字を選ぶ
名前、番号、住所：マウスで選ぶと全ファイルで隠れます
場所を塗る
署名、QR コード、印鑑、スキャン：枠で囲みます
元の文書
元のままの文書。ここで選びます
結果
マスクをかけた後の文書
確認：完成したファイルはこうなります。
問題なし、保存
編集に戻る
PDF のパスワード
閉じる
キャンセル
保存
すべて保存 {0}
AI 用テキスト
ファイルを開く
PDF を 1 つ、複数、またはフォルダーで入れます。左下の一覧に出ます。マスクは全ファイル共通です。
名前、番号、住所：マウスでなぞります。左のマスクに入るので、横に置き換える言葉を書きます。空なら消えます。クリックで 1 語を選びます。
入力できないもの用：署名、QR コード、印鑑、スキャン。枠で囲みます。このページだけに効きます。全ページの同じ場所を塗るには、枠の行の「@allP@」にチェックします。
ヒントを確認
「?」付きの点線は、見つけたがまだ隠していないものです。クリックすると黄色になり、マスクに入ります。左の一覧でも同じです。赤い「!」が最も重要です。
確認して保存
「@src@」は元の文書、「@res@」は完成後の姿です。「@save2@」を押すと先に結果が出ます。問題なければ新しいフォルダーに保存します。元のファイルは変わりません。
ファイル横の帯
ヒントなし
ヒントを見る
重要なものが隠れていない、またはスキャン
マスクは自動では記憶されません。左上のボタンで保存してください。
パスワードが必要
開けません
マスクが変わりました。「@apply@」で新しい結果を表示します。
フォントにない文字は四角になります：{0}
全ファイルで見つかった数。クリックで表示
隠す
置き換え
枠、{0} ページ
全部
全ページでこの場所を塗る
削除
全ファイルで隠す
個人情報ではない、今後表示しない
ファイル名の中
PESEL または NIP を含む
ファイル：{0}
無視したものを戻す ({0})
現在のマスクは未保存です。置き換えますか？
マスクを開きました。行数：{0}
これはマスクのファイルではありません。
読み込み中 {0} / {1}...
置換：{0}
重要、未処理：{0}
個人情報の可能性：{0}
{0} ページは枠のない画像
スキャン、目で確認
スキャン
あと {0}
パスワード
エラー
未保存
残り：{0}
保存後にマスクが変わりました。もう一度保存してください。
新しい PDF はありません。
画像なので文字がありません。「@mArea@」を押して枠で囲んでください。
「?」付きの点線はまだ隠れていません。クリックすると黄色になります。黄色はマスク済みです。ほかはマウスで選びます。
黄色はマスク済みです。さらに隠すにはマウスで選びます。
{0}：パスワードを入力してください。ほかのファイルにも試します。
パスワードが違います。
保存する内容：{0}
PDF かテキストを選んでください
ほかのファイル ({0}) は保存されません。
保存されません（枠なしスキャン、パスワード、エラー）：{0}
未確認のヒントかスキャンがあるファイル：{0}。保存できますが、先に左の一覧の確認をおすすめします。
場所は次の画面で選びます。
保存先：「{0}」の中の新しいフォルダー。元のファイルは変わりません。
保存先：選んだフォルダーの中に新しく作ります。元のファイルは変わりません。
ブラウザーのダウンロード
全ファイル：{0}
開いているものだけ：{0}
フォルダーを開けません：{0}
保存中 {0} / {1}
保存したファイル：{0}。場所：{1}
未保存：{0}
開いているファイルだけを選びました。未保存：{0}
マスクは全ファイル共通：{0}。ほかのファイルも左から開いて確認できます。
まだ隠していません。クリックで隠す
隠しました：{0} → {1}。置き換えは左で変更できます。
これは結果です。続けて選ぶには「@src@」を押します。
適用中...
保存できません。残り：{0}
完了。ファイル：{0}、置換の合計：{1}。表示中 {2}、置換：{3}
文字付きスキャン、{0} ページ - 全部消えたか目で確認
{0} ページ
非表示
文書
人物
口座
カード
電話
番号
住所
都市
身分証
生年月日
税務口座
マスクに類似
テキスト
日本語` };
export const D = {}; for (const [l, s] of Object.entries(S)) { const a = s.split("\n"); if (a.length !== K.length) throw Error(`${l}: ${a.length} != ${K.length}`); D[l] = Object.fromEntries(K.map((k, i) => [k, a[i]])); }
const X = {"en": ["Undo", "sheets of a different size, check the frame on p. {0}", "The password is removed from finished files.", "On a phone: up to {0} pages at a time. Open larger documents on a computer."], "ru": ["Отменить", "лист другого размера, проверь рамку на стр. {0}", "С готовых файлов пароль снимается.", "На телефоне - до {0} страниц за раз. Большие документы открывай на компьютере."], "uk": ["Скасувати дію", "аркуш іншого розміру, перевір рамку на стор. {0}", "З готових файлів пароль знімається.", "На телефоні - до {0} сторінок за раз. Більші документи відкривай на комп'ютері."], "pl": ["Cofnij", "inny rozmiar kartki, sprawdź ramkę na str. {0}", "Gotowe pliki nie mają już hasła.", "Na telefonie do {0} stron naraz. Większe dokumenty otwórz na komputerze."], "de": ["Rückgängig", "andere Blattgröße, Rahmen prüfen auf S. {0}", "Fertige Dateien haben kein Passwort mehr.", "Am Handy bis zu {0} Seiten auf einmal. Größere Dokumente bitte am Computer öffnen."], "fr": ["Annuler l'action", "format de page différent, vérifiez le cadre p. {0}", "Le mot de passe est retiré des fichiers finis.", "Sur téléphone : {0} pages au maximum à la fois. Ouvrez les documents plus longs sur un ordinateur."], "es": ["Deshacer", "hoja de otro tamaño, revisa el marco en pág. {0}", "Los archivos finales quedan sin contraseña.", "En el teléfono, hasta {0} páginas a la vez. Abre los documentos más grandes en un ordenador."], "it": ["Annulla azione", "foglio di formato diverso, controlla il riquadro a p. {0}", "I file finiti restano senza password.", "Sul telefono fino a {0} pagine alla volta. Apri i documenti più grandi al computer."], "pt": ["Desfazer", "folha de outro tamanho, confira a moldura na p. {0}", "Os arquivos finais ficam sem senha.", "No celular, até {0} páginas por vez. Abra documentos maiores no computador."], "nl": ["Ongedaan maken", "ander paginaformaat, controleer het kader op p. {0}", "Het wachtwoord wordt van de bestanden verwijderd.", "Op een telefoon tot {0} pagina's tegelijk. Open grotere documenten op een computer."], "cs": ["Zpět", "jiný formát listu, zkontroluj rámeček na s. {0}", "Hotové soubory už nemají heslo.", "Na telefonu nejvýš {0} stránek najednou. Větší dokumenty otevři na počítači."], "ro": ["Anulează acțiunea", "foaie de altă mărime, verifică chenarul la p. {0}", "Fișierele finale rămân fără parolă.", "Pe telefon, până la {0} pagini odată. Deschide documentele mai mari pe calculator."], "tr": ["Geri al", "farklı sayfa boyutu, çerçeveyi kontrol et: s. {0}", "Hazır dosyalarda parola kaldırılır.", "Telefonda bir seferde en çok {0} sayfa. Daha büyük belgeleri bilgisayarda aç."], "zh": ["撤销", "页面尺寸不同，请检查第 {0} 页的框", "完成的文件不再有密码。", "手机上每次最多 {0} 页。更大的文档请在电脑上打开。"], "ja": ["元に戻す", "用紙サイズが違います。{0} ページの枠を確認してください", "完成したファイルのパスワードは外れます。", "スマートフォンでは一度に {0} ページまで。大きな文書はパソコンで開いてください。"]};
for (const l in X) ["undo", "sizes", "pwOff", "phone"].forEach((k, i) => D[l][k] = X[l][i]);
const LY = {"en": "hidden layers are shown now, check them too", "ru": "скрытые слои теперь видны, проверь и их", "uk": "приховані шари тепер видно, перевір і їх", "pl": "ukryte warstwy są teraz widoczne, sprawdź je też", "de": "ausgeblendete Ebenen sind jetzt sichtbar, bitte mit prüfen", "fr": "les calques masqués sont maintenant visibles, vérifiez-les aussi", "es": "las capas ocultas ahora se ven, revísalas también", "it": "i livelli nascosti ora sono visibili, controlla anche quelli", "pt": "as camadas ocultas agora aparecem, confira também", "nl": "verborgen lagen zijn nu zichtbaar, controleer die ook", "cs": "skryté vrstvy jsou teď vidět, zkontroluj i je", "ro": "straturile ascunse sunt acum vizibile, verifică-le și pe ele", "tr": "gizli katmanlar artık görünüyor, onları da kontrol et", "zh": "隐藏图层现已显示，也请检查", "ja": "非表示レイヤーも表示しています。あわせて確認してください"};
for (const l in LY) D[l].layers = LY[l];
export const LANGS = Object.entries(D).map(([k, d]) => [k, d.lang]);
let cur = "en";
export const setLang = l => cur = D[l] ? l : "en", lang = () => cur;
export const t = (k, ...a) => (D[cur][k] ?? D.en[k]).replace(/@(\w+)@/g, (_, q) => D[cur][q]).replace(/\{(\d)\}/g, (_, i) => a[i] ?? "");
const KN = { "Человек": "kPerson", "Счёт": "kAcc", "Карта": "kCard", "Телефон": "kTel", "Номер": "kNum", "Адрес": "kAdr", "Город": "kCity", "Документ": "kDoc", "Дата рождения": "kDob", "Налоговый счёт": "kTax", "Похоже на маску": "kKin", "Вписано": "kText" };
export const kind = k => KN[k] ? t(KN[k]) : k; // подпись на экране
export const label = k => { k = k === "Похоже на маску" ? "Человек" : k; const d = /zh|ja/.test(cur) ? D.en : D[cur]; return KN[k] ? d[KN[k]] : k; }; // слово, которое попадёт в PDF: иероглифов в шрифте нет
export const guess = list => { for (const l of list) { const s = l.toLowerCase().split("-")[0]; if (D[s]) return s; } return "en"; };
