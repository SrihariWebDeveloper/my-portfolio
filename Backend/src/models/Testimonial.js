import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema(
  {
    source: { type: String, enum: ['tally', 'manual'], default: 'tally' },
    tallySubmissionId: { type: String, unique: true, sparse: true, trim: true },
    tallyFormId: { type: String, default: '' },
    clientName: { type: String, required: true, trim: true },
    clientEmail: { type: String, default: '', trim: true },
    clientRole: { type: String, default: '', trim: true },
    company: { type: String, default: '', trim: true },
    projectName: { type: String, default: '', trim: true },
    avatarUrl: { type: String, default: '' },
    overallRating: { type: Number, min: 0, max: 10 },
    ratingCategories: {
      type: [
        {
          label: { type: String, required: true },
          score: { type: Number, required: true },
          maxScore: { type: Number, default: 5 },
        },
      ],
      default: [],
    },
    feedback: { type: String, required: true },
    highlights: { type: String, default: '' },
    testimonialPermission: { type: Boolean, default: false },
    publicDisplayConsent: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    isPublished: { type: Boolean, default: false },
    isFeatured: { type: Boolean, default: false },
    submittedAt: { type: Date, default: Date.now },
    rawPayload: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

testimonialSchema.pre('save', function (next) {
  if (!this.testimonialPermission || !this.publicDisplayConsent || this.status !== 'approved') {
    this.isPublished = false;
  }
  next();
});

export default mongoose.model('Testimonial', testimonialSchema);
