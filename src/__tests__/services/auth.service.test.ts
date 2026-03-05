import { describe, it, expect, vi } from 'vitest';

vi.mock('firebase/auth', () => ({
  signInWithEmailAndPassword: vi.fn(),
  createUserWithEmailAndPassword: vi.fn(),
  signOut: vi.fn(),
  onAuthStateChanged: vi.fn(() => vi.fn()),
  GoogleAuthProvider: vi.fn(),
  signInWithPopup: vi.fn(),
  updateProfile: vi.fn(),
  getAuth: vi.fn(),
}));

describe('createAuthService', () => {
  it('exports a factory function', async () => {
    const mod = await import('../../services/auth/auth.service');
    expect(typeof mod.createAuthService).toBe('function');
  });

  it('singleton authService has required methods', async () => {
    const mod = await import('../../services/auth/auth.service');
    const { authService } = mod;
    expect(typeof authService.signIn).toBe('function');
    expect(typeof authService.signUp).toBe('function');
    expect(typeof authService.signInWithGoogle).toBe('function');
    expect(typeof authService.signOut).toBe('function');
    expect(typeof authService.onAuthStateChange).toBe('function');
  });

  it('signIn calls signInWithEmailAndPassword', async () => {
    const { signInWithEmailAndPassword } = await import('firebase/auth');
    const mockedFn = vi.mocked(signInWithEmailAndPassword);
    mockedFn.mockResolvedValueOnce({
      user: {
        uid: 'uid-123',
        email: 'test@example.com',
        displayName: 'Test User',
        photoURL: null,
      },
    } as never);

    const mod = await import('../../services/auth/auth.service');
    const service = mod.createAuthService();
    const user = await service.signIn('test@example.com', 'password123');

    expect(mockedFn).toHaveBeenCalledWith(
      expect.anything(),
      'test@example.com',
      'password123',
    );
    expect(user.id).toBe('uid-123');
    expect(user.email).toBe('test@example.com');
  });

  it('signOut calls firebase signOut', async () => {
    const { signOut } = await import('firebase/auth');
    const mockedFn = vi.mocked(signOut);
    mockedFn.mockResolvedValueOnce(undefined);

    const mod = await import('../../services/auth/auth.service');
    const service = mod.createAuthService();
    await service.signOut();

    expect(mockedFn).toHaveBeenCalled();
  });
});
