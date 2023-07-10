## Prueba Técnica Jr

Crea una aplicación para buscar películas

API a usar: - https://api.themoviedb.org/3
API_KEY: Consigue la API Key en la propia página web registrando tu email.
EJEMPLO: 
// https://api.themoviedb.org/3/trending/all/week?api_key=${API_KEY}&languajes=es-LA
// https://api.themoviedb.org/3/search/movie/query=${query}?api_key=${API_KEY}&languajes=es-LA
// https://image.tmdb.org/t/p/original/${backdrop_path || poster_path}


Requerimientos:

✅ Necesita mostrar un input para buscar la película y un botón para buscar.

✅ Lista las películas y muestra el título, popularidad y poster.

✅ Que el formulario funcione

✅ Haz que las películas se muestren en un grid responsive.

✅ Hacer el fetching de datos a la API

Primera iteración:

✅ Evitar que se haga la misma búsqueda dos veces seguidas.

✅ Haz que la búsqueda se haga automáticamente al escribir.

✅ Evita que se haga la búsqueda continuamente al escribir (debounce)
