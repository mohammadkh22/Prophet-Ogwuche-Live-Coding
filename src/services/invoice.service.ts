import { api } from "../lib/axios";

export const getInvoices = async (
  pagination: PaginationType
): Promise<InvoicesResponse> =>
  (await api.get("/interview-invoices", { params: pagination })).data;
