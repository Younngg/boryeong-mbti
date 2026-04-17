/** A 선택 = 1점, B 선택 = 0점 */
export function sumScore(answers: (0 | 1)[]): number {
  return answers.reduce<number>((acc, v) => acc + v, 0);
}

/**
 * 총합 점수(0~10) → 유형 번호(1~10)
 * 예: 0→1, 1→2, …, 9→10, 10→10
 */
export function scoreToType(score: number): number {
  const s = Math.max(0, Math.min(10, score));
  return Math.min(10, s + 1);
}
