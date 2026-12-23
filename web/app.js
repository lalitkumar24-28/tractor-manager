// Smart Tractor Manager - Core Application Logic
// Supports English & Odia (ଓଡ଼ିଆ)

const I18N = {
  en: {
    appName: "Smart Tractor Manager",
    ownerLoginSubtitle: "Single Owner Agricultural Dashboard",
    enterPin: "Enter Owner Security PIN",
    unlock: "Login to Dashboard",
    forgotPin: "Forgot PIN?",
    apkBannerTitle: "📱 Android APK Ready",
    apkBannerDesc: "Download & install on your Android device",
    downloadApk: "Download APK",
    totalEarnings: "Total Earnings",
    jobsCompleted: "Jobs",
    paymentsReceived: "Cash Received",
    inHandOrBank: "In-hand / UPI",
    pendingBalance: "Pending Due",
    pendingCollect: "To Collect",
    netProfit: "Net Profit",
    afterExp: "After Expenses:",
    todayJobs: "Today's Jobs",
    totalHours: "Total Work Hours",
    totalFarmers: "Farmers / Clients",
    quickActions: "Quick Actions",
    addWork: "Add Work",
    addCustomer: "Add Farmer",
    receivePayment: "Get Payment",
    addExpense: "Expense",
    pendingReminders: "Pending Dues & Reminders",
    searchFarmerHubTitle: "Search Farmer & Operations",
    todayWorkTitle: "Today's Tractor Work",
    viewAll: "View All",
    selectFarmer: "Select Farmer / Customer",
    searchFarmerPlaceholder: "Search farmer by name, village, mobile...",
    chooseCustomer: "-- Select Customer --",
    village: "Village Name",
    fieldLocation: "Field / Land Location",
    workDate: "Date of Work",
    workType: "Type of Work",
    durationSectionTitle: "Working Duration & Timings",
    startTime: "Start Time",
    endTime: "End Time",
    calculatedHours: "Total Work Time (Hours & Minutes)",
    hoursUnit: "Hours",
    minutesUnit: "Minutes",
    manualOverrideNotice: "(You can manually adjust)",
    workDescription: "Work Description / Notes (Optional)",
    pricingTitle: "Custom Agreed Amount & Charges",
    feePerMinute: "Fee per Minute (₹ / min)",
    agreedAmount: "Agreed Work Charge (₹)",
    extraCharges: "Additional Charges (₹)",
    discount: "Discount (₹)",
    finalAmount: "Final Bill Amount:",
    initialPayment: "Payment Collected Now (Optional)",
    saveJobRecord: "Save Tractor Work Record",
    reportPeriod: "Select Period:",
    exportPdf: "Print / PDF",
    exportExcel: "Export Excel",
    dailyRegister: "Daily Work Register",
    analyticsTab: "Analytics & Summary",
    customerEarnings: "Top Farmers / Clients",
    villageWise: "Village-wise Work Distribution",
    workTypeWise: "Work Category Earnings",
    ownerProfile: "Tractor & Owner Details",
    ownerName: "Owner Name",
    mobileNumber: "Mobile Number",
    tractorNo: "Tractor Reg. No.",
    businessName: "Farm / Business Name",
    saveSettings: "Save Profile",
    securityPin: "Change Security PIN",
    currentPin: "Current PIN",
    newPin: "New 4-digit PIN",
    updatePin: "Update PIN",
    backupTitle: "Offline Backup & Restore",
    backupDesc: "Save a backup file to your phone storage to secure your farmer balances, jobs, and payment receipts.",
    exportBackup: "Backup Data",
    restoreBackup: "Restore Data",
    logout: "Lock App / Logout",
    navHome: "Home",
    navCustomers: "Customers",
    navAddWork: "Add Work",
    navPayments: "Payments",
    navReports: "Reports",
    addCustomerTitle: "Add New Customer",
    customerFullName: "Customer Full Name",
    villageName: "Village Name",
    address: "Address (Optional)",
    notes: "Optional Notes",
    cancel: "Cancel",
    save: "Save Customer",
    totalBilled: "Total Billed",
    totalPaid: "Total Paid",
    balanceDue: "Balance Due",
    workHistory: "Job History",
    addJob: "Add Job",
    delete: "Delete",
    edit: "Edit",
    close: "Close",
    collectPaymentTitle: "Receive Payment",
    selectWorkJob: "Select Tractor Job / Pending Bill",
    customer: "Farmer:",
    totalJobAmount: "Total Job Amount:",
    alreadyPaid: "Already Paid:",
    remainingBalance: "Remaining Balance:",
    amountReceived: "Amount Received (₹)",
    paymentDate: "Payment Date",
    paymentMethod: "Payment Method",
    confirmPayment: "Confirm & Print Receipt",
    paymentReceipt: "Payment Receipt",
    done: "Done",
    addExpenseTitle: "Record Business Expense",
    expenseCategory: "Expense Category",
    amount: "Amount (₹)",
    date: "Date",
    description: "Expense Details / Notes",
    saveExpense: "Save Expense",
    paid: "Paid",
    partiallyPaid: "Partially Paid",
    pending: "Pending"
  },
  or: {
    appName: "ସ୍ମାର୍ଟ ଟ୍ରାକ୍ଟର ମ୍ୟାନେଜର",
    ownerLoginSubtitle: "ଏକକ ମାଲିକ କୃଷି ହିସାବ ଡ୍ୟାସବୋର୍ଡ",
    enterPin: "ମାଲିକ ସୁରକ୍ଷା ପିନ୍ (PIN) ଦିଅନ୍ତୁ",
    unlock: "ଡ୍ୟାସବୋର୍ଡ ଖୋଲନ୍ତୁ",
    forgotPin: "ପିନ୍ ଭୁଲିଗଲେ କି?",
    apkBannerTitle: "📱 ଆଣ୍ଡ୍ରଏଡ୍ APK ପ୍ରସ୍ତୁତ ଅଛି",
    apkBannerDesc: "ମୋବାଇଲ୍ ରେ ଡାଉନଲୋଡ୍ କରି ଇନଷ୍ଟଲ୍ କରନ୍ତୁ",
    downloadApk: "APK ଡାଉନଲୋଡ୍",
    totalEarnings: "ମୋଟ ଆୟ (ବିଲ୍)",
    jobsCompleted: "ମୋଟ କାମ",
    paymentsReceived: "ନଗଦ ଆଦାୟ ହୋଇଛି",
    inHandOrBank: "ହାତରେ / ବ୍ୟାଙ୍କରେ",
    pendingBalance: "ବାକି ଟଙ୍କା",
    pendingCollect: "ଆଦାୟ ବାକି",
    netProfit: "ଶୁଦ୍ଧ ଲାଭ",
    afterExp: "ଖର୍ଚ୍ଚ ବାଦ:",
    todayJobs: "ଆଜିର କାମ",
    totalHours: "ମୋଟ କାମ ଘଣ୍ଟା",
    totalFarmers: "ମୋଟ ଚାଷୀ / ଗ୍ରାହକ",
    quickActions: "ଶୀଘ୍ର କାର୍ଯ୍ୟ",
    addWork: "ନୂଆ କାମ",
    addCustomer: "ନୂଆ ଚାଷୀ",
    receivePayment: "ଟଙ୍କା ଆଦାୟ",
    addExpense: "ଖର୍ଚ୍ଚ ଲେଖନ୍ତୁ",
    pendingReminders: "ବାକି ଟଙ୍କା ଓ ଚେତାବନୀ",
    searchFarmerHubTitle: "ଚାଷୀ ଖୋଜନ୍ତୁ ଓ ସମସ୍ତ କାର୍ଯ୍ୟ କରନ୍ତୁ",
    todayWorkTitle: "ଆଜିର ଟ୍ରାକ୍ଟର କାମ",
    viewAll: "ସବୁ ଦେଖନ୍ତୁ",
    selectFarmer: "ଚାଷୀ ବାଛନ୍ତୁ",
    searchFarmerPlaceholder: "ନାମ, ଗାଁ କିମ୍ବା ମୋବାଇଲ୍ ନମ୍ବରରେ ଖୋଜନ୍ତୁ...",
    chooseCustomer: "-- ଗ୍ରାହକ ଚୟନ କରନ୍ତୁ --",
    village: "ଗାଁ ନାମ",
    fieldLocation: "ଜମିର ଅବସ୍ଥିତି",
    workDate: "କାମ ତାରିଖ",
    workType: "କାମର ପ୍ରକାର",
    durationSectionTitle: "କାମ ସମୟ ଓ ଅବଧି",
    startTime: "ଆରମ୍ଭ ସମୟ",
    endTime: "ଶେଷ ସମୟ",
    calculatedHours: "ମୋଟ କାମ ସମୟ (ଘଣ୍ଟା ଓ ମିନିଟ୍)",
    hoursUnit: "ଘଣ୍ଟା",
    minutesUnit: "ମିନିଟ୍",
    manualOverrideNotice: "(ଆପଣ ନିଜେ ବଦଳାଇ ପାରିବେ)",
    workDescription: "କାମ ବିବରଣୀ (ଐଚ୍ଛିକ)",
    pricingTitle: "ଚୁକ୍ତି ହୋଇଥିବା ଟଙ୍କା ଓ ହିସାବ",
    feePerMinute: "ମିନିଟ୍ ପ୍ରତି ଭଡ଼ା (₹ / ମିନିଟ୍)",
    agreedAmount: "ଚୁକ୍ତି ମୂଲ୍ୟ (₹)",
    extraCharges: "ଅତିରିକ୍ତ ଖର୍ଚ୍ଚ (₹)",
    discount: "ରିହାତି / ଡିସକାଉଣ୍ଟ (₹)",
    finalAmount: "ମୋଟ ବିଲ୍ ଟଙ୍କା:",
    initialPayment: "ବର୍ତ୍ତମାନ ପାଇଥିବା ଟଙ୍କା (ଅଗ୍ରୀମ)",
    saveJobRecord: "ଟ୍ରାକ୍ଟର କାମ ସେଭ୍ କରନ୍ତୁ",
    reportPeriod: "ସମୟ ବାଛନ୍ତୁ:",
    exportPdf: "ପ୍ରିଣ୍ଟ / PDF",
    exportExcel: "ଏକ୍ସେଲ (Excel) ଡାଉନଲୋଡ୍",
    dailyRegister: "ଦୈନିକ କାମ ଖାତା (ରେଜିଷ୍ଟର)",
    analyticsTab: "ଆୟ ଓ ବିଶ୍ଳେଷଣ",
    customerEarnings: "ପ୍ରମୁଖ ଚାଷୀଙ୍କ ତାଲିକା",
    villageWise: "ଗ୍ରାମ ଅନୁସାରେ କାମ",
    workTypeWise: "କାମ ପ୍ରକାର ଅନୁସାରେ ଆୟ",
    ownerProfile: "ମାଲିକ ଓ ଟ୍ରାକ୍ଟର ବିବରଣୀ",
    ownerName: "ମାଲିକଙ୍କ ନାମ",
    mobileNumber: "ମୋବାଇଲ୍ ନମ୍ବର",
    tractorNo: "ଟ୍ରାକ୍ଟର ନମ୍ବର",
    businessName: "ଫାର୍ମ / ବ୍ୟବସାୟ ନାମ",
    saveSettings: "ସେଭ୍ କରନ୍ତୁ",
    securityPin: "ସୁରକ୍ଷା ପିନ୍ (PIN) ବଦଳାନ୍ତୁ",
    currentPin: "ପୁରୁଣା ପିନ୍",
    newPin: "ନୂଆ ୪-ଅଙ୍କ ପିନ୍",
    updatePin: "ପିନ୍ ବଦଳାନ୍ତୁ",
    backupTitle: "ଅଫଲାଇନ୍ ବ୍ୟାକଅପ୍ ଓ ରିଷ୍ଟୋର",
    backupDesc: "ଆପଣଙ୍କର ସମସ୍ତ ହିସାବ ନିରାପଦ ରଖିବାକୁ ଫୋନରେ ବ୍ୟାକଅପ୍ ଫାଇଲ୍ ସାଇତି ରଖନ୍ତୁ।",
    exportBackup: "ବ୍ୟାକଅପ୍ ନିଅନ୍ତୁ",
    restoreBackup: "ବ୍ୟାକଅପ୍ ଫେରାନ୍ତୁ",
    logout: "ଆପ୍ ଲକ୍ କରନ୍ତୁ",
    navHome: "ମୁଖ୍ୟ ପୃଷ୍ଠା",
    navCustomers: "ଚାଷୀ",
    navAddWork: "ନୂଆ କାମ",
    navPayments: "ଟଙ୍କା ଆଦାୟ",
    navReports: "ରିପୋର୍ଟ",
    addCustomerTitle: "ନୂଆ ଚାଷୀ ଯୋଡନ୍ତୁ",
    customerFullName: "ଚାଷୀଙ୍କ ସମ୍ପୂର୍ଣ୍ଣ ନାମ",
    villageName: "ଗାଁ ନାମ",
    address: "ଠିକଣା (ଐଚ୍ଛିକ)",
    notes: "ଟିପ୍ପଣୀ",
    cancel: "ବାତିଲ",
    save: "ସେଭ୍ କରନ୍ତୁ",
    totalBilled: "ମୋଟ ବିଲ୍",
    totalPaid: "ମୋଟ ପୈଠ",
    balanceDue: "ବାକି ଟଙ୍କା",
    workHistory: "କାମର ଇତିହାସ",
    addJob: "କାମ ଯୋଡନ୍ତୁ",
    delete: "ଡିଲିଟ୍",
    edit: "ଏଡିଟ୍",
    close: "ବନ୍ଦ କରନ୍ତୁ",
    collectPaymentTitle: "ଟଙ୍କା ଗ୍ରହଣ କରନ୍ତୁ",
    selectWorkJob: "ବାକି ଥିବା କାମ ବାଛନ୍ତୁ",
    customer: "ଚାଷୀ:",
    totalJobAmount: "ମୋଟ କାମ ଟଙ୍କା:",
    alreadyPaid: "ପୂର୍ବରୁ ପୈଠ:",
    remainingBalance: "ବାକି ଟଙ୍କା:",
    amountReceived: "ଆଦାୟ ଟଙ୍କା (₹)",
    paymentDate: "ଆଦାୟ ତାରିଖ",
    paymentMethod: "ପେମେଣ୍ଟ ମାଧ୍ୟମ",
    confirmPayment: "ନିଶ୍ଚିତ କରନ୍ତୁ ଓ ରସିଦ୍ ଦେଖନ୍ତୁ",
    paymentReceipt: "ଟଙ୍କା ଆଦାୟ ରସିଦ୍",
    done: "ସମାପ୍ତ",
    addExpenseTitle: "ବ୍ୟବସାୟ ଖର୍ଚ୍ଚ ଲେଖନ୍ତୁ",
    expenseCategory: "ଖର୍ଚ୍ଚର ପ୍ରକାର",
    amount: "ଟଙ୍କା (₹)",
    date: "ତାରିଖ",
    description: "ବିବରଣୀ",
    saveExpense: "ଖର୍ଚ୍ଚ ସେଭ୍ କରନ୍ତୁ",
    paid: "ସମ୍ପୂର୍ଣ୍ଣ ପୈଠ",
    partiallyPaid: "ଆଂଶିକ ପୈଠ",
    pending: "ବାକି ଅଛି"
  }
};

