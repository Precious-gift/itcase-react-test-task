# Static starter inspection

Inspected the pinned tree and source. Of 40 tracked files, 29 are product PNGs under public/images and two are reference screenshots under example (listing and cart). The remaining files are .gitignore, README.md, both npm manifests, public/index.html, src/App.js, src/index.js, src/services/api.js and src/styles/index.css.

App renders “hello there”. The entry point uses ReactDOM.render and StrictMode. The manifest includes React, React DOM and react-scripts. There are no catalogue screens, cart, routing or state libraries, or tracked tests.

| API | Contract |
|---|---|
| getProducts(), getCategories(), getSizes() | Resolve the original arrays after a simulated 250 ms delay. |
| getProduct(id), getCategory(id), getSize(id) | Compare IDs as strings, resolve the original entity, reject with an Error on a miss. A missing product yields “getProduct: Product not found”. |
| getProductColor(productID, colorID) | Find the product first, then its colour. Reject distinctly for missing product or colour. |

The six products reference four categories by categoryId. Fifteen nested colour variants carry description, decimal-string price, images and available size IDs. Colour IDs repeat across products. The six size records separately map IDs to names XS–XXL and numbers 44–54. Returned objects and arrays are shared references. Sorting must avoid mutating API data and must compare prices numerically.

Grey Футболка is the cheapest variant at 120.00 and has no sizes. Both Пальто variants have empty size lists, so the coat is completely out of stock. Beige Худи has one image. The data specify neither currency nor inventory quantity caps.
