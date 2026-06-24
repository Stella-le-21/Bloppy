'use server'

import { createClient } from "@/utils/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { auth } from "@clerk/nextjs/server"

function buildSlug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') + '-' + Date.now().toString().slice(-4)
}

export async function saveDraft(formData: FormData) {
  const supabase = await createClient()
  const { userId } = await auth()

  if (!userId) redirect("/login")

  const title = formData.get("title") as string
  const content = formData.get("content") as string   // HTML from Tiptap
  const category = formData.get("category") as string

  if (!title) return

  const slug = buildSlug(title)

  const { error } = await supabase.from("posts").insert({
    title,
    content,
    slug,
    category: category || null,
    status: "draft",
    author_id: userId
  })

  if (!error) {
    revalidatePath("/dashboard")
    redirect("/dashboard")
  } else {
    console.error("Error saving draft:", error)
  }
}

export async function submitForReview(formData: FormData) {
  const supabase = await createClient()
  const { userId } = await auth()

  if (!userId) redirect("/login")

  const title = formData.get("title") as string
  const content = formData.get("content") as string   // HTML from Tiptap
  const category = formData.get("category") as string

  if (!title) return

  const slug = buildSlug(title)

  const { error } = await supabase.from("posts").insert({
    title,
    content,
    slug,
    category: category || null,
    status: "pending",
    author_id: userId
  })

  if (!error) {
    revalidatePath("/dashboard")
    redirect("/dashboard")
  } else {
    console.error("Error submitting post:", error)
  }
}
