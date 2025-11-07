import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import staffRoutes from "./routes/staffRoutes.js";
import adminNotificationRoutes from "./routes/adminNotificationRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import bannerRoutes from "./routes/bannerRoutes.js";
import questionRoutes from "./routes/questionRoutes.js";
import questionOptionRoutes from "./routes/questionOptionRoutes.js";
import qrMasterRoutes from "./routes/qrMasterRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import bankDetailsRoutes from "./routes/bankDetailsRoutes.js";
import kycRoutes from "./routes/kycRoutes.js";
import activeCustomerRoutes from "./routes/activeCustomerRoutes.js";
import inactiveCustomerRoutes from "./routes/inactiveCustomerRoutes.js";
import loginBlockedRoutes from "./routes/loginBlockedRoutes.js";
import withdrawBlockedRoutes from "./routes/withdrawBlockedRoutes.js";
import directReportRoutes from "./routes/directReportRoutes.js";
import LevelTeamRoutes from "./routes/LevelTeamReaport.js";
import purchaseRoutes from "./routes/purchaseActivation.js";
import activationRoutes from "./routes/activationReport.js";
import walletRoutes from "./routes/walletReport.js";
import withdrawWalletRoutes from "./routes/withdrawWalletRoutes.js";
import WithdrawWalletDebitCreditRoutes from "./routes/WithdrawWalletDebitCreditRoutes.js";
import AdminWithdrawTransactionRoutes from "./routes/AdminWithdrawTransactionRoutes.js";
import depositWalletRoutes from "./routes/depositWalletRoutes.js";
import pendingFundRoutes from "./routes/pendingFundRoutes.js";
import approvedFundRoutes from "./routes/approvedFundRoutes.js";
import rejectedFundRoutes from "./routes/rejectedFundRoutes.js";
import pendingWithdrawalRoutes from "./routes/pendingWithdrawalRoutes.js";
import approvedWithdrawalRoutes from "./routes/approvedWithdrawalRoutes.js";
import rejectedWithdrawalRoutes from "./routes/rejectedWithdrawalRoutes.js";
import learnEarnRoutes from "./routes/learnEarnRoutes.js";
import referralIncomeRoutes from "./routes/referralIncomeRoutes.js";
import openTicketRoutes from "./routes/openTicketRoutes.js";
import closedTicketRoutes from "./routes/closedTicketRoutes.js";

dotenv.config();

const app = express();


app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads")); 


mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log(" MongoDB Connected"))
  .catch((err) => console.error(" MongoDB Connection Error:", err));


app.use("/api/staffs", staffRoutes);
app.use("/api/adminnotifications", adminNotificationRoutes);
app.use("/api/courses", courseRoutes); 
app.use("/api/banners", bannerRoutes) ;
app.use("/api/questions", questionRoutes);
app.use("/api/questionoptions", questionOptionRoutes);
app.use("/api/qrmasters", qrMasterRoutes);
app.use("/uploads", express.static("uploads")); 
app.use("/api/customers", customerRoutes);
app.use("/api/bankdetails", bankDetailsRoutes);
app.use("/api/kyc", kycRoutes);
app.use("/api/customers", activeCustomerRoutes);
app.use("/api/inactivecustomers", inactiveCustomerRoutes);
app.use("/api/loginblockedcustomers", loginBlockedRoutes);
app.use("/api/withdraw-blocked", withdrawBlockedRoutes);
app.use("/api/direct-report", directReportRoutes);
app.use("/api/level-team-report", LevelTeamRoutes);
app.use("/api/purchase-activation", purchaseRoutes);
app.use("/api/activation-report", activationRoutes);
app.use("/api/wallet-report", walletRoutes);
app.use("/api/withdraw-wallet", withdrawWalletRoutes);
app.use("/api/withdraw-wallet-debit-credit", WithdrawWalletDebitCreditRoutes);
app.use("/api/admin-withdraw-transactions", AdminWithdrawTransactionRoutes);
app.use("/api/depositWalletRoutes", depositWalletRoutes);
app.use("/api/pendingFundRoutes", pendingFundRoutes);
app.use("/api/approvedFundRoutes", approvedFundRoutes);
app.use("/api/rejectedFundRoutes", rejectedFundRoutes);
app.use("/api/pendingWithdrawalRoutes", pendingWithdrawalRoutes);
app.use("/api/approvedWithdrawalRoutes", approvedWithdrawalRoutes);
app.use("/api/rejectedWithdrawalRoutes", rejectedWithdrawalRoutes);
app.use("/api/learnEarnRoutes", learnEarnRoutes);
app.use("/api/referralIncomeRoutes", referralIncomeRoutes);
app.use("/api/openTicketRoutes", openTicketRoutes);
app.use("/api/closedTicketRoutes", closedTicketRoutes);

app.get("/", (req, res) => {
  res.send(" API Server is running successfully!");
});


const PORT = 5000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
