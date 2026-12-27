export interface ChecklistItem {
  /** 저장에 쓰는 값. 문구를 고쳐도 바꾸지 않는다 */
  id: string
  text: string
}

export interface ChecklistStage {
  id: string
  title: string
  items: ChecklistItem[]
}

// 내용 출처: knowledgeBase 의 업체 선정·계약서·하자보수 답변
export const CHECKLIST_STAGES: ChecklistStage[] = [
  {
    id: 'quote',
    title: '견적 비교',
    items: [
      { id: 'quote-breakdown', text: '견적서에 자재 종류·수량·단가·인건비가 구분되어 있다 (총액만 있으면 위험)' },
      { id: 'quote-area', text: '견적서에 평수가 적혀 있다' },
      { id: 'quote-material', text: '자재를 업체가 직접 구매하는지, 자재 마진이 포함되는지 확인했다' },
      { id: 'quote-removal', text: '기존 도배지 등 제거 비용이 포함인지 별도인지 확인했다' },
      { id: 'quote-license', text: '업체의 사업자등록증과 시공 자격증을 확인했다' },
      { id: 'quote-review', text: '플랫폼 리뷰와 시공 후기를 확인했다' },
      { id: 'quote-lowest', text: '최저가 견적은 자재 품질이 낮지 않은지 확인했다' },
    ],
  },
  {
    id: 'contract',
    title: '계약 전',
    items: [
      { id: 'contract-written', text: '지인 소개 업체라도 계약서를 쓴다' },
      { id: 'contract-scope', text: '공사 범위가 방·욕실·주방 등 공간별로 적혀 있다' },
      { id: 'contract-material', text: '자재의 브랜드·제품명·규격·색상이 적혀 있다 ("동급 자재" 같은 표현 없음)' },
      { id: 'contract-schedule', text: '착공일·완공일과 지연 시 손해배상 조항이 있다' },
      { id: 'contract-payment', text: '대금을 나눠 지급한다 (권장: 계약금 30%, 중도금 40%, 잔금 30%)' },
      { id: 'contract-warranty', text: '하자보수 기간(최소 1년)과 범위가 적혀 있다' },
      { id: 'contract-cancel', text: '계약 해지 조건이 적혀 있다' },
    ],
  },
  {
    id: 'work',
    title: '공사 중',
    items: [
      { id: 'work-deposit', text: '선금은 총 견적의 30% 이내로 지급했다' },
      { id: 'work-material', text: '들어온 자재가 계약서의 브랜드·제품명·규격·색상과 같다' },
      { id: 'work-scope', text: '계약한 공사 범위대로 진행되고 있다' },
      { id: 'work-schedule', text: '착공일·완공일 기준으로 일정이 밀리지 않는지 확인했다' },
      { id: 'work-photo', text: '공사 전후 상태를 사진으로 남기고 있다' },
      { id: 'work-record', text: '문제가 생기면 문자·카카오톡 등 서면으로 알린다' },
    ],
  },
  {
    id: 'handover',
    title: '준공 점검',
    items: [
      { id: 'handover-wallpaper', text: '도배가 들뜬 곳이 없다' },
      { id: 'handover-tile', text: '타일이 떨어지거나 줄눈이 갈라진 곳이 없다' },
      { id: 'handover-leak', text: '누수가 있는 곳이 없다' },
      { id: 'handover-evidence', text: '하자는 사진·영상으로 남겼다' },
      { id: 'handover-notice', text: '하자는 업체에 서면(문자·카카오톡 포함)으로 알렸다' },
      { id: 'handover-warranty', text: '하자 보증 기간을 서면으로 받았다' },
      { id: 'handover-balance', text: '공사 완료를 확인한 뒤 잔금을 지급한다' },
      { id: 'handover-dispute', text: '업체가 하자 처리를 거부하면 소비자원(1372)이나 건설분쟁조정위원회에 접수한다' },
    ],
  },
]
