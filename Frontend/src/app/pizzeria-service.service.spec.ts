import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { PizzeriaServiceService } from './pizzeria-service.service';

describe('PizzeriaServiceService', () => {
  let service: PizzeriaServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(PizzeriaServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
