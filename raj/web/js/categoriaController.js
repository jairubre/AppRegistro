import {Category} from './categoria.js'

class categoriaPageController{
    
     constructor(){
         //hay que obtener los datos del lado servidor con un fetch. 
         
         // array dentro del constructor para guardar todas las categorias 
         this.categoriaArray=this.getCategoria();
     
     }
    
    async getCategoria(){
        
          try{
           // pongo la url de mi resfull. 
         
         const response = await fetch('/raj/webresources/entities.category', {
                method: 'GET',
                headers: {
                    'Accept': 'application/json'
                }
            });
        
         // Si el servidor responde con un error (ej: 404, 500)
            if (!response.ok) {
                throw new Error("Error al conectar con el servidor o la base de datos.");
            }
            
            //devuelve nuestros datos en json
            const result = await response.json();
            console.log(result);
            return result;
        
    }catch (error) {
            console.error("Hubo un error en la petición fetch:", error);
            return [];
        }
    
    
    }
    
    // hay que hacer un generatorCaterogia funcion generadora function*. y devuelve tr.
    
    
    // cuando tenga los datos del tr se lo paso con el appenchild a tbody. 
}


 //inicializar el constructor  para que entre en los metodos. 
   //document es una variable local implicita
   // ejecuta el constructor creando un objeto 
  document.addEventListener('DOMContentLoaded', () => {
    new categoriaPageController();
    });