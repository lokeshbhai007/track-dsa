import mongoose from 'mongoose';

const QuestionSchema = new mongoose.Schema({
  questionNumber: {
    type: String,
    required: [true, 'Question number is required'],
    trim: true,
    unique: true
  },
  note: {
    type: String,
    trim: true,
    default: ''
  },
  isFavorite: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['solved', 'retry'],
    default: function() {
      return this.note && this.note.trim() ? 'retry' : 'solved';
    }
  },
  attempts: {
    type: Number,
    default: 1
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Update status based on note
QuestionSchema.pre('save', function(next) {
  this.status = this.note && this.note.trim() ? 'retry' : 'solved';
  next();
});

export default mongoose.models.Question || mongoose.model('Question', QuestionSchema);