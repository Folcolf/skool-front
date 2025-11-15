import type { SchoolClass } from './Class';
import type { Grade } from './Grade';

export interface Student {
  id: number
  firstName: string
  lastName: string
  schoolClass?: SchoolClass
  grades?: Grade[]
}
