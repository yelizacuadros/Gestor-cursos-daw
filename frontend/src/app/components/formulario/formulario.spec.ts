import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { AppModule } from '../../app-module';
import { Formulario } from './formulario';
import { CursoService, NuevoCurso } from '../../services/curso.service';

describe('Formulario', () => {
  let component: Formulario;
  let fixture: ComponentFixture<Formulario>;
  const enviados: NuevoCurso[] = [];

  // Servicio falso: el formulario solo necesita agregar(); no se hace ninguna petición HTTP.
  const servicioFalso = {
    agregar: (datos: NuevoCurso) => {
      enviados.push(datos);
      return of({ id: 9, ...datos });
    },
  };

  beforeEach(async () => {
    enviados.length = 0;
    await TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [{ provide: CursoService, useValue: servicioFalso }],
    }).compileComponents();

    fixture = TestBed.createComponent(Formulario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('abre el modal al pulsar el botón', () => {
    const boton = (fixture.nativeElement as HTMLElement).querySelector('button') as HTMLButtonElement;
    boton.click();
    fixture.detectChanges();

    expect(component['abierto']()).toBe(true);
    expect((fixture.nativeElement as HTMLElement).querySelector('.modal')).toBeTruthy();
  });

  it('no envía el curso si faltan datos y muestra los errores', () => {
    component['abrir']();
    component['guardar']();
    fixture.detectChanges();

    expect(enviados.length).toBe(0);
    expect(component['nombreInvalido']).toBe(true);
    expect(component['docenteInvalido']).toBe(true);
    expect(component['abierto']()).toBe(true);
  });

  it('envía el curso con los datos ingresados, cierra el modal y limpia el formulario', () => {
    component['abrir']();
    component['nombre'] = '  Programación Móvil  ';
    component['docente'] = 'Ing. Pérez';
    component['activo'] = false;
    component['guardar']();

    expect(enviados).toEqual([{ nombre: 'Programación Móvil', docente: 'Ing. Pérez', activo: false }]);
    expect(component['abierto']()).toBe(false);
    expect(component['nombre']).toBe('');
  });
});
