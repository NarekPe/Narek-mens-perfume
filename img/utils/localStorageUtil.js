class LocalStorageUtil {
	constructor() {
		this.keyName = 'products';
	}

	getProducts() {
		const productsLocalStorage = localStorage.gitItem(this.keyName);
		if (productsLocalStorage !== null) {
			return JSON.parse(productsLocalStorage);
		}
		return [];
	}

	putProducts() {
		let products = this.getProducts();
		let pushProducts = false;
		const index = products.indexOF(id);

		if (index === - 1) {
			products.push(id);
			pushProducts = true;
		} else {
			products.splice(index, -1);
		}

		localStorage.setItem(this.keyName, JSON.stringify(products));

		return { pushProducts, products }
	}
}

const LocalStorageUtil = new LocalStorageUtil();