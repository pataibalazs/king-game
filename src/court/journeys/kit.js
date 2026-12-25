// What the journeys of the king share. Every journey has a file of its own beside this one, and journey.js plays it:
//
// JOURNEYS.hills = {
//   title, goal     what the ribbon says when the king sets off
//   land            how the way looks at first, see LANDS in journey-land.js
//   scene           the picture of the arrival, see ROAD_ARRIVALS in journey-arrivals.js
//   cargo           what lies in the carriage from the beginning (optional), see CARRIAGE_THINGS
//   people          name -> { name, voice, tone, look }
//   texts           the rows below
// }
// The rows are those of weights.js, with some more signs:
//   @ 3 | yes door, land wood | elmo | bridge     the third stop of the day, when all of this is true, who speaks, what stands beside him
//                  instead of a number: "invite" is the evening before, "back" is somebody who comes to the hall some days later
//   < page | page                                  what he says first. "Hobbs: ..." is said by somebody else
//   * yes | no                                     the words on the two buttons
//   + yes | guest olga, late                       what the answer changes on the way: guest, thing, away, land, horse, late, less
//   $ name | yes olga | g60 m5 | line | picture    an end: the first one whose conditions are true. The picture is a kind of the scene
//
// Conditions: "yes door" and "no door" are answers (nothing is true about a question that nobody has asked), "thing door" and "without door" is what lies in
// the carriage, "guest" anybody who rides with him, "land wood" the way, "late 2" so many delays, "before 2" fewer than that, "end dark" how it has ended.
const JOURNEYS = {};
const COACHMAN = { name: 'Hobbs the Coachman', voice: 'gus', tone: -1, seat: 'box', look: { build: 'round', hair: 'grey', beard: 'grey', top: 'blue', legs: 'black', hat: 'regularTopHat' } };

{
  const held = (left, top, rows) => rowsItem(left, top, HARD_INK, rows);
  Object.assign(ITEMS, {
    journeyDoor: held(10, -9, [
      'MMMMMMMMMM', 'MnnnNNnnnM', 'MnmmmmmmnM', 'MnmNNNNmNM', 'MnmNNNNmNM', 'MNmNNNNmNM', 'MNmmmmmmNM', 'MnnNNNnnNM', 'MnmmmmmmNM', 'MnmNNNNmYM', 'MNmNNNNmyM',
      'MNmNNNNmNM', 'MNmNNNNmNM', 'MnmNNNNmNM', 'MnmmmmmmNM', 'MNNNnnNNNM', 'MmmmmmmmmM', 'MMMMMMMMMM',
    ]),
    journeyCrook: held(12, -2, ['.nnn.', 'nN.nN', '....N', '...nN', '...N.', '...N.', '...N.', '...N.', '...N.', '...N.', '...N.', '...N.', '...N.', '...N.', '...N.', '...N.', '...N.', '...N.']),
    journeyRope: held(11, 9, ['fA......', '.fAA....', '...fAA..', '.....fAA']),
    journeyBottle: held(12, 8, ['..n..', '..c..', '.WcB.', '.cbB.', '.bWB.', '.bBC.', '.BBC.', '.CCC.']),
    journeyPan: held(11, 10, ['......KKKK', 'jjjjjjKoaK', '......KKKK']),
    journeyLampPole: held(12, -6, ['.kkk.', 'kYYYk', 'kYWYk', 'kYYYk', '.kkk.', '..n..', '..n..', '..N..', '..N..', '..N..', '..N..', '..N..', '..N..', '..N..', '..N..', '..m..', '..m..', '..m..', '..m..', '..m..', '..m..']),
    journeyLetterBag: held(11, 8, ['.NNNNN.', 'NnWWWnN', 'NnWrWnN', 'NnnnnnN', '.NNNNN.']),
    journeyBrush: held(12, 3, ['.yYy.', '.yyy.', '.ggg.', '.sss.', '..n..', '..n..', '..n..', '..n..', '..N..', '..N..', '..N..']),
    journeyGoose: held(11, 6, ['..WW.....', '..Wko....', '..WW.....', '...WW....', '.WWWWWWv.', 'WWWWWWWWv', '.WWWWwwv.', '..vvvvv..']),
    journeyRod: held(12, -4, ['......n', '.....nv', '....n.v', '....n.v', '...n..v', '...n..v', '..n...v', '..n...v', '.n....v', '.n....v', 'n.....v', 'n......', 'N......', 'N......']),
  });
  Object.assign(CARRIAGE_THINGS, {
    door: { x: 12, y: 76, rows: [
      '...........UUUU.', '.......UUUUtttU.', '...UUUUttttuutU.', 'UUUttttuuuutttU.', 'UtttuuuutttuutU.', 'UtuutttttuuuutU.', 'UtuttuuuutttttU.', 'UtuuuuttttuuutU.', 'UtttttuuuutttGU.', 'UtuuuutttuuuutU.', 'UtuttuuuuttttUU.', 'UtuuutttUUUUU...', 'UttUUUUUU.......', 'UUU.............',
    ] },
    barrel: { x: 11, y: 82, rows: [
      '...uuuuuuu...', '..utTTttttu..', '.sssssssssss.', '.dddddddddddd', 'uttTttttuttuU', 'uttTttttuttuU', 'uttTttttuttuU', 'uttTttttuttuU', '.sssssssssss.', '.dddddddddddd', '.uttttttttuU.', '..uuuuuuuUU..',
    ] },
    goose: { x: 51, y: 81, rows: ['...WWW....', '..WWkWoO..', '..WWWWoo..', '...WWW....', '...WWv....', '...WWv....', '..WWWWWW..', '.WWWWWWWWv', 'WWWWWWWvvv', 'WWWWWWvvv.'] },
    hen: { x: 16, y: 70, rows: ['......rr.', '.....WWW.', 'W....WkWo', 'WW..WWWr.', 'WWWWWWWW.', '.WWWvWWW.', '.WWvvWWv.', '..WWWWv..', '...o.o...'] },
    logs: { x: 10, y: 80, rows: ['....tttttttt.', '...TuuuuuuuTt', '...tttttttttt', '..TTttttTTttt', '.TuuTuuTuuTuu', '.TuuTttTuuTuu', '..TTttttTTttt', '..uuuuuuuuuuu'] },
  });
}
