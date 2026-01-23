import { useMemo, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import type { Book } from '../../types/book'
import { loadBooks, saveBooks } from '../../data/booksStore'
import { getAuthToken } from '../../app/auth'
import { Modal } from '../../components/Modal'
import { BookForm } from '../../components/BookForm'
import { ConfirmDialog } from '../../components/ConfirmDialog'

type FormValues = Omit<Book, 'id'> & { coverFile?: File | null }
type LocationState = { book?: Book }

export function BookDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()

  const [books, setBooks] = useState<Book[]>(() => loadBooks())
  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [actionError, setActionError] = useState('')

  const bookFromState = (location.state as LocationState | null)?.book

  const selectedBook = useMemo(() => {
    if (!id) return null
    const stored = books.find((b) => b.id === id) ?? null
    if (stored) return stored
    return bookFromState?.id === id ? bookFromState : null
  }, [bookFromState, books, id])

  function mapApiBook(item: {
    id: number | string
    title: string
    author: string
    resume: string
    date_publish: string
    cover_url: string
  }): Book {
    return {
      id: String(item.id),
      titulo: item.title,
      autor: item.author,
      resumo: item.resume,
      dataPublicacao: item.date_publish,
      coverUrl: item.cover_url,
    }
  }

  async function handleEdit(values: FormValues) {
    if (!selectedBook) return
    const auth = getAuthToken()
    if (!auth?.access_token) return

    try {
      const hasLocalFile = Boolean(values.coverFile)
      const coverUrl =
        values.coverUrl && !/^data:image\/.+/i.test(values.coverUrl) ? values.coverUrl : ''
      const response = await fetch(`http://localhost:8000/books/${selectedBook.id}`, {
        method: 'PATCH',
        headers: {
          accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.access_token}`,
        },
        body: JSON.stringify({
          title: values.titulo,
          author: values.autor,
          resume: values.resumo,
          date_publish: values.dataPublicacao,
          ...(hasLocalFile || !coverUrl ? {} : { cover_url: coverUrl }),
        }),
      })

      if (!response.ok) return
      let updated = (await response.json()) as {
        id: number | string
        title: string
        author: string
        resume: string
        date_publish: string
        cover_url: string
      }

      if (values.coverFile) {
        const formData = new FormData()
        formData.append('file', values.coverFile)
        const uploadResponse = await fetch(`http://localhost:8000/books/${updated.id}/cover`, {
          method: 'POST',
          headers: {
            accept: 'application/json',
            Authorization: `Bearer ${auth.access_token}`,
          },
          body: formData,
        })

        if (uploadResponse.ok) {
          updated = (await uploadResponse.json()) as {
            id: number | string
            title: string
            author: string
            resume: string
            date_publish: string
            cover_url: string
          }
        }
      }

      const mapped = mapApiBook(updated)
      setBooks((prev) => {
        const next = prev.map((b) => (b.id === mapped.id ? mapped : b))
        saveBooks(next)
        return next
      })
      setEditOpen(false)
    } catch {
      setActionError('Erro ao atualizar livro.')
    }
  }

  async function handleDeleteConfirm() {
    if (!selectedBook) return
    const auth = getAuthToken()
    if (!auth?.access_token) return

    setActionError('')
    try {
      const response = await fetch(`http://localhost:8000/books/${selectedBook.id}`, {
        method: 'DELETE',
        headers: {
          accept: '*/*',
          Authorization: `Bearer ${auth.access_token}`,
        },
      })

      if (!response.ok) {
        const errorBody = await response.json().catch(() => null)
        const message = errorBody?.error?.message ?? 'Erro ao excluir livro.'
        setActionError(message)
        return
      }

      setBooks((prev) => {
        const next = prev.filter((b) => b.id !== selectedBook.id)
        saveBooks(next)
        return next
      })
      setDeleteOpen(false)
      navigate('/books')
    } catch {
      setActionError('Erro ao excluir livro.')
    }
  }

  function formatDate(value: string) {
    if (!value) return value
    const parsed = new Date(value)
    if (Number.isNaN(parsed.getTime())) return value
    return parsed.toLocaleDateString('pt-BR')
  }

  return (
    <div className="container">
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <button className="btn secondary" onClick={() => navigate(-1)}>
          Voltar
        </button>
        <h1 style={{ margin: 0 }}>Detalhes</h1>
        <div className="row" style={{ justifyContent: 'flex-end' }}>
          <button className="btn secondary" onClick={() => setEditOpen(true)}>
            Editar
          </button>
          <button className="btn" onClick={() => setDeleteOpen(true)}>
            Excluir
          </button>
        </div>
      </div>

      {actionError ? <p style={{ marginTop: 12, color: 'crimson' }}>{actionError}</p> : null}

      {!selectedBook ? (
        <p style={{ marginTop: 16 }}>Livro não encontrado.</p>
      ) : (
        <div className="card" style={{ marginTop: 16 }}>
          <div className="row">
            <img
              src={selectedBook.coverUrl}
              alt={`Capa de ${selectedBook.titulo}`}
              style={{ width: 160, height: 220, objectFit: 'cover', borderRadius: 12 }}
            />
            <div style={{ flex: 1 }}>
              <h2 style={{ marginTop: 0 }}>{selectedBook.titulo}</h2>
              <small>
                {selectedBook.autor} • {formatDate(selectedBook.dataPublicacao)}
              </small>
              <p style={{ marginTop: 12 }}>{selectedBook.resumo}</p>
            </div>
          </div>
        </div>
      )}

      <Modal open={editOpen} title="Editar livro" onClose={() => setEditOpen(false)}>
        <BookForm
          initial={selectedBook ?? undefined}
          submitLabel="Salvar"
          onSubmit={handleEdit}
          onCancel={() => setEditOpen(false)}
        />
      </Modal>

      <ConfirmDialog
        open={deleteOpen}
        title="Confirmar exclusão"
        message={
          selectedBook
            ? `Tem certeza que deseja excluir "${selectedBook.titulo}"?`
            : 'Tem certeza que deseja excluir este livro?'
        }
        confirmLabel="Excluir"
        onConfirm={handleDeleteConfirm}
        onClose={() => setDeleteOpen(false)}
      />
    </div>
  )
}
