import mongoose from "mongoose";

const levelTeamSchema = new mongoose.Schema({
  memberId: String,
  name: String,
  mobile: String,
  email: String,
  referralId: String,
  referralName: String,
  level: String,
  package: String,
  status: String,
  activationDate: String,
  regDate: String,
});

export default mongoose.model("LevelTeam", levelTeamSchema);
