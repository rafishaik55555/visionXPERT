import { loadConfig } from './configLoader';
import { User, UserRole } from '../types';

const users = loadConfig<Record<UserRole, User>>('users');

export function getUser(): User {
  const role = (process.env.USER as UserRole) || 'OrgManager';
  const user = users[role];

  if (!user || !user.Username) {
    throw new Error(
      `User data for role '${role}' is missing or incomplete. Check test-config/<env>/users.json.`
    );
  }

  return user;
}
