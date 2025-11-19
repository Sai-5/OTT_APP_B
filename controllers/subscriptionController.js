const Subscription = require("../models/subscriptionModel");
const User = require("../models/userModel");

module.exports.createSubscription = async (req, res, next) => {
  try {
    const { plan } = req.body;
    const userId = req.user._id; // Assuming middleware sets req.user

    // Check if user already has an active subscription
    const existingSubscription = await Subscription.findOne({ user: userId, status: 'active' });
    if (existingSubscription) {
      return res.status(400).json({ msg: "You already have an active subscription. Please wait until it expires or cancel it before subscribing to a new plan.", status: false });
    }

    let price, durationMonths;
    switch (plan) {
      case '1month':
        price = 99;
        durationMonths = 1;
        break;
      case '3months':
        price = 199;
        durationMonths = 3;
        break;
      case '6months':
        price = 399;
        durationMonths = 6;
        break;
      case '1year':
        price = 699;
        durationMonths = 12;
        break;
      default:
        return res.status(400).json({ msg: "Invalid plan", status: false });
    }

    const startDate = new Date();
    const endDate = new Date(startDate);
    endDate.setMonth(endDate.getMonth() + durationMonths);

    const subscription = await Subscription.create({
      user: userId,
      plan,
      price,
      startDate,
      endDate,
    });

    return res.status(201).json({ status: true, subscription });
  } catch (error) {
    return res.status(500).json({ msg: "Server issue :(", status: false });
  }
};

module.exports.getSubscription = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const subscription = await Subscription.findOne({ user: userId, status: 'active' });
    if (!subscription) {
      return res.status(200).json({ msg: "No active subscription found", status: false });
    }
    return res.status(200).json({ status: true, subscription });
  } catch (error) {
    return res.status(500).json({ msg: "Server issue :(", status: false });
  }
};

module.exports.getAllSubscriptions = async (req, res, next) => {
  try {
    const subscriptions = await Subscription.find().populate('user', 'username email');
    return res.status(200).json({ status: true, subscriptions });
  } catch (error) {
    return res.status(500).json({ msg: "Server issue :(", status: false });
  }
};

module.exports.deleteSubscription = async (req, res, next) => {
  try {
    const { id } = req.params;
    const subscription = await Subscription.findByIdAndDelete(id);
    if (!subscription) {
      return res.status(404).json({ msg: "Subscription not found", status: false });
    }
    return res.status(200).json({ msg: "Subscription deleted successfully", status: true });
  } catch (error) {
    return res.status(500).json({ msg: "Server issue :(", status: false });
  }
};
