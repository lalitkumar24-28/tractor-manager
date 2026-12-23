package com.example.smarttractormanager.ui.main

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation3.runtime.NavKey
import com.example.smarttractormanager.R
import com.example.smarttractormanager.data.*
import java.text.NumberFormat
import java.util.Locale

@Composable
fun MainScreen(
    onItemClick: (NavKey) -> Unit,
    modifier: Modifier = Modifier,
) {
    val context = LocalContext.current
    val viewModel: MainScreenViewModel = viewModel {
        MainScreenViewModel(DefaultDataRepository(context))
    }
    val uiState by viewModel.uiState.collectAsStateWithLifecycle()

    MainScreenContent(
        uiState = uiState,
        onAddCustomer = { viewModel.addCustomer(it) },
        onAddJob = { viewModel.addJob(it) },
        onAddPayment = { viewModel.addPayment(it) },
        onAddExpense = { viewModel.addExpense(it) },
        modifier = modifier
    )
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
internal fun MainScreenContent(
    uiState: TractorUiState,
    onAddCustomer: (Customer) -> Unit,
    onAddJob: (WorkJob) -> Unit,
    onAddPayment: (Payment) -> Unit,
    onAddExpense: (Expense) -> Unit,
    modifier: Modifier = Modifier
) {
    var selectedTab by remember { mutableIntStateOf(0) }
    var showAddCustDialog by remember { mutableStateOf(false) }
    var showAddExpenseDialog by remember { mutableStateOf(false) }
    var selectedPaymentForReceipt by remember { mutableStateOf<Payment?>(null) }

    val formatCurrency = { amount: Double ->
        "₹" + NumberFormat.getNumberInstance(Locale("en", "IN")).format(amount.toLong())
    }

    Scaffold(
        modifier = modifier.fillMaxSize(),
        topBar = {
            TopAppBar(
                title = {
                    Column {
                        Text(
                            text = stringResource(R.string.app_name),
                            fontSize = 18.sp,
                            fontWeight = FontWeight.Bold,
                            color = Color.White
                        )
                        Text(
                            text = "${uiState.owner.name} • ${uiState.owner.tractorNo}",
                            fontSize = 12.sp,
                            color = Color.White.copy(alpha = 0.85f)
                        )
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = Color(0xFF1B5E20)
                ),
                actions = {
                    IconButton(onClick = { showAddExpenseDialog = true }) {
                        Text("⛽", fontSize = 20.sp)
                    }
                }
            )
        },
        bottomBar = {
            NavigationBar(
                containerColor = Color.White,
                tonalElevation = 8.dp
            ) {
                NavigationBarItem(
                    selected = selectedTab == 0,
                    onClick = { selectedTab = 0 },
                    icon = { Text("🏠", fontSize = 18.sp) },
                    label = { Text(stringResource(R.string.nav_home), fontSize = 11.sp) }
                )
                NavigationBarItem(
                    selected = selectedTab == 1,
                    onClick = { selectedTab = 1 },
                    icon = { Text("👥", fontSize = 18.sp) },
                    label = { Text(stringResource(R.string.nav_customers), fontSize = 11.sp) }
                )
                NavigationBarItem(
                    selected = selectedTab == 2,
                    onClick = { selectedTab = 2 },
                    icon = { Text("🚜", fontSize = 18.sp) },
                    label = { Text(stringResource(R.string.nav_add_work), fontSize = 11.sp) }
                )
                NavigationBarItem(
                    selected = selectedTab == 3,
                    onClick = { selectedTab = 3 },
                    icon = { Text("💳", fontSize = 18.sp) },
                    label = { Text(stringResource(R.string.nav_payments), fontSize = 11.sp) }
                )
                NavigationBarItem(
                    selected = selectedTab == 4,
                    onClick = { selectedTab = 4 },
                    icon = { Text("📊", fontSize = 18.sp) },
                    label = { Text(stringResource(R.string.nav_reports), fontSize = 11.sp) }
                )
            }
        }
    ) { innerPadding ->
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
                .background(Color(0xFFF4F7F4))
        ) {
            when (selectedTab) {
                0 -> DashboardTab(
                    stats = uiState.stats,
                    jobs = uiState.jobs,
                    formatCurrency = formatCurrency,
                    onNavigateTab = { selectedTab = it },
                    onOpenExpense = { showAddExpenseDialog = true }
                )
                1 -> CustomersTab(
                    customers = uiState.customers,
                    jobs = uiState.jobs,
                    formatCurrency = formatCurrency,
                    onOpenAdd = { showAddCustDialog = true }
                )
                2 -> AddWorkTab(
                    customers = uiState.customers,
                    onJobAdded = { job, initialPaid, method ->
                        onAddJob(job)
                        if (initialPaid > 0) {
                            val rcp = "RCP-${job.date.replace("-", "")}-${(1000..9999).random()}"
                            val p = Payment(
                                receiptNo = rcp,
                                jobId = job.id,
                                customerId = job.customerId,
                                customerName = job.customerName,
                                village = job.village,
                                workType = job.workType,
                                workDate = job.date,
                                durationHours = job.durationHours,
                                totalJobAmount = job.finalAmount,
                                priorPaid = 0.0,
                                amount = initialPaid,
                                remainingBalance = job.balanceAmount,
                                method = method,
                                date = job.date,
                                notes = "Initial Payment"
                            )
                            onAddPayment(p)
                            selectedPaymentForReceipt = p
                        }
                        selectedTab = 0
                    }
                )
                3 -> PaymentsTab(
                    payments = uiState.payments,
                    formatCurrency = formatCurrency,
                    onSelectPayment = { selectedPaymentForReceipt = it }
                )
                4 -> ReportsTab(
                    jobs = uiState.jobs,
                    stats = uiState.stats,
                    expenses = uiState.expenses,
                    formatCurrency = formatCurrency
                )
            }
        }
    }

    // Add Customer Dialog
    if (showAddCustDialog) {
        AddCustomerDialog(
            onDismiss = { showAddCustDialog = false },
            onConfirm = { name, phone, village, loc ->
                val id = "CUST-${(uiState.customers.size + 1).toString().padStart(3, '0')}"
                onAddCustomer(Customer(id, name, phone, village, loc, "", "", "2026-11-13"))
                showAddCustDialog = false
            }
        )
    }

    // Add Expense Dialog
    if (showAddExpenseDialog) {
        AddExpenseDialog(
            onDismiss = { showAddExpenseDialog = false },
            onConfirm = { cat, amt, desc ->
                val id = "EXP-${System.currentTimeMillis().toString().takeLast(4)}"
                onAddExpense(Expense(id, cat, amt, "2026-11-13", desc))
                showAddExpenseDialog = false
            }
        )
    }

    // Receipt Dialog
    selectedPaymentForReceipt?.let { payment ->
        ReceiptDialog(
            payment = payment,
            owner = uiState.owner,
            formatCurrency = formatCurrency,
            onDismiss = { selectedPaymentForReceipt = null }
        )
    }
}

@Composable
fun DashboardTab(
    stats: DashboardStats,
    jobs: List<WorkJob>,
    formatCurrency: (Double) -> String,
    onNavigateTab: (Int) -> Unit,
    onOpenExpense: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(14.dp)
    ) {
        // Stats Cards Grid
        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            StatCard(
                title = stringResource(R.string.total_earnings),
                value = formatCurrency(stats.totalEarnings),
                subtitle = "${stats.totalJobs} ${stringResource(R.string.total_jobs)}",
                accentColor = Color(0xFF16A34A),
                modifier = Modifier.weight(1f)
            )
            StatCard(
                title = stringResource(R.string.payments_received),
                value = formatCurrency(stats.totalReceived),
                subtitle = "In Hand / Bank",
                accentColor = Color(0xFF0284C7),
                modifier = Modifier.weight(1f)
            )
        }

        Spacer(modifier = Modifier.height(10.dp))

        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            StatCard(
                title = stringResource(R.string.pending_payments),
                value = formatCurrency(stats.totalPending),
                subtitle = "To Collect",
                accentColor = Color(0xFFEA580C),
                modifier = Modifier.weight(1f)
            )
            StatCard(
                title = stringResource(R.string.net_profit),
                value = formatCurrency(stats.netProfit),
                subtitle = "Expenses: ${formatCurrency(stats.totalExpenses)}",
                accentColor = Color(0xFF15803D),
                modifier = Modifier.weight(1f)
            )
        }

        Spacer(modifier = Modifier.height(14.dp))

        // Quick Actions
        Card(
            modifier = Modifier.fillMaxWidth(),
            colors = CardDefaults.cardColors(containerColor = Color.White),
            shape = RoundedCornerShape(14.dp)
        ) {
            Column(modifier = Modifier.padding(14.dp)) {
                Text(
                    text = stringResource(R.string.quick_actions),
                    fontWeight = FontWeight.Bold,
                    fontSize = 14.sp
                )
                Spacer(modifier = Modifier.height(10.dp))
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceAround
                ) {
                    QuickActionItem(iconText = "➕", label = stringResource(R.string.nav_add_work)) {
                        onNavigateTab(2)
                    }
                    QuickActionItem(iconText = "👥", label = stringResource(R.string.nav_customers)) {
                        onNavigateTab(1)
                    }
                    QuickActionItem(iconText = "💳", label = stringResource(R.string.nav_payments)) {
                        onNavigateTab(3)
                    }
                    QuickActionItem(iconText = "⛽", label = "Expense") {
                        onOpenExpense()
                    }
                }
            }
        }

        Spacer(modifier = Modifier.height(14.dp))

        // Pending Payment Reminders
        val pendingJobs = jobs.filter { it.balanceAmount > 0 }
        Card(
            modifier = Modifier.fillMaxWidth(),
            colors = CardDefaults.cardColors(containerColor = Color.White),
            shape = RoundedCornerShape(14.dp)
        ) {
            Column(modifier = Modifier.padding(14.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = stringResource(R.string.pending_reminders),
                        fontWeight = FontWeight.Bold,
                        fontSize = 14.sp
                    )
                    Text(
                        text = "${pendingJobs.size} Pending",
                        color = Color(0xFFDC2626),
                        fontWeight = FontWeight.Bold,
                        fontSize = 12.sp
                    )
                }

                Spacer(modifier = Modifier.height(8.dp))

                if (pendingJobs.isEmpty()) {
                    Text(
                        text = "All customer dues are settled!",
                        color = Color(0xFF16A34A),
                        fontSize = 13.sp,
                        modifier = Modifier.padding(vertical = 8.dp)
                    )
                } else {
                    pendingJobs.take(3).forEach { job ->
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(vertical = 6.dp),
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Column {
                                Text(job.customerName, fontWeight = FontWeight.SemiBold, fontSize = 13.sp)
                                Text("${job.workType} • ${job.village}", fontSize = 11.sp, color = Color.Gray)
                            }
                            Text(
                                text = "Due: ${formatCurrency(job.balanceAmount)}",
                                color = Color(0xFFDC2626),
                                fontWeight = FontWeight.Bold,
                                fontSize = 13.sp
                            )
                        }
                        Divider(color = Color(0xFFF1F5F9))
                    }
                }
            }
        }
    }
}

