package com.example.smarttractormanager.ui.main

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.example.smarttractormanager.data.Customer
import com.example.smarttractormanager.data.DashboardStats
import com.example.smarttractormanager.data.DataRepository
import com.example.smarttractormanager.data.Expense
import com.example.smarttractormanager.data.OwnerProfile
import com.example.smarttractormanager.data.Payment
import com.example.smarttractormanager.data.WorkJob
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

data class TractorUiState(
    val stats: DashboardStats = DashboardStats(),
    val customers: List<Customer> = emptyList(),
    val jobs: List<WorkJob> = emptyList(),
    val payments: List<Payment> = emptyList(),
    val expenses: List<Expense> = emptyList(),
    val owner: OwnerProfile = OwnerProfile()
)

class MainScreenViewModel(private val repository: DataRepository) : ViewModel() {

    private val flow1 = combine(repository.stats, repository.customers, repository.jobs) { stats, customers, jobs ->
        Triple(stats, customers, jobs)
    }
    private val flow2 = combine(repository.payments, repository.expenses, repository.owner) { payments, expenses, owner ->
        Triple(payments, expenses, owner)
    }

    val uiState: StateFlow<TractorUiState> = combine(flow1, flow2) { f1, f2 ->
        TractorUiState(f1.first, f1.second, f1.third, f2.first, f2.second, f2.third)
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), TractorUiState())

    fun addCustomer(customer: Customer) {
        viewModelScope.launch {
            repository.addCustomer(customer)
        }
    }

    fun addJob(job: WorkJob) {
        viewModelScope.launch {
            repository.addJob(job)
        }
    }

    fun addPayment(payment: Payment) {
        viewModelScope.launch {
            repository.addPayment(payment)
        }
    }

    fun addExpense(expense: Expense) {
        viewModelScope.launch {
            repository.addExpense(expense)
        }
    }

    fun updateOwner(owner: OwnerProfile) {
        viewModelScope.launch {
            repository.updateOwner(owner)
        }
    }
}
