const done = (s) => Object.keys(s.completedLessons).length;
const perfect = (s) => Object.values(s.quizScores).filter((q) => q.correct === q.total && q.total >= 3).length;

export const BADGES = [
  { id: 'first-step', name: 'First Step', desc: 'Finish your first lesson', icon: 'foot', test: (s) => done(s) >= 1 },
  { id: 'storyteller', name: 'Storyteller', desc: 'Finish 5 lessons', icon: 'book', test: (s) => done(s) >= 5 },
  { id: 'scribe', name: 'Scribe', desc: 'Finish 12 lessons', icon: 'scroll', test: (s) => done(s) >= 12 },
  { id: 'disciple', name: 'Disciple', desc: 'Finish 24 lessons', icon: 'cross', test: (s) => done(s) >= 24 },
  { id: 'quiz-ace', name: 'Quiz Ace', desc: 'Get a perfect quiz', icon: 'star', test: (s) => perfect(s) >= 1 },
  { id: 'quiz-champ', name: 'Quiz Champion', desc: 'Five perfect quizzes', icon: 'trophy', test: (s) => perfect(s) >= 5 },
  { id: 'streak-3', name: 'Three Days Faithful', desc: '3-day streak', icon: 'flame', test: (s) => s.streak >= 3 },
  { id: 'streak-7', name: 'Week of Grace', desc: '7-day streak', icon: 'flame', test: (s) => s.streak >= 7 },
  { id: 'streak-30', name: 'A Month with God', desc: '30-day streak', icon: 'sun', test: (s) => s.streak >= 30 },
  { id: 'verse-10', name: 'Verse Keeper', desc: 'Save 10 Bible verses', icon: 'bookmark', test: (s) => s.savedVerses.length >= 10 },
  { id: 'prayer-10', name: 'Prayer Warrior', desc: 'Pray 10 prayers', icon: 'hands', test: (s) => Object.values(s.prayersRead).filter(Boolean).length >= 10 },
  { id: 'daily-5', name: 'Daily Light', desc: '5 daily challenges', icon: 'spark', test: (s) => Object.keys(s.daily).length >= 5 },
  { id: 'jumuiya-5', name: 'Jumuiya Servant', desc: 'Serve in 5 community tasks', icon: 'people', test: (s) => Object.values(s.jumuiyaDone).filter(Boolean).length >= 5 },
  { id: 'story-scholar', name: 'Story Scholar', desc: 'Explore 10 Bible stories', icon: 'book', test: (s) => Object.keys(s.storiesRead || {}).length >= 10 },
  { id: 'story-elder', name: 'Keeper of Stories', desc: 'Explore 30 Bible stories', icon: 'scroll', test: (s) => Object.keys(s.storiesRead || {}).length >= 30 },
  { id: 'rank-disciple', name: 'Rank: Disciple', desc: 'Reach 400 XP', icon: 'up', test: (s) => s.xp >= 400 },
  { id: 'rank-witness', name: 'Rank: Witness', desc: 'Reach 750 XP', icon: 'up', test: (s) => s.xp >= 750 },
  { id: 'rank-apostle', name: 'Rank: Apostle', desc: 'Reach 1200 XP', icon: 'up', test: (s) => s.xp >= 1200 },
];
