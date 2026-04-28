import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    phone: {
      type: String,
      required: true,
      unique: true,
    },

    pin: {
      type: String,
      required: true,
    },

    trustedContacts: [
      {
        name: String,
        phone: String,
      },
    ],

    deviceId: {
      type: String,
    },

    lastLocation: {
      type: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", UserSchema);
