const express = require("express");
const mongoose = require("mongoose");
const Habit = require("../models/habitsModel");

const router = express.Router();

function isValidObjectId(id) {
  return typeof id === "string" && mongoose.Types.ObjectId.isValid(id);
}

router.get("/", async function (req, res) {
  try {
    const userId = req.userId;

    const habits = await Habit.find({ userId: userId });
    res.json(habits);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not load habits" });
  }
});

router.post("/add", async function (req, res) {
  try {
    const userId = req.userId;
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    const description =
      typeof req.body.description === "string" ? req.body.description.trim() : "";
    const icon =
      typeof req.body.icon === "string" && req.body.icon.trim()
        ? req.body.icon.trim()
        : undefined;

    if (!name || !description) {
      return res
        .status(400)
        .json({ message: "Name and description are required" });
    }

    const habit = await Habit.create({
      userId: userId,
      name: name,
      description: description,
      ...(icon ? { icon: icon } : {}),
    });

    res.status(201).json(habit);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not create habit" });
  }
});

router.patch("/update", async function (req, res) {
  try {
    const userId = req.userId;
    const habitId = req.body.id;

    if (!isValidObjectId(habitId)) {
      return res.status(400).json({ message: "Invalid habit id" });
    }

    const updates = {};
    if (typeof req.body.name === "string") {
      const name = req.body.name.trim();
      if (!name) {
        return res.status(400).json({ message: "Name cannot be empty" });
      }
      updates.name = name;
    }
    if (typeof req.body.description === "string") {
      const description = req.body.description.trim();
      if (!description) {
        return res.status(400).json({ message: "Description cannot be empty" });
      }
      updates.description = description;
    }
    if (typeof req.body.icon === "string") {
      const icon = req.body.icon.trim();
      if (icon) {
        updates.icon = icon;
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "No valid fields to update" });
    }

    const habit = await Habit.findOneAndUpdate(
      {
        _id: habitId,
        userId: userId,
      },
      updates,
      { new: true, runValidators: true },
    );

    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    res.status(200).json(habit);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not update habit" });
  }
});

router.delete("/delete", async function (req, res) {
  try {
    const userId = req.userId;
    const habitId = req.body.habitId;

    if (!isValidObjectId(habitId)) {
      return res.status(400).json({ message: "Invalid habit id" });
    }

    const habit = await Habit.findOneAndDelete({
      _id: habitId,
      userId: userId,
    });

    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not delete habit" });
  }
});

module.exports = router;
