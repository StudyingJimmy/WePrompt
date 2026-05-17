import { useCallback, useEffect, useState } from "react"
import {
  listPrompts,
  getPrompt,
  createPrompt,
  updatePrompt,
  deletePrompt,
} from "./api/prompts"
import Header from "./components/Header"
import PromptEditor from "./components/PromptEditor"
import PromptList from "./components/PromptList"
import type { Prompt } from "./types"
import styles from "./App.module.css"

export default function App() {
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchList = useCallback(async () => {
    try {
      const list = await listPrompts()
      setPrompts(list)
    } catch {
      setError("加载列表失败，请检查后端是否启动")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const startNew = () => {
    setSelectedId(0)
    setTitle("")
    setContent("")
    setError(null)
  }

  const selectPrompt = async (id: number) => {
    setError(null)
    try {
      const p = await getPrompt(id)
      setSelectedId(p.id)
      setTitle(p.title)
      setContent(p.content)
    } catch {
      setError("加载提示词失败")
    }
  }

  const save = async () => {
    if (!title.trim()) return
    setSaving(true)
    setError(null)
    try {
      if (selectedId === 0) {
        const created = await createPrompt({ title: title.trim(), content })
        setSelectedId(created.id)
        setTitle(created.title)
        setContent(created.content)
      } else if (selectedId !== null) {
        const updated = await updatePrompt(selectedId, {
          title: title.trim(),
          content,
        })
        setTitle(updated.title)
        setContent(updated.content)
      }
      await fetchList()
    } catch {
      setError("保存失败")
    } finally {
      setSaving(false)
    }
  }

  const remove = async (id: number) => {
    setError(null)
    try {
      await deletePrompt(id)
      if (selectedId === id) {
        setSelectedId(0)
        setTitle("")
        setContent("")
      }
      await fetchList()
    } catch {
      setError("删除失败")
    }
  }

  const isEditing = selectedId !== null
  const editorPrompt: Prompt | null = isEditing
    ? { id: selectedId, title, content, token_count: 0, created_at: "", updated_at: "" }
    : null

  return (
    <div className={styles.app}>
      <Header onNewPrompt={startNew} />
      {error && <div className={styles.error}>{error}</div>}
      <div className={styles.body}>
        <aside className={styles.sidebar}>
          {loading ? (
            <p className={styles.loading}>加载中...</p>
          ) : (
            <PromptList
              prompts={prompts}
              selectedId={selectedId}
              onSelect={selectPrompt}
              onDelete={remove}
            />
          )}
        </aside>
        <section className={styles.main}>
          <PromptEditor
            prompt={isEditing ? editorPrompt : null}
            title={title}
            content={content}
            onTitleChange={setTitle}
            onContentChange={setContent}
            onSave={save}
            saving={saving}
          />
        </section>
      </div>
    </div>
  )
}
