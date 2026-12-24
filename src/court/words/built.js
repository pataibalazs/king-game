// Other words for the rows that a script puts together (the dragon in regulars.js, Tilda in trader.js, what Lucian Vane sells back).
// "= id" goes on with a row that is there already, see court/weights.js.
COURT_TEXTS.push(`
= special:regular:smoulder-first-open
! Little king, I am hungry. An empty stomach makes me sneeze. Will you give me bread, before I sneeze? |  | 
> yes 0 | = | The dragon ate all the bread. He knows the way to your castle now.
> no 0 | = | The dragon has sneezed. The fence of the meadow flew into the next meadow.
= special:regular:smoulder-more-open
! Now I want bread, and some gold too. If I get nothing, I sneeze. Will you feed me again? | You are my favourite king in the whole valley! | 
> no 0 | = | The dragon has sneezed. The fence of the meadow flew into the next meadow.
= special:regular:smoulder-most-open
! Today I want a lot of bread, and some gold. If I get nothing, I sneeze. Will you feed me? | Thank you! I have put a stone at your gate, to sit on. | 
> yes 0 | = | The dragon ate everything. Then he asked at what time there is breakfast.
> no 0 | = | The dragon has sneezed. The fence of the meadow flew into the next meadow.
= special:regular:smoulder-no-1-open
! I was too surprised to be angry. Today I am hungry again. Will you give me bread, before I sneeze? | There, you see? It did not hurt. It only hurt the bread. | 
> no 0 | = | The dragon has sneezed. The fence of the meadow flew into the next meadow.
= special:regular:smoulder-no-2-open
! Look into my eye. It is bigger than your cook. If I get nothing, I sneeze. Will you give me bread now? | Oh. I had hoped for another no. Never mind. Crunch. | Tchoo! You are not afraid of me. My mother would like you.
> yes 0 | = | The dragon took the bread. He looked a little sad about it.
> no 0 | = | The dragon has sneezed. The fence of the meadow flew into the next meadow.
= special:regular:smoulder-first-half
! Little king, I am hungry. An empty stomach makes me sneeze. Will you give me bread, before I sneeze? |  | 
> yes 0 | = | The dragon ate all the bread. He knows the way to your castle now.
> no 0 | = | The dragon sneezed against the wall. Only two roofs lost their tops.
= special:regular:smoulder-more-half
! Now I want bread, and some gold too. If I get nothing, I sneeze. Will you feed me again? | You are my favourite king in the whole valley! | 
> no 0 | = | The dragon sneezed against the wall. Only two roofs lost their tops.
= special:regular:smoulder-most-half
! Today I want a lot of bread, and some gold. If I get nothing, I sneeze. Will you feed me? | Thank you! I have put a stone at your gate, to sit on. | 
> yes 0 | = | The dragon ate everything. Then he asked at what time there is breakfast.
> no 0 | = | The dragon sneezed against the wall. Only two roofs lost their tops.
= special:regular:smoulder-no-1-half
! I was too surprised to be angry. Today I am hungry again. Will you give me bread, before I sneeze? | There, you see? It did not hurt. It only hurt the bread. | 
> no 0 | = | The dragon sneezed against the wall. Only two roofs lost their tops.
= special:regular:smoulder-no-2-half
! Your small wall tickles my chin. I am hungry. If I get nothing, I sneeze. Will you give me bread now? | Oh. I had hoped for another no. Never mind. Crunch. | 
> yes 0 | = | The dragon took the bread. He looked a little sad about it.
> no 0 | = | The dragon sneezed against the wall. Only two roofs lost their tops.
= special:regular:smoulder-first-high
! Little king, I am hungry. An empty stomach makes me sneeze. Will you give me bread, before I sneeze? |  | 
> yes 0 | = | The dragon ate all the bread. He knows the way to your castle now.
> no 0 | = | The dragon sneezed behind the wall. One candle went out, and the people clapped.
= special:regular:smoulder-more-high
! Now I want bread, and some gold too. If I get nothing, I sneeze. Will you feed me again? | You are my favourite king in the whole valley! | Tchoo. It hit the wall and came back to me. How unpleasant!
> no 0 | = | The dragon sneezed behind the wall. One candle went out, and the people clapped.
= special:regular:smoulder-most-high
! Today I want a lot of bread, and some gold. If I get nothing, I sneeze. Will you feed me? | Thank you! I have put a stone at your gate, to sit on. | 
> yes 0 | = | The dragon ate everything. Then he asked at what time there is breakfast.
> no 0 | = | The dragon sneezed behind the wall. One candle went out, and the people clapped.
= special:regular:smoulder-no-1-high
! I was too surprised to be angry. Today I am hungry again. Will you give me bread, before I sneeze? | There, you see? It did not hurt. It only hurt the bread. | Tchoo. It hit the wall and came back to me. How unpleasant!
> no 0 | = | The dragon sneezed behind the wall. One candle went out, and the people clapped.
= special:regular:smoulder-no-2-high
! I stand on my toes behind your high wall. If I get nothing, I sneeze. Will you give me bread now? | Oh. I had hoped for another no. Never mind. Crunch. | 
> yes 0 | = | The dragon took the bread. He looked a little sad about it.
> no 0 | = | The dragon sneezed behind the wall. One candle went out, and the people clapped.
= special:trader:bread-0
! I have fresh bread for you, Majesty. Tomorrow it may cost more. Will you pay for it today? | Still warm! The top ones, I mean. | As you like. I shall eat one outside, where people can see it.
> no 0 | = | She eats it outside. Somebody follows the smell of her bread and leaves the town.
= special:trader:bread-1
! Your cook is boiling a wooden spoon for supper! I have real bread. Will you buy it from me? | Take the spoon out first, dear! | Then let it boil for one more hour. Oak is tough.
> no 0 | = | After the spoon he boils the rolling pin and one leg of the table.
= special:trader:bread-2
! I can sell you some, Majesty. My cousin asks for more, and he sits on his loaves! Will you buy mine? | A good choice. You have not seen my cousin. | He will be here on Thursday. Look at his loaves from below.
= special:trader:bread-3
! Even your mice are packing their bags! Will you buy my bread, so that they stay? | Unpack, children! He has paid! | I could take the mice along. They are good company.
> no 0 | = | The mice leave with her. Behind their hole lies the bread that they had saved.
= special:trader:wood-0
! I have good dry wood, Majesty. Without it you must burn your chairs. Will you buy it? | You may stand up without fear, Majesty. | It is a pretty chair. It will give a pretty light.
> no 0 | = | You burn a chair for one evening. The carpenter makes a new one, and sends a bill.
= special:trader:wood-1
! You have no wood, and I have a full cart. I can see your breath in here! Will you buy my wood? | Look, now the fire stretches its legs! | Then breathe less. That helps a little.
> no 0 | = | The whole court runs through the forest to get warm. Everybody brings back a stick.
= special:trader:wood-2
! You need firewood, Majesty. My old grandfather carried it down the mountain for you. Will you buy it? | He will sit down now. For a week. | Then he carries it up again. You tell him, please.
> no 0 | = | Her grandfather is too tired. He leaves some of the wood at your door and goes home.
= special:trader:breadout-0
! Your shelves are so full that they may fall down. I pay you gold for it. Will you sell me some bread? | There, now the shelves stand straight again. | Then do not walk under the top shelf.
= special:trader:breadout-1
! I do not ask how old your bread is. I am a lady. Will you sell me some for good gold? | I tell people that it is from today. It is always today. | Good. The green one looked at me, anyway.
> no 0 | = | The green loaf made the other loaves bad. The pigs eat them all.
= special:trader:woodout-0
! I know a man who builds ships. He dreams of good wood, and I pay you gold. Will you sell me some? | He will name the boat after you. It is a small boat. | I tell him to dream of something else. Soup, perhaps.
= special:trader:woodout-1
! You have no gold, but so much wood. I take some away and pay you gold for it. Will you sell it? | A door! There was a door here all the time! | Then I climb out again. Hold my hat.
> no 0 | = | She slips, and some of your wood rolls down the hill with her. The hat is fine.
= special:trader:loan-0
! I lend you gold. In four days I want it back, and half as much again. Shall I lend it to you? | Four days, Majesty. I am never late. It is my worst habit. | Clever. My husband once said yes. Now he works for me.
> no 0 | = | Your clerks look for gold themselves. They find some in a jar called "money".
= special:trader:loan-1
! You get my gold today. In four days I want it back, and half as much again. Will you borrow it? | I have already written it down. In ink. In two books. | Then I wish you a rich uncle.
`);