// Seed Initial Mock Data if empty
function initializeDatabase() {
  if (!localStorage.getItem("stm_owner")) {
    const defaultOwner = {
      name: "Lalit Kumar",
      phone: "9876543210",
      tractorNo: "OD-02-AT-5678",
      businessName: "Lalit Agro Tractor Services",
      pin: "1234",
      language: "en"
    };
    localStorage.setItem("stm_owner", JSON.stringify(defaultOwner));
  }

  if (!localStorage.getItem("stm_customers")) {
    const seedCustomers = [
      {
        id: "CUST-001",
        name: "Ramesh Chandra",
        phone: "9861012345",
        village: "Badakushasthali",
        location: "East Canal Plot #4",
        address: "Badakushasthali, Ganjam",
        notes: "Regular client for Cultivation & Rotavator",
        createdAt: "2026-11-01"
      },
      {
        id: "CUST-002",
        name: "Bijay Mohanty",
        phone: "9437198765",
        village: "Khandagiri Patana",
        location: "Riverbank field",
        address: "Near High School",
        notes: "Prompt UPI payer",
        createdAt: "2026-11-05"
      },
      {
        id: "CUST-003",
        name: "Santosh Nayak",
        phone: "7008123456",
        village: "Badakushasthali",
        location: "Hillside plot",
        address: "Main road",
        notes: "Trolley & Transportation work",
        createdAt: "2026-11-10"
      }
    ];
    localStorage.setItem("stm_customers", JSON.stringify(seedCustomers));
  }

  if (!localStorage.getItem("stm_jobs")) {
    const today = new Date().toISOString().split('T')[0];
    const seedJobs = [
      {
        id: "JOB-1001",
        customerId: "CUST-001",
        customerName: "Ramesh Chandra",
        village: "Badakushasthali",
        location: "East Canal Plot #4",
        date: today,
        workType: "Cultivation",
        startTime: "08:00",
        endTime: "12:00",
        durationHours: 4.0,
        description: "4-acre paddy field cultivation",
        baseCharge: 2800,
        extraCharge: 0,
        discount: 0,
        finalAmount: 2800,
        paidAmount: 1500,
        balanceAmount: 1300,
        status: "Partially Paid"
      },
      {
        id: "JOB-1002",
        customerId: "CUST-002",
        customerName: "Bijay Mohanty",
        village: "Khandagiri Patana",
        location: "Riverbank field",
        date: today,
        workType: "Rotavator",
        startTime: "13:00",
        endTime: "16:30",
        durationHours: 3.5,
        description: "Rotavator soil preparation",
        baseCharge: 3200,
        extraCharge: 0,
        discount: 200,
        finalAmount: 3000,
        paidAmount: 3000,
        balanceAmount: 0,
        status: "Paid"
      },
      {
        id: "JOB-1003",
        customerId: "CUST-003",
        customerName: "Santosh Nayak",
        village: "Badakushasthali",
        location: "Hillside plot",
        date: "2026-11-11",
        workType: "Trolley Work",
        startTime: "09:00",
        endTime: "13:00",
        durationHours: 4.0,
        description: "Bricks and sand transport",
        baseCharge: 2500,
        extraCharge: 300,
        discount: 0,
        finalAmount: 2800,
        paidAmount: 0,
        balanceAmount: 2800,
        status: "Pending"
      }
    ];
    localStorage.setItem("stm_jobs", JSON.stringify(seedJobs));
  }

  if (!localStorage.getItem("stm_payments")) {
    const today = new Date().toISOString().split('T')[0];
    const seedPayments = [
      {
        receiptNo: "RCP-20261113-1001",
        jobId: "JOB-1001",
        customerId: "CUST-001",
        customerName: "Ramesh Chandra",
        village: "Badakushasthali",
        workType: "Cultivation",
        workDate: today,
        durationHours: 4.0,
        totalJobAmount: 2800,
        priorPaid: 0,
        amount: 1500,
        remainingBalance: 1300,
        method: "UPI",
        date: today,
        notes: "PhonePe transfer advance"
      },
      {
        receiptNo: "RCP-20261113-1002",
        jobId: "JOB-1002",
        customerId: "CUST-002",
        customerName: "Bijay Mohanty",
        village: "Khandagiri Patana",
        workType: "Rotavator",
        workDate: today,
        durationHours: 3.5,
        totalJobAmount: 3000,
        priorPaid: 0,
        amount: 3000,
        remainingBalance: 0,
        method: "Cash",
        date: today,
        notes: "Full payment in cash after work"
      }
    ];
    localStorage.setItem("stm_payments", JSON.stringify(seedPayments));
  }

  if (!localStorage.getItem("stm_expenses")) {
    const today = new Date().toISOString().split('T')[0];
    const seedExpenses = [
      {
        id: "EXP-501",
        category: "Diesel",
        amount: 1400,
        date: today,
        description: "15 Litres diesel at Bharat Petroleum"
      },
      {
        id: "EXP-502",
        category: "Engine Oil",
        amount: 600,
        date: "2026-11-10",
        description: "Mobil oil top-up"
      }
    ];
    localStorage.setItem("stm_expenses", JSON.stringify(seedExpenses));
  }
}

// Data Store Accessors
function getOwner() { return JSON.parse(localStorage.getItem("stm_owner") || "{}"); }
function saveOwner(data) { localStorage.setItem("stm_owner", JSON.stringify(data)); }
function getCustomers() { return JSON.parse(localStorage.getItem("stm_customers") || "[]"); }
function saveCustomers(data) { localStorage.setItem("stm_customers", JSON.stringify(data)); }
function getJobs() { return JSON.parse(localStorage.getItem("stm_jobs") || "[]"); }
function saveJobs(data) { localStorage.setItem("stm_jobs", JSON.stringify(data)); }
function getPayments() { return JSON.parse(localStorage.getItem("stm_payments") || "[]"); }
function savePayments(data) { localStorage.setItem("stm_payments", JSON.stringify(data)); }
function getExpenses() { return JSON.parse(localStorage.getItem("stm_expenses") || "[]"); }
function saveExpenses(data) { localStorage.setItem("stm_expenses", JSON.stringify(data)); }

// State
let currentLang = "en";
let isAuthenticated = false;
let currentViewingCustomerId = null;
let homeSelectedCustomerId = null;

// App Initialization
document.addEventListener("DOMContentLoaded", () => {
  initializeDatabase();
  const owner = getOwner();
  currentLang = owner.language || "en";
  applyTranslations();

  // Set default dates to today
  const today = new Date().toISOString().split('T')[0];
  const dateInputs = document.querySelectorAll('input[type="date"]');
  dateInputs.forEach(input => { if (!input.value) input.value = today; });

  // Setup UI Events
  setupNavigation();
  setupLanguageToggle();
  setupAuth();
  setupHomeFarmerSearch();
  setupWorkCalculations();
  setupCustomerManagement();
  setupWorkRecording();
  setupPaymentsManagement();
  setupExpenses();
  setupReports();
  setupSettingsAndBackup();
  setupFrameToggle();

  // Refresh Views
  renderDashboard();
  renderCustomers();
  renderPayments();
  renderWorkRegister();
  populateCustomerSelect();

  // Check backend APK status
  checkApkStatus();
});

// Check if APK is ready on backend
async function checkApkStatus() {
  try {
    const res = await fetch("/api/status");
    if (res.ok) {
      const data = await res.json();
      const apkBtn = document.getElementById("btnDownloadApk");
      if (apkBtn && data.apk_debug_ready) {
        apkBtn.innerHTML = `<i class="fa-solid fa-download"></i> Download APK (${(data.apk_debug_size / (1024*1024)).toFixed(1)} MB)`;
        apkBtn.classList.remove("btn-outline");
        apkBtn.classList.add("btn-accent");
      }
    }
  } catch (e) {
    console.log("Status check:", e);
  }
}

