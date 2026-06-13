import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  chatId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Chat',
    required: true,
  },
  senderId: {
    // Can be ObjectId of User, or 'system'
    type: mongoose.Schema.Types.Mixed,
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
  isSystem: {
    type: Boolean,
    default: false,
  }
}, { timestamps: true });

const Message = mongoose.model('Message', messageSchema);
export default Message;
