//Importamos la clase Product desde el archivo model.js, que está en la misma carpeta
import{Product} from './product.js'

        //Declaramos la clase del controlador de la página de productos
        class controllerProduct {
    //El constructor se ejecuta automáticamente al hacer "new controllerProduct()"
    constructor() {
        //Array de todos los productos con todos los datos ya recogidos
        //Llama a getProduct() y guarda lo que devuelve en la propiedad productArray
        this.getProduct();
    }
    //Método asíncrono (async): puede esperar (await) a que el servidor responda
    async getProduct() {

        //Dirección del servicio REST del backend que devuelve todos los productos
        const url = "";
        //Intentamos hacer la petición; si algo falla, se salta al catch
        try {
            //fetch envía la petición al servidor y await espera a que llegue la respuesta
            const response = await fetch('/raj/webresources/entities.product', {
                //GET: pedimos datos al servidor (no le enviamos nada)
                method: 'GET',
                //Cabeceras que acompañan a la petición
                headers: {
                    //Le decimos al servidor que queremos la respuesta en formato JSON
                    'Accept': 'application/json'
                }
            });
            //response.ok vale true si el estado está entre 200 y 299; si no, algo ha ido mal
            if (!response.ok) {
                //Lanzamos un error con nuestro mensaje: la ejecución salta al catch    
                throw new Error("Error al conectar con el servidor o la base de datos.");
            }
            //Leemos el cuerpo de la respuesta y lo convertimos de JSON a un array de objetos de JS
            const data = await response.json();
            console.log(data);
            for (const product of this.generateProduct(data)) {
                document.getElementById("ContentProduct").appendChild(Product);
            }
            //Llegamos aquí si falla la conexión o si se ha lanzado el error de arriba
        } catch (e) {
            //Mostramos el error y devolvemos una lista vacía para que no se rompa nada
            console.error(e.message);
            return [];
        }
    }
    //Método generador
    * generateProduct(productArray) {
        for (const product of productArray) {
            const tr = document.createElement("tr");
            const tdID = document.createElement("td");
            //añadimos a td el contenido id 
            tdID.appendChild(document.createTextNode(product.id));
            //añadimos a tr el tdID
            tr.appendChild(tdID);
            //devolvemos la fila
            yield tr;
        }
    }

}
//Cuando el HTML ha terminado de cargarse, creamos el controlador (y se ejecuta su constructor)
document.addEventListener('DOMContentLoaded', () => {
    new controllerProduct();
});