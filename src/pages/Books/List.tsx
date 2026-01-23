import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import type { Book } from '../../types/book'
import { loadBooks, saveBooks } from '../../data/booksStore'
import { getAuthToken, logout } from '../../app/auth'
import { Modal } from '../../components/Modal'
import { BookForm } from '../../components/BookForm'

type FormValues = Omit<Book, 'id'> & { coverFile?: File | null }

export function BooksList() {
  const [books, setBooks] = useState<Book[]>(() => loadBooks())
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  const [createOpen, setCreateOpen] = useState(false)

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

  async function refreshBooks() {
    const auth = getAuthToken()
    if (!auth?.access_token) {
      setLoadError('Token nao encontrado. Faca login novamente.')
      setLoading(false)
      return
    }

    setLoading(true)
    setLoadError('')
    try {
      const response = await fetch('http://localhost:8000/books', {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${auth.access_token}`,
        },
      })

      if (!response.ok) {
        const errorBody = await response.json().catch(() => null)
        const message = errorBody?.detail?.[0]?.msg ?? 'Erro ao carregar livros.'
        setLoadError(message)
        return
      }

      const data = await response.json()
      const items = Array.isArray(data?.items) ? data.items : null
      if (items) {
        const mapped = items.map(mapApiBook)
        setBooks(mapped)
        saveBooks(mapped)
      } else {
        setLoadError('Resposta de livros inesperada.')
      }
    } catch {
      setLoadError('Erro ao carregar livros.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refreshBooks()
  }, [])

  async function handleCreate(values: FormValues) {
    const auth = getAuthToken()
    if (!auth?.access_token) {
      setLoadError('Token nao encontrado. Faca login novamente.')
      return
    }

    try {
      const hasLocalFile = Boolean(values.coverFile)
      const coverUrl =
        values.coverUrl && !/^data:image\/.+/i.test(values.coverUrl) ? values.coverUrl : ''
      const response = await fetch('http://localhost:8000/books', {
        method: 'POST',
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

      if (!response.ok) {
        const errorBody = await response.json().catch(() => null)
        const message = errorBody?.detail?.[0]?.msg ?? 'Erro ao criar livro.'
        setLoadError(message)
        return
      }

      let created = (await response.json()) as {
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
        const uploadResponse = await fetch(`http://localhost:8000/books/${created.id}/cover`, {
          method: 'POST',
          headers: {
            accept: 'application/json',
            Authorization: `Bearer ${auth.access_token}`,
          },
          body: formData,
        })

        if (uploadResponse.ok) {
          created = (await uploadResponse.json()) as {
            id: number | string
            title: string
            author: string
            resume: string
            date_publish: string
            cover_url: string
          }
        }
      }

      const newBook = mapApiBook(created)
      setBooks((prev) => {
        const next = [newBook, ...prev]
        saveBooks(next)
        return next
      })
      setCreateOpen(false)
    } catch {
      setLoadError('Erro ao criar livro.')
    }
  }

  const filteredBooks = books.filter((b) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      b.titulo.toLowerCase().includes(q) ||
      b.autor.toLowerCase().includes(q) ||
      b.resumo.toLowerCase().includes(q)
    )
  })

  return (
    <div className="container">
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Livros</h1>
        </div>

        <div className="row">
          <button className="btn secondary" onClick={() => { logout(); navigate('/login') }}>
            Sair
          </button>
          <button className="btn" onClick={() => setCreateOpen(true)}>
            Novo
          </button>
        </div>
      </div>

      <div className="row" style={{ marginTop: 12 }}>
        <input
          className="field"
          placeholder="Buscar por titulo, autor ou resumo..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {loading ? <p style={{ marginTop: 16 }}>Carregando...</p> : null}
      {loadError ? <p style={{ marginTop: 16, color: 'crimson' }}>{loadError}</p> : null}

      {!loading && !loadError ? (
        <div className="grid" style={{ marginTop: 16 }}>
          {filteredBooks.map((b) => (
            <Link className="card card-link" key={b.id} to={`/books/${b.id}`} state={{ book: b }}>
              <div
                className="row"
                style={{ justifyContent: 'center', backgroundColor: '#d5d5d5ff', padding: 8, borderRadius: 12 }}
              >
                <img
                  src={b.coverUrl}
                  alt={`Capa de ${b.titulo}`}
                  style={{ width: 120, height: 170, objectFit: 'cover', borderRadius: 12 }}
                />
              </div>
              <div className="row">
                <div style={{ flex: 1 }}>
                  <h2 style={{ margin: 0 }}>{b.titulo}</h2>
                  <small>
                    {b.autor}
                  </small>

                  <p className="summary" style={{ marginTop: 10 }}>
                    {b.resumo.length > 160 ? b.resumo.slice(0, 160) + '…' : b.resumo}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : null}

      {/* MODAL: Criar */}
      <Modal open={createOpen} title="Novo" onClose={() => setCreateOpen(false)}>
        <BookForm
          submitLabel="Criar"
          onSubmit={handleCreate}
          onCancel={() => setCreateOpen(false)}
        />
      </Modal>
    </div>
  )
}
