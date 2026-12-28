# Operaciones

Del inventario al plan de producción: clasifica los productos con el **análisis ABC**, planifica cuánto fabricar cada semana con el **plan maestro de producción** (MPS) y deja practicar los dos temas. La hice para Gerencia de Operaciones, en la universidad.

**[Abrir la aplicación](https://cesarveraa.github.io/operaciones/)**

![Portada](docs/portada.png)

## Clasificar

- Recibe los productos en una tabla, en el **enunciado de un ejercicio** o pegados desde una hoja de cálculo.
- Calcula el valor anual (demanda × costo unitario), el porcentaje de cada producto y el acumulado.
- Asigna la clase: **A** hasta el 80 %, **B** hasta el 95 % y **C** el resto. Los cortes se pueden cambiar.
- Muestra el valor por producto, la curva acumulada, qué control necesita cada clase y la cuenta paso a paso.
- Cualquier producto pasa al simulador con su demanda anual repartida en semanas.

![Clasificación de seis productos](docs/clasificar.png)

## Planificar

- Explica qué es el MPS, su lugar en la planeación y los factores que lo condicionan.
- El simulador trabaja con 1 a 12 semanas de pronósticos y pedidos, inventario inicial y capacidad.
- También acepta inventario de seguridad, tamaño de lote y la opción de **adelantar producción** cuando una semana futura no va a entrar en la capacidad.
- Muestra la cuenta de cada semana, con qué se cubre la demanda y un diagnóstico: si hay desabasto, dice cuánta capacidad haría falta.

![Simulador](docs/planificar.png)

El cálculo de cada semana es:

```text
necesidad = máximo(pronóstico, pedidos) + reserva − inventario anterior
producción = necesidad, en lotes enteros y sin pasar de la capacidad
inventario final = inventario anterior + producción − máximo(pronóstico, pedidos)
```

La reserva es el inventario de seguridad. Al adelantar producción se calcula de la última semana a la primera: lo que no entra en una semana se suma a la reserva de la anterior.

## Practicar

Ejercicios de los dos temas que se corrigen casilla por casilla. El número del ejercicio lo define por completo, así un grupo puede resolver el mismo.

## Correrla

Con Node.js 24:

```bash
npm install
npm run dev
```

Se abre en <http://localhost:3000>. No necesita servidor ni claves: `npm run build` deja en `out/` una página que se puede publicar en cualquier lado. Los datos se guardan solo en el navegador.

```bash
npm test
npm run lint
```

Está hecha con Next.js, React y TypeScript. Los cálculos están en [`lib/`](lib), separados de las pantallas. Una de las pruebas compara el simulador con todos los planes posibles en 400 casos pequeños, para comprobar que al adelantar producción encuentra un plan siempre que existe.

## Límites

- El producto de mayor valor siempre es A, aunque él solo pase el primer corte.
- «1.800» se lee como mil ochocientos y «3,5» como tres y medio. Un costo con tres decimales, como «3.500», se toma por miles.
- La lectura de enunciados reconoce frases habituales, como «Producto P1 demanda 100 unidades y cuesta 50 Bs». Conviene revisar la tabla antes de calcular.
- El plan es de un solo producto. Lo que falta en una semana queda pendiente para la siguiente, y no se calculan costos.

## Contacto

Cesar Vera: [LinkedIn](https://www.linkedin.com/in/cesar-mateo-vera) o [cesar.vera.andrade@gmail.com](mailto:cesar.vera.andrade@gmail.com).
