// Scheduler Module v2
// SM-2 Spaced Repetition Algorithm Implementation

/**
 * SM-2 Algorithm
 * Based on SuperMemo 2 algorithm for spaced repetition
 *
 * Grade scale:
 * 0 - Again (complete blackout)
 * 1 - Hard (incorrect response, but remembered after)
 * 2 - Good (correct with difficulty)
 * 3 - Good (correct)
 * 4 - Easy (correct, effortless)
 * 5 - Easy (perfect)
 *
 * In our simplified 4-button UI:
 * 0 = Again (1 min)
 * 1 = Hard (10 min)
 * 3 = Good (1 day)
 * 5 = Easy (4 days)
 */

export function calculateNextInterval(card, grade) {
  let { easeFactor = 2.5, interval = 0, repetitions = 0 } = card;

  // Convert grade to SM-2 scale (0-5)
  // Our UI uses: 0, 1, 3, 5
  const sm2Grade = grade;

  if (sm2Grade >= 3) { // Good or Easy
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetitions++;
  } else { // Again or Hard
    repetitions = 0;
    // Again (0) = 1 minute, Hard (1) = 10 minutes
    interval = sm2Grade === 0 ? 1/1440 : 10/1440; // in days
  }

  // Update ease factor
  // EF' = EF + (0.1 - (5-q)*(0.08 + (5-q)*0.02))
  // where q is the grade (0-5)
  easeFactor = easeFactor + (0.1 - (5 - sm2Grade) * (0.08 + (5 - sm2Grade) * 0.02));
  easeFactor = Math.max(1.3, easeFactor); // Minimum ease factor

  return {
    easeFactor: Number(easeFactor.toFixed(2)),
    interval: Math.max(1/1440, interval), // Minimum 1 minute
    repetitions
  };
}

export function calculateDueDate(intervalDays) {
  const now = Date.now();
  return now + intervalDays * 24 * 60 * 60 * 1000;
}

export function getCardState(card) {
  const now = Date.now();
  const isDue = card.dueDate <= now;
  const isNew = card.repetitions === 0;
  const isLearning = card.repetitions > 0 && card.repetitions < 3;
  const isReview = card.repetitions >= 3;

  return {
    isDue,
    isNew,
    isLearning,
    isReview,
    daysUntilDue: isDue ? 0 : Math.ceil((card.dueDate - now) / (24 * 60 * 60 * 1000))
  };
}

export function getNextReviewTimes(card) {
  const grades = [0, 1, 3, 5];
  const labels = ['Lại (1p)', 'Khó (10p)', 'Tốt (1ng)', 'Dễ (4ng)'];

  return grades.map((grade, i) => {
    const { interval } = calculateNextInterval(card, grade);
    const dueDate = calculateDueDate(interval);
    return {
      grade,
      label: labels[i],
      intervalDays: interval,
      dueDate,
      dueString: formatInterval(interval)
    };
  });
}

function formatInterval(days) {
  if (days < 1/1440) return '< 1p';
  if (days < 1/60) return `${Math.round(days * 1440)}p`;
  if (days < 1) return `${Math.round(days * 24)}g`;
  if (days < 7) return `${Math.round(days)}ng`;
  if (days < 30) return `${Math.round(days / 7)}tuần`;
  if (days < 365) return `${Math.round(days / 30)}tháng`;
  return `${Math.round(days / 365)}năm`;
}

export function sortCardsForReview(cards) {
  // Sort by due date (overdue first), then by ease factor (harder first)
  return [...cards].sort((a, b) => {
    // Overdue cards first
    const aOverdue = a.dueDate < Date.now();
    const bOverdue = b.dueDate < Date.now();
    if (aOverdue !== bOverdue) return aOverdue ? -1 : 1;

    // Then by due date
    if (a.dueDate !== b.dueDate) return a.dueDate - b.dueDate;

    // Then by ease factor (lower = harder = review first)
    return a.easeFactor - b.easeFactor;
  });
}

export function getDailyLimits(settings) {
  return {
    newCards: settings.dailyNewLimit || 20,
    reviewCards: settings.dailyReviewLimit || 100
  };
}