import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock Firebase modules globally
vi.mock('../services/firebase/config', () => ({
  db: {},
  auth: {},
  default: {},
}));

// Mock react-hot-toast
vi.mock('react-hot-toast', () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
  },
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));
