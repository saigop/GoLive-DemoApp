import { User, Event, EventInfo } from './types';

export const mockUsers: User[] = [
  { id: 1, name: 'John Doe', email: 'john.doe@example.com', eventRegistered: 'Annual Tech Conference', registrationDate: 'Oct 1, 2023' },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', eventRegistered: 'Marketing Webinar Q4', registrationDate: 'Oct 5, 2023' },
  { id: 3, name: 'Alex Johnson', email: 'alex.j@example.com', eventRegistered: 'Annual Tech Conference', registrationDate: 'Oct 12, 2023' },
  { id: 4, name: 'Emily Davis', email: 'emily.d@example.com', eventRegistered: 'Product Launch Event', registrationDate: 'Nov 2, 2023' },
  { id: 5, name: 'Michael Brown', email: 'michael.b@example.com', eventRegistered: 'Developer Summit 2024', registrationDate: 'Nov 15, 2023' },
  { id: 6, name: 'Sarah Wilson', email: 'sarah.w@example.com', eventRegistered: 'Marketing Webinar Q4', registrationDate: 'Nov 20, 2023' },
];

export const mockEvents: Event[] = [
    { id: 'annual-tech-conference', name: 'Annual Tech Conference' },
    { id: 'marketing-webinar-q4', name: 'Marketing Webinar Q4' },
    { id: 'product-launch-event', name: 'Product Launch Event' },
    { id: 'developer-summit-2024', name: 'Developer Summit 2024' },
];

export const mockEventInfo: EventInfo[] = [
  { id: 1, name: 'Annual Tech Conference', date: 'Oct 25, 2023', authType: 'Paid', status: 'Live', sourceStatus: 'Connected' },
  { id: 2, name: 'Marketing Webinar Q4', date: 'Nov 15, 2023', authType: 'Email', status: 'Live', sourceStatus: 'Connected' },
  { id: 3, name: 'Product Launch Event', date: 'Dec 01, 2023', authType: 'Public', status: 'Draft', sourceStatus: 'Inactive' },
  { id: 4, name: 'All-Hands Meeting', date: 'Dec 20, 2023', authType: 'Email', status: 'Archived', sourceStatus: 'Inactive' },
];
