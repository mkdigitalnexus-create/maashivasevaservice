// API integration scaffold for a future Express.js + MongoDB backend.
// These functions deliberately use the browser-only demo store for now and
// must not be presented as live database persistence.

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
    }, 450);
  });

export const api = {
  baseUrl: API_BASE_URL,
  isBackendConnected: false,

  // Future: POST /api/volunteers
  submitVolunteer(entry) {
    return demoRequest(() => saveVolunteer(entry));
  },

  // Future: GET /api/volunteers
  listVolunteers() {
    return demoRequest(() => getVolunteers());
  },

  // Future: POST /api/enquiries
  submitEnquiry(entry) {
    return demoRequest(() => saveEnquiry(entry));
  },

  // Future: GET /api/enquiries
  listEnquiries() {
    return demoRequest(() => getEnquiries());
  },

  // Future: POST /api/donations/intent
  submitDonationIntent(entry) {
    return demoRequest(() => saveDonationIntent(entry));
  },

  // Future: GET /api/donations
  listDonationIntents() {
    return demoRequest(() => getDonationIntents());
  },

  // Future equivalents for the admin dashboard:
  // GET/POST/PATCH/DELETE /api/pages
  // GET/POST/PATCH/DELETE /api/campaigns
  // GET/POST/PATCH/DELETE /api/gallery
  // GET/POST/PATCH/DELETE /api/documents
  // GET/POST/PATCH/DELETE /api/trustees
  // GET/PUT /api/seo
  // GET/PUT /api/settings
  // POST /api/uploads (multipart, authenticated)
};
