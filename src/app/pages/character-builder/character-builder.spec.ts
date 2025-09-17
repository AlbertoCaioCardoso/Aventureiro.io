import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CharacterBuilder } from './character-builder';

describe('CharacterBuilder', () => {
  let component: CharacterBuilder;
  let fixture: ComponentFixture<CharacterBuilder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharacterBuilder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CharacterBuilder);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
