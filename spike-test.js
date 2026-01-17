import http from 'k6/http';
import { sleep } from 'k6';

export let options = {
    stages: [
        { duration: '10s', target: 10 },   // carga normal
        { duration: '5s', target: 100 },   // pico súbito
        { duration: '10s', target: 10 },   // regreso a normal
        { duration: '10s', target: 0 },    // fin
    ],
};

export default function () {
    http.get('http://localhost:3000/api/hello');
    sleep(1);
}
