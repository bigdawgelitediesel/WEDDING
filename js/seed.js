// Starting data for the wedding planner. Everything here is a default.
// Once you edit something on the site, your browser copy wins over this file.
window.SEED = {
  version: 1,
  settings: { p1: '', p2: '', date: '', venue: '', city: '', budget: 0, guestTarget: 0 },

  // m = months before the wedding the task should be done by (negative = after)
  tasks: [
    ['12+ months out', 12, 'Set the total budget and who is paying for what'],
    ['12+ months out', 12, 'Pick a date, or two backup dates'],
    ['12+ months out', 12, 'Rough guest count'],
    ['12+ months out', 12, 'Tour and book the ceremony and reception venue'],
    ['12+ months out', 11, 'Choose the wedding party'],
    ['9 to 11 months out', 10, 'Book the photographer'],
    ['9 to 11 months out', 10, 'Book the officiant'],
    ['9 to 11 months out', 10, 'Book catering (if the venue does not provide it)'],
    ['9 to 11 months out', 9, 'Book music: DJ or band'],
    ['9 to 11 months out', 9, 'Start dress shopping'],
    ['9 to 11 months out', 9, 'Send save the dates'],
    ['6 to 8 months out', 8, 'Book the florist'],
    ['6 to 8 months out', 8, 'Book the videographer (if wanted)'],
    ['6 to 8 months out', 7, 'Order the dress'],
    ['6 to 8 months out', 7, 'Block hotel rooms for out of town guests'],
    ['6 to 8 months out', 6, 'Plan and book the honeymoon'],
    ['6 to 8 months out', 6, 'Set up the gift registry'],
    ['4 to 5 months out', 5, 'Order the cake or desserts'],
    ['4 to 5 months out', 5, 'Suits or tuxes for the groom and groomsmen'],
    ['4 to 5 months out', 5, 'Bridesmaid dresses ordered'],
    ['4 to 5 months out', 4, 'Order invitations'],
    ['4 to 5 months out', 4, 'Book rentals: tables, chairs, linens, tent, heaters'],
    ['4 to 5 months out', 4, 'Book hair and makeup'],
    ['2 to 3 months out', 3, 'Buy wedding rings'],
    ['2 to 3 months out', 3, 'Mail invitations'],
    ['2 to 3 months out', 3, 'Plan the rehearsal dinner'],
    ['2 to 3 months out', 2, 'Tasting and final menu'],
    ['2 to 3 months out', 2, 'Write the ceremony outline with the officiant'],
    ['2 to 3 months out', 2, 'First dress fitting'],
    ['2 to 3 months out', 2, 'Pick the songs: processional, first dance, do not play list'],
    ['1 month out', 1, 'Get the marriage license (check the county rules and wait time)'],
    ['1 month out', 1, 'Chase down missing RSVPs'],
    ['1 month out', 1, 'Give the final headcount to the caterer and venue'],
    ['1 month out', 1, 'Seating chart'],
    ['1 month out', 1, 'Write vows'],
    ['1 month out', 1, 'Final dress fitting'],
    ['1 month out', 1, 'Build the day of timeline and send it to every vendor'],
    ['2 weeks out', 0.5, 'Confirm arrival times with every vendor'],
    ['2 weeks out', 0.5, 'Pay final balances, or have the checks ready'],
    ['2 weeks out', 0.5, 'Tip envelopes labeled and handed to one person'],
    ['2 weeks out', 0.5, 'Break in the shoes'],
    ['2 weeks out', 0.5, 'Pick who handles problems on the day so the two of you do not'],
    ['Week of', 0.1, 'Pick up the dress and suits'],
    ['Week of', 0.1, 'Pack for the honeymoon'],
    ['Week of', 0.1, 'Rehearsal and rehearsal dinner'],
    ['Week of', 0.1, 'Drop decor, signs and place cards at the venue'],
    ['Week of', 0.1, 'Rings, license and vows in one bag'],
    ['After', -1, 'Return rentals and suits'],
    ['After', -1, 'File the signed marriage license'],
    ['After', -2, 'Send thank you cards'],
    ['After', -2, 'Name change paperwork (if any)']
  ],

  // pct = share of the total budget this line usually takes (a starting guide, not a rule)
  budget: [
    ['Venue', 20], ['Catering and bar', 25], ['Photography', 10], ['Videography', 3],
    ['Dress and alterations', 6], ['Suits', 2], ['Flowers and decor', 9], ['Music', 6],
    ['Cake and desserts', 2], ['Invitations and paper', 2], ['Rings', 3], ['Hair and makeup', 2],
    ['Rentals', 3], ['Officiant and license', 1], ['Transportation', 1], ['Favors and gifts', 1],
    ['Tips and extras', 4]
  ],

  vendors: ['Venue', 'Caterer', 'Photographer', 'Officiant', 'DJ or band', 'Florist', 'Cake', 'Hair and makeup', 'Rentals'],

  dayof: [
    ['10:00', 'Hair and makeup starts', '', ''],
    ['13:00', 'Photographer arrives, getting ready photos', '', ''],
    ['14:30', 'Wedding party and family photos', '', ''],
    ['15:30', 'Guests start arriving', '', ''],
    ['16:00', 'Ceremony', '', ''],
    ['16:30', 'Cocktail hour', '', ''],
    ['17:30', 'Grand entrance and dinner', '', ''],
    ['18:30', 'Toasts', '', ''],
    ['19:00', 'First dance, parent dances', '', ''],
    ['19:30', 'Cake cutting', '', ''],
    ['19:45', 'Dancing', '', ''],
    ['22:00', 'Send off', '', '']
  ]
};
