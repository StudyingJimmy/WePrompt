import type { Prompt } from "../types"
import styles from "./PromptList.module.css"

interface PromptListProps {
  prompts: Prompt[]
  selectedId: number | null
  onSelect: (id: number) => void
  onDelete: (id: number) => void
}

export default function PromptList({
  prompts,
  selectedId,
  onSelect,
  onDelete,
}: PromptListProps) {
  if (prompts.length === 0) {
    return (
      <div className={styles.empty}>
        <p>暂无提示词</p>
        <p className={styles.hint}>点击「+ 新建」开始</p>
      </div>
    )
  }

  return (
    <ul className={styles.list}>
      {prompts.map((p) => (
        <li
          key={p.id}
          className={`${styles.item} ${p.id === selectedId ? styles.active : ""}`}
          onClick={() => onSelect(p.id)}
        >
          <div className={styles.itemHeader}>
            <span className={styles.itemTitle}>{p.title}</span>
            <button
              className={styles.deleteBtn}
              onClick={(e) => {
                e.stopPropagation()
                onDelete(p.id)
              }}
              title="删除"
            >
              &times;
            </button>
          </div>
          <div className={styles.itemMeta}>
            <span>{p.token_count.toLocaleString()} tokens</span>
            <span>{formatDate(p.updated_at)}</span>
          </div>
          <p className={styles.itemPreview}>{truncate(p.content, 80)}</p>
        </li>
      ))}
    </ul>
  )
}

function formatDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString("zh-CN", { month: "short", day: "numeric" })
}

function truncate(text: string, max: number): string {
  const t = text.trim()
  if (t.length <= max) return t
  return t.slice(0, max) + "..."
}
