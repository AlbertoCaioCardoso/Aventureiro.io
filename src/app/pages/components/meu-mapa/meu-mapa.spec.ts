import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MeuMapa } from './meu-mapa';

describe('MeuMapa', () => {
  let component: MeuMapa;
  let fixture: ComponentFixture<MeuMapa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MeuMapa]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MeuMapa);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
