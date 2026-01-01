import { RiskHighlightDirective } from './risk-highlight.directive';
import { TestBed } from '@angular/core/testing';

describe('RiskHighlightDirective', () => {
  it('should create an instance', () => {
    TestBed.configureTestingModule({});
    const directive = TestBed.inject(RiskHighlightDirective);
    expect(directive).toBeTruthy();
  });
});
