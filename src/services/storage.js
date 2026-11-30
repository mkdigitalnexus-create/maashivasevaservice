// Browser-only demonstration store. Production data persistence must move to
// the Express.js + MongoDB API service before any form or admin feature is
// represented as operational.

const KEYS = {
  volunteers: "msst_demo_volunteers",
  enquiries: "msst_demo_enquiries",
  donationIntents: "msst_demo_donation_intents",
};

function read(key, fallback = []) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

function add(key, entry) {
  const items = read(key);
  const item = {
    ...entry,
    id: `demo-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    submittedAt: new Date().toISOString(),
    source: "browser-demo",
  };
  write(key, [item, ...items]);
  return item;
}

export const saveVolunteer = (entry) => add(KEYS.volunteers, entry);
export const saveEnquiry = (entry) => add(KEYS.enquiries, entry);
export const saveDonationIntent = (entry) => add(KEYS.donationIntents, entry);

export const getVolunteers = () => read(KEYS.volunteers);
export const getEnquiries = () => read(KEYS.enquiries);
export const getDonationIntents = () => read(KEYS.donationIntents);

export const clearDemonstrationData = () => {
  Object.values(KEYS).forEach((key) => {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // No action required.
    }
  });
};
