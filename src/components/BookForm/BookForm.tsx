import { useEffect, useMemo, useRef, useState } from 'react'
import type { Book } from '../../types/book'

type BookFormValues = Omit<Book, 'id'>
type BookFormSubmit = BookFormValues & { coverFile?: File | null }

type Props = {
  initial?: Partial<Book>
  submitLabel: string
  onSubmit: (values: BookFormSubmit) => void
  onCancel: () => void
}

function normalize(values: Partial<Book>): BookFormValues {
  return {
    titulo: values.titulo ?? '',
    autor: values.autor ?? '',
    dataPublicacao: values.dataPublicacao ?? '',
    coverUrl: values.coverUrl ?? '',
    resumo: values.resumo ?? '',
  }
}

export function BookForm({ initial, submitLabel, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState<BookFormValues>(() => normalize(initial ?? {}))
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [coverFile, setCoverFile] = useState<File | null>(null)
  const [dateInput, setDateInput] = useState('')

  useEffect(() => {
    const normalized = normalize(initial ?? {})
    setForm(normalized)
    setDateInput(toBrDate(normalized.dataPublicacao))
    setCoverFile(null)
  }, [initial?.id])

  const errors = useMemo(() => {
    const e: Record<string, string> = {}
    if (!form.titulo.trim()) e.titulo = 'Título é obrigatório'
    if (!form.autor.trim()) e.autor = 'Autor é obrigatório'
    if (!form.dataPublicacao) e.dataPublicacao = 'Data de publicação é obrigatória'
    const resumoLen = form.resumo.trim().length
    if (!resumoLen || resumoLen < 20) e.resumo = 'Resumo deve ter pelo menos 20 caracteres'
    if (resumoLen > 1000) e.resumo = 'Resumo nao pode ultrapassar 1000 caracteres'
    if (
      form.coverUrl &&
      !/^https?:\/\/.+/i.test(form.coverUrl) &&
      !/^data:image\/.+/i.test(form.coverUrl)
    ) {
      e.coverUrl = 'Cover deve ser uma URL válida (http/https) ou imagem local'
    }
    return e
  }, [form])

  const canSubmit = Object.keys(errors).length === 0

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        if (!canSubmit) return
        onSubmit({
          ...form,
          titulo: form.titulo.trim(),
          autor: form.autor.trim(),
          resumo: form.resumo.trim(),
          coverFile,
        })
      }}
      className="book-form"
    >
      <div className="book-form-grid">
        <div className="book-form-fields">
          <label className="stack">
            <span className="sr-only">Título</span>
            <input
              value={form.titulo}
              onChange={(e) => setForm((p) => ({ ...p, titulo: e.target.value }))}
              className="field field-pill"
              placeholder="Título"
            />
            {errors.titulo ? <small style={{ color: 'crimson' }}>{errors.titulo}</small> : null}
          </label>

          <label className="stack">
            <span className="sr-only">Autor</span>
            <input
              value={form.autor}
              onChange={(e) => setForm((p) => ({ ...p, autor: e.target.value }))}
              className="field field-pill"
              placeholder="Autor"
            />
            {errors.autor ? <small style={{ color: 'crimson' }}>{errors.autor}</small> : null}
          </label>

          <label className="stack">
            <span className="sr-only">Data de publicação</span>
            <input
              value={dateInput}
              onChange={(e) => {
                const value = e.target.value
                setDateInput(value)
                const iso = toIsoDate(value)
                setForm((p) => ({ ...p, dataPublicacao: iso }))
              }}
              className="field field-pill"
              placeholder="Data de publicação (dd/mm/aaaa)"
            />
            {errors.dataPublicacao ? (
              <small style={{ color: 'crimson' }}>{errors.dataPublicacao}</small>
            ) : null}
          </label>
        </div>

        <div className="book-form-cover">
          <button
            type="button"
            className="image-picker"
            onClick={() => fileInputRef.current?.click()}
          >
            {form.coverUrl ? (
              <img src={form.coverUrl} alt="Preview cover" />
            ) : (
              <div className="image-placeholder">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="9" cy="9" r="2" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path
                    d="M21 17l-5-5-4 4-2-2-5 5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
                <span>Escolher imagem</span>
              </div>
            )}
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="file-input"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (!file) return
              setCoverFile(file)
              const reader = new FileReader()
              reader.onload = () => {
                if (typeof reader.result === 'string') {
                  setForm((p) => ({ ...p, coverUrl: reader.result as string }))
                }
              }
              reader.readAsDataURL(file)
            }}
          />

          {errors.coverUrl ? <small style={{ color: 'crimson' }}>{errors.coverUrl}</small> : null}
        </div>
      </div>

      <label className="stack">
        <span className="sr-only">Descrição</span>
        <textarea
          value={form.resumo}
          onChange={(e) => setForm((p) => ({ ...p, resumo: e.target.value }))}
          rows={5}
          className="field field-pill"
          placeholder="Descrição"
          maxLength={1000}
        />
        <small style={{ color: '#666' }}>
          {form.resumo.length}/1000
        </small>
        {errors.resumo ? <small style={{ color: 'crimson' }}>{errors.resumo}</small> : null}
      </label>

      <div className="row" style={{ justifyContent: 'center', gap: 16 }}>
        <button type="button" className="btn btn-pill secondary" onClick={onCancel}>
          Cancelar
        </button>
        <button
          type="submit"
          className="btn btn-pill primary"
          disabled={!canSubmit}
          style={{ opacity: canSubmit ? 1 : 0.6 }}
        >
          {submitLabel}
        </button>
      </div>
    </form>
  )
}

function toBrDate(value: string) {
  if (!value) return ''
  const parts = value.split('-')
  if (parts.length !== 3) return value
  const [year, month, day] = parts
  if (!year || !month || !day) return value
  return `${day}/${month}/${year}`
}

function toIsoDate(value: string) {
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/)
  if (!match) return ''
  const [, day, month, year] = match
  return `${year}-${month}-${day}`
}
