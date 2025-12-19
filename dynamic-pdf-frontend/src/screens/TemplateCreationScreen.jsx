import React, { useState } from "react";
import { PDFViewer, Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { Box, Typography, TextField, Button, Grid, Paper } from "@mui/material";

// PDF Preview Component
const PDFPreview = ({ template, styles }) => {
  const pdfStyles = StyleSheet.create({
    page: { padding: 25, fontFamily: "Helvetica" },
    title: { textAlign: "center", fontSize: 24, fontWeight: "bold", color: styles.titleColor || "#1f4e78", marginBottom: 20 },
    sectionHeader: { backgroundColor: styles.headerColor || "#1f4e78", color: "#fff", fontSize: 14, fontWeight: "bold", padding: 6, marginBottom: 4, borderRadius: 3 },
    tableHeader: { flexDirection: "row", borderBottom: `2pt solid ${styles.borderColor || "#000"}`, backgroundColor: styles.tableHeaderColor || "#d1d9e6", padding: 5, fontWeight: "bold" },
    tableRow: (i) => ({ flexDirection: "row", borderBottom: `1pt solid ${styles.borderColor || "#ccc"}`, backgroundColor: i % 2 === 0 ? styles.rowColor || "#f9f9f9" : "#fff", padding: 5 }),
    cellLabel: { width: "40%", fontSize: styles.fontSize || 12, fontWeight: "bold" },
    cellValue: { width: "60%", fontSize: styles.fontSize || 12 },
  });

  const renderSection = (section, title) => (
    <View style={{ marginBottom: 15 }}>
      <Text style={pdfStyles.sectionHeader}>{title}</Text>
      <View style={pdfStyles.tableHeader}>
        <Text style={pdfStyles.cellLabel}>Label</Text>
        <Text style={pdfStyles.cellValue}>Value</Text>
      </View>
      {section.map((f, i) => (
        <View key={i} style={pdfStyles.tableRow(i)}>
          <Text style={pdfStyles.cellLabel}>{f.label}</Text>
          <Text style={pdfStyles.cellValue}>{f.defaultValue || "-"}</Text>
        </View>
      ))}
    </View>
  );

  return (
    <PDFViewer width="100%" height="100%">
      <Document>
        <Page size="A4" style={pdfStyles.page}>
          <Text style={pdfStyles.title}>{template.name || "Document"}</Text>
          {renderSection(template.header, "Header")}
          {renderSection(template.body, "Body")}
          {renderSection(template.footer, "Footer")}
        </Page>
      </Document>
    </PDFViewer>
  );
};

// Template Editor
const TemplateEditor = () => {
  const [template, setTemplate] = useState({
    name: "Invoice",
    header: [{ label: "Invoice No", defaultValue: "001" }],
    body: [
      { label: "Item", defaultValue: "Product A" },
      { label: "Quantity", defaultValue: "2" },
      { label: "Price", defaultValue: "50" },
    ],
    footer: [{ label: "Total", defaultValue: "100" }],
  });

  const [styles, setStyles] = useState({
    headerColor: "#1f4e78",
    rowColor: "#f9f9f9",
    borderColor: "#000",
    tableHeaderColor: "#d1d9e6",
    fontSize: 12,
    titleColor: "#1f4e78",
  });

  const updateField = (section, index, key, value) => {
    const newSection = [...template[section]];
    newSection[index][key] = value;
    setTemplate({ ...template, [section]: newSection });
  };

  const addField = (section) => {
    const newSection = [...template[section], { label: "New Field", defaultValue: "" }];
    setTemplate({ ...template, [section]: newSection });
  };

  return (
    <Box display="flex" gap={2} height="90vh">
      {/* Editor */}
      <Box flex={1} overflow="auto" p={2}>
        <Typography variant="h4" mb={2}>Template Editor</Typography>
        <TextField
          label="Template Name"
          value={template.name}
          onChange={(e) => setTemplate({ ...template, name: e.target.value })}
          fullWidth
          margin="normal"
        />

        {["header", "body", "footer"].map((section) => (
          <Box key={section} mb={3}>
            <Typography variant="h6">{section.toUpperCase()}</Typography>
            {template[section].map((field, i) => (
              <Grid container spacing={1} key={i} alignItems="center" mb={1}>
                <Grid item xs={5}>
                  <TextField
                    label="Label"
                    value={field.label}
                    onChange={(e) => updateField(section, i, "label", e.target.value)}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={5}>
                  <TextField
                    label="Default Value"
                    value={field.defaultValue}
                    onChange={(e) => updateField(section, i, "defaultValue", e.target.value)}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={2}>
                  <Button variant="contained" color="primary" onClick={() => addField(section)}>+</Button>
                </Grid>
              </Grid>
            ))}
          </Box>
        ))}

        <Typography variant="h6">Styles</Typography>
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <TextField
              label="Header Color"
              type="color"
              value={styles.headerColor}
              onChange={(e) => setStyles({ ...styles, headerColor: e.target.value })}
              fullWidth
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Row Color"
              type="color"
              value={styles.rowColor}
              onChange={(e) => setStyles({ ...styles, rowColor: e.target.value })}
              fullWidth
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Table Header Color"
              type="color"
              value={styles.tableHeaderColor}
              onChange={(e) => setStyles({ ...styles, tableHeaderColor: e.target.value })}
              fullWidth
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Border Color"
              type="color"
              value={styles.borderColor}
              onChange={(e) => setStyles({ ...styles, borderColor: e.target.value })}
              fullWidth
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Font Size"
              type="number"
              value={styles.fontSize}
              onChange={(e) => setStyles({ ...styles, fontSize: Number(e.target.value) })}
              fullWidth
            />
          </Grid>
        </Grid>
      </Box>
          
      {/* PDF Preview */}
      <Paper flex={1} sx={{ flex: 1, border: "1px solid #ccc" }}>
        <PDFPreview template={template} styles={styles} />
      </Paper>
    </Box>
  );
};

export default TemplateEditor;
