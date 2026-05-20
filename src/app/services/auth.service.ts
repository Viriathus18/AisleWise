import { Injectable } from '@angular/core';

export type AuthRole = 'admin' | 'manager' | 'staff' | 'customer';

export interface AuthSession {
  email: string;
  role: AuthRole;
  loggedInAt: string;
}

const SESSION_STORAGE_KEY = 'aislewiseSession';

@Injectable({ providedIn: 'root' })
export class AuthService {
  get session(): AuthSession | null {
    if (typeof localStorage === 'undefined') {
      return null;
    }

    try {
      const session = JSON.parse(localStorage.getItem(SESSION_STORAGE_KEY) || 'null') as Partial<AuthSession> | null;

      if (
        session &&
        typeof session.email === 'string' &&
        (session.role === 'admin' || session.role === 'manager' || session.role === 'staff' || session.role === 'customer')
      ) {
        return {
          email: session.email,
          role: session.role,
          loggedInAt: typeof session.loggedInAt === 'string' ? session.loggedInAt : new Date().toISOString(),
        };
      }
    } catch {
      return null;
    }

    return null;
  }

  get isAuthenticated(): boolean {
    return this.session !== null;
  }

  startSession(email: string, role: AuthRole): void {
    if (typeof localStorage === 'undefined') {
      return;
    }

    localStorage.setItem(
      SESSION_STORAGE_KEY,
      JSON.stringify({
        email,
        role,
        loggedInAt: new Date().toISOString(),
      } satisfies AuthSession),
    );
  }

  endSession(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }
}
