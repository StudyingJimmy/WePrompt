export interface Prompt {
  id: number
  title: string
  content: string
  token_count: number
  created_at: string
  updated_at: string
}

export interface PromptCreate {
  title: string
  content: string
}

export interface PromptUpdate {
  title?: string
  content?: string
}
