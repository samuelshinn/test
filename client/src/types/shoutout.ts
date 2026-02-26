export type Category =
  | 'Teamwork'
  | 'Customer Impact'
  | 'Innovation'
  | 'Leadership'
  | 'Helpful'
  | 'Other';

export const categories: Category[] = [
  'Teamwork',
  'Customer Impact',
  'Innovation',
  'Leadership',
  'Helpful',
  'Other'
];

export interface PersonSummary {
  aadId: string;
  displayName: string;
  email: string;
}

export interface GifSelection {
  url: string;
  previewUrl: string;
}

export interface Shoutout {
  id: string;
  title: string;
  recipientName: string;
  recipientEmail: string;
  recipientAadId: string;
  recipientManagerEmail?: string;
  senderName: string;
  senderEmail: string;
  senderAadId: string;
  category: Category;
  message: string;
  gifUrl?: string;
  gifPreviewUrl?: string;
  status: string;
  createdAt: string;
}

export interface CreateShoutoutPayload {
  recipient: PersonSummary;
  category: Category;
  message: string;
  gif?: GifSelection;
}
