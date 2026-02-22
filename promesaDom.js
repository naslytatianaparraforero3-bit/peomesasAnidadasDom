const users = [

{ id: 1, name: "Laura Gómez", email: "laura@email.com", city: "Medellín" },

{ id: 2, name: "Carlos Ruiz", email: "carlos@email.com", city: "Bogotá" },

{ id: 3, name: "Sofía Martínez", email: "sofia@email.com", city: "Cali" },

{ id: 4, name: "Andrés López", email: "andres@email.com", city: "Barranquilla" },

{ id: 5, name: "Valentina Torres", email: "valentina@email.com", city: "Cartagena" }

];



const products = [

{ id: 101, userId: 1, name: "Laptop", price: 3500, status: "Enviado" },

{ id: 102, userId: 1, name: "Mouse Gamer", price: 150, status: "Entregado" },

{ id: 103, userId: 2, name: "Teclado Mecánico", price: 280, status: "En proceso" },

{ id: 104, userId: 3, name: "Monitor 24 pulgadas", price: 900, status: "Entregado" },

{ id: 105, userId: 3, name: "Base Refrigerante", price: 120, status: "Enviado" },

{ id: 106, userId: 4, name: "Audífonos Bluetooth", price: 200, status: "Cancelado" }

];

// primera pro

function buscarUsuario(id){

return new Promise((resolve,reject)=>{

setTimeout(()=>{

const user = users.find(u=>u.id==id);

if(user){

resolve(user);

}else{

reject("Usuario no encontrado X");

}

},1500);

});

}

// segunda pro

function buscarPedidos(userId){

return new Promise((resolve,reject)=>{

setTimeout(()=>{

const pedidos = products.filter(p=>p.userId==userId);

if(pedidos.length>0){

resolve(pedidos);

}else{

reject("Sin pedidos");

}

},1500);

});

}

// tercera pro

function buscarDetalle(pedidos){

return new Promise((resolve)=>{

setTimeout(()=>{

const ultimo = pedidos[pedidos.length-1];

resolve(ultimo);

},1500);

});

}

// dom

const boton=document.getElementById("btnBuscar");

const resultado=document.getElementById("resultado");

boton.addEventListener("click",()=>{


const id=document.getElementById("idInput").value;


// limpiar

resultado.innerHTML="";

resultado.classList.remove("error");

boton.disabled=true; // bloqueo


// loading

resultado.classList.add("mostrar","loading");

resultado.innerHTML=" Cargando usuario...";

// pro encadenadas


buscarUsuario(id)



.then(user=>{


resultado.innerHTML+=`

<br><br> Usuario cargado

<br> Nombre: ${user.name}

<br> Email: ${user.email}

<br> Ciudad: ${user.city}

<br><br> Cargando pedidos...
`;


return buscarPedidos(user.id);


})



.then(pedidos=>{


resultado.innerHTML+=`

<br> Pedidos encontrados: ${pedidos.length}

<br> Cargando detalle...
`;


return buscarDetalle(pedidos);


})



.then(detalle=>{


resultado.classList.remove("loading");


resultado.innerHTML+=`

<br><br> Detalle del último pedido

<br> Producto: ${detalle.name}

<br> Precio: $${detalle.price}

<br> Estado: ${detalle.status}

`;


})



.catch(error=>{


resultado.classList.remove("loading");

resultado.classList.add("error");

resultado.innerHTML=error;


})



.finally(()=>{


boton.disabled=false;


});


});