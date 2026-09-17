const Contact = require("../models/Contact");

const createContact = async (req, res) => {
  try {
    const { email, fullname, message, phone, subject, userType } = req.body;

    const contact = await Contact.create({
      email,
      fullname,
      message,
      phone,
      subject,
      userType,
    });

    return res.status(201).json({
      message: "Message sent successfully",
    });
  } catch (error) {
    console.error("Create Contact Error:", error);

    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

module.exports = {
  createContact,
};
