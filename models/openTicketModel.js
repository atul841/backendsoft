import mongoose from "mongoose";

const openTicketSchema = new mongoose.Schema({
  memberId: String,
  memberName: String,
  ticketId: String,
  subject: String,
  description: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("OpenTicket", openTicketSchema);
