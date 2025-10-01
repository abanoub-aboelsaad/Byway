const Cart = require("../models/Cart");
const Order = require("../models/Order");

exports.addToCart = async (req, res) => {
  try {
    const { courseId } = req.body;
    const userId = req.user.id;

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      cart = await Cart.create({
        user: userId,
        items: [{ course: courseId }],
      });
    } else {
      // Check if course already in cart
      if (cart.items.some((item) => item.course.toString() === courseId)) {
        return res.status(400).json({ message: "Course already in cart" });
      }
      cart.items.push({ course: courseId });
      await cart.save();
    }

    res.status(200).json({ success: true, cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate(
      "items.course"
    );

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    // Calculate total with tax
    const subtotal = cart.items.reduce(
      (acc, item) => acc + item.course.price,
      0
    );
    const tax = subtotal * 0.15;
    const total = subtotal + tax;

    res.status(200).json({
      success: true,
      cart,
      summary: { subtotal, tax, total },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.checkout = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate(
      "items.course"
    );

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const subtotal = cart.items.reduce(
      (acc, item) => acc + item.course.price,
      0
    );
    const tax = subtotal * 0.15;
    const total = subtotal + tax;

    // Create order
    const order = await Order.create({
      user: req.user.id,
      items: cart.items,
      total,
      tax,
    });

    // Clear cart
    await Cart.findOneAndDelete({ user: req.user.id });

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
