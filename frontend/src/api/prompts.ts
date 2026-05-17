import type { Prompt, PromptCreate, PromptUpdate } from "../types"

const BASE = "http://localhost:8000/api/prompts"

export async function listPrompts(): Promise<Prompt[]> {
  const res = await fetch(BASE)
  if (!res.ok) throw new Error(`Failed to list prompts: ${res.status}`)
  return res.json()
}

export async function getPrompt(id: number): Promise<Prompt> {
  const res = await fetch(`${BASE}/${id}`)
  if (!res.ok) throw new Error(`Failed to get prompt: ${res.status}`)
  return res.json()
}

export async function createPrompt(data: PromptCreate): Promise<Prompt> {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(`Failed to create prompt: ${res.status}`)
  return res.json()
}

export async function updatePrompt(id: number, data: PromptUpdate): Promise<Prompt> {
  const res = await fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(`Failed to update prompt: ${res.status}`)
  return res.json()
}

export async function deletePrompt(id: number): Promise<void> {
  const res = await fetch(`${BASE}/${id}`, { method: "DELETE" })
  if (!res.ok) throw new Error(`Failed to delete prompt: ${res.status}`)
}
