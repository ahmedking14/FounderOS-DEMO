import { describe, expect, test } from 'vitest';
import {
  OPERATOR_FIRST,
  OPERATOR_FULL,
  OPERATOR_LIFE_LABEL,
  OPERATOR_NEWSLETTER,
  OPERATOR_OWNER,
} from '@/lib/operator';

describe('operator identity', () => {
  test('is Ahmed King throughout the OS', () => {
    expect(OPERATOR_FIRST).toBe('Ahmed');
    expect(OPERATOR_FULL).toBe('Ahmed King');
    expect(OPERATOR_OWNER).toBe('Ahmed · Founder');
    expect(OPERATOR_LIFE_LABEL).toBe("Ahmed's Life");
    expect(OPERATOR_NEWSLETTER).toBe("Ahmed's Newsletter");
  });
});
