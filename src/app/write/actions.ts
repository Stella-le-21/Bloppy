'use server'

import { createClient } from "@/utils/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { auth } from "@clerk/nextjs/server"

export async function saveDraft(formData: FormData) {
  const supabase = await createClient()
  const { userId } = await auth()

  if (!userId) {
    redirect("/login")
  }

  const title = formData.get("title") as string
  const content = formData.get("content") as string
  
  if (!title) return // Title required for slug
  
  // Create a simple slug from title
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') + '-' + Date.now().toString().slice(-4)

  const { error } = await supabase.from("posts").insert({
    title,
    content,
    slug,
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

  if (!userId) {
    redirect("/login")
  }

  const title = formData.get("title") as string
  const content = formData.get("content") as string
  
  if (!title) return // Title required for slug
  
  // Create a simple slug from title
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') + '-' + Date.now().toString().slice(-4)

  const { error } = await supabase.from("posts").insert({
    title,
    content,
    slug,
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
