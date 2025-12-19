const Template = require('../models/Template');

// Create new template
exports.createTemplate = async (req, res) => {
    try {
        const { name, sections } = req.body;
        const template = new Template({ name, sections });
        await template.save();
        res.status(201).json({ message: 'Template created', template });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Fetch all templates
exports.getTemplates = async (req, res) => {
    try {
        const templates = await Template.find();
        res.status(200).json({ templates });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
