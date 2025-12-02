import { useQuery } from "@tanstack/react-query";
import { getInvoices } from "../../services/invoice.service";

export const useGetInvoices = (pagination: PaginationType) =>
  useQuery({
    queryKey: ["invoices", pagination],
    queryFn: () => getInvoices(pagination),
  });
