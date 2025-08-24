import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PreviousBookingsComponent } from './previous-bookings.component';
import { By } from '@angular/platform-browser';

describe('PreviousBookingsComponent', () => {
  let component: PreviousBookingsComponent;
  let fixture: ComponentFixture<PreviousBookingsComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [PreviousBookingsComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(PreviousBookingsComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should show loading initially', () => {
    const compiled = fixture.debugElement.nativeElement;
    expect(compiled.querySelector('.loading')?.textContent).toContain('Loading bookings...');
  });

  it('should fetch bookings and render table', () => {
    const mockBookings = [
      {
        id: 'B001',
        senderName: 'Alice',
        receiverName: 'Bob',
        weightKg: 5,
        serviceType: 'Express',
        pickupDate: '2025-08-20',
        estimate: 500,
        status: 'Delivered'
      }
    ];

    // Expect API call
    const req = httpMock.expectOne('http://localhost:8080/api/bookings');
    expect(req.request.method).toBe('GET');
    req.flush(mockBookings);

    fixture.detectChanges();

    const tableRows = fixture.debugElement.queryAll(By.css('tbody tr'));
    expect(tableRows.length).toBe(1);

    const firstRowText = tableRows[0].nativeElement.textContent;
    expect(firstRowText).toContain('Alice');
    expect(firstRowText).toContain('Bob');
    expect(firstRowText).toContain('Express');
  });

  it('should handle API error', () => {
    const req = httpMock.expectOne('http://localhost:8080/api/bookings');
    req.error(new ErrorEvent('Network error'));

    fixture.detectChanges();

    const errorMsg = fixture.debugElement.query(By.css('.error'))?.nativeElement.textContent;
    expect(errorMsg).toContain('Failed to load previous bookings.');
  });
});
