import { existsSync } from 'node:fs'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { CREW_ROWS, FIELD_STEPS, FLOW_STAGES, FieldGuide, TIMELINE, TIMELINE_DAYS, getSponsor } from '@/features/field-guide'
import { getRelatedQuestions } from '@/features/process-guide'

afterEach(() => {
  cleanup()
  localStorage.clear()
})

describe('현장 시공 가이드', () => {
  it('공정마다 사진 파일과 실제 질문이 있다', () => {
    FIELD_STEPS.forEach((step) => {
      expect(existsSync(`public/images/${step.photo.file}`), step.photo.file).toBe(true)
      expect(getRelatedQuestions(step.questionIds)).toHaveLength(step.questionIds.length)
    })
  })

  it('도식은 모든 공정을 담고 타임라인은 기간 안에 끝난다', () => {
    const labels = TIMELINE.map((row) => row.label)
    expect(labels).toHaveLength(FIELD_STEPS.length)
    expect(CREW_ROWS.map((row) => row.label)).toEqual(labels)
    expect(FLOW_STAGES.flatMap((stage) => stage.steps).sort()).toEqual([...labels].sort())
    TIMELINE.forEach(({ start, days }) => expect(start + days - 1).toBeLessThanOrEqual(TIMELINE_DAYS))
  })

  it('공정을 고르면 내용이 바뀌고 확인 표시는 다시 열어도 남는다', () => {
    const props = { onOpenQuestion: vi.fn(), onOpenTool: vi.fn() }
    const { unmount } = render(<FieldGuide {...props} />)
    fireEvent.click(screen.getByRole('button', { name: '8. 타일' }))
    fireEvent.click(screen.getByLabelText('줄눈 폭이 일정하다'))
    unmount()
    render(<FieldGuide {...props} />)
    fireEvent.click(screen.getByRole('button', { name: '8. 타일' }))
    expect(screen.getByLabelText('줄눈 폭이 일정하다')).toBeChecked()
    fireEvent.click(screen.getByRole('button', { name: '비용 계산기' }))
    expect(props.onOpenTool).toHaveBeenCalledWith('calculator')
  })

  it('계약한 업체가 없으면 업체 연결을 그리지 않는다', () => {
    expect(getSponsor('tile')).toBeUndefined()
  })
})
