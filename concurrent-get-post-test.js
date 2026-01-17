import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
    vus: 30,
    duration: '40s',
};

export default function () {
    // GET
    const resGet = http.get('http://localhost:3000/api/hello');

    check(resGet, {
        'GET status 200': (r) => r.status === 200,
    });

    // POST
    const payload = JSON.stringify({
        dato: 'Prueba concurrente'
    });

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const resPost = http.post(
        'http://localhost:3000/api/data',
        payload,
        params
    );

    check(resPost, {
        'POST status 201': (r) => r.status === 201,
    });

    sleep(1);
}
