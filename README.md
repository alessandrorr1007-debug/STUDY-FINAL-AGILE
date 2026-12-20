# AgileLab

Simulador en español para practicar épicas, historias de usuario y planificación. El navegador guarda el progreso localmente.

## Desplegar en Netlify

1. En https://app.netlify.com elige Add new project → Import a Git repository → GitHub. Selecciona STUDY-FINAL-AGILE y la rama main.
2. Conserva la configuración de netlify.toml. El directorio base queda vacío, el comando es node build.mjs, el directorio publicado es dist y las funciones se encuentran en netlify/functions.
3. En Environment variables añade dos valores independientes para producción y las funciones. Si el sitio ya existe, entra en Project configuration → Environment variables → Add a variable.
   - GROQ_API_KEY contiene una clave nueva de https://console.groq.com/keys. No la guardes en el repositorio.
   - AGILELAB_PASSWORD contiene una contraseña de práctica elegida por ti. Usa letras y números sin espacios y no reutilices otra clave.
4. Pulsa Deploy. Si añadiste o cambiaste las variables después de desplegar, abre Deploys → Trigger deploy → Deploy project.
5. Abre el sitio publicado en modo Aprendizaje, escribe una épica y pulsa Revisar con IA. Introduce la contraseña de práctica. La revisión envía el caso y las respuestas de texto a Groq y consume cuota del plan elegido.

## Desarrollo local

Con Node.js 22, ejecuta node build.mjs para generar dist. Abrir index.html directamente permite practicar sin IA. Para probar la función usa Netlify Dev con las dos variables configuradas.
