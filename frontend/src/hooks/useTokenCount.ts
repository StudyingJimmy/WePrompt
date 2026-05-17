import { useEffect, useState } from "react"
import { encode } from "gpt-tokenizer"

export function useTokenCount(text: string, delay = 300): number {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (text.trim().length === 0) {
        setCount(0)
        return
      }
      setCount(encode(text).length)
    }, delay)
    return () => clearTimeout(timer)
  }, [text, delay])

  return count
}
