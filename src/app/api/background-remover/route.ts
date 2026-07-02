import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  canUseTool,
  incrementUsage,
  addUsageHistory,
  getUsageInfo,
} from "@/lib/usage";
import type { PlanType } from "@/lib/constants";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Please login to use this tool" }, { status: 401 });
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("plan")
      .eq("id", user.id)
      .single();

    const plan = (profile?.plan ?? "free") as PlanType;

    const allowed = await canUseTool(user.id, "background-remover", plan);
    if (!allowed) {
      return NextResponse.json(
        {
          error: "Daily limit reached. Upgrade your plan for more generations.",
        },
        { status: 429 }
      );
    }

    const apiKey = process.env.REMOVE_BG_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Background removal service is not configured" },
        { status: 503 }
      );
    }

    const formData = await request.formData();
    const image = formData.get("image") as File;

    if (!image) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    const removeBgForm = new FormData();
    removeBgForm.append("image_file", image);
    removeBgForm.append("size", "auto");

    const removeBgResponse = await fetch("https://api.remove.bg/v1.0/removebg", {
      method: "POST",
      headers: {
        "X-Api-Key": apiKey,
      },
      body: removeBgForm,
    });

    if (!removeBgResponse.ok) {
      const errorText = await removeBgResponse.text();
      console.error("remove.bg error:", errorText);
      return NextResponse.json(
        { error: "Failed to remove background. Please try a different image." },
        { status: 502 }
      );
    }

    const resultBuffer = await removeBgResponse.arrayBuffer();
    const base64 = Buffer.from(resultBuffer).toString("base64");
    const resultDataUrl = `data:image/png;base64,${base64}`;

    await incrementUsage(user.id, "background-remover");
    await addUsageHistory(user.id, "background-remover", "completed");

    const usage = await getUsageInfo(user.id, "background-remover", plan);

    return NextResponse.json({
      result: resultDataUrl,
      usage: {
        remaining: usage.remaining === Infinity ? Infinity : usage.remaining,
        limit: usage.limit === Infinity ? Infinity : usage.limit,
      },
    });
  } catch (error) {
    console.error("Background remover error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
