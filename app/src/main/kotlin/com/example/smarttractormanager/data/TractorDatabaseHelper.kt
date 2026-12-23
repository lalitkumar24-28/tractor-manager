package com.example.smarttractormanager.data

import android.content.ContentValues
import android.content.Context
import android.database.sqlite.SQLiteDatabase
import android.database.sqlite.SQLiteOpenHelper

class TractorDatabaseHelper(context: Context) :
    SQLiteOpenHelper(context, DATABASE_NAME, null, DATABASE_VERSION) {

    companion object {
        const val DATABASE_NAME = "smart_tractor_manager.db"
        const val DATABASE_VERSION = 1

        // Table Names
        const val TABLE_CUSTOMERS = "customers"
        const val TABLE_WORK_JOBS = "work_jobs"
        const val TABLE_PAYMENTS = "payments"
        const val TABLE_EXPENSES = "expenses"
        const val TABLE_OWNER = "owner_profile"
    }

    override fun onCreate(db: SQLiteDatabase) {
        db.execSQL("""
            CREATE TABLE $TABLE_CUSTOMERS (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                phone TEXT NOT NULL,
                village TEXT NOT NULL,
                location TEXT,
                address TEXT,
                notes TEXT,
                createdAt TEXT
            )
        """.trimIndent())

        db.execSQL("""
            CREATE TABLE $TABLE_WORK_JOBS (
                id TEXT PRIMARY KEY,
                customerId TEXT NOT NULL,
                customerName TEXT NOT NULL,
                village TEXT NOT NULL,
                location TEXT NOT NULL,
                date TEXT NOT NULL,
                workType TEXT NOT NULL,
                startTime TEXT NOT NULL,
                endTime TEXT NOT NULL,
                durationHours REAL NOT NULL,
                description TEXT,
                baseCharge REAL NOT NULL,
                extraCharge REAL DEFAULT 0.0,
                discount REAL DEFAULT 0.0,
                finalAmount REAL NOT NULL,
                paidAmount REAL DEFAULT 0.0,
                balanceAmount REAL NOT NULL,
                status TEXT NOT NULL
            )
        """.trimIndent())

        db.execSQL("""
            CREATE TABLE $TABLE_PAYMENTS (
                receiptNo TEXT PRIMARY KEY,
                jobId TEXT NOT NULL,
                customerId TEXT NOT NULL,
                customerName TEXT NOT NULL,
                village TEXT NOT NULL,
                workType TEXT NOT NULL,
                workDate TEXT NOT NULL,
                durationHours REAL NOT NULL,
                totalJobAmount REAL NOT NULL,
                priorPaid REAL NOT NULL,
                amount REAL NOT NULL,
                remainingBalance REAL NOT NULL,
                method TEXT NOT NULL,
                date TEXT NOT NULL,
                notes TEXT
            )
        """.trimIndent())

        db.execSQL("""
            CREATE TABLE $TABLE_EXPENSES (
                id TEXT PRIMARY KEY,
                category TEXT NOT NULL,
                amount REAL NOT NULL,
                date TEXT NOT NULL,
                description TEXT
            )
        """.trimIndent())

        db.execSQL("""
            CREATE TABLE $TABLE_OWNER (
                id INTEGER PRIMARY KEY DEFAULT 1,
                name TEXT NOT NULL,
                phone TEXT NOT NULL,
                tractorNo TEXT,
                businessName TEXT,
                pin TEXT NOT NULL,
                language TEXT DEFAULT 'en'
            )
        """.trimIndent())

        seedInitialData(db)
    }

    override fun onUpgrade(db: SQLiteDatabase, oldVersion: Int, newVersion: Int) {
        db.execSQL("DROP TABLE IF EXISTS $TABLE_CUSTOMERS")
        db.execSQL("DROP TABLE IF EXISTS $TABLE_WORK_JOBS")
        db.execSQL("DROP TABLE IF EXISTS $TABLE_PAYMENTS")
        db.execSQL("DROP TABLE IF EXISTS $TABLE_EXPENSES")
        db.execSQL("DROP TABLE IF EXISTS $TABLE_OWNER")
        onCreate(db)
    }

    private fun seedInitialData(db: SQLiteDatabase) {
        // Owner
        val ownerVals = ContentValues().apply {
            put("id", 1)
            put("name", "Lalit Kumar")
            put("phone", "9876543210")
            put("tractorNo", "OD-02-AT-5678")
            put("businessName", "Lalit Agro Tractor Services")
            put("pin", "1234")
            put("language", "en")
        }
        db.insert(TABLE_OWNER, null, ownerVals)

        // Seed Customers
        val cust1 = ContentValues().apply {
            put("id", "CUST-001")
            put("name", "Ramesh Chandra")
            put("phone", "9861012345")
            put("village", "Badakushasthali")
            put("location", "East Canal Plot #4")
            put("address", "Badakushasthali, Ganjam")
            put("notes", "Regular client for Cultivation & Rotavator")
            put("createdAt", "2026-11-01")
        }
        val cust2 = ContentValues().apply {
            put("id", "CUST-002")
            put("name", "Bijay Mohanty")
            put("phone", "9437198765")
            put("village", "Khandagiri Patana")
            put("location", "Riverbank field")
            put("address", "Near High School")
            put("notes", "Prompt UPI payer")
            put("createdAt", "2026-11-05")
        }
        db.insert(TABLE_CUSTOMERS, null, cust1)
        db.insert(TABLE_CUSTOMERS, null, cust2)

        // Seed Jobs
        val job1 = ContentValues().apply {
            put("id", "JOB-1001")
            put("customerId", "CUST-001")
            put("customerName", "Ramesh Chandra")
            put("village", "Badakushasthali")
            put("location", "East Canal Plot #4")
            put("date", "2026-11-13")
            put("workType", "Cultivation")
            put("startTime", "08:00")
            put("endTime", "12:00")
            put("durationHours", 4.0)
            put("description", "4-acre paddy field cultivation")
            put("baseCharge", 2800.0)
            put("extraCharge", 0.0)
            put("discount", 0.0)
            put("finalAmount", 2800.0)
            put("paidAmount", 1500.0)
            put("balanceAmount", 1300.0)
            put("status", "Partially Paid")
        }
        val job2 = ContentValues().apply {
            put("id", "JOB-1002")
            put("customerId", "CUST-002")
            put("customerName", "Bijay Mohanty")
            put("village", "Khandagiri Patana")
            put("location", "Riverbank field")
            put("date", "2026-11-13")
            put("workType", "Rotavator")
            put("startTime", "13:00")
            put("endTime", "16:30")
            put("durationHours", 3.5)
            put("description", "Rotavator soil preparation")
            put("baseCharge", 3200.0)
            put("extraCharge", 0.0)
            put("discount", 200.0)
            put("finalAmount", 3000.0)
            put("paidAmount", 3000.0)
            put("balanceAmount", 0.0)
            put("status", "Paid")
        }
        db.insert(TABLE_WORK_JOBS, null, job1)
        db.insert(TABLE_WORK_JOBS, null, job2)

        // Seed Payments
        val pay1 = ContentValues().apply {
            put("receiptNo", "RCP-20261113-1001")
            put("jobId", "JOB-1001")
            put("customerId", "CUST-001")
            put("customerName", "Ramesh Chandra")
            put("village", "Badakushasthali")
            put("workType", "Cultivation")
            put("workDate", "2026-11-13")
            put("durationHours", 4.0)
            put("totalJobAmount", 2800.0)
            put("priorPaid", 0.0)
            put("amount", 1500.0)
            put("remainingBalance", 1300.0)
            put("method", "UPI")
            put("date", "2026-11-13")
            put("notes", "PhonePe payment")
        }
        db.insert(TABLE_PAYMENTS, null, pay1)

        // Seed Expenses
        val exp1 = ContentValues().apply {
            put("id", "EXP-501")
            put("category", "Diesel")
            put("amount", 1400.0)
            put("date", "2026-11-13")
            put("description", "15 Litres diesel")
        }
        db.insert(TABLE_EXPENSES, null, exp1)
    }

    // Customer Queries
    fun getAllCustomers(): List<Customer> {
        val list = mutableListOf<Customer>()
        val db = readableDatabase
        val cursor = db.rawQuery("SELECT * FROM $TABLE_CUSTOMERS ORDER BY name ASC", null)
        if (cursor.moveToFirst()) {
            do {
                list.add(
                    Customer(
                        id = cursor.getString(cursor.getColumnIndexOrThrow("id")),
                        name = cursor.getString(cursor.getColumnIndexOrThrow("name")),
                        phone = cursor.getString(cursor.getColumnIndexOrThrow("phone")),
                        village = cursor.getString(cursor.getColumnIndexOrThrow("village")),
                        location = cursor.getString(cursor.getColumnIndexOrThrow("location")) ?: "",
                        address = cursor.getString(cursor.getColumnIndexOrThrow("address")) ?: "",
                        notes = cursor.getString(cursor.getColumnIndexOrThrow("notes")) ?: "",
                        createdAt = cursor.getString(cursor.getColumnIndexOrThrow("createdAt")) ?: ""
                    )
                )
            } while (cursor.moveToNext())
        }
        cursor.close()
        return list
    }

    fun insertCustomer(c: Customer): Long {
        val db = writableDatabase
        val values = ContentValues().apply {
            put("id", c.id)
            put("name", c.name)
            put("phone", c.phone)
            put("village", c.village)
            put("location", c.location)
            put("address", c.address)
            put("notes", c.notes)
            put("createdAt", c.createdAt)
        }
        return db.insertWithOnConflict(TABLE_CUSTOMERS, null, values, SQLiteDatabase.CONFLICT_REPLACE)
    }

    fun deleteCustomer(id: String): Int {
        val db = writableDatabase
        return db.delete(TABLE_CUSTOMERS, "id = ?", arrayOf(id))
    }

    // Work Jobs Queries
    fun getAllJobs(): List<WorkJob> {
        val list = mutableListOf<WorkJob>()
        val db = readableDatabase
        val cursor = db.rawQuery("SELECT * FROM $TABLE_WORK_JOBS ORDER BY date DESC, id DESC", null)
        if (cursor.moveToFirst()) {
            do {
                list.add(
                    WorkJob(
                        id = cursor.getString(cursor.getColumnIndexOrThrow("id")),
                        customerId = cursor.getString(cursor.getColumnIndexOrThrow("customerId")),
                        customerName = cursor.getString(cursor.getColumnIndexOrThrow("customerName")),
                        village = cursor.getString(cursor.getColumnIndexOrThrow("village")),
                        location = cursor.getString(cursor.getColumnIndexOrThrow("location")),
                        date = cursor.getString(cursor.getColumnIndexOrThrow("date")),
                        workType = cursor.getString(cursor.getColumnIndexOrThrow("workType")),
                        startTime = cursor.getString(cursor.getColumnIndexOrThrow("startTime")),
                        endTime = cursor.getString(cursor.getColumnIndexOrThrow("endTime")),
                        durationHours = cursor.getDouble(cursor.getColumnIndexOrThrow("durationHours")),
                        description = cursor.getString(cursor.getColumnIndexOrThrow("description")) ?: "",
                        baseCharge = cursor.getDouble(cursor.getColumnIndexOrThrow("baseCharge")),
                        extraCharge = cursor.getDouble(cursor.getColumnIndexOrThrow("extraCharge")),
                        discount = cursor.getDouble(cursor.getColumnIndexOrThrow("discount")),
                        finalAmount = cursor.getDouble(cursor.getColumnIndexOrThrow("finalAmount")),
                        paidAmount = cursor.getDouble(cursor.getColumnIndexOrThrow("paidAmount")),
                        balanceAmount = cursor.getDouble(cursor.getColumnIndexOrThrow("balanceAmount")),
                        status = cursor.getString(cursor.getColumnIndexOrThrow("status"))
                    )
                )
            } while (cursor.moveToNext())
        }
        cursor.close()
        return list
    }

    fun insertJob(j: WorkJob): Long {
        val db = writableDatabase
        val values = ContentValues().apply {
            put("id", j.id)
            put("customerId", j.customerId)
            put("customerName", j.customerName)
            put("village", j.village)
            put("location", j.location)
            put("date", j.date)
            put("workType", j.workType)
            put("startTime", j.startTime)
            put("endTime", j.endTime)
            put("durationHours", j.durationHours)
            put("description", j.description)
            put("baseCharge", j.baseCharge)
            put("extraCharge", j.extraCharge)
            put("discount", j.discount)
            put("finalAmount", j.finalAmount)
            put("paidAmount", j.paidAmount)
            put("balanceAmount", j.balanceAmount)
            put("status", j.status)
        }
        return db.insertWithOnConflict(TABLE_WORK_JOBS, null, values, SQLiteDatabase.CONFLICT_REPLACE)
    }

    // Payments
    fun getAllPayments(): List<Payment> {
        val list = mutableListOf<Payment>()
        val db = readableDatabase
        val cursor = db.rawQuery("SELECT * FROM $TABLE_PAYMENTS ORDER BY date DESC, receiptNo DESC", null)
        if (cursor.moveToFirst()) {
            do {
                list.add(
                    Payment(
                        receiptNo = cursor.getString(cursor.getColumnIndexOrThrow("receiptNo")),
                        jobId = cursor.getString(cursor.getColumnIndexOrThrow("jobId")),
                        customerId = cursor.getString(cursor.getColumnIndexOrThrow("customerId")),
                        customerName = cursor.getString(cursor.getColumnIndexOrThrow("customerName")),
                        village = cursor.getString(cursor.getColumnIndexOrThrow("village")),
                        workType = cursor.getString(cursor.getColumnIndexOrThrow("workType")),
                        workDate = cursor.getString(cursor.getColumnIndexOrThrow("workDate")),
                        durationHours = cursor.getDouble(cursor.getColumnIndexOrThrow("durationHours")),
                        totalJobAmount = cursor.getDouble(cursor.getColumnIndexOrThrow("totalJobAmount")),
                        priorPaid = cursor.getDouble(cursor.getColumnIndexOrThrow("priorPaid")),
                        amount = cursor.getDouble(cursor.getColumnIndexOrThrow("amount")),
                        remainingBalance = cursor.getDouble(cursor.getColumnIndexOrThrow("remainingBalance")),
                        method = cursor.getString(cursor.getColumnIndexOrThrow("method")),
                        date = cursor.getString(cursor.getColumnIndexOrThrow("date")),
                        notes = cursor.getString(cursor.getColumnIndexOrThrow("notes")) ?: ""
                    )
                )
            } while (cursor.moveToNext())
        }
        cursor.close()
        return list
    }

    fun insertPayment(p: Payment): Long {
        val db = writableDatabase
        val values = ContentValues().apply {
            put("receiptNo", p.receiptNo)
            put("jobId", p.jobId)
            put("customerId", p.customerId)
            put("customerName", p.customerName)
            put("village", p.village)
            put("workType", p.workType)
            put("workDate", p.workDate)
            put("durationHours", p.durationHours)
            put("totalJobAmount", p.totalJobAmount)
            put("priorPaid", p.priorPaid)
            put("amount", p.amount)
            put("remainingBalance", p.remainingBalance)
            put("method", p.method)
            put("date", p.date)
            put("notes", p.notes)
        }
        val res = db.insertWithOnConflict(TABLE_PAYMENTS, null, values, SQLiteDatabase.CONFLICT_REPLACE)

        // Update Job paid amount and status
        db.execSQL("""
            UPDATE $TABLE_WORK_JOBS 
            SET paidAmount = paidAmount + ?, 
                balanceAmount = MAX(0, finalAmount - (paidAmount + ?)),
                status = CASE 
                    WHEN (paidAmount + ?) >= finalAmount THEN 'Paid' 
                    ELSE 'Partially Paid' 
                END
            WHERE id = ?
        """.trimIndent(), arrayOf<Any>(p.amount, p.amount, p.amount, p.jobId))

        return res
    }

    // Expenses
    fun getAllExpenses(): List<Expense> {
        val list = mutableListOf<Expense>()
        val db = readableDatabase
        val cursor = db.rawQuery("SELECT * FROM $TABLE_EXPENSES ORDER BY date DESC", null)
        if (cursor.moveToFirst()) {
            do {
                list.add(
                    Expense(
                        id = cursor.getString(cursor.getColumnIndexOrThrow("id")),
                        category = cursor.getString(cursor.getColumnIndexOrThrow("category")),
                        amount = cursor.getDouble(cursor.getColumnIndexOrThrow("amount")),
                        date = cursor.getString(cursor.getColumnIndexOrThrow("date")),
                        description = cursor.getString(cursor.getColumnIndexOrThrow("description")) ?: ""
                    )
                )
            } while (cursor.moveToNext())
        }
        cursor.close()
        return list
    }

    fun insertExpense(e: Expense): Long {
        val db = writableDatabase
        val values = ContentValues().apply {
            put("id", e.id)
            put("category", e.category)
            put("amount", e.amount)
            put("date", e.date)
            put("description", e.description)
        }
        return db.insertWithOnConflict(TABLE_EXPENSES, null, values, SQLiteDatabase.CONFLICT_REPLACE)
    }

    // Owner Profile
    fun getOwnerProfile(): OwnerProfile {
        val db = readableDatabase
        val cursor = db.rawQuery("SELECT * FROM $TABLE_OWNER WHERE id = 1", null)
        var profile = OwnerProfile()
        if (cursor.moveToFirst()) {
            profile = OwnerProfile(
                name = cursor.getString(cursor.getColumnIndexOrThrow("name")),
                phone = cursor.getString(cursor.getColumnIndexOrThrow("phone")),
                tractorNo = cursor.getString(cursor.getColumnIndexOrThrow("tractorNo")) ?: "",
                businessName = cursor.getString(cursor.getColumnIndexOrThrow("businessName")) ?: "",
                pin = cursor.getString(cursor.getColumnIndexOrThrow("pin")),
                language = cursor.getString(cursor.getColumnIndexOrThrow("language")) ?: "en"
            )
        }
        cursor.close()
        return profile
    }

    fun updateOwnerProfile(p: OwnerProfile) {
        val db = writableDatabase
        val values = ContentValues().apply {
            put("name", p.name)
            put("phone", p.phone)
            put("tractorNo", p.tractorNo)
            put("businessName", p.businessName)
            put("pin", p.pin)
            put("language", p.language)
        }
        db.update(TABLE_OWNER, values, "id = 1", null)
    }

    // Stats
    fun getDashboardStats(): DashboardStats {
        val jobs = getAllJobs()
        val payments = getAllPayments()
        val expenses = getAllExpenses()
        val customers = getAllCustomers()

        val totalEarnings = jobs.sumOf { it.finalAmount }
        val totalPending = jobs.sumOf { it.balanceAmount }
        val totalHours = jobs.sumOf { it.durationHours }
        val totalReceived = payments.sumOf { it.amount }
        val totalExpenses = expenses.sumOf { it.amount }
        val netProfit = totalReceived - totalExpenses

        return DashboardStats(
            totalEarnings = totalEarnings,
            totalJobs = jobs.size,
            totalReceived = totalReceived,
            totalPending = totalPending,
            totalExpenses = totalExpenses,
            netProfit = netProfit,
            todayJobsCount = jobs.count { it.date.startsWith("2026-11-13") },
            totalHours = totalHours,
            totalCustomers = customers.size
        )
    }
}
