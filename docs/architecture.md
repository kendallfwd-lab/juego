# Arquitectura inicial

El primer entregable es un vertical slice sin persistencia ni red. `src/game` mantiene mundo y reglas de simulación; `src/stores/gameStore.ts` concentra el estado de partida y sus transiciones; `src/components` contiene la interfaz React. La escena `GameScene` orquesta renderizado y bucle de tiempo con React Three Fiber.

La autoridad del juego es local en esta fase. Esto no constituye multijugador ni validación de servidor. La siguiente fase debe mover resultados, inventarios y combate a un servicio autoritativo antes de exponer partidas públicas.
