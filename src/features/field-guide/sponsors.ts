/** 공정 안내 아래에 놓는 시공 업체 연결. 계약한 업체가 생기면 여기에 적는다 */
export interface Sponsor {
  /** 연결할 공정. FIELD_STEPS 의 id */
  stepId: string
  name: string
  description: string
  url: string
}

/** 비어 있으면 화면에 아무것도 그리지 않는다. 공정마다 하나만 보인다 */
export const SPONSORS: Sponsor[] = []

export const getSponsor = (stepId: string, sponsors: Sponsor[] = SPONSORS) =>
  sponsors.find((sponsor) => sponsor.stepId === stepId)
