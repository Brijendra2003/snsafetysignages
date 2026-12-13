import { connection } from "next/server";
import { getSettings } from "@/lib/data/public";

/**
 * Stable public link for the product catalogue: /catalogue.
 * Files uploaded from admin settings live on Cloudinary; we stream them through so
 * the browser downloads a nicely named PDF instead of showing a Cloudinary URL.
 * Any other link (e.g. Google Drive) pasted by an older setting is just redirected to.
 */
export async function GET() {
  await connection();
  const { catalog_url: url } = await getSettings();
  if (!url) return new Response("No catalogue has been published yet.", { status: 404 });

  let target: URL;
  try {
    target = new URL(url);
  } catch {
    return new Response("Catalogue link is invalid.", { status: 500 });
  }
  if (target.protocol !== "https:" || target.hostname !== "res.cloudinary.com") {
    return Response.redirect(target, 302);
  }

  const upstream = await fetch(target, { cache: "no-store" });
  if (!upstream.ok || !upstream.body) {
    return new Response("Catalogue is temporarily unavailable.", { status: 502 });
  }

  const headers = new Headers({
    "Content-Type": "application/pdf",
    "Content-Disposition": 'attachment; filename="SN-Safety-Catalogue.pdf"',
    "Cache-Control": "public, max-age=300",
  });
  const length = upstream.headers.get("content-length");
  if (length) headers.set("Content-Length", length);

  return new Response(upstream.body, { headers });
}
