const mongoose = require("mongoose");

const fieldSchema = new mongoose.Schema({
  key: { type: String, required: true },
  label: { type: String, required: true },
  mapping: { type: String, default: "" }, // optional, default empty string
  default: { type: String, default: "" },
  alignment: { type: String, enum: ["left", "center", "right"], default: "left" }
});

const sectionSchema = new mongoose.Schema({
  header: [fieldSchema],
  body: [fieldSchema],
  footer: [fieldSchema]
});

const templateSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sections: { type: sectionSchema, required: true }
});

module.exports = mongoose.model("Template", templateSchema);
