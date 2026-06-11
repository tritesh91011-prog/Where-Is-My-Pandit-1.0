const OWNER_PHONE = "917828715882";
const OWNER_UPI = "7828715882@ptsbi";
const STORAGE_KEY = "whereIsMyPanditMarketplaceV1";

const deityImages = {
  vishnu: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Vishnu_Lakshmi_on_Garuda.jpg/640px-Vishnu_Lakshmi_on_Garuda.jpg",
  shiva: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Shiva_Bangalore.jpg/640px-Shiva_Bangalore.jpg",
  lakshmi: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Lakshmi_Narayana_at_Badami_cave_3.jpg/640px-Lakshmi_Narayana_at_Badami_cave_3.jpg",
  devi: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Durga_Puja_Pandal_Kolkata.jpg/640px-Durga_Puja_Pandal_Kolkata.jpg",
  ganesh: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Ganesha_Basohli_miniature_circa_1730_Dubost_p73.jpg/640px-Ganesha_Basohli_miniature_circa_1730_Dubost_p73.jpg",
  hanuman: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Hanuman_statue%2C_Delhi.jpg/640px-Hanuman_statue%2C_Delhi.jpg",
  navagraha: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Navagraha.jpg/640px-Navagraha.jpg",
  temple: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Kandariya_Mahadeva_Temple.jpg/640px-Kandariya_Mahadeva_Temple.jpg",
  havan: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Hindu_wedding_fire_ritual.jpg/640px-Hindu_wedding_fire_ritual.jpg"
};

const categories = [
  {
    id: "vrat",
    label: "Vrat Kathas",
    services: [
      ["Satyanarayan Vrat Katha", "₹600", "₹1100", "vishnu"],
      ["Ekadashi Vrat Katha", "₹600", "₹1100", "vishnu"],
      ["Somvar (Monday) Vrat Katha", "₹1100", "₹2100", "shiva"],
      ["Sukhi Parvati Vrat Katha", "₹2100", "₹5100", "devi"],
      ["Tulsi Vivah Ceremony", "₹1100", "₹1500", "vishnu"],
      ["Lakshmi Pujan", "₹1100", "₹1500", "lakshmi"]
    ]
  },
  {
    id: "puja",
    label: "Puja Services",
    services: [
      ["Shiva Puja", "₹5100", "₹11000", "shiva"],
      ["Bhoomi Puja (Groundbreaking Ceremony)", "₹2100", "₹11000", "temple"],
      ["Vastu Puja", "₹5100", "₹11000", "temple"],
      ["Vehicle Puja", "₹500", "₹1100", "ganesh"],
      ["Machine/Business Equipment Puja", "₹500", "₹1100", "ganesh"],
      ["Navagraha Shanti Puja", "₹1100", "₹2100", "navagraha"],
      ["Sanskar Ceremony", "₹1100", "₹2100", "havan"],
      ["Deva Pratishtha Puja (Temple/Idol Installation)", "₹11000", "₹21000", "temple"],
      ["Deva Shanti Puja", "₹2000", "Contact for Details", "temple"]
    ]
  },
  {
    id: "havan",
    label: "Havan & Yagya",
    services: [
      ["Mangalik Havan", "₹1100", "₹2100", "havan"],
      ["Griha Shanti Havan", "₹2500", "₹4000", "shiva"],
      ["Kanyadan Yagya", "₹21000", "₹71000", "havan"],
      ["Vivah Yagya (Wedding Rituals)", "Contact for Pricing", "Contact for Details", "havan"],
      ["Lakshmi Narayan Yagya", "Contact for Pricing", "Contact for Details", "lakshmi"],
      ["Maha Rudra Yagya", "Contact for Pricing", "Contact for Details", "shiva"],
      ["Sapt Chandi Yagya", "Contact for Pricing", "Contact for Details", "devi"],
      ["Pitra Dosh Nivaran Puja", "₹5100", "₹11000", "navagraha"]
    ]
  },
  {
    id: "japa",
    label: "Japa & Anushthan",
    services: [
      ["Maha Mrityunjaya Japa", "₹7000", "₹20000", "shiva"],
      ["Navagraha Japa", "₹11000", "₹31000", "navagraha"],
      ["Rahu Japa", "₹5000", "₹11000", "navagraha"],
      ["Ketu Japa", "₹5000", "₹11000", "navagraha"],
      ["Shani Japa", "₹5000", "₹11000", "navagraha"],
      ["Devi Puja", "₹5000", "₹11000", "devi"],
      ["Navratri Anushthan", "₹11000", "Contact for Details", "devi"],
      ["Ganesh Anushthan", "₹7100", "Contact for Details", "ganesh"],
      ["Shakti Puja", "₹2100", "Contact for Details", "devi"]
    ]
  },
  {
    id: "special",
    label: "Special Remedies",
    services: [
      ["Village Temple Pran Pratishtha", "Available on Request", "Available on Request", "temple"],
      ["Hanuman Pran Pratishtha", "Available on Request", "Available on Request", "hanuman"],
      ["Deity Pran Pratishtha", "Available on Request", "Available on Request", "temple"],
      ["Temple Consecration Rituals", "Available on Request", "Available on Request", "temple"],
      ["Maran Prayog", "Available on Request", "Available on Request", "devi"],
      ["Mohan Prayog", "Available on Request", "Available on Request", "devi"],
      ["Stambhan Prayog", "Available on Request", "Available on Request", "devi"],
      ["Uchchatan Prayog", "Available on Request", "Available on Request", "devi"],
      ["Vashikaran Prayog", "Available on Request", "Available on Request", "devi"],
      ["Haran Sadhana", "₹200", "Contact for Details", "devi"],
      ["Ugra Sadhana", "₹200", "Contact for Details", "devi"],
      ["Jeevan Sadhana", "₹500", "Contact for Details", "vishnu"],
      ["Mahakal Sadhana", "₹500", "Contact for Details", "shiva"],
      ["Pitra Dosh Nivaran", "₹2100 – ₹5000", "Contact for Details", "navagraha"],
      ["Mangalik Dosh Nivaran", "₹2100 – ₹5000", "Contact for Details", "havan"],
      ["Kaal Sarp Dosh Nivaran", "₹2100 – ₹5000", "Contact for Details", "shiva"]
    ]
  }
];

