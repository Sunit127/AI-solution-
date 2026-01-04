export interface NewsletterSubscriber {
  id?: number;
  email: string;
  status?: string;
  subscribedAt?: Date;
  createdAt?: Date;
}