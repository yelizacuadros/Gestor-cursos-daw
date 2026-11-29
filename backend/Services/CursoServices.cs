
using GestorCursos.API.Models;

namespace GestorCursos.API.Services
{
    public class CursoService
    {
        private readonly List<Curso> _cursos = new()
        {
            new Curso { Id = 1, Nombre = "Desarrollo de Aplicaciones Web Avanzado", Docente = "Ing. Guayaquil", Activo = true },
            new Curso { Id = 2, Nombre = "Arquitectura de Software", Docente = "Dr. Torres", Activo = true },
            new Curso { Id = 3, Nombre = "Administración de Base de Datos", Docente = "Ing. Mendoza", Activo = false }
        };

        public List<Curso> ObtenerTodos() => _cursos;

        public Curso? ObtenerPorId(int id) => _cursos.FirstOrDefault(c => c.Id == id);

        public void Agregar(Curso curso)
        {
            curso.Id = _cursos.Any() ? _cursos.Max(c => c.Id) + 1 : 1;
            _cursos.Add(curso);
        }

        public bool Actualizar(int id, Curso cursoActualizado)
        {
            var curso = ObtenerPorId(id);
            if (curso == null) return false;

            curso.Nombre = cursoActualizado.Nombre;
            curso.Docente = cursoActualizado.Docente;
            curso.Activo = cursoActualizado.Activo;
            return true;
        }

        public bool Eliminar(int id)
        {
            var curso = ObtenerPorId(id);
            if (curso == null) return false;

            _cursos.Remove(curso);
            return true;
        }
    }
}