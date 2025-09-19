export enum Status {
  Active = 'نشط',
  Enabled = 'مفعل',
  Disabled = 'غير مفعل',
}

export enum UserRole {
    SuperAdmin = 'مدير عام',
    Editor = 'محرر',
    Viewer = 'مشاهد',
    DataEntry = 'مدخل بيانات',
}

export interface Category {
  id: number;
  title: string; // Arabic title
  titleEn?: string;
  description: string;
  order: number;
  status: Status;
  createdAt: string;
}

export interface Candidate {
  id: number;
  name: string; // Arabic name
  nameEn?: string;
  imageUrl: string;
  poll: string;
  pollId: number;
  votes: number;
  status: Status;
  description?: string;
}

export interface Sponsor {
  id: number;
  name: string;
  logoUrl: string;
  website: string;
  status: Status;
  order: number;
}

export interface Poll {
    id: number;
    title: string; // Arabic title
    titleEn?: string;
    category: string;
    candidates: number;
    votes: number;
    status: Status;
    createdAt: string;
    startDate?: string;
    endDate?: string;
    description?: string;
}

export interface User {
    id: number;
    email: string;
    role: UserRole;
    status: Status;
    lastLogin: string;
}

export interface VoteLog {
    id: number;
    candidateName: string;
    pollName: string;
    timestamp: string;
    ipAddress: string;
}