package com.example.smarttractormanager.data

data class OwnerProfile(
    val name: String = "Lalit Kumar",
    val phone: String = "9876543210",
    val tractorNo: String = "OD-02-AT-5678",
    val businessName: String = "Lalit Agro Tractor Services",
    val pin: String = "1234",
    val language: String = "en"
)

data class Customer(
    val id: String,
    val name: String,
    val phone: String,
    val village: String,
    val location: String = "",
    val address: String = "",
    val notes: String = "",
    val createdAt: String = ""
)

data class WorkJob(
    val id: String,
    val customerId: String,
    val customerName: String,
    val village: String,
    val location: String,
    val date: String,
    val workType: String,
    val startTime: String,
    val endTime: String,
    val durationHours: Double,
    val description: String = "",
    val baseCharge: Double,
    val extraCharge: Double = 0.0,
    val discount: Double = 0.0,
    val finalAmount: Double,
    val paidAmount: Double = 0.0,
    val balanceAmount: Double,
    val status: String // Paid, Partially Paid, Pending
)

data class Payment(
    val receiptNo: String,
    val jobId: String,
    val customerId: String,
    val customerName: String,
    val village: String,
    val workType: String,
    val workDate: String,
    val durationHours: Double,
    val totalJobAmount: Double,
    val priorPaid: Double,
    val amount: Double,
    val remainingBalance: Double,
    val method: String, // Cash, UPI, Bank Transfer, Other
    val date: String,
    val notes: String = ""
)

data class Expense(
    val id: String,
    val category: String, // Diesel, Engine Oil, Tractor Repair, Maintenance, Driver Charges, Spare Parts, Other
    val amount: Double,
    val date: String,
    val description: String = ""
)

data class DashboardStats(
    val totalEarnings: Double = 0.0,
    val totalJobs: Int = 0,
    val totalReceived: Double = 0.0,
    val totalPending: Double = 0.0,
    val totalExpenses: Double = 0.0,
    val netProfit: Double = 0.0,
    val todayJobsCount: Int = 0,
    val totalHours: Double = 0.0,
    val totalCustomers: Int = 0
)
