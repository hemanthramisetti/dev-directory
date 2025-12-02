// backend/controllers/developerController.js
const model = require('../models/developerModel');

// Validation messages & helper
function validateInput(body) {
  const errors = [];
  const { name, role, techStack, experience } = body;
  const roles = ['Frontend', 'Backend', 'Full-Stack'];

  if (!name || String(name).trim() === '') errors.push('Name is required.');
  if (name && String(name).length > 100) errors.push('Name must be 100 characters or less.');
  if (!role || !roles.includes(role)) errors.push('Role must be Frontend, Backend, or Full-Stack.');
  if (!techStack || (Array.isArray(techStack) ? techStack.length === 0 : String(techStack).trim() === '')) 
    errors.push('Please enter at least one technology (comma-separated).');
  const expNum = Number(experience);
  if (experience === undefined || experience === null || String(experience).trim() === '') {
    errors.push('Experience is required.');
  } else if (Number.isNaN(expNum) || expNum < 0) {
    errors.push('Experience must be a non-negative number.');
  } else if (expNum > 50) {
    errors.push('Experience must be 50 years or less.');
  }
  return errors;
}

exports.getAllDevelopers = async (req, res) => {
  try {
    const list = await model.getAll();
    // return newest first
    res.json(list.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to read developers.' });
  }
};

exports.createDeveloper = async (req, res) => {
  try {
    const errors = validateInput(req.body);
    if (errors.length) return res.status(400).json({ error: errors.join(' ') });

    const { name, role, techStack, experience } = req.body;
    // Normalize techStack into array of trimmed strings
    const techArr = Array.isArray(techStack)
      ? techStack.map(s => String(s).trim()).filter(Boolean)
      : String(techStack).split(',').map(s => s.trim()).filter(Boolean);

    const developer = {
      id: Date.now().toString(),
      name: String(name).trim(),
      role,
      techStack: techArr,
      experience: Number(experience),
      createdAt: new Date().toISOString()
    };

    await model.save(developer);
    res.status(201).json({ message: 'Developer saved', developer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save developer.' });
  }
};
