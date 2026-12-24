// What the balance page says, in simple Hungarian. The numbers in these sentences come from the results in docs/balance.md:
// when the characters of the game change, run everything again and correct them here.

// The fifteen who move the balance most: the largest worth, up or down, in 30 days. report.js checks that they still are.
const FLAGS = {
  'woody-the-woodcutter': 'Szinte egyedül ő hozza a fát: 30 nap alatt 47-et, és alig kér érte valamit.',
  'prince-leander': 'Egyetlen látogatással 22 aranyat és 7 embert ad, ingyen.',
  'doug-deepwell': 'A második igen után minden reggel jön egy új ember, örökre.',
  'linus-hum': 'Az első igen után minden reggel jön egy kenyér, örökre.',
  'robin-the-bard': 'Ő jön a legtöbbször (30 nap alatt 4-szer), és összesen 19 embert hoz.',
  'luna-the-magician': 'A második kérésénél a nem is 24 aranyat ad, így nincs rossz válasz.',
  'calla-the-messenger': 'Második látogatásakor 10 embert ad 3 fáért, ez túl olcsó.',
  'tess-the-shipwright': 'A legdrágább vendég: a kikötő és a daru 11 fát és 10 aranyat visz el. Cserébe megnyílik a kikötő.',
  'princess-cordelia': 'Először 10 aranyat ad ingyen, utána 10 embert 10 aranyért.',
  'farmer-gus': 'Mindig 8 kenyeret ad ingyen, ezen nincs mit gondolkodni.',
  'ben-the-carpenter': 'Ő viszi el a legtöbb fát (30 nap alatt 17-et), és 18 embert hoz érte.',
  'scarlet-the-pirate': '11 aranyat ad ingyen, majd 5 embert 4 aranyért.',
  'henny-penny': 'Háromszor jön, és szinte mindig csak ad.',
  'ada-the-inventor': 'A második látogatása 12 arany és 3 ember, ingyen.',
  'jingle-the-jester': 'Gyakran jön, és nagyon olcsón hoz embereket (30 nap alatt 11-et).',
};

const OPTION_TEXTS = [
  {
    id: 'easy',
    title: 'Könnyű',
    summary: 'Nyugodt játék. Ritkán fogy el valami, de a gazdag király már többet fizet.',
    changes: [
      'Igent csak akkor lehet mondani, ha a király ki tudja fizetni.',
      'A szereplők kevesebb embert (10 helyett 6-ot) és több aranyat (10 helyett 15-öt) hoznak.',
      'A gazdagabb királytól többet kérnek: ami a legszegényebb királynak 4, az a kép minden szépülése után 1-gyel több (5, 6, 7...). A kezdő király aranyban már két lépéssel feljebb áll.',
      'A játék 20 fa helyett 40 fával indul.',
    ],
    result: 'Az igazán nehéz döntések száma a második hónapban két-három naponta egyről napi egyre nő. A 30. napon 469 helyett 307 ember él a városban.',
  },
  {
    id: 'medium',
    title: 'Közepes (ezt javaslom)',
    summary: 'Végig van min gondolkodni. Néha elfogy valami, de abból ki lehet jönni.',
    changes: [
      'Igent csak akkor lehet mondani, ha a király ki tudja fizetni.',
      'A szereplők kevesebb embert (10 helyett 6-ot) és több aranyat (10 helyett 15-öt) hoznak.',
      'A gazdagabb királytól többet kérnek: ami a legszegényebb királynak 4, az a kép minden szépülése után 2-vel több (6, 8, 10...). A kezdő király aranyban már két lépéssel feljebb áll, vagyis rögtön a dupláját fizeti.',
      'Esténként minden 80 ember megeszik egy kenyeret. Ahány kenyér hiányzik, annyi ember elköltözik.',
    ],
    result: 'Naponta végig körülbelül 3 nehéz döntés marad. A kenyér már nem nő a végtelenbe: a 60. napon 526 helyett 30 van belőle.',
  },
  {
    id: 'hard',
    title: 'Nehéz',
    summary: 'Szinte minden döntés számít. Aki nem játszik a konyhában és az erdőben, az gyakran szűkölködik.',
    changes: [
      'Minden, ami a közepesben van.',
      'Már 30 emberenként fogy egy kenyér esténként.',
      'Aki csak ad, az is kér valamit egy másik áruból: ha az ajándéka 4-et ér, akkor 1-et (egy ember 2-t ér). Ez az ár is nő a gazdagsággal.',
    ],
    result: 'Naponta 4-5 nehéz döntés van, és ingyen ajándék nincs többé. A 30. napra 75 helyett 25 fa és 271 helyett 13 kenyér marad.',
  },
];

const FINDINGS = [
  'Most nem lehet veszíteni. Aki mindenre nemet mond, annak is marad 40 aranya és 10 embere a 60. nap után.',
  'Most olyasmire is lehet igent mondani, amire nincs elég pénz: a király csak annyit fizet, amennyije van, és mindent megkap érte.',
  'A fa fogy el a leghamarabb. Aki mindenre igent mond, annál 10 királyságból 8-ban elfogy, többnyire már a 3. nap körül.',
  'Az első 5 napban a szereplők 33 fát kérnek, de csak 12-t hoznak.',
  'Az emberek száma megállás nélkül nő: 10-ről a 30. napra 469-re. A város képe viszont már 200 embernél kész, vagyis a 16. napon.',
  'A kenyér is megállás nélkül nő, pedig a képen 50 kenyér fölött már semmi sem változik.',
  'Aranyból viszont soha nincs elég a legszebb trónhoz (400): 60 nap alatt ezer királyságból egy sem érte el rendesen játszva.',
  'Az elején naponta 7 döntésből 2 az igazán nehéz. A második hónapban már öt napra jut kettő.',
  'Naponta 1-2 vendég csak ad és semmit sem kér. Ott az igen magától értetődik.',
  'A mellékhelyek sokat számítanak: aki mindennap játszik a konyhában, és horgászik is, annak a 30. napon négyszer annyi kenyere van.',
  'Egyszerű szabály az értékekre: 1 arany = 1 kenyér = 1 fa, és egy ember kettőt ér.',
  'Egy új szereplő akkor illik a többihez, ha kétszer annyit ad, mint amennyit kér, és egy látogatással legfeljebb 6-tal ad többet.',
];

const ABOUT = 'Egy átlagos játékos adatai: igent mond, ha ki tudja fizetni, és néha benéz a konyhába, az erdőbe, a fogadóba és a kikötőbe. 1000 királyság átlaga. Nehéz döntés az, ahol az ár legalább a tizede annak, amije a királynak abból van, vagy ahol a nem is elvesz valamit.';

module.exports = { FLAGS, OPTION_TEXTS, FINDINGS, ABOUT };
