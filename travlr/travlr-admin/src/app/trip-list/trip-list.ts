import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';
import { TripCard } from '../trip-card/trip-card';
import { AddTrip } from '../add-trip/add-trip';

@Component({
  selector: 'app-trip-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TripCard, AddTrip],
  templateUrl: './trip-list.html',
  styleUrl: './trip-list.css'
})
export class TripList implements OnInit {
  private tripService = inject(TripData);
  private changeDetector = inject(ChangeDetectorRef);

  public trips: Trip[] = [];
  public selectedTrip: Trip | null = null;
  private originalCode = '';

  ngOnInit(): void {
    this.loadTrips();
  }

  public loadTrips(): void {
    this.tripService.getTrips().subscribe({
      next: (value: Trip[]) => {
        this.trips = value;
        this.changeDetector.detectChanges();
      },
      error: (err) => console.error('Error retrieving trips:', err)
    });
  }

  public selectTrip(trip: Trip): void {
    this.selectedTrip = { ...trip };
    this.originalCode = trip.code;
  }

  public updateTrip(): void {
    if (!this.selectedTrip) return;

    this.tripService.updateTrip(this.originalCode, this.selectedTrip).subscribe({
      next: () => {
        this.selectedTrip = null;
        this.originalCode = '';
        this.loadTrips();
      },
      error: (err) => console.error('Error updating trip:', err)
    });
  }

  public deleteTrip(code: string): void {
    console.log('Deleting trip:', code);

    if (!confirm(`Delete trip ${code}?`)) return;

    this.tripService.deleteTrip(code).subscribe({
      next: () => {
        this.loadTrips();
      },
      error: (err) => console.error('Error deleting trip:', err)
    });
  }

  public cancelEdit(): void {
    this.selectedTrip = null;
    this.originalCode = '';
  }
}