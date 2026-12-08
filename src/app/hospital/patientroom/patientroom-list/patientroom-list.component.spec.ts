import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientroomListComponent } from './patientroom-list.component';

describe('PatientroomListComponent', () => {
  let component: PatientroomListComponent;
  let fixture: ComponentFixture<PatientroomListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientroomListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatientroomListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
