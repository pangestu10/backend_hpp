export const getMe = async (req, res) => {
  try {
    res.json({
      user: req.user
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to get user'
    });
  }
};
