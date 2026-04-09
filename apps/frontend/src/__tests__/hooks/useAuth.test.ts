import { renderHook, act } from '@testing-library/react';
import { useAuth } from '../hooks/useAuth';

describe('useAuth', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('initializes with no user and loading false', () => {
    const { result } = renderHook(() => useAuth());
    expect(result.current.user).toBeNull();
    expect(result.current.loading).toBe(false);
  });

  it('stores tokens in localStorage on login', async () => {
    const { result } = renderHook(() => useAuth());
    
    // Mock successful login response
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({
          success: true,
          data: {
            accessToken: 'test-token',
            refreshToken: 'test-refresh',
            user: { id: '1', email: 'test@test.com', name: 'Test', role: 'USER', province: 'Luanda' }
          }
        })
      })
    ) as jest.Mock;

    await act(async () => {
      await result.current.login('test@test.com', 'password');
    });

    expect(localStorage.getItem('accessToken')).toBe('test-token');
    expect(localStorage.getItem('refreshToken')).toBe('test-refresh');
  });
});
