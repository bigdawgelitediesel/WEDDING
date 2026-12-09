// Vendors that have written back. Highlights only, never the whole message.
// Each entry: { name, city, food, available, total, basis, price, fees, notes, replied }
//   total = one number to sort by (dollars for about 150 guests), or null if they gave no total.
window.RESPONSES_DATE = 'Dec 9, 2026';
window.RESPONSES_NOTE = 'No replies yet.';
window.RESPONSES = [
  { name: 'Ranch Eats', city: 'Cheyenne, WY', food: 'Taco buffet', available: 'Available (last opening that day)', total: 4318.63, basis: 'total for 150 guests, tax and tip included',
    price: '$19.25 per person ($2,887.50). Fiesta Buffet: chicken and beef taco meat, rice, refried beans, southwest salad, sauteed veggies, tortillas, toppings, chips and pico, churros, flavored water and lemonade. Steak is $2.79 more per person.',
    fees: 'Labor $650 (travel, setup, tear down, running the buffet). Staff gratuity 18% = $636.75. Tax 5% = $144.38.',
    notes: '50% down to book, balance due one week before. Date is not held until the deposit is paid and the contract is signed. They bring plates, cups, cutlery, napkins and buffet linens. They need buffet tables, water and garbage cans. No power needed. Guest count and menu can change until one week out.',
    replied: 'Dec 9, 2026' },
  { name: 'Fat Tomato Food Truck & Catering', city: 'Fort Collins, CO', food: 'Taco bar', available: 'Available (buffet, not the truck)', total: 5362.37, basis: 'total for 150 guests, tax and tip included',
    price: '$26 per person ($3,900). Taco bar: carne asada, sweet chili chicken, mojo roasted pork, black beans, corn and flour tortillas, salsas and toppings, plus elote and chips and salsa.',
    fees: 'Travel $350. Setup and cleanup service $300 (optional). Gratuity $390. Tax 8.55% = $422.37.',
    notes: '25% deposit to book, balance due 14 days before. Only needs a hand sink. Without the optional $300 setup service the total is about $5,037.',
    replied: 'Dec 9, 2026' },
  { name: 'Denver Street Tacos (Food Truck Avenue)', city: 'Denver, CO', food: 'Taco trucks', available: 'Available, will travel', total: 6500, basis: 'for 150 guests, entree only, before tax (2 trucks)',
    price: 'They recommend 2 trucks, 75 guests each. Per truck: entree only $2,000 food + $600 booking fee. Entree and side $2,200 + $660. Entree, side and drink $2,425 + 15% booking fee.',
    fees: 'Travel $650 per truck ($1,300). Tax on food is extra. Booking fee is non-refundable and does not go toward the food.',
    notes: 'Totals for 2 trucks before tax: about $6,500 entree only, $7,020 with a side, $6,878 with a side and drink. 2 hours of service. Booking fee plus 50% of food due at signing, 25% at 28 days out, rest at 14 days out. Trucks need no hookups, just a 30 to 45 ft by 10 ft spot. Quote is good for 7 days.',
    replied: 'Dec 9, 2026' },
  { name: "Kennison's Katering", city: 'Cheyenne, WY', food: 'BBQ or buffet', available: 'Available', total: null,
    price: 'No price yet. Wants to know which BBQ or buffet menu items you want, then will send pricing, travel fee and payment terms.',
    notes: 'Licensed and insured. Waiting on your answer.',
    replied: 'Dec 9, 2026' },
  { name: 'Fresh Plate Catering', city: 'Loveland, CO', food: 'Buffet', available: 'Will travel to Wyoming', total: null,
    price: 'No price yet.',
    notes: 'Asked if the venue has an oven they can use. If not, they bring their own. Waiting on the answer from the venue.',
    replied: 'Dec 9, 2026' },
  { name: "Totally 80's Pizza", city: 'Fort Collins, CO', food: 'Pizza', available: 'Pickup only', total: null,
    price: 'No price given.',
    notes: 'Does not do mobile catering. The only option is picking the pizzas up in Fort Collins.',
    replied: 'Dec 9, 2026' },
  { name: 'Basic Kneads Pizza', city: 'Golden, CO', food: 'Wood-fired pizza', available: 'Not available', total: null,
    price: 'Declined.',
    notes: 'Not licensed or insured for Wyoming, so they cannot do the event.',
    replied: 'Dec 9, 2026' },
  { name: "Witty Pork's Woodfired Pizza", city: 'Fort Collins, CO', food: 'Wood-fired pizza', available: 'Not available', total: null,
    price: 'Declined.',
    notes: "Open that date, but Pine Bluffs is too far to travel with food in the truck. They suggested Wyoming mobile wood-fired pizza names to look up: Oasis Wood Fired Pizza, Off The Grid Pizza, Ruby's Traveling Pizzeria, 307pizza, Backwoods Pizza.",
    replied: 'Dec 9, 2026' }
];
