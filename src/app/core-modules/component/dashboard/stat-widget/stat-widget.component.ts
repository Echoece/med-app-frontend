import { Component, Input } from '@angular/core';
import { NgClass, NgForOf } from '@angular/common';

@Component({
    selector: 'app-stat-widget-new',
    imports: [NgClass, NgForOf],
    templateUrl: './stat-widget.component.html',
    styleUrl: './stat-widget.component.scss'
})
export class StatWidgetComponent {
    @Input() card: Card | undefined;
}


interface Card {
    title: string;
    value: string | number;
    icon: string;
    iconColor: string;
    bgColor: string;

    change?: string; // optional
    note?: string;   // optional
    route?: string;  // optional: if you want to make the card clickable
}
