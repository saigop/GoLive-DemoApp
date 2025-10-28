export type Page = 'dashboard' | 'analytics' | 'users' | 'create-event' | 'settings';

export type CreateEventSection = 'details' | 'security' | 'video' | 'registration';

export interface User {
  id: number;
  name: string;
  email: string;
  eventRegistered: string;
  registrationDate: string;
}

export interface Event {
    id: string;
    name: string;
}

export interface EventInfo {
  id: number;
  name: string;
  date: string;
  authType: 'Paid' | 'Email' | 'Public';
  status: 'Live' | 'Draft' | 'Archived';
  sourceStatus: 'Connected' | 'Inactive';
}