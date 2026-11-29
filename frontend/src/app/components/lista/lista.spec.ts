import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AppModule } from '../../app-module';
import { Lista } from './lista';
import { Curso } from '../../models/curso';

const API = 'http://localhost:5106/api/cursos';
const cursosIniciales: Curso[] = [
  { id: 1, nombre: 'Curso A', docente: 'Ing. A', activo: true },
  { id: 2, nombre: 'Curso B', docente: 'Ing. B', activo: false },
];

describe('Lista', () => {
  let component: Lista;
  let fixture: ComponentFixture<Lista>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Lista);
    component = fixture.componentInstance;

    // La lista carga los cursos desde la API al iniciar.
    httpMock.expectOne(API).flush(cursosIniciales);
    fixture.detectChanges();
  });

  afterEach(() => httpMock.verify());

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('muestra los cursos recibidos de la API', () => {
    const filas = (fixture.nativeElement as HTMLElement).querySelectorAll('tbody tr');
    expect(filas.length).toBe(2);
  });

  it('cambia el estado con una petición PUT a la API', () => {
    component['alternarEstado'](cursosIniciales[0]);

    const req = httpMock.expectOne(`${API}/1`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual({ nombre: 'Curso A', docente: 'Ing. A', activo: false });
    req.flush(null, { status: 204, statusText: 'No Content' });
    fixture.detectChanges();

    expect(component['cursos']()[0].activo).toBe(false);
  });

  it('elimina con una petición DELETE y quita el curso de la lista', () => {
    component['eliminar'](2);

    httpMock.expectOne(`${API}/2`).flush(null, { status: 204, statusText: 'No Content' });
    fixture.detectChanges();

    expect(component['cursos']().map((c) => c.id)).toEqual([1]);
  });
});
