import { Directive, Input, OnChanges, ElementRef, SimpleChanges, Renderer2 } from '@angular/core';

@Directive({
  selector: 'polygon[appSvgPolygon]'
})

export class SvgPolygonDirective implements OnChanges {
  @Input() points: string;

  constructor(private el: ElementRef<SVGPolygonElement>, private renderer: Renderer2) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.points && this.points) {
      this.renderer.setAttribute(this.el.nativeElement, 'points', this.points);
    }
  }
}
