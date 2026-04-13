import React, { useState } from 'react';

const ordersData = [
  {
    id: "ORD-78492",
    date: "March 28, 2026",
    status: "Delivered",
    statusColor: "success",
    total: 1249.00,
    items: [
      { name: "Sony WH-1000XM5 Headphones", qty: 1, price: 399 },
      { name: "MacBook Air M3 Sleeve", qty: 1, price: 49 }
    ]
  },
  {
    id: "ORD-78415",
    date: "March 12, 2026",
    status: "Shipped",
    statusColor: "info",
    total: 89.99,
    items: [
      { name: "Minimalist Leather Wallet", qty: 1, price: 89.99 }
    ]
  },
  {
    id: "ORD-78321",
    date: "February 25, 2026",
    status: "Delivered",
    statusColor: "success",
    total: 329.50,
    items: [
      { name: "Oak Wooden Desk Lamp", qty: 1, price: 129.50 },
      { name: "Ceramic Coffee Mug Set", qty: 2, price: 100 }
    ]
  }
];

const Profile = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [orders] = useState(ordersData);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const tabs = [
    { name: "Profile", icon: "👤" },
    { name: "Orders", icon: "📦" },
    { name: "Addresses", icon: "📍" },
    { name: "Wishlist", icon: "❤️" },
    { name: "Security", icon: "🔑" }
  ];

  const openOrderModal = (order) => {
    setSelectedOrder(order);
    document.getElementById('order_modal').showModal();
  };

  const saveProfile = () => {
    const toast = document.createElement('div');
    toast.className = "fixed bottom-6 right-6 bg-success text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 z-50";
    toast.innerHTML = `✅ Profile updated successfully!`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  };

  const logout = () => {
    if (window.confirm("Sign out of your account?")) {
      alert("Logged out successfully!");
    }
  };

  return (
    <div className="min-h-screen bg-base-100 flex">
      {/* Sidebar */}
      <div className="w-72 bg-base-200 border-r border-base-300 flex flex-col">
        <div className="p-6 border-b border-base-300">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
              S
            </div>
            <div>
              <h1 className="text-2xl font-bold text-primary">ShopSphere</h1>
              <p className="text-xs text-base-content/60">Premium Store</p>
            </div>
          </div>
        </div>

        {/* Profile Info */}
        <div className="p-6 border-b border-base-300 text-center">
          <div className="w-24 h-24 mx-auto rounded-full overflow-hidden ring-4 ring-primary ring-offset-4 ring-offset-base-200">
            <img
              src="https://picsum.photos/id/64/300/300"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="mt-4 text-xl font-semibold">Alex Rivera</h2>
          <p className="text-sm text-base-content/70">alex.rivera@email.com</p>
          <div className="badge badge-success badge-sm mt-2">Verified</div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-4">
          <ul className="menu menu-lg">
            {tabs.map((tab, index) => (
              <li key={index}>
                <a
                  className={activeTab === index ? "active" : ""}
                  onClick={() => setActiveTab(index)}
                >
                  <span className="text-lg">{tab.icon}</span>
                  {tab.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-base-300">
          <button
            onClick={logout}
            className="btn btn-ghost w-full justify-start text-error"
          >
            <span className="text-lg">⬅️</span> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Top Navbar */}
        <div className="navbar bg-base-100 border-b border-base-300 px-8">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-base-content">
              {tabs[activeTab].name}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="btn btn-ghost btn-circle">
              <div className="indicator">
                🛒
                <span className="badge badge-xs badge-primary indicator-item">3</span>
              </div>
            </button>
            <div className="w-9 h-9 rounded-full overflow-hidden cursor-pointer">
              <img src="https://picsum.photos/id/64/300/300" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Tab Contents */}
        <div className="p-8">
          {/* Profile Tab */}
          {activeTab === 0 && (
            <div className="max-w-3xl mx-auto">
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <h2 className="card-title text-2xl mb-6">Personal Information</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="form-control">
                      <label className="label"><span className="label-text font-medium">First Name</span></label>
                      <input type="text" defaultValue="Alex" className="input input-bordered w-full" />
                    </div>
                    <div className="form-control">
                      <label className="label"><span className="label-text font-medium">Last Name</span></label>
                      <input type="text" defaultValue="Rivera" className="input input-bordered w-full" />
                    </div>
                  </div>

                  <div className="form-control mt-4">
                    <label className="label"><span className="label-text font-medium">Email Address</span></label>
                    <input type="email" defaultValue="alex.rivera@email.com" className="input input-bordered w-full" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                    <div className="form-control">
                      <label className="label"><span className="label-text font-medium">Phone Number</span></label>
                      <input type="tel" defaultValue="+1 (555) 123-4567" className="input input-bordered w-full" />
                    </div>
                    <div className="form-control">
                      <label className="label"><span className="label-text font-medium">Date of Birth</span></label>
                      <input type="date" defaultValue="1995-06-15" className="input input-bordered w-full" />
                    </div>
                  </div>

                  <div className="card-actions mt-8">
                    <button onClick={saveProfile} className="btn btn-primary px-10">Save Changes</button>
                    <button className="btn btn-ghost">Cancel</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 1 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Order History</h2>
              <div className="space-y-6">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    onClick={() => openOrderModal(order)}
                    className="order-card card bg-base-100 shadow-sm border border-base-200 hover:border-primary cursor-pointer transition-all hover:-translate-y-1"
                  >
                    <div className="card-body p-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-mono font-semibold">{order.id}</h3>
                          <p className="text-sm text-base-content/60">{order.date}</p>
                        </div>
                        <div className="text-right">
                          <div className={`badge badge-${order.statusColor} badge-outline`}>{order.status}</div>
                          <p className="text-xl font-bold mt-1">${order.total.toFixed(2)}</p>
                        </div>
                      </div>
                      <div className="divider my-2"></div>
                      <div className="flex gap-4 text-sm">
                        {order.items.map((item, i) => (
                          <span key={i}>
                            <span className="text-base-content/70">{item.qty}×</span> {item.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Addresses Tab */}
          {activeTab === 2 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Saved Addresses</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Address Cards */}
                <div className="card bg-base-100 shadow-sm border border-base-300">
                  <div className="card-body">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="font-semibold">Home (Default)</h3>
                        <p className="text-sm mt-1">123 Maple Street, Apt 4B</p>
                        <p className="text-sm">San Francisco, CA 94107</p>
                        <p className="text-sm">United States</p>
                      </div>
                      <div className="badge badge-primary">Default</div>
                    </div>
                    <div className="card-actions mt-6">
                      <button className="btn btn-sm btn-ghost">Edit</button>
                      <button className="btn btn-sm btn-ghost text-error">Delete</button>
                    </div>
                  </div>
                </div>
              </div>
              <button className="btn btn-outline mt-6">+ Add New Address</button>
            </div>
          )}

          {/* Wishlist Tab */}
          {activeTab === 3 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Wishlist (4)</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="card bg-base-100 shadow-sm overflow-hidden">
                  <figure className="h-48"><img src="https://picsum.photos/id/201/400/300" className="object-cover w-full" alt="" /></figure>
                  <div className="p-4">
                    <p className="font-medium">Wireless Noise-Cancelling Headphones</p>
                    <p className="text-primary font-bold mt-1">$299.00</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 4 && (
            <div className="max-w-md">
              <h2 className="text-2xl font-bold mb-6">Security Settings</h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-base-100 rounded-2xl border border-base-300">
                  <div>Password</div>
                  <button className="btn btn-sm btn-outline">Change Password</button>
                </div>
                <div className="flex items-center justify-between p-4 bg-base-100 rounded-2xl border border-base-300">
                  <div>Two-Factor Authentication</div>
                  <input type="checkbox" className="toggle toggle-primary" defaultChecked />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Order Detail Modal */}
      <dialog id="order_modal" className="modal">
        <div className="modal-box max-w-2xl">
          {selectedOrder && (
            <>
              <h3 className="font-bold text-lg mb-4">Order {selectedOrder.id}</h3>
              <div className="flex justify-between text-sm mb-4">
                <div>Placed on: {selectedOrder.date}</div>
                <div>Status: <span className={`text-${selectedOrder.statusColor}`}>{selectedOrder.status}</span></div>
              </div>

              <div className="bg-base-200 rounded-2xl p-6">
                {selectedOrder.items.map((item, index) => (
                  <div key={index} className="flex justify-between py-3 border-b border-base-300 last:border-none">
                    <div>{item.name}</div>
                    <div className="text-right">
                      <div>{item.qty} × ${item.price}</div>
                      <div className="font-medium">${(item.qty * item.price).toFixed(2)}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between mt-6 text-lg font-bold">
                <div>Total</div>
                <div>${selectedOrder.total.toFixed(2)}</div>
              </div>
            </>
          )}

          <div className="modal-action">
            <button className="btn" onClick={() => document.getElementById('order_modal').close()}>
              Close
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default Profile;