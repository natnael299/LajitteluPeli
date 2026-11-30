-- Kierrätysmestari: pelin lähtötietokanta (MariaDB / MySQL)
--
-- Valmiina: ylläpitäjä, jäteastiat, aihealueet ja 48 esinettä.
-- Ylläpitäjä: tunnus Olli Opettaja, salasana Taitaja2027! (Argon2id-tiiviste).
-- Tulosten taulun suunnittelet ja luot itse. Valmiita tietoja ei saa poistaa.

CREATE DATABASE IF NOT EXISTS kierratysmestari CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE kierratysmestari;

DROP TABLE IF EXISTS esineet;
DROP TABLE IF EXISTS aihealueet;
DROP TABLE IF EXISTS astiat;
DROP TABLE IF EXISTS yllapitajat;

CREATE TABLE yllapitajat (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tunnus VARCHAR(60) NOT NULL UNIQUE,
  salasana VARCHAR(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO yllapitajat (tunnus, salasana) VALUES
('Olli Opettaja', '$argon2id$v=19$m=65536,t=4,p=1$YTguSm8ya0dQSW9IZUpEOQ$QlUXjITwC0uDIhroH6CiiZN6GXOwVgiSSTapR8qWf88');

CREATE TABLE astiat (
  id INT PRIMARY KEY,
  nimi VARCHAR(40) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO astiat (id, nimi) VALUES
(1, 'Biojäte'),
(2, 'Kartonki'),
(3, 'Paperi'),
(4, 'Muovi'),
(5, 'Lasi'),
(6, 'Metalli'),
(7, 'Sekajäte'),
(8, 'Vaarallinen jäte');

CREATE TABLE aihealueet (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nimi VARCHAR(60) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO aihealueet (id, nimi) VALUES
(1, 'Keittiö'),
(2, 'Kylpyhuone'),
(3, 'Koulu ja toimisto'),
(4, 'Piha ja mökki');

CREATE TABLE esineet (
  id INT AUTO_INCREMENT PRIMARY KEY,
  aihealue_id INT NOT NULL,
  nimi VARCHAR(100) NOT NULL,
  astia_id INT NOT NULL COMMENT 'oikea jäteastia',
  selitys VARCHAR(255) NOT NULL COMMENT 'näytetään väärän vastauksen jälkeen',
  CONSTRAINT fk_esine_alue FOREIGN KEY (aihealue_id) REFERENCES aihealueet(id),
  CONSTRAINT fk_esine_astia FOREIGN KEY (astia_id) REFERENCES astiat(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO esineet (id, aihealue_id, nimi, astia_id, selitys) VALUES
(1, 1, 'Banaaninkuori', 1, 'Kaikki ruoantähteet ja hedelmien kuoret kuuluvat biojätteeseen.'),
(2, 1, 'Kahvinporot ja suodatinpussi', 1, 'Suodatinpussi on paperia ja maatuu porojen mukana.'),
(3, 1, 'Tyhjä maitotölkki', 2, 'Huuhdeltu ja litistetty nestepakkaus on kartonkia.'),
(4, 1, 'Pizzalaatikko', 2, 'Pahvilaatikko kartonkiin, ruoantähteet ensin biojätteeseen.'),
(5, 1, 'Jogurttipurkki (muovi)', 4, 'Tyhjä muovipakkaus muovinkeräykseen, huuhtelu riittää kevyesti.'),
(6, 1, 'Tyhjä hillopurkki (lasi)', 5, 'Lasipurkit ja -pullot lasinkeräykseen, kansi metalliin.'),
(7, 1, 'Tyhjä säilyketölkki', 6, 'Metallinen tölkki metallinkeräykseen.'),
(8, 1, 'Alumiinivuoka', 6, 'Alumiini on metallia. Ruoantähteet pois ennen lajittelua.'),
(9, 1, 'Sanomalehti', 3, 'Lehdet, mainokset ja kirjekuoret paperinkeräykseen.'),
(10, 1, 'Käytetty talouspaperi', 1, 'Märkä tai likainen talouspaperi kuuluu biojätteeseen.'),
(11, 1, 'Rikkinäinen juomalasi', 7, 'Juomalasi ei ole pakkauslasia: se sulaa eri lämpötilassa ja pilaa lasinkeräyksen.'),
(12, 1, 'Muovinen leipäpussi', 4, 'Muoviset pakkauspussit muovinkeräykseen.'),
(13, 2, 'Tyhjä shampoopullo', 4, 'Kosmetiikan muovipakkaukset muovinkeräykseen.'),
(14, 2, 'Hammasharja', 7, 'Hammasharja ei ole pakkaus, joten se kuuluu sekajätteeseen.'),
(15, 2, 'Vanupuikot', 7, 'Hygieniatuotteet kuuluvat sekajätteeseen, ei koskaan viemäriin.'),
(16, 2, 'WC-paperirullan hylsy', 2, 'Hylsy on kartonkia.'),
(17, 2, 'Vanhentuneet lääkkeet', 8, 'Lääkkeet palautetaan apteekkiin vaarallisena jätteenä.'),
(18, 2, 'Käytetyt paristot', 8, 'Paristot viedään kauppojen paristonkeräykseen.'),
(19, 2, 'Tyhjä deodoranttisuihke', 6, 'Tyhjä painepakkaus on metallia. Ei saa puhkaista.'),
(20, 2, 'Tyhjä hajuvesipullo (lasi)', 5, 'Lasinen pakkaus lasinkeräykseen, suihkupää sekajätteeseen.'),
(21, 2, 'Vaippa', 7, 'Vaipat kuuluvat sekajätteeseen.'),
(22, 2, 'Hammastahnan pahvirasia', 2, 'Pahvinen pakkaus on kartonkia.'),
(23, 2, 'Voidepurkki (muovi)', 4, 'Tyhjä muovinen kosmetiikkapurkki muovinkeräykseen.'),
(24, 2, 'Kynsilakkapullo, jossa lakkaa', 8, 'Lakkajäämät ovat vaarallista jätettä. Tyhjä ja kuivunut pullo olisi lasia.'),
(25, 3, 'Tulostuspaperi', 3, 'Toimistopaperi paperinkeräykseen, niitit saavat jäädä.'),
(26, 3, 'Ikkunallinen kirjekuori', 3, 'Ikkunakirjekuoret käyvät paperinkeräykseen.'),
(27, 3, 'Aikakauslehti', 3, 'Lehdet paperinkeräykseen.'),
(28, 3, 'Pahvinen arkistolaatikko', 2, 'Pahvi kuuluu kartonkiin.'),
(29, 3, 'Kuivunut tussi', 7, 'Kynät ja tussit kuuluvat sekajätteeseen.'),
(30, 3, 'Omenan siemenkota', 1, 'Ruoantähde biojätteeseen.'),
(31, 3, 'Kertakäyttöinen kahvikuppi (pahvi)', 2, 'Pahvinen kertakäyttökuppi kartonkiin, muovikansi muoviin.'),
(32, 3, 'Puhdas alumiinifolio', 6, 'Folio on metallia. Rutista palloksi.'),
(33, 3, 'Lasinen mehupullo', 5, 'Lasipullo lasinkeräykseen.'),
(34, 3, 'Rikkinäinen muovinen eväsrasia', 7, 'Muovinkeräykseen kuuluvat vain pakkaukset. Rasia on tavaraa, joten se on sekajätettä.'),
(35, 3, 'Käytetty paperinenäliina', 1, 'Nenäliinat ja talouspaperit biojätteeseen.'),
(36, 3, 'Muovinen eväspussi', 4, 'Muovinen pakkauspussi muovinkeräykseen.'),
(37, 4, 'Kylmät grillihiilet', 7, 'Täysin jäähtyneet hiilet ja tuhka sekajätteeseen.'),
(38, 4, 'Tyhjä, kuivunut maalipurkki', 6, 'Tyhjä ja kuiva metallipurkki metallinkeräykseen.'),
(39, 4, 'Maalipurkki, jossa nestemäistä maalia', 8, 'Nestemäinen maali on vaarallista jätettä.'),
(40, 4, 'Tulitikkurasia', 2, 'Tyhjä tulitikkurasia on kartonkia.'),
(41, 4, 'Makkaran muovikääre', 4, 'Muovinen elintarvikepakkaus muovinkeräykseen.'),
(42, 4, 'Tyhjä tonnikalapurkki', 6, 'Metallitölkki metallinkeräykseen.'),
(43, 4, 'Kalanperkuujätteet', 1, 'Kalanperkeet biojätteeseen.'),
(44, 4, 'Rikkinäisen ikkunalasin palat', 7, 'Ikkunalasi ei ole pakkauslasia. Pienet palat sekajätteeseen, suuret jäteasemalle.'),
(45, 4, 'Tyhjä kurkkupurkki (lasi)', 5, 'Lasipurkki lasinkeräykseen.'),
(46, 4, 'Bensakanisteri, jossa bensaa', 8, 'Polttoaineet ovat vaarallista jätettä.'),
(47, 4, 'Tyhjä hyttyskarkotesuihke', 6, 'Tyhjä painepakkaus metallinkeräykseen.'),
(48, 4, 'Perunankuoret', 1, 'Kuoret biojätteeseen.');
