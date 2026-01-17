import { UserRole } from './enums';

export interface UserData {
  id?: string;
  email: string;
  email_lower?: string;
  name: string;
  name_lower?: string;
  role: UserRole;
  status: boolean;
  phoneNumber?: string;
  createdAt: Date;
  updatedAt?: Date;
}

export interface SignupFormData {
  name: string;
  email: string;
  phoneNumber?: string;
  role: UserRole;
  password: string;
  confirmPassword: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}
