const express = require("express");
const router = express.Router();
const Template = require("../models/Template");
const generatePDF = require("../utils/pdfGenerator");
const resolveJsonPath = require("../utils/jsonResolver");

router.post("/generate-pdf", async (req, res) => {
  try {
    const { templateId, data } = req.body;

    const template = await Template.findById(templateId);
    if (!template) {
      return res.status(404).json({ message: "Template not found" });
    }

    // 🔴 FIX 1: normalize sections
    const sections = template.sections || {};

    const normalizeSection = (section = []) =>
      section.map((field) => ({
        label: field.label,
        alignment: field.alignment || "left",
        defaultValue: field.defaultValue || "",
        resolvedValue: resolveJsonPath(data, field.mapping)
      }));

    const resolvedTemplate = {
      header: normalizeSection(sections.header),
      body: normalizeSection(sections.body),
      footer: normalizeSection(sections.footer)
    };

    const pdfBuffer = await generatePDF(resolvedTemplate);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      "inline; filename=output.pdf"
    );

    res.send(pdfBuffer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "PDF generation failed" });
  }
});

module.exports = router;
