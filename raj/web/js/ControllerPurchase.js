import { Purchase } from "./purchase.js";

class ControllerPurchase {
    constructor(purchases = []) {
        const list = Array.isArray(purchases) ? purchases : [];
        this.purchases = list.map(p => (p instanceof Purchase ? p : Purchase.fromJSON(p)));
    }

    async getPurchase(url = "webresources/entities.purchase") {
        try {
            const response = await fetch(url, {
                method: "GET",
                headers: {
                    "Accept": "application/json"
                }
            });

            if (!response.ok) {
                throw new Error(`Error HTTP ${response.status} al obtener las compras`);
            }

            const data = await response.json();
            const rawList = Array.isArray(data)
                ? data
                : (data.purchases ?? data.purchase ?? []);

            this.purchases = rawList.map(item =>
                item instanceof Purchase ? item : Purchase.fromJSON(item)
            );

            return this.purchases;
        } catch (error) {
            console.error("Error en getPurchase():", error);
            this.purchases = [];
            return this.purchases;
        }
    }

    * generatePurchaseRows(purchases = this.purchases) {
        const list = Array.isArray(purchases) ? purchases : Array.from(purchases ?? []);

        for (const purchase of list) {
            const tr = document.createElement("tr");

            const cells = [
                purchase.id ?? "",
                purchase.date ?? "",
                purchase.userId ?? "",
                purchase.total ?? 0,
                purchase.status ?? "",
                purchase.items?.length ?? 0
            ];

            for (const value of cells) {
                const td = document.createElement("td");
                td.appendChild(document.createTextNode(String(value)));
                tr.appendChild(td);
            }

            yield tr;
        }
    }
}

export { ControllerPurchase };
