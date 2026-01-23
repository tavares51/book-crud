import type { Book } from '../types/book'
import { initialBooks } from './books'

const STORAGE_KEY = 'books-crud'

export function loadBooks(): Book[] {
  if (typeof window === 'undefined') return initialBooks
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return initialBooks
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as Book[]) : initialBooks
  } catch {
    return initialBooks
  }
}

export function saveBooks(books: Book[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books))
}
