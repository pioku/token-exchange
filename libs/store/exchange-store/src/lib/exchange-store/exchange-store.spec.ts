import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExchangeStore } from './exchange-store';

describe('ExchangeStore', () => {
  let component: ExchangeStore;
  let fixture: ComponentFixture<ExchangeStore>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExchangeStore],
    }).compileComponents();

    fixture = TestBed.createComponent(ExchangeStore);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
