import { tools } from 'competition-factory';

// Factory 8.0 requires the reference instant; pass the current time, as 7.x did implicitly.
export const generateId = (): string => tools.generateTimeCode(0, new Date());
