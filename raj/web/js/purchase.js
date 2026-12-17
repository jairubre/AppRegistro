import { PurchaseProduct } from './purchaseProduct.js';
class Purchase {

    constructor(id, date, total, status, userId = null, items = []) {
        this.id = id;
        this.date = date;
        this.total = total;
        this.status = status;
        this.userId = userId;
        this.items = items;
    }

    static fromJSON(json) {
        const data = typeof json === "string" ? JSON.parse(json) : json;

        let itemsHydrated = [];
        const rawItems = data.items ?? data.details ?? data.purchaseDetails ?? [];

        if (Array.isArray(rawItems)) {
            itemsHydrated = rawItems
                .map(item => {
                    if (item instanceof PurchaseProduct) return item;
                    if (item && typeof PurchaseProduct?.fromJSON === "function") {
                        return PurchaseProduct.fromJSON(item);
                    }
                    return item;
                })
                .filter(Boolean);
        }

        return new Purchase(
            data.id ?? null,
            data.date ?? data.fecha ?? data.purchaseDate ?? "",
            data.total ?? data.importe ?? data.amount ?? 0,
            data.status ?? data.estado ?? "",
            data.userId ?? data.user?.id ?? null,
            itemsHydrated
        );
    }
}

export { Purchase };


