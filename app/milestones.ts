export type Milestone = { amount: number; date: string; label: string };

/** Milestones still ahead. Once a date passes, that milestone is dropped and its amount is added to the next one. */
export function upcomingMilestones(milestones: Milestone[], today: string): Milestone[] {
  const isAhead = (milestone: Milestone) => Date.parse(`${milestone.date} UTC`) >= Date.parse(today);
  const carriedOver = milestones.filter((milestone) => !isAhead(milestone)).reduce((sum, milestone) => sum + milestone.amount, 0);
  return milestones.filter(isAhead).map((milestone, index) => index === 0 ? { ...milestone, amount: milestone.amount + carriedOver } : milestone);
}

/**
 * What the fund card counts towards: the next milestone the money raised has not yet covered.
 * Amounts are running totals, so everything raised so far counts. Null once nothing is left to reach.
 */
export function currentTarget(upcoming: Milestone[], fundsRaised: number) {
  let total = 0;
  for (const milestone of upcoming) {
    total += milestone.amount;
    if (fundsRaised < total) return { amount: total, date: milestone.date };
  }
  return null;
}