@Composable
fun StatCard(
    title: String,
    value: String,
    subtitle: String,
    accentColor: Color,
    modifier: Modifier = Modifier
) {
    Card(
        modifier = modifier,
        colors = CardDefaults.cardColors(containerColor = Color.White),
        shape = RoundedCornerShape(14.dp),
        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
    ) {
        Column(modifier = Modifier.padding(12.dp)) {
            Text(text = title, fontSize = 11.sp, color = Color.Gray, fontWeight = FontWeight.Medium)
            Spacer(modifier = Modifier.height(4.dp))
            Text(text = value, fontSize = 18.sp, fontWeight = FontWeight.Bold, color = accentColor)
            Spacer(modifier = Modifier.height(2.dp))
            Text(text = subtitle, fontSize = 10.sp, color = Color.DarkGray)
        }
    }
}

@Composable
fun QuickActionItem(
    iconText: String,
    label: String,
    onClick: () -> Unit
) {
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        modifier = Modifier.clickable { onClick() }
    ) {
        Box(
            modifier = Modifier
                .size(42.dp)
                .background(Color(0xFFE8F5E9), RoundedCornerShape(21.dp)),
            contentAlignment = Alignment.Center
        ) {
            Text(iconText, fontSize = 20.sp)
        }
        Spacer(modifier = Modifier.height(4.dp))
        Text(text = label, fontSize = 11.sp, fontWeight = FontWeight.SemiBold)
    }
}

