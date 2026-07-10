import Contact from '../models/Contact.js';

// Submit contact form
export const submitContact = async (req, res) => {
  try {
    const { name, email, query } = req.body;

    // Validate required fields
    if (!name || !email || !query) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name, email, and query are required' 
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please enter a valid email address' 
      });
    }

    // Create new contact entry
    const contact = new Contact({
      name,
      email,
      query,
    });

    await contact.save();

    res.status(201).json({
      success: true,
      message: 'Your message has been submitted successfully!',
      data: contact
    });

  } catch (error) {
    console.error('Error submitting contact form:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get all contact messages (for admin)
export const getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find()
      .sort({ createdAt: -1 })
      .select('name email query status createdAt');

    res.status(200).json({
      success: true,
      data: contacts
    });

  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get recent contacts (for notification dropdown)
export const getRecentContacts = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 5;
    const contacts = await Contact.find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .select('name email query status createdAt');

    res.status(200).json({
      success: true,
      data: contacts
    });

  } catch (error) {
    console.error('Error fetching recent contacts:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get contact count (for notification badge)
export const getContactCount = async (req, res) => {
  try {
    const count = await Contact.countDocuments({ status: 'new' });

    res.status(200).json({
      success: true,
      count
    });

  } catch (error) {
    console.error('Error fetching contact count:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Mark contact as read
export const markContactAsRead = async (req, res) => {
  try {
    const { contactId } = req.params;

    const contact = await Contact.findByIdAndUpdate(
      contactId,
      { status: 'read', updatedAt: new Date() },
      { new: true }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Contact marked as read',
      data: contact
    });

  } catch (error) {
    console.error('Error marking contact as read:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
