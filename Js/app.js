function guardar(){
  Swal.fire({
    title:"¡Guardado!",
    text:"Nueva Prenda registrada correctamente",
    icon:"success"
  });
}

function confirmarEliminacion(){
  Swal.fire({
    title:"¿Segura?",
    text:"Esta acción no se puede deshacer",
    icon:"warning",
    showCancelButton:true,
    confirmButtonText:"Sí, eliminar",
    cancelButtonText:"Cancelar"
  }).then(result=>{
    if(result.isConfirmed){
      Swal.fire("Eliminado","La Prenda fue eliminada","success")
    }
  });
}
