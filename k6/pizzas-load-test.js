import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import { check, sleep } from 'k6';
import http from 'k6/http';

// ─── Configuración de la prueba de carga ───────────────────────────────────
export const options = {
    vus: 10,          // 10 usuarios virtuales simultáneos
    duration: '30s',  // duración total de la prueba
    thresholds: {
        http_req_duration: ['p(95)<500'], // 95% de las peticiones < 500ms
        http_req_failed:   ['rate<0.01'], // menos del 1% de errores
    },
};

const BASE_URL = 'http://localhost:3000/api/v1';

// ID de pizza que se crea en setup() y se reutiliza en el flujo CRUD
export function setup() {
    const payload = JSON.stringify({
        nombre:      'Pizza K6 Test',
        descripcion: 'Creada automáticamente por la prueba de carga K6',
    });
    const params = { headers: { 'Content-Type': 'application/json' } };

    const res = http.post(`${BASE_URL}/pizzas`, payload, params);
    const ok = check(res, {
        'Setup – POST status 201': (r) => r.status === 201,
        'Setup – respuesta tiene _id': (r) => {
            try { return JSON.parse(r.body)._id !== undefined; } catch { return false; }
        },
    });

    if (ok) {
        const body = JSON.parse(res.body);
        console.log(`Setup: pizza creada con ID ${body._id}`);
        return { pizzaId: body._id };
    }
    console.warn('Setup: no se pudo crear la pizza de prueba');
    return { pizzaId: null };
}

// ─── Escenario principal ejecutado por cada VU en cada iteración ────────────
export default function (data) {
    const pizzaId = data.pizzaId;
    const headers = { 'Content-Type': 'application/json' };

    // 1 ── GET /api/v1/pizzas  (listar todas)
    const resGetAll = http.get(`${BASE_URL}/pizzas`);
    check(resGetAll, {
        'GET /pizzas – status 200':          (r) => r.status === 200,
        'GET /pizzas – respuesta es arreglo': (r) => {
            try { return Array.isArray(JSON.parse(r.body)); } catch { return false; }
        },
        'GET /pizzas – tiempo < 500ms':      (r) => r.timings.duration < 500,
    });
    sleep(0.5);

    // 2 ── POST /api/v1/pizzas  (crear pizza)
    const newPizza = JSON.stringify({
        nombre:      `Pizza VU-${__VU}-iter-${__ITER}`,
        descripcion: `Generada en VU ${__VU}, iteración ${__ITER}`,
    });
    const resPost = http.post(`${BASE_URL}/pizzas`, newPizza, { headers });
    const postOk = check(resPost, {
        'POST /pizzas – status 201':        (r) => r.status === 201,
        'POST /pizzas – tiene _id':         (r) => {
            try { return JSON.parse(r.body)._id !== undefined; } catch { return false; }
        },
        'POST /pizzas – tiempo < 500ms':    (r) => r.timings.duration < 500,
    });
    sleep(0.5);

    // Obtenemos el ID de la pizza recién creada para PUT y DELETE
    let newId = pizzaId; // fallback al de setup
    if (postOk) {
        try { newId = JSON.parse(resPost.body)._id; } catch {}
    }

    if (newId) {
        // 3 ── PUT /api/v1/pizzas/:id  (actualizar pizza)
        const updatedPizza = JSON.stringify({
            nombre:      `Pizza Actualizada VU-${__VU}`,
            descripcion: `Actualizada en iteración ${__ITER}`,
        });
        const resPut = http.put(`${BASE_URL}/pizzas/${newId}`, updatedPizza, { headers });
        check(resPut, {
            'PUT /pizzas/:id – status 200':     (r) => r.status === 200,
            'PUT /pizzas/:id – nombre correcto': (r) => {
                try { return JSON.parse(r.body).nombre === `Pizza Actualizada VU-${__VU}`; } catch { return false; }
            },
            'PUT /pizzas/:id – tiempo < 500ms': (r) => r.timings.duration < 500,
        });
        sleep(0.5);

        // 4 ── DELETE /api/v1/pizzas/:id  (eliminar pizza)
        const resDelete = http.del(`${BASE_URL}/pizzas/${newId}`);
        check(resDelete, {
            'DELETE /pizzas/:id – status 200':    (r) => r.status === 200,
            'DELETE /pizzas/:id – tiene _id':     (r) => {
                try { return JSON.parse(r.body)._id === newId; } catch { return false; }
            },
            'DELETE /pizzas/:id – tiempo < 500ms': (r) => r.timings.duration < 500,
        });
        sleep(0.5);
    }
}

// ─── Teardown: limpia la pizza creada en setup ──────────────────────────────
export function teardown(data) {
    if (data.pizzaId) {
        const res = http.del(`${BASE_URL}/pizzas/${data.pizzaId}`);
        console.log(`Teardown: pizza ${data.pizzaId} eliminada (status ${res.status})`);
    }
}

// ─── Genera el reporte HTML al finalizar la prueba ──────────────────────────
export function handleSummary(data) {
    return {
        'k6/reporte-k6-pizzas.html': htmlReport(data),
    };
}
