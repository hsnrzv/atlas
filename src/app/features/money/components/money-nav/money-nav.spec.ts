import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AtlasMoneyNav } from './money-nav';

describe('AtlasMoneyNav', () => {
  it('links both Money views', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(AtlasMoneyNav);
    await fixture.whenStable();
    const links = [...(fixture.nativeElement as HTMLElement).querySelectorAll('a')];
    expect(links.map((link) => [link.textContent?.trim(), link.getAttribute('href')])).toEqual([
      ['Baseline and impacts', '/money'],
      ['Projection', '/money/projection'],
    ]);
  });
});
