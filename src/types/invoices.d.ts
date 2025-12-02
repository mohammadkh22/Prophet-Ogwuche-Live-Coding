interface InvoicesResponse {
  data: InvoiceType[];
  links: Links;
  meta: Meta;
}

interface InvoiceType {
  id: number;
  invoice_number: string;
  total_amount: string;
  currency: string;
  invoice_date: string;
  reduction_type?: string;
  customer_name: string;
}

interface Links {
  first: string;
  last: string;
  prev: any;
  next: string;
}

interface Meta {
  current_page: number;
  from: number;
  last_page: number;
  links: Link[];
  path: string;
  per_page: number;
  to: number;
  total: number;
}

interface Link {
  url?: string;
  label: string;
  active: boolean;
}
