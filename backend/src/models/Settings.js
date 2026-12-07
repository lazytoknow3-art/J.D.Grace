import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  whatsappNumber: {
    type: String,
    default: '91 81446 96539',
  },
  phoneNumber: {
    type: String,
    default: '+91 81446 96539',
  },
  gmail: {
    type: String,
    default: 'sales@jdgraceagency.com',
  },
  businessName: {
    type: String,
    default: 'J.D.Grace Agency',
  },
  logo: {
    type: String,
    default: '',
  },
}, {
  timestamps: true,
});

// Singleton pattern — always one document
settingsSchema.statics.getSingleton = async function () {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

const Settings = mongoose.model('Settings', settingsSchema);
export default Settings;
