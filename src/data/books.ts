import type { Book } from '../types/book'

export const initialBooks: Book[] = [
  {
    id: '1',
    titulo: 'O Hobbit',
    autor: 'J. R. R. Tolkien',
    dataPublicacao: '1937-09-21',
    coverUrl: 'https://covers.openlibrary.org/b/id/6979861-L.jpg',
    resumo:
      'Bilbo Bolseiro é arrastado para uma aventura inesperada com anões e um mago, em busca de um tesouro guardado por um dragão.',
  },
  {
    id: '2',
    titulo: 'Dom Casmurro',
    autor: 'Machado de Assis',
    dataPublicacao: '1899-01-01',
    coverUrl: 'https://covers.openlibrary.org/b/id/8231856-L.jpg',
    resumo:
      'Bento Santiago narra sua história com Capitu, marcada por ciúme, memórias e a dúvida que atravessa o romance.',
  },
]
