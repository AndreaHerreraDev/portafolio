# Oracle AI for You --- Apuntes acumulativos

> Documento de estudio que se ampliará con las siguientes diapositivas y
> explicaciones compartidas. Se distingue el contenido del curso de las
> aclaraciones pedagógicas y técnicas.

## 1. Seguimiento

-   **Curso:** AI for You.
-   **Tema:** AI Workflow & Tools.
-   **Evaluación:** La aprobaré.
-   **Tema actual:** Collect Data.
-   **Estado:** En desarrollo.

## 2. Aprendizaje anterior: Generative AI Agents --- Core Components

La diapositiva del curso presenta cinco componentes:

1.  **Goal (objetivo):** qué intenta conseguir el agente.
2.  **Memory (memoria):** almacena contexto e interacciones anteriores.
3.  **Tools (herramientas):** APIs, bases de datos, acceso a
    calendarios, entre otros.
4.  **Planner (planificador):** divide objetivos complejos en pasos más
    pequeños y ejecutables.
5.  **Executor (ejecutor):** lleva a cabo los pasos planificados.

**Comprobación:** Yo explicó correctamente que el Planner
organiza los pasos y el Executor lleva a cabo los planes.

> Los cinco componentes corresponden al esquema de la diapositiva
> estudiada; no se presentan como una arquitectura universal obligatoria
> para todos los agentes.

## 3. AI Workflow --- Flujo de trabajo de IA

![Diagrama AI Workflow compartido durante la
clase](img/ai-workflow.webp)

El curso presenta un flujo circular desde la identificación de un
problema hasta la entrega de una solución de IA operativa para el
usuario final.

  -----------------------------------------------------------------------
  Etapa                   Traducción              Propósito general
  ----------------------- ----------------------- -----------------------
  Collect Data            Recopilar datos         Obtener los datos
                                                  necesarios.

  Prepare Data            Preparar datos          Organizar y preparar
                                                  los datos.

  Select Model Type &     Seleccionar el tipo de  Elegir el modelo y
  Train                   modelo y entrenar       entrenarlo con datos.

  Evaluate Model          Evaluar el modelo       Comprobar su desempeño.

  Deploy Model            Desplegar el modelo     Ponerlo en
                                                  funcionamiento.

  Monitor & Improve       Supervisar y mejorar    Vigilar su
                                                  comportamiento y
                                                  mejorarlo.
  -----------------------------------------------------------------------

El flujo es circular porque la supervisión puede revelar problemas que
hagan necesario volver a recopilar o preparar datos, entrenar de nuevo o
evaluar otra vez.

### Conexión con la experiencia de uso de un CRM

**CRM** significa *Customer Relationship Management* (gestión de
relaciones con clientes). Es un sistema para registrar y gestionar
información e interacciones con clientes.

Ejemplo didáctico: una empresa quiere identificar clientes que podrían
dejar de comprar. Puede recopilar datos de compras e interacciones
registrados en el CRM, prepararlos, entrenar y evaluar un modelo,
desplegarlo y supervisar sus resultados.

**Conexión clave:** los datos que una empresa registra en sus sistemas
pueden convertirse en materia prima para desarrollar soluciones de IA.

## 4. Opportunities and Risks --- Oportunidades y riesgos

![Diapositiva Opportunities and Risks](img/opportunities-risks.webp)

### Oportunidades que enumera la diapositiva

-   **Revolutionizes industries:** transforma industrias.
-   **Enhances decision-making:** mejora la toma de decisiones.
-   **Enables personalization at scale:** permite personalización a gran
    escala.
-   **Improves operational efficiency:** mejora la eficiencia operativa.

### Riesgos que enumera la diapositiva

-   **Job displacement:** desplazamiento de puestos de trabajo.
-   **Ethics & accountability:** ética y rendición de cuentas /
    responsabilidad.

Estas son las oportunidades y los riesgos que aparecen en el material
compartido; se ampliarán al estudiar sus conceptos.

## 5. Key Takeaways --- Ideas clave

![Diapositiva Key Takeaways](img/key-takeaways.webp)

La diapositiva resume:

1.  "The term Agent implies autonomy and goal-oriented execution, the
    core of Agentic AI."
    -   Traducción: el término *Agent* implica autonomía y ejecución
        orientada a objetivos, el núcleo de la IA agéntica.
