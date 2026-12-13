/**
 * Browser-side upload straight to Cloudinary, signed by /api/admin/cloudinary-signature.
 * Use `resourceType: "raw"` for documents such as PDFs: Cloudinary blocks delivery of
 * PDFs uploaded as images on new accounts, while raw files are served as-is.
 */
type Signature = { cloudName: string; apiKey: string; folder: string; timestamp: number; signature: string };

export async function uploadToCloudinary(
  file: File,
  folder: string,
  resourceType: "image" | "raw" = "image",
): Promise<string> {
  const res = await fetch("/api/admin/cloudinary-signature", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ folder }),
  });
  const sig = (await res.json().catch(() => ({}))) as Partial<Signature> & { error?: string };
  if (!res.ok || !sig.signature) throw new Error(sig.error ?? "Could not start upload. Are you still signed in?");

  const body = new FormData();
  body.append("file", file);
  body.append("api_key", sig.apiKey!);
  body.append("timestamp", String(sig.timestamp));
  body.append("signature", sig.signature);
  body.append("folder", sig.folder!);

  const upload = await fetch(`https://api.cloudinary.com/v1_1/${sig.cloudName}/${resourceType}/upload`, { method: "POST", body });
  const data = (await upload.json()) as { secure_url?: string; error?: { message: string } };
  if (!upload.ok || !data.secure_url) throw new Error(data.error?.message ?? "Upload failed");
  return data.secure_url;
}
