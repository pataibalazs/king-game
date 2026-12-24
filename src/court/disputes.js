// The same order, verdict book and return visits as the other quarrels.
{
  const P = PALETTE;
  const wolf = (layer, pose) => {
    const ink = {
      k: OUTLINE, s: P.grey[1], g: P.grey[2], G: P.grey[3], W: P.white[3], w: P.white[1],
      e: pose.eyesClosed ? P.grey[3] : OUTLINE, m: pose.mouthOpen ? P.red[1] : P.white[3],
    };
    const step = pose.legs === 'stride' ? 1 : pose.legs === 'pass' ? -1 : 0;
    layer.map([
      '................gg......g....',
      '................gGg....gG....',
      '................gwsG..gsg....',
      '................gwwGGGGgg....',
      '...............gGGGGGGGGgg...',
      '..............ggGWWGGGWWGg...',
      '...............ggGeGGGGeGg...',
      '..............gggGGGWWWWWGGkk',
      '.............gggwwWWWWWWWWWkk',
      '............gggggwwWmmmmmmW..',
      '...........gGGggggwWWWWWWW...',
      '......gGGGGGGGgggggwWWWW.....',
      '....gGGGGGGGGgggggggwWW......',
      '...gGggGGGGgggggggggwWW......',
      '..gGgggGGgggggggggggwW.......',
      '.gGggsggggggggggggggw........',
      '.wwgs.gggggsssssggggs........',
      'WWws..ggggs.....sgggs........',
      'Ww....gg.ss.....sg.gs........',
    ], ink, 10, 28 - Math.max(0, step));
    for (const x of [16, 27]) {
      layer.map(['gg', 'gg', 'ggg', 'www'], ink, x + step, 46);
      layer.map(['ss', 'ss', 'sss', 'sss'], ink, x + 3 - step, 46);
    }
  };

  ITEMS.millKey = rowsItem(0, 0, { Y: P.gold[4], y: P.gold[3], g: P.gold[1], h: P.skin[3] }, [
    '..YYY..', '.Yyyyg.', '.Yy..g.', '.yy..g.', '.gyyyg.', '..gyg..', 'hhhyg..', '.hhygyy', '...yg.g', '...ygyy',
  ], { x: 0, y: 6 });
  const martin = {
    name: 'Old Martin', voice: 'ben', tone: -4,
    look: { id: 'old-martin', build: 'old', style: 'bald', hair: 'white', beard: 'white', top: 'teal', apron: true, legs: 'brown', item: 'millKey' },
  };
  const { name, look, voice, tone } = SPECIALS.regular.requestOf('marrow-boot');
  quarrels.addPairs(DISPUTES, {
    'old-martin': martin,
    'grey-ear': { name: 'Grey Ear', voice: 'ben', tone: -6, look: { id: 'grey-ear', animal: wolf } },
    marrow: { name, look, voice, tone },
  });
}
