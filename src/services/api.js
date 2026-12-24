// API integration layer for Maa Shiva Sewa Sansthan Trust.
// Donations use live Next.js App Router API endpoints backed by Razorpay + MongoDB + SMTP.

import {
  getDonationIntents,
  getEnquiries,
  getVolunteers,
  saveDonationIntent,
  saveEnquiry,
  saveVolunteer,
} from "./storage";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

const demoRequest = (handler) =>
  new Promise((resolve, reject) => {
    window.setTimeout(() => {
      try {
        resolve(handler());
      } catch (error) {
        reject(error);
      }
    }, 350);
  });

async function jsonFetch(url, options = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  baseUrl: API_BASE_URL,
  isBackendConnected: true,

  // Live Razorpay order creation -> POST /api/donations/create-order
  createDonationOrder(payload) {
    return jsonFetch("/api/donations/create-order", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  // Live Razorpay signature verification, MongoDB persistence & conditional 10K+ receipt email
  verifyDonationPayment(payload) {
    return jsonFetch("/api/donations/verify", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  // List verified donations from MongoDB -> GET /api/donations
  listDonations() {
    return jsonFetch("/api/donations", { cache: "no-store" });
  },

  updateDonationStatus(id, status) {
    return jsonFetch("/api/donations", {
      method: "PATCH",
      body: JSON.stringify({ id, status }),
    });
  },

  deleteDonation(id) {
    return jsonFetch(`/api/donations?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  },

  // Legacy demo fallbacks for volunteer / enquiry forms
  submitVolunteer(entry) {
    return demoRequest(() => saveVolunteer(entry));
  },

  listVolunteers() {
    return demoRequest(() => getVolunteers());
  },

  submitEnquiry(entry) {
    return demoRequest(() => saveEnquiry(entry));
  },

  listEnquiries() {
    return demoRequest(() => getEnquiries());
  },

  submitDonationIntent(entry) {
    return demoRequest(() => saveDonationIntent(entry));
  },

  listDonationIntents() {
    return demoRequest(() => getDonationIntents());
  },
};
