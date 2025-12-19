const PDFDocument = require("pdfkit");

function generatePDF(template, data) {
  return new Promise((resolve) => {
    const doc = new PDFDocument({ size: "A4", margin: 50, bufferPages: true });
    const buffers = [];

    doc.on("data", buffers.push.bind(buffers));
    doc.on("end", () => {
      const pdfData = Buffer.concat(buffers);
      resolve(pdfData);
    });

    // Document Title
    doc
      .fontSize(22)
      .fillColor("#1f4e78")
      .text(template.name || "Document", { align: "center" });
    doc.moveDown(1.5);

    const tableX = 50;
    const labelWidth = 150;
    const valueWidth = doc.page.width - tableX * 2 - labelWidth;

    const renderSection = (section, sectionTitle) => {
      if (!section || section.length === 0) return;

      // Section Header
      doc
        .fillColor("#fff")
        .rect(tableX - 5, doc.y - 2, doc.page.width - tableX * 2 + 10, 22)
        .fill("#1f4e78")
        .stroke()
        .fillColor("#fff")
        .fontSize(14)
        .text(sectionTitle, tableX, doc.y - 18);

      doc.moveDown(1);

      // Table Rows
      section.forEach((field, idx) => {
        const value = field.resolvedValue || field.defaultValue || "-";
        const align = field.alignment || "left";

        // Alternating Row Background
        if (idx % 2 === 0) {
          doc.rect(tableX - 5, doc.y - 2, doc.page.width - tableX * 2 + 10, 20)
            .fill("#f0f0f0")
            .stroke();
        }
        doc.fillColor("#000");

        // Label
        doc
          .font("Helvetica-Bold")
          .fontSize(12)
          .text(field.label, tableX, doc.y, { width: labelWidth, align: "left" });

        // Value
        doc
          .font("Helvetica")
          .text(value, tableX + labelWidth, doc.y - 12, {
            width: valueWidth,
            align: align,
          });

        doc.moveDown(1.2);
      });

      doc.moveDown(1);
    };

    // Render sections
    renderSection(template.header, "HEADER");
    renderSection(template.body, "BODY");
    renderSection(template.footer, "FOOTER");

    // Footer with page numbers
    const pageCount = doc.bufferedPageRange().count;
    for (let i = 0; i < pageCount; i++) {
      doc.switchToPage(i);
      doc.fontSize(10).fillColor("gray")
        .text(`Page ${i + 1} of ${pageCount}`, 0, doc.page.height - 50, { align: "center" });
    }

    doc.end();
  });
}

module.exports = generatePDF;
