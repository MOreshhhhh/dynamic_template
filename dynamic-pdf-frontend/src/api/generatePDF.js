import PDFDocument from "pdfkit";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).send({ error: "Method not allowed" });
  }

  const { template, data } = req.body;

  const doc = new PDFDocument({ size: "A4", margin: 50 });
  const buffers = [];

  doc.on("data", buffers.push.bind(buffers));
  doc.on("end", () => {
    const pdfData = Buffer.concat(buffers);
    res.setHeader("Content-Type", "application/pdf");
    res.send(pdfData);
  });

  // Example simple PDF
  doc.fontSize(20).text(template.name || "Document", { align: "center" });
  ["header", "body", "footer"].forEach((sectionName) => {
    const section = template[sectionName] || [];
    doc.moveDown(1);
    section.forEach((field) => {
      const value = field.defaultValue || "-";
      doc.fontSize(12).text(`${field.label}: ${value}`);
    });
  });

  doc.end();
}
