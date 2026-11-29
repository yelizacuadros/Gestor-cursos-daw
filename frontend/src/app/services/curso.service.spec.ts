import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { CursoService } from './curso.service';
import { Curso } from '../models/curso';

const API = 'http://localhost:5106/api/cursos';
const cursosIniciales: Curso[] = [
  { id: 1, nombre: 'Curso A', docente: 'Ing. A', activo: true },
  { id: 2, nombre: 'Curso B', docente: 'Ing. B', activo: false },
];

describe('CursoService', () => {
  let servicio: CursoService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    httpMock = TestBed.inject(HttpTestingController);
    servicio = TestBed.inject(CursoService);
    httpMock.expectOne(API).flush(cursosIniciales);
  });

  afterEach(() => httpMock.verify());

  it('carga los cursos desde GET /api/cursos al crearse', () => {
    expect(servicio.cursos()).toEqual(cursosIniciales);
    expect(servicio.cargando()).toBe(false);
    expect(servicio.error()).toBeNull();
  });

  it('agrega un curso con POST y lo añade con el id que devuelve la API', () => {
    servicio.agregar({ nombre: 'Curso D', docente: 'Ing. D', activo: true }).subscribe();

    const req = httpMock.expectOne(API);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ nombre: 'Curso D', docente: 'Ing. D', activo: true });
    req.flush({ id: 4, nombre: 'Curso D', docente: 'Ing. D', activo: true }, { status: 201, statusText: 'Created' });

    expect(servicio.cursos().map((c) => c.id)).toEqual([1, 2, 4]);
  });

  it('elimina un curso con DELETE y lo quita de la lista', () => {
    servicio.eliminar(1);

    httpMock.expectOne(`${API}/1`).flush(null, { status: 204, statusText: 'No Content' });

    expect(servicio.cursos().map((c) => c.id)).toEqual([2]);
  });

  it('no agrega el curso a la lista si la API falla al guardar', () => {
    let fallo = false;
    servicio.agregar({ nombre: 'Curso D', docente: 'Ing. D', activo: true }).subscribe({
      error: () => (fallo = true),
    });

    httpMock.expectOne(API).flush('error', { status: 500, statusText: 'Server Error' });

    expect(fallo).toBe(true);
    expect(servicio.cursos().length).toBe(2);
  });
});
