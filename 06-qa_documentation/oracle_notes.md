
---
authora: Mis apuntes de estudio
lang: es
title: Mi diario de aprendizaje --- Oracle Cloud Infrastructure AI
  Foundations
---

# Mi diario de aprendizaje

## Oracle Cloud Infrastructure AI Foundations

> **Mi propósito:** comprender los fundamentos de inteligencia
> artificial y prepararme para la certificación **Oracle Cloud
> Infrastructure AI Foundations Associate (1Z0-1122-26)**. No quiero
> memorizar siglas sin entenderlas: quiero saber qué significan, para
> qué sirven y qué hace que cada concepto funcione realmente.

------------------------------------------------------------------------

## 1. ¿Por qué estoy estudiando inteligencia artificial?

Antes de profundizar en los contenidos técnicos, el curso me invita a
entender por qué las habilidades de inteligencia artificial son
importantes en el trabajo.

La presentación muestra datos atribuidos al **2024 Work Trend Index de
Microsoft y LinkedIn**:

-   **75 %** de las personas encuestadas ya utilizaban IA en el trabajo.
-   **46 %** de quienes la utilizaban habían empezado a hacerlo hacía
    menos de seis meses.

La idea que extraigo es que el uso de IA en el entorno laboral estaba
creciendo rápidamente en el periodo estudiado. No significa que todas
las empresas o todos los trabajadores la utilicen de la misma manera;
son cifras del estudio citado en la diapositiva.

### La IA y las oportunidades profesionales

Otra diapositiva presenta tres datos sobre las percepciones de líderes
empresariales:

-   **66 %:** los líderes no contratarían a alguien sin habilidades de
    IA.
-   **77 %:** los líderes consideran que el talento que está al inicio
    de su carrera tendrá mayores responsabilidades gracias a la IA.
-   **71 %:** los líderes serían más propensos a contratar a una persona
    con menos experiencia, pero con habilidades de IA, que a una persona
    con más experiencia y sin esas habilidades.

**Lo que entiendo:** las habilidades de IA pueden ayudarme a participar
en más oportunidades profesionales. No reemplazan todos los
conocimientos de mi área, pero pueden complementar mi formación en
desarrollo de software y mi interés en QA (Quality Assurance,
aseguramiento de la calidad).

> **Nota sobre la fuente:** estas cifras son las que aparecen en las
> diapositivas del curso, atribuidas al informe de Microsoft y LinkedIn
> de 2024. Para interpretar porcentajes, debo tener presente la
> población, las preguntas y la metodología del estudio original; la
> diapositiva por sí sola no detalla esos elementos.


### Compruebo lo que aprendí

-   [ ] Puedo explicar por qué las habilidades de IA son relevantes en
    el entorno laboral.
-   [ ] Recuerdo qué representa el 75 %.
-   [ ] Recuerdo qué representa el 46 %.

**Preguntas para responder con mis propias palabras:**

1.  ¿Qué me dice el 75 % sobre el uso de IA en el trabajo?
2.  ¿Qué significa que el 46 % comenzara a utilizarla hacía menos de
    seis meses?
3.  ¿Por qué una habilidad de IA podría complementar mis conocimientos
    de desarrollo de software o QA?

------------------------------------------------------------------------

## 2. ¿A quién está dirigido este curso?

En la introducción, el curso identifica dos públicos principales:

1.  **Arquitectos o profesionales que conocen la nube y quieren
    fortalecer sus habilidades de IA.**
2.  **Principiantes en IA y ML**, es decir, personas que no tienen
    experiencia previa con inteligencia artificial o aprendizaje
    automático, pero desean aprender.

La conclusión de la presentación es que el curso está pensado para un
público amplio, desde personas que ya conocen la nube hasta quienes
comienzan desde cero en IA y ML.

**Mi conexión personal:** estoy comenzando a construir mis conocimientos
de IA. También estudio desarrollo de software, así que quiero relacionar
los conceptos con aplicaciones reales, servicios en la nube, bases de
datos, pruebas y calidad del software.

------------------------------------------------------------------------

## 3. Los dos grandes dominios del curso

La introducción anuncia dos dominios principales:

1.  **AI Stack (pila de IA):** presenta una organización de conceptos y
    capacidades relacionados con la inteligencia artificial.
2.  **Oracle AI Stack (pila de IA de Oracle):** presenta las capas que
    Oracle utiliza para ofrecer su ecosistema de IA.