// Translations and Localization
function applyTranslations() {
  const t = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) {
      el.textContent = t[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (t[key]) {
      el.setAttribute("placeholder", t[key]);
    }
  });

  if (typeof updateDurationSummary === "function") {
    updateDurationSummary();
    updatePerMinutePreview();
  }

  const owner = getOwner();
  document.getElementById("txtAppTitle").textContent = t.appName;
  document.getElementById("txtOwnerGreeting").textContent = `Owner: ${owner.name || "Lalit Kumar"} • ${owner.tractorNo || "OD-02-AT-5678"}`;
  document.getElementById("lblLangBtn").textContent = currentLang === "en" ? "ଓଡ଼ିଆ" : "English";
}

function setupLanguageToggle() {
  document.getElementById("btnToggleLang").addEventListener("click", () => {
    currentLang = currentLang === "en" ? "or" : "en";
    const owner = getOwner();
    owner.language = currentLang;
    saveOwner(owner);
    applyTranslations();
    renderDashboard();
    renderCustomers();
    renderPayments();
    renderWorkRegister();
  });
}

function setupFrameToggle() {
  document.getElementById("btnToggleFrame").addEventListener("click", () => {
    const container = document.getElementById("deviceContainer");
    container.classList.toggle("fullscreen");
  });
}

// Navigation
function setupNavigation() {
  const navItems = document.querySelectorAll(".nav-item");
  navItems.forEach(item => {
    item.addEventListener("click", () => {
      const targetScreen = item.getAttribute("data-screen");
      switchScreen(targetScreen);
    });
  });

  document.getElementById("btnSettingsHeader").addEventListener("click", () => {
    switchScreen("screenSettings");
  });

  document.getElementById("btnQuickAddWork").addEventListener("click", () => switchScreen("screenAddWork"));
  document.getElementById("btnQuickAddCust").addEventListener("click", () => {
    switchScreen("screenCustomers");
    openCustomerModal();
  });
  document.getElementById("btnQuickPayment").addEventListener("click", () => {
    switchScreen("screenPayments");
    openReceivePaymentModal();
  });
  document.getElementById("btnQuickExpense").addEventListener("click", () => openExpenseModal());
  document.getElementById("btnViewAllWork").addEventListener("click", () => switchScreen("screenReports"));
}

function switchScreen(screenId) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const target = document.getElementById(screenId);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-item").forEach(item => {
    if (item.getAttribute("data-screen") === screenId) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  // Screen refresh triggers
  if (screenId === "screenHome") renderDashboard();
  if (screenId === "screenCustomers") renderCustomers();
  if (screenId === "screenPayments") renderPayments();
  if (screenId === "screenReports") { renderWorkRegister(); renderAnalytics(); }
  if (screenId === "screenAddWork") {
    const searchInput = document.getElementById("workSearchCustomer");
    const selectEl = document.getElementById("workSelectCustomer");
    populateCustomerSelect("", selectEl ? selectEl.value : null);
    if (searchInput && selectEl && !selectEl.value) {
      searchInput.value = "";
      const clearBtn = document.getElementById("btnClearFarmerSearch");
      if (clearBtn) clearBtn.style.display = "none";
    }
    updateDurationSummary();
    updatePerMinutePreview();
  }
}

// Authentication / Login, Register & OTP Reset
function getUsers() {
  try {
    const stored = JSON.parse(localStorage.getItem("stm_users"));
    if (Array.isArray(stored) && stored.length > 0) return stored;
  } catch (e) {}
  const owner = getOwner();
  const initial = [{
    name: owner.name || "Lalit Kumar",
    phone: (owner.phone || "9876543210").trim(),
    tractorNo: owner.tractorNo || "OD-02-AT-5678",
    businessName: owner.businessName || "Lalit Agro Services",
    password: owner.pin || "1234"
  }];
  localStorage.setItem("stm_users", JSON.stringify(initial));
  return initial;
}

function saveUsers(users) {
  localStorage.setItem("stm_users", JSON.stringify(users));
}

function setupAuth() {
  const authTabs = document.getElementById("authTabs");
  const tabLogin = document.getElementById("tabLogin");
  const tabRegister = document.getElementById("tabRegister");
  const formLogin = document.getElementById("formLogin");
  const formRegister = document.getElementById("formRegister");
  const formForgotOtp = document.getElementById("formForgotOtp");
  const otpDemoBanner = document.getElementById("otpDemoBanner");
  const otpVerifyFields = document.getElementById("otpVerifyFields");

  let pendingOtp = null;
  let pendingOtpPhone = null;

  function showAuthView(view) {
    formLogin.style.display = view === "login" ? "block" : "none";
    formRegister.style.display = view === "register" ? "block" : "none";
    formForgotOtp.style.display = view === "forgot" ? "block" : "none";
    authTabs.style.display = view === "forgot" ? "none" : "flex";

    tabLogin.className = view === "login" ? "btn btn-primary btn-sm" : "btn btn-outline btn-sm";
    tabRegister.className = view === "register" ? "btn btn-primary btn-sm" : "btn btn-outline btn-sm";

    if (view !== "forgot") {
      pendingOtp = null;
      pendingOtpPhone = null;
      otpDemoBanner.style.display = "none";
      otpVerifyFields.style.display = "none";
    }
  }

  tabLogin.addEventListener("click", () => showAuthView("login"));
  tabRegister.addEventListener("click", () => showAuthView("register"));
  document.getElementById("btnForgotPin").addEventListener("click", () => showAuthView("forgot"));
  document.getElementById("btnBackToLogin").addEventListener("click", () => showAuthView("login"));

  // Login submit
  formLogin.addEventListener("submit", (e) => {
    e.preventDefault();
    const phone = document.getElementById("loginMobile").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const users = getUsers();
    const user = users.find(u => u.phone === phone && u.password === password);

    if (user) {
      const owner = getOwner();
      owner.name = user.name;
      owner.phone = user.phone;
      owner.tractorNo = user.tractorNo;
      owner.businessName = user.businessName || owner.businessName || "Smart Tractor Services";
      owner.pin = user.password;
      saveOwner(owner);
      applyTranslations();
      formLogin.reset();
      switchScreen("screenHome");
    } else {
      alert(currentLang === "or" ? "ଭୁଲ୍ ମୋବାଇଲ୍ ନମ୍ବର କିମ୍ବା ପିନ୍!" : "Invalid mobile number or PIN.");
    }
  });

  // Register submit
  formRegister.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const phone = document.getElementById("regMobile").value.trim();
    const tractorNo = document.getElementById("regTractorNo").value.trim();
    const password = document.getElementById("regPassword").value.trim();

    if (!name || !phone || !tractorNo || !password) {
      alert(currentLang === "or" ? "ଦୟାକରି ସମସ୍ତ ତଥ୍ୟ ପୂରଣ କରନ୍ତୁ।" : "Please fill in all registration fields.");
      return;
    }
    if (!/^\d{10}$/.test(phone)) {
      alert(currentLang === "or" ? "ସଠିକ୍ ୧୦-ଅଙ୍କ ମୋବାଇଲ୍ ନମ୍ବର ଦିଅନ୍ତୁ।" : "Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!/^\d{4,6}$/.test(password)) {
      alert(currentLang === "or" ? "ପିନ୍ ୪ ରୁ ୬ ଅଙ୍କର ନମ୍ବର ହେବା ଆବଶ୍ୟକ।" : "PIN must be 4 to 6 digits.");
      return;
    }

    const users = getUsers();
    if (users.some(u => u.phone === phone)) {
      alert(currentLang === "or" ? "ଏହି ମୋବାଇଲ୍ ନମ୍ବର ପୂର୍ବରୁ ପଞ୍ଜିକୃତ ଅଛି।" : "This mobile number is already registered. Please login.");
      return;
    }

    const newUser = {
      name,
      phone,
      tractorNo,
      businessName: name + " Tractor Services",
      password
    };
    users.push(newUser);
    saveUsers(users);

    const owner = getOwner();
    owner.name = newUser.name;
    owner.phone = newUser.phone;
    owner.tractorNo = newUser.tractorNo;
    owner.businessName = newUser.businessName;
    owner.pin = newUser.password;
    saveOwner(owner);

    applyTranslations();
    formRegister.reset();
    alert(currentLang === "or" ? "ପଞ୍ଜିକରଣ ସଫଳ ହେଲା!" : "Registration successful! Welcome to Smart Tractor Manager.");
    switchScreen("screenHome");
  });

  // Send OTP
  document.getElementById("btnSendOtp").addEventListener("click", () => {
    const phone = document.getElementById("forgotMobile").value.trim();
    const users = getUsers();
    const user = users.find(u => u.phone === phone);

    if (!user) {
      alert(currentLang === "or" ? "ଏହି ମୋବାଇଲ୍ ନମ୍ବର ପଞ୍ଜିକୃତ ନାହିଁ।" : "Mobile number not found. Please check or register.");
      return;
    }

    pendingOtp = String(Math.floor(100000 + Math.random() * 900000));
    pendingOtpPhone = phone;
    otpDemoBanner.textContent = `Demo OTP sent to ${phone}: ${pendingOtp} (no SMS server connected in static mode)`;
    otpDemoBanner.style.display = "block";
    otpVerifyFields.style.display = "block";
  });

  // Verify OTP & Reset Password
  formForgotOtp.addEventListener("submit", (e) => {
    e.preventDefault();
    const enteredOtp = document.getElementById("forgotOtp").value.trim();
    const newPassword = document.getElementById("forgotNewPassword").value.trim();

    if (!pendingOtp || enteredOtp !== pendingOtp) {
      alert(currentLang === "or" ? "ଭୁଲ୍ OTP! ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।" : "Invalid OTP! Please enter the correct 6-digit OTP.");
      return;
    }
    if (!/^\d{4,6}$/.test(newPassword)) {
      alert(currentLang === "or" ? "ନୂଆ ପିନ୍ ୪ ରୁ ୬ ଅଙ୍କର ନମ୍ବର ହେବା ଆବଶ୍ୟକ।" : "New PIN must be 4 to 6 digits.");
      return;
    }

    const users = getUsers();
    const idx = users.findIndex(u => u.phone === pendingOtpPhone);
    if (idx !== -1) {
      users[idx].password = newPassword;
      saveUsers(users);
      const owner = getOwner();
      if (owner.phone === pendingOtpPhone) {
        owner.pin = newPassword;
        saveOwner(owner);
      }
    }

    formForgotOtp.reset();
    showAuthView("login");
    alert(currentLang === "or" ? "ପିନ୍ ସଫଳତାର ସହ ବଦଳାଗଲା!" : "PIN reset successfully! You can now login.");
  });

  // Logout
  document.getElementById("btnLogout").addEventListener("click", () => {
    showAuthView("login");
    switchScreen("screenLogin");
  });
}

// Duration formatting helper (hours & minutes)
function getTotalMinutesFromRecord(record) {
  if (record && typeof record.durationMinutes === "number" && !isNaN(record.durationMinutes)) {
    return Math.max(0, Math.round(record.durationMinutes));
  }
  const hrs = parseFloat(record && record.durationHours) || 0;
  return Math.max(0, Math.round(hrs * 60));
}

function formatDuration(record) {
  const totalMinutes = getTotalMinutesFromRecord(record);
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (currentLang === "or") {
    return `${hrs} ଘଣ୍ଟା ${mins} ମିନିଟ୍`;
  }
  return `${hrs} hrs ${mins} min`;
}

