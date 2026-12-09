import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Ontspanning } from './ontspanning';

describe('Ontspanning', () => {
  let component: Ontspanning;
  let fixture: ComponentFixture<Ontspanning>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ontspanning],
    }).compileComponents();

    fixture = TestBed.createComponent(Ontspanning);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
