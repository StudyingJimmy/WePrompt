import styles from "./TokenCounter.module.css"

interface TokenCounterProps {
  count: number
}

export default function TokenCounter({ count }: TokenCounterProps) {
  return (
    <span className={styles.badge} title="Token 数量">
      {count.toLocaleString()} tokens
    </span>
  )
}