function formatCurrencyAmount(val) {
  const num = Number(val) || 0;
  const hasDecimals = Math.abs(num - Math.round(num)) > 0.001;
  return `₹${num.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: hasDecimals ? 2 : 0
  })}`;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function updateDurationSummary() {
  const hoursPartEl = document.getElementById("workDurationHoursPart");
  const minutesPartEl = document.getElementById("workDurationMinutesPart");
  const hiddenHoursEl = document.getElementById("workDurationHours");
  const hiddenMinutesEl = document.getElementById("workDurationMinutes");
  const summaryEl = document.getElementById("txtTotalDurationSummary");
  if (!hoursPartEl || !minutesPartEl || !summaryEl) return;

  const h = Math.max(0, Math.floor(parseFloat(hoursPartEl.value) || 0));
  const m = Math.max(0, Math.floor(parseFloat(minutesPartEl.value) || 0));
  const totalMinutes = (h * 60) + m;
  const normHrs = Math.floor(totalMinutes / 60);
  const normMins = totalMinutes % 60;
  const decimalHours = Math.round((totalMinutes / 60) * 100) / 100;

  if (hiddenHoursEl) hiddenHoursEl.value = decimalHours;
  if (hiddenMinutesEl) hiddenMinutesEl.value = totalMinutes;

  if (currentLang === "or") {
    summaryEl.innerHTML = `<span>ମୋଟ ସମୟ: ${normHrs} ଘଣ୍ଟା ${normMins} ମିନିଟ୍</span><span>(${totalMinutes} ମିନିଟ୍)</span>`;
  } else {
    summaryEl.innerHTML = `<span>Total Time: ${normHrs} hrs ${normMins} min</span><span>(${totalMinutes} min)</span>`;
  }
}

function updatePerMinutePreview() {
  const rateInput = document.getElementById("workRatePerMinute");
  const hiddenMinutesEl = document.getElementById("workDurationMinutes");
  const previewEl = document.getElementById("txtPerMinCalcPreview");
  if (!rateInput || !hiddenMinutesEl || !previewEl) return;

  const rawRate = rateInput.value.trim();
  const rate = parseFloat(rawRate);
  const totalMinutes = parseInt(hiddenMinutesEl.value, 10) || 0;

  if (rawRate !== "" && !isNaN(rate) && rate >= 0) {
    const baseVal = Math.round(totalMinutes * rate * 100) / 100;
    previewEl.style.display = "block";
    if (currentLang === "or") {
      previewEl.textContent = `${totalMinutes} ମିନିଟ୍ × ₹${rate}/ମିନିଟ୍ = ${formatCurrencyAmount(baseVal)}`;
    } else {
      previewEl.textContent = `${totalMinutes} min × ₹${rate}/min = ${formatCurrencyAmount(baseVal)}`;
    }
  } else {
    previewEl.style.display = "none";
    previewEl.textContent = "";
  }
}

function updateWorkFinalAmount() {
  const baseCharge = document.getElementById("workBaseCharge");
  const extraCharge = document.getElementById("workExtraCharge");
  const discount = document.getElementById("workDiscount");
  const finalDisplay = document.getElementById("txtWorkFinalAmount");
  if (!baseCharge || !extraCharge || !discount || !finalDisplay) return;

  const base = parseFloat(baseCharge.value) || 0;
  const extra = parseFloat(extraCharge.value) || 0;
  const disc = parseFloat(discount.value) || 0;
  const finalVal = Math.max(0, Math.round(((base + extra) - disc) * 100) / 100);
  finalDisplay.textContent = formatCurrencyAmount(finalVal);
}

function applyRatePerMinuteCalculation() {
  const rateInput = document.getElementById("workRatePerMinute");
  const hiddenMinutesEl = document.getElementById("workDurationMinutes");
  const baseCharge = document.getElementById("workBaseCharge");
  if (!rateInput || !hiddenMinutesEl || !baseCharge) return;

  const rawRate = rateInput.value.trim();
  const rate = parseFloat(rawRate);
  const totalMinutes = parseInt(hiddenMinutesEl.value, 10) || 0;

  if (rawRate !== "" && !isNaN(rate) && rate >= 0) {
    const calculatedBase = Math.round(totalMinutes * rate * 100) / 100;
    baseCharge.value = calculatedBase;
  }
  updatePerMinutePreview();
  updateWorkFinalAmount();
}

function renderCustomerSearchDropdown(query = "") {
  const resultsEl = document.getElementById("workCustomerSearchResults");
  const select = document.getElementById("workSelectCustomer");
  if (!resultsEl || !select) return;

  const customers = getCustomers();
  const q = query.trim().toLowerCase();
  const filtered = customers.filter(c => {
    if (!q) return true;
    return (c.name || "").toLowerCase().includes(q) ||
           (c.village || "").toLowerCase().includes(q) ||
           (c.phone || "").toLowerCase().includes(q) ||
           (c.id || "").toLowerCase().includes(q);
  });

  if (filtered.length === 0) {
    resultsEl.innerHTML = `<div class="farmer-search-empty">${currentLang === "or" ? "କୌଣସି ଚାଷୀ ମିଳିଲେ ନାହିଁ" : "No matching farmers found"}</div>`;
  } else {
    resultsEl.innerHTML = filtered.map(c => `
      <div class="farmer-search-option${select.value === c.id ? " selected" : ""}" data-cust-id="${escapeHtml(c.id)}">
        <div class="farmer-opt-name">${escapeHtml(c.name)}</div>
        <div class="farmer-opt-meta">${escapeHtml(c.village)} • 📞 ${escapeHtml(c.phone)} (${escapeHtml(c.id)})</div>
      </div>
    `).join('');

    resultsEl.querySelectorAll(".farmer-search-option").forEach(opt => {
      opt.addEventListener("mousedown", (e) => {
        e.preventDefault();
        const id = opt.getAttribute("data-cust-id");
        selectCustomerInWorkForm(id);
      });
    });
  }
}

function selectCustomerInWorkForm(custId) {
  const select = document.getElementById("workSelectCustomer");
  const searchInput = document.getElementById("workSearchCustomer");
  const clearBtn = document.getElementById("btnClearFarmerSearch");
  const resultsEl = document.getElementById("workCustomerSearchResults");

  populateCustomerSelect("", custId);
  select.value = custId || "";

  const customers = getCustomers();
  const cust = customers.find(c => c.id === custId);
  if (cust) {
    searchInput.value = `${cust.name} - ${cust.village}`;
    clearBtn.style.display = "flex";
    document.getElementById("workVillage").value = cust.village || "";
    if (cust.location) {
      document.getElementById("workLocation").value = cust.location;
    }
  } else {
    searchInput.value = "";
    clearBtn.style.display = "none";
  }

  resultsEl.style.display = "none";
}

// Home Screen: Search Farmer & Operations Hub
function setupHomeFarmerSearch() {
  const searchInput = document.getElementById("homeSearchCustomer");
  const clearBtn = document.getElementById("btnClearHomeFarmerSearch");
  const resultsEl = document.getElementById("homeCustomerSearchResults");
  const wrapperEl = document.getElementById("homeFarmerSearchWrapper");
  if (!searchInput || !resultsEl || !wrapperEl) return;

  searchInput.addEventListener("focus", () => {
    renderHomeCustomerSearchDropdown(searchInput.value);
    resultsEl.style.display = "block";
  });

  searchInput.addEventListener("input", () => {
    const q = searchInput.value;
    if (clearBtn) clearBtn.style.display = q.length > 0 ? "flex" : "none";
    renderHomeCustomerSearchDropdown(q);
    resultsEl.style.display = "block";
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      clearBtn.style.display = "none";
      homeSelectedCustomerId = null;
      renderHomeSelectedFarmerPanel();
      renderHomeCustomerSearchDropdown("");
      resultsEl.style.display = "block";
      searchInput.focus();
    });
  }

  document.addEventListener("click", (e) => {
    if (!wrapperEl.contains(e.target)) {
      resultsEl.style.display = "none";
    }
  });
}

function renderHomeCustomerSearchDropdown(query = "") {
  const resultsEl = document.getElementById("homeCustomerSearchResults");
  if (!resultsEl) return;

  const customers = getCustomers();
  const jobs = getJobs();
  const q = query.trim().toLowerCase();

  const filtered = customers.filter(c => {
    if (!q) return true;
    return (c.name || "").toLowerCase().includes(q) ||
           (c.village || "").toLowerCase().includes(q) ||
           (c.phone || "").toLowerCase().includes(q) ||
           (c.id || "").toLowerCase().includes(q);
  });

  if (filtered.length === 0) {
    resultsEl.innerHTML = `<div class="farmer-search-empty">${currentLang === "or" ? "କୌଣସି ଚାଷୀ ମିଳିଲେ ନାହିଁ" : "No matching farmers found"}</div>`;
    return;
  }

  resultsEl.innerHTML = filtered.map(c => {
    const custJobs = jobs.filter(j => j.customerId === c.id);
    let totalDue = 0;
    custJobs.forEach(j => { totalDue += Number(j.balanceAmount) || 0; });
    const dueLabel = totalDue > 0
      ? `<span style="color:#dc2626; font-weight:700;">${currentLang === "or" ? "ବାକି:" : "Due:"} ${formatCurrencyAmount(totalDue)}</span>`
      : `<span style="color:#15803d; font-weight:600;">${currentLang === "or" ? "₹0 (ସମ୍ପୂର୍ଣ୍ଣ)" : "₹0 (Clear)"}</span>`;
    return `
      <div class="farmer-search-option${homeSelectedCustomerId === c.id ? " selected" : ""}" data-home-cust-id="${escapeHtml(c.id)}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div class="farmer-opt-name">${escapeHtml(c.name)}</div>
          <div style="font-size:11px; white-space:nowrap;">${dueLabel}</div>
        </div>
        <div class="farmer-opt-meta">${escapeHtml(c.village || "-")} • 📞 ${escapeHtml(c.phone || "-")} • ${custJobs.length} ${currentLang === "or" ? "କାମ" : "Jobs"}</div>
      </div>
    `;
  }).join("");

  resultsEl.querySelectorAll(".farmer-search-option").forEach(opt => {
    opt.addEventListener("mousedown", (e) => {
      e.preventDefault();
      const id = opt.getAttribute("data-home-cust-id");
      selectHomeFarmer(id);
    });
  });
}

function selectHomeFarmer(custId) {
  homeSelectedCustomerId = custId || null;
  const searchInput = document.getElementById("homeSearchCustomer");
  const clearBtn = document.getElementById("btnClearHomeFarmerSearch");
  const resultsEl = document.getElementById("homeCustomerSearchResults");
  const cust = getCustomers().find(c => c.id === custId);

  if (cust && searchInput) {
    searchInput.value = `${cust.name}${cust.village ? " - " + cust.village : ""}`;
    if (clearBtn) clearBtn.style.display = "flex";
  } else if (searchInput) {
    searchInput.value = "";
    if (clearBtn) clearBtn.style.display = "none";
  }

  if (resultsEl) resultsEl.style.display = "none";
  renderHomeSelectedFarmerPanel();
}

function clearHomeSelectedFarmer() {
  homeSelectedCustomerId = null;
  const searchInput = document.getElementById("homeSearchCustomer");
  const clearBtn = document.getElementById("btnClearHomeFarmerSearch");
  const resultsEl = document.getElementById("homeCustomerSearchResults");
  if (searchInput) searchInput.value = "";
  if (clearBtn) clearBtn.style.display = "none";
  if (resultsEl) resultsEl.style.display = "none";
  renderHomeSelectedFarmerPanel();
}