@Composable
fun CustomersTab(
    customers: List<Customer>,
    jobs: List<WorkJob>,
    formatCurrency: (Double) -> String,
    onOpenAdd: () -> Unit
) {
    var searchQuery by remember { mutableStateOf("") }
    val filtered = customers.filter {
        it.name.contains(searchQuery, ignoreCase = true) ||
        it.village.contains(searchQuery, ignoreCase = true) ||
        it.phone.contains(searchQuery)
    }

    Column(modifier = Modifier.fillMaxSize().padding(14.dp)) {
        Row(modifier = Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
            OutlinedTextField(
                value = searchQuery,
                onValueChange = { searchQuery = it },
                placeholder = { Text(stringResource(R.string.search)) },
                modifier = Modifier.weight(1f),
                shape = RoundedCornerShape(10.dp)
            )
            Spacer(modifier = Modifier.width(8.dp))
            Button(
                onClick = onOpenAdd,
                colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF1B5E20)),
                shape = RoundedCornerShape(10.dp)
            ) {
                Text("+ Add")
            }
        }

        Spacer(modifier = Modifier.height(12.dp))

        LazyColumn(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            items(filtered) { cust ->
                val custJobs = jobs.filter { it.customerId == cust.id }
                val balance = custJobs.sumOf { it.balanceAmount }
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    shape = RoundedCornerShape(10.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth().padding(14.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column {
                            Text(cust.name, fontWeight = FontWeight.Bold, fontSize = 14.sp)
                            Text("📍 ${cust.village} • 📞 ${cust.phone}", fontSize = 11.sp, color = Color.Gray)
                            Text("${custJobs.size} Jobs completed", fontSize = 11.sp, color = Color(0xFF15803D))
                        }
                        Column(horizontalAlignment = Alignment.End) {
                            Text(
                                text = if (balance > 0) "Due: ${formatCurrency(balance)}" else "₹0 (Clear)",
                                fontWeight = FontWeight.Bold,
                                color = if (balance > 0) Color(0xFFDC2626) else Color(0xFF15803D),
                                fontSize = 13.sp
                            )
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun AddWorkTab(
    customers: List<Customer>,
    onJobAdded: (WorkJob, Double, String) -> Unit
) {
    var selectedCustId by remember { mutableStateOf(customers.firstOrNull()?.id ?: "") }
    var location by remember { mutableStateOf("") }
    var workType by remember { mutableStateOf("Cultivation") }
    var startTime by remember { mutableStateOf("08:00") }
    var endTime by remember { mutableStateOf("12:00") }
    var duration by remember { mutableStateOf("4.0") }
    var baseCharge by remember { mutableStateOf("2800") }
    var extraCharge by remember { mutableStateOf("0") }
    var discount by remember { mutableStateOf("0") }
    var initialPaid by remember { mutableStateOf("0") }
    var paymentMethod by remember { mutableStateOf("Cash") }

    val base = baseCharge.toDoubleOrNull() ?: 0.0
    val extra = extraCharge.toDoubleOrNull() ?: 0.0
    val disc = discount.toDoubleOrNull() ?: 0.0
    val finalAmount = maxOf(0.0, (base + extra) - disc)

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(14.dp)
    ) {
        Card(
            modifier = Modifier.fillMaxWidth(),
            colors = CardDefaults.cardColors(containerColor = Color.White),
            shape = RoundedCornerShape(14.dp)
        ) {
            Column(modifier = Modifier.padding(16.dp)) {
                Text(stringResource(R.string.save_work), fontWeight = FontWeight.Bold, fontSize = 16.sp)
                Spacer(modifier = Modifier.height(12.dp))

                Text("Select Farmer:", fontSize = 12.sp, color = Color.Gray)
                if (customers.isNotEmpty()) {
                    Row(modifier = Modifier.fillMaxWidth()) {
                        customers.take(3).forEach { c ->
                            FilterChip(
                                selected = selectedCustId == c.id,
                                onClick = { selectedCustId = c.id },
                                label = { Text(c.name, fontSize = 11.sp) },
                                modifier = Modifier.padding(end = 4.dp)
                            )
                        }
                    }
                }

                Spacer(modifier = Modifier.height(8.dp))

                OutlinedTextField(
                    value = location,
                    onValueChange = { location = it },
                    label = { Text(stringResource(R.string.field_location)) },
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(10.dp)
                )

                Spacer(modifier = Modifier.height(8.dp))

                Text("Work Type:", fontSize = 12.sp, color = Color.Gray)
                val types = listOf("Cultivation", "Ploughing", "Rotavator", "Trolley Work")
                Row(modifier = Modifier.fillMaxWidth()) {
                    types.forEach { t ->
                        FilterChip(
                            selected = workType == t,
                            onClick = { workType = t },
                            label = { Text(t, fontSize = 10.sp) },
                            modifier = Modifier.padding(end = 4.dp)
                        )
                    }
                }

                Spacer(modifier = Modifier.height(8.dp))

                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    OutlinedTextField(
                        value = startTime,
                        onValueChange = { startTime = it },
                        label = { Text("Start") },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(10.dp)
                    )
                    OutlinedTextField(
                        value = endTime,
                        onValueChange = { endTime = it },
                        label = { Text("End") },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(10.dp)
                    )
                    OutlinedTextField(
                        value = duration,
                        onValueChange = { duration = it },
                        label = { Text("Hours") },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(10.dp)
                    )
                }

                Spacer(modifier = Modifier.height(10.dp))

                OutlinedTextField(
                    value = baseCharge,
                    onValueChange = { baseCharge = it },
                    label = { Text(stringResource(R.string.agreed_amount)) },
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(10.dp)
                )

                Spacer(modifier = Modifier.height(8.dp))

                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    OutlinedTextField(
                        value = extraCharge,
                        onValueChange = { extraCharge = it },
                        label = { Text("Extra (₹)") },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(10.dp)
                    )
                    OutlinedTextField(
                        value = discount,
                        onValueChange = { discount = it },
                        label = { Text("Discount (₹)") },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(10.dp)
                    )
                }

                Spacer(modifier = Modifier.height(10.dp))

                Text(
                    text = "Final Total: ₹${finalAmount.toLong()}",
                    fontWeight = FontWeight.ExtraBold,
                    fontSize = 18.sp,
                    color = Color(0xFF15803D)
                )

                Spacer(modifier = Modifier.height(10.dp))

                OutlinedTextField(
                    value = initialPaid,
                    onValueChange = { initialPaid = it },
                    label = { Text("Payment Collected Now (₹)") },
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(10.dp)
                )

                Spacer(modifier = Modifier.height(14.dp))

                Button(
                    onClick = {
                        val cust = customers.find { it.id == selectedCustId } ?: customers.firstOrNull()
                        val custName = cust?.name ?: "Customer"
                        val custVill = cust?.village ?: "Village"
                        val paid = initialPaid.toDoubleOrNull() ?: 0.0
                        val bal = maxOf(0.0, finalAmount - paid)
                        val status = if (paid >= finalAmount && finalAmount > 0) "Paid" else if (paid > 0) "Partially Paid" else "Pending"
                        val jobId = "JOB-${(1000..9999).random()}"

                        val job = WorkJob(
                            id = jobId,
                            customerId = selectedCustId,
                            customerName = custName,
                            village = custVill,
                            location = if (location.isNotBlank()) location else "Field",
                            date = "2026-11-13",
                            workType = workType,
                            startTime = startTime,
                            endTime = endTime,
                            durationHours = duration.toDoubleOrNull() ?: 4.0,
                            description = "",
                            baseCharge = base,
                            extraCharge = extra,
                            discount = disc,
                            finalAmount = finalAmount,
                            paidAmount = paid,
                            balanceAmount = bal,
                            status = status
                        )
                        onJobAdded(job, paid, paymentMethod)
                    },
                    modifier = Modifier.fillMaxWidth(),
                    colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF1B5E20)),
                    shape = RoundedCornerShape(10.dp)
                ) {
                    Text("Save Tractor Work")
                }
            }
        }
    }
}

