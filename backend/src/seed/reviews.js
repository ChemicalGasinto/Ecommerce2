const avatar = (seed) => `https://picsum.photos/seed/fernwood-avatar-${seed}/96/96`;

export const reviews = [
  {
    id: 'r-1',
    name: 'Priya Nandakumar',
    rating: 5,
    avatar: avatar(1),
    product: 'Harlow 3-Seater Sofa',
    review:
      "This is the most comfortable sofa we've owned. The boucle fabric held up beautifully through a full year with two kids and a dog, and it still looks brand new.",
  },
  {
    id: 'r-2',
    name: 'Marcus Whitfield',
    rating: 5,
    avatar: avatar(2),
    product: 'Ridgeline Dining Table',
    review:
      'Solid, heavy, exactly the reclaimed look we wanted for the dining room. Assembly took about 40 minutes with two people and the instructions were clear.',
  },
  {
    id: 'r-3',
    name: 'Elena Bautista',
    rating: 4,
    avatar: avatar(3),
    product: 'Bramwell Upholstered Bed Frame',
    review:
      'Beautiful headboard and sturdy frame. Only reason it is not five stars is the slats needed an extra center support beam for our mattress.',
  },
  {
    id: 'r-4',
    name: 'Tobias Reinholt',
    rating: 5,
    avatar: avatar(4),
    product: 'Fenwick Executive Desk',
    review:
      'The oak top is gorgeous in person and the cable management channel actually works as advertised. My home office finally looks put together.',
  },
  {
    id: 'r-5',
    name: 'Amara Osei',
    rating: 5,
    avatar: avatar(5),
    product: 'Holloway Ergonomic Office Chair',
    review:
      'Switched from a big-box store chair and the lumbar support difference is night and day. Eight-hour workdays no longer leave my back aching.',
  },
  {
    id: 'r-6',
    name: 'Jonah Fischer',
    rating: 4,
    avatar: avatar(6),
    product: 'Coastal Teak Outdoor Sofa Set',
    review:
      'Survived a full summer on our deck through sun and rain with no fading. Cushions are genuinely weather-resistant, not just water-repellent for a week.',
  },
];
