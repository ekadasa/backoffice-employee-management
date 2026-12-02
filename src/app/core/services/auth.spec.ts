import { TestBed } from '@angular/core/testing';
import { Auth } from './auth';

describe('Auth', () => {
  let service: Auth;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Auth);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('sucessfully login with mock credentials', () => {
    expect(service.login('admin', '12345')).toBe(true);
    expect(service.isLoggedIn()).toBe(true);
    expect(service.username()).toBe('admin');
  });

  it('rejects invalid credentials', () => {
    expect(service.login('admin', 'random-password')).toBe(false);
    expect(service.isLoggedIn()).toBe(false);
  });

  it('sucessfully logout', () => {
    service.login('admin', '12345');
    expect(service.isLoggedIn()).toBe(true);

    service.logout();
    expect(service.isLoggedIn()).toBe(false);
  });
});
