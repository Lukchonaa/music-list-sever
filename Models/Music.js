import mongoose from "mongoose";

const musicSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "სიმღერის სათაური აუცილებელია"],
    },
    artist: {
      type: String,
      required: [true, "შემსრულებლის სახელი აუცილებელია"],
    },
    genre: {
      type: String,
      enum: {
        values: ["pop", "rock", "hip-hop", "electronic", "other"],
        message: "ჟანრი უნდა იყოს: pop, rock, hip-hop, electronic ან other",
      },
      required: [true, "ჟანრი აუცილებელია"],
    },
    duration: {
      type: Number,
      required: [true, "ხანგრძლივობა აუცილებელია"],
      min: [1, "ხანგრძლივობა უნდა იყოს მინიმუმ 1 წამი"],
    },
    isFavorite: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, // ავტომატურად ამატებს createdAt და updatedAt ველებს
  },
);

const Music = mongoose.model("Music", musicSchema);

export default Music;