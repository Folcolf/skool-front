import type { Grade } from './Grade';

export interface Subject {
  id: number
  name: string
  coefficient: number
  grades?: Grade[]
}
