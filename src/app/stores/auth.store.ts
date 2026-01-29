import { Injectable, signal, computed } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
    providedIn: 'root'
})
export class AuthStore {

    private readonly TOKEN_KEY = 'auth_token';
    private currentUserSignal = signal<User | null>(null);
    private tokenSignal = signal<string | null>(null);

    isLoggedIn = computed(() => this.tokenSignal() !== null && this.currentUserSignal() !== null);

    get currentUser() {
        return this.currentUserSignal.asReadonly();
    }
    get token() {
        return this.tokenSignal.asReadonly();
    }

    constructor() {
        this.loadFromStorage();
    }

    private loadFromStorage(): void {
        const token = sessionStorage.getItem(this.TOKEN_KEY);
        if (token) {
            this.tokenSignal.set(token);
        }
    }

    setAuth(user: User, token: string): void {
        this.currentUserSignal.set(user);
        this.tokenSignal.set(token);
        sessionStorage.setItem(this.TOKEN_KEY, token);
    }

    clearAuth(): void {
        this.currentUserSignal.set(null);
        this.tokenSignal.set(null);
        sessionStorage.removeItem(this.TOKEN_KEY);
    }
    // פונקציה לקבלת הטוקן הנוכחי
    getToken(): string | null {
        return this.tokenSignal();
    }
}