import { useState } from "react";
import { useGetInvoices } from "../hooks/api/useInvoice";

export default function InvoicesPage() {
  const [pagination, setPagination] = useState<PaginationType>({
    page: 1,
    limit: 20,
  });
  const { data, isLoading } = useGetInvoices(pagination);

  console.log(pagination);

  const hanldePagination = (type: "next" | "prev") => {
    if (data?.links) {
      setPagination({
        ...pagination,
        page: type === "next" ? pagination.page + 1 : pagination.page - 1,
      });
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Invoices Page</h1>

      {isLoading ? (
        <div>Loading</div>
      ) : data && data?.data?.length ? (
        <div>
          <table className="w-full">
            <div className="flex">
              <caption>Invoices Table</caption>
            </div>
            <thead>
              <tr>
                <th>ID</th>
                <th>Invoice No.</th>
                <th>Total Amount</th>
                <th>Currency</th>
                <th>Reduction Type</th>
                <th>Customer Name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.data.map((invoice) => (
                <tr className="border-b border-gray-200" key={invoice.id}>
                  <td>{invoice.id}</td>
                  <td>{invoice.invoice_number}</td>
                  <td>{invoice.total_amount}</td>
                  <td>{invoice.currency}</td>
                  <td>{invoice.reduction_type}</td>
                  <td>{invoice.customer_name}</td>
                  <td className="flex items-center"></td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* Pagination */}

          <div className="flex justify-end gap-4 font-bold mt-5">
            <button
              disabled={!data.links.prev}
              onClick={() => hanldePagination("prev")}
            >
              Prev
            </button>
            <button
              disabled={!data.links.next}
              onClick={() => hanldePagination("next")}
            >
              Next
            </button>

            <select
              value={pagination.limit}
              onChange={(e) =>
                setPagination({
                  ...pagination,
                  limit: Number.parseInt(e.target.value),
                })
              }
              name="limit"
              id=""
            >
              <option value={20}>20</option>
              <option value={100}>100</option>
              <option value={250}>250</option>
              <option value={500}>500</option>
            </select>
          </div>
        </div>
      ) : (
        <div>No Invoices </div>
      )}
    </div>
  );
}
