// Creamos un arreglo de ítems
let items = ["Manzana", "Plátano", "Uva", "Mango", "Sandía"];

// Obtenemos el <ul> del HTML
let lista = document.getElementById("lista");

// Recorremos los ítems y los agregamos como <li>
for (let i = 0; i < items.length; i++) {
  let li = document.createElement("li"); // Crear <li>
  li.textContent = items[i]; // Poner el texto
  lista.appendChild(li); // Insertar en la lista
}