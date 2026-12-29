/* Gift ideas by interest, and ready-made messages. {n} is the friend's name, {a} the age they turn (18th, 21st). */
const IDEAS = {
  'Cosy nights': ['Chunky knit blanket','Scented candle set','Fluffy slippers','Hot chocolate kit with marshmallows','Matching pyjama set','Heatable soft toy','Sunset lamp','Card game for two'],
  'Beauty': ['Lip care set','Silk pillowcase','Sheet mask bundle','Perfume discovery set','Nail polish trio','Satin hair scrunchies','Makeup bag with their initial','Hand cream gift set'],
  'Fashion': ['Initial necklace','Personalised jewellery box','Beanie and scarf set','Claw clip collection','Mini crossbody bag','Charm bracelet','Funny socks','Sunglasses'],
  'Books': ['The next book in a series they love','Personalised bookmark','Clip-on reading light','Book voucher','Special edition of their favourite','Book stand for the bath','Reading journal','Tote bag from a bookshop'],
  'Music': ['Vinyl of their favourite album','Concert tickets','Bluetooth speaker','Framed song lyrics','Ukulele for beginners','Band T-shirt','Playlist card with a QR code','Headphone stand'],
  'Food and baking': ['Personalised apron','Sweets from around the world','Cookie baking kit','Afternoon tea for two','Hot sauce tasting set','Cookbook for a cuisine they love','Fancy chocolate box','Ramen bowl set'],
  'Gaming': ['Gift card for their console','Controller stand','LED light strip','Large desk mat','Keyring from their favourite game','Retro mini arcade','Art book of a game they love','Snack box for game night'],
  'Film and TV': ['Cinema tickets for two','Poster of their favourite film','Popcorn bowl and toppings','Mug from a show they love','Trivia game','Mini projector','Building set from a film','Movie night basket'],
  'Sport and gym': ['Insulated water bottle','Gym bag','Match tickets','Resistance band set','Shirt from their team','Foam roller','Running socks bundle','Climbing session for two'],
  'Art and making': ['Paint by numbers kit','Good sketchbook and pens','Crochet starter kit','Pottery class','Instant film pack','Air-dry clay set','Embroidery kit','Custom portrait of their pet'],
  'Study and desk': ['Pastel highlighter set','Nice notebook with their name','Desk lamp with a phone charger','Weekly planner pad','Fountain pen','Desk plant that is hard to kill','Exam survival box','Noise-reducing earplugs'],
  'Travel': ['Scratch-off world map','Packing cubes','Passport cover','Travel journal','Neck pillow','Luggage tag with their name','Portable charger','Guidebook for their dream trip'],
  'Animals': ['Treat box for their pet','Photo mug of their pet','Animal adoption pack','Pet bandana','Animal print socks','Zoo or aquarium tickets','Bird feeder','Plush of their favourite animal'],
  'Plants': ['Potted succulent trio','Grow-your-own herb kit','Dried flower bouquet','Hanging planter','Bunch of their favourite flowers','Bonsai starter kit','Pressed flower frame','Ceramic plant pot'],
  'Memories': ['Photo book of the two of you','Framed photo from a day out','Jar of 30 reasons you love them','Star map of a special date','Scrapbook made by the whole group','Mug with an inside joke','Video of messages from friends','Matching bracelets'],
  'Free or nearly free': ['Letter for them to open on the day','Homemade birthday cake','Playlist with a note for each song','Picnic you plan for them','Book of IOU vouchers','Hand-drawn card','Breakfast in the park','Movie marathon at yours']
};
const MESSAGES = {
  'Sweet': [
    'Happy birthday {n}! I’m so lucky to have a friend like you. I hope today is as lovely as you are.',
    'Happy birthday to one of my favourite people. Thank you for always being there, {n}. Have the best day!',
    '{n}, you make everything more fun and every hard day easier. Happy birthday, I love you loads.',
    'Happy {a} birthday {n}! I can’t wait to see everything this year brings you. You deserve all of it.'
  ],
  'Funny': [
    'Happy birthday {n}! You’re not getting older, you’re levelling up. Your knees may disagree.',
    'Happy birthday {n}! I got you a present, but my friendship is still the better gift.',
    'Congratulations on another lap around the sun, {n}. The snacks are on you.',
    'Happy {a} birthday {n}! Officially old enough to know better. Please don’t start now.'
  ],
  'Short': [
    'Happy birthday {n}! Have the best day.',
    'Happy birthday {n}! Cake soon?',
    'It’s {n} day! Happy birthday!',
    'Happy {a} birthday {n}! So proud of you.'
  ],
  'For a card': [
    'Dear {n},\n\nHappy birthday! Thank you for another year of laughs, long chats and very questionable decisions. I hope this one brings you everything you’re hoping for.\n\nAll my love',
    'Dear {n},\n\nWishing you a really happy birthday. I feel so lucky that we’re friends, and I can’t wait for all the memories still to come.\n\nLots of love',
    'Dear {n},\n\nHappy {a} birthday! You’ve done so much this year and I’m proud of you. Eat too much cake, open everything at once and enjoy every minute.\n\nWith love'
  ],
  'Late': [
    'Happy belated birthday {n}! I’m late, but the love is right on time.',
    '{n}, I’m so sorry I missed the day! I hope it was wonderful. Let me make it up to you with cake.',
    'Happy birthday week {n}! That’s a thing now, so I’m not late.'
  ]
};
