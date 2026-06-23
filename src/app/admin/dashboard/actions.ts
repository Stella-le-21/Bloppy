'use server'

import { createClient } from "@/utils/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { currentUser } from "@clerk/nextjs/server"

// BẢO MẬT: Kiểm tra xem user có phải admin không.
async function checkAdmin() {
  const supabase = await createClient()
  const user = await currentUser()

  if (!user || user.emailAddresses[0]?.emailAddress !== 'ltthanhtu2145@gmail.com') {
    redirect("/dashboard")
  }
  return supabase
}

export async function approvePost(formData: FormData) {
  const supabase = await checkAdmin()
  const postId = formData.get("postId") as string

  const { error } = await supabase
    .from("posts")
    .update({ status: 'published' })
    .eq('id', postId)

  if (error) {
    console.error("Error approving post:", error)
  }

  revalidatePath("/admin/dashboard")
}

export async function rejectPost(formData: FormData) {
  const supabase = await checkAdmin()
  const postId = formData.get("postId") as string

  const { error } = await supabase
    .from("posts")
    .update({ status: 'rejected' })
    .eq('id', postId)

  if (error) {
    console.error("Error rejecting post:", error)
  }

  revalidatePath("/admin/dashboard")
}
