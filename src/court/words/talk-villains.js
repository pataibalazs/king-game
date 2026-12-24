// What the five of court/villains.js say before their question. Everybody says first who he is, and what the king told him the last
// time. How the rows are written: see court/talk.js.
TALK_TEXTS.push(`
// Silas Compound: an uncle with an abacus. Everything is only a little, and nothing ever ends
special:regular:compound-loan-1 > (nod) I am Silas Compound. I lend gold to people with empty chests. | I heard from the street how empty yours is.
special:regular:compound-loan-2 > (hop) It is Silas Compound, dear fellow. I lend gold, as you know. | Your chest is empty. I heard it from my garden.
special:regular:compound-interest-1 > (nod) It is Silas Compound. I lent you gold, dear fellow. | There is a red seal on one of your things. That is from me. It is only a mark.
special:regular:compound-interest-2 > (nod) It is Silas Compound. I lent you gold, dear fellow, and you still owe me all of it.
special:regular:compound-interest-2^yes > (nod) It is Silas Compound. You paid me the interest last week. | But you still owe me all the gold that I lent you.
special:regular:compound-interest-2^no > (nod) It is Silas Compound. You did not pay last week, so I took something. | Look, my red seal is on the next thing already.
special:regular:compound-interest-3 > (nod) It is Silas Compound, dear fellow. I lent you gold, and I come every week. | Look for the red seal. That is what I take next.
special:regular:compound-interest-4 > (nod) It is Silas Compound. I come every week, and you always owe me the same. | You could pay everything back at once. But you never ask me about that.
special:regular:compound-robbed > (shake) It is Silas Compound. A thief with a feather was in my cellar! | She took all your things, and you still owe me my gold.
special:regular:compound-all > (shake) It is Silas Compound. Your clerk says that you have enough gold now. | You could pay back everything that I lent you. Then I do not come any more.
special:regular:compound-slippers > (hop) It is Silas Compound. I do not want any interest today. | Look at my feet. They are so small that I fall over.
special:regular:compound-beans > (nod) It is Silas Compound. I do not want any interest today. | I brought you a riddle about a bean.
special:regular:compound-sale > (nod) It is Silas Compound. You did not pay, so I took your throne. | How nice you look on that barrel!

// Vesper Silk: speaks softly, and everything is already done. The door is the first thing that he gets, and the step is the last
special:regular:vesper-door > (nod) I am Vesper Silk, sire. I was a servant in three great houses. | All three are mine now.
special:regular:vesper-letters > (nod) It is Vesper Silk, sire. The post has come.
special:regular:vesper-letters^yes > (nod) It is Vesper Silk, sire. You said yes to me. Now I stand a little nearer to you. | The post has come.
special:regular:vesper-letters^no > (nod) It is Vesper Silk, sire. You said no to me last time. I am not hurt. | The post has come.
special:regular:vesper-queue > (nod) It is Vesper Silk, sire. I looked at the people in your queue.
special:regular:vesper-queue^yes > (nod) It is Vesper Silk, sire. You said yes to me, so I am nearer to you now. | I looked at the people in your queue.
special:regular:vesper-queue^no > (nod) It is Vesper Silk, sire. You said no to me last time. I am not hurt. | I looked at the people in your queue.
special:regular:vesper-count > (nod) It is Vesper Silk, sire. You were so tired last night, over all that gold.
special:regular:vesper-count^yes > (nod) It is Vesper Silk, sire. You said yes to me. I bought a higher collar. | You were so tired last night, over all that gold.
special:regular:vesper-count^no > (nod) It is Vesper Silk, sire. You said no to me last time. I only sighed. | You were so tired last night, over all that gold.
special:regular:vesper-papers > (nod) It is Vesper Silk, sire. I brought a few papers, and a pen.
special:regular:vesper-papers^yes > (nod) It is Vesper Silk, sire. You said yes to me, and I moved nearer to your chair. | I brought a few papers, and a pen.
special:regular:vesper-papers^no > (nod) It is Vesper Silk, sire. You said no to me last time. I only sighed. | I brought a few papers, and a pen.
special:regular:vesper-crown > (nod) It is Vesper Silk, sire. Your crown is so heavy. It leaves a red mark on your head.
special:regular:vesper-crown^yes > (nod) It is Vesper Silk, sire. You said yes to me. My collar is golden now. | Your crown is so heavy. It leaves a red mark on your head.
special:regular:vesper-crown^no > (nod) It is Vesper Silk, sire. You said no to me last time. I only sighed. | Your crown is so heavy. It leaves a red mark on your head.
special:regular:vesper-pillow > (nod) It is Vesper Silk, sire. It is late, and I made your bed.
special:regular:vesper-soup > (nod) It is Vesper Silk, sire. Your soup was too hot for you, so I ate it.
special:regular:vesper-sit > (nod) It is Vesper Silk, sire. You said yes to me so often. | Now I stand beside your chair all day.
special:regular:vesper-mirror > (shake) It is Vesper Silk, sire. You said no to me twice. | And your people say that I stand too near to you.
special:regular:vesper-steps > (glare) Vesper Silk. One moment, please. I am busy. | You let me sit on your step, sire. So now everybody comes to me first.

// Miss Primrose Pinch: a bell, a sweet voice, and the hat is always the next thing that she thinks of
special:regular:pinch-coats > (hop) Ding! I am Miss Primrose Pinch, and these are my three poor orphans! | Look how they freeze, the little darlings!
special:regular:pinch-shoes > (hop) Ding! It is Miss Pinch, with my three orphans! | Do not look at my hat, please! Look at their toes!
special:regular:pinch-shoes^yes > (hop) Ding! It is Miss Pinch! You gave me gold for my three orphans! | Do not look at my new hat, please! Look at their toes!
special:regular:pinch-shoes^no > (hop) Ding! It is Miss Pinch! You gave me nothing for my three orphans! | Now look at their poor toes!
special:regular:pinch-bread > (hop) Ding! It is Miss Pinch, with my three orphans! They are hungry! | Your cook wants to give them bread. But bread is so heavy!
special:regular:pinch-bread^yes > (hop) Ding! It is Miss Pinch! You gave me gold, and my orphans are still hungry! | Your cook wants to give them bread. But bread is so heavy!
special:regular:pinch-roof > (hop) Ding! It is Miss Pinch, with my three orphans! | I must bend down under your door now! It is only the hat!
special:regular:pinch-choir > (hop) Ding! It is Miss Pinch! Today my three orphans sing for you! | Stand up straight, darlings! And hold my hat!
special:regular:pinch-leave > (glare) Ding. It is Miss Pinch. You said no to me again and again, Majesty.
special:regular:pinch-grand > (hop) Ding, ding! It is Miss Pinch! You gave me so much that I drew a house! | My orphans live down there, behind the coal!
special:regular:pinch-street > (hop) Ding! It is Miss Pinch! You built me a house for my orphans! | And my picture hangs in your hall!
special:regular:pinch-song > (hop) Ding! It is Miss Pinch, with my three orphans! | They know a sad song about an old crust!
special:regular:pinch-cake > (hop) Ding! It is Miss Pinch! My three orphans have never seen a cake!
special:regular:pinch-kids > (nod) We are Dot, Bo and Small Ida. We live with you now, and not with Miss Pinch.
special:regular:pinch-kids-2 > (hop) We are Dot, Bo and Small Ida. We live here now, and we counted your guards. | One guard is missing.

// Judge Hardiman Crabbe: measures everything, and is only happy when nobody else is
special:regular:crabbe-laugh > (glare) I am Judge Hardiman Crabbe. I make laws, sire. Whoever breaks one must pay. | You get the gold, and I get my order.
special:regular:crabbe-chimney > (nod) It is Judge Crabbe, sire. I was on your roofs with a ruler.
special:regular:crabbe-chimney^yes > (nod) It is Judge Crabbe. You signed my law, sire, and people paid you. | Now I was on your roofs with a ruler.
special:regular:crabbe-chimney^no > (glare) It is Judge Crabbe. You did not sign my law, sire. People still laugh. | Now I was on your roofs with a ruler.
special:regular:crabbe-sing > (shake) It is Judge Crabbe, sire. A milkmaid sang in the street. | I asked her why. She did not know!
special:regular:crabbe-sing^yes > (nod) It is Judge Crabbe. You signed my last law, sire. The town is quieter now. | But a milkmaid sang in the street!
special:regular:crabbe-sing^no > (glare) It is Judge Crabbe. You did not sign my last law, sire. I wrote a new one. | A milkmaid sang in the street!
special:regular:crabbe-lamps > (glare) It is Judge Crabbe, sire. I walked through your town last night. | There was light in every window!
special:regular:crabbe-lamps^yes > (nod) It is Judge Crabbe. You signed my last law, sire. Nobody smiled at me today. | But at night there is light in every window!
special:regular:crabbe-lamps^no > (glare) It is Judge Crabbe. You did not sign my last law, sire. I wrote a new one. | At night there is light in every window!
special:regular:crabbe-late > (nod) It is Judge Crabbe, sire. I came too early, so I waited outside. | Now I am exactly on time.
special:regular:crabbe-whistle > (glare) It is Judge Crabbe. Somebody whistled in your hall, sire!
special:regular:crabbe-stairs > (glare) It is Judge Crabbe. A child jumped over a step on your stairs, sire!
special:regular:crabbe-kings > (nod) It is Judge Crabbe. You signed so many of my laws, sire. The town is quiet and grey. | Only one man still does what he likes. It is you.
special:regular:crabbe-repeal > (shake) It is Judge Crabbe. You said no to two of my laws, sire. | I could not sleep.
special:regular:crabbe-crooked > (glare) It is Judge Crabbe. You signed my law for kings, sire. | Do not move. I am measuring.
special:regular:crabbe-free > (hop) It is Judge Crabbe. I make no laws any more, sire. | On the way I walked through a puddle. Just like that!

// The Magpie: perfect manners. She always says what she steals next, and she loves a no
special:regular:magpie-spoons > (nod) Good day. I am the Magpie. I am a thief, but I always ask first. | And I always do what I say.
special:regular:magpie-buttons > (nod) Good day. It is the Magpie. I am a thief, but I always ask first.
special:regular:magpie-buttons^yes > (nod) Good day. It is the Magpie. You said yes to me, so I only took a little.
special:regular:magpie-buttons^no > (hop) Good day. It is the Magpie. You said no to me. That was so exciting!
special:regular:magpie-cloth > (nod) Good day. It is the Magpie. I am a thief, but I always ask first.
special:regular:magpie-cloth^yes > (nod) Good day. It is the Magpie. You said yes to me. That was kind, and a little dull.
special:regular:magpie-cloth^no > (hop) Good day. It is the Magpie. You said no to me, so I did my very best!
special:regular:magpie-lock > (nod) Good day. It is the Magpie. I do not steal today. I sell something.
special:regular:magpie-shoe > (nod) Good day. It is the Magpie. I am a thief, but I always ask first. | I need to practise a little.
special:regular:magpie-compound > (nod) Good day. It is the Magpie. I do not only steal from kings. | Mr. Compound took things from you. I know his cellar.
special:regular:magpie-glove > (nod) Good day. It is the Magpie. You pay Rosalind Glove, and she does nothing for it. | She keeps all your gold in a tin.
special:regular:magpie-pinch > (shake) Good day. It is the Magpie. I was in the house of Miss Pinch last night. | It is full of hats, and three hungry children hold them.
special:regular:magpie-royal > (nod) Good day. It is the Magpie. You said yes to me so often. | No king ever trusted me before.
special:regular:magpie-crown > (hop) Good day! It is the Magpie. You said no to me so often! What a week!
special:regular:magpie-swap > (nod) Good day. It is the Magpie. I have your crown, and you have one of paper.
special:regular:magpie-beam > (nod) Good day. It is the Magpie. You let me live in your window, and I see everything.
special:regular:magpie-dust > (hop) Good day. It is the Magpie, from your window. I have guests up there.

// What the others say because of them
special:regular:nella-fined > (nod) It is Nella. My lamp burns for my father, who is at sea. | Now Judge Crabbe says that I must pay for the light.
special:regular:hollow-pity > (shake) I am Hollow. I came to buy the laughter of your market. | But Judge Crabbe was here first. It is all gone.
special:regular:jory-sorted > (glare) It is Jory, kind sir. Today I am not acting! | Mr. Silk stands at your gate. He took my coins! From ME, a beggar!
special:regular:glove-robbed > (shake) It is Rosalind Glove, Your Majesty. I was robbed! | A lady with a feather took my tin, and she said thank you!
town:hushed > Not so loud, please. Judge Crabbe has a law for everything now.
town:hushed > I had a joke for you. But I do not know if Judge Crabbe allows it.
town:hushed > (shake) It is so quiet in town now. Nobody likes the papers of Judge Crabbe.
`);
