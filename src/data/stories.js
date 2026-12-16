import { storiesOld } from './storiesOld';
import { storiesNew } from './storiesNew';
import { storiesParables } from './storiesParables';

export const COLLECTIONS = [
  {
    key: 'old',
    label: 'Old Testament',
    note: 'The long story of God choosing a people, from the first morning of the world to the edge of the Gospel.',
    art: 'creation',
    items: storiesOld,
  },
  {
    key: 'new',
    label: 'New Testament',
    note: 'God himself arrives — born in a stable, crucified outside a city gate, risen on the first day of the week.',
    art: 'nativity',
    items: storiesNew,
  },
  {
    key: 'parables',
    label: 'Parables',
    note: 'Stories Jesus told that turn the world upside down: the last first, the lost found, the small enormous.',
    art: 'seed',
    items: storiesParables,
  },
];

export const STORIES = COLLECTIONS.flatMap((c) =>
  c.items.map((s) => ({ ...s, collection: c.key, collectionLabel: c.label }))
);

export const getStory = (id) => STORIES.find((s) => s.id === id);

export const storyIndex = (id) => STORIES.findIndex((s) => s.id === id);

export const neighbours = (id) => {
  const i = storyIndex(id);
  if (i < 0) return { prev: null, next: null };
  return {
    prev: STORIES[i - 1] || null,
    next: STORIES[i + 1] || null,
  };
};

export const searchStories = (q, collection = 'all') => {
  const pool = collection === 'all' ? STORIES : STORIES.filter((s) => s.collection === collection);
  const needle = q.trim().toLowerCase();
  if (!needle) return pool;
  return pool.filter((s) =>
    [s.title, s.summary, s.ref, s.era, ...(s.tell || [])].join(' ').toLowerCase().includes(needle)
  );
};
