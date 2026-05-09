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
const DEFAULT_API_BASE_URL = "http://localhost:3000";

function unwrapApiData(json) {
  const data = json?.data ?? json;
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.rows)) return data.rows;
  if (Array.isArray(data?.data)) return data.data;
  return data;
}

function toNumber(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function normalizeCustomer(customer) {
  return {
    id: toNumber(customer.id),
    name: customer.name || "-",
    phone: customer.phone || "",
    address: customer.address || "",
    membership: customer.membership || "regular",
    points: toNumber(customer.points),
    totalTransactions: toNumber(customer.total_transactions ?? customer.totalTransactions),
  };
}

function normalizeService(service) {
  return {
    id: toNumber(service.id),
    name: service.name || "-",
    price: toNumber(service.price),
    duration: service.duration || "-",
    active: Boolean(service.is_active ?? service.active ?? true),
  };
}

function normalizeOrder(order) {
  return {
    id: toNumber(order.id),
    invoice: order.invoice || "-",
    customerId: toNumber(order.customer_id ?? order.customerId),
    serviceId: toNumber(order.service_id ?? order.serviceId),
    weight: toNumber(order.weight),
    total: toNumber(order.total),
    status: order.status || "Diterima",
    notes: order.notes || "",
    createdAt: (order.created_at || order.createdAt || "").slice(0, 10),
    dueAt: order.due_at || order.dueAt || "",
  };
}

function normalizePayment(payment) {
  return {
    id: toNumber(payment.id),
    orderId: toNumber(payment.order_id ?? payment.orderId),
    method: payment.method || "Cash",
    amount: toNumber(payment.amount),
    status: payment.status || "Unpaid",
  };
}

function normalizeStaff(person) {
  return {
    id: toNumber(person.id),
    name: person.name || "-",
    contact: person.contact || "",
    role: person.role || "operator",
    shift: person.shift || "pagi",
  };
}

function normalizeDelivery(delivery) {
  return {
    id: toNumber(delivery.id),
    orderId: toNumber(delivery.order_id ?? delivery.orderId),
    type: delivery.type || "Pickup",
    schedule: delivery.schedule_at || delivery.schedule || "",
    courier: delivery.courier_name || delivery.courier || delivery.staff_name || "-",
    status: delivery.status || "Pickup",
  };
}

function normalizeExpense(expense) {
  return {
    id: toNumber(expense.id),
    title: expense.title || "-",
    amount: toNumber(expense.amount),
    date: expense.expense_date || expense.date || "",
  };
}

function normalizePromo(promo) {
  return {
    id: toNumber(promo.id),
    code: promo.code || "-",
    type: promo.type || "Diskon",
    value: toNumber(promo.value),
    active: Boolean(promo.is_active ?? promo.active ?? true),
  };
}

function laundryApp() {
  return {
    isAuthenticated: false,
    activeView: "dashboard",
    role: "admin",
    loginError: "",
    apiError: "",
    isLoading: false,
    isSaving: false,
    apiBaseUrl: localStorage.getItem("laundry_api_base_url") || DEFAULT_API_BASE_URL,
    token: localStorage.getItem("laundry_api_token") || "",
    outletId: Number(localStorage.getItem("laundry_outlet_id") || 1),
    loginForm: { email: "", password: "" },
    currentUser: null,
    search: "",
    statusFilter: "Semua",
    paymentFilter: "Semua",
    selectedInvoice: null,
    outlet: {
      name: "Laundry Management",
      phone: "",
      address: "",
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
    customers: [],
    services: [],
    orders: [],
    payments: [],
    expenses: [],
    staff: [],
    deliveries: [],
    promos: [],
    newOrder: { customerId: 1, serviceId: 2, weight: 1, notes: "" },
    newCustomer: { name: "", phone: "", address: "", membership: "Regular" },
    newService: { name: "", price: 0, duration: "1 hari" },
    newStaff: { name: "", contact: "", role: "Operator", shift: "Pagi" },
    newPromo: { code: "", type: "Diskon", value: 0 },
    statuses: ORDER_STATUSES,
    deliveryStatuses: DELIVERY_STATUSES,

    init() {
      if (this.token) {
        this.restoreSession();
      }
      this.$nextTick(() => {
        if (window.lucide) window.lucide.createIcons();
      });
    },

    async apiRequest(path, options = {}) {
      const url = `${this.apiBaseUrl.replace(/\/$/, "")}${path}`;
      const headers = {
        Accept: "application/json",
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...(this.token ? { Authorization: `Bearer ${this.token}` } : {}),
        ...(options.headers || {}),
      };

      const response = await fetch(url, {
        ...options,
        headers,
        body: options.body && typeof options.body !== "string" ? JSON.stringify(options.body) : options.body,
      });

      const text = await response.text();
      const json = text ? JSON.parse(text) : {};
      if (!response.ok) {
        throw new Error(json.message || json.error || `Request gagal (${response.status})`);
      }

      return json;
    },

    buildQuery(params) {
      const query = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") query.set(key, value);
      });
      const stringified = query.toString();
      return stringified ? `?${stringified}` : "";
    },

    setApiError(error) {
      this.apiError = error?.message || "Terjadi kesalahan saat menghubungi API.";
    },

    clearApiError() {
      this.apiError = "";
    },

    async restoreSession() {
      try {
        this.isLoading = true;
        const json = await this.apiRequest("/api/auth/me");
        const user = unwrapApiData(json);
        this.currentUser = {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        };
        this.role = user.role || this.role;
        this.outletId = Number(user.outlet_id || this.outletId || 1);
        this.isAuthenticated = true;
        await this.loadInitialData();
      } catch (error) {
        this.token = "";
        localStorage.removeItem("laundry_api_token");
      } finally {
        this.isLoading = false;
      }
    },

    async loadInitialData() {
      this.clearApiError();
      this.isLoading = true;
      try {
        await Promise.all([
          this.loadCustomers(),
          this.loadServices(),
          this.loadStaff(),
          this.loadExpenses(),
          this.loadPromos(),
          this.loadDeliveries(),
          this.loadOrders(),
        ]);
        await this.loadPayments();
        this.refreshIcons();
      } catch (error) {
        this.setApiError(error);
      } finally {
        this.isLoading = false;
      }
    },

    async loadCustomers() {
      const json = await this.apiRequest(`/api/resources/customers${this.buildQuery({ outlet_id: this.outletId, search: "" })}`);
      this.customers = (unwrapApiData(json) || []).map(normalizeCustomer);
      this.newOrder.customerId = this.customers[0]?.id || this.newOrder.customerId;
    },

    async loadServices() {
      const json = await this.apiRequest(`/api/resources/services${this.buildQuery({ outlet_id: this.outletId, is_active: 1 })}`);
      this.services = (unwrapApiData(json) || []).map(normalizeService);
      this.newOrder.serviceId = this.services[0]?.id || this.newOrder.serviceId;
    },

    async loadOrders() {
      const json = await this.apiRequest(`/api/orders${this.buildQuery({ outlet_id: this.outletId, status: this.statusFilter, search: this.search })}`);
      this.orders = (unwrapApiData(json) || []).map(normalizeOrder);
    },

    async loadPayments() {
      const orderIds = this.orders.map((order) => order.id).filter(Boolean);
      if (!orderIds.length) {
        this.payments = [];
        return;
      }

      const paymentGroups = await Promise.all(
        orderIds.map(async (orderId) => {
          const json = await this.apiRequest(`/api/payments${this.buildQuery({ order_id: orderId })}`);
          return unwrapApiData(json) || [];
        }),
      );
      this.payments = paymentGroups.flat().map(normalizePayment);
    },

    async loadStaff() {
      const json = await this.apiRequest(`/api/resources/staff${this.buildQuery({ outlet_id: this.outletId, is_active: 1 })}`);
      this.staff = (unwrapApiData(json) || []).map(normalizeStaff);
    },

    async loadExpenses() {
      const range = this.currentMonthRange;
      const json = await this.apiRequest(`/api/resources/expenses${this.buildQuery({ outlet_id: this.outletId, start_date: range.start, end_date: range.end })}`);
      this.expenses = (unwrapApiData(json) || []).map(normalizeExpense);
    },

    async loadDeliveries(status = "") {
      const json = await this.apiRequest(`/api/resources/deliveries${this.buildQuery({ status })}`);
      this.deliveries = (unwrapApiData(json) || []).map(normalizeDelivery);
    },

    async loadPromos() {
      const json = await this.apiRequest(`/api/resources/promos${this.buildQuery({ outlet_id: this.outletId, is_active: 1 })}`);
      this.promos = (unwrapApiData(json) || []).map(normalizePromo);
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

    get currentMonthRange() {
      const now = new Date();
      const start = new Date(now.getFullYear(), now.getMonth(), 1);
      const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      const format = (date) => date.toISOString().slice(0, 10);
      return { start: format(start), end: format(end) };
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

    async login() {
      const email = this.loginForm.email.trim().toLowerCase();
      this.loginError = "";
      this.clearApiError();
      this.isSaving = true;

      try {
        const json = await this.apiRequest("/api/auth/login", {
          method: "POST",
          body: { email, password: this.loginForm.password },
        });
        const data = unwrapApiData(json);
        const token = data.token || json.token;
        if (!token) throw new Error("Token tidak ditemukan dari respons login.");

        this.token = token;
        localStorage.setItem("laundry_api_base_url", this.apiBaseUrl);
        localStorage.setItem("laundry_api_token", token);

        let profile = data.user || data.profile || data;
        if (!profile.role) {
          const meJson = await this.apiRequest("/api/auth/me");
          profile = unwrapApiData(meJson);
        }
        this.currentUser = {
          id: profile.id,
          name: profile.name || email,
          email: profile.email || email,
          role: profile.role || this.role,
        };
        this.role = this.currentUser.role;
        this.outletId = Number(profile.outlet_id || this.outletId || 1);
        localStorage.setItem("laundry_outlet_id", String(this.outletId));

        this.activeView = this.availableViews[0]?.id || "dashboard";
        this.isAuthenticated = true;
        await this.loadInitialData();
      } catch (error) {
        this.loginError = error.message || "Email atau password tidak sesuai.";
      } finally {
        this.isSaving = false;
      }
    },

    logout() {
      this.isAuthenticated = false;
      this.currentUser = null;
      this.token = "";
      this.activeView = "dashboard";
      this.loginForm.password = "";
      this.loginError = "";
      this.clearApiError();
      localStorage.removeItem("laundry_api_token");
      this.refreshIcons();
    },

    async addOrder() {
      this.clearApiError();
      this.isSaving = true;
      try {
        const json = await this.apiRequest("/api/orders", {
          method: "POST",
          body: {
            outlet_id: this.outletId,
            customer_id: Number(this.newOrder.customerId),
            service_id: Number(this.newOrder.serviceId),
            weight: Number(this.newOrder.weight),
            discount_amount: 0,
            notes: this.newOrder.notes,
            created_by: this.currentUser?.id || 1,
            payment_method: "Cash",
            payment_amount: 0,
            payment_status: "Unpaid",
          },
        });
        const order = normalizeOrder(unwrapApiData(json));
        this.orders.unshift(order);
        await this.loadPayments();
        this.selectedInvoice = order.invoice;
        this.newOrder = { customerId: this.customers[0]?.id || 1, serviceId: this.services[0]?.id || 1, weight: 1, notes: "" };
      } catch (error) {
        this.setApiError(error);
      } finally {
        this.isSaving = false;
        this.refreshIcons();
      }
    },

    async addCustomer() {
      if (!this.newCustomer.name || !this.newCustomer.phone) return;
      this.clearApiError();
      this.isSaving = true;
      try {
        const json = await this.apiRequest("/api/resources/customers", {
          method: "POST",
          body: {
            outlet_id: this.outletId,
            name: this.newCustomer.name,
            phone: this.newCustomer.phone,
            address: this.newCustomer.address,
            membership: this.newCustomer.membership.toLowerCase(),
          },
        });
        this.customers.unshift(normalizeCustomer(unwrapApiData(json)));
        this.newCustomer = { name: "", phone: "", address: "", membership: "Regular" };
      } catch (error) {
        this.setApiError(error);
      } finally {
        this.isSaving = false;
      }
    },

    async addService() {
      if (!this.newService.name || Number(this.newService.price) <= 0) return;
      this.clearApiError();
      this.isSaving = true;
      try {
        const json = await this.apiRequest("/api/resources/services", {
          method: "POST",
          body: {
            outlet_id: this.outletId,
            name: this.newService.name,
            price: Number(this.newService.price),
            duration: this.newService.duration,
            is_active: 1,
          },
        });
        this.services.unshift(normalizeService(unwrapApiData(json)));
        this.newService = { name: "", price: 0, duration: "1 hari" };
      } catch (error) {
        this.setApiError(error);
      } finally {
        this.isSaving = false;
      }
    },

    async addStaff() {
      if (!this.newStaff.name) return;
      this.clearApiError();
      this.isSaving = true;
      try {
        const json = await this.apiRequest("/api/resources/staff", {
          method: "POST",
          body: {
            outlet_id: this.outletId,
            name: this.newStaff.name,
            contact: this.newStaff.contact,
            role: this.newStaff.role.toLowerCase(),
            shift: this.newStaff.shift.toLowerCase(),
            is_active: 1,
          },
        });
        this.staff.unshift(normalizeStaff(unwrapApiData(json)));
        this.newStaff = { name: "", contact: "", role: "Operator", shift: "Pagi" };
      } catch (error) {
        this.setApiError(error);
      } finally {
        this.isSaving = false;
      }
    },

    async addPromo() {
      if (!this.newPromo.code) return;
      this.clearApiError();
      this.isSaving = true;
      try {
        const json = await this.apiRequest("/api/resources/promos", {
          method: "POST",
          body: {
            outlet_id: this.outletId,
            code: this.newPromo.code,
            type: this.newPromo.type,
            value: Number(this.newPromo.value),
            is_active: 1,
          },
        });
        this.promos.unshift(normalizePromo(unwrapApiData(json)));
        this.newPromo = { code: "", type: "Diskon", value: 0 };
      } catch (error) {
        this.setApiError(error);
      } finally {
        this.isSaving = false;
      }
    },

    async setOrderStatus(order, status) {
      const previousStatus = order.status;
      order.status = status;
      this.clearApiError();
      try {
        await this.apiRequest(`/api/orders/${order.id}`, {
          method: "PATCH",
          body: { status },
        });
        if (status === "Selesai") await this.loadPayments();
      } catch (error) {
        order.status = previousStatus;
        this.setApiError(error);
      }
    },

    async cancelOrder(orderId) {
      this.clearApiError();
      try {
        await this.apiRequest(`/api/orders/${orderId}`, { method: "DELETE" });
        this.orders = this.orders.filter((order) => order.id !== orderId);
        this.payments = this.payments.filter((payment) => payment.orderId !== orderId);
      } catch (error) {
        this.setApiError(error);
      }
    },

    async savePayment(payment) {
      this.clearApiError();
      try {
        await this.apiRequest(`/api/payments/${payment.id}`, {
          method: "PATCH",
          body: {
            method: payment.method,
            amount: Number(payment.amount),
            status: payment.status,
          },
        });
      } catch (error) {
        this.setApiError(error);
        await this.loadPayments();
      }
    },

    async saveDelivery(delivery) {
      this.clearApiError();
      try {
        await this.apiRequest(`/api/resources/deliveries/${delivery.id}`, {
          method: "PATCH",
          body: { status: delivery.status },
        });
      } catch (error) {
        this.setApiError(error);
        await this.loadDeliveries();
      }
    },

    async saveService(service) {
      this.clearApiError();
      try {
        await this.apiRequest(`/api/resources/services/${service.id}`, {
          method: "PATCH",
          body: { is_active: service.active ? 1 : 0 },
        });
      } catch (error) {
        this.setApiError(error);
        service.active = !service.active;
      }
    },

    async savePromo(promo) {
      this.clearApiError();
      try {
        await this.apiRequest(`/api/resources/promos/${promo.id}`, {
          method: "PATCH",
          body: { is_active: promo.active ? 1 : 0 },
        });
      } catch (error) {
        this.setApiError(error);
        promo.active = !promo.active;
      }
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