La diapositiva coloca ambas representaciones una al lado de la otra. Son
dos formas distintas de organizar el panorama: una muestra la relación
entre áreas de IA y la otra muestra capas de la oferta tecnológica de
Oracle.

### 3.1 AI Stack: relación entre IA, ML, Deep Learning y Generative AI

En la imagen, los conceptos aparecen como círculos contenidos unos
dentro de otros:

-   **Artificial Intelligence (AI):** inteligencia artificial.
-   **Machine Learning (ML):** aprendizaje automático.
-   **Deep Learning:** aprendizaje profundo.
-   **Generative AI:** inteligencia artificial generativa.

La representación visual comunica que, en este esquema introductorio, el
aprendizaje automático está dentro del campo de la inteligencia
artificial; el aprendizaje profundo está dentro del aprendizaje
automático; y la IA generativa aparece dentro del aprendizaje profundo.

**Cómo lo interpreto:** no son cuatro nombres para exactamente lo mismo.
La imagen los presenta como áreas relacionadas y anidadas. Más adelante
estudiaré qué caracteriza a cada una y cómo se diferencian.

![Diapositiva: AI Stack y Oracle AI
Stack](imagenes/03_pila_IA_y_pila_Oracle.webp)

### 3.2 Oracle AI Stack: las capas de la pila de IA de Oracle

En la parte derecha de la misma diapositiva, Oracle presenta estas
capas, de abajo hacia arriba:

  -----------------------------------------------------------------------
  Capa que aparece        Traducción              Mi primera
                                                  interpretación
  ----------------------- ----------------------- -----------------------
  Infrastructure          Infraestructura         La base tecnológica
                                                  sobre la que se
                                                  ejecutan los servicios.

  Data                    Datos                   La información que se
                                                  almacena, procesa y
                                                  utiliza.

  AI Services             Servicios de IA         Capacidades de IA que
                                                  se pueden utilizar como
                                                  servicios.

  SaaS Apps               Aplicaciones SaaS       Aplicaciones de
                                                  software ofrecidas como
                                                  servicio.

  Partners                Socios                  Aparecen como una
                                                  dimensión que acompaña
                                                  las capas de la pila.
  -----------------------------------------------------------------------

**SaaS** significa *Software as a Service*, en español, **software como
servicio**. Es un modelo en el que se utiliza software ofrecido como
servicio, normalmente a través de una red, sin que el usuario tenga que
gestionar toda la infraestructura subyacente.

**Importante:** esta es una lectura inicial de la ilustración. Todavía
debo estudiar qué incluye exactamente cada capa, qué servicios de Oracle
pertenecen a ella y cómo se conectan. No debo asumir que ya conozco su
arquitectura interna.

### Comparo las dos pilas

  -----------------------------------------------------------------------
  AI Stack                            Oracle AI Stack
  ----------------------------------- -----------------------------------
  Organiza áreas y conceptos de IA.   Organiza capas de la oferta
                                      tecnológica de Oracle.

  Incluye AI, ML, Deep Learning y     Incluye Infrastructure, Data, AI
  Generative AI.                      Services y SaaS Apps; también
                                      muestra Partners.

  Me ayuda a ubicar conceptos dentro  Me ayuda a visualizar cómo Oracle
  del campo de IA.                    estructura su ecosistema de IA.
  -----------------------------------------------------------------------

### Compruebo lo que aprendí

-   [ ] Puedo explicar qué diferencia hay entre AI Stack y Oracle AI
    Stack.
-   [ ] Puedo nombrar las cuatro áreas que aparecen en la AI Stack.
-   [ ] Puedo ordenar las capas de Oracle AI Stack desde la base hasta
    la parte superior.
-   [ ] Sé qué significa SaaS.

**Preguntas para responder con mis propias palabras:**

1.  ¿Por qué AI, ML, Deep Learning y Generative AI no son simplemente
    sinónimos?
2.  ¿Qué representa la infraestructura dentro de Oracle AI Stack?
3.  ¿Qué diferencia hay entre datos y servicios de IA dentro de esa
    pila?
4.  ¿Qué papel parece tener Partners en la imagen? ¿Qué información
    adicional necesito para explicarlo con precisión?

------------------------------------------------------------------------

