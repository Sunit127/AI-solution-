export interface Inquiry {
  id?: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  jobTitle: string;
  inquiryType: string;
  jobDetails: string;
  preferredDemoDate?: string | null;
  status?: string;
  createdAt?: Date;
  updatedAt?: Date;
  satisfactionRating?: number | null;
  satisfactionFeedback?: string | null;
  satisfactionSubmittedAt?: Date | null;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T | null;
}