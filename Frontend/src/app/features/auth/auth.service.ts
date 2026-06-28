import { Injectable } from '@angular/core';
import { LocalStorageService } from '../../core/services/local-storage.service';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly AUTH_KEY = 'currentUser';
  private authStatus: BehaviorSubject<boolean>;

  constructor(private localStorageService: LocalStorageService) {
    this.authStatus = new BehaviorSubject<boolean>(this.hasToken());
  }

  public get authStatus$(): Observable<boolean> {
    return this.authStatus.asObservable();
  }

  private hasToken(): boolean {
    return !!this.localStorageService.getItem(this.AUTH_KEY);
  }

  login(userData: any): boolean {
    // Simulate API call and validation
    // For this mock, we just assume login is successful and store user data
    this.localStorageService.setItem(this.AUTH_KEY, userData);
    this.authStatus.next(true);
    return true;
  }

  register(userData: any): boolean {
    // Simulate registration
    this.localStorageService.setItem(this.AUTH_KEY, userData);
    this.authStatus.next(true);
    return true;
  }

  logout(): void {
    this.localStorageService.removeItem(this.AUTH_KEY);
    this.authStatus.next(false);
  }

  isAuthenticated(): boolean {
    return this.authStatus.value;
  }

  getCurrentUser(): any {
    return this.localStorageService.getItem(this.AUTH_KEY);
  }
}
