import "server-only";
import { NextResponse } from "next/server";
import { execute } from "./db";
import { allowRate, clientIp, hashIp, sameOrigin } from "./security";
import { looksLikeSpam, validateContact, validateVolunteer } from "./validation";

type Kind = "volunteer" | "contact";

/** Shared handler for the public volunteer and contact forms. */
export async function handleSubmission(request: Request, kind: Kind) {
  if (!sameOrigin(request.headers)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  let raw: Record<string, unknown>;
  try {
    raw = await request.json();
    if (!raw || typeof raw !== "object") throw new Error();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Bots get a normal-looking success so they learn nothing; nothing is saved.
  if (looksLikeSpam(raw)) return NextResponse.json({ ok: true });

  const result = kind === "volunteer" ? validateVolunteer(raw) : validateContact(raw);
  if (Object.keys(result.errors).length) {
    return NextResponse.json({ error: "Please correct the highlighted fields.", fields: result.errors }, { status: 422 });
  }

  try {
    const ipHash = hashIp(clientIp(request.headers));
    if (!(await allowRate(`form:${kind}`, ipHash, 5, 60 * 60))) {
      return NextResponse.json({ error: "Too many submissions from your connection. Please try again in an hour." }, { status: 429 });
    }
    if (kind === "volunteer") {
      const d = result.data as ReturnType<typeof validateVolunteer>["data"];
      await execute(
        "INSERT INTO volunteers (name, email, phone, city, interest, availability, message, ip_hash) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [d.name, d.email, d.phone, d.city, d.interest, d.availability, d.message, ipHash],
      );
    } else {
      const d = result.data as ReturnType<typeof validateContact>["data"];
      await execute(
        "INSERT INTO contact_messages (name, email, phone, subject, message, ip_hash) VALUES (?, ?, ?, ?, ?, ?)",
        [d.name, d.email, d.phone, d.subject, d.message, ipHash],
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(`[pdm] Could not save ${kind} submission`, err);
    return NextResponse.json({ error: "Sorry, we could not save your submission right now. Please email info@pdmission.org instead." }, { status: 500 });
  }
}