const allServices = categories.flatMap((category) =>
  category.services.map(([name, priestFee, materialFee, deity]) => ({
    id: slugify(name),
    categoryId: category.id,
    category: category.label,
    name,
    priestFee,
    materialFee,
    deity
  }))
);

const demoState = {
  currentSession: null,
  users: [
    {
      id: "user-demo",
      role: "user",
      name: "Demo User",
      phone: "9000000001",
      email: "demo@user.com",
      password: "demo123"
    }
  ],
  pandits: [
    {
      id: "pandit-main",
      role: "pandit",
      status: "approved",
      name: "पंडित गिरिराज नंदन दाधीच",
      phone: "7828715882",
      email: "pandit@demo.com",
      password: "pandit123",
      city: "Ujjain",
      speciality: "Vrat Katha, Puja, Havan",
      experience: "12 years",
      bio: "Experienced Vedic priest for home, temple and online puja services."
    },
    {
      id: "pandit-vishnu",
      role: "pandit",
      status: "approved",
      name: "Pandit Vishnu Sharma",
      phone: "9000000002",
      email: "vishnu@pandit.com",
      password: "pandit123",
      city: "Indore",
      speciality: "Satyanarayan Katha, Lakshmi Pujan",
      experience: "9 years",
      bio: "Specialist in vrat kathas and family puja ceremonies."
    },
    {
      id: "pandit-shiv",
      role: "pandit",
      status: "approved",
      name: "Pandit Mahesh Trivedi",
      phone: "9000000003",
      email: "mahesh@pandit.com",
      password: "pandit123",
      city: "Bhopal",
      speciality: "Shiva Puja, Rudra Abhishek, Havan",
      experience: "15 years",
      bio: "Performs traditional Shaiva rituals, havan and graha shanti."
    },
    {
      id: "pandit-pending",
      role: "pandit",
      status: "pending",
      name: "Pandit Pending Demo",
      phone: "9000000004",
      email: "pending@pandit.com",
      password: "pandit123",
      city: "Jaipur",
      speciality: "Sanskar Ceremony",
      experience: "5 years",
      bio: "Waiting for admin approval."
    }
  ],
  bookings: []
};

