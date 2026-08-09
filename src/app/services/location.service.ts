import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private selectedCitySubject = new BehaviorSubject<string>('all');
  selectedCity$ = this.selectedCitySubject.asObservable();

  constructor() {}

  setCity(city: string): void {
    this.selectedCitySubject.next(city);
  }

  getCity(): string {
    return this.selectedCitySubject.getValue();
  }
}
