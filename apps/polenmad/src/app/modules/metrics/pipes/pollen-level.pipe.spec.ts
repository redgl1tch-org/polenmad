import { PollenLevelPipe } from './pollen-level.pipe';
import { TranslocoService } from '@jsverse/transloco';

describe('PollenLevelPipe', () => {
  it('create an instance', () => {
    const transloco = { translate: (key: string) => key } as TranslocoService;
    const pipe = new PollenLevelPipe(transloco);
    expect(pipe).toBeTruthy();
  });
});
