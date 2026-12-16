export interface Enquiry {
  id: string;
  kind: "contact" | "viewing";
  property?: string;
  agent?: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  date?: string;
  createdAt: string;
}

const STORAGE_KEY = "horizon.enquiries";

/**
 * Persists an enquiry locally so the flow is complete end to end. Swapping this
 * for a POST to a CRM endpoint later only touches this function.
 */
export const saveEnquiry = async (
  enquiry: Omit<Enquiry, "id" | "createdAt">,
): Promise<Enquiry> => {
  const record: Enquiry = {
    ...enquiry,
    id: `enq_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
  };

  try {
    const list: Enquiry[] = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...list].slice(0, 50)));
  } catch {
    /* storage unavailable — the confirmation still stands */
  }

  await new Promise((resolve) => setTimeout(resolve, 550));
  return record;
};
