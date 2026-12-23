package com.example.smarttractormanager.data

import android.content.Context
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.asStateFlow

interface DataRepository {
    val customers: Flow<List<Customer>>
    val jobs: Flow<List<WorkJob>>
    val payments: Flow<List<Payment>>
    val expenses: Flow<List<Expense>>
    val stats: Flow<DashboardStats>
    val owner: Flow<OwnerProfile>

    fun refresh()
    fun addCustomer(customer: Customer)
    fun deleteCustomer(id: String)
    fun addJob(job: WorkJob)
    fun addPayment(payment: Payment)
    fun addExpense(expense: Expense)
    fun updateOwner(profile: OwnerProfile)
}

class DefaultDataRepository(private val context: Context? = null) : DataRepository {
    private val dbHelper = context?.let { TractorDatabaseHelper(it) }

    private val _customers = MutableStateFlow<List<Customer>>(emptyList())
    override val customers = _customers.asStateFlow()

    private val _jobs = MutableStateFlow<List<WorkJob>>(emptyList())
    override val jobs = _jobs.asStateFlow()

    private val _payments = MutableStateFlow<List<Payment>>(emptyList())
    override val payments = _payments.asStateFlow()

    private val _expenses = MutableStateFlow<List<Expense>>(emptyList())
    override val expenses = _expenses.asStateFlow()

    private val _stats = MutableStateFlow(DashboardStats())
    override val stats = _stats.asStateFlow()

    private val _owner = MutableStateFlow(OwnerProfile())
    override val owner = _owner.asStateFlow()

    init {
        refresh()
    }

    override fun refresh() {
        dbHelper?.let { db ->
            _customers.value = db.getAllCustomers()
            _jobs.value = db.getAllJobs()
            _payments.value = db.getAllPayments()
            _expenses.value = db.getAllExpenses()
            _stats.value = db.getDashboardStats()
            _owner.value = db.getOwnerProfile()
        }
    }

    override fun addCustomer(customer: Customer) {
        dbHelper?.insertCustomer(customer)
        refresh()
    }

    override fun deleteCustomer(id: String) {
        dbHelper?.deleteCustomer(id)
        refresh()
    }

    override fun addJob(job: WorkJob) {
        dbHelper?.insertJob(job)
        refresh()
    }

    override fun addPayment(payment: Payment) {
        dbHelper?.insertPayment(payment)
        refresh()
    }

    override fun addExpense(expense: Expense) {
        dbHelper?.insertExpense(expense)
        refresh()
    }

    override fun updateOwner(profile: OwnerProfile) {
        dbHelper?.updateOwnerProfile(profile)
        refresh()
    }
}
