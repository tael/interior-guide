import { loadJSON, removeKey, saveJSON } from '@/utils/storage'

const KEY = 'checklist'

export function loadChecked(): string[] {
  const saved = loadJSON<unknown>(KEY, [])
  return Array.isArray(saved) ? saved.filter((id): id is string => typeof id === 'string') : []
}

export const saveChecked = (ids: string[]) => saveJSON(KEY, ids)

export const clearChecked = () => removeKey(KEY)
