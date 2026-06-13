import mongoose from 'mongoose';

const visitRequestSchema = new mongoose.Schema({
  listingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Listing',
    required: true,
  },
  listingTitle: {
    type: String,
    required: true,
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
  date: {
    type: String,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  purpose: {
    type: String,
    required: true,
  },
  note: {
    type: String,
  },
  status: {
    type: String,
    enum: ['Pending', 'Accepted', 'Rejected', 'Rescheduled', 'Cancelled'],
    default: 'Pending',
  }
}, { timestamps: true });

const VisitRequest = mongoose.model('VisitRequest', visitRequestSchema);
export default VisitRequest;
