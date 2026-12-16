/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

//import { Product } from "./Product.js";

class Category {

    constructor(id, nameCategory, parentCategoryId, products = []) {
        this.id = id;
        this.nameCategory = nameCategory;
        this.parentCategoryId = parentCategoryId;
        // Guarda la colección de productos asociada a la categoría.
        this.products = products;
    }

    // metodo factoria que me devuelve un objeto de esta clase. porque vienen los datos del servidor.
    static fromJSON(json) {
       let rawProducts;

        if (Array.isArray(json.products)) {
            // Si llega un array de productos, lo usa tal cual
            rawProducts = json.products;
            } else {
            // Si no llega un array (por ejemplo, es null, undefined o vacío), usa un array vacío
            rawProducts = [];
}

             //Recorre cada elemento p de rawProducts para transformarlo y construir el array final products
        const products = rawProducts.map((p) =>
        //Comprueba si p ya es una instancia de Product
            p instanceof Product
            //Si ya lo es, lo deja tal como está.
                ? p
               //Si es un objeto plano del JSON, crea una nueva instancia de Product (hidratación)
                : new Product(
                    p.id,
                    p.name,
                    p.description,
                    p.brand,
                    p.imageUrl,
                    p.price,
                    p.stock
                )
        );
        
        // Crea y devuelve la instancia final de Category
        return new Category(
            json.id,
            json.nameCategory,
            // cuando sea indefinido o nulo te devuelve nulo si no devuelve lo que tiene.
            json.parentCategoryId ??  null,
            //Pasa el array de productos ya hidratados como instancias de Product
            products
        );
    }
    
    

    // metodo factoria que me devuelve un objeto de esta clase. porque vienen los datos del servidor.
    static fromXML(xmlText) {
        // Convertir el texto XML en un documento navegable:
        const xml = new DOMParser().parseFromString(xmlText, "application/xml");
        // Extraer id y nameCategory
        const id = xml.getElementsByTagName("id")[0]?.textContent.trim() || null;
        const nameCategory = xml.getElementsByTagName("nameCategory")[0]?.textContent.trim() || null;

        // Extraer parentCategoryId aceptando dos nombres de etiqueta:
        const parentCategoryId =
            (xml.getElementsByTagName("parentCategoryId")[0] ??
             xml.getElementsByTagName("parentCategory_id")[0])?.textContent.trim() || null;

        // creas el objeto
        return new Category(
            id ? Number(id) : null,
            nameCategory,
            parentCategoryId ? Number(parentCategoryId) : null
        );
    }

}

export { Category };