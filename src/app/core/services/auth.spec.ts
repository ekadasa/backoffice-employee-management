import { TestBed } from '@angular/core/testing';
import { Auth, MOCK_PASSWORD, MOCK_USERNAME } from './auth';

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
    expect(service.login(MOCK_USERNAME, MOCK_PASSWORD)).toBe(true);
    expect(service.isLoggedIn()).toBe(true);
    expect(service.username()).toBe(MOCK_USERNAME);
  });

  it('rejects invalid credentials', () => {
    expect(service.login(MOCK_USERNAME, 'random-password')).toBe(false);
    expect(service.isLoggedIn()).toBe(false);
  });

  it('sucessfully logout', () => {
    service.login(MOCK_USERNAME, MOCK_PASSWORD);
    expect(service.isLoggedIn()).toBe(true);

    service.logout();
    expect(service.isLoggedIn()).toBe(false);
  });
});
