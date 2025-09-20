const express = require("express");
const ProductsManager = require("./api/products/ProductsManager");

const port = 8080;
const app = express();
app.use(express.json());


app.listen(port, () => {
  console.log("Starting...");
});



app.get("/", (req, res) => {

  res.send(
    '<h1>Inicio</h1>' +
    '<ul>' +
      '<li><a href="/productos">Productos</a></li>' +
      '<li><a href="/carrito">Carrito</a></li>' +
    '</ul>'
  );

});



app.get("/productos", async (req, res) => {

  let products = await ProductsManager.getProducts();

  let productos = JSON.stringify(products, null, 1)

  res.send(
    "<h1>Lista de Productos</h1>" + productos + '<a href="/">Inicio</a></li>'
  );

});



app.get("/productos/:pid", async (req, res) => {

  let pid = req.params.pid;
  let product = await ProductsManager.getProductById(pid);
  let respuesta = JSON.stringify(product, null, 1);
  res.send(respuesta + ' <a href="/productos">Productos</a>');

});



app.post("/productos", async (req, res) => {

  let {title, description, code, price, status, stock, category, thumbnails} = req.body;

  let newProduct = await ProductsManager.addProduct(
    title, description, code, Number(price), Boolean(status), Number(stock), category, thumbnails);
  
  res.status(201).json(newProduct);

});



app.get("/carrito", (req, res) => {

  res.send(
    "<h1>Carrito</h1>" +
    "<ul>" +
      '<li><a href="/">Inicio</a></li>' +
      '<li><a href="/productos">Productos</a></li>' +
    "</ul>"
  );

});
