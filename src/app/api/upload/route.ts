import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { auth } from "@clerk/nextjs/server";

export async function POST(request: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file") as File;

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  const supabase = await createClient();
  const ext = file.name.split(".").pop();
  const fileName = `${userId}-${Date.now()}.${ext}`;

  const { data, error } = await supabase.storage
    .from("post-images")
    .upload(fileName, file, {
      contentType: file.type,
      upsert: false,
    });

  if (error) {
    // Fallback: return base64 if bucket doesn't exist yet
    const buffer = await file.arrayBuffer();
    const base64 = Buffer.from(buffer).toString("base64");
    const dataUrl = `data:${file.type};base64,${base64}`;
    return NextResponse.json({ url: dataUrl });
  }

  const { data: publicUrlData } = supabase.storage
    .from("post-images")
    .getPublicUrl(data.path);

  return NextResponse.json({ url: publicUrlData.publicUrl });
}
