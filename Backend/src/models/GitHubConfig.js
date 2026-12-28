import mongoose from 'mongoose';

const githubConfigSchema = new mongoose.Schema(
  {
    username: { type: String, default: 'SrihariWebDeveloper', trim: true },
    isEnabled: { type: Boolean, default: true },
    showRepos: { type: Boolean, default: true },
    showActivity: { type: Boolean, default: true },
    maxRepos: { type: Number, default: 6, min: 1, max: 30 },
    cacheTtlMinutes: { type: Number, default: 30, min: 5, max: 1440 },
    cachedData: { type: mongoose.Schema.Types.Mixed, default: null },
    lastFetchedAt: { type: Date, default: null },
    lastError: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('GitHubConfig', githubConfigSchema);
