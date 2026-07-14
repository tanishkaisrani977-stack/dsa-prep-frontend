import { questions, roadmapSections } from '../data/dsaData';

export const INITIAL_COMPLETED_IDS = questions.filter((item) => item.done).map((item) => item.id);

export function getQuestionsWithProgress(completedIds) {
  const completedSet = new Set(completedIds);

  return questions.map((question) => ({
    ...question,
    done: completedSet.has(question.id),
  }));
}

export function buildRoadmap(completedIds) {
  const completedSet = new Set(completedIds);

  return roadmapSections.map((section) => {
    const sectionQuestions = section.questionIds
      .map((id) => questions.find((question) => question.id === id))
      .filter(Boolean)
      .map((question) => ({
        ...question,
        done: completedSet.has(question.id),
      }));

    const solved = sectionQuestions.filter((question) => question.done).length;

    return {
      ...section,
      questions: sectionQuestions,
      solved,
      total: sectionQuestions.length,
    };
  });
}

export function getDifficultyCounts(questionsWithProgress) {
  return ['Easy', 'Medium', 'Hard'].reduce((counts, difficulty) => {
    counts[difficulty] = questionsWithProgress.filter((item) => item.difficulty === difficulty).length;
    return counts;
  }, {});
}

export function findSectionIndexForQuestion(roadmap, questionId) {
  return roadmap.findIndex((section) => section.questions.some((question) => question.id === questionId));
}
