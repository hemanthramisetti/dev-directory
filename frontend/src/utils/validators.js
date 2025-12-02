export const VALIDATORS = {
  name: {
    required: 'Name is required.',
    max: 'Name must be 100 characters or less.'
  },
  role: {
    invalid: 'Role must be Frontend, Backend, or Full-Stack.'
  },
  techStack: {
    required: 'Please enter at least one technology (comma-separated).'
  },
  experience: {
    required: 'Experience is required.',
    invalid: 'Experience must be a non-negative number.',
    max: 'Experience must be 50 years or less.'
  }
};
