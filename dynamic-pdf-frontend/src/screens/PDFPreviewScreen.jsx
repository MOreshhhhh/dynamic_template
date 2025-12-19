import { useEffect, useState } from "react";
import Select from "react-select";
import { fetchTemplates, generatePDF } from "../services/api";
import { Button, Typography, Box } from "@mui/material";

export default function PDFPreviewScreen() {
  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  useEffect(() => {
    fetchTemplates().then(res => setTemplates(res.data.templates));
  }, []);

  const handleGenerate = async () => {
    if (!selectedTemplate) {
      alert("Select a template first");
      return;
    }

    const payload = {
      templateId: selectedTemplate._id,
      data: {
        user: {
          name: "John Doe",
          payDetail: {
            total_salary_amount: 50000
          }
        }
      }
    };

    try {
      const res = await generatePDF(payload);

      const blob = new Blob([res.data], {
        type: "application/pdf"
      });

      const url = window.URL.createObjectURL(blob);
      window.open(url);
    } catch (err) {
      console.error(err);
      alert("Failed to generate PDF");
    }
  };

  return (
    <Box p={3}>
      <Typography variant="h4" mb={2}>
        PDF Preview & Generation
      </Typography>

      <Box width={300} mb={3}>
        <Select
          placeholder="Select Template"
          options={templates.map(t => ({
            value: t._id,
            label: t.name
          }))}
          onChange={(opt) =>
            setSelectedTemplate(
              templates.find(t => t._id === opt.value)
            )
          }
        />
      </Box>

      {selectedTemplate?.name === "Salary Slip" && (
        <Typography color="gray" mb={2}>
          User selection will appear here
        </Typography>
      )}

      <Button variant="contained" onClick={handleGenerate}>
        Generate PDF
      </Button>
    </Box>
  );
}
