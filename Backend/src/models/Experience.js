import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    employmentType: {
      type: String,
      enum: ['Internship', 'Freelance', 'Full-time', 'Part-time', 'Contract'],
      default: 'Internship',
    },
    startDate: { type: String, required: true, trim: true },
    endDate: { type: String, default: 'Present', trim: true },
    isCurrent: { type: Boolean, default: false },
    location: { type: String, default: '' },
    description: { type: String, required: true },
    technologies: { type: [String], default: [] },
    links: {
      type: [
        {
          label: { type: String, trim: true },
          url: { type: String, trim: true },
        },
      ],
      default: [],
    },
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Experience', experienceSchema);
