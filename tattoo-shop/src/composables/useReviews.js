import { ref } from 'vue'
import { reviews as initialReviews } from '../data/reviews'

const reviews = ref(initialReviews)

export function useReviews() {
  return { reviews }
}