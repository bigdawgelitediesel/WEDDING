// What is already known about the wedding. The site copies this into each device once per KNOWN_REV.
// It only fills blanks: anything already typed on a device is left alone. Bump KNOWN_REV when this changes.
window.KNOWN_REV = 23;
window.KNOWN = {
  settings: { p1: 'Jacob', p2: 'Abby', date: '2027-07-17', venue: 'Elk Heart at Pine', city: 'Pine Bluffs, WY', budget: 20000, guestTarget: 150 },

  // [old category, new category, old notes, new notes] renames a budget row before the fill below
  budgetRename: [
    ['Beef steer', 'Beer steer', 'Steer, $550.', 'Highland cow that carries beer in its saddle for guests, $550.']
  ],

  // [category, planned, actual, notes]
  budget: [
    ['Venue', 6800, 6800, 'Elk Heart at Pine, booked for 07/17/27. Paid $2,000 deposit on Dec 13, 2026, $4,800 left. Includes ceremony site, reception barn, restrooms, parking, tables, chairs and decor pieces. Plus a $500 refundable damage deposit.'],
    ['Photography', 2000, 2000, 'Ethan Lowder, $2,000 flat. Paid the $100 non-refundable deposit. The $1,900 balance is due two weeks before the wedding. On site 2:00 PM to 10:00 PM (8 hours). 400+ edited photos within 1.5 months.'],
    ['Music', 1450, 1450, 'DJ, $1,450. Paid $450. The $1,000 balance is due two weeks before the wedding.'],
    ['Invitations and paper', 166, 166, 'Save the dates, $166, paid in full. The invitations themselves are not priced yet.'],
    ['Catering and bar', 2000, 2000, 'Catering, $2,000, just the food for dinner. Paid $1,000 deposit on Dec 13, 2026, $1,000 left.'],
    ['Beer steer', 554, 554, 'Highland cow that carries beer in its saddle for guests, $554. Paid $175 deposit on Dec 14, 2026, $379 left.'],
    ['Bar team', 1500, 1500, 'Bartender, $1,950 total. This budget pays $1,500 of it; the other $450 is on Jake\'s Budget below. $500 down holds the date. Alcohol is BYO.'],
    ['Flowers and decor', 2000, 0, 'Flowers, planned at $2,000. No exact price yet.'],
    ['Dress and alterations', 2848, 2848, 'Abby\'s wedding dress, $2,848. Paid $1,709, the last $1,139 is due in June.'],
    ['Hair and makeup', 580, 580, 'Makeup artist, $580.'],
    ['Cake and desserts', 1500, 1500, 'Cake and dessert, $1,500. Not paid yet.']
  ],

  // [type, business, contact, phone or email, cost, status, notes]
  vendors: [
    ['Venue', 'Elk Heart at Pine', '', '307-214-0088 / hello@elkheartatpine.com', 6800, 'Booked', '6249 County Rd 211, Pine Bluffs, WY. elkheartatpine.com. 35 min from Cheyenne, 1 hr 15 min from Fort Collins. Holds 200 guests. Food trucks and outside caterers allowed if licensed and insured. BYO alcohol, served by a licensed and insured bar team, no cash bar. Everyone out and doors closed by midnight. Cobblestone Inn (40 rooms) is 3 miles away.'],
    ['Photographer', 'Ethan Lowder', 'Ethan Lowder', '', 2000, 'Booked', '$2,000 flat, $100 non-refundable deposit. On site 2:00 PM to 10:00 PM (8 hours). At least 400 edited photos within a month and a half. Gallery link expires after 2 months, so download the photos right away.'],
    ['DJ or band', '', '', '', 1450, 'Booked', 'DJ, $1,450.'],
    ['Bartender', 'Elk Heart preferred bar team', '', '', 1950, 'Quoted', 'The I Do Bar Cart (Ali Meis), the venue preferred bar. $1,950 total (Jake, Dec 26). The main budget pays $1,500 and Jake pays the other $450. Booking them waives the $750 outside bar fee.'],
    ['Caterer', '', '', '', 2000, 'Booked', 'Catering, $2,000, just the food for dinner. Paid $1,000 deposit on Dec 13, 2026, $1,000 left.'],
    ['Florist', '', '', '', 2000, 'Booked', 'Planned at $2,000. No exact price yet.'],
    ['Cake', '', '', '', 1500, 'Quoted', 'Cake and dessert, $1,500. Not paid yet.']
  ],
  // Jake's budget: [item, about how much, note]. Shown under the main budget, never added to it.
  jake: [
    ['Silverbelly Whiskey, 12 bottles', 480, 'About $40 a bottle, before tax and shipping. Buying 12 gets a Livin\' On Love lyric sheet signed by Alan Jackson. Wait for their answer before buying.'],
    ['Liquid Death water', 280, 'Two cans for each of 150 guests, about 300 cans. $250 to $280 at store prices.'],
    ['All alcohol: beer, wine and liquor', 2000, 'Beer, seltzers, wine and a good mix of the basic liquors for 150 guests. A heavy list prices out near $1,700, so $2,000 leaves room. Includes the beer for the beer steer. The bar cart gives a shopping list once it is booked.'],
    ['Jake\'s suit and clothing', 500, 'Suit, shirt, boots, hat and anything else Jake wears. Jake\'s own estimate.'],
    ['Bar team, the part over $1,500', 450, 'The bartender is $1,950 total. The main budget pays $1,500, so this covers the other $450.']
  ],
  // Changes to numbers this file set earlier. A field changes only if it still holds the old value, so anything typed on a device stays.
  updates: [
    { t: 'budget', where: { cat: 'Catering and bar' },
      from: { est: 1500, actual: 0, notes: 'Planned so far is only the venue bar team, about $1,500 (estimate). Alcohol is BYO. Food is not priced yet: quote requests are drafted to pizza, taco, BBQ and other caterers.' },
      to: { est: 2000, actual: 2000, notes: 'Catering, $2,000 total. Cocktail time is included.' } },
    { t: 'vendors', where: { type: 'Caterer', name: '' },
      from: { cost: 0, status: 'Contacted', notes: 'Quote requests sent 12/09/26 to 80 caterers (pizza, tacos, BBQ, Italian, burgers) for about 150 guests. Replies are on the Responses tab.' },
      to: { cost: 2000, status: 'Booked', notes: 'Catering, $2,000 total. Cocktail time is included.' } },
    { t: 'budget', where: { cat: 'Bar team' },
      from: { est: 1500, notes: 'Venue bar team, about $1,500 (estimate). Alcohol is BYO.' },
      to: { est: 1740, notes: 'The I Do Bar Cart. Planning for the higher package, $1,740 with tip. The middle one is $1,495. $500 down holds the date. Alcohol is BYO.' } },
    { t: 'vendors', where: { type: 'Bartender', name: 'Elk Heart preferred bar team' },
      from: { cost: 1500, notes: 'About $1,500 (estimate). Using a bar team that is not on the venue list adds a $750 venue fee.' },
      to: { cost: 1740, notes: 'The I Do Bar Cart (Ali Meis), the venue preferred bar. Choosing between The Proposal, $1,495, and The Ceremony, $1,740. Booking them waives the $750 outside bar fee.' } },
    { t: 'budget', where: { cat: 'Bar team' },
      from: { est: 1740, notes: 'The I Do Bar Cart. Planning for the higher package, $1,740 with tip. The middle one is $1,495. $500 down holds the date. Alcohol is BYO.' },
      to: { est: 1890, notes: 'The I Do Bar Cart. Planning for the higher package, $1,740 with tip, plus $150 for an extra bar helper. The middle package is $1,495. $500 down holds the date. Alcohol is BYO.' } },
    { t: 'budget', where: { cat: 'Bar team' },
      from: { est: 1890, notes: 'The I Do Bar Cart. Planning for the higher package, $1,740 with tip, plus $150 for an extra bar helper. The middle package is $1,495. $500 down holds the date. Alcohol is BYO.' },
      to: { est: 1500, notes: 'The I Do Bar Cart. This budget pays $1,500 of the bar team. Anything above that, about $390 with the higher package and an extra bar helper, Jacob will provide. $500 down holds the date. Alcohol is BYO.' } },
    { t: 'vendors', where: { type: 'Bartender', name: 'Elk Heart preferred bar team' },
      from: { cost: 1740, notes: 'The I Do Bar Cart (Ali Meis), the venue preferred bar. Choosing between The Proposal, $1,495, and The Ceremony, $1,740. Booking them waives the $750 outside bar fee.' },
      to: { cost: 1890, notes: 'The I Do Bar Cart (Ali Meis), the venue preferred bar. Choosing between The Proposal, $1,495, and The Ceremony, $1,740. Plus $150 for an extra bar helper. Booking them waives the $750 outside bar fee.' } },
    // Dec 26, 2026: amounts and payments from the Purchases tab of the Our Wedding Google Sheet.
    { t: 'budget', where: { cat: 'Venue' },
      from: { paid: 0, notes: 'Elk Heart at Pine quote for 07/17/27. Includes ceremony site, reception barn, restrooms, parking, tables, chairs and decor pieces. Plus a $500 refundable damage deposit.' },
      to: { paid: 2000, notes: 'Elk Heart at Pine, booked for 07/17/27. Paid $2,000 deposit on Dec 13, 2026, $4,800 left. Includes ceremony site, reception barn, restrooms, parking, tables, chairs and decor pieces. Plus a $500 refundable damage deposit.' } },
    { t: 'budget', where: { cat: 'Photography' },
      from: { paid: 0, notes: 'Ethan Lowder, $2,000 flat. $100 non-refundable deposit goes toward the total. On site 2:00 PM to 10:00 PM (8 hours). 400+ edited photos within 1.5 months.' },
      to: { paid: 100, notes: 'Ethan Lowder, $2,000 flat. Paid the $100 non-refundable deposit. The $1,900 balance is due two weeks before the wedding. On site 2:00 PM to 10:00 PM (8 hours). 400+ edited photos within 1.5 months.' } },
    { t: 'budget', where: { cat: 'Music' },
      from: { paid: 0, notes: 'DJ.' },
      to: { paid: 450, notes: 'DJ, $1,450. Paid $450. The $1,000 balance is due two weeks before the wedding.' } },
    { t: 'budget', where: { cat: 'Invitations and paper' },
      from: { paid: 0, notes: 'Invites.' },
      to: { paid: 166, notes: 'Save the dates, $166, paid in full. The invitations themselves are not priced yet.' } },
    { t: 'budget', where: { cat: 'Catering and bar' },
      from: { paid: 0, notes: 'Catering, $2,000 total. Cocktail time is included.' },
      to: { paid: 1000, notes: 'Catering, $2,000 total. Cocktail time is included. Paid $1,000 deposit on Dec 13, 2026, $1,000 left.' } },
    { t: 'budget', where: { cat: 'Beer steer' },
      from: { est: 550, actual: 550, paid: 0, notes: 'Highland cow that carries beer in its saddle for guests, $550.' },
      to: { est: 554, actual: 554, paid: 175, notes: 'Highland cow that carries beer in its saddle for guests, $554. Paid $175 deposit on Dec 14, 2026, $379 left.' } },
    { t: 'budget', where: { cat: 'Dress and alterations' },
      from: { est: 2000, actual: 0, notes: 'Abby\'s wedding dress, planned at $2,000.' },
      to: { est: 2848, actual: 2848, notes: 'Abby\'s wedding dress, $2,848. $1,139 is due in June.' } },
    { t: 'budget', where: { cat: 'Hair and makeup' },
      from: { actual: 0 },
      to: { actual: 580 } },
    { t: 'vendors', where: { type: 'Venue', name: 'Elk Heart at Pine' },
      from: { deposit: 0, status: 'Quoted' },
      to: { deposit: 2000, status: 'Booked' } },
    { t: 'vendors', where: { type: 'Photographer', name: 'Ethan Lowder' },
      from: { deposit: 0, due: '', status: 'Quoted' },
      to: { deposit: 100, due: '2027-07-03', status: 'Booked' } },
    { t: 'vendors', where: { type: 'DJ or band', name: '' },
      from: { deposit: 0, due: '', status: 'Quoted' },
      to: { deposit: 450, due: '2027-07-03', status: 'Booked' } },
    { t: 'vendors', where: { type: 'Caterer', name: '' },
      from: { deposit: 0 },
      to: { deposit: 1000 } },
    // Dec 26, 2026: Jake says $1,709 of the dress is paid.
    { t: 'budget', where: { cat: 'Dress and alterations' },
      from: { paid: 0, notes: 'Abby\'s wedding dress, $2,848. $1,139 is due in June.' },
      to: { paid: 1709, notes: 'Abby\'s wedding dress, $2,848. Paid $1,709, the last $1,139 is due in June.' } },
    // Dec 26, 2026: Jake, "Keep flowers on there at 2000".
    { t: 'budget', where: { cat: 'Flowers and decor' },
      from: { est: 1500, notes: 'Flowers, about $1,500. No exact price yet.' },
      to: { est: 2000, notes: 'Flowers, planned at $2,000. No exact price yet.' } },
    { t: 'vendors', where: { type: 'Florist', name: '' },
      from: { cost: 1500, notes: 'About $1,500. No exact price yet.' },
      to: { cost: 2000, notes: 'Planned at $2,000. No exact price yet.' } },
    // Dec 26, 2026: Jake, "bar tender is 1950". Main budget keeps $1,500, Jake's Budget takes the other $450.
    { t: 'budget', where: { cat: 'Bar team' },
      from: { actual: 0, notes: 'The I Do Bar Cart. This budget pays $1,500 of the bar team. Anything above that, about $390 with the higher package and an extra bar helper, Jacob will provide. $500 down holds the date. Alcohol is BYO.' },
      to: { actual: 1500, notes: 'Bartender, $1,950 total. This budget pays $1,500 of it; the other $450 is on Jake\'s Budget below. $500 down holds the date. Alcohol is BYO.' } },
    { t: 'vendors', where: { type: 'Bartender', name: 'Elk Heart preferred bar team' },
      from: { cost: 1890, status: 'Researching', notes: 'The I Do Bar Cart (Ali Meis), the venue preferred bar. Choosing between The Proposal, $1,495, and The Ceremony, $1,740. Plus $150 for an extra bar helper. Booking them waives the $750 outside bar fee.' },
      to: { cost: 1950, status: 'Quoted', notes: 'The I Do Bar Cart (Ali Meis), the venue preferred bar. $1,950 total (Jake, Dec 26). The main budget pays $1,500 and Jake pays the other $450. Booking them waives the $750 outside bar fee.' } },
    // Dec 26, 2026: Jake, "Catering is 2000 just for the food for dinner" (cocktail time is not in it).
    { t: 'budget', where: { cat: 'Catering and bar' },
      from: { notes: 'Catering, $2,000 total. Cocktail time is included. Paid $1,000 deposit on Dec 13, 2026, $1,000 left.' },
      to: { notes: 'Catering, $2,000, just the food for dinner. Paid $1,000 deposit on Dec 13, 2026, $1,000 left.' } },
    { t: 'vendors', where: { type: 'Caterer', name: '' },
      from: { notes: 'Catering, $2,000 total. Cocktail time is included.' },
      to: { notes: 'Catering, $2,000, just the food for dinner. Paid $1,000 deposit on Dec 13, 2026, $1,000 left.' } }
  ],

  // checklist items that are already done (matched by their text)
  // [time, what, who, where] added to Day Of if no row has the same "what"
  dayof: [
    ['22:00', 'Photographer leaves', 'Ethan Lowder', ''],
    ['22:15', 'We head out, between 10:00 and 10:30 PM (no send off)', 'Jacob and Abby', '']
  ],
  // Day Of rows to take off (no send off wanted)
  dayofRemove: ['Send off'],
  // [what, template time, new time] moves a Day Of row only if it still has the template time
  // Ceremony is at 5:00 PM and the photographer is there 2:00 PM to 10:00 PM. The rest is the template moved an hour later.
  dayofTimes: [
    ['Photographer arrives, getting ready photos', '13:00', '14:00'],
    ['Guests start arriving', '15:30', '16:30'],
    ['Ceremony', '16:00', '17:00'],
    ['Cocktail hour', '16:30', '17:30'],
    ['Grand entrance and dinner', '17:30', '18:30'],
    ['Toasts', '18:30', '19:30'],
    ['First dance, parent dances', '19:00', '20:00'],
    ['Cake cutting', '19:30', '20:30'],
    ['Dancing', '19:45', '20:45'],
    ['Send off', '22:00', '23:00'],
    // 30 minute cocktail time, grand entrance about 6:00 PM. The rows after it moved 30 minutes earlier to match.
    ['Grand entrance and dinner', '18:30', '18:00'],
    ['Toasts', '19:30', '19:00'],
    ['First dance, parent dances', '20:00', '19:30'],
    ['Cake cutting', '20:30', '20:00'],
    ['Dancing', '20:45', '20:15'],
    // Ceremony moved to 4:30 PM. Guests arrive 30 minutes before.
    ['Ceremony', '17:00', '16:30'],
    ['Guests start arriving', '16:30', '16:00'],
    // Cocktail time runs 5:00 to 5:45 PM.
    ['Cocktail hour', '17:30', '17:00'],
    // Ceremony is at 5:00 PM (Jake, Dec 14). Guests arrive at 4:30. Cocktail time runs 5:30 to 6:00 PM. Dinner stays at 6:00.
    ['Ceremony', '16:30', '17:00'],
    ['Guests start arriving', '16:00', '16:30'],
    ['Cocktail hour', '17:00', '17:30'],
    ['Cocktail time, 5:00 to 5:45 PM', '17:00', '17:30'],
    // Jake, Dec 14: 45 minute cocktail time, dinner at 6:15 PM. The rows after it move 15 minutes later.
    ['Grand entrance and dinner', '18:00', '18:15'],
    ['Toasts', '19:00', '19:15'],
    ['First dance, parent dances', '19:30', '19:45'],
    ['Cake cutting', '20:00', '20:15'],
    ['Dancing', '20:15', '20:30'],
    // Jake, Dec 15: match the Zola site. Cocktail time 5:30 to 6:30, dinner at 6:30 PM. The rows after it move 15 minutes later.
    ['Grand entrance and dinner', '18:15', '18:30'],
    ['Toasts', '19:15', '19:30'],
    ['First dance, parent dances', '19:45', '20:00'],
    ['Cake cutting', '20:15', '20:30'],
    ['Dancing', '20:30', '20:45']
  ],
  // [old label, new label] renames a Day Of row, applied after the time moves
  dayofRename: [
    ['Cocktail hour', 'Cocktail time, 5:00 to 5:45 PM'],
    ['Cocktail time, 5:00 to 5:45 PM', 'Cocktail time, 5:30 to 6:00 PM'],
    ['Cocktail time, 5:30 to 6:00 PM', 'Cocktail time, 5:30 to 6:15 PM'],
    ['Cocktail time, 5:30 to 6:15 PM', 'Cocktail time, 5:30 to 6:30 PM']
  ],
  // [business, text] added to that vendor's notes and matching budget row if the text is not already there
  addNotes: [
    ['Ethan Lowder', 'Photography', 'On site 2:00 PM to 10:00 PM.'],
    ['Elk Heart at Pine', 'Venue', 'Plus a $500 refundable damage deposit.']
  ],
  done: ['Pick a date, or two backup dates', 'Rough guest count']
};