## 4. Mi glosario inicial

  -----------------------------------------------------------------------
  Sigla o término         Nombre completo         Significado
  ----------------------- ----------------------- -----------------------
  AI                      Artificial Intelligence Inteligencia
                                                  artificial.

  ML                      Machine Learning        Aprendizaje automático.

  SaaS                    Software as a Service   Software como servicio.

  OCI                     Oracle Cloud            Infraestructura de nube
                          Infrastructure          de Oracle.

  QA                      Quality Assurance       Aseguramiento de la
                                                  calidad.
  -----------------------------------------------------------------------

### Términos que debo distinguir

-   **Artificial Intelligence (AI):** campo amplio relacionado con
    sistemas que realizan tareas asociadas con capacidades inteligentes.
-   **Machine Learning (ML):** área de la IA en la que los sistemas
    aprenden patrones a partir de datos para realizar tareas.
-   **Deep Learning:** enfoque de aprendizaje automático basado en redes
    neuronales con múltiples capas.
-   **Generative AI:** IA capaz de generar contenido, como texto,
    imágenes, audio o código.

Estas son explicaciones introductorias para orientarme. Cuando el curso
trate cada concepto, incorporaré su definición oficial y el nivel
técnico necesario.

------------------------------------------------------------------------

## 5. Pregunta que voy a hacerme en cada concepto

No quiero quedarme solamente con una definición. Para cada tema
importante voy a preguntarme:

> **¿Qué hace que este concepto funcione realmente?**

Y complementaré esa pregunta con:

1.  ¿Qué es?
2.  ¿Para qué sirve?
3.  ¿Por qué existe?
4.  ¿Cuándo lo utilizaría?
5.  ¿Qué componentes lo hacen funcionar?
6.  ¿Cómo se relaciona con otros conceptos que ya estudié?

------------------------------------------------------------------------

## 6. Mi control de aprendizaje

Este documento es acumulativo. Iré completándolo conforme avance en las
lecciones y comparta nuevas diapositivas o explicaciones.

### Estado de lo estudiado

-   [x] Introducción: por qué importan las habilidades de IA.
-   [x] Público al que se dirige el curso.
-   [x] Presentación de los dos dominios: AI Stack y Oracle AI Stack.
-   [ ] Profundizar en Artificial Intelligence.
-   [ ] Profundizar en Machine Learning.
-   [ ] Profundizar en Deep Learning.
-   [ ] Profundizar en Generative AI.
-   [ ] Estudiar las capas de Oracle AI Stack.
-   [ ] Continuar con los demás módulos oficiales.
-   [ ] Completar el laboratorio.
-   [ ] Preparar y aprobar el examen de práctica.
-   [ ] Presentar el examen oficial.

### Mi autoevaluación de esta sesión

Puedo marcar cada afirmación cuando realmente pueda explicarla sin leer:

-   [ ] Puedo contar con mis palabras por qué estoy estudiando IA.
-   [ ] Puedo explicar qué muestran las cifras de las diapositivas.
-   [ ] Puedo diferenciar AI Stack de Oracle AI Stack.
-   [ ] Puedo explicar qué significa cada sigla del glosario inicial.
-   [ ] Puedo explicar qué información todavía me falta por aprender.

------------------------------------------------------------------------

## 7. Fuentes y límites de estos apuntes

**Fuente principal de esta sesión:** diapositivas compartidas por mí
desde el curso *Oracle Cloud Infrastructure AI Foundations* en Oracle
MyLearn.

**Fuente del estudio citada por la presentación:** *2024 Work Trend
Index*, Microsoft y LinkedIn.

En esta primera sesión he registrado lo que aparece en las diapositivas
y he añadido explicaciones introductorias para facilitar mi comprensión.
Todavía no he incorporado citas textuales de documentación técnica
oficial de Oracle para las definiciones de cada área. Las agregaré
cuando estudiemos esos conceptos y podamos contrastarlos con la
documentación correspondiente.

------------------------------------------------------------------------

## 8. Cómo continuaré este diario

Cuando retome el curso, compartiré la siguiente diapositiva, texto o
explicación. Añadiré el nuevo contenido aquí, manteniendo:

-   Mi voz en primera persona.
-   El orden del curso.
-   Las palabras técnicas en inglés junto a su traducción.
-   Las siglas desarrolladas la primera vez que aparezcan.
-   Ejemplos y conexiones con desarrollo de software y QA.
-   Diagramas e imágenes de las diapositivas.
-   Preguntas para comprobar mi comprensión.
-   Fuentes oficiales cuando estudiemos definiciones o detalles
    técnicos.

**Mi objetivo no es solo aprobar una certificación: es construir
conocimientos que pueda explicar, aplicar y utilizar profesionalmente.**

