import VisitRequest from '../models/VisitRequest.js';
import Chat from '../models/Chat.js';
import Message from '../models/Message.js';
import Listing from '../models/Listing.js';

// @desc    Create a visit request
// @route   POST /api/visits
// @access  Private
export const createVisit = async (req, res) => {
  try {
    const { listingId, date, time, purpose, note } = req.body;
    
    const listing = await Listing.findById(listingId);
    if (!listing) return res.status(404).json({ error: "Listing not found" });

    const newVisit = await VisitRequest.create({
      listingId,
      listingTitle: listing.title,
      studentId: req.user._id,
      ownerId: listing.ownerId,
      date,
      time,
      purpose,
      note,
      status: 'Pending'
    });

    // Generate automated chat
    let chat = await Chat.findOne({ listingId, studentId: req.user._id });
    if (!chat) {
      chat = await Chat.create({
        listingId,
        listingTitle: listing.title,
        listingImage: listing.image || listing.images[0],
        studentId: req.user._id,
        ownerId: listing.ownerId,
      });
    }

    const sysMsgText = `Visit requested for ${date} at ${time}. Purpose: ${purpose}`;
    await Message.create({
      chatId: chat._id,
      senderId: 'system',
      text: sysMsgText,
      isSystem: true
    });

    await Chat.findByIdAndUpdate(chat._id, {
      lastMessage: sysMsgText,
      unreadCountOwner: chat.unreadCountOwner + 1,
      updatedAt: new Date()
    });

    res.status(201).json(newVisit);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Get all visits for a user
// @route   GET /api/visits
// @access  Private
export const getVisits = async (req, res) => {
  try {
    const visits = await VisitRequest.find({
      $or: [{ studentId: req.user._id }, { ownerId: req.user._id }]
    })
      .populate("studentId", "name email")
      .populate("ownerId", "name email")
      .sort({ createdAt: -1 });
    res.json(visits);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Update visit status
// @route   PUT /api/visits/:id
// @access  Private
export const updateVisitStatus = async (req, res) => {
  try {
    const { status, extraNote } = req.body;
    const visit = await VisitRequest.findById(req.params.id);

    if (!visit) return res.status(404).json({ error: "Visit not found" });

    visit.status = status;
    await visit.save();

    // Generate automated chat message
    let msgText = '';
    if (status === 'Accepted') msgText = `Owner accepted your visit request for ${visit.date} at ${visit.time}.`;
    else if (status === 'Rejected') msgText = `Owner rejected your visit request.`;
    else if (status === 'Rescheduled') msgText = `Owner suggested a new visit time: ${extraNote}.`;
    else if (status === 'Cancelled') msgText = `Student cancelled the visit request.`;

    const chat = await Chat.findOne({ listingId: visit.listingId, studentId: visit.studentId });
    if (chat) {
      await Message.create({
        chatId: chat._id,
        senderId: 'system',
        text: msgText,
        isSystem: true
      });
      await Chat.findByIdAndUpdate(chat._id, {
        lastMessage: msgText,
        updatedAt: new Date()
      });
    }

    res.json(visit);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
