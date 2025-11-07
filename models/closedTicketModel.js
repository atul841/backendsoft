import mongoose from "mongoose";

const closedTicketSchema = new mongoose.Schema({
  memberId: String,
  memberName: String,
  ticketId: String,
  subject: String,
  description: String,
  screenshot: String,
  status: { type: String, default: "Closed" },
  reply: String,
  entryDate: { type: Date, default: Date.now },
});

export default mongoose.model("ClosedTicket", closedTicketSchema);
