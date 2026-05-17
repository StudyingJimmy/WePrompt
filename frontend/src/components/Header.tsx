import styles from "./Header.module.css"

interface HeaderProps {
  onNewPrompt: () => void
}

export default function Header({ onNewPrompt }: HeaderProps) {
  return (
    <header className={styles.header}>
      <h1 className={styles.logo}>WePrompt</h1>
      <span className={styles.subtitle}>协同式提示词管理平台</span>
      <div className={styles.spacer} />
      <button className={styles.newBtn} onClick={onNewPrompt}>
        + 新建
      </button>
    </header>
  )
}
