# ejemplo-lovable-vite

App de ejemplo con la forma de una exportada de Lovable: Vite, React y Tailwind.
No tiene datos reales. Weppa la usa para probar «trae mi app a Weppa».

No trae Dockerfile ni workflow a propósito: los agrega el agente durante la prueba, en una rama que luego se borra.

```sh
npm ci
cp .env.example .env
npm run dev
```

`VITE_API_URL` es pública: Vite la escribe en el JavaScript al construir.
