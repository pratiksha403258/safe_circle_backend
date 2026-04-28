import User from "../models/User.js";

/**
 * REGISTER USER / DEVICE
 */
export const registerUser = async (req, res) => {
  try {
    const { phone, pin, deviceId } = req.body;

    if (!phone || !pin) {
      return res.status(400).json({ message: "Phone and PIN required" });
    }

    const exists = await User.findOne({ phone });
    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({
      phone,
      pin,
      deviceId,
    });

    res.status(201).json({
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//  ADD TRUSTED CONTACT
 
export const addTrustedContact = async (req, res) => {
  try {
    const { phone, name, contactPhone } = req.body;

    const user = await User.findOne({ phone });
    if (!user) return res.status(404).json({ message: "User not found" });

    user.trustedContacts.push({
      name,
      phone: contactPhone,
    });

    await user.save();

    res.json({
      message: "Trusted contact added",
      trustedContacts: user.trustedContacts,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * UPDATE LAST LOCATION
 */
export const updateLocation = async (req, res) => {
  try {
    const { phone, location } = req.body;

    const user = await User.findOneAndUpdate(
      { phone },
      { lastLocation: location },
      { new: true }
    );

    res.json({
      message: "Location updated",
      lastLocation: user.lastLocation,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
