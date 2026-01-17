import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
    vus: 20,
    duration: '30s',
};

export default function () {
    const url = 'http://localhost:3000/api/data';

    const payload = JSON.stringify({
        nombre: 'Luis Sagnay',
        mensaje: 'Prueba POST con k6'
    });

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const res = http.post(url, payload, params);

    check(res, {
        'POST status 201': (r) => r.status === 201,
    });

    sleep(1);
}
