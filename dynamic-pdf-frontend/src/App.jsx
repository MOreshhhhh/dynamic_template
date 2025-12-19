import { Routes, Route, Link } from "react-router-dom";
import TemplateCreationScreen from "./screens/TemplateCreationScreen";
import PDFPreviewScreen from "./screens/PDFPreviewScreen";
import { Button, Box } from "@mui/material";

function App() {
  return (
    <>
      <Box p={2}>
        <Button component={Link} to="/">
          Create Template
        </Button>
        <Button component={Link} to="/preview" sx={{ ml: 2 }}>
          PDF Preview
        </Button>
      </Box>

      <Routes>
        <Route path="/" element={<TemplateCreationScreen />} />
        <Route path="/preview" element={<PDFPreviewScreen />} />
      </Routes>
    </>
  );
}

export default App;
