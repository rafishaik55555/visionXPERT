export type UserRole = 'SuperAdmin' | 'OrgManager' | 'Doctor' | 'Technician';

export interface User {
  Organization: string;
  OrganizationId: string;
  Location: string;
  Username: string;
  Password: string;
  FirstName?: string;
  LastName?: string;
  UserFirstName?: string;
  UserLastName?: string;
}
