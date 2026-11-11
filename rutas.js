//Bienvenida
app.get("/", (req, res) => {
    const saludo = { mensaje: "Bienvenido a la Api Fes Aragon V1" };
    return res.json(saludo);
});

//Hola mundo 
app.get("/api/v1/saludos", (req, res) => {
    const saludo = { mensaje: "Hola mundo, desde nodejs" };
    return res.json(saludo);
});
// Aquí definiríamos las rutas

//500 Error
app.get("/api/v1/error", (req, res) => {
    const respuesta = { mensaje: "Oops ocurrio un error" };
    return res.status(500).json(respuesta);
});

app.get("/api/v1/pizzas", (req, res) => {
    const pizzas = [
        {nombre: "Hawaiiana", descripcion: "jamon y piña" } 
    ];
    return res.status(200).json(pizzas);
});

app.post("/api/v1/pizzas", (req, res)=>{
   const pizza = req.body
   console.log(body)
   //guardarPizza(body)
   const respuestaDto = {
    mensaje : "Pizza agregada",
    id: 1,
    fecha: new Date()
   }
    return res.status(201).json(respuestaDto)
});



app.get("/api/v1/pizass2/:id", (req, res)=>{
    console.log(req.query)
    console.log(req.path)
    console.log(req.params)
    const id = req.params.id;
    console.log("id", id)
    const pizzas = [{ nombre: "Hawaiiana", descripcion: "jamon y piña" }];
    return res.status(200).json(pizzas);
});

 //regresa una pizza por el id y es una simulacion de conexion a db
 function obtenerPizzaPorId(id){
    //se conecta a la db
    //busca la tabla p coleccion
    //regresa el elemento
    return { nombre: "Hawaiiana", descripcion: "Jamon y queso"}
 }

app.get("/api/v1/pizass/:id", (req, res)=>{
    const id = req.params.id;
    console.log("id", id) 
    const pizzas = obtenerPizzaPorId(id)
    return res.status(200).json(pizzas);
});

app.get("/api/v1/placeholder", async (req, res) =>{
    const reponse = await fetch ("https://jsonplaceholder.typicode.com/post/1")
    const json = await reponse.json()

    return res.status(200).json(json)
}) 