const adminAccount = {
  id: "admin-owner",
  role: "admin",
  name: "Owner Admin",
  phone: OWNER_PHONE.replace("91", ""),
  email: "admin@whereismypandit.com",
  password: "admin123"
};

const dom = {
  navActions: document.querySelector("#navActions"),
  navToggle: document.querySelector(".nav-toggle"),
  navbar: document.querySelector(".navbar"),
  approvedCount: document.querySelector("#approvedCount"),
  panditGrid: document.querySelector("#panditGrid"),
  serviceTabs: document.querySelector(".service-tabs"),
  serviceList: document.querySelector("#serviceList"),
  serviceSelect: document.querySelector("#serviceSelect"),
  panditSelect: document.querySelector("#panditSelect"),
  feeType: document.querySelector("#feeType"),
  selectedPrice: document.querySelector("#selectedPrice"),
  bookingForm: document.querySelector("#bookingForm"),
  dashboardTitle: document.querySelector("#dashboardTitle"),
  dashboardContent: document.querySelector("#dashboardContent"),
  toast: document.querySelector("#toast")
};

let state = loadState();

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function uid(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.users) && Array.isArray(saved.pandits) && Array.isArray(saved.bookings)) {
      return saved;
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
  const fresh = clone(demoState);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  return fresh;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function refreshIcons() {
  if (window.lucide) {
    lucide.createIcons();
  }
}

function toast(message) {
  dom.toast.textContent = message;
  dom.toast.classList.add("show");
  window.clearTimeout(toast.timer);
  toast.timer = window.setTimeout(() => dom.toast.classList.remove("show"), 2800);
}

function normalisePhone(phone) {
  return String(phone || "").replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
}

function normalisePrice(price) {
  return price && String(price).trim() ? price : "Contact for Details";
}

function currentAccount() {
  const session = state.currentSession;
  if (!session) return null;
  if (session.role === "admin") return adminAccount;
  const collection = session.role === "pandit" ? state.pandits : state.users;
  return collection.find((account) => account.id === session.id) || null;
}

function approvedPandits() {
  return state.pandits.filter((pandit) => pandit.status === "approved");
}

function pendingPandits() {
  return state.pandits.filter((pandit) => pandit.status === "pending");
}

function findService(name) {
  return allServices.find((service) => service.name === name) || allServices[0];
}

function findPandit(id) {
  return state.pandits.find((pandit) => pandit.id === id);
}

function selectedBookingPrice() {
  const service = findService(dom.serviceSelect.value);
  return dom.feeType.value === "With Complete Puja Material" ? service.materialFee : service.priestFee;
}

function buildWhatsAppMessage(booking) {
  return [
    "Namaste Pandit Ji, new booking request from Where is my Pandit.",
    "",
    `Booking ID: ${booking.id}`,
    `User: ${booking.userName}`,
    `User WhatsApp: ${booking.userPhone}`,
    `Service: ${booking.serviceName}`,
    `Fee Type: ${booking.feeType}`,
    `Price: ${booking.price}`,
    `Date: ${booking.date}`,
    `Time: ${booking.time || "Not specified"}`,
    `Address: ${booking.address}`,
    `Notes: ${booking.notes || "None"}`,
    "",
    `Payment instruction: Online payment must be made only to owner UPI ${OWNER_UPI} or COD after puja.`,
    "Please confirm availability."
  ].join("\n");
}

function whatsappUrl(phone, message) {
  return `https://wa.me/91${normalisePhone(phone)}?text=${encodeURIComponent(message)}`;
}

function renderNav() {
  const account = currentAccount();
  if (!account) {
    dom.navActions.innerHTML = `
      <a class="btn secondary small" href="#auth"><i data-lucide="log-in"></i> Login</a>
      <a class="btn primary small" href="#booking"><i data-lucide="calendar-check"></i> Book</a>
    `;
  } else {
    dom.navActions.innerHTML = `
      <a class="btn secondary small" href="#dashboard"><i data-lucide="layout-dashboard"></i> ${account.name}</a>
      <button class="btn ghost small" type="button" id="logoutBtn"><i data-lucide="log-out"></i> Logout</button>
    `;
    document.querySelector("#logoutBtn").addEventListener("click", () => {
      state.currentSession = null;
      saveState();
      renderApp();
      toast("Logged out successfully.");
    });
  }
}

function renderMarketplace() {
  const pandits = approvedPandits();
  dom.approvedCount.textContent = pandits.length;
  dom.panditGrid.innerHTML = pandits.map((pandit) => `
    <article class="pandit-card">
      <div class="pandit-top">
        <div class="avatar">${pandit.name.trim().charAt(0)}</div>
        <div>
          <h3>${pandit.name}</h3>
          <p>${pandit.bio || "Verified Pandit Ji profile for puja and katha services."}</p>
        </div>
      </div>
      <div class="pandit-meta">
        <span class="meta-pill"><i data-lucide="map-pin"></i> ${pandit.city}</span>
        <span class="meta-pill"><i data-lucide="badge-check"></i> ${pandit.experience}</span>
        <span class="meta-pill">${pandit.speciality}</span>
        <span class="status-pill approved">Approved</span>
      </div>
      <div class="action-row">
        <button class="btn primary small" type="button" data-select-pandit="${pandit.id}">
          <i data-lucide="calendar-plus"></i>
          Book This Pandit
        </button>
        <a class="btn secondary small" href="tel:+91${normalisePhone(pandit.phone)}">
          <i data-lucide="phone"></i>
          Call
        </a>
      </div>
    </article>
  `).join("");
}

function renderTabs() {
  const tabs = [{ id: "all", label: "All Services" }, ...categories];
  dom.serviceTabs.innerHTML = tabs.map((category, index) => `
    <button class="tab-btn ${index === 0 ? "active" : ""}" type="button" data-category="${category.id}">
      ${category.label}
    </button>
  `).join("");
}

function renderServices(categoryId = "all") {
  const filtered = categoryId === "all"
    ? allServices
    : allServices.filter((service) => service.categoryId === categoryId);

  dom.serviceList.innerHTML = filtered.map((service) => `
    <article class="service-card">
      <img class="deity-image" src="${deityImages[service.deity] || deityImages.temple}" alt="${service.name}" loading="lazy" onerror="this.removeAttribute('src'); this.alt='Devotional fallback image';" />
      <div class="service-body">
        <h3>${service.name}</h3>
        <div class="price-grid">
          <div class="price-pill">
            <span>Pandit Ji Fee</span>
            <strong>${normalisePrice(service.priestFee)}</strong>
          </div>
          <div class="price-pill">
            <span>With Material</span>
            <strong>${normalisePrice(service.materialFee)}</strong>
          </div>
        </div>
        <button class="btn secondary" type="button" data-book-service="${service.name}">
          <i data-lucide="calendar-plus"></i>
          Select Service
        </button>
      </div>
    </article>
  `).join("");
  refreshIcons();
}

function populateSelects() {
  const pandits = approvedPandits();
  dom.panditSelect.innerHTML = pandits.length
    ? pandits.map((pandit) => `<option value="${pandit.id}">${pandit.name} - ${pandit.city}</option>`).join("")
    : `<option value="">No approved pandit available</option>`;

  dom.serviceSelect.innerHTML = allServices.map((service) => `
    <option value="${service.name}">${service.name}</option>
  `).join("");

  const account = currentAccount();
  if (account?.role === "user") {
    document.querySelector("#bookingUserName").value = account.name;
    document.querySelector("#bookingUserPhone").value = account.phone;
  }
  updateSelectedPrice();
}

function updateSelectedPrice() {
  const service = findService(dom.serviceSelect.value);
  const price = selectedBookingPrice();
  const pandit = findPandit(dom.panditSelect.value);
  dom.selectedPrice.textContent = `${service.name} - ${dom.feeType.value}: ${normalisePrice(price)}${pandit ? ` | Pandit: ${pandit.name}` : ""}`;
}

function selectService(serviceName) {
  dom.serviceSelect.value = serviceName;
  updateSelectedPrice();
  document.querySelector("#booking").scrollIntoView({ behavior: "smooth", block: "start" });
}

function selectPandit(panditId) {
  dom.panditSelect.value = panditId;
  updateSelectedPrice();
  document.querySelector("#booking").scrollIntoView({ behavior: "smooth", block: "start" });
}

function createAccount(role, form) {
  const formData = new FormData(form);
  const email = String(formData.get("email")).trim().toLowerCase();
  const phone = normalisePhone(formData.get("phone"));
  const exists = [...state.users, ...state.pandits, adminAccount].some((account) =>
    account.email.toLowerCase() === email || normalisePhone(account.phone) === phone
  );

  if (exists) {
    toast("This email or phone is already registered.");
    return;
  }

  if (role === "user") {
    const user = {
      id: uid("user"),
      role: "user",
      name: String(formData.get("name")).trim(),
      phone,
      email,
      password: String(formData.get("password"))
    };
    state.users.push(user);
    state.currentSession = { role: "user", id: user.id };
    toast("User account created and logged in.");
  } else {
    const pandit = {
      id: uid("pandit"),
      role: "pandit",
      status: "pending",
      name: String(formData.get("name")).trim(),
      phone,
      email,
      password: String(formData.get("password")),
      city: String(formData.get("city")).trim(),
      speciality: String(formData.get("speciality")).trim(),
      experience: String(formData.get("experience")).trim(),
      bio: "New Pandit Ji profile pending admin approval."
    };
    state.pandits.push(pandit);
    state.currentSession = { role: "pandit", id: pandit.id };
    toast("Pandit account created. Admin approval is pending.");
  }

  form.reset();
  saveState();
  renderApp();
  document.querySelector("#dashboard").scrollIntoView({ behavior: "smooth" });
}

function login(loginId, password) {
  const key = String(loginId).trim().toLowerCase();
  const candidates = [
    adminAccount,
    ...state.users,
    ...state.pandits
  ];
  const account = candidates.find((item) =>
    (item.email.toLowerCase() === key || normalisePhone(item.phone) === normalisePhone(key)) &&
    item.password === password
  );

  if (!account) {
    toast("Login details did not match.");
    return;
  }

  state.currentSession = { role: account.role, id: account.id };
  saveState();
  renderApp();
  toast(`Logged in as ${account.role}.`);
  document.querySelector("#dashboard").scrollIntoView({ behavior: "smooth" });
}

function createBooking() {
  const pandit = findPandit(dom.panditSelect.value);
  const service = findService(dom.serviceSelect.value);
  if (!pandit) {
    toast("Please select an approved Pandit Ji.");
    return;
  }

  const account = currentAccount();
  const booking = {
    id: uid("booking"),
    createdAt: new Date().toLocaleString(),
    status: "Pending",
    userId: account?.role === "user" ? account.id : null,
    userName: document.querySelector("#bookingUserName").value.trim(),
    userPhone: normalisePhone(document.querySelector("#bookingUserPhone").value),
    panditId: pandit.id,
    panditName: pandit.name,
    panditPhone: pandit.phone,
    serviceName: service.name,
    feeType: dom.feeType.value,
    price: normalisePrice(selectedBookingPrice()),
    date: document.querySelector("#pujaDate").value,
    time: document.querySelector("#pujaTime").value,
    address: document.querySelector("#address").value.trim(),
    notes: document.querySelector("#notes").value.trim()
  };

  state.bookings.unshift(booking);
  saveState();
  renderDashboard();
  toast("Booking saved. WhatsApp message is opening for selected Pandit Ji.");
  window.open(whatsappUrl(pandit.phone, buildWhatsAppMessage(booking)), "_blank", "noopener");
}

function statusClass(status) {
  return String(status).toLowerCase();
}

function bookingRows(bookings, options = {}) {
  if (!bookings.length) {
    return `<div class="empty-state">No bookings found yet.</div>`;
  }
  return `
    <div class="table-card">
      <table class="data-table">
        <thead>
          <tr>
            <th>Booking</th>
            <th>User</th>
            <th>Pandit</th>
            <th>Service</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${bookings.map((booking) => `
            <tr>
              <td>${booking.id}<br><small>${booking.createdAt}</small></td>
              <td>${booking.userName}<br><small>${booking.userPhone}</small></td>
              <td>${booking.panditName}</td>
              <td>${booking.serviceName}<br><small>${booking.feeType}: ${booking.price}</small></td>
              <td>${booking.date}<br><small>${booking.time || "Time not set"}</small></td>
              <td><span class="status-pill ${statusClass(booking.status)}">${booking.status}</span></td>
              <td>
                <div class="inline-actions">
                  ${options.canUpdate ? `
                    <button class="btn small secondary" type="button" data-booking-status="${booking.id}" data-status="Accepted">Accept</button>
                    <button class="btn small secondary" type="button" data-booking-status="${booking.id}" data-status="Completed">Complete</button>
                    <button class="btn small ghost" type="button" data-booking-status="${booking.id}" data-status="Cancelled">Cancel</button>
                  ` : ""}
                  <a class="btn small primary" href="${whatsappUrl(booking.panditPhone, buildWhatsAppMessage(booking))}" target="_blank" rel="noopener">WhatsApp</a>
                </div>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderDashboard() {
  const account = currentAccount();
  if (!account) {
    dom.dashboardTitle.textContent = "Dashboard";
    dom.dashboardContent.innerHTML = `
      <div class="empty-state">
        Login as User, Pandit Ji or Admin to see your dashboard. Use demo buttons above for quick testing.
      </div>
    `;
    refreshIcons();
    return;
  }

  if (account.role === "admin") {
    renderAdminDashboard(account);
  } else if (account.role === "pandit") {
    renderPanditDashboard(account);
  } else {
    renderUserDashboard(account);
  }
  refreshIcons();
}

function renderUserDashboard(user) {
  const bookings = state.bookings.filter((booking) => booking.userId === user.id || booking.userPhone === normalisePhone(user.phone));
  dom.dashboardTitle.textContent = "User Dashboard";
  dom.dashboardContent.innerHTML = `
    <div class="dashboard-grid">
      <article class="dashboard-card">
        <h3>${user.name}</h3>
        <p>${user.email}</p>
        <p>${user.phone}</p>
      </article>
      <article class="dashboard-card">
        <h3>Total Bookings</h3>
        <p class="status-pill approved">${bookings.length} booking request(s)</p>
      </article>
      <article class="dashboard-card">
        <h3>Payment</h3>
        <p>UPI: <strong>${OWNER_UPI}</strong></p>
        <p>QR and COD options remain fixed to owner account.</p>
      </article>
    </div>
    ${bookingRows(bookings)}
  `;
}

function renderPanditDashboard(pandit) {
  const bookings = state.bookings.filter((booking) => booking.panditId === pandit.id);
  dom.dashboardTitle.textContent = "Pandit Ji Dashboard";
  dom.dashboardContent.innerHTML = `
    <div class="dashboard-grid">
      <article class="dashboard-card">
        <h3>${pandit.name}</h3>
        <p>${pandit.email}</p>
        <p>${pandit.phone} | ${pandit.city}</p>
      </article>
      <article class="dashboard-card">
        <h3>Approval Status</h3>
        <p class="status-pill ${pandit.status}">${pandit.status}</p>
        <p>Only approved pandits are visible to users.</p>
      </article>
      <article class="dashboard-card">
        <h3>Bookings</h3>
        <p class="status-pill approved">${bookings.length} booking request(s)</p>
      </article>
    </div>
    ${bookingRows(bookings, { canUpdate: true })}
  `;
}

function renderAdminDashboard(admin) {
  const pending = pendingPandits();
  dom.dashboardTitle.textContent = "Admin Dashboard";
  dom.dashboardContent.innerHTML = `
    <div class="dashboard-grid">
      <article class="dashboard-card">
        <h3>${admin.name}</h3>
        <p>${admin.email}</p>
        <p>Approves Pandit Ji accounts and monitors bookings.</p>
      </article>
      <article class="dashboard-card">
        <h3>Pending Pandits</h3>
        <p class="status-pill pending">${pending.length} pending approval</p>
      </article>
      <article class="dashboard-card">
        <h3>All Bookings</h3>
        <p class="status-pill approved">${state.bookings.length} total booking(s)</p>
      </article>
    </div>
    <div class="table-card">
      <h3>Pending Pandit Approvals</h3>
      ${pending.length ? `
        <table class="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Contact</th>
              <th>City</th>
              <th>Speciality</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${pending.map((pandit) => `
              <tr>
                <td>${pandit.name}</td>
                <td>${pandit.email}<br>${pandit.phone}</td>
                <td>${pandit.city}</td>
                <td>${pandit.speciality}<br><small>${pandit.experience}</small></td>
                <td>
                  <div class="inline-actions">
                    <button class="btn small primary" type="button" data-pandit-approval="${pandit.id}" data-status="approved">Approve</button>
                    <button class="btn small ghost" type="button" data-pandit-approval="${pandit.id}" data-status="rejected">Reject</button>
                  </div>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      ` : `<div class="empty-state">No pending pandits right now.</div>`}
    </div>
    ${bookingRows(state.bookings, { canUpdate: true })}
    <div class="table-card">
      <h3>Registered Accounts</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Role</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${state.users.map((user) => `<tr><td>User</td><td>${user.name}</td><td>${user.email}</td><td>${user.phone}</td><td>Active</td></tr>`).join("")}
          ${state.pandits.map((pandit) => `<tr><td>Pandit</td><td>${pandit.name}</td><td>${pandit.email}</td><td>${pandit.phone}</td><td><span class="status-pill ${pandit.status}">${pandit.status}</span></td></tr>`).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function updatePanditApproval(panditId, status) {
  const pandit = findPandit(panditId);
  if (!pandit) return;
  pandit.status = status;
  saveState();
  renderApp();
  toast(`${pandit.name} marked as ${status}.`);
}

function updateBookingStatus(bookingId, status) {
  const booking = state.bookings.find((item) => item.id === bookingId);
  if (!booking) return;
  booking.status = status;
  saveState();
  renderDashboard();
  toast(`Booking ${bookingId} updated to ${status}.`);
}

function renderApp() {
  renderNav();
  renderMarketplace();
  populateSelects();
  renderDashboard();
  refreshIcons();
}

function bindEvents() {
  dom.navToggle.addEventListener("click", () => {
    const isOpen = dom.navbar.classList.toggle("open");
    dom.navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      dom.navbar.classList.remove("open");
      dom.navToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelector("#loginForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    login(formData.get("loginId"), formData.get("password"));
  });

  document.querySelector("#userSignupForm").addEventListener("submit", (event) => {
    event.preventDefault();
    createAccount("user", event.currentTarget);
  });

  document.querySelector("#panditSignupForm").addEventListener("submit", (event) => {
    event.preventDefault();
    createAccount("pandit", event.currentTarget);
  });

  document.querySelectorAll("[data-demo-login]").forEach((button) => {
    button.addEventListener("click", () => {
      const role = button.dataset.demoLogin;
      if (role === "admin") login(adminAccount.email, adminAccount.password);
      if (role === "user") login("demo@user.com", "demo123");
      if (role === "pandit") login("pandit@demo.com", "pandit123");
    });
  });

  dom.serviceTabs.addEventListener("click", (event) => {
    const button = event.target.closest(".tab-btn");
    if (!button) return;
    document.querySelectorAll(".tab-btn").forEach((tab) => tab.classList.remove("active"));
    button.classList.add("active");
    renderServices(button.dataset.category);
  });

  dom.serviceList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-book-service]");
    if (button) selectService(button.dataset.bookService);
  });

  dom.panditGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-select-pandit]");
    if (button) selectPandit(button.dataset.selectPandit);
  });

  dom.serviceSelect.addEventListener("change", updateSelectedPrice);
  dom.panditSelect.addEventListener("change", updateSelectedPrice);
  dom.feeType.addEventListener("change", updateSelectedPrice);

  dom.bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    createBooking();
  });

  document.querySelector("#copyUpi").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(OWNER_UPI);
      toast("Owner UPI ID copied.");
    } catch {
      toast(`Copy manually: ${OWNER_UPI}`);
    }
  });

  dom.dashboardContent.addEventListener("click", (event) => {
    const approval = event.target.closest("[data-pandit-approval]");
    if (approval) {
      updatePanditApproval(approval.dataset.panditApproval, approval.dataset.status);
      return;
    }

    const status = event.target.closest("[data-booking-status]");
    if (status) {
      updateBookingStatus(status.dataset.bookingStatus, status.dataset.status);
    }
  });
}

renderTabs();
renderServices();
bindEvents();
renderApp();
