/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

//import {Category} from './Category.js';

class Product {

    constructor(id, name, description, brand, imageUrl, price, stock, categoryList) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.brand = brand;
        this.imageUrl = imageUrl;
        this.price = price;
        this.stock = stock;
        this.categoryList = categoryList;
    }

    //Producto CON sus categorías (el JSON del backend trae categoryList)
    static fromJSON(json) {
        //Empezamos con la lista de categorías vacía
        let listCategory = [];

        //Solo entramos si nos llega una lista
        if (Array.isArray(json.categoryList)) {

            //map recorre las categorías una a una y crea una lista nueva con lo que devolvemos
            listCategory = json.categoryList.map(item => {

                //Si ya es un objeto Category, lo devolvemos tal cual
                if (item instanceof Category) {
                    return item;
                }

                //Si viene en crudo con id y nombre, lo convertimos en Category
                if (item && item.id && item.nameCategory) {
                    return Category.fromJSON(item);
                }

                //Si no se puede tratar, devolvemos un array vacío
                return [];
            });
        }

        //Creamos el producto con la lista de categorías
        return new Product(json.id, json.name, json.description, json.brand,
                json.imageUrl, json.price, json.stock, listCategory);
    }

 

    
}

export{Product};

