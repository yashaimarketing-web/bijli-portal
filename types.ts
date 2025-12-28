
export type UserRole = 'GUEST' | 'EMPLOYEE' | 'ADMIN' | 'CONSUMER' | 'SYSTEM';

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderMobile: string;
  recipientId: string;
  recipientName: string;
  subject: string;
  content: string;
  timestamp: number;
}

// Added Booking interface to fix missing export error
export interface Booking {
  id: string;
  employeeId: string;
  employeeName: string;
  customerName: string;
  customerMobile: string;
  date: string;
  time: string;
  problemType: string;
  message: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Completed';
  createdAt: number;
}

export interface PasswordResetRequest {
  id: string;
  name: string;
  mobile: string;
  status: 'Pending' | 'Resolved';
  timestamp: number;
}

export interface SystemLog {
  id: string;
  action: string;
  performedBy: string;
  targetId: string;
  details: string;
  timestamp: number;
}

export interface AppNotification {
  id: string;
  userId: string; 
  title: string;
  message: string;
  type: 'MESSAGE_RECEIVED' | 'SYSTEM';
  isRead: boolean;
  createdAt: number;
}

export type ListingStatus = 'Pending' | 'Approved' | 'Rejected' | 'Disabled';

export interface Employee {
  id: string;
  name: string;
  mobile: string;
  whatsappNumber?: string;
  email?: string;
  city: string;
  category: string;
  designation: string;
  experience: string;
  workplace: string; 
  residence: string; 
  workArea: string;
  description: string; 
  photo: string;
  status: ListingStatus;
  password?: string;
  feeder?: string;
  createdAt: number;
  isVerified: boolean;
}

export interface Consumer {
  id: string;
  name: string;
  mobile: string;
  whatsappNumber?: string;
  kNumber: string;
  accountNumber: string;
  meterNumber: string;
  connectionType: string;
  feeder: string;
  address: string;
  photo: string;
  password?: string;
  status?: ListingStatus;
  createdAt: number;
  isVerified: boolean;
}

export interface AdminAccount {
  id: string;
  name: string;
  mobile: string;
  photo: string;
  email?: string;
  whatsappNumber?: string;
  designation: string;
  adminRole: string;
  address: string;
  password?: string;
  status: ListingStatus;
  createdAt: number;
}

export interface AuthState {
  user: Employee | Consumer | AdminAccount | null;
  role: UserRole;
}
