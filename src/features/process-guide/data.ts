import { CATEGORY_IMAGES, type PhotoInfo } from '@/constants/categoryImages'
import { FIELD_STEPS } from '@/features/field-guide/data'

/** 현장 시공 가이드의 공정 사진을 함께 쓴다 */
const fieldPhoto = (id: string): PhotoInfo => FIELD_STEPS.find((step) => step.id === id)!.photo

export interface StepPhoto extends PhotoInfo {
  /** 좁게 잘릴 때 남길 위치 */
  position?: string
}

export interface ProcessStep {
  id: string
  title: string
  /** 두 작업을 묶은 단계는 작업마다 1장씩 나란히 보여준다 */
  photos: StepPhoto[]
  work: string
  decide: string[]
  check: string[]
  questionIds: string[]
}

// 순서는 knowledgeBase 의 etc-002 답변을 따른다
export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'demolition',
    title: '철거',
    photos: [fieldPhoto('demolition')],
    work: '바꿀 마감재와 설비를 뜯어내고 폐기물을 치웁니다.',
    decide: ['남길 것과 철거할 것의 범위', '벽을 트는 경우 철거가 가능한 벽인지와 필요한 허가'],
    check: ['철거 범위가 견적서대로인지', '드러난 바닥과 벽에 누수·균열이 있는지'],
    questionIds: ['dem-002', 'dem-001'],
  },
  {
    id: 'window',
    title: '창호(샤시) 교체',
    photos: [fieldPhoto('window')],
    work: '기존 창틀을 떼어내고 새 창호를 설치합니다.',
    decide: ['창 종류와 유리 사양', '창틀 색상과 여닫는 방향'],
    check: ['창이 걸림 없이 여닫히고 잠기는지', '창틀 주변 틈이 메워졌는지'],
    questionIds: ['win-001', 'win-002'],
  },
  {
    id: 'piping',
    title: '배관·배선 공사',
    photos: [
      { ...fieldPhoto('plumbing'), position: 'object-[15%_50%]' },
      { ...fieldPhoto('electrical'), position: 'object-[85%_50%]' },
    ],
    work: '벽과 바닥 속에 들어갈 수도·난방 배관, 전선, 에어컨 배관을 설치합니다.',
    decide: ['콘센트·스위치·조명 위치', '가전과 수전, 에어컨을 둘 자리'],
    check: ['배관 연결 부위에 누수가 없는지', '배관·배선 위치를 사진으로 남겼는지'],
    questionIds: ['etc-015', 'wat-003', 'etc-006'],
  },
  {
    id: 'waterproof',
    title: '방수',
    photos: [fieldPhoto('waterproofing')],
    work: '욕실처럼 물을 쓰는 곳의 바닥과 벽에 방수층을 만듭니다.',
    decide: ['방수할 범위', '방수 방식과 말리는 기간'],
    check: ['방수층이 충분히 말랐는지', '물을 채워 보는 시험에서 새지 않는지'],
    questionIds: ['bat-002', 'wat-002'],
  },
  {
    id: 'tile',
    title: '미장·타일 시공',
    photos: [fieldPhoto('tile')],
    work: '바닥과 벽면을 평탄하게 고르고 타일을 붙입니다.',
    decide: ['타일 종류·크기와 줄눈 색상', '배수구 위치와 바닥 기울기'],
    check: ['미장면이 마르고 평탄한지', '타일이 들뜨지 않고 물이 배수구로 빠지는지'],
    questionIds: ['etc-004', 'flo-002'],
  },
  {
    id: 'wall',
    title: '도배·도장',
    photos: [
      { ...fieldPhoto('wallpaper'), position: 'object-[70%_50%]' },
      { ...fieldPhoto('painting'), position: 'object-[22%_50%]' },
    ],
    work: '벽과 천장에 벽지를 바르거나 페인트를 칠합니다.',
    decide: ['벽지 또는 페인트의 종류와 색상', '곰팡이가 있던 벽의 처리 방법'],
    check: ['이음매가 벌어지거나 들뜬 곳이 없는지', '바닥재를 깔기 전에 마감이 말랐는지'],
    questionIds: ['dob-002', 'pai-002', 'dob-004'],
  },
  {
    id: 'floor',
    title: '바닥재',
    photos: [fieldPhoto('flooring')],
    work: '마루나 장판을 깝니다.',
    decide: ['바닥재 종류와 색상', '걸레받이와 문턱 마감 방식'],
    check: ['밟았을 때 들뜨거나 벌어진 곳이 없는지', '가구를 들이기 전에 바닥 보양을 했는지'],
    questionIds: ['flo-001', 'flo-005'],
  },
  {
    id: 'furniture',
    title: '가구·붙박이장',
    photos: [fieldPhoto('furniture')],
    work: '싱크대, 붙박이장 같은 맞춤 가구를 설치합니다.',
    decide: ['수납 구성과 문짝 색상', '빌트인 가전의 크기'],
    check: ['문과 서랍이 걸림 없이 열리는지', '싱크대 급수·배수에 누수가 없는지'],
    questionIds: ['kit-001', 'etc-008'],
  },
  {
    id: 'lighting',
    title: '조명·전기 마감',
    photos: [CATEGORY_IMAGES['전기조명']],
    work: '조명 기구, 콘센트, 스위치를 답니다.',
    decide: ['조명 기구와 빛 색상', '콘센트·스위치 덮개 디자인'],
    check: ['모든 조명과 콘센트가 작동하는지', '누전 차단기가 내려가지 않는지'],
    questionIds: ['elc-001', 'elc-004'],
  },
  {
    id: 'move-in',
    title: '청소·입주',
    photos: [fieldPhoto('inspection')],
    work: '공사 먼지를 청소하고 하자를 점검한 뒤 입주합니다.',
    decide: ['청소를 직접 할지 업체에 맡길지', '하자 접수 방법과 잔금 지급 시점'],
    check: ['하자 목록을 사진과 함께 정리했는지', '하자보수 기간과 범위를 서면으로 받았는지'],
    questionIds: ['etc-014', 'etc-016'],
  },
]
