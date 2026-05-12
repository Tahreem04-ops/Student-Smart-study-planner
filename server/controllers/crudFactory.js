module.exports = (Model) => ({
  list: async (req, res) => {
    const items = await Model.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(items);
  },
  create: async (req, res) => {
    const item = await Model.create({ ...req.body, userId: req.userId });
    res.json(item);
  },
  update: async (req, res) => {
    const item = await Model.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(item);
  },
  remove: async (req, res) => {
    const item = await Model.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json({ ok: true });
  },
});
