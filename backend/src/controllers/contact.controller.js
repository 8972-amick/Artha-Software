import Contact from '../models/Contact.model.js';

export const submit = async (req, res) => {
  const { name, email, subject, message } = req.body;
  await Contact.create({ name, email, subject, message });
  res.status(201).json({ message: 'Message sent successfully. We will get back to you soon!' });
};
