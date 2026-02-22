import Contact from "../model/Contact.js";
import { contactSchema } from "../validation/contactValidation.js";

export const createContact = async (req, res) => {
  try {
    const parsed = contactSchema.parse(req.body);
    const contact = new Contact({ ...parsed, user: req.user?._id || null });
    await contact.save();
    res.status(201).json({ message: "Message sent", contact });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getContacts = async (req, res) => {
  const contacts = await Contact.find().populate("user", "username email");
  res.json({ total: contacts.length, contacts });
};

export const resolveContact = async (req, res) => {
  const { id } = req.params;
  const contact = await Contact.findByIdAndUpdate(
    id,
    { status: "resolved" },
    { new: true }
  );
  if (!contact) return res.status(404).json({ message: "Not found" });
  res.json({ message: "Contact resolved", contact });
};

export const deleteContact = async (req, res) => {
  const { id } = req.params;
  const contact = await Contact.findByIdAndDelete(id);
  if (!contact) return res.status(404).json({ message: "Not found" });
  res.json({ message: "Contact deleted" });
};
