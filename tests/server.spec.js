const request = require("supertest");
const app = require("../index");

describe("Operaciones CRUD de cafes", () => {

    it("GET /cafes", async () => {
        const response = await request(app).get("/cafes").send();
        expect(response.statusCode).toBe(200);
        expect(response.body).toBeInstanceOf(Array);
        expect(response.body.length).toBeGreaterThan(0);
        expect(response.body[0]).toBeInstanceOf(Object);
    });

  it("GET /cafes BAD URL", async () => {
    const response = await request(app).get("/cafess").send();
    const status = response.statusCode;
    expect(status).toBe(404);
  });


  it("POST /cafes", async () => {
        const nuevoCafe = { id: 10, nombre: "Nuevo Café" };
        const response = await request(app)
            .post("/cafes")
            .send(nuevoCafe);
        expect(response.statusCode).toBe(201);
        expect(response.body).toContainEqual(nuevoCafe);
    });


  it("PUT /cafes", async () => {
        const cafeActualizado = { id: 5, nombre: "Café Editado" };
        // Enviamos ID 3 en la URL pero ID 5 en el cuerpo (payload)
        const response = await request(app)
            .put("/cafes/3")
            .send(cafeActualizado);
        expect(response.statusCode).toBe(400);
    });


  it("DELETE /cafes/99", async () => {
        // Usamos un ID que sepamos que no existe y cualquier token
        const response = await request(app)
            .delete("/cafes/999") 
            .set("Authorization", "Bearer token_de_prueba")
            .send();
        expect(response.statusCode).toBe(404);
    });


});
