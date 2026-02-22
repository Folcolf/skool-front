import type { Student } from './Student';

export interface SchoolClass {
  id: number
  name: string
  students?: Student[]
}
