import { cookies } from 'next/headers';
import { db } from './db';
import { User } from './initialData';

export async function getSessionUser(): Promise<User> {
  const cookieStore = await cookies();
  const email = cookieStore.get('medknow_user_email')?.value || 'mubashir.ali@apexhealth.com';
  
  const user = db.getUserByEmail(email);
  if (user) return user;
  
  // Default to receptionist
  return db.getUsers()[1]; 
}

export async function setSessionUser(email: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set('medknow_user_email', email, { path: '/' });
}

export async function getSessionOrg() {
  return db.getOrganization();
}