@Composable
fun PaymentsTab(
    payments: List<Payment>,
    formatCurrency: (Double) -> String,
    onSelectPayment: (Payment) -> Unit
) {
    Column(modifier = Modifier.fillMaxSize().padding(14.dp)) {
        Text("Payment Transactions", fontWeight = FontWeight.Bold, fontSize = 16.sp)
        Spacer(modifier = Modifier.height(10.dp))

        LazyColumn(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            items(payments) { p ->
                Card(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { onSelectPayment(p) },
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    shape = RoundedCornerShape(10.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth().padding(14.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column {
                            Text(p.customerName, fontWeight = FontWeight.Bold, fontSize = 14.sp)
                            Text("${p.receiptNo} • ${p.date} • ${p.method}", fontSize = 11.sp, color = Color.Gray)
                            Text(p.workType, fontSize = 11.sp, color = Color(0xFF1B5E20))
                        }
                        Column(horizontalAlignment = Alignment.End) {
                            Text(
                                text = "+ ${formatCurrency(p.amount)}",
                                fontWeight = FontWeight.ExtraBold,
                                color = Color(0xFF15803D),
                                fontSize = 15.sp
                            )
                            Text("Bal: ${formatCurrency(p.remainingBalance)}", fontSize = 11.sp, color = Color.Gray)
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun ReportsTab(
    jobs: List<WorkJob>,
    stats: DashboardStats,
    expenses: List<Expense>,
    formatCurrency: (Double) -> String
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(14.dp)
    ) {
        Card(
            modifier = Modifier.fillMaxWidth(),
            colors = CardDefaults.cardColors(containerColor = Color.White),
            shape = RoundedCornerShape(14.dp)
        ) {
            Column(modifier = Modifier.padding(14.dp)) {
                Text("Summary Report", fontWeight = FontWeight.Bold, fontSize = 15.sp)
                Spacer(modifier = Modifier.height(8.dp))
                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                    Text("Total Billings:", fontSize = 13.sp)
                    Text(formatCurrency(stats.totalEarnings), fontWeight = FontWeight.Bold)
                }
                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                    Text("Total Cash Received:", fontSize = 13.sp)
                    Text(formatCurrency(stats.totalReceived), fontWeight = FontWeight.Bold, color = Color(0xFF15803D))
                }
                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                    Text("Total Pending Due:", fontSize = 13.sp)
                    Text(formatCurrency(stats.totalPending), fontWeight = FontWeight.Bold, color = Color(0xFFDC2626))
                }
                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                    Text("Total Expenses:", fontSize = 13.sp)
                    Text(formatCurrency(stats.totalExpenses), fontWeight = FontWeight.Bold, color = Color(0xFFB45309))
                }
                Divider(modifier = Modifier.padding(vertical = 8.dp))
                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                    Text("Net Cash Balance:", fontWeight = FontWeight.Bold, fontSize = 14.sp)
                    Text(formatCurrency(stats.netProfit), fontWeight = FontWeight.ExtraBold, fontSize = 16.sp, color = Color(0xFF15803D))
                }
            }
        }

        Spacer(modifier = Modifier.height(14.dp))

        Text("Daily Work Register", fontWeight = FontWeight.Bold, fontSize = 15.sp)
        Spacer(modifier = Modifier.height(8.dp))

        jobs.forEach { j ->
            Card(
                modifier = Modifier.fillMaxWidth().padding(bottom = 8.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                shape = RoundedCornerShape(10.dp)
            ) {
                Column(modifier = Modifier.padding(12.dp)) {
                    Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                        Text("${j.customerName} (${j.village})", fontWeight = FontWeight.Bold, fontSize = 13.sp)
                        Text(formatCurrency(j.finalAmount), fontWeight = FontWeight.Bold)
                    }
                    Text("📅 ${j.date} • ⏱ ${j.durationHours} hrs • 🚜 ${j.workType}", fontSize = 11.sp, color = Color.Gray)
                    Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                        Text("Paid: ${formatCurrency(j.paidAmount)} | Due: ${formatCurrency(j.balanceAmount)}", fontSize = 11.sp)
                        Text(j.status, fontWeight = FontWeight.Bold, fontSize = 11.sp, color = if (j.status == "Paid") Color(0xFF15803D) else Color(0xFFDC2626))
                    }
                }
            }
        }
    }
}

@Composable
fun AddCustomerDialog(
    onDismiss: () -> Unit,
    onConfirm: (String, String, String, String) -> Unit
) {
    var name by remember { mutableStateOf("") }
    var phone by remember { mutableStateOf("") }
    var village by remember { mutableStateOf("") }
    var loc by remember { mutableStateOf("") }

    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text("Add New Farmer") },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                OutlinedTextField(value = name, onValueChange = { name = it }, label = { Text("Full Name *") })
                OutlinedTextField(value = phone, onValueChange = { phone = it }, label = { Text("Mobile *") })
                OutlinedTextField(value = village, onValueChange = { village = it }, label = { Text("Village *") })
                OutlinedTextField(value = loc, onValueChange = { loc = it }, label = { Text("Field Location") })
            }
        },
        confirmButton = {
            Button(
                onClick = { if (name.isNotBlank() && phone.isNotBlank()) onConfirm(name, phone, village, loc) },
                colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF1B5E20))
            ) { Text("Save") }
        },
        dismissButton = {
            TextButton(onClick = onDismiss) { Text("Cancel") }
        }
    )
}

