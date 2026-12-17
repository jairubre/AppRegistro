import {Category} from './categoria.js'

class categoriaPageController{
    
     constructor(){
     
         //hay que obtener los datos del lado servidor con un fetch. 
         
         // array dentro del constructor para guardar todas las categorias 
         this.getCategoria;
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
            // iterar sobre result 
                for (const categoria of this.generateCategoria(result)) {
                // le pongo el ID del tbody entre comillas
                document.getElementById("categoriaAdmin").appendChild(categoria);
        }
            //para ver si es un array me devuelve un true no es una promise
            console.log(Array.isArray(result));
            //devuelve los datos del servidor.
            return result;
        
    }catch (error) {
            console.error("Hubo un error en la petición fetch:", error);
            return [];
        }
    
    
    }
    
    // hay que hacer un generatorCaterogia funcion generadora function*. y devuelve tr. El asterisco hace que sea un generador.
    *generateCategoria(categoriaArray){
        for(const cat of categoriaArray ){
            // creamos el primer elemento 
              const tr= document.createElement("tr");
              // creamos lo que esta dentro del tr 
              const tdID =document.createElement("td");
              // añade cat.id al contenido del elemento TD
              tdID.appendChild(document.createTextNode(cat.id));
              //añadimos el hijo al tr tr elemento
              tr.appendChild(tdID);
            
            //sirve para salir del bucle y que luego comience por donde se ha salido
            yield tr;
        }
        
    }
 
    
    
    // cuando tenga los datos del tr se lo paso con el appenchild a tbody. 
}


 //inicializar el constructor  para que entre en los metodos. 
   //document es una variable local implicita
   // ejecuta el constructor creando un objeto 
  document.addEventListener('DOMContentLoaded', () => {
    new categoriaPageController();
    });