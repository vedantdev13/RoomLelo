import Chat from '../models/Chat.js';
import Message from '../models/Message.js';
import Listing from '../models/Listing.js';

// @desc    Get or create a chat for a listing and student
// @route   POST /api/chats
// @access  Private
export const accessChat = async (req, res) => {
  const { listingId } = req.body;

  if (!listingId) {
    return res.status(400).json({ error: "listingId param not sent with request" });
  }

  try {
    const listing = await Listing.findById(listingId);
    if (!listing) return res.status(404).json({ error: "Listing not found" });

    // Check if chat exists with this listing and user
    let chat = await Chat.findOne({
      listingId,
      studentId: req.user._id
    })
    .populate("studentId", "-password")
    .populate("ownerId", "-password");

    if (chat) {
      res.json(chat);
    } else {
      // Create new chat
      const chatData = {
        listingId,
        listingTitle: listing.title,
        listingImage: listing.image || listing.images[0],
        studentId: req.user._id,
        ownerId: listing.ownerId, // The real owner from the Listing document
        lastMessage: "Chat created",
        unreadCountStudent: 0,
        unreadCountOwner: 1
      };

      const createdChat = await Chat.create(chatData);
      const fullChat = await Chat.findOne({ _id: createdChat._id })
        .populate("studentId", "-password")
        .populate("ownerId", "-password");
        
      res.status(200).json(fullChat);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Fetch all chats for a user
// @route   GET /api/chats
// @access  Private
export const fetchChats = async (req, res) => {
  try {
    const chats = await Chat.find({
      $or: [{ studentId: req.user._id }, { ownerId: req.user._id }]
    })
      .populate("studentId", "name email role")
      .populate("ownerId", "name email role")
      .sort({ updatedAt: -1 });
      
    res.status(200).json(chats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Get messages for a chat
// @route   GET /api/messages/:chatId
// @access  Private
export const allMessages = async (req, res) => {
  try {
    const messages = await Message.find({ chatId: req.params.chatId })
      .populate("senderId", "name email")
      .sort({ createdAt: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Send a new message (HTTP fallback / automated)
// @route   POST /api/messages
// @access  Private
export const sendMessage = async (req, res) => {
  const { chatId, text, isSystem } = req.body;

  if (!chatId || !text) {
    return res.status(400).json({ error: "Invalid data passed into request" });
  }

  try {
    let newMessage = {
      chatId,
      text,
      senderId: isSystem ? 'system' : req.user._id,
      isSystem: isSystem || false
    };

    let message = await Message.create(newMessage);
    if (!isSystem) {
      message = await message.populate("senderId", "name");
    }

    await Chat.findByIdAndUpdate(chatId, {
      lastMessage: text,
      updatedAt: new Date()
    });

    res.json(message);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
