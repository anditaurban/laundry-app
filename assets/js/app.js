const ORDER_STATUSES = [
  "Diterima",
  "Dicuci",
  "Dikeringkan",
  "Disetrika",
  "Siap diambil",
  "Selesai",
  "Diantar",
];

const DELIVERY_STATUSES = ["Pickup", "Process", "Delivery", "Completed"];

function laundryApp() {
  return {
    isAuthenticated: false,
    activeView: "dashboard",
    role: "admin",
    loginError: "",
    loginForm: { email: "admin@laundry.test", password: "password" },
    currentUser: null,
    search: "",
    statusFilter: "Semua",
    paymentFilter: "Semua",
    selectedInvoice: null,
    outlet: {
      name: "Andita Laundry",
      phone: "021-7788-0190",
      address: "Jl. Melati No. 12, Jakarta",
      invoicePrefix: "LND",
    },
    views: [
      { id: "dashboard", label: "Dashboard", roles: ["admin", "kasir", "operator", "owner"], icon: "layout-dashboard" },
      { id: "orders", label: "Order", roles: ["admin", "kasir", "operator"], icon: "receipt-text" },
      { id: "customers", label: "Pelanggan", roles: ["admin", "kasir"], icon: "users" },
      { id: "services", label: "Layanan", roles: ["admin"], icon: "shirt" },
      { id: "staff", label: "Karyawan", roles: ["admin"], icon: "id-card" },
      { id: "payments", label: "Pembayaran", roles: ["admin", "kasir", "owner"], icon: "wallet-cards" },
      { id: "delivery", label: "Pickup", roles: ["admin", "kasir", "operator"], icon: "truck" },
      { id: "reports", label: "Laporan", roles: ["admin", "owner"], icon: "bar-chart-3" },
      { id: "promos", label: "Promo", roles: ["admin", "kasir"], icon: "badge-percent" },
      { id: "settings", label: "Pengaturan", roles: ["admin"], icon: "settings" },
    ],
    users: [
      { id: 1, name: "Admin Laundry", email: "admin@laundry.test", password: "password", role: "admin" },
      { id: 2, name: "Ayu Kasir", email: "kasir@laundry.test", password: "password", role: "kasir" },
      { id: 3, name: "Yoga Operator", email: "operator@laundry.test", password: "password", role: "operator" },
      { id: 4, name: "Owner Outlet", email: "owner@laundry.test", password: "password", role: "owner" },
    ],
    customers: [
      { id: 1, name: "Raka Putra", phone: "0812-3000-1100", address: "Kemang Timur 8", membership: "Gold", points: 240 },
      { id: 2, name: "Dian Maharani", phone: "0817-4400-2388", address: "Cipete Raya 22", membership: "Silver", points: 120 },
      { id: 3, name: "Bima Santoso", phone: "0858-9110-5521", address: "Pondok Indah 5", membership: "Regular", points: 45 },
    ],
    services: [
      { id: 1, name: "Cuci Kering", price: 7000, duration: "2 hari", active: true },
      { id: 2, name: "Cuci Setrika", price: 10000, duration: "2 hari", active: true },
      { id: 3, name: "Setrika Saja", price: 6000, duration: "1 hari", active: true },
      { id: 4, name: "Dry Cleaning", price: 28000, duration: "3 hari", active: true },
      { id: 5, name: "Express", price: 18000, duration: "8 jam", active: true },
    ],
    orders: [
      { id: 1, invoice: "LND-20260509-001", customerId: 1, serviceId: 2, weight: 4.2, total: 42000, status: "Dicuci", notes: "Pisahkan pakaian putih", createdAt: "2026-05-09", dueAt: "2026-05-11" },
      { id: 2, invoice: "LND-20260509-002", customerId: 2, serviceId: 5, weight: 2.5, total: 45000, status: "Siap diambil", notes: "Express", createdAt: "2026-05-09", dueAt: "2026-05-09" },
      { id: 3, invoice: "LND-20260508-014", customerId: 3, serviceId: 1, weight: 6, total: 42000, status: "Selesai", notes: "Antar sore", createdAt: "2026-05-08", dueAt: "2026-05-10" },
    ],
    payments: [
      { id: 1, orderId: 1, method: "QRIS", amount: 20000, status: "Partial" },
      { id: 2, orderId: 2, method: "Cash", amount: 45000, status: "Paid" },
      { id: 3, orderId: 3, method: "Transfer", amount: 42000, status: "Paid" },
    ],
    expenses: [
      { id: 1, title: "Deterjen", amount: 175000, date: "2026-05-09" },
      { id: 2, title: "Listrik", amount: 320000, date: "2026-05-08" },
    ],
    staff: [
      { id: 1, name: "Ayu Lestari", contact: "0812-8899-0011", role: "Kasir", shift: "Pagi" },
      { id: 2, name: "Yoga Pratama", contact: "0815-7770-1100", role: "Operator", shift: "Siang" },
      { id: 3, name: "Nina Safitri", contact: "0821-4560-9900", role: "Kurir", shift: "Pagi" },
    ],
    deliveries: [
      { id: 1, orderId: 2, type: "Pickup", schedule: "2026-05-09 14:00", courier: "Nina Safitri", status: "Completed" },
      { id: 2, orderId: 3, type: "Delivery", schedule: "2026-05-10 16:30", courier: "Nina Safitri", status: "Delivery" },
    ],
    promos: [
      { id: 1, code: "HEMAT10", type: "Diskon", value: 10, active: true },
      { id: 2, code: "CASHBACK5", type: "Cashback", value: 5, active: true },
    ],
    newOrder: { customerId: 1, serviceId: 2, weight: 1, notes: "" },
    newCustomer: { name: "", phone: "", address: "", membership: "Regular" },
    newService: { name: "", price: 0, duration: "1 hari" },
    newStaff: { name: "", contact: "", role: "Operator", shift: "Pagi" },
    newPromo: { code: "", type: "Diskon", value: 0 },
    statuses: ORDER_STATUSES,
    deliveryStatuses: DELIVERY_STATUSES,

    init() {
      this.$nextTick(() => {
        if (window.lucide) window.lucide.createIcons();
      });
    },

    get availableViews() {
      return this.views.filter((view) => view.roles.includes(this.role));
    },

    get currentRoleLabel() {
      const labels = { admin: "Admin", kasir: "Kasir", operator: "Operator", owner: "Owner" };
      return labels[this.role] || this.role;
    },

    get filteredOrders() {
      const term = this.search.trim().toLowerCase();
      return this.orders.filter((order) => {
        const customer = this.customerName(order.customerId).toLowerCase();
        const matchesSearch = !term || order.invoice.toLowerCase().includes(term) || customer.includes(term);
        const matchesStatus = this.statusFilter === "Semua" || order.status === this.statusFilter;
        return matchesSearch && matchesStatus;
      });
    },

    get filteredPayments() {
      return this.payments.filter((payment) => this.paymentFilter === "Semua" || payment.status === this.paymentFilter);
    },

    get activeOrders() {
      return this.orders.filter((order) => !["Selesai", "Diantar"].includes(order.status));
    },

    get completedOrders() {
      return this.orders.filter((order) => ["Selesai", "Diantar"].includes(order.status));
    },

    get revenue() {
      return this.payments.filter((payment) => payment.status === "Paid").reduce((sum, payment) => sum + payment.amount, 0);
    },

    get receivable() {
      const paid = this.payments.reduce((sum, payment) => sum + payment.amount, 0);
      const billed = this.orders.reduce((sum, order) => sum + order.total, 0);
      return Math.max(billed - paid, 0);
    },

    get expensesTotal() {
      return this.expenses.reduce((sum, expense) => sum + expense.amount, 0);
    },

    get selectedOrder() {
      return this.orders.find((order) => order.invoice === this.selectedInvoice) || this.orders[0];
    },

    get nextInvoice() {
      const sequence = String(this.orders.length + 1).padStart(3, "0");
      return `${this.outlet.invoicePrefix}-20260509-${sequence}`;
    },

    get newOrderTotal() {
      return this.servicePrice(this.newOrder.serviceId) * Number(this.newOrder.weight || 0);
    },

    customerName(id) {
      return this.customers.find((customer) => customer.id === Number(id))?.name || "-";
    },

    serviceName(id) {
      return this.services.find((service) => service.id === Number(id))?.name || "-";
    },

    servicePrice(id) {
      return this.services.find((service) => service.id === Number(id))?.price || 0;
    },

    paymentFor(orderId) {
      return this.payments.find((payment) => payment.orderId === orderId) || { method: "-", amount: 0, status: "Unpaid" };
    },

    formatCurrency(value) {
      return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value || 0);
    },

    fillLogin(user) {
      this.loginForm = { email: user.email, password: user.password };
      this.loginError = "";
    },

    login() {
      const email = this.loginForm.email.trim().toLowerCase();
      const user = this.users.find((item) => item.email === email && item.password === this.loginForm.password);
      if (!user) {
        this.loginError = "Email atau password tidak sesuai.";
        return;
      }

      this.currentUser = { id: user.id, name: user.name, email: user.email, role: user.role };
      this.role = user.role;
      this.activeView = this.availableViews[0]?.id || "dashboard";
      this.isAuthenticated = true;
      this.loginError = "";
      this.refreshIcons();
    },

    logout() {
      this.isAuthenticated = false;
      this.currentUser = null;
      this.activeView = "dashboard";
      this.loginForm.password = "";
      this.loginError = "";
      this.refreshIcons();
    },

    addOrder() {
      const id = this.orders.length ? Math.max(...this.orders.map((order) => order.id)) + 1 : 1;
      const order = {
        id,
        invoice: this.nextInvoice,
        customerId: Number(this.newOrder.customerId),
        serviceId: Number(this.newOrder.serviceId),
        weight: Number(this.newOrder.weight),
        total: this.newOrderTotal,
        status: "Diterima",
        notes: this.newOrder.notes,
        createdAt: "2026-05-09",
        dueAt: "2026-05-11",
      };
      this.orders.unshift(order);
      this.payments.unshift({ id, orderId: id, method: "Cash", amount: 0, status: "Unpaid" });
      this.selectedInvoice = order.invoice;
      this.newOrder = { customerId: this.customers[0]?.id || 1, serviceId: this.services[0]?.id || 1, weight: 1, notes: "" };
      this.refreshIcons();
    },

    addCustomer() {
      if (!this.newCustomer.name || !this.newCustomer.phone) return;
      const id = this.customers.length ? Math.max(...this.customers.map((customer) => customer.id)) + 1 : 1;
      this.customers.unshift({ id, ...this.newCustomer, points: 0 });
      this.newCustomer = { name: "", phone: "", address: "", membership: "Regular" };
    },

    addService() {
      if (!this.newService.name || Number(this.newService.price) <= 0) return;
      const id = this.services.length ? Math.max(...this.services.map((service) => service.id)) + 1 : 1;
      this.services.unshift({ id, ...this.newService, price: Number(this.newService.price), active: true });
      this.newService = { name: "", price: 0, duration: "1 hari" };
    },

    addStaff() {
      if (!this.newStaff.name) return;
      const id = this.staff.length ? Math.max(...this.staff.map((person) => person.id)) + 1 : 1;
      this.staff.unshift({ id, ...this.newStaff });
      this.newStaff = { name: "", contact: "", role: "Operator", shift: "Pagi" };
    },

    addPromo() {
      if (!this.newPromo.code) return;
      const id = this.promos.length ? Math.max(...this.promos.map((promo) => promo.id)) + 1 : 1;
      this.promos.unshift({ id, ...this.newPromo, value: Number(this.newPromo.value), active: true });
      this.newPromo = { code: "", type: "Diskon", value: 0 };
    },

    setOrderStatus(order, status) {
      order.status = status;
      if (status === "Selesai") {
        const payment = this.paymentFor(order.id);
        payment.amount = order.total;
        payment.status = "Paid";
      }
    },

    cancelOrder(orderId) {
      this.orders = this.orders.filter((order) => order.id !== orderId);
      this.payments = this.payments.filter((payment) => payment.orderId !== orderId);
    },

    printInvoice(order) {
      this.selectedInvoice = order.invoice;
      setTimeout(() => window.print(), 50);
    },

    refreshIcons() {
      this.$nextTick(() => {
        if (window.lucide) window.lucide.createIcons();
      });
    },
  };
}
