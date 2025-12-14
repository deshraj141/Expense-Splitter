const express = require("express");
const Group = require("../models/Group");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const group = new Group(req.body);
    await group.save();
    res.json(group);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.get("/", async (req, res) => {
  const groups = await Group.find();
  res.json(groups);
});

module.exports = router;
