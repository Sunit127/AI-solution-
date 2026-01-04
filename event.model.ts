export interface EventRegistration {
  id?: number;
  name: string;
  email: string;
  phone: string;
  eventId: number;
  company?: string;
  dietaryRequirements?: string;
  registrationDate?: Date;
  status?: string;
  
  // Computed properties from backend
  eventName?: string;
  eventDate?: string;
  createdAt?: Date;
  jobTitle?: string;
}

export interface EventRegistrationResponse {
  success: boolean;
  message: string;
  data?: EventRegistration;
}