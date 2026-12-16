// Maps the app's colour scene names onto ink illustrations, so every
// lesson story gets a line drawing in the style of the story pages.
const MAP = {
  creation: 'creation',
  creationcare: 'creation',
  garden: 'garden',
  nativity: 'nativity',
  baptism: 'baptism',
  commandments: 'tablets',
  beatitudes: 'crowd',
  call: 'net',
  child: 'children',
  conscience: 'hand',
  creed: 'scroll',
  eucharist: 'supper',
  family: 'children',
  history: 'scroll',
  jumuiya: 'crowd',
  liturgy: 'flame',
  mary: 'angel',
  mass: 'supper',
  mercy: 'samaritan',
  mission: 'road',
  pentecost: 'flame',
  poor: 'samaritan',
  prayer: 'hand',
  sacraments: 'baptism',
  saints: 'crown',
  truth: 'scroll',
  unity: 'crowd',
};

export const inkFor = (name) => MAP[name] || 'scroll';
