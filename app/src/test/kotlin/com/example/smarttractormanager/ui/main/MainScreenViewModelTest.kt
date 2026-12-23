package com.example.smarttractormanager.ui.main

import com.example.smarttractormanager.data.*
import junit.framework.TestCase.assertEquals
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.test.runTest
import org.junit.Test

class MainScreenViewModelTest {
  @Test
  fun uiState_initialOwnerName() = runTest {
    val repo = FakeTractorRepository()
    val viewModel = MainScreenViewModel(repo)
    val state = viewModel.uiState.first()
    assertEquals("Lalit Kumar", state.owner.name)
  }

  @Test
  fun addCustomer_updatesList() = runTest {
    val repo = FakeTractorRepository()
    val viewModel = MainScreenViewModel(repo)
    val cust = Customer("CUST-001", "Ramesh", "9861012345", "Badakushasthali")
    viewModel.addCustomer(cust)
    assertEquals(1, repo.customersList.size)
  }
}

private class FakeTractorRepository : DataRepository {
  val customersList = mutableListOf<Customer>()
  override val customers: Flow<List<Customer>> = MutableStateFlow(customersList)
  override val jobs: Flow<List<WorkJob>> = MutableStateFlow(emptyList())
  override val payments: Flow<List<Payment>> = MutableStateFlow(emptyList())
  override val expenses: Flow<List<Expense>> = MutableStateFlow(emptyList())
  override val stats: Flow<DashboardStats> = MutableStateFlow(DashboardStats())
  override val owner: Flow<OwnerProfile> = MutableStateFlow(OwnerProfile())

  override fun refresh() {}
  override fun addCustomer(customer: Customer) { customersList.add(customer) }
  override fun deleteCustomer(id: String) { customersList.removeAll { it.id == id } }
  override fun addJob(job: WorkJob) {}
  override fun addPayment(payment: Payment) {}
  override fun addExpense(expense: Expense) {}
  override fun updateOwner(profile: OwnerProfile) {}
}