function renderHomeSelectedFarmerPanel() {
  const panelEl = document.getElementById("homeSelectedFarmerPanel");
  if (!panelEl) return;

  if (!homeSelectedCustomerId) {
    panelEl.style.display = "none";
    panelEl.innerHTML = "";
    return;
  }

  const cust = getCustomers().find(c => c.id === homeSelectedCustomerId);
  if (!cust) {
    homeSelectedCustomerId = null;
    panelEl.style.display = "none";
    panelEl.innerHTML = "";
    return;
  }

  const custJobs = getJobs().filter(j => j.customerId === cust.id);
  let totalBilled = 0;
  let totalPaid = 0;
  let totalDue = 0;
  custJobs.forEach(j => {
    totalBilled += Number(j.finalAmount) || 0;
    totalPaid += Number(j.paidAmount) || 0;
    totalDue += Number(j.balanceAmount) || 0;
  });

  const dueJobs = custJobs.filter(j => Number(j.balanceAmount) > 0);
  const or = currentLang === "or";

  const jobsHtml = custJobs.length === 0
    ? `<p style="padding:8px; text-align:center; color:var(--text-secondary); font-size:12px;">${or ? "ଏହି ଚାଷୀଙ୍କର କୌଣସି କାମ ରେକର୍ଡ ନାହିଁ।" : "No work records yet for this farmer."}</p>`
    : custJobs.map(j => {
        const hasDue = Number(j.balanceAmount) > 0;
        return `
          <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:8px; padding:8px 10px; margin-bottom:6px;">
            <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:600;">
              <span>${escapeHtml(j.workType || (or ? "କାମ" : "Work"))}</span>
              <span>${formatCurrencyAmount(j.finalAmount)}</span>
            </div>
            <div style="font-size:11px; color:var(--text-secondary); margin-top:2px;">
              📅 ${escapeHtml(j.date || "-")} • ⏱ ${formatDuration(j)}
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:5px; font-size:11px;">
              <span>${or ? "ପୈଠ:" : "Paid:"} ${formatCurrencyAmount(j.paidAmount)} | ${or ? "ବାକି:" : "Due:"} <b style="color:${hasDue ? "#dc2626" : "#15803d"};">${formatCurrencyAmount(j.balanceAmount)}</b></span>
              ${hasDue
                ? `<button type="button" class="btn btn-primary btn-sm" style="padding:3px 8px; font-size:10px;" onclick="openReceivePaymentForJob('${escapeHtml(j.id)}')">${or ? "ଆଦାୟ" : "Collect"}</button>`
                : `<span class="badge badge-paid" style="font-size:10px;">${or ? "ପୈଠ" : "Paid"}</span>`}
            </div>
          </div>
        `;
      }).join("");

  panelEl.style.display = "block";
  panelEl.innerHTML = `
    <div class="home-farmer-panel-header">
      <div>
        <div class="home-farmer-panel-title">${escapeHtml(cust.name)}</div>
        <div class="home-farmer-panel-meta">${escapeHtml(cust.id)} • ${escapeHtml(cust.village || "-")} • 📞 ${escapeHtml(cust.phone || "-")}</div>
      </div>
      <button type="button" class="btn-header-icon" style="color:var(--text-secondary); font-size:18px; padding:2px 6px;" onclick="clearHomeSelectedFarmer()" title="Close">&times;</button>
    </div>

    <div class="home-farmer-dues-grid">
      <div class="home-farmer-due-box" style="background:#e0f2fe; color:#0369a1;">
        <div class="label">${or ? "ମୋଟ ବିଲ୍" : "Total Billed"}</div>
        <div class="val">${formatCurrencyAmount(totalBilled)}</div>
      </div>
      <div class="home-farmer-due-box" style="background:#dcfce7; color:#15803d;">
        <div class="label">${or ? "ମୋଟ ପୈଠ" : "Total Paid"}</div>
        <div class="val">${formatCurrencyAmount(totalPaid)}</div>
      </div>
      <div class="home-farmer-due-box" style="background:${totalDue > 0 ? "#fee2e2" : "#dcfce7"}; color:${totalDue > 0 ? "#b91c1c" : "#15803d"};">
        <div class="label">${or ? "ବାକି ଟଙ୍କା" : "Balance Due"}</div>
        <div class="val">${formatCurrencyAmount(totalDue)}</div>
      </div>
    </div>

    <div class="home-farmer-actions">
      <button type="button" class="btn btn-primary btn-sm" onclick="homeAddWorkForFarmer('${escapeHtml(cust.id)}')">
        <i class="fa-solid fa-plus"></i> ${or ? "ନୂଆ କାମ" : "Add Work"}
      </button>
      <button type="button" class="btn btn-accent btn-sm" onclick="homeCollectPaymentForFarmer('${escapeHtml(cust.id)}')">
        <i class="fa-solid fa-indian-rupee-sign"></i> ${or ? "ଟଙ୍କା ଆଦାୟ" : "Get Payment"}
      </button>
      <button type="button" class="btn btn-outline btn-sm" onclick="viewCustomerProfile('${escapeHtml(cust.id)}')">
        <i class="fa-solid fa-id-card"></i> ${or ? "ଇତିହାସ / ଖାତା" : "History / Ledger"}
      </button>
      <button type="button" class="btn btn-outline btn-sm" onclick="homeEditFarmer('${escapeHtml(cust.id)}')">
        <i class="fa-solid fa-pen"></i> ${or ? "ଏଡିଟ୍" : "Edit Farmer"}
      </button>
    </div>

    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
      <span style="font-size:12px; font-weight:700; color:var(--text-primary);">
        ${or ? "କାମ ଓ ବାକି ବିବରଣୀ" : "Work & Dues"} (${custJobs.length})
        ${dueJobs.length > 0 ? `<span class="badge badge-pending" style="font-size:10px; margin-left:4px;">${dueJobs.length} ${or ? "ବାକି" : "Due"}</span>` : ""}
      </span>
      <button type="button" class="btn btn-danger btn-sm" style="padding:3px 8px; font-size:10px;" onclick="homeDeleteFarmer('${escapeHtml(cust.id)}')">
        <i class="fa-solid fa-trash"></i> ${or ? "ଡିଲିଟ୍" : "Delete"}
      </button>
    </div>

    <div class="home-farmer-jobs-list">${jobsHtml}</div>
  `;
}

function homeAddWorkForFarmer(custId) {
  switchScreen("screenAddWork");
  selectCustomerInWorkForm(custId);
}

function homeCollectPaymentForFarmer(custId) {
  const custJobs = getJobs().filter(j => j.customerId === custId);
  const dueJob = custJobs.find(j => Number(j.balanceAmount) > 0) || custJobs[0];
  if (dueJob) {
    openReceivePaymentForJob(dueJob.id);
  } else {
    openReceivePaymentModal();
  }
}

function homeEditFarmer(custId) {
  const cust = getCustomers().find(c => c.id === custId);
  if (cust) openCustomerModal(cust);
}

function homeDeleteFarmer(custId) {
  const confirmMsg = currentLang === "or"
    ? "ଆପଣ ଏହି ଗ୍ରାହକଙ୍କୁ ଡିଲିଟ୍ କରିବାକୁ ନିଶ୍ଚିତ କି?"
    : "Are you sure you want to delete this customer?";
  if (confirm(confirmMsg)) {
    const customers = getCustomers().filter(c => c.id !== custId);
    saveCustomers(customers);
    if (homeSelectedCustomerId === custId) {
      clearHomeSelectedFarmer();
    }
    renderCustomers();
    populateCustomerSelect();
    renderDashboard();
  }
}

// Duration and Pricing Calculations
function setupWorkCalculations() {
  const startTimeInput = document.getElementById("workStartTime");
  const endTimeInput = document.getElementById("workEndTime");
  const hoursPartInput = document.getElementById("workDurationHoursPart");
  const minutesPartInput = document.getElementById("workDurationMinutesPart");
  const ratePerMinuteInput = document.getElementById("workRatePerMinute");

  function calculateDurationFromTimes() {
    const startVal = startTimeInput.value;
    const endVal = endTimeInput.value;
    if (startVal && endVal) {
      const [sH, sM] = startVal.split(":").map(Number);
      const [eH, eM] = endVal.split(":").map(Number);

      let diffMinutes = (eH * 60 + eM) - (sH * 60 + sM);
      // Support jobs that cross midnight
      if (diffMinutes < 0) {
        diffMinutes += 24 * 60;
      }
      hoursPartInput.value = Math.floor(diffMinutes / 60);
      minutesPartInput.value = diffMinutes % 60;
      updateDurationSummary();
      applyRatePerMinuteCalculation();
    }
  }

  function handleManualDurationInput() {
    updateDurationSummary();
    applyRatePerMinuteCalculation();
  }

  function normalizeManualDuration() {
    const h = Math.max(0, Math.floor(parseFloat(hoursPartInput.value) || 0));
    const m = Math.max(0, Math.floor(parseFloat(minutesPartInput.value) || 0));
    const total = (h * 60) + m;
    hoursPartInput.value = Math.floor(total / 60);
    minutesPartInput.value = total % 60;
    updateDurationSummary();
    applyRatePerMinuteCalculation();
  }

  startTimeInput.addEventListener("change", calculateDurationFromTimes);
  endTimeInput.addEventListener("change", calculateDurationFromTimes);
  startTimeInput.addEventListener("input", calculateDurationFromTimes);
  endTimeInput.addEventListener("input", calculateDurationFromTimes);

  hoursPartInput.addEventListener("input", handleManualDurationInput);
  minutesPartInput.addEventListener("input", handleManualDurationInput);
  hoursPartInput.addEventListener("change", normalizeManualDuration);
  minutesPartInput.addEventListener("change", normalizeManualDuration);

  // Live Fee per Minute Calculation
  ratePerMinuteInput.addEventListener("input", applyRatePerMinuteCalculation);

  // Live Final Bill Amount Calculation
  const baseCharge = document.getElementById("workBaseCharge");
  const extraCharge = document.getElementById("workExtraCharge");
  const discount = document.getElementById("workDiscount");

  baseCharge.addEventListener("input", updateWorkFinalAmount);
  extraCharge.addEventListener("input", updateWorkFinalAmount);
  discount.addEventListener("input", updateWorkFinalAmount);

  // Searchable Farmer Picker Events
  const searchInput = document.getElementById("workSearchCustomer");
  const clearBtn = document.getElementById("btnClearFarmerSearch");
  const resultsEl = document.getElementById("workCustomerSearchResults");
  const wrapperEl = document.getElementById("farmerSearchWrapper");
  const selectEl = document.getElementById("workSelectCustomer");

  searchInput.addEventListener("focus", () => {
    renderCustomerSearchDropdown(searchInput.value);
    resultsEl.style.display = "block";
  });

  searchInput.addEventListener("input", () => {
    const q = searchInput.value;
    clearBtn.style.display = q.length > 0 ? "flex" : "none";
    populateCustomerSelect(q, selectEl.value);
    renderCustomerSearchDropdown(q);
    resultsEl.style.display = "block";
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    clearBtn.style.display = "none";
    populateCustomerSelect("", selectEl.value);
    renderCustomerSearchDropdown("");
    resultsEl.style.display = "block";
    searchInput.focus();
  });

  document.addEventListener("click", (e) => {
    if (wrapperEl && !wrapperEl.contains(e.target)) {
      resultsEl.style.display = "none";
    }
  });

  // Customer dropdown selection auto-fills village & keeps search text synced
  selectEl.addEventListener("change", (e) => {
    const custId = e.target.value;
    const customers = getCustomers();
    const cust = customers.find(c => c.id === custId);
    if (cust) {
      document.getElementById("workVillage").value = cust.village || "";
      if (cust.location && !document.getElementById("workLocation").value) {
        document.getElementById("workLocation").value = cust.location;
      }
      searchInput.value = `${cust.name} - ${cust.village}`;
      clearBtn.style.display = "flex";
    } else {
      document.getElementById("workVillage").value = "";
      searchInput.value = "";
      clearBtn.style.display = "none";
    }
  });

  document.getElementById("btnWorkAddNewCustomer").addEventListener("click", () => {
    openCustomerModal();
  });

  // Initialize duration summary on load
  calculateDurationFromTimes();
}

