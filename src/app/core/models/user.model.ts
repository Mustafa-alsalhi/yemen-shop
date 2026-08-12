export type UserRole = 'admin' | 'user' | 'business';
export type BusinessStatus = 'pending' | 'active' | 'rejected';

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  businessStatus?: BusinessStatus;
  commercialRegister?: string;
  licenseNumber?: string;
  avatarUrl?: string;
  token?: string;
}

export interface LoginCredentials {
  email: string;
  password?: string;
  role?: UserRole;
  rememberMe?: boolean;
}

export interface RegisterDto {
  fullName: string;
  email: string;
  password?: string;
  role: UserRole;
  commercialRegister?: string;
  licenseNumber?: string;
  businessName?: string;
}
