import { NextRequest, NextResponse } from "next/server";
import { readSiteData, writeSiteData } from "@/lib/serverStorage";

export async function GET() {
  const data = await readSiteData();
  return NextResponse.json({
    marqueeEnabled: data.marqueeEnabled,
    announcements: data.announcements,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = await readSiteData();

    if (typeof body.marqueeEnabled === "boolean") {
      data.marqueeEnabled = body.marqueeEnabled;
      await writeSiteData(data);
      return NextResponse.json({
        marqueeEnabled: data.marqueeEnabled,
        announcements: data.announcements,
      });
    }

    const text = typeof body.text === "string" ? body.text.trim() : "";
    if (!text) {
      return NextResponse.json({ error: "Announcement text is required." }, { status: 400 });
    }

    const newItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      text,
      active: true,
      createdAt: new Date().toISOString(),
    };

    data.announcements.push(newItem);
    await writeSiteData(data);

    return NextResponse.json(
      { marqueeEnabled: data.marqueeEnabled, announcements: data.announcements },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const data = await readSiteData();

    if (typeof body.marqueeEnabled === "boolean") {
      data.marqueeEnabled = body.marqueeEnabled;
    }

    if (typeof body.id === "string") {
      data.announcements = data.announcements.map((item) => {
        if (item.id !== body.id) return item;
        return {
          ...item,
          text: typeof body.text === "string" && body.text.trim() ? body.text.trim() : item.text,
          active: typeof body.active === "boolean" ? body.active : item.active,
        };
      });
    }

    await writeSiteData(data);
    return NextResponse.json({
      marqueeEnabled: data.marqueeEnabled,
      announcements: data.announcements,
    });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const id = request.nextUrl.searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Announcement id is required." }, { status: 400 });
    }

    const data = await readSiteData();
    data.announcements = data.announcements.filter((item) => item.id !== id);
    await writeSiteData(data);

    return NextResponse.json({
      marqueeEnabled: data.marqueeEnabled,
      announcements: data.announcements,
    });
  } catch {
    return NextResponse.json({ error: "Failed to delete announcement." }, { status: 500 });
  }
}
