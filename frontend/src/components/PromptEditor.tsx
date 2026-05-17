import type { Prompt } from "../types"
import { useTokenCount } from "../hooks/useTokenCount"
import TokenCounter from "./TokenCounter"
import styles from "./PromptEditor.module.css"

interface PromptEditorProps {
  prompt: Prompt | null
  title: string
  content: string
  onTitleChange: (title: string) => void
  onContentChange: (content: string) => void
  onSave: () => void
  saving: boolean
}

export default function PromptEditor({
  prompt,
  title,
  content,
  onTitleChange,
  onContentChange,
  onSave,
  saving,
}: PromptEditorProps) {
  const tokenCount = useTokenCount(content)

  if (!prompt) {
    return (
      <div className={styles.empty}>
        <p>选择一个提示词开始编辑，或点击「+ 新建」</p>
      </div>
    )
  }

  return (
    <div className={styles.editor}>
      <input
        className={styles.titleInput}
        type="text"
        placeholder="提示词标题"
        value={title}
        onChange={(e) => onTitleChange(e.target.value)}
      />
      <textarea
        className={styles.textarea}
        placeholder="在此输入提示词内容..."
        value={content}
        onChange={(e) => onContentChange(e.target.value)}
      />
      <div className={styles.footer}>
        <TokenCounter count={tokenCount} />
        <button
          className={styles.saveBtn}
          onClick={onSave}
          disabled={saving || !title.trim()}
        >
          {saving ? "保存中..." : "保存"}
        </button>
      </div>
    </div>
  )
}