@Composable
fun AddExpenseDialog(
    onDismiss: () -> Unit,
    onConfirm: (String, Double, String) -> Unit
) {
    var category by remember { mutableStateOf("Diesel") }
    var amount by remember { mutableStateOf("") }
    var desc by remember { mutableStateOf("") }

    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text("Record Expense") },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                OutlinedTextField(value = category, onValueChange = { category = it }, label = { Text("Category (Diesel, Oil, etc.)") })
                OutlinedTextField(value = amount, onValueChange = { amount = it }, label = { Text("Amount (₹) *") })
                OutlinedTextField(value = desc, onValueChange = { desc = it }, label = { Text("Notes / Details") })
            }
        },
        confirmButton = {
            Button(
                onClick = {
                    val amt = amount.toDoubleOrNull() ?: 0.0
                    if (amt > 0) onConfirm(category, amt, desc)
                },
                colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF1B5E20))
            ) { Text("Save Expense") }
        },
        dismissButton = {
            TextButton(onClick = onDismiss) { Text("Cancel") }
        }
    )
}

@Composable
fun ReceiptDialog(
    payment: Payment,
    owner: OwnerProfile,
    formatCurrency: (Double) -> String,
    onDismiss: () -> Unit
) {
    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text("Payment Receipt", fontWeight = FontWeight.Bold) },
        text = {
            Card(
                colors = CardDefaults.cardColors(containerColor = Color(0xFFFFFDF5)),
                shape = RoundedCornerShape(8.dp)
            ) {
                Column(modifier = Modifier.padding(12.dp)) {
                    Text(owner.businessName, fontWeight = FontWeight.Bold, fontSize = 14.sp, color = Color(0xFF1B5E20))
                    Text("${owner.name} • ${owner.tractorNo}", fontSize = 11.sp, color = Color.Gray)
                    Divider(modifier = Modifier.padding(vertical = 6.dp))
                    Text("Receipt No: ${payment.receiptNo}", fontWeight = FontWeight.SemiBold, fontSize = 12.sp)
                    Text("Date: ${payment.date}", fontSize = 11.sp)
                    Text("Customer: ${payment.customerName} (${payment.village})", fontSize = 12.sp)
                    Text("Work: ${payment.workType} (${payment.durationHours} hrs)", fontSize = 12.sp)
                    Divider(modifier = Modifier.padding(vertical = 6.dp))
                    Text("Total Job Bill: ${formatCurrency(payment.totalJobAmount)}", fontSize = 12.sp)
                    Text("Current Payment: ${formatCurrency(payment.amount)} (${payment.method})", fontWeight = FontWeight.Bold, color = Color(0xFF15803D))
                    Text("Remaining Due: ${formatCurrency(payment.remainingBalance)}", fontWeight = FontWeight.Bold, color = Color(0xFFDC2626))
                }
            }
        },
        confirmButton = {
            Button(onClick = onDismiss, colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF1B5E20))) {
                Text("Close")
            }
        }
    )
}
