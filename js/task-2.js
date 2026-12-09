class Storage{
  #items = [];
  constructor(array) {
    // V.1
    this.#items = [...array];
    // V.2
    // for (const item of array) {
    //   this.#items.push(item);
    // }
    // V.3
    // array.forEach((item) => {
    //   this.#items.push(item)
    // })
  }
  getItems() {
    return this.#items;
  }
  addItem(newItem) {
    this.#items.push(newItem);
  }
  removeItem(itemToRemove) {
    this.#items = this.#items.filter((el) => el !== itemToRemove)
  }
}

const storage = new Storage(["Nanitoids", "Prolonger", "Antigravitator"]);
console.log(storage.getItems()); // ["Nanitoids", "Prolonger", "Antigravitator"]

storage.addItem("Droid");
console.log(storage.getItems()); // ["Nanitoids", "Prolonger", "Antigravitator", "Droid"]

storage.removeItem("Prolonger");
console.log(storage.getItems()); // ["Nanitoids", "Antigravitator", "Droid"]
