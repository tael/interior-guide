const BASE = '#78716C'
const HIDDEN = '#B45309'
const WET = '#0F766E'
const FINISH = '#9A3412'

export const TIMELINE_DAYS = 28

/** start 는 공사 며칠째인지, days 는 기간. phase 는 준비, 매립, 습식, 마감의 색이다 */
export const TIMELINE = [
  { label: '보양', start: 1, days: 1, phase: BASE },
  { label: '철거', start: 2, days: 3, phase: BASE },
  { label: '창호', start: 5, days: 2, phase: HIDDEN },
  { label: '설비', start: 5, days: 3, phase: HIDDEN },
  { label: '전기 배선', start: 7, days: 2, phase: HIDDEN },
  { label: '방수', start: 8, days: 4, phase: WET },
  { label: '목공', start: 9, days: 6, phase: HIDDEN },
  { label: '타일', start: 13, days: 4, phase: WET },
  { label: '필름', start: 16, days: 3, phase: FINISH },
  { label: '도장', start: 17, days: 3, phase: FINISH },
  { label: '도배', start: 20, days: 2, phase: FINISH },
  { label: '마루·장판', start: 22, days: 2, phase: FINISH },
  { label: '가구·조명', start: 24, days: 3, phase: FINISH },
  { label: '청소·검수', start: 27, days: 2, phase: BASE },
]

export const FLOW_STAGES = [
  { steps: ['보양'], reason: '시작' },
  { steps: ['철거'], reason: '공용부를 덮은 뒤 뜯기 시작합니다' },
  { steps: ['창호', '설비', '전기 배선'], reason: '바탕이 드러나야 배관과 전선을 넣습니다' },
  { steps: ['방수', '목공'], reason: '누수 시험과 배선 확인을 마친 뒤 덮습니다' },
  { steps: ['타일'], reason: '방수층이 마르고 물이 새지 않아야 붙입니다' },
  { steps: ['필름', '도장'], reason: '먼지와 물을 쓰는 일이 끝나야 표면을 다룹니다' },
  { steps: ['도배', '마루·장판'], reason: '냄새와 가루가 빠진 뒤 벽과 바닥을 마감합니다' },
  { steps: ['가구·조명'], reason: '벽과 바닥이 끝나야 몸통을 고정합니다' },
  { steps: ['청소·검수'], reason: '모두 달고 나서 한 번에 켜고 확인합니다' },
]

export const CREW_ROWS = [
  { label: '보양', min: 1, max: 2, trade: '보통인부', tool: '보양판' },
  { label: '철거', min: 2, max: 4, trade: '철거공', tool: '파괴 해머' },
  { label: '창호', min: 2, max: 4, trade: '창호공', tool: '수평기' },
  { label: '설비', min: 1, max: 2, trade: '배관공', tool: '수압 시험기' },
  { label: '전기 배선', min: 1, max: 2, trade: '내선전공', tool: '검전기' },
  { label: '방수', min: 1, max: 2, trade: '방수공', tool: '롤러' },
  { label: '목공', min: 2, max: 3, trade: '내장 목수', tool: '레이저 레벨' },
  { label: '타일', min: 1, max: 2, trade: '타일공', tool: '타일 절단기' },
  { label: '필름', min: 2, max: 3, trade: '필름공', tool: '히트건' },
  { label: '도장', min: 1, max: 3, trade: '도장공', tool: '샌딩기' },
  { label: '도배', min: 2, max: 4, trade: '도배공', tool: '풀 기계' },
  { label: '마루·장판', min: 1, max: 3, trade: '마루공', tool: '마루 절단기' },
  { label: '가구·조명', min: 3, max: 3, trade: '설치기사와 전공', tool: '충전 드릴' },
  { label: '청소·검수', min: 2, max: 4, trade: '청소 인력', tool: '청소기' },
]

export interface LayerSection {
  title: string
  note: string
  /** floor 는 위에서 아래로, wall 은 실내 쪽에서 바깥쪽으로 적는다 */
  kind: 'floor' | 'wall'
  layers: { name: string; role: string; size: number; color: string }[]
}

export const LAYER_SECTIONS: LayerSection[] = [
  {
    title: '욕실 바닥 단면',
    note: '위가 발이 닿는 면입니다.',
    kind: 'floor',
    layers: [
      { name: '타일과 줄눈', role: '물을 배수구로 흘립니다', size: 3, color: '#D6D3D1' },
      { name: '접착제·모르타르', role: '기울기를 잡고 타일을 붙입니다', size: 3, color: '#A8A29E' },
      { name: '방수층', role: '벽까지 이어 올려 물을 막습니다', size: 3, color: '#5EAD9B' },
      { name: '바탕 미장', role: '파인 곳을 메워 고르게 합니다', size: 3, color: '#C7BFB6' },
      { name: '콘크리트 바닥', role: '아랫집 천장과 맞닿은 구조체입니다', size: 6, color: '#8A8580' },
    ],
  },
  {
    title: '방바닥 단면',
    note: '바닥 난방이 있는 아파트의 예시입니다.',
    kind: 'floor',
    layers: [
      { name: '마루·장판', role: '바닥이 마른 뒤 깝니다', size: 3, color: '#C89B6C' },
      { name: '접착제', role: '빈 곳 없이 펴 바릅니다', size: 2.6, color: '#E9C98F' },
      { name: '마감 모르타르와 난방관', role: '못이나 드릴로 뚫지 않습니다', size: 5, color: '#C7BFB6' },
      { name: '단열·완충층', role: '열과 바닥 충격음을 줄입니다', size: 4, color: '#F2D7DC' },
      { name: '콘크리트 바닥', role: '집을 받치는 구조체입니다', size: 5, color: '#8A8580' },
    ],
  },
  {
    title: '바깥쪽 벽 단면',
    note: '왼쪽이 방 안입니다.',
    kind: 'wall',
    layers: [
      { name: '벽지·페인트', role: '이음매를 메운 뒤 마감합니다', size: 3, color: '#FBEAE0' },
      { name: '석고보드', role: '이음매를 엇갈리게 붙입니다', size: 3.4, color: '#D6D3D1' },
      { name: '방습층', role: '실내 습기가 단열재로 들어가지 않게 합니다', size: 3, color: '#8DB6D6' },
      { name: '단열재', role: '틈을 남기면 결로가 생깁니다', size: 5, color: '#F0C75E' },
      { name: '콘크리트 외벽', role: '균열과 누수를 먼저 고칩니다', size: 6, color: '#8A8580' },
    ],
  },
]

export const ROOM_MARKS = [
  { x: 50, y: 184, place: '욕실 배수구', look: '물이 고이거나 둘레가 비어 있는지 봅니다' },
  { x: 24, y: 200, place: '욕실 바닥 모서리', look: '방수와 실리콘이 끊긴 곳을 찾습니다' },
  { x: 70, y: 100, place: '벽 타일', look: '두드려 빈 소리가 나는 범위를 표시합니다' },
  { x: 142, y: 176, place: '세면대 배관', look: '물을 틀고 이음부를 마른 휴지로 닦아 봅니다' },
  { x: 312, y: 62, place: '창틀 둘레', look: '외풍, 결로, 끊긴 실란트를 확인합니다' },
  { x: 211, y: 90, place: '문틀', look: '문이 저절로 움직이거나 바닥에 걸리는지 봅니다' },
  { x: 250, y: 150, place: '벽지 이음매', look: '작업등을 옆에서 비춰 벌어진 곳을 찾습니다' },
  { x: 290, y: 200, place: '바닥과 걸레받이', look: '밟을 때 소리와 벌어진 틈을 확인합니다' },
]
