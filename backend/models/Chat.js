import mongoose from 'mongoose';

const chatSchema = new mongoose.Schema({
  listingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Listing',
    required: true,
  },
  listingTitle: {
    type: String,
    required: true,
  },
  listingImage: {
    type: String,
  },
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  lastMessage: {
    type: String,
    default: '',
  },
  unreadCountStudent: {
    type: Number,
    default: 0,
  },
  unreadCountOwner: {
    type: Number,
    default: 0,
  }
}, { timestamps: true });

const Chat = mongoose.model('Chat', chatSchema);
export default Chat;
