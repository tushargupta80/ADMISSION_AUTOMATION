const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },
    status: {
      type: String,
      enum: [
        "draft",
        "submitted",
        "under_review",
        "shortlisted",
        "selected",
        "rejected",
      ],
      default: "submitted",
    },
    remarks: { type: String, default: "" },
    meritScore: { type: Number, default: 0 },
    applicationNumber: { type: String, unique: true },
  },
  { timestamps: true }
);

applicationSchema.pre("save", function () {
  if (!this.applicationNumber) {
    this.applicationNumber = "ADM" + Date.now();
  }
});

module.exports = mongoose.model("Application", applicationSchema);
