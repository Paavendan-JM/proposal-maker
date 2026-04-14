import { Document, Packer, Paragraph } from "docx";

type GenerateDocRequest = {
  brandName: string;
  planName: string;
  scope?: string[];
};

export async function POST(req: Request) {
  const data = (await req.json()) as GenerateDocRequest;
  const scopeItems = Array.isArray(data.scope) ? data.scope : [];

  const scope = scopeItems.map(
    (p) => new Paragraph(`• ${p}`)
  );

  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph(`Brand: ${data.brandName ?? ""}`),
          new Paragraph(`Plan: ${data.planName ?? ""}`),
          ...scope,
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  const bytes = new Uint8Array(buffer);

  return new Response(bytes, {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "Content-Disposition": "attachment; filename=proposal.docx",
    },
  });
}