2.  "Some Generative AI Agents can be considered Agentic, but the terms
    are not interchangeable."
    -   Traducción: algunos agentes de IA generativa pueden considerarse
        agénticos, pero los términos no son intercambiables.

**Idea para recordar:** IA generativa y Agentic AI están relacionadas,
pero no significan lo mismo.

## 6. Collect Data --- Recopilar datos

### Idea central del curso

El material explica que todo en IA comienza con datos y los describe
como el combustible que impulsa los sistemas inteligentes.

Presenta tres tipos principales:

-   **Structured Data --- Datos estructurados.**
-   **Unstructured Data --- Datos no estructurados.**
-   **Semi-structured Data --- Datos semiestructurados.**

### 6.1 Datos estructurados (Structured Data)

Según la explicación de la clase, son como tablas de Excel o bases de
datos, organizadas en filas y columnas con información clara y
consistente.

Ejemplo:

  ID cliente   Nombre   Ciudad       Compras
  ------------ -------- ---------- ---------
  101          Laura    Bogotá             8
  102          Andrés   Cali               3
  103          Camila   Medellín          12

Cada columna representa un campo y cada fila un registro.

Ejemplos habituales: tablas de clientes, inventarios, ventas, empleados
y transacciones.

### 6.2 Datos no estructurados (Unstructured Data)

La clase los describe como información que no está organizada en una
estructura fija de filas y columnas.

Ejemplos mencionados:

-   Correos electrónicos.
-   Llamadas de clientes grabadas.
-   Videos.
-   Publicaciones en redes sociales.

También pueden incluir imágenes, documentos de texto y archivos de
audio.

**Ejemplo conectado con CRM:** el texto libre de una queja enviada por
correo o la grabación de una llamada de soporte.

### 6.3 Datos semiestructurados (Semi-structured Data)

La clase menciona logs y archivos XML o JSON. No siguen necesariamente
una tabla rígida, pero contienen etiquetas, claves, valores u otros
elementos que aportan organización.

Ejemplo JSON:

``` json
{
  "cliente_id": 101,
  "evento": "compra",
  "fecha": "2026-12-10",
  "monto": 85000
}
```

Las claves (`cliente_id`, `evento`, `fecha`, `monto`) permiten
identificar qué representa cada valor, aunque no esté presentado como
una tabla tradicional.

Ejemplo XML:

``` xml
<compra>
  <cliente_id>101</cliente_id>
  <evento>compra</evento>
  <monto>85000</monto>
</compra>
```

Ejemplo de log:

``` text
2026-12-10 14:30:05 INFO usuario=101 evento=login resultado=exitoso
```

Los logs pueden ser semiestructurados cuando combinan campos
identificables con mensajes de texto.

**Precisión técnica:** "semiestructurado" no significa simplemente
"sucio" o "poco limpio". Se refiere a que los datos tienen cierta
organización ---por ejemplo, claves, etiquetas o metadatos--- pero no
necesariamente el esquema rígido de una tabla relacional. Un correo
también puede combinar encabezados estructurados con un cuerpo de texto
no estructurado.

### 6.4 Comparación rápida

  -----------------------------------------------------------------------
  Tipo                    Organización            Ejemplo
  ----------------------- ----------------------- -----------------------
  Estructurado            Esquema definido,       Tabla SQL de clientes
                          frecuentemente filas y  
                          columnas                

  No estructurado         Sin esquema tabular     Audio de llamada o
                          fijo                    texto libre de un
                                                  correo

  Semiestructurado        Contiene claves,        JSON, XML o
                          etiquetas o campos que  determinados logs
                          organizan parte de la   
                          información             
  -----------------------------------------------------------------------

### 6.5 Cómo reconocerlos en un CRM

Un mismo CRM puede contener los tres tipos:

-   **Estructurado:** tabla con ID, nombre, ciudad y compras del
    cliente.
-   **No estructurado:** grabación de una llamada o texto libre de una
    queja.
-   **Semiestructurado:** registro de actividad en JSON o un log con
    campos identificables.

Ejemplos:

**Estructurado**

     ID Cliente     Compras
  ----- --------- ---------
    101 Laura             8
    102 Andrés            3

**No estructurado**

