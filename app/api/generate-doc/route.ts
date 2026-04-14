import { Document, Packer, Paragraph } from "docx";

export async function POST(req: Request) {
  const data = await req.json();

  const scope = data.scope.map(
    (p: string) => new Paragraph(`• ${p}`)
  );

  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph(`Brand: ${data.brandName}`),
          new Paragraph(`Plan: ${data.planName}`),
          ...scope,
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);

  return new Response(buffer, {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    },
  });
}