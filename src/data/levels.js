import level1 from './level1';
import level2 from './level2';
import level3 from './level3';
import level4 from './level4';
import level5 from './level5';
import level6 from './level6';

export const LEVELS = [level1, level2, level3, level4, level5, level6];

export const ALL_LESSONS = LEVELS.flatMap((level) =>
  level.lessons.map((lesson) => ({ ...lesson, levelId: level.id, levelName: level.name }))
);

export const findLesson = (id) => ALL_LESSONS.find((l) => l.id === id);
export const findLevel = (id) => LEVELS.find((l) => l.id === Number(id));
export const levelOfLesson = (id) => LEVELS.find((l) => l.lessons.some((x) => x.id === id));

export const DAILY_POOL = ALL_LESSONS.flatMap((lesson) =>
  lesson.quiz.map((q) => ({ ...q, lessonId: lesson.id, lessonTitle: lesson.title, verse: lesson.verses[0] }))
);
