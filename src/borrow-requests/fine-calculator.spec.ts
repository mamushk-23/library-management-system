import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  it('should return 0 for an on-time return', () => {
    const due = new Date('2023-10-01');
    const returned = new Date('2023-09-30');
    expect(calculateFine(due, returned, 5)).toBe(0);
  });

  it('should calculate a fine for a late return', () => {
    const due = new Date('2023-10-01');
    const returned = new Date('2023-10-04'); 
    expect(calculateFine(due, returned, 5)).toBe(15);
  });
});
