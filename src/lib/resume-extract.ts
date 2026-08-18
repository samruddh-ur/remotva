// Server-side resume text extraction. Imported only by the analyze server
// action, so the parsers never reach the client bundle. Best-effort: returns
// "" on any failure so analysis falls back to the structured profile.
const MAX_CHARS = 12000;

export async function extractResumeText(file: File): Promise<string> {
  const name = file.name.toLowerCase();
  let text = "";

  try {
    const buffer = Buffer.from(await file.arrayBuffer());

    if (name.endsWith(".pdf")) {
      const { extractText, getDocumentProxy } = await import("unpdf");
      const pdf = await getDocumentProxy(new Uint8Array(buffer));
      const res = await extractText(pdf, { mergePages: true });
      text = Array.isArray(res.text) ? res.text.join("\n") : res.text;
    } else if (name.endsWith(".docx")) {
      // CJS/ESM interop: the export may sit on the namespace or on `.default`.
      const mod = (await import("mammoth")) as unknown as {
        extractRawText?: (o: { buffer: Buffer }) => Promise<{ value: string }>;
        default?: { extractRawText: (o: { buffer: Buffer }) => Promise<{ value: string }> };
      };
      const extractRawText = mod.extractRawText ?? mod.default!.extractRawText;
      const res = await extractRawText({ buffer });
      text = res.value;
    } else {
      // .txt / .md / unknown — try plain UTF-8
      text = buffer.toString("utf-8");
    }
  } catch {
    return "";
  }

  return text.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim().slice(0, MAX_CHARS);
}
