import { ref } from 'vue'
import { portfolio as initialPortfolio } from '../data/portfolio'

const portfolio = ref(initialPortfolio)

export function usePortfolio() {
  return { portfolio }
}