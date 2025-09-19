export interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'manager' | 'user';
}

export interface Customer {
  id: string;
  phone: string;
  fullName: string;
  petName: string;
  email: string;
  city: string;
  country: string;
  currentSubject: string;
  createdAt: Date;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  subject: string;
  createdBy: string;
  fees: number;
  status: 'pending' | 'paid' | 'cancelled';
  createdAt: Date;
  paidAt?: Date;
}

export interface Question {
  date: any;
  id: string;
  subject: string;
  status: string;
  number : string;
  question: string;
  options: {
      A: string,
      B: string,
      C: string,
      D: string
  }
  correctOption: string;
  difficulty: String;
  createdBy: string;
  questionDate: Date | null;
  explanations: string;
  reviewer: string;
}


// export interface Question {
//   id: number;
//   subject: string;
//   status: string;
//   number: number | string;
//   question: string;
//   correctOption: string;
//   difficulty: string;
//   createdBy: string;
//   questionDate: Date | null;
//   reviewer: string;
//   reviewedAt: Date | null;
// }

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}