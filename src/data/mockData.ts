import { Customer, Order, Question } from '../types';



export const mockQuestions: Question[] = [
  {
    id: "4961",
    subject: "Hindi",
    status: "Live",
    number: '15',
    question: "Which value in the Preamble promotes dignity of the individual and unity of the nation?",
    correctOption: "Option C",
    difficulty: "Easy",
    createdBy: "krish muth",
    questionDate: null, // no data
    reviewer: "anil",
    options: {
      A: '',
      B: '',
      C: '',
      D: ''
    },
    explanations: '',
    date: new Date("2025-09-15T16:32:00")
  },
  {
    id: "4960",
    subject: "Hindi",
    status: "review",
    number: '14',
    question: "Which value in the Preamble promotes dignity of the individual and unity of the nation?",
    correctOption: "Option C",
    difficulty: "Easy",
    createdBy: "krish muth",
    questionDate: null, // no data
    reviewer: "anil",
    options: {
      A: '',
      B: '',
      C: '',
      D: ''
    },
    explanations: '',
    date: undefined
  },
  {
    id: "4960",
    subject: "Hindi",
    status: "draft",
    number: '14',
    question: "Which value in the Preamble promotes dignity of the individual and unity of the nation?",
    correctOption: "Option C",
    difficulty: "Easy",
    createdBy: "krish muth",
    questionDate: null, // no data
    reviewer: "anil",
    options: {
      A: '',
      B: '',
      C: '',
      D: ''
    },
    explanations: '',
    date: undefined
  },
];


export const mockCustomers: Customer[] = [
  {
    id: '1',
    phone: '+1234567890',
    fullName: 'John Smith',
    petName: 'Buddy',
    email: 'john.smith@example.com',
    city: 'New York',
    country: 'USA',
    currentSubject: 'Mathematics',
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    phone: '+1987654321',
    fullName: 'Sarah Johnson',
    petName: 'Luna',
    email: 'sarah.johnson@example.com',
    city: 'Los Angeles',
    country: 'USA',
    currentSubject: 'Science',
    createdAt: new Date('2024-01-20')
  },
  {
    id: '3',
    phone: '+1122334455',
    fullName: 'Michael Brown',
    petName: 'Max',
    email: 'michael.brown@example.com',
    city: 'Chicago',
    country: 'USA',
    currentSubject: 'History',
    createdAt: new Date('2024-02-01')
  },
    {
    id: '4',
    phone: '+1234567890',
    fullName: 'John Smith',
    petName: 'Buddy',
    email: 'john.smith@example.com',
    city: 'New York',
    country: 'USA',
    currentSubject: 'Mathematics',
    createdAt: new Date('2024-01-15')
  },
    {
    id: '5',
    phone: '+1234567890',
    fullName: 'John Smith',
    petName: 'Buddy',
    email: 'john.smith@example.com',
    city: 'New York',
    country: 'USA',
    currentSubject: 'Mathematics',
    createdAt: new Date('2024-01-15')
  },
    {
    id: '6',
    phone: '+1234567890',
    fullName: 'John Smith',
    petName: 'Buddy',
    email: 'john.smith@example.com',
    city: 'New York',
    country: 'USA',
    currentSubject: 'Mathematics',
    createdAt: new Date('2024-01-15')
  },
    {
    id: '7',
    phone: '+1234567890',
    fullName: 'John Smith',
    petName: 'Buddy',
    email: 'john.smith@example.com',
    city: 'New York',
    country: 'USA',
    currentSubject: 'Mathematics',
    createdAt: new Date('2024-01-15')
  },
    {
    id: '8',
    phone: '+1234567890',
    fullName: 'John Smith',
    petName: 'Buddy',
    email: 'john.smith@example.com',
    city: 'New York',
    country: 'USA',
    currentSubject: 'Mathematics',
    createdAt: new Date('2024-01-15')
  },
];

export const mockOrders: Order[] = [
  {
    id: '1004',
    customerId: '1',
    customerName: 'John Smith',
    subject: 'Mathematics',
    createdBy: 'admin',
    fees: 150.00,
    status: 'paid',
    createdAt: new Date('2024-01-16'),
    paidAt: new Date('2024-10-17')
  },
    {
    id: '1001',
    customerId: '1',
    customerName: 'John Smith',
    subject: 'Mathematics',
    createdBy: 'admin',
    fees: 150.00,
    status: 'paid',
    createdAt: new Date('2024-0-16'),
    paidAt: new Date('2024-01-17')
  },
  {
    id: '1002',
    customerId: '2',
    customerName: 'Sarah Johnson',
    subject: 'Science',
    createdBy: 'admin',
    fees: 200.00,
    status: 'pending',
    createdAt: new Date('2024-01-21')
  },
  {
    id: '1003',
    customerId: '3',
    customerName: 'Michael Brown',
    subject: 'History',
    createdBy: 'admin',
    fees: 120.00,
    status: 'paid',
    createdAt: new Date('2024-02-02'),
    paidAt: new Date('2024-02-03')
  },
  {
    id: '1005',
    customerId: '1',
    customerName: 'John Smith',
    subject: 'Mathematics',
    createdBy: 'admin',
    fees: 150.00,
    status: 'paid',
    createdAt: new Date('2024-01-16'),
    paidAt: new Date('2024-10-17')
  },
];

// export const mockQuestions: Question[] = [
//   {
//     id: 'Q001',
//     subject: 'Mathematics',
//     difficulty: 'medium',
//     date: new Date('2024-01-10'),
//     question: 'What is the derivative of x²?',
//     options: {
//       A: '2x',
//       B: 'x²',
//       C: '2',
//       D: 'x'
//     },
//     correctOption: 'A',
//     explanations: 'The derivative of x² is 2x using the power rule.',
//     status: 'live',
//     reviewer: 'Dr. Smith'
//   },
//   {
//     id: 'Q002',
//     subject: 'Science',
//     difficulty: 'easy',
//     date: new Date('2024-01-12'),
//     question: 'What is the chemical formula for water?',
//     options: {
//       A: 'H2O',
//       B: 'CO2',
//       C: 'NaCl',
//       D: 'O2'
//     },
//     correctOption: 'A',
//     explanations: 'Water consists of two hydrogen atoms and one oxygen atom.',
//     status: 'live',
//     reviewer: 'Dr. Johnson'
//   },
//   {
//     id: 'Q003',
//     subject: 'History',
//     difficulty: 'hard',
//     date: new Date('2024-01-14'),
//     question: 'When did World War II end?',
//     options: {
//       A: '1944',
//       B: '1945',
//       C: '1946',
//       D: '1947'
//     },
//     correctOption: 'B',
//     explanations: 'World War II ended in 1945 with the surrender of Japan.',
//     status: 'review'
//   },
//   {
//     id: 'Q004',
//     subject: 'Mathematics',
//     difficulty: 'medium',
//     date: new Date('2024-01-10'),
//     question: 'What is the derivative of x²?',
//     options: {
//       A: '2x',
//       B: 'x²',
//       C: '2',
//       D: 'x'
//     },
//     correctOption: 'A',
//     explanations: 'The derivative of x² is 2x using the power rule.',
//     status: 'live',
//     reviewer: 'Dr. Smith'
//   },
// ];