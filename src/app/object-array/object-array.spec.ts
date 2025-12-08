import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ObjectArray } from './object-array';

describe('ObjectArray', () => {
  let component: ObjectArray;
  let fixture: ComponentFixture<ObjectArray>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObjectArray]
    }).compileComponents();

    fixture = TestBed.createComponent(ObjectArray);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
