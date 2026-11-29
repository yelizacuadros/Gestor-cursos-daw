using GestorCursos.API.Models;
using GestorCursos.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace GestorCursos.API.Controllers
{
    [Route("api/cursos")]
    [ApiController]
    public class CursosController : ControllerBase
    {
        private readonly CursoService _cursoService;

        public CursosController(CursoService cursoService)
        {
            _cursoService = cursoService;
        }

        [HttpGet]
        public ActionResult<List<Curso>> Get()
        {
            return Ok(_cursoService.ObtenerTodos());
        }

        [HttpGet("{id}")]
        public ActionResult<Curso> GetById(int id)
        {
            var curso = _cursoService.ObtenerPorId(id);
            if (curso == null) return NotFound(new { mensaje = "Curso no encontrado" });
            return Ok(curso);
        }

        [HttpPost]
        public ActionResult<Curso> Post([FromBody] Curso nuevoCurso)
        {
            if (string.IsNullOrWhiteSpace(nuevoCurso.Nombre))
                return BadRequest(new { mensaje = "El nombre del curso es obligatorio." });

            _cursoService.Agregar(nuevoCurso);
            return CreatedAtAction(nameof(GetById), new { id = nuevoCurso.Id }, nuevoCurso);
        }

        [HttpPut("{id}")]
        public IActionResult Put(int id, [FromBody] Curso cursoActualizado)
        {
            var actualizado = _cursoService.Actualizar(id, cursoActualizado);
            if (!actualizado) return NotFound(new { mensaje = "Curso no encontrado para actualizar." });
            return NoContent();
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var resultado = _cursoService.Eliminar(id);
            if (!resultado) return NotFound(new { mensaje = "Curso no encontrado para eliminar." });
            return NoContent();
        }
    }
}