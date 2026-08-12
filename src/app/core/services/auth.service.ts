import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { UserSession, LoginCredentials, RegisterDto, BusinessStatus, UserRole } from '../models/user.model';

const STORAGE_KEY = 'yemen_shop_user_session';
const USERS_DB_KEY = 'yemen_shop_users_db';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Mock Admin accounts list
  private readonly ADMIN_CREDENTIALS = [
    { email: 'admin1@example.com', pass: 'Admin@123', name: 'المدير الأول' },
    { email: 'admin2@example.com', pass: 'Admin@123', name: 'المدير الثاني' },
    { email: 'admin3@example.com', pass: 'Admin@123', name: 'المدير الثالث' }
  ];

  // Signals for state management (Angular 21)
  currentUser = signal<UserSession | null>(this.loadStoredSession());
  isAuthenticated = computed(() => this.currentUser() !== null);
  userRole = computed(() => this.currentUser()?.role || null);

  constructor(private router: Router) {
    this.initMockDatabase();
  }

  /**
   * Initializes local storage mock database with default test users if empty
   */
  private initMockDatabase(): void {
    if (!localStorage.getItem(USERS_DB_KEY)) {
      const defaultUsers: UserSession[] = [
        {
          id: 'admin-1',
          name: 'المدير الأول',
          email: 'admin1@example.com',
          role: 'admin',
          avatarUrl: 'assets/images/admin.png'
        },
        {
          id: 'user-demo',
          name: 'مستخدم تجريبي',
          email: 'user@example.com',
          role: 'user'
        },
        {
          id: 'biz-pending-1',
          name: 'متجر يمن ستور (قيد المراجعة)',
          email: 'biz1@example.com',
          role: 'business',
          businessStatus: 'pending',
          commercialRegister: 'CR-99281',
          licenseNumber: 'LIC-4482'
        },
        {
          id: 'biz-active-1',
          name: 'شركة صنعاء التقنية',
          email: 'biz2@example.com',
          role: 'business',
          businessStatus: 'active',
          commercialRegister: 'CR-10492',
          licenseNumber: 'LIC-8821'
        }
      ];
      localStorage.setItem(USERS_DB_KEY, JSON.stringify(defaultUsers));
    }
  }

  private loadStoredSession(): UserSession | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  /**
   * Main Login method with mock validation & conditional routing logic
   */
  login(credentials: LoginCredentials): Observable<{ user: UserSession; redirectUrl: string }> {
    const email = credentials.email.trim().toLowerCase();
    const pass = credentials.password || '';

    // 1. Check for Admin Credentials (3 pre-defined Mock Admins)
    const matchedAdmin = this.ADMIN_CREDENTIALS.find(
      a => a.email.toLowerCase() === email && a.pass === pass
    );

    let session: UserSession;

    if (matchedAdmin) {
      session = {
        id: `admin-${Date.now()}`,
        name: matchedAdmin.name,
        email: matchedAdmin.email,
        role: 'admin',
        token: `mock-jwt-token-admin-${Date.now()}`
      };
    } else {
      // 2. Check mock registered users database
      const usersDb: UserSession[] = JSON.parse(localStorage.getItem(USERS_DB_KEY) || '[]');
      const foundUser = usersDb.find(u => u.email.toLowerCase() === email);

      const selectedRole = credentials.role || (foundUser ? foundUser.role : 'user');
      const bizStatus: BusinessStatus | undefined = selectedRole === 'business'
        ? (foundUser?.businessStatus || 'pending')
        : undefined;

      session = {
        id: foundUser ? foundUser.id : `user-${Date.now()}`,
        name: foundUser ? foundUser.name : (email.split('@')[0] || 'مستخدم'),
        email: email,
        role: selectedRole,
        businessStatus: bizStatus,
        commercialRegister: foundUser?.commercialRegister,
        licenseNumber: foundUser?.licenseNumber,
        token: `mock-jwt-token-${Date.now()}`
      };
    }

    const redirectUrl = this.getRedirectPath(session);

    return of({ user: session, redirectUrl }).pipe(
      delay(800), // Simulate network latency
      tap(res => {
        this.saveSession(res.user);
      })
    );
  }

  /**
   * Registration method with dynamic Business fields support
   */
  register(userData: RegisterDto): Observable<{ user: UserSession; redirectUrl: string }> {
    const isBusiness = userData.role === 'business';
    const newSession: UserSession = {
      id: `user-${Date.now()}`,
      name: userData.fullName,
      email: userData.email.trim().toLowerCase(),
      role: userData.role,
      businessStatus: isBusiness ? 'pending' : undefined,
      commercialRegister: userData.commercialRegister,
      licenseNumber: userData.licenseNumber,
      token: `mock-jwt-token-reg-${Date.now()}`
    };

    // Save to local mock DB
    const usersDb: UserSession[] = JSON.parse(localStorage.getItem(USERS_DB_KEY) || '[]');
    usersDb.push(newSession);
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(usersDb));

    const redirectUrl = this.getRedirectPath(newSession);

    return of({ user: newSession, redirectUrl }).pipe(
      delay(900),
      tap(res => {
        this.saveSession(res.user);
      })
    );
  }

  /**
   * Mock Google Authentication Service
   */
  loginWithGoogle(selectedRole: UserRole = 'user'): Observable<{ user: UserSession; redirectUrl: string }> {
    const isBusiness = selectedRole === 'business';
    const googleSession: UserSession = {
      id: `google-${Date.now()}`,
      name: 'مستخدم جوجل',
      email: 'user.google@gmail.com',
      role: selectedRole,
      businessStatus: isBusiness ? 'pending' : undefined,
      avatarUrl: 'https://lh3.googleusercontent.com/a/default-user',
      token: `mock-google-token-${Date.now()}`
    };

    const redirectUrl = this.getRedirectPath(googleSession);

    return of({ user: googleSession, redirectUrl }).pipe(
      delay(1000),
      tap(res => {
        this.saveSession(res.user);
      })
    );
  }

  /**
   * Password Recovery Flow (Mock)
   */
  forgotPassword(email: string): Observable<{ success: boolean; message: string }> {
    return of({
      success: true,
      message: `تم إرسال تعليمات إعادة ضبط كلمة المرور بنجاح إلى البريد: ${email}`
    }).pipe(delay(1000));
  }

  /**
   * Admin function to approve or update business status
   */
  updateBusinessStatus(userId: string, status: BusinessStatus): Observable<boolean> {
    const usersDb: UserSession[] = JSON.parse(localStorage.getItem(USERS_DB_KEY) || '[]');
    const index = usersDb.findIndex(u => u.id === userId);
    if (index !== -1) {
      usersDb[index].businessStatus = status;
      localStorage.setItem(USERS_DB_KEY, JSON.stringify(usersDb));
      
      // Update current session if matching
      const current = this.currentUser();
      if (current && current.id === userId) {
        current.businessStatus = status;
        this.saveSession(current);
      }
      return of(true).pipe(delay(300));
    }
    return of(false);
  }

  /**
   * Helper to determine path based on user role and lifecycle status
   */
  getRedirectPath(user: UserSession): string {
    if (user.role === 'admin') {
      return '/admin/dashboard';
    }

    if (user.role === 'business') {
      if (user.businessStatus === 'pending') {
        return '/business/pending';
      }
      return '/admin/create-business'; // Or /business/dashboard / /admin/stores
    }

    // Default Regular User
    return '/home';
  }

  /**
   * Save session to signal and localStorage
   */
  private saveSession(session: UserSession): void {
    this.currentUser.set(session);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  }

  /**
   * Logout user
   */
  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem(STORAGE_KEY);
    this.router.navigate(['/login']);
  }
}
