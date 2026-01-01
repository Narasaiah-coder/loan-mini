import { Directive, ElementRef, Input } from '@angular/core';

@Directive({
  selector: '[appRiskHighlight]',
  standalone: true
})
export class RiskHighlightDirective {
  @Input() appRiskHighlight: 'Low' | 'Medium' | 'High' = 'Low';

  constructor(private el: ElementRef) {}

  ngOnChanges() {
    // Simple visual cue: red border only for High risk
    this.el.nativeElement.style.border =
      this.appRiskHighlight === 'High' ? '2px solid red' : 'none';
  }
}
