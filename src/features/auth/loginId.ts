/** "자동 생성" 버튼용 임의 아이디 */
export function randomLoginId(): string {
  return `moa${Math.random().toString(36).slice(2, 8)}`
}
