const express = require("express");
const mongoose = require("mongoose");
const DailyEntry = require("../models/dailyEntry");
const Habit = require("../models/habitsModel");

const router = express.Router();

function isValidObjectId(id) {
  return typeof id === "string" && mongoose.Types.ObjectId.isValid(id);
}

function isValidDate(date) {
  return typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date);
}

router.get("/:date", async function (req, res) {
  try {
    const userId = req.userId;
    const date = req.params.date;

    if (!isValidDate(date)) {
      return res.status(400).json({ message: "Invalid date format" });
    }

    const dailyEntry = await DailyEntry.findOne({
      userId: userId,
      date: date,
    });

    if (dailyEntry === null) {
      return res.json({ habits: [] });
    }

    res.json(dailyEntry);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not load daily entry" });
  }
});

router.patch("/update", async function (req, res) {
  try {
    const userId = req.userId;
    const date = req.body.date;
    const habitId = req.body.habitId;
    const completed = req.body.completed;

    if (!isValidDate(date)) {
      return res.status(400).json({ message: "Invalid date format" });
    }

    if (!isValidObjectId(habitId)) {
      return res.status(400).json({ message: "Invalid habit id" });
    }

    if (typeof completed !== "boolean") {
      return res.status(400).json({ message: "Completed must be a boolean" });
    }

    const habit = await Habit.findOne({ _id: habitId, userId: userId });
    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    let dailyEntry = await DailyEntry.findOne({
      userId: userId,
      date: date,
    });

    if (dailyEntry === null) {
      try {
        dailyEntry = await DailyEntry.create({
          userId: userId,
          date: date,
          habits: [],
        });
      } catch (error) {
        if (error.code === 11000) {
          dailyEntry = await DailyEntry.findOne({ userId: userId, date: date });
        } else {
          throw error;
        }
      }
    }

    if (!dailyEntry) {
      return res.status(500).json({ message: "Could not update daily entry" });
    }

    let found = false;
    for (let i = 0; i < dailyEntry.habits.length; i++) {
      if (dailyEntry.habits[i].habit.toString() === habitId) {
        dailyEntry.habits[i].completed = completed;
        found = true;
      }
    }

    if (!found) {
      dailyEntry.habits.push({ habit: habitId, completed: completed });
    }

    await dailyEntry.save();

    res.json(dailyEntry);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not update daily entry" });
  }
});

module.exports = router;
