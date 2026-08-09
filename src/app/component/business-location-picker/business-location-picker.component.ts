import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, Output, EventEmitter, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

declare var L: any;

@Component({
  selector: 'app-business-location-picker',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './business-location-picker.component.html',
  styleUrl: './business-location-picker.component.css'
})
export class BusinessLocationPickerComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('map', { static: false }) mapElement!: ElementRef;
  @Output() locationConfirmed = new EventEmitter<{ lat: number, lng: number, address: string }>();

  locationForm!: FormGroup;

  private map: any;
  private marker: any;

  isLoadingLocation: boolean = false;
  locationError: string = '';

  constructor(private fb: FormBuilder, private http: HttpClient) { }

  ngOnInit(): void {
    this.locationForm = this.fb.group({
      latitude: ['', Validators.required],
      longitude: ['', Validators.required],
      address: ['', Validators.required]
    });
  }

  ngAfterViewInit(): void {
    this.lazyLoadLeaflet();
  }

  ngOnDestroy(): void {
    if (this.map) {
      this.map.remove();
    }
  }

  private lazyLoadLeaflet(): void {
    if ((window as any).L) {
      this.initMap();
      return;
    }

    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(css);

    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.onload = () => this.initMap();
    document.head.appendChild(script);
  }

  private initMap(defaultLat = 15.3694, defaultLng = 44.1910): void {
    // Default to Sanaa, Yemen as fallback
    this.map = L.map(this.mapElement.nativeElement).setView([defaultLat, defaultLng], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap YOLO'
    }).addTo(this.map);

    const customIcon = L.divIcon({
      className: 'custom-pin',
      html: `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="#F97316" viewBox="0 0 16 16"><path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/></svg>`,
      iconSize: [36, 36],
      iconAnchor: [18, 36]
    });

    this.marker = L.marker([defaultLat, defaultLng], {
      icon: customIcon,
      draggable: true
    }).addTo(this.map);

    this.updateFormCoordinates(defaultLat, defaultLng, false);

    // Event listeners
    this.marker.on('dragend', (event: any) => {
      const position = event.target.getLatLng();
      this.updateFormCoordinates(position.lat, position.lng, true);
    });

    this.map.on('click', (event: any) => {
      const position = event.latlng;
      this.marker.setLatLng(position);
      this.updateFormCoordinates(position.lat, position.lng, true);
    });
  }

  detectMyLocation(): void {
    if (!navigator.geolocation) {
      this.locationError = 'متصفحك الحالي لا يدعم ميزة تحديد الموقع.';
      return;
    }

    this.isLoadingLocation = true;
    this.locationError = '';

    navigator.geolocation.getCurrentPosition(
      (position) => {
        this.isLoadingLocation = false;
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        if (this.map && this.marker) {
          this.map.setView([lat, lng], 15);
          this.marker.setLatLng([lat, lng]);
        }
        this.updateFormCoordinates(lat, lng, true);
      },
      (error) => {
        this.isLoadingLocation = false;
        switch (error.code) {
          case error.PERMISSION_DENIED:
            this.locationError = 'تم رفض صلاحية الوصول للموقع. يرجى السماح للمتصفح بقراءة موقعك.';
            break;
          case error.POSITION_UNAVAILABLE:
            this.locationError = 'معلومات الموقع غير متوفرة حالياً.';
            break;
          case error.TIMEOUT:
            this.locationError = 'انتهى وقت طلب الموقع.';
            break;
          default:
            this.locationError = 'حدث خطأ غير معروف أثناء تحديد الموقع.';
            break;
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }

  private updateFormCoordinates(lat: number, lng: number, fetchAddress: boolean): void {
    this.locationForm.patchValue({
      latitude: lat.toFixed(6),
      longitude: lng.toFixed(6)
    });

    if (fetchAddress) {
      this.reverseGeocode(lat, lng);
    }
  }

  private reverseGeocode(lat: number, lng: number): void {
    this.locationForm.patchValue({ address: 'جاري جلب العنوان...' });

    // Using Nominatim API for OpenStreetMap Reverse Geocoding
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`;

    this.http.get<any>(url).subscribe({
      next: (res) => {
        if (res && res.display_name) {
          this.locationForm.patchValue({ address: res.display_name });
        } else {
          this.locationForm.patchValue({ address: '' });
        }
      },
      error: () => {
        this.locationForm.patchValue({ address: '' });
      }
    });
  }

  confirmLocation(): void {
    if (this.locationForm.valid) {
      this.locationConfirmed.emit({
        lat: parseFloat(this.locationForm.value.latitude),
        lng: parseFloat(this.locationForm.value.longitude),
        address: this.locationForm.value.address
      });
      alert('تم تحديث إحداثيات المشأة بنجاح.');
    } else {
      this.locationForm.markAllAsTouched();
    }
  }
}
