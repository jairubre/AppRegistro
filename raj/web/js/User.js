/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

class User {

    constructor(id, firstName, lastName, middleInitial, street, city, state, zip, phone,
            email, password, role) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.middleInitial = middleInitial;
        this.street = street;
        this.city = city;
        this.state = state;
        this.zip = zip;
        this.phone = phone;
        this.email = email;
        this.password = password;
        this.role = role; 
    }

    static fromJSON(json) {
        return new User(json.id, json.firstName, json.lastName, json.middleInitial,
                json.street, json.city, json.state, json.zip, json.phone,
                json.email, json.password, json.role);
    }

}
export{User};