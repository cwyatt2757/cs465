import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css'
})
export class TripCard {
  @Input() trip!: Trip;

  @Output() editTrip = new EventEmitter<Trip>();
  @Output() removeTrip = new EventEmitter<string>();

  public onEdit(): void {
    this.editTrip.emit(this.trip);
  }

  public onDelete(): void {
    this.removeTrip.emit(this.trip.code);
  }
}