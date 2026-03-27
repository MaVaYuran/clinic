const mongoose = require('mongoose');

const AppealSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    appealText: { type: String },
  },
  { timestamps: true },
);

const Appeal = mongoose.model('Appeal', AppealSchema);
module.exports = Appeal;
