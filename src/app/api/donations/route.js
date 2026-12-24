import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = await getDb();
    const docs = await db
      .collection("donations")
      .find({})
      .sort({ createdAt: -1 })
      .limit(500)
      .toArray();

    const donations = docs.map((doc) => ({
      ...doc,
      id: String(doc._id),
      _id: undefined,
      donor: doc.donor || doc.donorName || "Donor",
    }));

    return NextResponse.json({ ok: true, donations });
  } catch (error) {
    console.error("List donations error:", error);
    return NextResponse.json(
      { ok: false, error: error?.message || "Failed to fetch donations.", donations: [] },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  try {
    const body = await request.json();
    const { id, status } = body;
    if (!id || !status) {
      return NextResponse.json({ error: "Record id and status are required." }, { status: 400 });
    }
    const db = await getDb();
    const filter = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { id };
    await db.collection("donations").updateOne(filter, {
      $set: { status, updated: new Date().toISOString().slice(0, 10) },
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Update donation error:", error);
    return NextResponse.json({ error: error?.message || "Update failed." }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Record id is required." }, { status: 400 });
    }
    const db = await getDb();
    const filter = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { id };
    await db.collection("donations").deleteOne(filter);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Delete donation error:", error);
    return NextResponse.json({ error: error?.message || "Delete failed." }, { status: 500 });
  }
}
