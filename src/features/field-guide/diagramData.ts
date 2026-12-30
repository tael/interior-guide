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
  { label: '전기 배선', start: 6, days: 2, phase: HIDDEN },
  { label: '방수', start: 8, days: 4, phase: WET },
  { label: '목공', start: 8, days: 5, phase: HIDDEN },
  { label: '타일', start: 13, days: 4, phase: WET },
  { label: '필름', start: 17, days: 2, phase: FINISH },
  { label: '도장', start: 17, days: 3, phase: FINISH },
  { label: '도배', start: 20, days: 2, phase: FINISH },
  { label: '마루·장판', start: 22, days: 2, phase: FINISH },
  { label: '가구·조명', start: 24, days: 3, phase: FINISH },
  { label: '청소·검수', start: 27, days: 2, phase: BASE },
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
    note: '위에서부터',
    kind: 'floor',
    layers: [
      { name: '타일과 줄눈', role: '배수구 쪽 기울기', size: 3, color: '#D6D3D1' },
      { name: '접착제·모르타르', role: '기울기 잡고 타일 접착', size: 3, color: '#A8A29E' },
      { name: '방수층', role: '벽까지 이어 바름', size: 3, color: '#5EAD9B' },
      { name: '바탕 미장', role: '파인 곳 메우기', size: 3, color: '#C7BFB6' },
      { name: '콘크리트 바닥', role: '아랫집 천장과 맞닿음', size: 6, color: '#8A8580' },
    ],
  },
  {
    title: '방바닥 단면',
    note: '바닥 난방 아파트 기준',
    kind: 'floor',
    layers: [
      { name: '마루·장판', role: '바닥이 마른 뒤 시공', size: 3, color: '#C89B6C' },
      { name: '접착제', role: '빈 곳 없이 도포', size: 2.6, color: '#E9C98F' },
      { name: '마감 모르타르와 난방관', role: '못·드릴 금지', size: 5, color: '#C7BFB6' },
      { name: '단열·완충층', role: '단열, 층간소음 완화', size: 4, color: '#F2D7DC' },
      { name: '콘크리트 바닥', role: '구조체', size: 5, color: '#8A8580' },
    ],
  },
  {
    title: '바깥쪽 벽 단면',
    note: '왼쪽이 방 안',
    kind: 'wall',
    layers: [
      { name: '벽지·페인트', role: '이음매 메운 뒤 마감', size: 3, color: '#FBEAE0' },
      { name: '석고보드', role: '이음매 엇갈려 붙이기', size: 3.4, color: '#D6D3D1' },
      { name: '방습층', role: '실내 습기 차단', size: 3, color: '#8DB6D6' },
      { name: '단열재', role: '틈이 있으면 결로', size: 5, color: '#F0C75E' },
      { name: '콘크리트 외벽', role: '균열·누수 먼저 보수', size: 6, color: '#8A8580' },
    ],
  },
]
