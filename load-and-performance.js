import http from 'k6/http';
import { check, sleep } from 'k6';

// Configuracion del test
export let options = {
    stages: [
        // duracion y cantidad de usuarios virtuales
        { duration: '10s', target: 10 }, // etapa de calentamiento
        { duration: '30s', target: 300 }, // etapa de carga
        { duration: '10s', target: 0 }, // etapa de enfriamiento
    ],
    // umbrales de rendimientos
    thresholds: {
        http_req_duration: ['p(95)<500'], // el 95% de las solicitudes deben completarse en menos de 500ms
        http_req_failed: ['rate<0.01'], // menos del 1% de las solicitudes deben fallar
    }
}

// Funcion principal del test

export default function () {
    const res = http.get('http://localhost:3000/api/hello');
    check(res, {
        'status -> 200': (r) => r.status === 200,
        'resp < 500ms': (r) => r.timings.duration < 500
    });

    sleep(1);
}