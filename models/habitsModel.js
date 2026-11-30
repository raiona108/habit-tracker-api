const mongoose = require("mongoose");

const habitSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "Users", required: true },
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  icon: { type: String, default: "H", trim: true },
});

habitSchema.index({ userId: 1 });

const Habit = mongoose.model("Habits", habitSchema);

module.exports = Habit;