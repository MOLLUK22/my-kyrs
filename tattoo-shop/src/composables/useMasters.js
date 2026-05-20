import { ref } from 'vue'
import { masters as initialMasters } from '../data/masters'

const masters = ref(initialMasters)

export function useMasters() {
  return { masters }
}