> «Estoy muy inconforme. Llevo tres días esperando que me solucionen el
> problema y nadie me ha llamado».

Es texto libre. No viene necesariamente dividido en campos como
`motivo`, `sentimiento` o `prioridad`.

**Semiestructurado**

``` json
{
  "cliente_id": 101,
  "evento": "reclamo",
  "prioridad": "alta"
}
```

Las claves permiten identificar qué representa cada valor.

### 6.6 Precisión técnica sobre JSON y XML

El curso agrupa JSON y XML entre los ejemplos de datos
semiestructurados. Es una clasificación didáctica frecuente, pero existe
un matiz técnico:

-   JSON tiene una estructura explícita de objetos, arreglos, claves y
    valores. Oracle también lo describe como un formato útil para
    representar datos estructurados sencillos.
-   XML puede representar datos estructurados y semiestructurados,
    incluidos documentos con contenido mixto.
-   La clasificación puede depender de cómo se utilice el formato y del
    grado de estructura del contenido.

**Para recordar:** JSON no significa automáticamente "semiestructurado"
en todos los contextos. Para la evaluación del curso, conserva la
clasificación que enseña tu material; para el conocimiento técnico,
recuerda este matiz.

Fuentes oficiales de Oracle: - [Oracle Database JSON Developer's Guide
--- JSON Compared with
XML](https://docs.oracle.com/en/database/oracle/oracle-database/19/adjsn/json-data.html) -
[Oracle Database Concepts --- Unstructured Data; JSON and
XML](https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/concepts-for-database-developers.html) -
[Oracle NoSQL Database Cloud Service --- Cloud
Concepts](https://docs.oracle.com/en/cloud/paas/nosql-cloud/dtddt/cloud-concepts.html)

### 6.7 Conexión con QA

En QA, reconocer el tipo de dato ayuda a decidir cómo probarlo:

-   **Estructurado:** comprobar tipos, campos obligatorios, rangos,
    restricciones y consistencia entre registros.
-   **No estructurado:** comprobar que archivos, audios, imágenes o
    textos se reciben, almacenan y procesan correctamente.
-   **Semiestructurado:** validar que JSON/XML cumple el formato
    esperado, que contiene claves requeridas y que sus valores tienen
    tipos válidos.

Ejemplo: si una API devuelve JSON, una prueba puede verificar que la
respuesta incluya `cliente_id`, que sea numérico y que `prioridad` tenga
uno de los valores permitidos.

## 7. Preguntas de comprensión

1.  ¿Por qué los datos son necesarios en un flujo de trabajo de IA?
2.  ¿Qué diferencia a los datos estructurados de los no estructurados?
3.  ¿Qué elementos permiten reconocer datos semiestructurados?
4.  En un CRM, ¿qué tipo de dato podría ser una tabla de compras? ¿Y una
    grabación de llamada?
5.  ¿Por qué un proyecto de IA puede volver a recopilar o preparar datos
    después del despliegue?

## 8. Vocabulario inglés--español

  ---------------------------------------------------------------------
  Inglés                             Español
  ---------------------------------- ----------------------------------
  AI Workflow                        Flujo de trabajo de IA

  Collect Data                       Recopilar datos

  Prepare Data                       Preparar datos

  Select Model Type                  Seleccionar el tipo de modelo

  Train                              Entrenar

  Evaluate Model                     Evaluar el modelo

  Deploy Model                       Desplegar el modelo

  Monitor & Improve                  Supervisar y mejorar

  Structured Data                    Datos estructurados

  Unstructured Data                  Datos no estructurados

  Semi-structured Data               Datos semiestructurados

  Customer Relationship Management   Gestión de relaciones con clientes
  (CRM)                              

  Goal                               Objetivo

  Memory                             Memoria

  Tools                              Herramientas

  Planner                            Planificador

  Executor                           Ejecutor
  ---------------------------------------------------------------------

## 9. Pregunta transversal

Para cada concepto técnico responderemos:

**¿Qué hace que este concepto funcione realmente?**

Aplicada a los datos: ¿qué características de su estructura permiten que
un sistema los almacene, procese, analice o utilice para entrenar un
modelo?

------------------------------------------------------------------------

**Documento acumulativo:** se ampliará con las siguientes diapositivas,
explicaciones, ejemplos, preguntas y evaluaciones compartidas durante el
curso.
