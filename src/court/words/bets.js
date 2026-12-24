// Barnaby always says which side is the king's. The second line is his reminder at the reckoning.
const WAGER_WORDS = {
  bold: ['Say yes to the very next guest, whoever it is.', 'say yes to the next guest'],
  firm: ['Say no to the very next guest. Even if you like them.', 'say no to the next guest'],
  four: ['Say no to the next four guests in a row.', 'say no four times in a row'],
  twice: ['Say yes to the next two guests in a row.', 'say yes twice in a row'],
  change: ['Give the next two guests different answers.', 'give two different answers'],
  same: ['Give the next two guests the same answer.', 'give the same answer twice'],
  kind: ['Say yes at least twice in your next three answers.', 'say yes at least twice in three turns'],
  stern: ['Say no at least twice in your next three answers.', 'say no at least twice in three turns'],
  bread: ['I bet you give away bread today. Keep it all till the last guest leaves.', 'keep all your bread until evening'],
  wood: ['Keep your wood. Spend none on the next two guests.', 'spend no wood on two guests'],
  liar: ['I bet a liar fools you today. Say no to every liar from now till supper.', 'turn away every liar before supper'],
  chest: ['After we bet, count your gold. Have at least that much when court ends.', 'keep your gold until court closed'],
  bakery: ['Get bread from either of the next two guests.', 'get bread in two turns'],
  toll: ['Get gold from either of the next two guests.', 'get gold in two turns'],
  thrift: ['Spend no gold on the next two guests.', 'spend no gold for two turns'],
  homes: ['Get someone to move to town before supper.', 'bring new neighbours to town'],
  smiles: ['Keep the town happy. No lost smiles in your next two answers.', 'lose no smiles in two turns'],
  big: ['Change your answer twice in three turns. Yes, no, yes. Or no, yes, no.', 'change your answer twice in three turns'],
};

// His ear itches when he has learnt something about the queue.
const WAGER_HINTS = {
  bread: 'My ear itches. Someone in line has an eye on your bread.',
  wood: 'My ear itches. I heard a saw outside.',
  liar: 'My ear itches. I heard someone in line try out two different stories.',
  smiles: 'My ear itches. Someone in line is in a fine temper.',
  thrift: 'My ear itches. I heard someone counting your money already.',
};
