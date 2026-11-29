import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AppModule } from './app-module';
import { App } from './app';
import { Curso } from './models/curso';

const API = 'http://localhost:5106/api/cursos';
const cursos: Curso[] = [
  { id: 1, nombre: 'Curso A', docente: 'Ing. A', activo: true },
  { id: 2, nombre: 'Curso B', docente: 'Ing. B', activo: false },
  { id: 3, nombre: 'Curso C', docente: 'Ing. C', activo: true },
];

describe('App', () => {
  let fixture: ComponentFixture<App>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    httpMock.expectOne(API).flush(cursos);
    fixture.detectChanges();
  });

  afterEach(() => httpMock.verify());

  it('should create the app', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the system name in the header', () => {
    const titulo = (fixture.nativeElement as HTMLElement).querySelector('h1');
    expect(titulo?.textContent).toContain('Gestor de Cursos');
  });

  it('should list the courses returned by the API', () => {
    const filas = (fixture.nativeElement as HTMLElement).querySelectorAll('tbody tr');
    expect(filas.length).toBe(3);
  });
});