// Work Recording Form Submit
function setupWorkRecording() {
  document.getElementById("formAddWork").addEventListener("submit", (e) => {
    e.preventDefault();
    const custId = document.getElementById("workSelectCustomer").value;
    const customers = getCustomers();
    const cust = customers.find(c => c.id === custId);
    const typedSearchName = (document.getElementById("workSearchCustomer").value || "").trim();
    const resolvedCustomerId = cust ? cust.id : "";
    const resolvedCustomerName = cust ? cust.name : (typedSearchName || (currentLang === "or" ? "ଅଜ୍ଞାତ ଚାଷୀ" : "Walk-in Farmer"));
    const resolvedVillage = document.getElementById("workVillage").value.trim() || (cust ? (cust.village || "") : "");
    const resolvedDate = document.getElementById("workDate").value || new Date().toISOString().split('T')[0];

    const base = parseFloat(document.getElementById("workBaseCharge").value) || 0;
    const extra = parseFloat(document.getElementById("workExtraCharge").value) || 0;
    const disc = parseFloat(document.getElementById("workDiscount").value) || 0;
    const finalAmount = Math.max(0, Math.round(((base + extra) - disc) * 100) / 100);

    const hoursPart = Math.max(0, Math.floor(parseFloat(document.getElementById("workDurationHoursPart").value) || 0));
    const minutesPart = Math.max(0, Math.floor(parseFloat(document.getElementById("workDurationMinutesPart").value) || 0));
    const durationMinutes = (hoursPart * 60) + minutesPart;
    const durationHours = Math.round((durationMinutes / 60) * 100) / 100;
    const rawRate = document.getElementById("workRatePerMinute").value.trim();
    const ratePerMinute = rawRate !== "" ? (parseFloat(rawRate) || 0) : null;

    const initialPaid = parseFloat(document.getElementById("workInitialPaid").value) || 0;
    const payMethod = document.getElementById("workPaymentMethod").value;
    const remaining = Math.max(0, Math.round((finalAmount - initialPaid) * 100) / 100);

    let status = "Pending";
    if (initialPaid >= finalAmount && finalAmount > 0) status = "Paid";
    else if (initialPaid > 0) status = "Partially Paid";

    const jobId = `JOB-${Date.now().toString().slice(-4)}`;
    const newJob = {
      id: jobId,
      customerId: resolvedCustomerId,
      customerName: resolvedCustomerName,
      village: resolvedVillage,
      location: document.getElementById("workLocation").value,
      date: resolvedDate,
      workType: document.getElementById("workType").value,
      startTime: document.getElementById("workStartTime").value,
      endTime: document.getElementById("workEndTime").value,
      durationHours: durationHours,
      durationMinutes: durationMinutes,
      ratePerMinute: ratePerMinute,
      description: document.getElementById("workDescription").value,
      baseCharge: base,
      extraCharge: extra,
      discount: disc,
      finalAmount: finalAmount,
      paidAmount: initialPaid,
      balanceAmount: remaining,
      status: status
    };

    const jobs = getJobs();
    jobs.unshift(newJob);
    saveJobs(jobs);

    // If initial payment collected, create payment record & receipt
    if (initialPaid > 0) {
      const receiptNo = `RCP-${new Date().toISOString().slice(0,10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
      const newPayment = {
        receiptNo: receiptNo,
        jobId: jobId,
        customerId: resolvedCustomerId,
        customerName: resolvedCustomerName,
        village: newJob.village,
        workType: newJob.workType,
        workDate: newJob.date,
        durationHours: newJob.durationHours,
        durationMinutes: newJob.durationMinutes,
        totalJobAmount: finalAmount,
        priorPaid: 0,
        amount: initialPaid,
        remainingBalance: remaining,
        method: payMethod,
        date: newJob.date,
        notes: "Advance/Initial Payment"
      };
      const payments = getPayments();
      payments.unshift(newPayment);
      savePayments(payments);

      // Show receipt modal
      showReceiptModal(newPayment);
    } else {
      alert(currentLang === "or" ? "ଟ୍ରାକ୍ଟର କାମ ସଫଳତାର ସହ ସେଭ୍ ହେଲା!" : "Tractor work job recorded successfully!");
      switchScreen("screenHome");
    }

    // Reset Form
    e.target.reset();
    const today = new Date().toISOString().split('T')[0];
    document.getElementById("workDate").value = today;
    document.getElementById("workStartTime").value = "08:00";
    document.getElementById("workEndTime").value = "12:00";
    document.getElementById("workDurationHoursPart").value = "4";
    document.getElementById("workDurationMinutesPart").value = "0";
    document.getElementById("workRatePerMinute").value = "";
    document.getElementById("workSearchCustomer").value = "";
    document.getElementById("btnClearFarmerSearch").style.display = "none";
    document.getElementById("workCustomerSearchResults").style.display = "none";
    populateCustomerSelect();
    updateDurationSummary();
    updatePerMinutePreview();
    updateWorkFinalAmount();
  });
}

// Dashboard rendering
function renderDashboard() {
  const jobs = getJobs();
  const payments = getPayments();
  const expenses = getExpenses();
  const customers = getCustomers();
  const today = new Date().toISOString().split('T')[0];

  let totalEarnings = 0;
  let totalPending = 0;
  let todayJobCount = 0;
  let totalHours = 0;

  jobs.forEach(j => {
    totalEarnings += Number(j.finalAmount) || 0;
    totalPending += Number(j.balanceAmount) || 0;
    totalHours += Number(j.durationHours) || 0;
    if (j.date === today) todayJobCount++;
  });

  let totalCashReceived = 0;
  payments.forEach(p => {
    totalCashReceived += Number(p.amount) || 0;
  });

  let totalExpenses = 0;
  expenses.forEach(e => {
    totalExpenses += Number(e.amount) || 0;
  });

  const netProfit = totalCashReceived - totalExpenses;

  const elEarnings = document.getElementById("valTotalEarnings");
  if (elEarnings) elEarnings.textContent = `₹${totalEarnings.toLocaleString('en-IN')}`;
  const elTotalJobs = document.getElementById("valTotalJobs");
  if (elTotalJobs) elTotalJobs.textContent = jobs.length;
  const elReceived = document.getElementById("valTotalReceived");
  if (elReceived) elReceived.textContent = `₹${totalCashReceived.toLocaleString('en-IN')}`;
  const elPending = document.getElementById("valTotalPending");
  if (elPending) elPending.textContent = `₹${totalPending.toLocaleString('en-IN')}`;
  const elProfit = document.getElementById("valNetProfit");
  if (elProfit) elProfit.textContent = `₹${netProfit.toLocaleString('en-IN')}`;
  const elExpenses = document.getElementById("valTotalExpenses");
  if (elExpenses) elExpenses.textContent = `₹${totalExpenses.toLocaleString('en-IN')}`;
  document.getElementById("valTodayJobs").textContent = todayJobCount;
  document.getElementById("valTotalHours").textContent = `${totalHours.toFixed(1)} hrs`;
  document.getElementById("valTotalCustomers").textContent = customers.length;

  // Refresh selected farmer hub panel on Home screen
  renderHomeSelectedFarmerPanel();

  // Render Today's Work List
  const todayJobs = jobs.filter(j => j.date === today);
  const listToday = document.getElementById("listTodayWork");
  if (todayJobs.length === 0) {
    listToday.innerHTML = `<p style="padding: 10px; color: var(--text-secondary); font-size: 13px; text-align:center;">${currentLang === 'or' ? 'ଆଜି ପାଇଁ କୌଣସି କାମ ରେକର୍ଡ ହୋଇନାହିଁ।' : 'No tractor jobs recorded for today yet.'}</p>`;
  } else {
    listToday.innerHTML = todayJobs.map(j => `
      <div class="list-item">
        <div>
          <div style="font-weight: 600; font-size: 13px;">${j.customerName} - ${j.workType}</div>
          <div style="font-size: 11px; color: var(--text-secondary);">${j.startTime} - ${j.endTime} (${formatDuration(j)}) • ${j.location}</div>
        </div>
        <div style="text-align: right;">
          <div style="font-weight: 700; font-size: 13px;">₹${j.finalAmount}</div>
          <span class="badge ${j.status === 'Paid' ? 'badge-paid' : (j.status === 'Partially Paid' ? 'badge-partial' : 'badge-pending')}">${j.status}</span>
        </div>
      </div>
    `).join('');
  }
}

// Customer Management
function setupCustomerManagement() {
  document.getElementById("btnOpenAddCustomerModal").addEventListener("click", () => openCustomerModal());
  document.getElementById("searchCustomers").addEventListener("input", (e) => {
    renderCustomers(e.target.value);
  });

  document.getElementById("formCustomer").addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("custEditId").value;
    const name = document.getElementById("custFullName").value.trim() || (currentLang === 'or' ? "ନାମହୀନ ଚାଷୀ" : "Unnamed Farmer");
    const phone = document.getElementById("custMobile").value.trim();
    const village = document.getElementById("custVillage").value.trim();
    const location = document.getElementById("custLocation").value.trim();
    const address = document.getElementById("custAddress").value.trim();
    const notes = document.getElementById("custNotes").value.trim();

    const customers = getCustomers();
    if (editId) {
      const idx = customers.findIndex(c => c.id === editId);
      if (idx !== -1) {
        customers[idx] = { ...customers[idx], name, phone, village, location, address, notes };
      }
    } else {
      const newCustId = `CUST-${(customers.length + 1).toString().padStart(3, '0')}`;
      customers.push({
        id: newCustId,
        name,
        phone,
        village,
        location,
        address,
        notes,
        createdAt: new Date().toISOString().split('T')[0]
      });
    }

    saveCustomers(customers);
    closeAllModals();
    renderCustomers();
    populateCustomerSelect();
    renderDashboard();
    alert(currentLang === 'or' ? "ଗ୍ରାହକ ତଥ୍ୟ ସେଭ୍ ହେଲା!" : "Customer saved successfully!");
  });

  // Profile actions
  document.getElementById("btnProfEditCustomer").addEventListener("click", () => {
    if (!currentViewingCustomerId) return;
    const customers = getCustomers();
    const cust = customers.find(c => c.id === currentViewingCustomerId);
    if (cust) {
      closeAllModals();
      openCustomerModal(cust);
    }
  });

  document.getElementById("btnProfDeleteCustomer").addEventListener("click", () => {
    if (!currentViewingCustomerId) return;
    const confirmMsg = currentLang === 'or' ? "ଆପଣ ଏହି ଗ୍ରାହକଙ୍କୁ ଡିଲିଟ୍ କରିବାକୁ ନିଶ୍ଚିତ କି?" : "Are you sure you want to delete this customer?";
    if (confirm(confirmMsg)) {
      let customers = getCustomers();
      customers = customers.filter(c => c.id !== currentViewingCustomerId);
      saveCustomers(customers);
      closeAllModals();
      renderCustomers();
      populateCustomerSelect();
      renderDashboard();
    }
  });

  document.getElementById("btnProfAddWorkForCustomer").addEventListener("click", () => {
    if (!currentViewingCustomerId) return;
    closeAllModals();
    switchScreen("screenAddWork");
    selectCustomerInWorkForm(currentViewingCustomerId);
  });
}

function openCustomerModal(cust = null) {
  const form = document.getElementById("formCustomer");
  form.reset();
  if (cust) {
    document.getElementById("txtModalCustomerTitle").textContent = currentLang === 'or' ? "ଗ୍ରାହକ ଏଡିଟ୍ କରନ୍ତୁ" : "Edit Customer";
    document.getElementById("custEditId").value = cust.id;
    document.getElementById("custFullName").value = cust.name;
    document.getElementById("custMobile").value = cust.phone;
    document.getElementById("custVillage").value = cust.village;
    document.getElementById("custLocation").value = cust.location || "";
    document.getElementById("custAddress").value = cust.address || "";
    document.getElementById("custNotes").value = cust.notes || "";
  } else {
    document.getElementById("txtModalCustomerTitle").textContent = currentLang === 'or' ? "ନୂଆ ଚାଷୀ ଯୋଡନ୍ତୁ" : "Add New Customer";
    document.getElementById("custEditId").value = "";
  }
  document.getElementById("modalCustomer").style.display = "flex";
}

function viewCustomerProfile(custId) {
  currentViewingCustomerId = custId;
  const customers = getCustomers();
  const cust = customers.find(c => c.id === custId);
  if (!cust) return;

  const jobs = getJobs().filter(j => j.customerId === custId);
  let totalBilled = 0;
  let totalPaid = 0;
  let balanceDue = 0;

  jobs.forEach(j => {
    totalBilled += Number(j.finalAmount) || 0;
    totalPaid += Number(j.paidAmount) || 0;
    balanceDue += Number(j.balanceAmount) || 0;
  });

  document.getElementById("profCustName").textContent = cust.name;
  document.getElementById("profCustIdVillage").textContent = `${cust.id} • ${cust.village} • 📞 ${cust.phone}`;
  document.getElementById("profTotalBilled").textContent = `₹${totalBilled.toLocaleString('en-IN')}`;
  document.getElementById("profTotalPaid").textContent = `₹${totalPaid.toLocaleString('en-IN')}`;
  document.getElementById("profBalanceDue").textContent = `₹${balanceDue.toLocaleString('en-IN')}`;

  const historyList = document.getElementById("profWorkHistoryList");
  if (jobs.length === 0) {
    historyList.innerHTML = `<p style="padding:10px; text-align:center; color:var(--text-secondary); font-size:12px;">${currentLang === 'or' ? 'କୌଣସି କାମ ରେକର୍ଡ ନାହିଁ' : 'No job records found'}</p>`;
  } else {
    historyList.innerHTML = jobs.map(j => `
      <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:10px; margin-bottom:8px;">
        <div style="display:flex; justify-content:space-between; font-weight:600; font-size:13px;">
          <span>${j.workType}</span>
          <span>₹${j.finalAmount}</span>
        </div>
        <div style="font-size:11px; color:var(--text-secondary); margin-top:2px;">
          📅 ${j.date} • ⏱ ${formatDuration(j)} • 📍 ${j.location}
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:6px; font-size:11px;">
          <span>Paid: ₹${j.paidAmount} | Due: <b style="color:#dc2626;">₹${j.balanceAmount}</b></span>
          <span class="badge ${j.status === 'Paid' ? 'badge-paid' : (j.status === 'Partially Paid' ? 'badge-partial' : 'badge-pending')}">${j.status}</span>
        </div>
      </div>
    `).join('');
  }

  document.getElementById("modalCustomerProfile").style.display = "flex";
}

function renderCustomers(query = "") {
  const customers = getCustomers();
  const jobs = getJobs();
  const listEl = document.getElementById("listCustomers");

  const filtered = customers.filter(c => {
    const q = query.toLowerCase();
    return c.name.toLowerCase().includes(q) ||
           c.village.toLowerCase().includes(q) ||
           c.phone.toLowerCase().includes(q) ||
           c.id.toLowerCase().includes(q);
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `<p style="padding:16px; text-align:center; color:var(--text-secondary); font-size:13px;">${currentLang === 'or' ? 'କୌଣସି ଚାଷୀ ମିଳିଲେ ନାହିଁ' : 'No farmers found matching query'}</p>`;
    return;
  }

  listEl.innerHTML = filtered.map(c => {
    const custJobs = jobs.filter(j => j.customerId === c.id);
    let totalDue = 0;
    custJobs.forEach(j => { totalDue += Number(j.balanceAmount) || 0; });

    return `
      <div class="list-item" onclick="viewCustomerProfile('${c.id}')">
        <div>
          <div style="font-weight: 700; font-size: 14px;">${c.name} <span style="font-size:11px; font-weight:500; color:var(--text-secondary);">(${c.village})</span></div>
          <div style="font-size: 12px; color: var(--text-secondary);">📞 ${c.phone} • ${custJobs.length} Jobs</div>
        </div>
        <div style="text-align: right;">
          <div style="font-size: 11px; color: var(--text-secondary);">${currentLang === 'or' ? 'ବାକି' : 'Balance'}</div>
          <div style="font-weight: 700; font-size: 14px; color: ${totalDue > 0 ? '#dc2626' : '#15803d'};">
            ${totalDue > 0 ? `₹${totalDue.toLocaleString('en-IN')}` : '₹0 (Clear)'}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function populateCustomerSelect(query = "", preserveSelectedId = null) {
  const select = document.getElementById("workSelectCustomer");
  if (!select) return;
  const selectedId = preserveSelectedId !== null ? preserveSelectedId : select.value;
  const customers = getCustomers();
  const q = (query || "").trim().toLowerCase();

  const filtered = customers.filter(c => {
    if (!q) return true;
    return (c.name || "").toLowerCase().includes(q) ||
           (c.village || "").toLowerCase().includes(q) ||
           (c.phone || "").toLowerCase().includes(q) ||
           (c.id || "").toLowerCase().includes(q);
  });

  // Always keep currently selected customer in the options list so form value is never lost
  let listToRender = filtered;
  if (selectedId && !filtered.some(c => c.id === selectedId)) {
    const existing = customers.find(c => c.id === selectedId);
    if (existing) listToRender = [existing, ...filtered];
  }

  select.innerHTML = `<option value="">${I18N[currentLang].chooseCustomer}</option>` +
    listToRender.map(c => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)} - ${escapeHtml(c.village)} (${escapeHtml(c.phone)})</option>`).join('');

  if (selectedId && listToRender.some(c => c.id === selectedId)) {
    select.value = selectedId;
  }
}

// Payments & Receipts Management
function setupPaymentsManagement() {
  document.getElementById("btnOpenQuickPaymentModal").addEventListener("click", () => openReceivePaymentModal());
  document.getElementById("searchPayments").addEventListener("input", (e) => {
    renderPayments(e.target.value);
  });

  document.getElementById("paySelectJob").addEventListener("change", (e) => {
    const jobId = e.target.value;
    const jobs = getJobs();
    const job = jobs.find(j => j.id === jobId);
    const summaryBox = document.getElementById("payJobSummaryBox");

    if (job) {
      summaryBox.style.display = "block";
      document.getElementById("paySumCustomer").textContent = `${job.customerName} (${job.village})`;
      document.getElementById("paySumTotal").textContent = `₹${job.finalAmount.toLocaleString('en-IN')}`;
      document.getElementById("paySumPaid").textContent = `₹${job.paidAmount.toLocaleString('en-IN')}`;
      document.getElementById("paySumRemaining").textContent = `₹${job.balanceAmount.toLocaleString('en-IN')}`;
      document.getElementById("payAmountReceived").value = job.balanceAmount;
    } else {
      summaryBox.style.display = "none";
    }
  });

  document.getElementById("formReceivePayment").addEventListener("submit", (e) => {
    e.preventDefault();
    const jobId = document.getElementById("paySelectJob").value;
    const amount = parseFloat(document.getElementById("payAmountReceived").value) || 0;
    const date = document.getElementById("payDate").value || new Date().toISOString().split('T')[0];
    const method = document.getElementById("payMethod").value;
    const notes = document.getElementById("payNotes").value;

    const jobs = getJobs();
    const jobIdx = jobs.findIndex(j => j.id === jobId);
    const receiptNo = `RCP-${date.replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
    let newPayment;

    if (jobIdx !== -1) {
      const job = jobs[jobIdx];
      const priorPaid = Number(job.paidAmount) || 0;
      const newPaidTotal = priorPaid + amount;
      const newRemaining = Math.max(0, job.finalAmount - newPaidTotal);

      job.paidAmount = newPaidTotal;
      job.balanceAmount = newRemaining;
      if (newRemaining <= 0) job.status = "Paid";
      else job.status = "Partially Paid";

      jobs[jobIdx] = job;
      saveJobs(jobs);

      newPayment = {
        receiptNo,
        jobId: job.id,
        customerId: job.customerId,
        customerName: job.customerName,
        village: job.village,
        workType: job.workType,
        workDate: job.date,
        durationHours: job.durationHours,
        durationMinutes: getTotalMinutesFromRecord(job),
        totalJobAmount: job.finalAmount,
        priorPaid: priorPaid,
        amount: amount,
        remainingBalance: newRemaining,
        method: method,
        date: date,
        notes: notes
      };
    } else {
      newPayment = {
        receiptNo,
        jobId: "",
        customerId: "",
        customerName: notes || (currentLang === "or" ? "ସାଧାରଣ ପେମେଣ୍ଟ" : "General Payment"),
        village: "",
        workType: currentLang === "or" ? "ଟ୍ରାକ୍ଟର କାମ" : "Tractor Work",
        workDate: date,
        durationHours: 0,
        durationMinutes: 0,
        totalJobAmount: amount,
        priorPaid: 0,
        amount: amount,
        remainingBalance: 0,
        method: method,
        date: date,
        notes: notes
      };
    }

    const payments = getPayments();
    payments.unshift(newPayment);
    savePayments(payments);

    closeAllModals();
    renderPayments();
    renderDashboard();
    renderWorkRegister();

    // Show receipt dialog
    showReceiptModal(newPayment);
  });

  // Receipt modal buttons
  document.getElementById("btnPrintReceipt").addEventListener("click", () => {
    window.print();
  });

  document.getElementById("btnShareWhatsApp").addEventListener("click", () => {
    const custName = document.getElementById("recCustName").textContent;
    const receiptNo = document.getElementById("recReceiptNo").textContent;
    const amt = document.getElementById("recCurrentPaid").textContent;
    const bal = document.getElementById("recRemainingBalance").textContent;
    const work = document.getElementById("recWorkType").textContent;
    const owner = getOwner();

    const msg = encodeURIComponent(
      `🚜 *SMART TRACTOR SERVICES*\n` +
      `Payment Receipt: ${receiptNo}\n` +
      `Owner: ${owner.name} (${owner.tractorNo})\n` +
      `--------------------------------\n` +
      `Customer: ${custName}\n` +
      `Work: ${work}\n` +
      `Amount Received: ${amt}\n` +
      `Remaining Balance: ${bal}\n` +
      `--------------------------------\n` +
      `Thank you for your business!`
    );
    window.open(`https://api.whatsapp.com/send?text=${msg}`, '_blank');
  });
}

function openReceivePaymentModal() {
  const select = document.getElementById("paySelectJob");
  const jobs = getJobs();
  // Allow all jobs, prioritize pending
  const sortedJobs = [...jobs].sort((a,b) => (b.balanceAmount - a.balanceAmount));

  select.innerHTML = `<option value="">-- Choose Job / Pending Bill --</option>` +
    sortedJobs.map(j => `
      <option value="${j.id}">
        ${j.customerName} - ${j.workType} (Due: ₹${j.balanceAmount}) [${j.date}]
      </option>
    `).join('');

  document.getElementById("payJobSummaryBox").style.display = "none";
  document.getElementById("formReceivePayment").reset();
  document.getElementById("payDate").value = new Date().toISOString().split('T')[0];
  document.getElementById("modalPayment").style.display = "flex";
}

function openReceivePaymentForJob(jobId) {
  openReceivePaymentModal();
  document.getElementById("paySelectJob").value = jobId;
  const event = new Event('change');
  document.getElementById("paySelectJob").dispatchEvent(event);
}

function showReceiptModal(payment) {
  const owner = getOwner();
  document.getElementById("recOwnerName").textContent = `${owner.name || "Lalit Kumar"} • ${owner.tractorNo || "OD-02-AT-5678"}`;
  document.getElementById("recOwnerPhone").textContent = `Phone: ${owner.phone || "9876543210"}`;
  document.getElementById("recReceiptNo").textContent = payment.receiptNo;
  document.getElementById("recDate").textContent = payment.date;
  document.getElementById("recCustName").textContent = payment.customerName;
  document.getElementById("recVillage").textContent = payment.village;
  document.getElementById("recWorkType").textContent = payment.workType;
  document.getElementById("recWorkDate").textContent = payment.workDate;
  document.getElementById("recDuration").textContent = `${formatDuration(payment)} (${getTotalMinutesFromRecord(payment)} min)`;
  document.getElementById("recTotalAmount").textContent = formatCurrencyAmount(payment.totalJobAmount);
  document.getElementById("recPriorPaid").textContent = `₹${payment.priorPaid.toLocaleString('en-IN')}`;
  document.getElementById("recCurrentPaid").textContent = `₹${payment.amount.toLocaleString('en-IN')}`;
  document.getElementById("recPaymentMode").textContent = payment.method;
  document.getElementById("recRemainingBalance").textContent = `₹${payment.remainingBalance.toLocaleString('en-IN')}`;

  document.getElementById("modalReceipt").style.display = "flex";
}

function renderPayments(query = "") {
  const payments = getPayments();
  const listEl = document.getElementById("listPayments");

  const filtered = payments.filter(p => {
    const q = query.toLowerCase();
    return p.receiptNo.toLowerCase().includes(q) ||
           p.customerName.toLowerCase().includes(q) ||
           p.village.toLowerCase().includes(q) ||
           p.method.toLowerCase().includes(q);
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `<p style="padding:16px; text-align:center; color:var(--text-secondary); font-size:13px;">${currentLang === 'or' ? 'କୌଣସି ପେମେଣ୍ଟ ରେକର୍ଡ ନାହିଁ' : 'No payment transactions recorded yet'}</p>`;
    return;
  }

  listEl.innerHTML = filtered.map(p => `
    <div class="list-item" onclick='showReceiptModal(${JSON.stringify(p).replace(/'/g, "&apos;")})'>
      <div>
        <div style="font-weight: 700; font-size: 13px;">${p.customerName} <span style="font-size:11px; font-weight:normal; color:var(--text-secondary);">(${p.receiptNo})</span></div>
        <div style="font-size: 11px; color: var(--text-secondary);">${p.date} • ${p.method} • ${p.workType}</div>
      </div>
      <div style="text-align: right;">
        <div style="font-weight: 800; font-size: 14px; color: #15803d;">+ ₹${p.amount.toLocaleString('en-IN')}</div>
        <div style="font-size: 11px; color: var(--text-secondary);">Bal: ₹${p.remainingBalance}</div>
      </div>
    </div>
  `).join('');
}

// Work Register & Reports
function renderWorkRegister() {
  const jobs = getJobs();
  const listEl = document.getElementById("listWorkRegister");

  if (jobs.length === 0) {
    listEl.innerHTML = `<p style="padding:16px; text-align:center; color:var(--text-secondary); font-size:13px;">${currentLang === 'or' ? 'କୌଣସି କାମ ଖାତା ମିଳିଲା ନାହିଁ' : 'No work register records found'}</p>`;
    return;
  }

  listEl.innerHTML = jobs.map(j => `
    <div class="list-item">
      <div>
        <div style="font-weight: 700; font-size: 13px;">${j.customerName} • ${j.village}</div>
        <div style="font-size: 11px; color: var(--text-secondary);">
          📅 ${j.date} • ⏱ ${j.startTime}-${j.endTime} (${formatDuration(j)})${j.ratePerMinute ? ` • ₹${j.ratePerMinute}/min` : ""}
        </div>
        <div style="font-size: 11px; color: var(--primary); font-weight: 500;">
          🚜 ${j.workType} • 📍 ${j.location}
        </div>
      </div>
      <div style="text-align: right;">
        <div style="font-weight: 700; font-size: 14px;">₹${j.finalAmount}</div>
        <div style="font-size: 11px; color: #dc2626;">Due: ₹${j.balanceAmount}</div>
        <span class="badge ${j.status === 'Paid' ? 'badge-paid' : (j.status === 'Partially Paid' ? 'badge-partial' : 'badge-pending')}" style="font-size:10px;">${j.status}</span>
      </div>
    </div>
  `).join('');
}

function setupReports() {
  // Tab toggle between Work Register and Analytics
  const tabReg = document.getElementById("tabBtnRegister");
  const tabAna = document.getElementById("tabBtnAnalytics");
  const viewReg = document.getElementById("viewWorkRegister");
  const viewAna = document.getElementById("viewAnalytics");

  tabReg.addEventListener("click", () => {
    tabReg.classList.add("active");
    tabAna.classList.remove("active");
    viewReg.style.display = "block";
    viewAna.style.display = "none";
  });

  tabAna.addEventListener("click", () => {
    tabAna.classList.add("active");
    tabReg.classList.remove("active");
    viewReg.style.display = "none";
    viewAna.style.display = "block";
    renderAnalytics();
  });

  // Export PDF (Print trigger)
  document.getElementById("btnExportPdf").addEventListener("click", () => {
    window.print();
  });

  // Export Excel / CSV
  document.getElementById("btnExportExcel").addEventListener("click", () => {
    const jobs = getJobs();
    let csv = "Job ID,Customer Name,Village,Field Location,Date,Work Type,Start Time,End Time,Hours,Total Minutes,Fee Per Min,Base Charge,Extra Charge,Discount,Final Bill,Amount Paid,Pending Balance,Status\n";
    jobs.forEach(j => {
      const totalMins = getTotalMinutesFromRecord(j);
      const rateMin = j.ratePerMinute != null ? j.ratePerMinute : "";
      csv += `"${j.id}","${j.customerName}","${j.village}","${j.location}","${j.date}","${j.workType}","${j.startTime}","${j.endTime}",${j.durationHours},${totalMins},${rateMin},${j.baseCharge},${j.extraCharge},${j.discount},${j.finalAmount},${j.paidAmount},${j.balanceAmount},"${j.status}"\n`;
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `SmartTractorManager_Jobs_${new Date().toISOString().slice(0,10)}.csv`;
    link.click();
  });
}

function renderAnalytics() {
  const jobs = getJobs();

  // 1. Customer-wise Earnings
  const custMap = {};
  jobs.forEach(j => {
    custMap[j.customerName] = (custMap[j.customerName] || 0) + Number(j.finalAmount || 0);
  });
  const topCusts = Object.entries(custMap).sort((a,b) => b[1] - a[1]);
  document.getElementById("analyticsCustomerList").innerHTML = topCusts.map(([name, amt]) => `
    <div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid #f1f5f9; font-size:13px;">
      <span style="font-weight:600;">${name}</span>
      <span style="font-weight:700; color:#15803d;">₹${amt.toLocaleString('en-IN')}</span>
    </div>
  `).join('') || '<p style="font-size:12px; color:var(--text-secondary);">No data</p>';

  // 2. Village-wise work count
  const villageMap = {};
  jobs.forEach(j => {
    villageMap[j.village] = (villageMap[j.village] || 0) + 1;
  });
  const topVillages = Object.entries(villageMap).sort((a,b) => b[1] - a[1]);
  document.getElementById("analyticsVillageList").innerHTML = topVillages.map(([v, count]) => `
    <div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid #f1f5f9; font-size:13px;">
      <span>${v}</span>
      <span style="font-weight:700;">${count} Jobs</span>
    </div>
  `).join('') || '<p style="font-size:12px; color:var(--text-secondary);">No data</p>';

  // 3. Work-type revenue
  const typeMap = {};
  jobs.forEach(j => {
    typeMap[j.workType] = (typeMap[j.workType] || 0) + Number(j.finalAmount || 0);
  });
  const topTypes = Object.entries(typeMap).sort((a,b) => b[1] - a[1]);
  document.getElementById("analyticsWorkTypeList").innerHTML = topTypes.map(([t, amt]) => `
    <div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid #f1f5f9; font-size:13px;">
      <span>${t}</span>
      <span style="font-weight:700; color:#0369a1;">₹${amt.toLocaleString('en-IN')}</span>
    </div>
  `).join('') || '<p style="font-size:12px; color:var(--text-secondary);">No data</p>';
}

// Expenses Management
function setupExpenses() {
  document.getElementById("formExpense").addEventListener("submit", (e) => {
    e.preventDefault();
    const category = document.getElementById("expCategory").value;
    const amount = parseFloat(document.getElementById("expAmount").value) || 0;
    const date = document.getElementById("expDate").value || new Date().toISOString().split('T')[0];
    const description = document.getElementById("expDescription").value;

    const newExpense = {
      id: `EXP-${Date.now().toString().slice(-4)}`,
      category,
      amount,
      date,
      description
    };

    const expenses = getExpenses();
    expenses.unshift(newExpense);
    saveExpenses(expenses);

    closeAllModals();
    renderDashboard();
    alert(currentLang === 'or' ? "ଖର୍ଚ୍ଚ ସଫଳତାର ସହ ଲେଖାଗଲା!" : "Business expense recorded successfully!");
  });
}

function openExpenseModal() {
  document.getElementById("formExpense").reset();
  document.getElementById("expDate").value = new Date().toISOString().split('T')[0];
  document.getElementById("modalExpense").style.display = "flex";
}

// Settings
function setupSettingsAndBackup() {
  const formChangePin = document.getElementById("formChangePin");
  if (formChangePin) {
    formChangePin.addEventListener("submit", (e) => {
    e.preventDefault();
    const oldPin = document.getElementById("inputOldPin").value;
    const newPin = document.getElementById("inputNewPin").value;
    const o = getOwner();

    if (oldPin !== (o.pin || "1234")) {
      alert(currentLang === 'or' ? "ପୁରୁଣା ପିନ୍ ଭୁଲ୍ ଅଛି!" : "Current PIN is incorrect!");
      return;
    }
    if (newPin.length < 4) {
      alert(currentLang === 'or' ? "ନୂଆ ପିନ୍ ଅତିକମରେ ୪-ଅଙ୍କ ହେବା ଆବଶ୍ୟକ।" : "New PIN must be at least 4 digits.");
      return;
    }

    o.pin = newPin;
    saveOwner(o);
    e.target.reset();
    alert(currentLang === 'or' ? "ସୁରକ୍ଷା ପିନ୍ ସଫଳତାର ସହ ବଦଳାଗଲା!" : "Security PIN updated successfully!");
    });
  }
}

// Modal closing helpers
function closeAllModals() {
  document.querySelectorAll(".modal-backdrop").forEach(m => m.style.display = "none");
}

document.querySelectorAll(".close-modal").forEach(btn => {
  btn.addEventListener("click", () => closeAllModals());
});

window.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal-backdrop")) {
    closeAllModals();
  }
});
