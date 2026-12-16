const bancoPreguntas = [
  // CONCEPTOS FUNDAMENTALES
  {
    id: 101,
    categoria: "fundamentos",
    pregunta: "Los requerimientos sobre datos",
    opciones: [
      "a. Inciden en el diseño de una Base de Datos",
      "b. No inciden en el diseño de una Base de Datos",
      "c. Inciden solo en el diseño conceptual de una Base de Datos",
      "d. Inciden solo en el diseño lógico de una Base de Datos",
      "e. Inciden en todo el proceso de diseño de una Base de Datos",
      "f. Algunas de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Son correctas a y e: los requerimientos inciden en el diseño y lo hacen durante todo el proceso. Por eso fallan la b (no inciden) y la c y la d (inciden solo en una etapa).",
  },
  {
    id: 102,
    categoria: "fundamentos",
    pregunta: "El diseño conceptual de una BD",
    opciones: [
      "a. Está condicionado por el tipo de DBMS a utilizar",
      "b. Está condicionado por el DBMS específico a utilizar",
      "c. Aplica reglas compatibles con una Base de Datos Relacional",
      "d. Se realiza para Bases de Datos sin importar su tamaño",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 3,
    explicacion:
      "El diseño conceptual se hace para cualquier BD, chica o grande (d). Es independiente del tipo de DBMS (a) y del producto específico (b), que aparecen recién en el lógico y el físico, y no aplica reglas del modelo relacional (c).",
  },
  {
    id: 103,
    categoria: "fundamentos",
    pregunta: "El diseño conceptual de una Base de Datos",
    opciones: [
      "a. Está condicionado por el tipo de DBMS a utilizar",
      "b. Está condicionado por el DBMS específico a utilizar",
      "c. Aplica reglas compatibles con una Base de Datos Relacional",
      "d. Se realiza sólo para grandes Bases de Datos",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: el diseño conceptual no depende del tipo de DBMS (a) ni del producto elegido (b), no aplica reglas del modelo relacional (c) y se hace para cualquier BD, no solo para las grandes (d).",
  },
  {
    id: 104,
    categoria: "fundamentos",
    pregunta: "Indique cuál característica corresponde a un esquema lógico",
    opciones: [
      "a. Es independiente del tipo de DBMS",
      "b. Es independiente de un DBMS específico",
      "c. Es dependiente de un DBMS específico",
      "d. Algunas de las anteriores",
      "e. Ninguna de las anteriores",
    ],
    correcta: 1,
    explicacion:
      "El esquema lógico no depende del producto concreto (b), pero sí del tipo de DBMS (relacional, orientado a objetos, etc.), por eso falla la a. La dependencia de un DBMS específico (c) aparece recién en el esquema físico.",
  },
  {
    id: 106,
    categoria: "fundamentos",
    pregunta: "Quiénes son usuarios de una BD",
    opciones: [
      "a. DBA",
      "b. Diseñador de la BD",
      "c. Usuario final de la BD",
      "d. Diseñador de Esquema Conceptual de BD",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Todas son correctas: el DBA (a), los diseñadores (b y d) y el usuario final (c) son actores que interactúan con la BD, cada uno con un rol distinto.",
  },
  {
    id: 107,
    categoria: "fundamentos",
    pregunta: "Quiénes no son usuarios de una BD",
    opciones: [
      "a. DBA",
      "b. Diseñador de la BD",
      "c. Usuario final de la BD",
      "d. Diseñador de Esquema Conceptual de BD",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 6,
    explicacion:
      "Ninguna: los cuatro (a, b, c y d) son usuarios de la BD, cada uno con un rol distinto, así que ninguno 'no es usuario'.",
  },
  {
    id: 108,
    categoria: "fundamentos",
    pregunta: "Un lenguaje de consultas procedimental",
    opciones: [
      "a. Es más eficiente que un lenguaje no procedimental",
      "b. Permite describir una consulta indicando la respuesta que se desea y los pasos necesarios para obtener el resultado",
      "c. Se aplica a cualquier base de datos independientemente del tipo que se trate",
      "d. Ninguna de las anteriores es correcta",
    ],
    correcta: 1,
    explicacion:
      "En un lenguaje procedimental se indica qué se quiere y cómo obtenerlo (b); en uno no procedimental, solo qué. Eso no lo hace más eficiente (a) ni aplicable a cualquier tipo de BD (c).",
  },
  {
    id: 109,
    categoria: "fundamentos",
    pregunta: "La optimización de una consulta",
    opciones: [
      "a. A veces la realiza el DBA",
      "b. A veces la realiza el DBMS",
      "c. La realiza el DBMS",
      "d. Depende enteramente del programador",
    ],
    correcta: 2,
    explicacion:
      "La optimización la realiza siempre el DBMS (c), que conoce el estado de las tablas y elige el plan de ejecución. No es 'a veces' (b), ni es tarea del DBA (a) o del programador (d).",
  },
  {
    id: 110,
    categoria: "fundamentos",
    pregunta: "Una operación de consulta sobre una BD",
    opciones: [
      "a. Puede ser optimizada por el DBMS para realizarla más eficiente",
      "b. El DBMS genera índices temporales para resolver la consulta más eficiente",
      "c. Requiere realizar primero una operación de producto natural",
      "d. Requiere ser analizada por el DBA para mejorar su performance",
      "e. Ninguna de las anteriores es correcta",
    ],
    correcta: 0,
    explicacion:
      "El optimizador del DBMS puede reescribir la consulta en otra equivalente más eficiente (a). Para eso no genera índices temporales (b), no hace falta empezar por un producto natural (c) ni que la analice el DBA (d).",
  },

  // MODELO CONCEPTUAL
  {
    id: 201,
    categoria: "conceptual",
    pregunta: "Un modelo conceptual",
    opciones: [
      "a. Debe contener entidades y relaciones",
      "b. Debe contener jerarquías",
      "c. Debe contener atributos polivalentes",
      "d. Ninguna de las anteriores",
    ],
    correcta: 0,
    explicacion:
      "Entidades y relaciones son los elementos básicos de todo modelo ER (a). Las jerarquías (b) y los atributos polivalentes (c) aparecen solo si el problema los necesita.",
  },
  {
    id: 202,
    categoria: "conceptual",
    pregunta:
      "¿Cuál de las siguientes afirmaciones es verdadera sobre el modelo Entidad-Relación (ER)?",
    opciones: [
      "a. El modelo ER es un modelo lógico que se enfoca en la implementación física de la base de datos",
      "b. Las entidades en el modelo ER representan relaciones entre los datos",
      "c. Las relaciones en el modelo ER representan vínculos entre las entidades",
      "d. El modelo ER no incluye atributos para las entidades y relaciones",
      "e. Todas las opciones anteriores son verdaderas",
      "f. Algunas de las opciones anteriores son verdaderas",
      "g. Ninguna de las opciones anteriores es verdadera",
    ],
    correcta: 2,
    explicacion:
      "Las relaciones representan vínculos entre entidades (c). El ER es un modelo conceptual, no se enfoca en la implementación física (a); las entidades representan objetos del mundo real (b); y entidades y relaciones pueden tener atributos (d).",
  },
  {
    id: 203,
    categoria: "conceptual",
    pregunta: "¿Qué cualidades debe tener un modelo de datos?",
    opciones: [
      "a. Expresivo",
      "b. Legible",
      "c. Modificable",
      "d. Todas las anteriores son aplicables",
    ],
    correcta: 3,
    explicacion:
      "Todas son aplicables: expresividad (a) y legibilidad (b) son cualidades del esquema conceptual, y 'modificable' (c) se corresponde con la extensibilidad, es decir, adaptarse a requerimientos cambiantes.\n\nRespuesta tomada de un apunte, sin corrección oficial.",
    dudosa: true,
  },
  {
    id: 204,
    categoria: "conceptual",
    pregunta: "Cuando un modelo conceptual de datos es legible, entonces:",
    opciones: [
      "a. Es fácil de mantener",
      "b. Es fácil de actualizar",
      "c. No es redundante",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Son correctas a y b: un esquema que se entiende es fácil de mantener y de actualizar. La no redundancia (c) es otra cualidad, la minimalidad: un modelo puede ser legible y redundante.",
  },
  {
    id: 205,
    categoria: "conceptual",
    pregunta:
      "Cuando un modelo conceptual de datos es autoexplicativo, entonces:",
    opciones: [
      "a. Es fácil de mantener",
      "b. Es fácil de actualizar",
      "c. No es redundante",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: autoexplicativo significa que representa las propiedades del problema sin recurrir a otros formalismos. Eso no implica que sea fácil de mantener (a) o de actualizar (b), ni que no tenga redundancia (c).",
  },
  {
    id: 206,
    categoria: "conceptual",
    pregunta: "Cuando un modelo conceptual de datos es mínimo, entonces:",
    opciones: [
      "a. Es fácil de mantener",
      "b. Es fácil de actualizar",
      "c. No es redundante",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 2,
    explicacion:
      "Minimalidad es que cada aspecto del problema aparezca una sola vez en el esquema, es decir, que no haya redundancia (c). La facilidad para mantenerlo y actualizarlo (a y b) se asocia a la legibilidad.",
  },
  {
    id: 207,
    categoria: "conceptual",
    pregunta:
      "El modelo conceptual posee la cualidad de que cada concepto tiene una sola interpretación, precisa y bien definida. Esta cualidad es:",
    opciones: [
      "a. Minimalidad",
      "b. Expresividad",
      "c. Simplicidad",
      "d. Normalidad",
      "e. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Ninguna: la definición corresponde a la formalidad, que no figura entre las opciones. La minimalidad (a) es no tener redundancia y la expresividad (b), representar el problema de forma natural.",
  },
  {
    id: 208,
    categoria: "conceptual",
    pregunta: "Un diagrama conceptual es mínimo si:",
    opciones: [
      "a. No hay ciclos entre entidades",
      "b. No hay atributos derivados",
      "c. No hay atributos polivalentes",
      "d. No hay atributos compuestos",
      "e. Todas las anteriores son correctas",
      "f. Ninguna de las anteriores es correcta",
      "g. Alguna de las anteriores es correcta",
    ],
    correcta: 1,
    explicacion:
      "Los atributos derivados siempre atentan contra la minimalidad (b). Los ciclos (a) solo lo hacen cuando repiten información, y los polivalentes y compuestos (c y d) no generan redundancia.",
  },
  {
    id: 210,
    categoria: "conceptual",
    pregunta: "Una entidad en el esquema conceptual",
    opciones: [
      "a. Puede tener solo un identificador",
      "b. Tiene atributos compuestos",
      "c. Tiene atributos polivalentes",
      "d. Tiene atributos derivados",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 0,
    explicacion:
      "Una entidad debe tener al menos un identificador, así que puede tener solo uno (a). Las opciones b, c y d afirman que 'tiene' atributos compuestos, polivalentes o derivados, cuando son posibles pero no obligatorios.",
  },
  {
    id: 211,
    categoria: "conceptual",
    pregunta: "Una entidad sobre el modelo conceptual:",
    opciones: [
      "a. Puede tener atributos simples",
      "b. Puede tener atributos compuestos",
      "c. Puede tener definida cardinalidad de atributos",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Son correctas a y b: una entidad puede tener atributos simples y compuestos. La c falla por el 'puede': todo atributo debe tener definida su cardinalidad.",
  },
  {
    id: 212,
    categoria: "conceptual",
    pregunta: "Una entidad",
    opciones: [
      "a. Debe tener más de un identificador",
      "b. Puede tener un identificador monovalente no obligatorio",
      "c. Puede tener un identificador externo simple",
      "d. Todas las anteriores son válidas",
      "e. Algunas de las anteriores son válidas",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: debe tener al menos un identificador, no más de uno (a); un identificador siempre es obligatorio (b); y un identificador externo no es simple, porque se forma con el identificador de otra entidad (c).",
  },
  {
    id: 213,
    categoria: "conceptual",
    pregunta: "Un identificador",
    opciones: [
      "a. Puede ser un atributo cualquiera de una entidad",
      "b. Puede estar compuesto solamente por un atributo",
      "c. Puede ser un atributo compuesto, que sea polivalente",
      "d. Todas las anteriores son válidas",
      "e. Algunas de las anteriores son válidas",
      "f. Ninguna de las anteriores es válida",
    ],
    correcta: 1,
    explicacion:
      "Un identificador puede ser simple, formado por un solo atributo (b). No sirve cualquier atributo, tiene que ser unívoco (a), y nunca puede ser polivalente (c).",
  },
  {
    id: 214,
    categoria: "conceptual",
    pregunta: "Un identificador",
    opciones: [
      "a. Permite reconocer una entidad en forma unívoca dentro de un conjunto de entidades",
      "b. Permite reconocer una tupla dentro de una tabla",
      "c. No es conveniente de aplicar sobre claves secundarias",
      "d. Solo está presente en el modelo conceptual",
    ],
    correcta: 0,
    explicacion:
      "Es la definición de identificador (a). Las tuplas y las claves (b y c) son conceptos del modelo físico, y el identificador existe en el conceptual y también en el lógico (d).",
  },
  {
    id: 215,
    categoria: "conceptual",
    pregunta: "Un atributo que es identificador",
    opciones: [
      "a. Puede ser monovalente",
      "b. Puede ser polivalente",
      "c. Puede tener cardinalidad mínima >= 0",
      "d. Puede tener cardinalidad mínima igual a 1",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: un identificador debe ser monovalente y obligatorio. La a y la d fallan por el 'puede' (no es una posibilidad sino una obligación), y nunca es polivalente (b) ni opcional (c).",
  },
  {
    id: 216,
    categoria: "conceptual",
    pregunta: "Una Clave Candidata en el modelo conceptual",
    opciones: [
      "a. Permite reconocer una entidad dentro de un conjunto de entidades",
      "b. Admite que los atributos que la componen tengan valores repetidos en varias entidades",
      "c. No admite que los atributos que la componen tengan valores repetidos en varias entidades",
      "d. El concepto no se aplica",
    ],
    correcta: 3,
    explicacion:
      "El concepto no se aplica (d): en el modelo conceptual se habla de identificadores, y las claves (candidata, primaria, secundaria, foránea) aparecen recién en el modelo físico. Por eso a, b y c no corresponden.",
  },
  {
    id: 217,
    categoria: "conceptual",
    pregunta: "Una clave primaria en el modelo conceptual",
    opciones: [
      "a. Permite reconocer una entidad en forma unívoca dentro de un conjunto de entidades",
      "b. Permite reconocer una tupla dentro de una tabla",
      "c. No es conveniente de aplicar sobre claves secundarias",
      "d. Solo está presente en el modelo conceptual",
      "e. No es un concepto aplicable",
    ],
    correcta: 4,
    explicacion:
      "No es un concepto aplicable (e): en el modelo conceptual existen identificadores, no claves. La a describe a un identificador, y la b y la c hablan de tuplas y claves, que son del modelo físico.",
  },
  {
    id: 218,
    categoria: "conceptual",
    pregunta: "Un atributo polivalente",
    opciones: [
      "a. Puede ser identificador",
      "b. Puede ser un atributo compuesto",
      "c. Debe estar en una entidad",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Son correctas b y c: un polivalente puede ser además compuesto (b), y la corrección da por válido que debe estar en una entidad (c). Nunca puede ser identificador (a), porque los identificadores son monovalentes y obligatorios.\n\nRespuesta según la corrección de la cátedra.",
  },
  {
    id: 219,
    categoria: "conceptual",
    pregunta: "Un atributo polivalente",
    opciones: [
      "a. Puede tener cardinalidad mínima 1",
      "b. Puede tener cardinalidad mínima 0",
      "c. Puede tener cardinalidad máxima N",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Son correctas a y b: puede ser obligatorio (1,N) u opcional (0,N). La c falla por el 'puede': la máxima N no es una posibilidad sino lo que lo define como polivalente.",
  },
  {
    id: 220,
    categoria: "conceptual",
    pregunta: "Un atributo compuesto",
    opciones: [
      "a. Puede tener cardinalidad mínima 1",
      "b. Puede tener cardinalidad mínima 0",
      "c. Puede tener cardinalidad máxima N",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 3,
    explicacion:
      "Todas son correctas: un compuesto puede ser obligatorio (a) u opcional (b), y también polivalente, con máxima N (c), aunque no está obligado a serlo.",
  },
  {
    id: 221,
    categoria: "conceptual",
    pregunta: "Un atributo derivado",
    opciones: [
      "a. Puede tener cardinalidad mínima 1",
      "b. Puede tener cardinalidad mínima 0",
      "c. Puede tener cardinalidad máxima N",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Son correctas a y b: un derivado puede ser obligatorio u opcional (puede quedar en nulo). No puede ser polivalente (c).",
  },
  {
    id: 222,
    categoria: "conceptual",
    pregunta: "Un atributo polivalente",
    opciones: [
      "a. Debe aparecer en el modelo conceptual",
      "b. Debe aparecer en el modelo lógico",
      "c. Debe tener cardinalidad mínima igual a 0",
      "d. Debe tener cardinalidad mínima igual a 1",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: no está obligado a aparecer en el conceptual (a), no existe en el lógico relacional (b) y su cardinalidad mínima puede ser 0 o 1, sin que ninguna sea obligatoria (c y d).",
  },
  {
    id: 223,
    categoria: "conceptual",
    pregunta: "Un atributo compuesto",
    opciones: [
      "a. Debe aparecer en el modelo conceptual",
      "b. Debe aparecer en el modelo lógico",
      "c. Debe tener cardinalidad mínima igual a 0",
      "d. Debe tener cardinalidad mínima igual a 1",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: puede aparecer o no en el conceptual (a), se elimina al pasar al lógico relacional (b) y su cardinalidad mínima puede ser 0 o 1, sin que ninguna sea obligatoria (c y d).",
  },
  {
    id: 224,
    categoria: "conceptual",
    pregunta: "Un atributo polivalente sobre el modelo conceptual",
    opciones: [
      "a. Indica que el atributo está formado por varios atributos simples",
      "b. Indica que el atributo puede tener múltiples valores, pero no puede ser nulo",
      "c. Indica que el atributo puede tener múltiples valores, pero debe aceptar ser nulo",
      "d. Todas son correctas",
      "e. Algunas son correctas",
      "f. Ninguna es correcta",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: la a describe a un atributo compuesto. Un polivalente puede ser opcional (0,N), así que no es cierto que no pueda ser nulo (b), y puede ser obligatorio (1,N), así que tampoco debe aceptar nulos (c).",
  },
  {
    id: 225,
    categoria: "conceptual",
    pregunta: "Un atributo monovalente",
    opciones: [
      "a. Puede tener cardinalidad mínima > 1",
      "b. Debe tener cardinalidad mínima = 1",
      "c. Debe tener cardinalidad mínima >= 0",
      "d. Debe tener cardinalidad mínima = 0",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: la cardinalidad mínima nunca es mayor a 1 (a) y puede ser 0 o 1, sin que ninguna sea obligatoria (b y d). La c falla porque '>= 0' no es la restricción exacta: también admite 2, 3 o más, y la mínima de un monovalente solo puede ser 0 o 1.\n\nRespuesta según la clave del compilado.",
  },
  {
    id: 226,
    categoria: "conceptual",
    pregunta: "Los atributos compuestos",
    opciones: [
      "a. Atentan contra la minimalidad del esquema conceptual",
      "b. Siempre deben desaparecer del modelo físico",
      "c. Pueden ser atributos polivalentes",
      "d. Más de una es correcta",
    ],
    correcta: 2,
    explicacion:
      "Un compuesto puede ser polivalente, por ejemplo varias direcciones (c). No genera redundancia (a), y la b es una trampa: los compuestos desaparecen en el modelo lógico, una etapa antes del físico.",
  },
  {
    id: 227,
    categoria: "conceptual",
    pregunta: "Un atributo compuesto polivalente",
    opciones: [
      "a. Puede ser un atributo derivado",
      "b. Puede contener atributos simples opcionales pero monovalentes",
      "c. Debe estar definido en una entidad del modelo conceptual",
      "d. Ninguna de las anteriores es correcta",
    ],
    correcta: 1,
    explicacion:
      "Los atributos simples que forman un compuesto pueden ser opcionales, pero deben ser monovalentes (b). Un compuesto polivalente no puede ser derivado (a) y no está obligado a estar en una entidad: también puede ser de una relación (c).",
  },
  {
    id: 228,
    categoria: "conceptual",
    pregunta: "¿Por qué un atributo compuesto no puede ser polivalente?",
    opciones: [
      "a. Porque está compuesto de varios atributos simples",
      "b. Porque los atributos simples son los que pueden ser compuestos",
      "c. Porque no tiene sentido que un atributo compuesto sea polivalente",
      "d. Porque puede ser nulo",
      "e. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Ninguna: la pregunta parte de una premisa falsa. Un atributo compuesto sí puede ser polivalente, así que ninguna de las justificaciones (a, b, c y d) es válida.",
  },
  {
    id: 229,
    categoria: "conceptual",
    pregunta: "Un atributo derivado",
    opciones: [
      "a. Puede ser polivalente",
      "b. Puede ser compuesto",
      "c. Atenta contra la minimalidad del problema",
      "d. Si atenta contra la minimalidad se quita en el modelo lógico",
    ],
    correcta: 2,
    explicacion:
      "Un derivado repite información que puede calcularse, por eso siempre atenta contra la minimalidad (c). No es polivalente ni compuesto (a y b), y en el lógico puede quitarse o dejarse: no es obligatorio sacarlo (d).",
  },
  {
    id: 230,
    categoria: "conceptual",
    pregunta: "Un atributo derivado",
    opciones: [
      "a. Puede ser identificador",
      "b. No puede pertenecer a una relación",
      "c. Atenta contra la minimalidad del problema",
      "d. Si atenta contra la minimalidad, se quita en el modelo lógico",
    ],
    correcta: 2,
    explicacion:
      "Siempre atenta contra la minimalidad, porque su valor ya está en el modelo de otra forma (c). No puede ser identificador (a), puede pertenecer a una relación (b) y en el lógico se decide si se deja o se saca (d).",
  },
  {
    id: 231,
    categoria: "conceptual",
    pregunta: "Los atributos derivados",
    opciones: [
      "a. Atentan contra la minimalidad del esquema conceptual",
      "b. Siempre deben desaparecer del modelo lógico",
      "c. Pueden ser atributos polivalentes",
      "d. Todas las anteriores",
    ],
    correcta: 0,
    explicacion:
      "Atentan contra la minimalidad (a). Dejarlos o sacarlos en el lógico es decisión del diseñador, no 'siempre' desaparecen (b), y no tiene sentido un derivado polivalente (c).",
  },
  {
    id: 232,
    categoria: "conceptual",
    pregunta: "Un atributo derivado",
    opciones: [
      "a. Puede ser clave",
      "b. Puede tener valor nulo",
      "c. Puede ser polivalente",
      "d. Todas las anteriores son correctas",
      "e. Ninguna es correcta",
    ],
    correcta: 1,
    explicacion:
      "Un derivado puede ser opcional y, por lo tanto, quedar en nulo (b). No puede ser clave (a) ni polivalente (c).\n\nRespuesta de un final corregido.",
  },
  {
    id: 233,
    categoria: "conceptual",
    pregunta: "Un atributo derivado",
    opciones: [
      "a. Puede ser identificador",
      "b. Puede ser un atributo polivalente",
      "c. Debe estar en una entidad",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 2,
    explicacion:
      "Un derivado no puede ser identificador (a) ni polivalente (b), por lo que queda la c. Es discutible: en otra pregunta se toma como falso que un derivado no pueda pertenecer a una relación.\n\nRespuesta según la clave del compilado.",
    dudosa: true,
  },
  {
    id: 234,
    categoria: "conceptual",
    pregunta:
      "Un atributo derivado posee información disponible en una entidad. Si esa información no estuviera sería posible aún calcularla. Entonces:",
    opciones: [
      "a. Contiene información redundante y puede quitarse del modelo",
      "b. Contiene información redundante y debe quitarse del modelo",
      "c. No contiene información redundante y debe dejarse en el modelo",
      "d. No contiene información redundante",
      "e. Todas las opciones anteriores son verdaderas",
      "f. Algunas de las opciones anteriores son verdaderas",
      "g. Ninguna opción es verdadera",
    ],
    correcta: 0,
    explicacion:
      "Es redundante porque puede recalcularse, pero quitarlo es una decisión de diseño: 'puede' quitarse (a), no 'debe' (b). Las opciones c y d fallan porque sí contiene información redundante.",
  },
  {
    id: 235,
    categoria: "conceptual",
    pregunta:
      "¿Cuál de los siguientes tipos de atributo es calculado a partir de otros atributos?",
    opciones: [
      "a. Atributo proveniente",
      "b. Atributo derivado",
      "c. Atributo compuesto",
      "d. Atributo estimado",
      "e. Ninguna de las anteriores",
    ],
    correcta: 1,
    explicacion:
      "Un atributo derivado es aquel cuyo valor se obtiene a partir de otros datos del modelo (b), como la edad a partir de la fecha de nacimiento. Un compuesto (c) agrupa varios atributos simples; 'proveniente' y 'estimado' (a y d) no son tipos de atributo.",
  },
  {
    id: 236,
    categoria: "conceptual",
    pregunta:
      "¿Cuál de las siguientes afirmaciones es correcta sobre los atributos derivados en bases de datos?",
    opciones: [
      "a. Los atributos derivados son aquellos que se almacenan físicamente en la base de datos",
      "b. Los atributos derivados son aquellos cuyo valor se calcula a partir de otros atributos en la base de datos",
      "c. Los atributos derivados deben ser definidos como claves primarias",
      "d. Los atributos derivados no pueden ser utilizados en consultas SQL",
    ],
    correcta: 1,
    explicacion:
      "Es la definición de atributo derivado (b). No se define por estar almacenado físicamente (a), no puede ser clave primaria (c) y puede usarse en consultas (d).",
  },
  {
    id: 237,
    categoria: "conceptual",
    pregunta: "Una relación entre dos entidades en un modelo conceptual:",
    opciones: [
      "a. Puede no tener cardinalidad",
      "b. No puede contener un atributo opcional polivalente",
      "c. No puede contener un atributo compuesto monovalente",
      "d. No debe contener atributos",
      "e. No puede contener más de un atributo opcional monovalente",
      "f. Puede contener un atributo identificador",
      "g. Hay más de una opción válida",
      "h. Todas las opciones anteriores son válidas",
      "i. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 8,
    explicacion:
      "Ninguna: una relación siempre tiene cardinalidad (a), puede tener atributos de cualquier tipo, incluso polivalentes, compuestos o varios a la vez (b, c, d y e), y nunca un identificador (f).",
  },
  {
    id: 239,
    categoria: "conceptual",
    pregunta: "Una relación entre dos entidades en un modelo conceptual:",
    opciones: [
      "a. Puede no tener cardinalidad",
      "b. No puede contener un atributo opcional monovalente",
      "c. No puede contener un atributo compuesto monovalente",
      "d. No debe contener atributos",
      "e. No puede contener un atributo polivalente",
      "f. No puede contener un atributo identificador",
      "g. Hay más de una opción válida",
      "h. Todas las opciones anteriores son válidas",
      "i. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 5,
    explicacion:
      "Los identificadores pertenecen a las entidades, no a las relaciones (f). Lo demás es falso: una relación siempre tiene cardinalidad (a) y admite atributos opcionales, compuestos y polivalentes (b, c, d y e).",
  },
  {
    id: 240,
    categoria: "conceptual",
    pregunta: "Una relación recursiva en el modelo conceptual",
    opciones: [
      "a. Puede contener atributos",
      "b. Puede ser una relación muchos a muchos",
      "c. Puede ser una relación uno a muchos",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 3,
    explicacion:
      "Todas son correctas: una relación recursiva es una relación como cualquier otra, solo que vincula una entidad consigo misma. Admite atributos (a) y cualquier cardinalidad (b y c).",
  },
  {
    id: 243,
    categoria: "conceptual",
    pregunta: "Una relación muchos a muchos sobre el modelo conceptual",
    opciones: [
      "a. Puede tener definida cardinalidad",
      "b. Puede tener cardinalidad mínima obligatoria en cada caso",
      "c. Puede atentar contra la minimalidad del modelo",
      "d. Atenta contra la legibilidad del modelo",
    ],
    correcta: 1,
    explicacion:
      "La cardinalidad mínima puede ser 1 (obligatoria) de ambos lados (b). La a falla por el 'puede': la cardinalidad debe estar siempre definida. Una relación por sí sola no atenta contra la minimalidad ni contra la legibilidad (c y d).",
  },
  {
    id: 244,
    categoria: "conceptual",
    pregunta: "Una relación uno a muchos entre dos entidades cualesquiera",
    opciones: [
      "a. Puede ser opcional de ambos lados",
      "b. Puede ser opcional de un solo lado",
      "c. Debe tener cardinalidad N de ambos lados",
      "d. Puede ser obligatoria de ambos lados",
      "e. Todas son correctas",
      "f. Algunas son correctas",
      "g. Ninguna es correcta",
    ],
    correcta: 5,
    explicacion:
      "Son correctas a, b y d: la participación puede ser opcional u obligatoria de cada lado. La c es falsa: con N de ambos lados sería muchos a muchos.",
  },
  {
    id: 245,
    categoria: "conceptual",
    pregunta:
      "¿Cuál de los siguientes conceptos describe una relación muchos a muchos?",
    opciones: [
      "a. Un cliente con múltiples órdenes",
      "b. Un país con varias ciudades",
      "c. Un producto en múltiples categorías",
      "d. Una tabla con múltiples columnas",
      "e. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Ninguna: a y b son uno a muchos, y la c describe un solo sentido de la relación; para ser muchos a muchos debería decir también que cada categoría tiene varios productos. La d ni siquiera es una relación.\n\nRespuesta de un teórico corregido.",
  },
  {
    id: 246,
    categoria: "conceptual",
    pregunta: "Un ciclo de relaciones en el esquema conceptual",
    opciones: [
      "a. Puede generar redundancia",
      "b. Si genera redundancia, luego se debe eliminar el ciclo en el proceso de diseño lógico",
      "c. Siempre es entre 4 o más entidades",
      "d. Puede ser entre 2 entidades",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 0,
    explicacion:
      "Un ciclo puede o no generar redundancia (a) y, si la genera, quitarlo es decisión del diseñador, no una obligación (b). Un ciclo necesita al menos tres entidades (c y d).",
  },
  {
    id: 247,
    categoria: "conceptual",
    pregunta:
      "Un ciclo de relaciones donde hay tres entidades y tres relaciones muchos a muchos sobre el modelo conceptual",
    opciones: [
      "a. Atenta contra la minimalidad",
      "b. No atenta contra la minimalidad",
      "c. Puede atentar contra la minimalidad y se quita en el modelo lógico",
      "d. Puede atentar contra la minimalidad y no se quita en el modelo lógico",
    ],
    correcta: 1,
    explicacion:
      "Con tres relaciones muchos a muchos ninguna puede deducirse de las otras dos, así que el ciclo no repite información (b). Por eso no atenta (a) ni 'puede' atentar contra la minimalidad (c y d).",
  },
  {
    id: 248,
    categoria: "conceptual",
    pregunta:
      "Sea un ciclo entre tres entidades A, B y C, a partir de R1, R2 y R3. En los tres casos Ri es una relación muchos a muchos",
    opciones: [
      "a. El ciclo puede atentar contra la minimalidad",
      "b. El ciclo atenta contra la minimalidad",
      "c. El ciclo no representa problema alguno respecto de la minimalidad",
      "d. No tengo datos suficientes para responder",
    ],
    correcta: 2,
    explicacion:
      "Siendo las tres relaciones muchos a muchos, ninguna se puede obtener a partir de las otras: no hay redundancia (c). No atenta ni 'puede' atentar (a y b), y los datos alcanzan para responder (d).",
  },
  {
    id: 249,
    categoria: "conceptual",
    pregunta:
      "Sean tres entidades A, B y C y tres relaciones R1, R2 y R3. A y B relacionadas a partir de R1 con una relación muchos a muchos, A y C a partir de R3 con una relación muchos a muchos y B y C a partir de R2 con una relación muchos a muchos. El ciclo formado en el modelo conceptual debe ser tratado cuando se convierte al modelo lógico. Entonces:",
    opciones: [
      "a. El ciclo genera redundancia, por ende, debe ser quitado del modelo lógico",
      "b. El ciclo genera redundancia, por ende, puede ser quitado del modelo lógico",
      "c. El ciclo no genera redundancia",
      "d. No tengo datos suficientes para resolver el ejercicio",
    ],
    correcta: 2,
    explicacion:
      "Con tres relaciones muchos a muchos no se puede llegar de una entidad a otra por el camino alternativo sin perder información: ninguna relación sobra (c). Las opciones a y b parten de que hay redundancia.",
  },
  {
    id: 250,
    categoria: "conceptual",
    pregunta:
      "Sean tres relaciones A, B y C, A relacionada con B por la relación R1, B con C por R2 y C con A por R3. R1, R2 y R3 son relaciones muchos a muchos. El ciclo",
    opciones: [
      "a. Atenta contra la minimalidad del problema",
      "b. Solo atenta contra la minimalidad si genera redundancia de información",
      "c. Puede atentar contra la minimalidad",
      "d. Todas las anteriores son válidas",
      "e. Algunas de las anteriores son válidas",
      "f. Ninguna de las anteriores es válida",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: al ser las tres relaciones muchos a muchos, el ciclo no genera redundancia. No atenta (a y b) ni 'puede' atentar contra la minimalidad (c).",
  },
  {
    id: 251,
    categoria: "conceptual",
    pregunta:
      "Sean tres relaciones A, B y C, A relacionada con B, B con C y C con A. El ciclo",
    opciones: [
      "a. Atenta contra la minimalidad del problema",
      "b. Solo atenta contra la minimalidad si genera redundancia de información",
      "c. Puede atentar contra la minimalidad",
      "d. Todas las anteriores son válidas",
      "e. Algunas de las anteriores son válidas",
      "f. Ninguna de las anteriores es válida",
    ],
    correcta: 4,
    explicacion:
      "Son correctas b y c: sin conocer las cardinalidades, el ciclo puede o no repetir información, y solo en ese caso atenta contra la minimalidad. La a lo afirma como si pasara siempre.",
  },
  {
    id: 252,
    categoria: "conceptual",
    pregunta: "Un ciclo de entidades",
    opciones: [
      "a. Representa una solución donde se repite información",
      "b. Debe ser quitado del modelo lógico",
      "c. Aparece en el modelo físico y repite información",
      "d. Todas las anteriores",
      "e. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Ninguna: un ciclo no siempre repite información (a y c) y, cuando lo hace, quitarlo es una decisión de diseño, no una obligación (b).",
  },
  {
    id: 253,
    categoria: "conceptual",
    pregunta:
      "Dada una jerarquía de generalización en un esquema conceptual, en donde sólo existe una entidad subconjunto:",
    opciones: [
      "a. La cobertura debe ser parcial y exclusiva",
      "b. La cobertura debe ser total y exclusiva",
      "c. La cobertura debe ser parcial y superpuesta",
      "d. La cobertura debe ser total y superpuesta",
      "e. No tengo suficiente información",
    ],
    correcta: 0,
    explicacion:
      "Con un solo hijo no puede haber superposición, así que es exclusiva (descarta c y d). Y si fuera total, el hijo coincidiría con el padre y la jerarquía no tendría sentido: es parcial, lo que descarta la b y deja la a.",
  },

  // MODELO LÓGICO
  {
    id: 301,
    categoria: "logico",
    pregunta: "Cuando se pasa del modelo conceptual al lógico",
    opciones: [
      "a. Siempre deben quitarse las jerarquías",
      "b. Siempre deben quitarse los atributos compuestos",
      "c. Siempre deben quitarse los atributos polivalentes",
      "d. Las anteriores son verdaderas",
    ],
    correcta: 3,
    explicacion:
      "Las tres son verdaderas: el modelo lógico relacional no puede representar jerarquías (a), atributos compuestos (b) ni polivalentes (c), así que se resuelven siempre al pasar del conceptual al lógico.",
  },
  {
    id: 302,
    categoria: "logico",
    pregunta:
      "¿Cuál de las siguientes afirmaciones es verdadera sobre el modelo lógico relacional?",
    opciones: [
      "a. Se pueden tener atributos compuestos",
      "b. Se pueden tener atributos derivados",
      "c. No se pueden tener identificadores compuestos",
      "d. Se pueden tener atributos polivalentes",
      "e. Todas las opciones anteriores son verdaderas",
      "f. Algunas de las opciones anteriores son verdaderas",
      "g. Ninguna de las opciones anteriores es verdadera",
    ],
    correcta: 1,
    explicacion:
      "Los derivados pueden quedar en el lógico, es decisión del diseñador (b). Compuestos y polivalentes se eliminan (a y d), y los identificadores compuestos sí están permitidos (c).",
  },
  {
    id: 306,
    categoria: "logico",
    pregunta: "Un atributo compuesto en el modelo lógico",
    opciones: [
      "a. Puede tener cardinalidad mínima 0",
      "b. Puede tener cardinalidad mínima 1",
      "c. Puede tener cardinalidad máxima N",
      "d. Indica que el atributo puede tener varios atributos simples",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 6,
    explicacion:
      "Ninguna: en el modelo lógico relacional no existen los atributos compuestos, se eliminaron al pasar desde el conceptual. Por eso no se les puede atribuir cardinalidad (a, b y c) ni estructura (d).",
  },
  {
    id: 307,
    categoria: "logico",
    pregunta:
      "Una entidad cuando se pasa del modelo conceptual al modelo lógico",
    opciones: [
      "a. Siempre se mantiene",
      "b. A veces puede eliminarse",
      "c. Siempre se elimina",
      "d. El concepto no aplica",
    ],
    correcta: 0,
    explicacion:
      "Una entidad del conceptual siempre se mantiene en el lógico (a): no se elimina a veces (b) ni siempre (c), y el concepto sí aplica (d). Al resolver una jerarquía pueden quitarse entidades, pero la pregunta no apunta a eso.\n\nSegún aclaró la cátedra, la pregunta apunta a las entidades sin considerar jerarquías.",
  },
  {
    id: 308,
    categoria: "logico",
    pregunta: "Un identificador en el modelo lógico",
    opciones: [
      "a. Debe pertenecer a una entidad",
      "b. Puede pertenecer a más de una entidad",
      "c. Puede pertenecer a una relación",
      "d. Debe pertenecer a más de una relación",
      "e. Puede ser polivalente",
      "f. Todas las anteriores",
      "g. Algunas de las anteriores",
      "h. Ninguna de las anteriores",
    ],
    correcta: 0,
    explicacion:
      "Los identificadores son siempre de una entidad (a). Cada uno pertenece a una sola (b), las relaciones no tienen identificadores (c y d) y un identificador nunca es polivalente (e).",
  },
  {
    id: 309,
    categoria: "logico",
    pregunta:
      "Un identificador compuesto de una entidad en el modelo conceptual, cuando se realiza el pasaje al lógico",
    opciones: [
      "a. Se debe transformar debido a que el modelo lógico relacional no acepta este tipo de identificador",
      "b. Se deja sin modificación alguna",
      "c. Se debe separar en distintos atributos y uno de ellos será elegido identificador de la entidad",
      "d. Se elimina del modelo lógico relacional",
      "e. Hay más de una opción válida",
      "f. Todas las opciones anteriores son válidas",
      "g. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 1,
    explicacion:
      "Un identificador compuesto, formado por varios atributos simples, es válido en el lógico relacional y pasa sin cambios (b). No se transforma (a), no se separa (c) ni se elimina (d). No confundir con un atributo compuesto, que sí se elimina.\n\nCoherente con la variante del identificador externo (mismas opciones), corregida por la cátedra: 'Se deja sin modificación alguna'. La recopilación de alumnos marca la b; en un final de marzo 2023 un alumno marcó la a, sin corrección.",
  },
  {
    id: 311,
    categoria: "logico",
    pregunta:
      "Un identificador externo en el modelo conceptual, cuando se realiza el pasaje al lógico relacional:",
    opciones: [
      "a. Se debe transformar debido a que el modelo lógico relacional no acepta este tipo de identificadores",
      "b. Se deja sin modificación alguna",
      "c. Se debe separar en distintos atributos y uno de ellos será elegido identificador de la entidad",
      "d. Se genera una nueva entidad para el atributo identificador externo",
      "e. Hay más de una opción válida",
      "f. Todas las opciones anteriores son válidas",
      "g. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 1,
    explicacion:
      "El identificador externo se mantiene en el lógico (b); recién se resuelve al pasar al físico, como clave foránea que integra la clave. No se transforma (a), no se separa (c) ni genera una entidad nueva (d).\n\nConfirmado en un final corregido.",
  },
  {
    id: 312,
    categoria: "logico",
    pregunta:
      "Una jerarquía cuando se pasa del modelo conceptual al lógico relacional",
    opciones: [
      "a. Debe quitarse siempre",
      "b. Debe quitarse si la cobertura es (T,S)",
      "c. Debe quitarse si la cobertura es (P,E)",
      "d. No se debe eliminar al padre si la cobertura es (P,S)",
    ],
    correcta: 0,
    explicacion:
      "El modelo relacional no tiene el concepto de herencia, así que toda jerarquía se quita siempre (a), sin depender de la cobertura (b y c). La d es cierta, pero describe cómo se resuelve la jerarquía, no si se quita.",
  },
  {
    id: 313,
    categoria: "logico",
    pregunta: "Una jerarquía",
    opciones: [
      "a. Se debe eliminar al pasar el modelo conceptual al lógico relacional",
      "b. Se debe eliminar al pasar del modelo conceptual al lógico, independientemente del tipo de DBMS",
      "c. Se debe eliminar al pasar del modelo conceptual al lógico, porque la cobertura es (T, E)",
      "d. Se debe eliminar al pasar del modelo conceptual al lógico, porque la cobertura es (P, S)",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 0,
    explicacion:
      "Se elimina porque el destino es el modelo relacional, que no soporta herencia (a). No es independiente del tipo de DBMS, ya que uno orientado a objetos la mantendría (b), ni se debe a la cobertura (c y d).",
  },
  {
    id: 314,
    categoria: "logico",
    pregunta: "Una jerarquía con cobertura T, E",
    opciones: [
      "a. Se debe eliminar al pasar el modelo conceptual al lógico relacional",
      "b. Se debe eliminar al pasar del modelo conceptual al lógico, independientemente del tipo de DBMS",
      "c. Se debe eliminar al pasar del modelo conceptual al lógico, porque la cobertura es (T, E)",
      "d. Se debe eliminar al pasar del modelo conceptual porque así lo determina su cobertura",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 0,
    explicacion:
      "Toda jerarquía se elimina al pasar al lógico relacional (a). No vale para cualquier tipo de DBMS (b), y la cobertura no determina si se elimina (c y d), sino qué alternativas hay para resolverla.",
  },
  {
    id: 315,
    categoria: "logico",
    pregunta: "Una jerarquía con cobertura P, S",
    opciones: [
      "a. Se debe eliminar al pasar el modelo conceptual al lógico relacional",
      "b. Se debe eliminar al pasar del modelo conceptual al lógico, independientemente del tipo de DBMS",
      "c. Se debe eliminar al pasar del modelo conceptual al lógico, porque la cobertura es (P, S)",
      "d. Se debe eliminar al pasar del modelo conceptual porque así lo determina su cobertura",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 0,
    explicacion:
      "La jerarquía se quita por el paso al modelo relacional (a). No vale para cualquier tipo de DBMS (b) ni es la cobertura la que lo determina (c y d).",
  },
  {
    id: 316,
    categoria: "logico",
    pregunta:
      "Cuando se genera el modelo lógico (a partir del conceptual) y se elimina una jerarquía:",
    opciones: [
      "a. Se debe eliminar al padre",
      "b. Se deben eliminar los hijos",
      "c. Se deben dejar padres e hijos relacionados",
      "d. Todas las anteriores son válidas",
      "e. Ninguna respuesta es correcta",
    ],
    correcta: 4,
    explicacion:
      "Ninguna: eliminar al padre (a), eliminar a los hijos (b) o dejar todo relacionado (c) son alternativas, pero ninguna es obligatoria ('debe'). Cuál se aplica depende de la cobertura y de la decisión del diseñador.",
  },
  {
    id: 318,
    categoria: "logico",
    pregunta:
      "Una jerarquía con cobertura Parcial y Exclusiva (P, E), al pasar al modelo lógico:",
    opciones: [
      "a. No es posible dejar solamente las entidades hijas",
      "b. Se puede quitar la entidad generalizadora",
      "c. Se deja la jerarquía completa sin relacionar las entidades que la componen",
      "d. No se realiza cambio alguno",
      "e. Hay más de una opción válida",
      "f. Todas las opciones anteriores son válidas",
      "g. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 0,
    explicacion:
      "Al ser parcial no se puede quitar al padre (b), así que no pueden quedar solo las hijas (a). Si se dejan todas las entidades deben quedar relacionadas con un 'es un' (c), y siempre hay algún cambio (d).",
  },
  {
    id: 319,
    categoria: "logico",
    pregunta:
      "Una jerarquía con cobertura Parcial y Exclusiva (P, E), al pasar al modelo lógico:",
    opciones: [
      "a. Es posible dejar solamente las entidades hijas",
      "b. Se puede quitar la entidad generalizadora",
      "c. Se deja la jerarquía completa sin relacionar las entidades que la componen",
      "d. No se realiza cambio alguno",
      "e. Hay más de una opción válida",
      "f. Todas las opciones anteriores son válidas",
      "g. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 6,
    explicacion:
      "Ninguna: con cobertura parcial no se puede quitar al padre (a y b); si se dejan todas las entidades deben quedar relacionadas (c), y siempre hay que hacer algún cambio (d).",
  },
  {
    id: 320,
    categoria: "logico",
    pregunta:
      "Una jerarquía con cobertura Parcial y Superpuesta (P, S), al pasar al modelo lógico:",
    opciones: [
      "a. Se puede quitar la entidad generalizadora",
      "b. Siempre se dejan todas las entidades que componen la jerarquía",
      "c. No se realiza cambio alguno",
      "d. No se puede dejar solamente la entidad generalizadora",
      "e. Hay más de una opción válida",
      "f. Todas las opciones anteriores son válidas",
      "g. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 6,
    explicacion:
      "Ninguna: al ser parcial no se puede quitar al padre (a). Se puede dejar solo al padre o todas las entidades relacionadas, por lo que no vale 'siempre todas' (b) ni 'no se puede dejar solo al padre' (d), y algún cambio hay que hacer (c).\n\nConfirmado en un final corregido.",
  },
  {
    id: 322,
    categoria: "logico",
    pregunta:
      "Una jerarquía con cobertura parcial superpuesta cuando se pasa al modelo lógico se resuelve",
    opciones: [
      "a. Matando al padre y dejando solo los hijos",
      "b. Dejando todo con una relación 'es un' entre hijos y padres",
      "c. Matando a los hijos dejando solo al padre",
      "d. Todas las anteriores son aplicables",
      "e. Las respuestas b y c son correctas",
      "f. Las respuestas a y b son correctas",
      "g. Las respuestas a y c son correctas",
    ],
    correcta: 4,
    explicacion:
      "Valen b y c (opción e): se puede dejar todo relacionado con un 'es un' o dejar solo al padre con los atributos de los hijos. Al ser parcial no se puede eliminar al padre (a), lo que descarta también d, f y g.",
  },
  {
    id: 323,
    categoria: "logico",
    pregunta:
      "Una jerarquía total superpuesta, cuando se convierte del modelo conceptual al lógico",
    opciones: [
      "a. Puede dejar todas las entidades",
      "b. Puede dejar solo al padre",
      "c. Puede dejar solo al hijo",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 3,
    explicacion:
      "Todas: con cobertura total ningún elemento queda fuera de los hijos, así que valen las tres alternativas: dejar todas las entidades (a), solo al padre (b) o solo a los hijos (c).\n\nAsí lo corrigió la cátedra en un final con el mismo planteo. Una recopilación de alumnos marca 'algunas': descarta dejar solo a los hijos por ser superpuesta.",
    dudosa: true,
  },
  {
    id: 324,
    categoria: "logico",
    pregunta:
      "Se tiene una jerarquía total en el modelo conceptual. Al pasar dicho modelo al lógico se debe decidir qué hacer con la misma. Sabiendo que la cobertura es superpuesta, entonces:",
    opciones: [
      "a. Se puede dejar solo al padre",
      "b. Se puede dejar solo a los hijos",
      "c. Se pueden dejar todas las entidades",
      "d. Todas las anteriores son válidas",
      "e. Algunas de las anteriores son válidas",
      "f. No tengo datos suficientes para responder",
    ],
    correcta: 3,
    explicacion:
      "Todas son válidas: siendo total, ningún elemento queda fuera de los hijos, así que se puede dejar solo al padre (a), solo a los hijos (b) o todas las entidades relacionadas (c).\n\nRespuesta de un final corregido.",
  },
  {
    id: 325,
    categoria: "logico",
    pregunta:
      "Se tiene una jerarquía Vehículo con las especializaciones Coche, Camión y Motocicleta, con cobertura total y superpuesta. ¿Cómo se convierte al modelo lógico relacional?",
    opciones: [
      "a. Una sola tabla Vehículo",
      "b. Una tabla Vehículo y tres tablas adicionales",
      "c. Una tabla Vehículo con todos los atributos generales y una tabla por cada especialización cuya clave primaria también es clave foránea a Vehículo",
      "d. Una tabla Vehículo más tres tablas con clave primaria y una columna booleana",
      "e. Ninguna es correcta",
    ],
    correcta: 4,
    explicacion:
      "Ninguna: las cuatro opciones (a, b, c y d) hablan de tablas y claves, que son conceptos del modelo físico. En el modelo lógico se trabaja con entidades y relaciones.\n\nRespuesta de un teórico corregido.",
  },
  {
    id: 327,
    categoria: "logico",
    pregunta: "Un atributo derivado cuando se convierte al modelo lógico",
    opciones: [
      "a. Necesariamente debe dejarse",
      "b. Necesariamente debe sacarse",
      "c. Puede dejarse",
      "d. Puede sacarse",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Son correctas c y d: el diseñador decide si lo deja (más redundancia, menos cálculo) o lo saca (más minimalidad). Ninguna de las dos cosas es obligatoria (a y b).",
  },
  {
    id: 328,
    categoria: "logico",
    pregunta: "Un atributo derivado sobre el modelo lógico",
    opciones: [
      "a. Debe sacarse",
      "b. Puede sacarse",
      "c. Debe dejarse",
      "d. Puede dejarse",
      "e. Algunas de las anteriores son válidas",
      "f. Ninguna de las anteriores es válida",
    ],
    correcta: 4,
    explicacion:
      "Son válidas b y d: puede sacarse o dejarse, según decida el diseñador. La a y la c fallan por el 'debe'.",
  },
  {
    id: 329,
    categoria: "logico",
    pregunta:
      "Sea una entidad persona, que en el modelo conceptual tiene los atributos fecha de nacimiento y edad. Cuando se pasa al modelo lógico",
    opciones: [
      "a. El atributo edad debe quitarse del modelo",
      "b. El atributo fecha de nacimiento debe quitarse del modelo",
      "c. El atributo edad genera repetición innecesaria de información",
      "d. Debería analizar el problema en general para poder responder",
    ],
    correcta: 2,
    explicacion:
      "La edad se deriva de la fecha de nacimiento, así que repite información (c). Pero no es obligatorio quitarla (a), la fecha de nacimiento no es redundante (b) y no hace falta más contexto para responder (d).",
  },
  {
    id: 330,
    categoria: "logico",
    pregunta: "Un atributo derivado",
    opciones: [
      "a. Representa un dato que está presente de otra forma en el modelo",
      "b. Puede estar en el modelo lógico",
      "c. Puede estar en el modelo físico",
      "d. Todas son correctas",
      "e. Algunas son correctas",
      "f. Ninguna es correcta",
    ],
    correcta: 3,
    explicacion:
      "Todas son correctas: un derivado se calcula a partir de datos que ya están en el modelo (a) y, si el diseñador decide conservarlo, llega al lógico (b) y al físico (c).",
  },
  {
    id: 331,
    categoria: "logico",
    pregunta:
      "Un atributo compuesto de una entidad en el modelo conceptual, cuando se realiza el pasaje al lógico:",
    opciones: [
      "a. Se debe presentar de otra manera debido a que el modelo lógico relacional no acepta lista de valores",
      "b. Se puede dejar sin modificación alguna",
      "c. Se debe separar en distintos atributos y uno de ellos será elegido identificador de la entidad",
      "d. Se debe presentar de otra manera debido a que el modelo lógico relacional no posee el concepto de herencia",
      "e. Se puede quitar del modelo lógico relacional sin dejar representación alguna de dicha información",
      "f. Hay más de una opción válida",
      "g. Todas las opciones anteriores son válidas",
      "h. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 7,
    explicacion:
      "Ninguna: el compuesto debe transformarse (b), pero no por los motivos dados: la lista de valores es el problema de los polivalentes (a) y la herencia, el de las jerarquías (d). Tampoco se elige un identificador (c) ni se pierde la información (e).",
  },
  {
    id: 333,
    categoria: "logico",
    pregunta:
      "Suponga que tiene una entidad persona, con el atributo compuesto dirección en el modelo conceptual. Cuando se convierte al modelo lógico",
    opciones: [
      "a. Se mantiene el atributo compuesto",
      "b. El atributo compuesto se debe convertir en una entidad relacionada con persona",
      "c. El atributo compuesto se debe eliminar dejando los simples en la entidad persona",
      "d. Se debe generar un atributo simple que concatene todos los atributos del compuesto y dejarlo en persona",
      "e. Más de una es correcta",
      "f. Todas las anteriores son inválidas",
    ],
    correcta: 5,
    explicacion:
      "Todas son inválidas: el compuesto no puede mantenerse (a), y pasarlo a una entidad (b), dejar sus atributos simples (c) o concatenarlos (d) son alternativas posibles, pero ninguna es obligatoria ('debe'): la elige el diseñador.",
  },
  {
    id: 334,
    categoria: "logico",
    pregunta:
      "Suponga que tiene una entidad persona, con el atributo polivalente denominado títulos, en el modelo conceptual. Cuando se convierte al modelo lógico",
    opciones: [
      "a. Se mantiene el atributo polivalente",
      "b. El atributo polivalente se convierte en un atributo tipo 'vector' en la entidad",
      "c. Se lleva a una entidad nueva relacionada con persona",
      "d. Todos los anteriores son válidos",
    ],
    correcta: 2,
    explicacion:
      "El modelo relacional no admite listas de valores: el polivalente pasa a una entidad nueva relacionada con persona (c). No puede mantenerse (a) ni convertirse en un vector (b).",
  },
  {
    id: 335,
    categoria: "logico",
    pregunta:
      "Sea un atributo ATR1 polivalente sobre el modelo conceptual, con cardinalidad (0, N). Cuando se pasa al modelo lógico",
    opciones: [
      "a. Se genera una nueva entidad para contener al atributo y la misma está relacionada con la entidad original a través de una relación uno a muchos",
      "b. Se genera una nueva entidad para contener al atributo y la misma está relacionada con la entidad original a través de una relación muchos a muchos obligatoria",
      "c. Se genera una nueva entidad para contener al atributo y la misma está relacionada con la entidad original a través de una relación muchos a muchos",
      "d. Ninguna de las anteriores",
    ],
    correcta: 2,
    explicacion:
      "Un mismo valor puede corresponder a varias entidades y cada entidad puede tener varios valores: la relación es muchos a muchos (c), no uno a muchos (a). Y no es obligatoria (b), porque la mínima del atributo es 0.",
  },
  {
    id: 336,
    categoria: "logico",
    pregunta:
      "Sea un atributo ATR1 polivalente sobre el modelo conceptual, con cardinalidad (1, N). Cuando se pasa al modelo lógico",
    opciones: [
      "a. Se genera una nueva entidad para contener al atributo y la misma está relacionada con la entidad original a través de una relación uno a muchos",
      "b. Se genera una nueva entidad para contener al atributo y la misma está relacionada con la entidad original a través de una relación muchos a muchos obligatoria de ambos lados",
      "c. Se genera una nueva entidad para contener al atributo y la misma está relacionada con la entidad original a través de una relación muchos a muchos opcional de ambos lados",
      "d. Ninguna de las anteriores",
    ],
    correcta: 3,
    explicacion:
      "Ninguna: la relación es muchos a muchos, no uno a muchos (a), y obligatoria solo del lado de la entidad original, por la mínima 1. No es obligatoria de ambos lados (b) ni opcional de ambos (c).",
  },
  {
    id: 337,
    categoria: "logico",
    pregunta: "Una relación recursiva sobre el modelo lógico",
    opciones: [
      "a. Debe ser muchos a muchos",
      "b. Debe ser obligatoria de al menos un lado",
      "c. Debe tener definida cardinalidad",
      "d. Debe tener algún atributo",
    ],
    correcta: 2,
    explicacion:
      "Toda relación debe tener definida su cardinalidad (c). Una recursiva puede ser de cualquier tipo (a), opcional de ambos lados (b) y no tener atributos (d).",
  },
  {
    id: 341,
    categoria: "logico",
    pregunta: "Una relación recursiva en el esquema lógico",
    opciones: [
      "a. Sólo tiene un identificador",
      "b. Puede tener más de un identificador",
      "c. Puede tener más de un atributo",
      "d. No puede tener atributos con cardinalidad máxima N",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Son correctas c y d: puede tener varios atributos, pero no polivalentes (máxima N), porque el lógico no los admite. Las relaciones no tienen identificadores (a y b).",
  },
  {
    id: 342,
    categoria: "logico",
    pregunta: "Una relación ternaria sobre el modelo lógico",
    opciones: [
      "a. Puede ser muchos a muchos, optativa y obligatoria según el caso",
      "b. Debe ser una relación muchos a muchos",
      "c. Puede contener atributos polivalentes",
      "d. Ninguna de las anteriores",
    ],
    correcta: 3,
    explicacion:
      "La c es falsa seguro, porque no hay polivalentes en el lógico, y la b también: no está obligada a ser muchos a muchos. La que queda en duda es la a, que la respuesta marcada no da por válida.\n\nRespuesta marcada en la recopilación de un simulacro, sin justificación oficial.",
    dudosa: true,
  },
  {
    id: 343,
    categoria: "logico",
    pregunta:
      "Sea una relación R entre dos entidades A y B. La relación tiene cardinalidad uno a uno obligatoria de ambos lados. Cuando se convierte el modelo de conceptual a lógico",
    opciones: [
      "a. La relación debe quitarse del modelo",
      "b. La relación puede quitarse del modelo",
      "c. La relación quedará en el modelo dependiendo de la opinión del diseñador de la BD",
      "d. La relación queda en el modelo",
    ],
    correcta: 3,
    explicacion:
      "En el pasaje de conceptual a lógico las relaciones no se tocan: la relación queda en el modelo (d). Qué pasa con ella (tabla o clave foránea) se decide recién al pasar al físico, por eso fallan a, b y c.",
  },
  {
    id: 344,
    categoria: "logico",
    pregunta:
      "Un ciclo entre tres entidades sobre el modelo conceptual, cuando se pasa al lógico",
    opciones: [
      "a. Siempre debe quitarse",
      "b. Nunca debe dejarse",
      "c. Es decisión del encargado de modelar la BD",
      "d. Se debe analizar el problema en cuestión para dar una respuesta",
    ],
    correcta: 2,
    explicacion:
      "Si el ciclo genera redundancia, el diseñador decide si la elimina o la conserva para ganar tiempo de acceso (c). No es obligatorio quitarlo (a y b).\n\nRespuesta de un apunte de alumnos, que duda entre c y d.",
    dudosa: true,
  },

  // MODELO FÍSICO
  {
    id: 401,
    categoria: "fisico",
    pregunta: "Una tabla en el esquema físico",
    opciones: [
      "a. No puede tener atributos polivalentes",
      "b. No puede tener atributos compuestos",
      "c. Tiene al menos una clave unívoca",
      "d. Puede tener más de una clave primaria",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Son correctas a, b y c: en una tabla no hay atributos polivalentes ni compuestos, y siempre hay al menos una clave unívoca. La d es falsa: la clave primaria es una sola (puede ser compuesta), aunque haya varias candidatas.",
  },
  {
    id: 403,
    categoria: "fisico",
    pregunta: "Una tabla en el modelo físico",
    opciones: [
      "a. Es el resultado de una entidad del lógico",
      "b. Es el resultado de una relación del lógico",
      "c. Es el resultado de un identificador del lógico",
      "d. Algunas de las anteriores",
      "e. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Ninguna: las opciones afirman ('es'), pero una tabla puede provenir de una entidad (a) o de una relación (b), no necesariamente de una de ellas. De un identificador no surge una tabla (c).\n\nCriterio aclarado por la cátedra.",
  },
  {
    id: 404,
    categoria: "fisico",
    pregunta: "Una tabla en el modelo físico",
    opciones: [
      "a. Es el resultado de una entidad del lógico",
      "b. Es el resultado de una relación del lógico",
      "c. Tiene varias claves candidatas",
      "d. Tiene una clave candidata",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 6,
    explicacion:
      "Ninguna vale siempre: la tabla puede venir de una entidad o de una relación (a y b), y puede tener una o varias claves candidatas (c y d).",
  },
  {
    id: 405,
    categoria: "fisico",
    pregunta: "Una Tabla",
    opciones: [
      "a. Tiene una clave primaria",
      "b. No tiene claves candidatas",
      "c. Tiene al menos una clave foránea",
      "d. No tiene claves foráneas",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 0,
    explicacion:
      "Toda tabla tiene una clave primaria (a). Puede tener o no claves candidatas adicionales (b) y claves foráneas (c y d).",
  },
  {
    id: 406,
    categoria: "fisico",
    pregunta:
      "¿Cuál de las siguientes afirmaciones es verdadera acerca de las tablas en una base de datos?",
    opciones: [
      "a. Tienen una clave primaria",
      "b. No pueden tener claves candidatas",
      "c. Deben tener al menos una clave foránea",
      "d. No pueden tener claves foráneas",
      "e. Todas las opciones anteriores son verdaderas",
      "f. Algunas de las opciones anteriores son verdaderas",
      "g. Ninguna de las opciones anteriores es verdadera",
    ],
    correcta: 0,
    explicacion:
      "Lo único que vale para toda tabla es que tiene una clave primaria (a). Las claves candidatas (b) y las foráneas (c y d) son opcionales: puede tenerlas o no.",
  },
  {
    id: 407,
    categoria: "fisico",
    pregunta: "Una relación del modelo físico",
    opciones: [
      "a. Debe tener al menos un identificador",
      "b. Puede tener más de un identificador",
      "c. Debe tener al menos un atributo",
      "d. Puede tener más de un atributo",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Son correctas c y d: en el modelo físico 'relación' es la tabla, que debe tener al menos un atributo y puede tener varios. No tiene identificadores sino claves (a y b).\n\nRespuesta de un examen corregido.",
  },
  {
    id: 408,
    categoria: "fisico",
    pregunta: "Una entidad en el esquema físico",
    opciones: [
      "a. No puede tener atributos polivalentes",
      "b. No puede tener atributos compuestos",
      "c. Tiene al menos un identificador",
      "d. Puede tener más de un identificador",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: en el esquema físico no existen las entidades sino las tablas, así que ninguna de las afirmaciones (a, b, c y d) aplica.\n\nConfirmado en un final corregido.",
  },
  {
    id: 409,
    categoria: "fisico",
    pregunta: "Una entidad del modelo físico",
    opciones: [
      "a. Debe tener al menos un identificador",
      "b. Puede tener más de un identificador",
      "c. Debe tener al menos un atributo",
      "d. Puede tener más de un atributo",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 6,
    explicacion:
      "Ninguna: 'entidad' es un concepto de los modelos conceptual y lógico. En el físico hay tablas y claves, así que a, b, c y d no aplican.",
  },
  {
    id: 410,
    categoria: "fisico",
    pregunta: "Un identificador en el modelo físico",
    opciones: [
      "a. Puede ser un atributo simple",
      "b. Puede ser un atributo compuesto siempre y cuando sea monovalente",
      "c. Puede ser compuesto por dos atributos obligatorios monovalentes",
      "d. Todas las anteriores",
      "e. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Ninguna: en el modelo físico no se habla de identificadores sino de claves, así que el concepto no aplica (a, b y c).",
  },
  {
    id: 412,
    categoria: "fisico",
    pregunta: "Un identificador simple de una tabla",
    opciones: [
      "a. Puede ser un atributo con valor nulo",
      "b. Puede ser un atributo polivalente",
      "c. Puede ser un atributo derivado",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: las tablas no tienen identificadores sino claves. Y aun pensándolo como identificador, no podría ser nulo (a), polivalente (b) ni derivado (c).",
  },
  {
    id: 413,
    categoria: "fisico",
    pregunta: "Un atributo polivalente sobre el modelo físico",
    opciones: [
      "a. Puede tener cardinalidad mínima 0",
      "b. Puede tener cardinalidad mínima 1",
      "c. Debe tener cardinalidad máxima N",
      "d. No corresponde",
    ],
    correcta: 3,
    explicacion:
      "No corresponde (d): los atributos polivalentes se eliminan al pasar al modelo lógico, por lo que no existen en el físico y no tiene sentido hablar de su cardinalidad (a, b y c).",
  },
  {
    id: 414,
    categoria: "fisico",
    pregunta: "Un atributo polivalente en el modelo físico",
    opciones: [
      "a. Se convierte en tabla",
      "b. Se puede dejar como un 'registro de registros' en la tabla que lo contiene",
      "c. Se convierte en atributo simple",
      "d. Se convierte en un atributo polivalente",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: al físico no llegan atributos polivalentes, se resolvieron antes, en el pasaje del conceptual al lógico. No hay nada que convertir (a, c y d) ni que dejar (b).",
  },
  {
    id: 416,
    categoria: "fisico",
    pregunta: "Una jerarquía en el modelo físico",
    opciones: [
      "a. Puede tener cobertura parcial, superpuesta",
      "b. Puede tener cobertura parcial, exclusiva",
      "c. Puede tener cobertura total, superpuesta",
      "d. Puede tener cobertura total, exclusiva",
      "e. Todas las anteriores son válidas",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: las jerarquías se eliminan al pasar del conceptual al lógico, así que en el modelo físico no existen ni tienen cobertura (a, b, c y d).",
  },
  {
    id: 417,
    categoria: "fisico",
    pregunta:
      "Una jerarquía parcial superpuesta, donde el padre tiene tres hijos, cuando se convierte al modelo físico",
    opciones: [
      "a. Puede quedar solo el padre",
      "b. Puede quedar solo los hijos",
      "c. Puede quedar todo con relaciones 'es un'",
      "d. Todas son correctas",
      "e. Algunas son correctas",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: la jerarquía se resuelve al pasar del conceptual al lógico. En el pasaje del lógico al físico ya no hay jerarquía que convertir, así que a, b y c no aplican.",
  },
  {
    id: 419,
    categoria: "fisico",
    pregunta:
      "Un identificador del modelo lógico, cuando se pasa al modelo físico puede ser",
    opciones: [
      "a. Clave primaria",
      "b. Clave candidata",
      "c. Clave secundaria",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Son correctas a y b: será la clave primaria o quedará como clave candidata. No puede ser secundaria (c), porque esas admiten valores repetidos.",
  },
  {
    id: 420,
    categoria: "fisico",
    pregunta: "Un identificador del esquema conceptual",
    opciones: [
      "a. Puede ser clave candidata en el esquema lógico",
      "b. Puede ser clave candidata en el esquema físico",
      "c. Puede ser clave primaria en el esquema lógico",
      "d. Puede ser clave primaria en el esquema físico",
      "e. Todas las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Pregunta discutida: a y c son falsas, porque en el esquema lógico no hay claves, y b y d serían verdaderas, pero no hay una opción 'algunas'.\n\nPor descarte los alumnos responden 'ninguna'; no hay corrección oficial.",
    dudosa: true,
  },
  {
    id: 421,
    categoria: "fisico",
    pregunta: "Una clave primaria en el modelo físico",
    opciones: [
      "a. Fue identificador en el modelo lógico",
      "b. Fue identificador en el modelo conceptual",
      "c. Fue clave candidata cuando se generó la tabla",
      "d. Identifica un único registro de la tabla",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 3,
    explicacion:
      "Solo la d: una clave primaria siempre identifica un único registro. La a, la b y la c fallan por los autoincrementales, que se agregan en el físico: no fueron identificadores ni claves candidatas (ver #426 y #427).\n\nUna recopilación de alumnos marca 'todas', suponiendo que la clave primaria siempre sale de un identificador.",
    dudosa: true,
  },
  {
    id: 422,
    categoria: "fisico",
    pregunta: "Una clave candidata en el modelo físico",
    opciones: [
      "a. Fue identificador en el modelo lógico",
      "b. Fue identificador en el modelo conceptual",
      "c. Puede estar formada por dos o más atributos",
      "d. Identifica un único registro de la tabla",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Todas: las claves candidatas provienen de los identificadores de la entidad (a y b), pueden ser compuestas (c) y sus valores no se repiten, por lo que identifican un único registro (d).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 423,
    categoria: "fisico",
    pregunta: "Una clave secundaria en el modelo físico",
    opciones: [
      "a. Fue identificador en el modelo lógico",
      "b. Fue identificador en el modelo conceptual",
      "c. Fue clave candidata cuando se generó una tabla",
      "d. Identifica un único registro en una de las tablas donde aparece",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 6,
    explicacion:
      "Ninguna: una clave secundaria admite valores repetidos, así que no proviene de un identificador (a y b), no fue clave candidata (c) ni identifica una única tupla (d).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 424,
    categoria: "fisico",
    pregunta: "Una clave foránea en el modelo físico",
    opciones: [
      "a. Fue identificador en el modelo lógico",
      "b. Fue identificador en el modelo conceptual",
      "c. Fue clave candidata cuando se generó una tabla",
      "d. Identifica un único registro en una de las tablas donde aparece",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Las cuatro: la pregunta trata a la clave foránea como el mismo atributo que la clave primaria que referencia, que fue identificador (a y b), fue candidata (c) e identifica un único registro en su tabla (d).\n\nSegún la clave de una recopilación de alumnos. Discutible: la foránea es otro atributo, que referencia a la primaria, así que nunca fue identificador ni candidata.",
    dudosa: true,
  },
  {
    id: 425,
    categoria: "fisico",
    pregunta: "Una clave primaria de una tabla en el modelo físico",
    opciones: [
      "a. Debe ser autoincremental",
      "b. No debe ser autoincremental",
      "c. Debe ser un identificador del modelo conceptual o lógico",
      "d. Puede ser un atributo simple no obligatorio",
      "e. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Ninguna: puede ser autoincremental o no, nada es obligatorio (a y b). Puede ser un autoincremental que no fue identificador antes (c), y nunca un atributo opcional (d).",
  },
  {
    id: 426,
    categoria: "fisico",
    pregunta: "Una clave primaria de una tabla",
    opciones: [
      "a. Puede ser un identificador del modelo lógico",
      "b. Puede ser un autoincremental que se define sobre el modelo físico",
      "c. Puede ser una clave foránea",
      "d. Todas son correctas",
      "e. Algunas de las anteriores son correctas",
      "f. Ninguna opción es correcta",
    ],
    correcta: 4,
    explicacion:
      "Valen a y b: la clave primaria puede ser un identificador del lógico o un autoincremental agregado en el físico. La c no se toma como válida, aunque es posible usar claves foráneas como claves primarias.\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 427,
    categoria: "fisico",
    pregunta: "Una clave primaria en el esquema físico de una BD",
    opciones: [
      "a. Puede haber sido clave candidata",
      "b. No ha sido clave candidata",
      "c. Ha sido identificador en el esquema lógico",
      "d. No ha sido identificador en el esquema conceptual",
      "e. Ninguna de las anteriores",
    ],
    correcta: 0,
    explicacion:
      "Puede haber sido candidata (a): la clave primaria se elige entre los identificadores o es un autoincremental agregado en el físico. En el primer caso fue candidata y en el segundo no, por eso vale el 'puede' y falla la b. La c falla por los autoincrementales, que no fueron identificadores en el lógico, y la d porque, si se eligió un identificador, sí lo fue en el conceptual.\n\nSin corrección oficial: un apunte de alumnos duda entre la c y la e. La a sigue a Bertone-Thomas (cap. 12, selección de claves) y es coherente con la #424, donde la clave de la tabla referenciada 'fue clave candidata'.",
    dudosa: true,
  },
  {
    id: 428,
    categoria: "fisico",
    pregunta:
      "Sobre las claves primarias, ¿cuál de las siguientes afirmaciones es correcta?",
    opciones: [
      "a. Pueden tener valores NULL",
      "b. Deben ser únicas y no pueden ser NULL",
      "c. Se pueden duplicar",
      "d. Son opcionales",
      "e. Ninguna de las anteriores",
    ],
    correcta: 1,
    explicacion:
      "La clave primaria identifica unívocamente cada tupla: debe ser única y no nula (b). Por eso no admite nulos (a) ni duplicados (c), y no es opcional (d).",
  },
  {
    id: 429,
    categoria: "fisico",
    pregunta: "Una clave candidata",
    opciones: [
      "a. Puede transformarse en clave primaria",
      "b. Debe transformarse en clave primaria",
      "c. Puede no ser identificador en el esquema físico",
      "d. Puede no ser identificador en el esquema lógico",
    ],
    correcta: 0,
    explicacion:
      "De las claves candidatas se elige una como primaria (a); las demás quedan como candidatas, así que no 'debe' serlo (b). Las opciones c y d mezclan modelos: en el físico no hay identificadores y en el lógico no hay claves.",
  },
  {
    id: 430,
    categoria: "fisico",
    pregunta: "Una clave candidata:",
    opciones: [
      "a. Se repite",
      "b. Se puede repetir",
      "c. Debe repetirse",
      "d. Se puede no repetir",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 6,
    explicacion:
      "Ninguna: una clave candidata nunca se repite (a, b y c). La d falla por el 'puede': no repetirse no es una posibilidad sino una obligación.",
  },
  {
    id: 432,
    categoria: "fisico",
    pregunta: "Una clave candidata del modelo físico:",
    opciones: [
      "a. Es un atributo o conjunto de atributos que juntos se pueden repetir dentro de la misma tabla",
      "b. Es un atributo o conjunto de atributos que juntos conforman un atributo opcional",
      "c. No puede estar conformada por más de un atributo",
      "d. Puede estar conformada por más de un atributo opcional",
      "e. Puede estar conformada por más de un atributo monovalente obligatorio",
      "f. Hay más de una opción válida",
      "g. Todas las opciones anteriores son válidas",
      "h. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 4,
    explicacion:
      "Una clave candidata puede ser compuesta (c), pero sus atributos deben ser obligatorios (b y d) y la combinación no puede repetirse (a). Queda la e: varios atributos monovalentes obligatorios.",
  },
  {
    id: 433,
    categoria: "fisico",
    pregunta: "Una clave secundaria en el modelo físico",
    opciones: [
      "a. Fue identificador en el modelo conceptual",
      "b. Fue clave candidata en el modelo conceptual",
      "c. Puede ser una clave foránea",
      "d. Es una clave foránea",
    ],
    correcta: 2,
    explicacion:
      "Una clave foránea admite repetidos, así que puede ser clave secundaria (c); pero no toda secundaria es foránea (d), por ejemplo un apellido usado para búsquedas. Al admitir repetidos no fue identificador (a), y en el conceptual no hay claves candidatas (b).",
  },
  {
    id: 434,
    categoria: "fisico",
    pregunta: "Una clave foránea",
    opciones: [
      "a. Es necesariamente una clave primaria en la tabla donde aparece",
      "b. Es necesariamente una clave candidata en la tabla donde aparece",
      "c. Es necesariamente una clave secundaria en la tabla donde aparece",
      "d. Depende de la entidad que la origina",
    ],
    correcta: 2,
    explicacion:
      "La clave foránea admite valores repetidos en la tabla donde aparece, por eso se la toma como secundaria (c) y no como primaria (a) o candidata (b). Ojo: en finales recientes la cátedra acepta que una clave foránea sea también primaria o candidata en la misma tabla.\n\nRespuesta de las guías viejas.",
    dudosa: true,
  },
  {
    id: 435,
    categoria: "fisico",
    pregunta: "Una clave foránea",
    opciones: [
      "a. Debe ser una clave secundaria",
      "b. Debe ser una clave candidata o unívoca",
      "c. Puede ser una clave unívoca",
      "d. Debe tener atributos no nulos",
    ],
    correcta: 2,
    explicacion:
      "Una clave foránea puede ser unívoca, por ejemplo en una relación uno a uno (c). Nada es obligatorio: puede repetirse o no (a y b) y puede aceptar nulos (d).",
  },
  {
    id: 436,
    categoria: "fisico",
    pregunta: "Una clave foránea",
    opciones: [
      "a. Debe ser una clave secundaria",
      "b. Debe ser una clave candidata",
      "c. Puede ser una clave secundaria",
      "d. Puede ser una clave candidata",
      "e. Algunas son correctas",
      "f. No tengo datos suficientes para contestar",
    ],
    correcta: 4,
    explicacion:
      "Son correctas c y d: según la relación que la origina, la clave foránea puede repetirse (secundaria) o ser unívoca (candidata). Ninguna de las dos cosas es obligatoria (a y b).",
  },
  {
    id: 437,
    categoria: "fisico",
    pregunta: "Una clave foránea en el modelo físico:",
    opciones: [
      "a. No puede ser opcional",
      "b. No acepta valores repetidos",
      "c. Puede ser clave primaria y foránea al mismo tiempo y en la misma tabla",
      "d. Hay más de una opción válida",
      "e. Todas las opciones anteriores son válidas",
      "f. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 2,
    explicacion:
      "Una clave foránea puede ser a la vez clave primaria de su tabla (c), como en la tabla de un hijo de una jerarquía o en la de una relación. También puede ser opcional (a) y repetirse (b).\n\nSin corrección oficial. En un final de marzo 2023 un alumno marcó 'ninguna'. La c es coherente con la variante de esta pregunta en la que 'No es clave primaria en ninguna tabla' se da por falsa.",
    dudosa: true,
  },
  {
    id: 438,
    categoria: "fisico",
    pregunta: "Una clave foránea en una tabla del modelo físico:",
    opciones: [
      "a. No puede ser opcional",
      "b. No acepta valores repetidos",
      "c. No es clave primaria en ninguna tabla del modelo físico",
      "d. Hay más de una opción válida",
      "e. Todas las opciones anteriores son válidas",
      "f. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: puede ser opcional (a), puede repetirse (b) y siempre referencia a la clave primaria de alguna tabla (c).",
  },
  {
    id: 439,
    categoria: "fisico",
    pregunta: "Una clave foránea en el modelo físico:",
    opciones: [
      "a. No puede ser opcional",
      "b. No acepta valores repetidos",
      "c. Puede ser clave candidata y foránea al mismo tiempo y en la misma tabla",
      "d. Puede ser opcional",
      "e. Hay más de una opción válida",
      "f. Todas las opciones anteriores son válidas",
      "g. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 4,
    explicacion:
      "Son válidas c y d: puede ser candidata en la misma tabla, como en una relación uno a uno, y puede aceptar nulos. Por eso falla la a, y también la b: puede repetirse.\n\nConfirmado en un final corregido.",
  },
  {
    id: 440,
    categoria: "fisico",
    pregunta: "Una clave foránea en una tabla del modelo físico:",
    opciones: [
      "a. No puede ser opcional",
      "b. No acepta valores repetidos en la tabla donde es foránea",
      "c. Debe ser clave primaria en alguna tabla del modelo físico",
      "d. Nunca puede ser clave primaria en la misma tabla donde es clave foránea",
      "e. Hay más de una opción válida",
      "f. Todas las opciones anteriores son válidas",
      "g. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 2,
    explicacion:
      "Una clave foránea siempre referencia a la clave primaria de alguna tabla (c). Puede ser opcional (a), repetirse (b) y hasta ser clave primaria en su propia tabla (d).",
  },
  {
    id: 443,
    categoria: "fisico",
    pregunta: "¿Qué significa una clave foránea?",
    opciones: [
      "a. Que puede tener valores duplicados en la misma tabla",
      "b. Que debe hacer referencia a una clave primaria en otra tabla",
      "c. Que sirve para establecer una relación entre tablas",
      "d. Que siempre tiene valores NULL",
    ],
    correcta: 2,
    explicacion:
      "La clave foránea es el mecanismo con el que se vinculan las tablas (c). La b falla porque puede referenciar a la misma tabla (relación recursiva); puede tener duplicados, pero eso no es lo que la define (a), y no siempre es NULL (d).\n\nRespuesta de un teórico corregido.",
  },
  {
    id: 444,
    categoria: "fisico",
    pregunta: "Una relación del modelo lógico cuando se pasa al físico",
    opciones: [
      "a. Siempre se convierte en tabla",
      "b. En algún caso puede no convertirse en tabla",
      "c. No se convierte en tabla",
      "d. Todas son correctas",
      "e. Algunas son correctas",
      "f. Ninguna es correcta",
    ],
    correcta: 1,
    explicacion:
      "Depende de la cardinalidad (b): las muchos a muchos se convierten en tabla, pero una uno a muchos obligatoria del lado de uno se resuelve con una clave foránea. Por eso no vale 'siempre' (a) ni 'no se convierte' (c).",
  },
  {
    id: 445,
    categoria: "fisico",
    pregunta: "Una relación Uno a Muchos",
    opciones: [
      "a. Debe tener atributos que describan algún concepto",
      "b. Es conveniente que tenga atributos que describan algún concepto",
      "c. Siempre se convierte en tabla cuando se la pasa al modelo físico",
      "d. Todas las anteriores son incorrectas",
    ],
    correcta: 3,
    explicacion:
      "Todas son incorrectas: los atributos no son necesarios (a) ni convenientes (b), y solo se genera tabla cuando la participación es opcional del lado de uno (c); en el resto, la clave primaria del lado uno pasa como foránea al lado muchos.",
  },
  {
    id: 446,
    categoria: "fisico",
    pregunta: "Las relaciones muchos a muchos",
    opciones: [
      "a. Deben tener atributos que describan algún concepto",
      "b. Pueden tener atributos que describan algún concepto",
      "c. Siempre se convierten en tabla cuando se las pasa al modelo físico",
      "d. Hay más de una respuesta correcta",
    ],
    correcta: 3,
    explicacion:
      "Son correctas b y c: los atributos son opcionales, y una relación muchos a muchos siempre genera una tabla en el físico. La a falla por el 'deben'.",
  },
  {
    id: 447,
    categoria: "fisico",
    pregunta:
      "Una relación muchos a muchos con cobertura parcial de un lado y total del otro lado del modelo lógico, cuando se pasa al modelo físico",
    opciones: [
      "a. Siempre se convierte en tabla",
      "b. Nunca se convierte en tabla",
      "c. Depende del DBA de la BD convertirla o no en tabla",
      "d. Se convierte en tabla en función de lo que decida el diseñador",
    ],
    correcta: 0,
    explicacion:
      "Toda relación muchos a muchos se convierte en tabla (a), sin importar si la participación es total o parcial. No queda a criterio del DBA (c) ni del diseñador (d).",
  },
  {
    id: 448,
    categoria: "fisico",
    pregunta:
      "Una relación uno a muchos con cobertura total del lado de uno y parcial del lado de muchos del modelo lógico, cuando se pasa al modelo físico",
    opciones: [
      "a. Siempre se convierte en tabla",
      "b. Nunca se convierte en tabla",
      "c. Depende del DBA de la BD convertirla o no en tabla",
      "d. Se convierte en tabla en función de lo que decida el diseñador",
    ],
    correcta: 1,
    explicacion:
      "Al ser obligatoria del lado de uno, la clave foránea en la tabla del lado muchos nunca queda nula: no hace falta una tabla (b). No hay nada que decidir (c y d).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 449,
    categoria: "fisico",
    pregunta:
      "Una relación uno a muchos con cobertura parcial del lado de uno y total del otro lado del modelo lógico, cuando se pasa al modelo físico",
    opciones: [
      "a. Siempre se convierte en tabla",
      "b. Nunca se convierte en tabla",
      "c. Depende del DBA de la BD convertirla o no en tabla",
      "d. Se convierte en tabla en función de lo que decida el diseñador",
      "e. Algunas son correctas",
    ],
    correcta: 4,
    explicacion:
      "Con participación opcional del lado de uno hay una decisión que tomar: generar una tabla para la relación o dejar una clave foránea que admita nulos. Por eso no vale 'siempre' (a) ni 'nunca' (b).\n\nRespuesta de la clave del compilado, que no aclara cuáles opciones da por válidas.",
  },
  {
    id: 450,
    categoria: "fisico",
    pregunta:
      "Suponga que las tablas A y B están relacionadas por una relación R con cardinalidad (1,1) sobre A y (1,N) sobre B:",
    opciones: [
      "a. La relación se convierte en tabla",
      "b. La relación no se convierte en tabla",
      "c. La relación no se convierte en tabla y se genera integridad referencial",
      "d. La relación no se convierte en tabla y aparece una clave foránea",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Son correctas b y d: es una relación uno a muchos obligatoria, que se resuelve con una clave foránea y no con una tabla (a). La c falla porque la integridad referencial no aparece sola: hay que definirla.",
  },
  {
    id: 451,
    categoria: "fisico",
    pregunta:
      "Una relación uno a uno obligatoria, cuando se pasa del modelo lógico al físico",
    opciones: [
      "a. Siempre se convierte en tabla",
      "b. Algunas veces se convierte en tabla",
      "c. Nunca se convierte en tabla",
      "d. Hay que analizar la situación puntual para poder responder",
    ],
    correcta: 2,
    explicacion:
      "Al ser obligatoria no puede haber claves foráneas nulas, por lo que se resuelve con una clave foránea o uniendo las tablas, nunca con una tabla propia (c). No es 'siempre' (a), 'algunas veces' (b) ni depende del caso (d).",
  },
  {
    id: 452,
    categoria: "fisico",
    pregunta:
      "Una relación ternaria entre las entidades A, B y C de modo que A tiene cardinalidad (0,N), B (1,N) y C (1,1). Cuando se pasa la relación al modelo físico",
    opciones: [
      "a. Se convierte en tabla",
      "b. Puede convertirse en tabla",
      "c. No se convierte en tabla",
      "d. Depende de la decisión que tome el diseñador",
      "e. Depende de la decisión que tome el DBA",
    ],
    correcta: 0,
    explicacion:
      "Las relaciones ternarias siempre se convierten en tabla (a), sin importar las cardinalidades. No es una posibilidad (b) ni una decisión del diseñador o del DBA (d y e).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 453,
    categoria: "fisico",
    pregunta:
      "Una relación recursiva definida sobre la entidad A con la siguiente cardinalidad: de un lado es (0, N) y del otro es (1, N). Cuando se pasa la relación al modelo físico",
    opciones: [
      "a. Se convierte en tabla",
      "b. Puede convertirse en tabla",
      "c. No se convierte en tabla",
      "d. Depende de la decisión que tome el diseñador",
      "e. Hay más de una respuesta correcta",
    ],
    correcta: 0,
    explicacion:
      "Es una relación muchos a muchos (máxima N de ambos lados), y esas siempre se convierten en tabla aunque sean recursivas (a). No es opcional (b) ni depende del diseñador (d).",
  },
  {
    id: 454,
    categoria: "fisico",
    pregunta:
      "Una relación recursiva definida sobre la entidad A con la siguiente cardinalidad: de un lado es (1,1) y del otro es (0, N). Cuando se pasa la relación al modelo físico",
    opciones: [
      "a. Se convierte en tabla",
      "b. Puede convertirse en tabla",
      "c. No se convierte en tabla",
      "d. Depende de la decisión que tome el diseñador",
      "e. Depende de la decisión que tome el DBA",
    ],
    correcta: 2,
    explicacion:
      "Es uno a muchos con participación obligatoria del lado de uno: se resuelve con una clave foránea en la misma tabla, que nunca queda nula (c). No hay tabla (a y b) ni decisión que tomar (d y e).",
  },
  {
    id: 456,
    categoria: "fisico",
    pregunta: "La integridad referencial entre dos tablas",
    opciones: [
      "a. Controla el comportamiento de las tuplas de ambas tablas",
      "b. Borra en cascada los elementos de una tabla cuando se borra un elemento de la otra",
      "c. Bloquea el borrado de elementos de una tabla por estar relacionados con elementos de otra tabla",
      "d. Permite definir que una BD está normalizada",
    ],
    correcta: 0,
    explicacion:
      "La integridad referencial define qué pasa con las tuplas relacionadas ante un borrado o una modificación (a). La cascada (b) y la restricción de borrado (c) son solo dos de los comportamientos posibles, y no tiene que ver con la normalización (d).",
  },
  {
    id: 458,
    categoria: "fisico",
    pregunta: "El concepto de integridad referencial",
    opciones: [
      "a. Utiliza el concepto de clave foránea para su definición",
      "b. Permite definir una operación en cascada en caso de borrado o modificación",
      "c. Permite definir el concepto de restricción de borrado para la clave primaria",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna es correcta",
    ],
    correcta: 3,
    explicacion:
      "Todas: la integridad referencial se define sobre una clave foránea (a) y permite elegir el comportamiento ante borrados o modificaciones, como la cascada (b) o la restricción de borrado (c).",
  },
  {
    id: 459,
    categoria: "fisico",
    pregunta:
      "¿Cuál de las siguientes afirmaciones es cierta acerca de la integridad referencial en una base de datos relacional?",
    opciones: [
      "a. La integridad referencial garantiza que cada registro en una tabla tenga un valor único en su clave primaria",
      "b. La integridad referencial asegura que los valores en una tabla sean válidos en referencia a otra tabla",
      "c. La integridad referencial solo se aplica a las tablas que tienen una clave foránea",
      "d. La integridad referencial no es necesaria en una base de datos relacional",
      "e. Todas las opciones anteriores son verdaderas",
      "f. Algunas de las opciones anteriores son verdaderas",
      "g. Ninguna de las opciones anteriores es verdadera",
    ],
    correcta: 1,
    explicacion:
      "La integridad referencial asegura que el valor de una clave foránea exista como clave primaria en la tabla referenciada (b). La unicidad de la clave primaria es otra restricción, la de clave (a), y la d es directamente falsa.\n\nEn un final de mayo 2023 la cátedra marcó mal 'Algunas'. La recopilación de alumnos marca la b; en otro final un alumno marcó 'ninguna', sin corrección.",
  },
  {
    id: 460,
    categoria: "fisico",
    pregunta:
      "¿Qué propiedad garantiza que una clave foránea coincida con una clave primaria en otra tabla?",
    opciones: [
      "a. Integridad referencial",
      "b. Redundancia",
      "c. Aislamiento",
      "d. Consistencia",
      "e. Ninguna de las anteriores",
    ],
    correcta: 0,
    explicacion:
      "Es la definición de integridad referencial (a): todo valor de la clave foránea debe existir como clave primaria en la tabla referenciada. Aislamiento y consistencia (c y d) son propiedades de las transacciones.",
  },

  // NORMALIZACIÓN
  {
    id: 501,
    categoria: "normalizacion",
    pregunta:
      "¿Cuál de las siguientes afirmaciones es cierta acerca de la normalización de base de datos?",
    opciones: [
      "a. La normalización es el proceso de agregar redundancia a una base de datos para mejorar la eficiencia en las consultas",
      "b. La normalización es el proceso de eliminar la redundancia en una base de datos para evitar problemas de inconsistencia de datos",
      "c. La normalización es el proceso de crear copias de seguridad de una base de datos para protegerla de pérdidas de datos",
      "d. La normalización es el proceso de cifrar los datos en una base de datos para proteger su confidencialidad",
      "e. Todas las anteriores son verdaderas",
      "f. Algunas de las opciones anteriores son verdaderas",
      "g. Ninguna de las opciones anteriores es verdadera",
    ],
    correcta: 1,
    explicacion:
      "Normalizar es descomponer las tablas para eliminar redundancia y, con ella, las anomalías de inserción, borrado y actualización (b). La a dice lo contrario, y las copias de seguridad (c) y el cifrado (d) no tienen nada que ver.",
  },
  {
    id: 502,
    categoria: "normalizacion",
    pregunta: "¿Qué asegura la normalización en bases de datos?",
    opciones: [
      "a. Reducción de redundancia",
      "b. Reducción de redundancia y mejora en la integridad de los datos",
      "c. Optimización de consultas",
      "d. Eliminación de claves primarias",
      "e. Ninguna de las anteriores",
    ],
    correcta: 1,
    explicacion:
      "La normalización reduce la redundancia y, al evitar anomalías de actualización, mejora la integridad (b); la a es cierta pero incompleta. No optimiza consultas, de hecho suele agregar productos (c), ni elimina claves primarias (d).\n\nRespuesta de un teórico corregido.",
  },
  {
    id: 503,
    categoria: "normalizacion",
    pregunta:
      "Si se diseña una BD siguiendo el esquema propuesto en DBD: 1. generar el modelo conceptual, 2. generar el modelo lógico y 3. generar el modelo físico. La BD resultante estará probablemente en:",
    opciones: [
      "a. 1FN",
      "b. 3FN",
      "c. 4FN",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Valen a y b: siguiendo el proceso de diseño se llega normalmente a 1FN y 3FN (o BCNF), pero nada asegura la 4FN (c).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 504,
    categoria: "normalizacion",
    pregunta: "Una dependencia parcial",
    opciones: [
      "a. Se da entre un par de atributos que no son claves unívocas",
      "b. Se da entre un par de atributos siendo ambos claves unívocas",
      "c. Se da entre dos atributos, el determinante no es clave unívoca y el determinado es parte de una clave unívoca",
      "d. Se da entre un par de atributos siendo el determinante solamente clave unívoca",
      "e. Se da entre un par de atributos siendo el determinante parte de clave unívoca y el determinado un atributo no clave",
    ],
    correcta: 4,
    explicacion:
      "En una dependencia parcial, un atributo no clave depende de una parte de la clave y no de la clave completa (e). La a describe una transitiva, la c una de Boyce-Codd, y en la b y la d el determinante es una clave completa.",
  },
  {
    id: 505,
    categoria: "normalizacion",
    pregunta: "Una dependencia transitiva",
    opciones: [
      "a. Se da entre un par de atributos que no son claves unívocas",
      "b. Se da entre un par de atributos siendo ambos claves unívocas",
      "c. Se da entre dos atributos, el determinante no es clave unívoca y el determinado es parte de una clave unívoca",
      "d. Se da entre un par de atributos siendo el determinante solamente clave unívoca",
      "e. Se da entre un par de atributos siendo el determinante parte de clave unívoca y el determinado un atributo no clave",
    ],
    correcta: 0,
    explicacion:
      "En una dependencia transitiva, un atributo no clave depende de otro atributo no clave (a). La c describe una dependencia de Boyce-Codd y la e, una parcial.",
  },
  {
    id: 506,
    categoria: "normalizacion",
    pregunta: "Una dependencia parcial",
    opciones: [
      "a. Es una dependencia funcional completa",
      "b. Es una dependencia funcional",
      "c. Puede ser una dependencia transitiva",
      "d. Todas las anteriores son correctas",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 1,
    explicacion:
      "Una dependencia parcial es un tipo de dependencia funcional (b). No es completa, justamente porque depende de solo una parte de la clave (a), ni transitiva (c).",
  },
  {
    id: 507,
    categoria: "normalizacion",
    pregunta:
      "Un esquema físico que se encuentra en segunda forma normal, para estar en tercera forma normal necesita:",
    opciones: [
      "a. Que no haya dependencias de Boyce Codd",
      "b. Que no haya dependencias multivaluadas",
      "c. Que no haya dependencias transitivas",
      "d. Ninguna de las anteriores",
    ],
    correcta: 2,
    explicacion:
      "Para pasar de 2FN a 3FN hay que eliminar las dependencias transitivas (c). Las de Boyce-Codd (a) se tratan en BCNF y las multivaluadas (b), en 4FN.",
  },
  {
    id: 510,
    categoria: "normalizacion",
    pregunta: "Un esquema físico que no tiene dependencias parciales está en:",
    opciones: [
      "a. 1FN",
      "b. 2FN",
      "c. 3FN",
      "d. BCNF",
      "e. 4FN",
      "f. 5FN",
      "g. Todas las anteriores",
      "h. Algunas de las anteriores",
      "i. Ninguna de las anteriores",
    ],
    correcta: 8,
    explicacion:
      "Ninguna: no tener dependencias parciales no alcanza para afirmar ninguna forma normal. Para la 2FN (b) también hay que estar en 1FN (a), y eso no está dicho; las siguientes (c, d, e y f) piden todavía más.",
  },
  {
    id: 511,
    categoria: "normalizacion",
    pregunta:
      "Un esquema físico que no tiene dependencias transitivas está en:",
    opciones: [
      "a. 1FN",
      "b. 2FN",
      "c. 3FN",
      "d. BCNF",
      "e. 4FN",
      "f. 5FN",
      "g. Todas las anteriores",
      "h. Algunas de las anteriores",
      "i. Ninguna de las anteriores",
    ],
    correcta: 8,
    explicacion:
      "Ninguna: la ausencia de transitivas por sí sola no garantiza nada. La 3FN (c) exige además estar en 2FN y en 1FN (a y b), y eso no está dicho.\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 512,
    categoria: "normalizacion",
    pregunta: "Una tabla que no tiene dependencias funcionales transitivas",
    opciones: [
      "a. Puede estar en primera forma normal",
      "b. Puede estar en segunda forma normal",
      "c. Puede estar en tercera forma normal",
      "d. Puede estar en BCNF",
      "e. Puede estar en cuarta forma normal",
      "f. Todas las anteriores",
      "g. Algunas de las anteriores",
      "h. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Todas valen porque dicen 'puede': no tener transitivas no impide ni asegura ninguna forma normal (a, b, c, d y e).",
  },
  {
    id: 513,
    categoria: "normalizacion",
    pregunta: "Una tabla que no está en segunda forma normal",
    opciones: [
      "a. Puede estar en primera forma normal",
      "b. No puede estar en tercera forma normal",
      "c. Puede tener dependencias funcionales parciales",
      "d. No puede estar en BCNF",
      "e. Puede tener dependencias funcionales transitivas",
      "f. Todas las anteriores",
      "g. Algunas de las anteriores",
      "h. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Todas: las formas normales son acumulativas, así que sin 2FN no hay 3FN (b) ni BCNF (d), aunque sí puede haber 1FN (a). Y puede tener dependencias parciales (c) y transitivas (e).",
  },
  {
    id: 514,
    categoria: "normalizacion",
    pregunta: "Una tabla que no está en quinta forma normal",
    opciones: [
      "a. Puede estar en primera forma normal",
      "b. Puede estar en segunda forma normal",
      "c. Puede estar en tercera forma normal",
      "d. Puede estar en BCNF",
      "e. Puede tener dependencias funcionales parciales",
      "f. Todas las anteriores",
      "g. Algunas de las anteriores",
      "h. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Todas: no estar en 5FN no dice nada de las formas inferiores. Puede cumplir cualquiera de ellas (a, b, c y d) o ni siquiera la 2FN, y tener dependencias parciales (e).",
  },
  {
    id: 516,
    categoria: "normalizacion",
    pregunta: "Un modelo que está en 3FN:",
    opciones: [
      "a. Necesariamente está en 1 y 2FN",
      "b. Necesariamente no hay dependencias transitivas y está en BCNF",
      "c. Necesariamente solo hay dependencias multivaluadas triviales",
      "d. Todas las anteriores",
    ],
    correcta: 0,
    explicacion:
      "Las formas normales son acumulativas: 3FN implica 1FN y 2FN (a). No implica BCNF (b) ni 4FN, que es la que pide solo multivaluadas triviales (c).",
  },
  {
    id: 518,
    categoria: "normalizacion",
    pregunta: "Si una tabla se encuentra en BCNF",
    opciones: [
      "a. Puede estar en primera, segunda y tercera FN",
      "b. Está en primera, segunda y cuarta FN",
      "c. Puede estar en cuarta FN",
      "d. Tiene dependencias multivaluadas",
    ],
    correcta: 2,
    explicacion:
      "Estando en BCNF puede o no cumplir la 4FN (c), así que no se puede afirmar (b). La a falla por el 'puede': necesariamente está en 1FN, 2FN y 3FN. Tampoco se sabe si tiene multivaluadas (d).",
  },
  {
    id: 520,
    categoria: "normalizacion",
    pregunta: "Un modelo que está en 4FN:",
    opciones: [
      "a. Necesariamente está en 1 y 2FN",
      "b. Necesariamente está en 3FN y BCNF",
      "c. Si hay dependencias multivaluadas, son triviales",
      "d. Todas las anteriores",
    ],
    correcta: 3,
    explicacion:
      "Todas: la 4FN implica todas las formas anteriores (a y b) y exige que las únicas dependencias multivaluadas sean triviales (c).",
  },
  {
    id: 521,
    categoria: "normalizacion",
    pregunta: "Una dependencia multivaluada",
    opciones: [
      "a. Genera repetición innecesaria de información",
      "b. Puede generar repetición innecesaria de información",
      "c. Genera repetición de información si no es una dependencia multivaluada trivial",
      "d. Todas las anteriores son correctas",
      "e. Algunas de las anteriores son correctas",
      "f. Ninguna de las anteriores es correcta",
    ],
    correcta: 4,
    explicacion:
      "Son correctas b y c: solo las multivaluadas no triviales generan repetición. Por eso no es cierto que siempre la generen (a).",
  },
  {
    id: 522,
    categoria: "normalizacion",
    pregunta: "Una dependencia multivaluada trivial",
    opciones: [
      "a. Define un tipo de dependencia que no afecta la normalización de la tabla",
      "b. La tabla que contiene dependencias de este tipo se encuentra necesariamente en 4FN",
      "c. Es una condición suficiente para indicar que la tabla cumple las reglas de normalización",
      "d. Ninguna de las anteriores es correcta",
    ],
    correcta: 3,
    explicacion:
      "Tener multivaluadas triviales no asegura la 4FN, porque también hay que estar en BCNF (b), ni alcanza para decir que la tabla está normalizada (c). La dudosa es la a: una multivaluada trivial no genera repetición, pero la respuesta marcada no la da por válida.\n\nRespuesta marcada en la recopilación de un simulacro.",
    dudosa: true,
  },
  {
    id: 523,
    categoria: "normalizacion",
    pregunta:
      "Sea la siguiente tabla: ejemplo (atr1, atr2, atr3). Si se tienen las siguientes dependencias multivaluadas: (atr1, atr2) →→ atr3 y (atr1, atr3) →→ atr2. La tabla:",
    opciones: [
      "a. Puede estar en 4FN",
      "b. Está en 4FN",
      "c. Está en 4FN si estaba en BCNF",
      "d. Algunas de las anteriores",
      "e. No tengo datos suficientes para responder",
    ],
    correcta: 3,
    explicacion:
      "Son correctas a y c: las dos multivaluadas son triviales, porque abarcan todos los atributos, así que la tabla está en 4FN siempre que además esté en BCNF. Por eso no se puede afirmar sin más (b).",
  },
  {
    id: 524,
    categoria: "normalizacion",
    pregunta:
      "Dada la tabla ejemplo = (atr1, atr2, atr3, atr4, atr5), siendo atr1 CP y atr3 CC, si se definen las siguientes dependencias funcionales: atr1 → atr2, atr1 → atr3, atr1 → atr4, atr1 → atr5, atr3 → atr1, atr3 → atr2, atr3 → atr4 y atr3 → atr5. La tabla está en:",
    opciones: [
      "a. 1FN",
      "b. 2FN",
      "c. 3FN",
      "d. BCNF",
      "e. 4FN",
      "f. 5FN",
      "g. Todas las anteriores son correctas",
      "h. No tengo datos suficientes para responder",
    ],
    correcta: 6,
    explicacion:
      "Todas: todos los determinantes son claves (primaria o candidata), así que no hay dependencias parciales, transitivas ni de Boyce-Codd. Tampoco puede haber multivaluadas problemáticas aunque el enunciado no las nombre: atr1 solo ya identifica la tupla, así que a cada valor de atr1 le corresponde un único valor de cada atributo. La tabla cumple desde la 1FN hasta la 5FN (a a f).",
  },
  {
    id: 525,
    categoria: "normalizacion",
    pregunta:
      "Dada la tabla ejemplo = (atr1, atr2, atr3, atr4, atr5), siendo atr1 CP y atr3 CC, si se definen las siguientes dependencias funcionales: atr1 → atr2, atr1 → atr3, atr1 → atr4, atr1 → atr5, atr3 → atr1, atr3 → atr2, atr3 → atr4, atr3 → atr5 y atr2 → atr4. La tabla está en:",
    opciones: [
      "a. 1FN",
      "b. 2FN",
      "c. 3FN",
      "d. BCNF",
      "e. 4FN",
      "f. 5FN",
      "g. Todas las anteriores son correctas",
      "h. Algunas de las anteriores son correctas",
    ],
    correcta: 7,
    explicacion:
      "Valen a y b: atr2 → atr4 es una dependencia transitiva (entre atributos no clave), así que la tabla está en 1FN y 2FN, pero no en 3FN ni en las siguientes (c, d, e y f).",
  },

  // ÁLGEBRA RELACIONAL
  {
    id: 601,
    categoria: "algebra",
    pregunta: "El Álgebra relacional",
    opciones: [
      "a. Es un lenguaje de consultas teórico de BD relacional que define cómo hacer las operaciones de manipulación de datos",
      "b. Es un lenguaje de consultas teórico de BD entidad relación que define cómo hacer las operaciones de manipulación de datos",
      "c. Es un lenguaje de consultas teórico de BD relacional que define solamente el resultado esperado en la respuesta",
      "d. Es un lenguaje de consultas teórico de BD entidad relación que define solamente el resultado esperado en la respuesta",
    ],
    correcta: 0,
    explicacion:
      "El AR es un lenguaje procedural del modelo relacional: indica cómo obtener el resultado (a). No trabaja sobre el modelo entidad-relación (b y d) ni define solamente el resultado esperado (c y d).",
  },
  {
    id: 602,
    categoria: "algebra",
    pregunta: "El álgebra relacional",
    opciones: [
      "a. Es un lenguaje exclusivo del modelo relacional",
      "b. Es un lenguaje que permite definir solo qué datos se quieren obtener",
      "c. Es un lenguaje que se puede utilizar en el modelo jerárquico",
      "d. Es un lenguaje orientado a objetos",
    ],
    correcta: 0,
    explicacion:
      "El AR opera sobre relaciones (tablas), propias del modelo relacional (a); no se usa en el modelo jerárquico (c) ni es orientado a objetos (d). Además es procedural: no alcanza con decir qué datos se quieren (b).",
  },
  {
    id: 603,
    categoria: "algebra",
    pregunta: "Una consulta en álgebra relacional",
    opciones: [
      "a. Debe utilizar al menos dos tablas",
      "b. Siempre devuelve un resultado",
      "c. Debe necesariamente tener proyección de datos",
      "d. Puede utilizar tablas inexistentes",
    ],
    correcta: 1,
    explicacion:
      "Toda operación del AR devuelve una tabla como resultado, aunque esté vacía (b). Puede usar una sola tabla (a), no está obligada a proyectar (c) y no puede usar tablas que no existen (d).",
  },
  {
    id: 604,
    categoria: "algebra",
    pregunta: "Cuando una consulta en AR contiene selección y productos",
    opciones: [
      "a. Conviene resolver las selecciones de manera individual",
      "b. Conviene resolver primero los productos",
      "c. Conviene resolver primero todas las selecciones en conjunto",
      "d. Da lo mismo el orden de resolución",
    ],
    correcta: 0,
    explicacion:
      "El libro (cap. 16, tabla 16.1) y la teoría 7.1 dicen que conviene separar las selecciones: aplicar cada una sobre su tabla antes del producto y, si hay varias condiciones, anidarlas en lugar de unirlas con AND (a). La c acierta en hacer las selecciones primero, pero 'en conjunto' es la forma menos eficiente. No conviene empezar por los productos (b) ni da lo mismo el orden (d).\n\nSin corrección oficial: el teórico 2022 circula sin respuestas y una recopilación de alumnos marca la c.",
    dudosa: true,
  },
  {
    id: 605,
    categoria: "algebra",
    pregunta:
      "El producto natural de dos tablas que contienen un y solo un atributo común (que se llama de la misma forma) y que no puede ser nulo",
    opciones: [
      "a. Puede ser más eficiente que la misma operación con producto cartesiano",
      "b. A veces es más eficiente que la misma operación con producto cartesiano",
      "c. Es más eficiente que la misma operación con producto cartesiano",
      "d. No hay datos suficientes para responder",
    ],
    correcta: 3,
    explicacion:
      "La eficiencia dependería de datos que el enunciado no da, como la cantidad de tuplas y de coincidencias (d); por eso no se podría afirmar a, b ni c.\n\nRespuesta marcada en la recopilación del teórico 2022, sin justificación oficial.",
    dudosa: true,
  },
  {
    id: 606,
    categoria: "algebra",
    pregunta: "La operación de proyección en Álgebra Relacional:",
    opciones: [
      "a. Es un operador binario",
      "b. Es un operador unitario",
      "c. Es equivalente a la cláusula 'Where' de SQL",
      "d. Es equivalente a la cláusula 'Order By' de SQL",
      "e. Puede proyectar elementos repetidos",
      "f. Hay más de una opción válida",
      "g. Todas las opciones anteriores son válidas",
      "h. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 1,
    explicacion:
      "La proyección opera sobre una sola tabla: es un operador unitario (b), no binario (a). Se corresponde con el SELECT, no con el WHERE (c) ni con el ORDER BY (d), y como el resultado es un conjunto no devuelve repetidos (e).\n\nConfirmado en un final corregido.",
  },
  {
    id: 609,
    categoria: "algebra",
    pregunta: "La operación de diferencia (-) en Álgebra Relacional:",
    opciones: [
      "a. Es un operador binario",
      "b. Es un operador unitario",
      "c. Es equivalente a la cláusula 'Where' de SQL",
      "d. Es equivalente a la cláusula 'Order By' de SQL",
      "e. Puede proyectar elementos repetidos",
      "f. Hay más de una opción válida",
      "g. Todas las opciones anteriores son válidas",
      "h. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 0,
    explicacion:
      "La diferencia opera sobre dos tablas unión compatibles: es un operador binario (a), no unitario (b). No tiene que ver con el WHERE (c) ni con el ORDER BY (d), y su resultado no tiene repetidos (e).",
  },
  {
    id: 610,
    categoria: "algebra",
    pregunta: "El producto cartesiano en Álgebra Relacional:",
    opciones: [
      "a. Es un operador unario",
      "b. No es un operador binario",
      "c. Es equivalente a la cláusula 'Where' de SQL",
      "d. Es equivalente a la cláusula 'Order By' de SQL",
      "e. Es equivalente a la cláusula 'From' de SQL",
      "f. Hay más de una opción válida",
      "g. Todas las opciones anteriores son válidas",
      "h. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 7,
    explicacion:
      "Ninguna: es un operador binario (a y b) y no equivale al WHERE (c) ni al ORDER BY (d). Tampoco al FROM (e): el FROM lista tablas, y solo si hay más de una se realiza un producto.\n\nEn un final corregido la cátedra marcó como incorrecta 'equivalente al From'.",
  },
  {
    id: 613,
    categoria: "algebra",
    pregunta: "Un producto cartesiano entre dos tablas",
    opciones: [
      "a. Siempre se puede aplicar, sean cuales fueran las tablas",
      "b. Si se hace entre dos tablas con un atributo común (FK, PK) requiere eliminar las tuplas espurias generadas para que la respuesta muestre un resultado coherente",
      "c. Es más costoso de hacer que un producto natural en términos de tiempo de ejecución de máquina",
      "d. Todas las anteriores",
      "e. Ninguna de las anteriores",
    ],
    correcta: 3,
    explicacion:
      "Todas: no exige nada a las tablas (a), combina todas las tuplas, por lo que hay que filtrar las que no se corresponden (b), y por eso es más costoso que el producto natural (c).",
  },
  {
    id: 614,
    categoria: "algebra",
    pregunta: "El operador Producto Natural del Álgebra Relacional",
    opciones: [
      "a. Permite relacionar dos tablas con un solo atributo en común",
      "b. Permite relacionar todas las tuplas de una tabla con todas las tuplas de otra tabla",
      "c. Permite realizar la operación matemática de Producto Cartesiano entre 2 conjuntos",
      "d. Permite relacionar 2 tablas sin atributos en común",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Todas, leyendo 'permite' como posibilidad: con un atributo en común funciona (a), y sin atributos en común el producto natural equivale al producto cartesiano, así que relaciona todas las tuplas con todas (b), realiza el producto cartesiano (c) y relaciona tablas sin atributos comunes (d).\n\nUna recopilación de alumnos marca 'ninguna' (dos veces), leyendo las opciones como descripción de para qué sirve el operador.",
    dudosa: true,
  },
  {
    id: 615,
    categoria: "algebra",
    pregunta: "El producto A |x| B requiere",
    opciones: [
      "a. Que ambas tablas tengan igual cantidad de atributos",
      "b. Que entre las dos tablas solo aparezca un atributo del mismo nombre",
      "c. Que entre las dos tablas haya un atributo común, que sea del mismo tipo",
      "d. Que haya en ambas tablas un atributo que se llame igual, aunque no sea del mismo tipo",
      "e. Que entre ambas tablas haya un atributo común, esto es, que se llame igual y sea del mismo tipo",
    ],
    correcta: 4,
    explicacion:
      "El producto natural reúne las tuplas por igualdad de los atributos comunes, que deben tener el mismo nombre y el mismo dominio (e). No alcanza con el tipo solo (c) ni con el nombre solo (d), pueden ser varios (b) y la cantidad de atributos no importa (a).",
  },
  {
    id: 617,
    categoria: "algebra",
    pregunta:
      "En álgebra relacional la expresión A |x| B da el mismo resultado que:",
    opciones: [
      "a. A x B",
      "b. A x B si entre las tablas A y B no hay atributo común",
      "c. B x A",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 1,
    explicacion:
      "Sin atributos comunes el producto natural equivale al cartesiano (b). Con atributos comunes no da lo mismo que A x B (a) ni que B x A (c).",
  },
  {
    id: 618,
    categoria: "algebra",
    pregunta:
      "En álgebra relacional la expresión A |x| B da el mismo resultado que:",
    opciones: [
      "a. A x B",
      "b. A x B si entre las tablas A y B no hay atributo común",
      "c. B |x| A",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 2,
    explicacion:
      "El producto natural es conmutativo, por eso vale la c. Por teoría la b también es cierta (sin atributos comunes equivale al cartesiano), y con eso la respuesta sería 'algunas'.\n\nEn dos finales corregidos la cátedra dio por correcta la c y marcó mal 'algunas', aunque otras guías marcan 'algunas'.",
    dudosa: true,
  },
  {
    id: 619,
    categoria: "algebra",
    pregunta: "Dado A |x| B",
    opciones: [
      "a. Es equivalente a A x B siempre que B y A tengan atributos en común",
      "b. Genera el mismo resultado que A x B",
      "c. Genera el mismo resultado que B x A",
      "d. Es equivalente a B x A siempre que B y A tengan el mismo esquema",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: el producto natural solo coincide con el cartesiano cuando las tablas no tienen atributos en común, justo lo contrario de lo que dicen la a y la d. Por eso tampoco vale afirmarlo en general (b y c).",
  },
  {
    id: 620,
    categoria: "algebra",
    pregunta: "En el Álgebra Relacional la expresión A U B:",
    opciones: [
      "a. Requiere que A y B contengan la misma cantidad de elementos",
      "b. Requiere que el esquema de B se encuentre contenido en el esquema de A",
      "c. Requiere que el esquema de A se encuentre contenido en el esquema de B",
      "d. Hay más de una opción válida",
      "e. Todas las opciones anteriores son válidas",
      "f. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: la unión requiere que A y B sean unión compatibles, es decir, misma cantidad de atributos con dominios compatibles. No importa la cantidad de tuplas (a) ni que un esquema contenga al otro (b y c).",
  },
  {
    id: 621,
    categoria: "algebra",
    pregunta: "En el Álgebra Relacional la expresión A – B:",
    opciones: [
      "a. Requiere que A y B contengan la misma cantidad de elementos",
      "b. Requiere que el esquema de B se encuentre contenido en el esquema de A",
      "c. Requiere que el esquema de A se encuentre contenido en el esquema de B",
      "d. Hay más de una opción válida",
      "e. Todas las opciones anteriores son válidas",
      "f. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: la diferencia solo exige que A y B sean unión compatibles (misma cantidad de atributos y mismos dominios). No importa la cantidad de elementos (a) ni que un esquema contenga al otro (b y c).\n\nConfirmado en un final corregido.",
  },
  {
    id: 624,
    categoria: "algebra",
    pregunta: "La operación unión entre dos tablas A y B",
    opciones: [
      "a. Es una operación binaria",
      "b. Requiere que las tablas A y B tengan la misma cantidad de atributos",
      "c. Requiere que el i-ésimo atributo de A tenga el mismo dominio que el i-ésimo atributo de B",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 3,
    explicacion:
      "Todas: la unión es binaria (a) y exige unión compatibilidad, es decir, igual cantidad de atributos (b) y el mismo dominio atributo a atributo (c).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 625,
    categoria: "algebra",
    pregunta: "La operación intersección entre dos tablas A y B",
    opciones: [
      "a. Es una operación binaria",
      "b. Requiere que las tablas A y B tengan la misma cantidad de atributos",
      "c. Requiere que el i-ésimo atributo de A tenga el mismo dominio que el i-ésimo atributo de B",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 3,
    explicacion:
      "Todas: como la unión y la diferencia, la intersección es binaria (a) y requiere tablas unión compatibles (b y c).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 626,
    categoria: "algebra",
    pregunta: "La operación diferencia entre dos tablas A y B",
    opciones: [
      "a. Es una operación binaria",
      "b. Requiere que las tablas A y B tengan la misma cantidad de atributos",
      "c. Requiere que el i-ésimo atributo de A tenga el mismo dominio que el i-ésimo atributo de B",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 3,
    explicacion:
      "Todas: la diferencia es binaria (a) y requiere que A y B sean unión compatibles: igual cantidad de atributos (b) y los mismos dominios (c).",
  },
  {
    id: 627,
    categoria: "algebra",
    pregunta: "La operación SELECT entre dos tablas A y B",
    opciones: [
      "a. Es una operación binaria",
      "b. Requiere que las tablas A y B tengan la misma cantidad de atributos",
      "c. Requiere que el i-ésimo atributo de A tenga el mismo dominio que el i-ésimo atributo de B",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: la selección es una operación unaria, se aplica a una sola tabla (a) y no exige nada sobre unión compatibilidad (b y c).",
  },
  {
    id: 628,
    categoria: "algebra",
    pregunta: "La operación de diferencia en álgebra relacional",
    opciones: [
      "a. Puede usarse para eliminar elementos de una tabla",
      "b. Debe generarse entre dos conjuntos (tablas) equivalentes, lo que se denomina unión compatible",
      "c. Puede hacerse entre conjuntos (tablas) que no tengan la misma cantidad de atributos, siempre y cuando sean unión compatibles",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores son válidas",
    ],
    correcta: 4,
    explicacion:
      "Son válidas a y b: la diferencia sirve para quitar elementos y exige tablas unión compatibles. La c se contradice: si son unión compatibles, tienen la misma cantidad de atributos.",
  },
  {
    id: 629,
    categoria: "algebra",
    pregunta:
      "En álgebra relacional la expresión B – (A – B) es equivalente a:",
    opciones: [
      "a. B U A",
      "b. (A – B) U (B – A)",
      "c. (B x A) U A",
      "d. A ∩ B",
      "e. A",
      "f. B – A",
      "g. Algunas de las anteriores",
      "h. Ninguna de las anteriores",
    ],
    correcta: 7,
    explicacion:
      "Ninguna: A – B no contiene ningún elemento de B, así que al restárselo a B no se quita nada. El resultado es B, que no figura entre las opciones.",
  },
  {
    id: 630,
    categoria: "algebra",
    pregunta:
      "En álgebra relacional la expresión A – (A – B) es equivalente a:",
    opciones: [
      "a. B U A",
      "b. A % B",
      "c. A ∩ B",
      "d. (B x A) U A",
      "e. Ninguna de las anteriores es correcta",
      "f. Hay más de una respuesta correcta",
    ],
    correcta: 2,
    explicacion:
      "A – B son los elementos de A que no están en B; al quitárselos a A quedan los que están en ambos, es decir, la intersección (c).",
  },
  {
    id: 633,
    categoria: "algebra",
    pregunta:
      "Suponga que tiene las tablas\nAlumnos = (idalumno, nombre, edad)\nMaterias = (idmateria, nombre, año)\nInscribe = (idalumno, idmateria)\nIndique cuál sentencia AR muestra al alumno con las materias en las que se inscribió (P proyección, S selección)",
    opciones: [
      "a. P nombre (alumnos) |x| P nombre (materias)",
      "b. P alumnos.nombre, materias.nombre (alumnos |x| materias)",
      "c. P nombre (alumnos) |x| P nombre (materias) |x| inscribe",
      "d. P nombre (alumnos |x| materias |x| inscribe)",
      "e. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Ninguna: Alumnos y Materias comparten el atributo 'nombre', así que el producto natural entre ellas iguala nombres de alumnos con nombres de materias (a, b y d). La c proyecta antes de reunir y pierde los id que vinculan con inscribe.",
  },
  {
    id: 634,
    categoria: "algebra",
    pregunta:
      "Suponga que tiene las tablas\nAlumnos = (idalumno, nombre, edad)\nMaterias = (idmateria, nombre, año)\nInscribe = (idalumno, idmateria, nota)\nIndique cuál sentencia AR muestra al alumno con las materias que aprobó (P proyección, S selección)",
    opciones: [
      "a. P alumnos.nombre (S nota >= 4 (alumnos |x| inscripciones |x| materias))",
      "b. P nombre (S nota >= 4 (alumnos |x| inscripciones |x| materias))",
      "c. P alumnos.nombre (S nota >= 4 (alumnos |x| inscripciones))",
      "d. P alumnos.nombre, materias.nombre (S nota >= 4 (alumnos |x| inscripciones |x| materias))",
      "e. Ninguna de las anteriores lo responde",
    ],
    correcta: 4,
    explicacion:
      "Ninguna: Alumnos y Materias comparten el atributo 'nombre', así que el producto natural también iguala el nombre del alumno con el de la materia (a, b y d). La c no usa materias y muestra solo al alumno.\n\nSin corrección oficial. Una clave de respuestas marca la d.",
    dudosa: true,
  },
  {
    id: 635,
    categoria: "algebra",
    pregunta:
      "Suponga que tiene las tablas\nAlumnos = (idalumno, nombre, edad)\nMaterias = (idmateria, nombre, año)\nInscribe = (idalumno, idmateria, nota)\nIndique cuál sentencia AR muestra al alumno que aprobó materias (P proyección, S selección)",
    opciones: [
      "a. P alumnos.nombre (S nota >= 4 (alumnos |x| inscripciones |x| materias))",
      "b. P nombre (S nota >= 4 (alumnos |x| inscripciones |x| materias))",
      "c. P nombre (S nota >= 4 (alumnos |x| inscripciones))",
      "d. P alumnos.nombre (S nota >= 4 (alumnos |x| inscripciones))",
      "e. Algunas de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Valen c y d: para saber quién aprobó alcanza con alumnos |x| inscripciones. Sumar materias (a y b) no hace falta y mezcla los dos atributos 'nombre'.\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 636,
    categoria: "algebra",
    pregunta:
      "Suponga que tiene las tablas\nAlumnos = (idalumno, nombre, edad)\nMaterias = (idmateria, nombre, año)\nInscribe = (idalumno, idmateria, nota)\nIndique cuál sentencia AR muestra al alumno que aprobó materias (P proyección, S selección)",
    opciones: [
      "a. P alumnos.nombre (S nota >= 4 (alumnos |x| inscripciones |x| materias))",
      "b. P nombre (S nota >= 4 (alumnos |x| inscripciones |x| materias))",
      "c. P nombre (S nota >= 4 (alumnos |x| inscripciones))",
      "d. Algunas de las anteriores lo responden",
      "e. Ninguna de las anteriores lo responde",
    ],
    correcta: 4,
    explicacion:
      "Por teoría la c alcanzaría (alumnos |x| inscripciones, proyectando el nombre), mientras que la a y la b suman materias y mezclan los dos atributos 'nombre'. Pero la corrección no dio por buena ninguna.\n\nEn un final corregido la respuesta fue 'ninguna' (y en Moodle la c figura como incorrecta), lo que contradice a la versión de esta pregunta cuya respuesta oficial es 'algunas'.",
    dudosa: true,
  },
  {
    id: 637,
    categoria: "algebra",
    pregunta:
      "Dadas las tablas\nClientes = (idcliente, nombre, direccion, telefono, idlocalidad)\nFacturas = (idfactura, nro, monto, fecha, idcliente)\nRenglones = (idrenglon, idfactura, idproducto, cantidad, montounitario)\nProductos = (idproducto, codigo, descripcion, stock, precioventa, idproveedor)\nProveedor = (idproveedor, nombre, direccion, telefono, idlocalidad)\nCiudad = (idciudad, nombre, poblacion)\n¿Cuál de las siguientes consultas de AR retorna los nombres de clientes que compraron a proveedores de La Plata? (P proyección, S selección, R renombre)",
    opciones: [
      "a. P c.nombre (S l.nombre='La Plata' (Rc(clientes) |x| Rf(facturas) |x| Rr(renglones) |x| Rpr(productos) |x| Rpv(proveedores) |x| Rl(ciudad)))",
      "b. P c.nombre (S l.nombre='La Plata' (Rc(clientes) |x| Rf(facturas) |x| Rpr(productos) |x| Rpv(proveedores) |x| Rl(ciudad)))",
      "c. P ciudad.nombre (S ciudad.nombre='La Plata' (clientes |x| facturas |x| renglones |x| productos |x| proveedores |x| ciudad))",
      "d. P c.nombre (S l.nombre='La Plata' (Rc(clientes) |x| Rf(facturas) |x| Rr(renglones) x Rpr(productos) |x| Rpv(proveedores) |x| Rl(ciudad)))",
    ],
    correcta: 0,
    explicacion:
      "Es la única que recorre toda la cadena clientes–facturas–renglones–productos–proveedores–ciudad con productos naturales y proyecta el nombre del cliente (a). La b saltea renglones, la c proyecta el nombre de la ciudad y la d mete un producto cartesiano en el medio.\n\nSegún la clave de respuestas.",
  },
  {
    id: 638,
    categoria: "algebra",
    pregunta:
      "Suponga que dispone de dos tablas A y B, y que las mismas comparten un atributo común (M) que es Foreign Key en ambas. Si se mide eficiencia como tiempo de respuesta",
    opciones: [
      "a. A x B es igual de eficiente que B x A",
      "b. A |x| B puede ser más eficiente que B |x| A",
      "c. A |x| B es más eficiente que B |x| A si V(M, A) es menor que V(M, B)",
      "d. Todas son correctas",
      "e. Algunas de las anteriores son correctas",
    ],
    correcta: 3,
    explicacion:
      "Todas: el producto cartesiano cuesta lo mismo en cualquier orden (a), mientras que en el producto natural el orden puede cambiar el tiempo de respuesta, según la cantidad de valores distintos de M en cada tabla (b y c).\n\nSegún la clave de respuestas son todas correctas, y es coherente con las diapositivas de optimización (Clase 7): A x B y B x A cuestan lo mismo, y el costo de A |x| B y de B |x| A depende de CV(M) en cada tabla. Un apunte de alumnos solo da por segura la a.",
  },

  // SQL
  {
    id: 701,
    categoria: "sql",
    pregunta: "Una consulta SQL",
    opciones: [
      "a. Siempre debe contener una cláusula SELECT",
      "b. Siempre debe contener una cláusula FROM",
      "c. Siempre debe contener una cláusula WHERE",
      "d. Todas las anteriores son correctas",
      "e. Algunas de las anteriores son correctas",
      "f. Ninguna de las anteriores es correcta",
    ],
    correcta: 4,
    explicacion:
      "Son correctas a y b: SELECT y FROM son obligatorias. El WHERE (c) es opcional.",
  },
  {
    id: 702,
    categoria: "sql",
    pregunta:
      "¿Cuáles de las siguientes cláusulas son necesarias para una consulta de selección de datos en SQL?",
    opciones: [
      "a. SELECT",
      "b. FROM",
      "c. WHERE",
      "d. Todas las opciones anteriores son verdaderas",
      "e. Algunas de las opciones anteriores son verdaderas",
      "f. Ninguna de las opciones anteriores es verdadera",
    ],
    correcta: 4,
    explicacion:
      "Valen a y b: una consulta necesita SELECT y FROM. El WHERE (c) solo aparece si hay que filtrar tuplas.",
  },
  {
    id: 703,
    categoria: "sql",
    pregunta: "¿Qué significa SELECT * FROM tabla?",
    opciones: [
      "a. Seleccionar todas las columnas de la tabla",
      "b. Seleccionar solo la clave primaria de la tabla",
      "c. Seleccionar las columnas especificadas de la tabla",
      "d. Eliminar los datos de la tabla",
      "e. Ninguna de las anteriores",
    ],
    correcta: 0,
    explicacion:
      "El asterisco proyecta todas las columnas de la tabla indicada en el FROM (a). No se limita a la clave primaria (b) ni a columnas especificadas (c), y no elimina nada (d).",
  },
  {
    id: 704,
    categoria: "sql",
    pregunta: "El lenguaje de definición de datos",
    opciones: [
      "a. Incluye cláusula SELECT",
      "b. Incluye cláusula FROM",
      "c. Incluye cláusula CREATE",
      "d. Incluye cláusula WHERE",
      "e. Todas las anteriores son válidas",
      "f. Algunas de las anteriores son válidas",
      "g. Ninguna de las anteriores es válida",
    ],
    correcta: 2,
    explicacion:
      "El DDL define estructuras con CREATE, ALTER y DROP (c). SELECT, FROM y WHERE (a, b y d) pertenecen al lenguaje de manipulación de datos (DML).",
  },
  {
    id: 705,
    categoria: "sql",
    pregunta:
      "¿Cuál de las siguientes sentencias no corresponde al DDL de SQL?",
    opciones: [
      "a. CREATE DATABASE...",
      "b. CREATE TABLE...",
      "c. DROP TABLE...",
      "d. UPDATE TABLA...",
      "e. ALTER TABLE...",
    ],
    correcta: 3,
    explicacion:
      "UPDATE modifica datos, por lo que es DML (d). CREATE, DROP y ALTER (a, b, c y e) definen o modifican estructuras, es decir, son DDL.",
  },
  {
    id: 706,
    categoria: "sql",
    pregunta: "¿Cuál de las siguientes sentencias corresponde al DDL de SQL?",
    opciones: [
      "a. INSERT INTO TABLA...",
      "b. DELETE FROM TABLA...",
      "c. DROP TABLE...",
      "d. UPDATE TABLA...",
    ],
    correcta: 2,
    explicacion:
      "DROP TABLE elimina la estructura de una tabla, así que es DDL (c). INSERT, DELETE y UPDATE (a, b y d) operan sobre los datos (DML).",
  },
  {
    id: 707,
    categoria: "sql",
    pregunta: "Una sentencia de DDL en SQL",
    opciones: [
      "a. Siempre debe tener una cláusula Select",
      "b. Siempre debe tener una cláusula Where",
      "c. Siempre debe tener una cláusula From",
      "d. Debe contener una cláusula CREATE TABLE",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: el DDL no usa SELECT, WHERE ni FROM (a, b y c), y tampoco está obligado a tener un CREATE TABLE (d): también son DDL ALTER, DROP o CREATE DATABASE.",
  },
  {
    id: 709,
    categoria: "sql",
    pregunta:
      "¿Qué comando de SQL se utiliza para agregar una nueva columna a una tabla existente?",
    opciones: [
      "a. INSERT",
      "b. ALTER",
      "c. UPDATE",
      "d. ADD COLUMN",
      "e. Ninguna de las anteriores",
    ],
    correcta: 1,
    explicacion:
      "ALTER TABLE modifica la estructura de una tabla existente, por ejemplo ALTER TABLE ... ADD COLUMN ... (b). ADD COLUMN no es un comando por sí solo (d), e INSERT y UPDATE trabajan sobre los datos (a y c).",
  },
  {
    id: 710,
    categoria: "sql",
    pregunta: "Una sentencia de DML en SQL",
    opciones: [
      "a. Siempre debe tener una cláusula Select",
      "b. Siempre debe tener una cláusula Where",
      "c. Siempre debe tener una cláusula From",
      "d. Puede contener una cláusula CREATE TABLE",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: un INSERT o un UPDATE son DML y no llevan SELECT ni FROM (a y c), el WHERE es opcional (b) y CREATE TABLE es DDL (d).",
  },
  {
    id: 711,
    categoria: "sql",
    pregunta: "Una sentencia de DML en SQL",
    opciones: [
      "a. Puede tener una cláusula Select",
      "b. Puede tener una cláusula Where",
      "c. Puede tener una cláusula From",
      "d. Puede contener una cláusula Insert",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Todas: el DML abarca las consultas, con SELECT, FROM y WHERE (a, b y c), y las modificaciones como INSERT (d), UPDATE y DELETE.",
  },
  {
    id: 712,
    categoria: "sql",
    pregunta: "Una operación que utiliza el DML de SQL",
    opciones: [
      "a. Siempre retorna más de un resultado",
      "b. Puede no utilizar una tabla del modelo",
      "c. Puede modificar la estructura de la BD",
      "d. Puede contener una cláusula de filtro o where",
    ],
    correcta: 3,
    explicacion:
      "SELECT, UPDATE y DELETE admiten WHERE (d). El DML siempre opera sobre alguna tabla (b), nunca cambia la estructura, que es tarea del DDL (c), y puede devolver un solo resultado o ninguno (a).",
  },
  {
    id: 713,
    categoria: "sql",
    pregunta: "El lenguaje de manipulación de datos de SQL",
    opciones: [
      "a. Siempre incluye sentencias que indiquen sobre qué tabla realizar la operación",
      "b. Puede filtrar con el operando HAVING a tuplas que satisfagan una determinada condición",
      "c. Está presente en algunos DBMS relacionales",
      "d. Ninguna de las anteriores es correcta",
    ],
    correcta: 0,
    explicacion:
      "Toda operación de DML indica la tabla sobre la que trabaja: FROM, INTO, UPDATE tabla (a). HAVING filtra grupos, no tuplas (b), y el DML está en todos los DBMS relacionales, no en algunos (c).",
  },
  {
    id: 715,
    categoria: "sql",
    pregunta:
      "¿Qué comando de SQL se utiliza para insertar nuevos registros en una tabla?",
    opciones: [
      "a. INSERT",
      "b. SELECT",
      "c. DELETE",
      "d. UPDATE",
      "e. Ninguna de las anteriores",
    ],
    correcta: 0,
    explicacion:
      "INSERT INTO agrega tuplas a una tabla (a). SELECT consulta (b), DELETE borra (c) y UPDATE modifica tuplas que ya existen (d).",
  },
  {
    id: 716,
    categoria: "sql",
    pregunta:
      "¿Qué comando de SQL se utiliza para modificar datos existentes en una tabla?",
    opciones: [
      "a. UPDATE",
      "b. INSERT",
      "c. MODIFY",
      "d. ALTER",
      "e. Solo a y d",
      "f. Solo a, c y d",
    ],
    correcta: 0,
    explicacion:
      "UPDATE cambia valores de tuplas existentes (a). ALTER modifica la estructura de la tabla, no los datos (d), INSERT agrega tuplas (b) y MODIFY no es un comando de SQL (c).",
  },
  {
    id: 717,
    categoria: "sql",
    pregunta:
      "¿Qué comando de SQL se utiliza para eliminar permanentemente registros de una tabla?",
    opciones: [
      "a. DROP",
      "b. DELETE",
      "c. TRUNCATE",
      "d. REMOVE",
      "e. Ninguna de las anteriores",
    ],
    correcta: 1,
    explicacion:
      "DELETE borra tuplas (b). DROP elimina la tabla completa, con su estructura (a), y REMOVE no existe en SQL (d). La corrección tampoco tomó TRUNCATE (c), que vacía la tabla entera.\n\nRespuesta de un teórico corregido.",
  },
  {
    id: 718,
    categoria: "sql",
    pregunta: "La cláusula DELETE en SQL:",
    opciones: [
      "a. Es una cláusula de definición de datos",
      "b. Es una cláusula de manipulación de datos",
      "c. Es una cláusula de consulta de datos",
      "d. Ninguna de las anteriores",
    ],
    correcta: 1,
    explicacion:
      "DELETE elimina tuplas, es decir, manipula el contenido de una tabla: es DML (b). No define estructuras (a) ni consulta datos (c).",
  },
  {
    id: 719,
    categoria: "sql",
    pregunta: "La cláusula DELETE",
    opciones: [
      "a. Elimina el contenido de una tabla y además borra la estructura de la misma",
      "b. Elimina la estructura de la tabla",
      "c. Elimina el contenido de una tabla",
      "d. Ninguna es correcta",
      "e. A, B y C son correctas",
    ],
    correcta: 2,
    explicacion:
      "DELETE borra tuplas, todas o las que cumplan el WHERE, pero la tabla sigue existiendo (c). La estructura se elimina con DROP TABLE (a y b).",
  },
  {
    id: 721,
    categoria: "sql",
    pregunta: "¿Qué operación combina filas en común de dos tablas en SQL?",
    opciones: [
      "a. JOIN",
      "b. UNION",
      "c. INTERSECT",
      "d. MERGE",
      "e. Ninguna de las anteriores",
    ],
    correcta: 2,
    explicacion:
      "INTERSECT devuelve las filas que están en ambas consultas (c). JOIN combina columnas de filas relacionadas (a) y UNION junta todas las filas (b).\n\nRespuesta de un teórico corregido.",
  },
  {
    id: 722,
    categoria: "sql",
    pregunta: "Las funciones de agregación",
    opciones: [
      "a. Deben aparecer en el SELECT",
      "b. Trabajan sobre un conjunto de tuplas",
      "c. Deben aparecer en el HAVING",
      "d. Todas son verdaderas",
    ],
    correcta: 1,
    explicacion:
      "Una función de agregación toma un conjunto de tuplas y devuelve un único valor (b). Puede ir en el SELECT o en el HAVING, pero no está obligada a estar en ninguno (a y c).",
  },
  {
    id: 723,
    categoria: "sql",
    pregunta: "Una función de agregación",
    opciones: [
      "a. Opera sobre un conjunto de tuplas obteniendo un resultado de acuerdo a la operación indicada",
      "b. Opera sobre una tupla específica",
      "c. Cuando opera sobre una tupla específica puede ponerse en el where",
      "d. Puede aparecer en el Group By",
      "e. Hay más de una verdadera",
      "f. Son todas falsas",
    ],
    correcta: 0,
    explicacion:
      "Las funciones de agregación resumen un conjunto de tuplas en un valor (a), no operan sobre una tupla (b). No van en el WHERE, que evalúa tupla por tupla (c), ni en el GROUP BY (d).",
  },
  {
    id: 724,
    categoria: "sql",
    pregunta: "Las funciones de agregación en una consulta SQL",
    opciones: [
      "a. Pueden ir en el SELECT",
      "b. Pueden ir en el WHERE",
      "c. Pueden ir en el HAVING",
      "d. Deben aparecer sin otros atributos en el SELECT",
      "e. Todas son correctas",
      "f. A, C y D son correctas",
      "g. A, B y C son correctas",
      "h. A y C son correctas",
    ],
    correcta: 7,
    explicacion:
      "Pueden ir en el SELECT (a) y en el HAVING (c), pero no en el WHERE, que opera sobre una tupla por vez (b). La d falla porque pueden aparecer junto a otros atributos, los del GROUP BY. Queda 'A y C' (h).",
  },
  {
    id: 726,
    categoria: "sql",
    pregunta: "Una función de agregación",
    opciones: [
      "a. Debe aparecer en una cláusula SELECT solamente",
      "b. Puede aparecer en una cláusula SELECT",
      "c. Puede aparecer en una cláusula FROM",
      "d. Puede aparecer en una cláusula GROUP BY",
      "e. Todas las anteriores son válidas",
      "f. Algunas de las anteriores son válidas",
      "g. Ninguna de las anteriores es válida",
    ],
    correcta: 1,
    explicacion:
      "Puede ir en el SELECT (b), y también en el HAVING, por eso falla el 'solamente' de la a. No puede aparecer en el FROM (c) ni en el GROUP BY (d).",
  },
  {
    id: 727,
    categoria: "sql",
    pregunta: "Las funciones de agregación",
    opciones: [
      "a. Aparecen en el SELECT",
      "b. Aparecen en el WHERE",
      "c. Necesariamente deben aparecer sin otro atributo adicional cuando están en el SELECT",
      "d. Pueden aparecer en el WHERE si la sentencia SQL tiene un GROUP BY",
      "e. Algunas de las anteriores",
    ],
    correcta: 0,
    explicacion:
      "Las funciones de agregación se usan en el SELECT (a) o en el HAVING, y nunca en el WHERE, haya o no GROUP BY (b y d). En el SELECT pueden acompañarse con los atributos del GROUP BY (c).",
  },
  {
    id: 729,
    categoria: "sql",
    pregunta:
      "La siguiente sentencia SQL aplicada sobre una tabla empleados = (idempleado, nombre, salario):\nSELECT MAX(salario), SUM(salario), MIN(salario), AVG(salario)\nFROM empleados",
    opciones: [
      "a. Es una sentencia inválida",
      "b. Debe tener un GROUP BY para ser correcta",
      "c. No puede tener más de una función de agregación",
      "d. Es correcta",
    ],
    correcta: 3,
    explicacion:
      "Es correcta (d): sin GROUP BY, las funciones de agregación se aplican a toda la tabla como un único grupo (b), y se pueden usar varias en el mismo SELECT (c).",
  },
  {
    id: 731,
    categoria: "sql",
    pregunta: "La función de agregación SUM de SQL:",
    opciones: [
      "a. Requiere de una cláusula GROUP BY",
      "b. Calcula el máximo para una columna de la tabla",
      "c. Cuenta los valores distintos para una fila de la tabla",
      "d. Se puede utilizar en la cláusula HAVING sin utilizar un GROUP BY",
      "e. Hay más de una opción válida",
      "f. Todas las opciones anteriores son válidas",
      "g. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 6,
    explicacion:
      "Ninguna: SUM suma valores (b y c) y no necesita GROUP BY (a). Para la cátedra el HAVING va siempre asociado a un GROUP BY, por lo que la d tampoco vale.\n\nConfirmado en un final corregido.",
  },
  {
    id: 732,
    categoria: "sql",
    pregunta: "La función de agregación SUM de SQL:",
    opciones: [
      "a. Puede no necesitar de una cláusula GROUP BY",
      "b. Necesita de una cláusula HAVING",
      "c. Calcula el máximo para una columna de la tabla",
      "d. Cuenta los valores distintos para una columna determinada de la tabla",
      "e. Se puede utilizar en la cláusula HAVING sin utilizar una cláusula GROUP BY",
      "f. Hay más de una opción válida",
      "g. Todas las opciones anteriores son válidas",
      "h. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 0,
    explicacion:
      "Solo vale la a: SUM puede usarse sin GROUP BY y sin HAVING (b), y no calcula máximos ni cuenta valores (c y d). La e no vale porque la cátedra no acepta HAVING sin GROUP BY.\n\nEn un final corregido la cátedra marcó mal 'más de una'.",
  },
  {
    id: 734,
    categoria: "sql",
    pregunta: "La función de agregación AVG de SQL:",
    opciones: [
      "a. Requiere de una cláusula GROUP BY",
      "b. Calcula el máximo para una columna de la tabla",
      "c. Cuenta los valores distintos para una fila de la tabla",
      "d. Se puede utilizar en la cláusula HAVING sin utilizar un GROUP BY",
      "e. Hay más de una opción válida",
      "f. Todas las opciones anteriores son válidas",
      "g. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 6,
    explicacion:
      "AVG calcula un promedio (b y c) y no necesita GROUP BY (a). La d es válida en SQL estándar, pero la cátedra no acepta HAVING sin GROUP BY, como en la pregunta gemela de SUM.\n\nRespuesta por coherencia con la pregunta de SUM, corregida por la cátedra. La recopilación de alumnos marca la d. En el final de julio 2024 la cátedra dio por buena 'Se puede utilizar en la cláusula HAVING' (sin el 'sin GROUP BY'), lo que es coherente con este criterio.",
    dudosa: true,
  },
  {
    id: 737,
    categoria: "sql",
    pregunta: "Si en una consulta SQL se utiliza la cláusula Group By",
    opciones: [
      "a. Se debe usar una cláusula HAVING",
      "b. Se puede indicar la condición del grupo en la cláusula WHERE",
      "c. Se debe utilizar al menos una función de agregación",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 2,
    explicacion:
      "Se agrupa para aplicar funciones de agregación a cada grupo (c). El HAVING es opcional (a) y las condiciones de grupo no van en el WHERE (b).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 738,
    categoria: "sql",
    pregunta: "La operación de Having",
    opciones: [
      "a. Reemplaza al where cuando es necesario usar una operación de agregación",
      "b. Siempre debe utilizar una función de agregación",
      "c. Puede aparecer sin una cláusula from",
      "d. Es el filtro de los grupos, está siempre asociada al group by",
      "e. Es el filtro de los grupos, puede estar asociada al group by",
    ],
    correcta: 3,
    explicacion:
      "El HAVING filtra los grupos armados por el GROUP BY y, para la cátedra, siempre va asociado a él (d): por eso falla el 'puede' de la e. No reemplaza al WHERE (a), no está obligado a usar una función de agregación (b) ni existe sin FROM (c).",
  },
  {
    id: 740,
    categoria: "sql",
    pregunta: "La sentencia LEFT OUTER JOIN",
    opciones: [
      "a. Genera igual cantidad de tuplas que la cláusula INNER JOIN",
      "b. Genera menos cantidad de tuplas que la cláusula INNER JOIN",
      "c. Genera más cantidad de tuplas que la cláusula INNER JOIN",
      "d. No tengo datos suficientes para responder",
    ],
    correcta: 3,
    explicacion:
      "LEFT JOIN devuelve las tuplas del INNER JOIN más las de la izquierda sin coincidencia: puede dar igual o más, según los datos (d). Por eso no se puede afirmar a ni c, y nunca da menos (b).",
  },
  {
    id: 741,
    categoria: "sql",
    pregunta:
      "¿Qué afirmación describe mejor la relación entre la cantidad de tuplas o filas generadas por las cláusulas LEFT JOIN e INNER JOIN en una consulta SQL?",
    opciones: [
      "a. Generan igual cantidad de tuplas o filas",
      "b. LEFT JOIN genera menos cantidad de tuplas o filas que INNER JOIN",
      "c. LEFT JOIN genera más cantidad de tuplas o filas que INNER JOIN",
      "d. LEFT JOIN puede generar igual cantidad de tuplas o filas que INNER JOIN",
      "e. Todas las opciones anteriores son verdaderas",
      "f. Algunas de las opciones anteriores son verdaderas",
      "g. Ninguna de las opciones anteriores es verdadera",
    ],
    correcta: 3,
    explicacion:
      "Si todas las tuplas de la tabla izquierda tienen coincidencia, LEFT JOIN e INNER JOIN devuelven lo mismo (d); si no, LEFT JOIN devuelve más. No vale afirmar que siempre dan igual (a) o más (c), y nunca da menos (b).",
  },
  {
    id: 742,
    categoria: "sql",
    pregunta:
      "La siguiente consulta SQL: SELECT * FROM B INNER JOIN A ON (A.id = B.id):",
    opciones: [
      "a. Retorna solo las filas de A que tengan coincidencia con las filas de B en el atributo id",
      "b. Retorna solo las filas de B que no tengan coincidencia con las filas de A en el atributo id",
      "c. Proyecta solo las columnas de A",
      "d. Retorna todas las filas de B",
      "e. Proyecta solo las columnas de B",
      "f. Hay más de una opción válida",
      "g. Todas las opciones anteriores son válidas",
      "h. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 7,
    explicacion:
      "Ninguna: el INNER JOIN devuelve filas combinadas de A y B que coinciden en id, no 'solo las filas de A' (a), ni las que no coinciden (b), ni todas las de B (d); y el * proyecta las columnas de las dos tablas, no solo las de una (c y e).\n\nDeducida de la variante que agrega 'Proyecta todas las columnas de A y de B', donde la cátedra marcó mal 'Hay más de una opción válida': para la cátedra la a no vale. En un final de marzo 2023 se marcó 'ninguna' (sin corrección); la recopilación de alumnos marca la a.",
    dudosa: true,
  },
  {
    id: 743,
    categoria: "sql",
    pregunta:
      "La siguiente consulta SQL: SELECT * FROM B INNER JOIN A ON (A.id = B.id):",
    opciones: [
      "a. Retorna solo las filas de A que tengan coincidencia con las filas de B en el atributo id",
      "b. Retorna solo las filas de B que no tengan coincidencia con las filas de A en el atributo id",
      "c. Proyecta solo las columnas de A",
      "d. Retorna todas las filas de B",
      "e. Proyecta solo las columnas de B",
      "f. Proyecta todas las columnas de A y de B",
      "g. Hay más de una opción válida",
      "h. Todas las opciones anteriores son válidas",
      "i. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 5,
    explicacion:
      "Solo vale la f: el * proyecta todas las columnas de A y de B. La cátedra no da por buena la a: el INNER JOIN no devuelve 'filas de A' sino filas combinadas de A y B que coinciden en id. Tampoco valen b y d (filas) ni c y e (columnas), así que no hay más de una opción válida (g).\n\nEn el final de julio 2024 la cátedra marcó mal 'Hay más de una opción válida'; después el alumno anotó la f como correcta.",
    dudosa: true,
  },
  {
    id: 744,
    categoria: "sql",
    pregunta:
      "La siguiente consulta SQL: SELECT * FROM B LEFT JOIN A ON (A.id = B.id):",
    opciones: [
      "a. Retorna solo las filas de A que tengan coincidencia con las filas de B en el atributo id",
      "b. Retorna solo las filas de B que no tengan coincidencia con las filas de A en el atributo id",
      "c. Proyecta solo las columnas de A",
      "d. Retorna todas las filas de B",
      "e. Proyecta solo las columnas de B",
      "f. Proyecta todas las columnas de ambas tablas (B y A)",
      "g. Hay más de una opción válida",
      "h. Todas las opciones anteriores son válidas",
      "i. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 6,
    explicacion:
      "Son válidas d y f: el LEFT JOIN conserva todas las filas de la tabla izquierda (B) y el * proyecta las columnas de ambas. Por eso fallan a y b (filas) y c y e (columnas).\n\nConfirmado en un final corregido.",
  },
  {
    id: 745,
    categoria: "sql",
    pregunta:
      "La siguiente consulta SQL: SELECT * FROM A LEFT JOIN B ON (A.id = B.id)",
    opciones: [
      "a. Retorna una tabla vacía si A y B no tienen coincidencias en el atributo id",
      "b. Retorna solo las filas de A que tengan coincidencia con las filas de B en el atributo id",
      "c. Retorna solo las filas de B que no tengan coincidencia con las filas de A en el atributo id",
      "d. Retorna todas las filas de A",
    ],
    correcta: 3,
    explicacion:
      "El LEFT JOIN devuelve todas las filas de la tabla de la izquierda (d), completando con nulos las que no tienen coincidencia en B. Por eso no queda vacío por falta de coincidencias (a) ni se limita a ellas (b).",
  },
  {
    id: 746,
    categoria: "sql",
    pregunta:
      "La siguiente consulta SQL: SELECT * FROM A RIGHT JOIN B ON (A.id = B.id)",
    opciones: [
      "a. Retorna una tabla vacía si A y B no tienen coincidencias en el atributo id",
      "b. Retorna solo las filas de A que tengan coincidencia con las filas de B en el atributo id",
      "c. Retorna solo las filas de B que no tengan coincidencia con las filas de A en el atributo id",
      "d. Retorna todas las filas de B",
    ],
    correcta: 3,
    explicacion:
      "El RIGHT JOIN devuelve todas las filas de la tabla de la derecha (d), tengan o no coincidencia en A. No queda vacío por falta de coincidencias (a) ni se limita a ellas (b).",
  },
  {
    id: 749,
    categoria: "sql",
    pregunta:
      "Dadas dos tablas A y B con un atributo en común (M) que es FK en A y B. Si tanto A como B tienen algunos valores nulos para M. Si A tiene 1000 tuplas y B tiene 100 tuplas, la consulta SELECT * FROM A FULL OUTER JOIN B ON (A.M = B.M), retorna",
    opciones: [
      "a. Más de 1000 tuplas",
      "b. Menos de 1000 tuplas",
      "c. 1000 tuplas",
      "d. 1100 tuplas",
      "e. No tengo datos para responder",
    ],
    correcta: 0,
    explicacion:
      "El FULL OUTER JOIN incluye al menos las 1000 tuplas de A, y a eso se suman las de B con M nulo, que nunca coinciden con nada: más de 1000 (a). No se puede asegurar que sean justo 1100 (d).",
  },
  {
    id: 750,
    categoria: "sql",
    pregunta:
      "Sean dos tablas ALFA y BETA con un atributo común ATR1, siendo ATR1 clave primaria en ALFA y clave foránea en BETA. ¿Cuál de las siguientes expresiones resulta más eficiente en cuanto a tiempo de respuesta?",
    opciones: [
      "a. ALFA INNER JOIN BETA",
      "b. BETA INNER JOIN ALFA",
      "c. ALFA, BETA",
      "d. BETA, ALFA",
      "e. Hay más de una opción correcta",
    ],
    correcta: 1,
    explicacion:
      "Recorriendo BETA, cada tupla busca su pareja en ALFA por clave primaria, con acceso directo por índice (b); al revés (a) eso no se aprovecha. Los productos cartesianos (c y d) son siempre más costosos.",
  },
  {
    id: 751,
    categoria: "sql",
    pregunta:
      "Suponga que hay una tabla alumnos con CP idalumno y una tabla inscripciones que registra cuando un alumno se anota a una materia. Si se realiza un inner join entre ambas tablas, para que la consulta sea más eficiente:",
    opciones: [
      "a. Se realiza alumnos inner join inscripciones",
      "b. Se realiza inscripciones inner join alumnos",
      "c. Las respuestas a y b son ambas válidas",
      "d. No dispongo de información suficiente para responder la pregunta",
    ],
    correcta: 1,
    explicacion:
      "Inscripciones tiene la clave foránea: cada una de sus tuplas se reúne con una única tupla de alumnos, que se busca por clave primaria (b). Por eso el orden no da lo mismo (a y c).",
  },
  {
    id: 752,
    categoria: "sql",
    pregunta:
      "¿Cuál de las siguientes técnicas es útil para optimizar consultas SQL en una base de datos?",
    opciones: [
      "a. Usar subconsultas en lugar de productos de tablas",
      "b. Evitar el uso de índices para las claves primarias",
      "c. Usar funciones de agregación en lugar de GROUP BY",
      "d. Usar el operador LIKE, en lugar de igualdad para comparación de cadenas",
      "e. Todas las opciones anteriores son verdaderas",
      "f. Algunas de las opciones anteriores son verdaderas",
      "g. Ninguna de las opciones anteriores es verdadera",
    ],
    correcta: 0,
    explicacion:
      "Solo la a: como en el ejemplo de la clase de optimización, filtrar primero en una subconsulta y juntar ese resultado es más eficiente que hacer el producto de las tablas completas. Evitar índices en las claves primarias empeora (b), las funciones de agregación no reemplazan al GROUP BY (c) y LIKE es más lento que la igualdad (d).\n\nEn un final de mayo 2023 la cátedra marcó mal 'Ninguna'. La a sale del ejemplo de las diapositivas (Clase 7) y la marcó otro alumno en un final, sin corrección visible.",
    dudosa: true,
  },
  {
    id: 753,
    categoria: "sql",
    pregunta: "Una subconsulta",
    opciones: [
      "a. Puede contener una cláusula Exist",
      "b. Puede contener una cláusula IN",
      "c. Puede contener una función de agregación",
      "d. Todas las anteriores son válidas",
    ],
    correcta: 3,
    explicacion:
      "Todas: una subconsulta es una consulta como cualquier otra. Puede usar EXISTS (a), IN (b), funciones de agregación (c) e incluso otras subconsultas.",
  },
  {
    id: 754,
    categoria: "sql",
    pregunta: "Si se utiliza una cláusula EXIST en una consulta SQL",
    opciones: [
      "a. Debe definirse una subconsulta",
      "b. Puede definirse una subconsulta",
      "c. A veces se define una subconsulta",
      "d. Nunca se define una subconsulta",
    ],
    correcta: 0,
    explicacion:
      "EXISTS evalúa si una subconsulta devuelve al menos una tupla: sin subconsulta no tiene sentido (a). No es algo opcional (b y c).",
  },
  {
    id: 755,
    categoria: "sql",
    pregunta: "La cláusula EXIST en SQL:",
    opciones: [
      "a. Solo se aplica en una operación de consulta",
      "b. Necesita necesariamente una subconsulta",
      "c. No utiliza en el select que la contiene una función de agregación",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 1,
    explicacion:
      "EXISTS siempre recibe una subconsulta (b). También puede usarse en el WHERE de un UPDATE o un DELETE (a), y convivir con funciones de agregación (c).",
  },
  {
    id: 756,
    categoria: "sql",
    pregunta: "Si en una consulta SQL se utiliza la cláusula EXIST:",
    opciones: [
      "a. No se puede usar una función de Agregación",
      "b. Se debe utilizar un INNER JOIN o LEFT JOIN en el FROM",
      "c. Se controla que un conjunto contenga un elemento",
      "d. Todas son correctas",
      "e. Algunas son correctas",
      "f. Ninguna es correcta",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: EXISTS no restringe el uso de agregaciones (a) ni obliga a un JOIN (b). Controla que la subconsulta no sea vacía; verificar que un conjunto contenga un elemento dado es lo que hace IN (c).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 757,
    categoria: "sql",
    pregunta: "Si en una consulta SQL se utiliza la cláusula EXIST:",
    opciones: [
      "a. Se debe usar una función de agregación",
      "b. Se debe utilizar un INNER JOIN o LEFT JOIN en el FROM",
      "c. Se controla que un conjunto contenga un elemento",
      "d. Todas son correctas",
      "e. Algunas son correctas",
      "f. Ninguna es correcta",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: EXISTS no exige agregaciones (a) ni JOIN (b), y lo que verifica es que la subconsulta devuelva alguna tupla, no que contenga un elemento particular, que es lo que hace IN (c).",
  },
  {
    id: 758,
    categoria: "sql",
    pregunta: "La cláusula EXIST",
    opciones: [
      "a. Permite controlar la existencia de un elemento particular dentro de un conjunto",
      "b. Permite controlar la existencia de elementos dentro de un conjunto",
      "c. Es una cláusula de manipulación de datos",
      "d. Todas las anteriores son correctas",
      "e. Algunas de las anteriores son correctas",
    ],
    correcta: 4,
    explicacion:
      "Son correctas b y c: EXISTS verifica que la subconsulta devuelva elementos y forma parte del DML. La a describe a IN, que busca un elemento en particular.",
  },
  {
    id: 759,
    categoria: "sql",
    pregunta: "La cláusula EXIST",
    opciones: [
      "a. Permite controlar la existencia de un elemento particular dentro de un conjunto",
      "b. Permite controlar la existencia de elementos dentro de un conjunto",
      "c. Es una cláusula de definición de datos",
      "d. Todas las anteriores son correctas",
      "e. Algunas de las anteriores son correctas",
    ],
    correcta: 1,
    explicacion:
      "EXISTS es verdadero si la subconsulta devuelve al menos una tupla (b). La a describe a IN, y EXISTS pertenece al DML, no al DDL (c).",
  },
  {
    id: 761,
    categoria: "sql",
    pregunta: "La cláusula IN",
    opciones: [
      "a. Permite controlar la existencia de un elemento particular dentro de un conjunto",
      "b. Permite controlar la existencia de elementos dentro de un conjunto",
      "c. Es una cláusula de definición de datos",
      "d. Todas las anteriores son correctas",
      "e. Algunas de las anteriores son correctas",
    ],
    correcta: 0,
    explicacion:
      "IN verifica si un valor determinado pertenece a un conjunto (a). La b describe a EXISTS, e IN es parte del DML, no del DDL (c).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 762,
    categoria: "sql",
    pregunta: "La cláusula IN",
    opciones: [
      "a. Necesita de una subconsulta",
      "b. Permite controlar la existencia de un elemento particular dentro de un conjunto",
      "c. Es una cláusula de manipulación de datos",
      "d. Todas las anteriores son correctas",
      "e. Algunas de las anteriores son correctas",
    ],
    correcta: 3,
    explicacion:
      "Todas: IN compara un valor contra el conjunto que devuelve una subconsulta (a y b) y es parte del DML (c).\n\nSegún la clave de respuestas.",
  },
  {
    id: 763,
    categoria: "sql",
    pregunta: "Si en una consulta SQL se utiliza la cláusula IN",
    opciones: [
      "a. Se debe usar una función de agregación",
      "b. Se debe utilizar un INNER JOIN en el FROM",
      "c. Se controla que un conjunto contenga al menos un elemento",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: IN no exige agregaciones (a) ni JOIN (b). Verifica que un valor particular pertenezca al conjunto; controlar que el conjunto tenga al menos un elemento es lo que hace EXISTS (c).",
  },
  {
    id: 764,
    categoria: "sql",
    pregunta: "Indicar cuál consulta es válida:",
    opciones: [
      "a. Select nombre From alumnos Where nombre EXIST (Select nombre From inscripciones)",
      "b. Select nombre From alumnos Where EXIST IN (Select nombre From inscripciones)",
      "c. Select nombre From alumnos Where nombre IN (Select * From inscripciones)",
      "d. Select nombre From alumnos Where codigo IN (Select codigo From inscripciones)",
    ],
    correcta: 3,
    explicacion:
      "La d es la única válida: con IN, la subconsulta debe devolver una sola columna compatible con el atributo comparado, cosa que no pasa con el SELECT * de la c. EXISTS no se compara contra un atributo (a) y 'EXIST IN' no existe (b).",
  },
  {
    id: 765,
    categoria: "sql",
    pregunta:
      "Indicar cuál consulta es válida, suponiendo que los atributos indicados figuran en la tabla utilizada",
    opciones: [
      "a. Select * From tabla Where saldo > sum(saldo)",
      "b. Select nombre, edad From tabla1 LEFT JOIN tabla2 Where edad > 20",
      "c. Select max(edad) From clientes Where nombre like 'Gar%'",
      "d. Select nombre, sum(saldo) From tabla Group by edad",
    ],
    correcta: 2,
    explicacion:
      "La c es válida: una agregación sola en el SELECT con un filtro en el WHERE. La a usa una agregación en el WHERE, la b no indica la condición del JOIN y la d proyecta un atributo que no está en el GROUP BY.",
  },
  {
    id: 766,
    categoria: "sql",
    pregunta: "Si en una consulta SQL se utiliza la cláusula UNION",
    opciones: [
      "a. Se debe usar una función de agregación",
      "b. Se debe utilizar un INNER JOIN en el FROM",
      "c. Se controla que un conjunto contenga un elemento que no pertenece al otro conjunto",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: UNION junta los resultados de dos consultas unión compatibles. No requiere agregaciones (a) ni JOIN (b), y no controla pertenencia (c).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 767,
    categoria: "sql",
    pregunta: "Si en una consulta SQL se utiliza la cláusula EXCEPT",
    opciones: [
      "a. Se debe usar una función de agregación",
      "b. Se debe utilizar un INNER JOIN en el FROM",
      "c. Se controla que un conjunto contenga un elemento que pertenece al otro conjunto",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: EXCEPT devuelve las tuplas de la primera consulta que no están en la segunda, es decir, la diferencia; la c describe más bien una intersección. No exige agregaciones (a) ni JOIN (b).",
  },
  {
    id: 769,
    categoria: "sql",
    pregunta:
      "Dadas las siguientes tablas\nNaves (idnave, nroserie, idcia, cant_max_pasajeros)\nCompañías (idcia, nombre, idpais)\nPaises (idpais, nombre)\n¿Qué devuelve la siguiente consulta?\nSELECT idcia, count(*)\nFROM naves, companias\nWHERE pais.nombre = 'Italia' AND naves.idcia = companias.idcia\nGROUP BY companias.nombre",
    opciones: [
      "a. Cantidad de naves por cada compañía",
      "b. Cantidad de naves por cada compañía de Italia",
      "c. Cantidad de naves de compañías italianas",
      "d. Cantidad de tuplas de la tabla Naves de las compañías italianas",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 6,
    explicacion:
      "Ninguna: la consulta es inválida, porque usa la tabla Paises en el WHERE sin incluirla en el FROM, y además proyecta idcia agrupando por nombre. No devuelve nada de lo propuesto (a, b, c y d).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 770,
    categoria: "sql",
    pregunta:
      "Dadas las siguientes tablas\nNaves (idnave, nroserie, idcia, cant_max_pasajeros)\nCompañías (idcia, nombre, idpais)\nPaises (idpais, nombre)\n¿Qué devuelve la siguiente consulta?\nSELECT count(*)\nFROM naves, companias\nWHERE pais.nombre = 'Noruega' AND naves.idcia = companias.idcia",
    opciones: [
      "a. Cantidad de naves total",
      "b. Cantidad de naves de Noruega",
      "c. Cantidad de naves de un país",
      "d. Cantidad de naves de todos los países",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 6,
    explicacion:
      "Ninguna: la tabla Paises no está en el FROM, por lo que la condición pais.nombre = 'Noruega' es inválida y la consulta no devuelve nada de lo propuesto (a, b, c y d).",
  },
  {
    id: 771,
    categoria: "sql",
    pregunta:
      "Dadas las siguientes tablas\nAviones (idavion, nroserie, idmodelo, idempresa, cantidad_asientos)\nEmpresas (idempresa, nombre, idpais)\nMarcas (idmarca, nombre, idpais)\nModelos (idmodelo, nombre, idmarca)\nPaises (idpais, nombre)\n¿Cuál de las siguientes consultas SQL devuelve la cantidad de aviones de cada compañía?",
    opciones: [
      "a. SELECT COUNT(*)\nFROM aviones\nGROUP BY idempresa",
      "b. SELECT e.nombre, COUNT(*)\nFROM aviones a INNER JOIN empresas e ON (a.idempresa = e.idempresa)\nGROUP BY e.idempresa",
      "c. SELECT e.nombre, COUNT(*)\nFROM aviones a, empresas e\nWHERE (a.idempresa = e.idempresa)\nGROUP BY e.idempresa",
      "d. SELECT e.idempresa, COUNT(*)\nFROM aviones a INNER JOIN empresas e ON (a.idempresa = e.idempresa)\nGROUP BY e.nombre",
    ],
    correcta: 0,
    explicacion:
      "La a agrupa por empresa y cuenta sus aviones. Las demás (b, c y d) proyectan un atributo que no figura en el GROUP BY, lo que las invalida.\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 772,
    categoria: "sql",
    pregunta:
      "Dadas las siguientes tablas\nAviones (idavion, nroserie, idmodelo, idempresa, cantidad_asientos)\nEmpresas (idempresa, nombre, idpais)\nMarcas (idmarca, nombre, idpais)\nModelos (idmodelo, nombre, idmarca)\nPaises (idpais, nombre)\n¿Cuál de las siguientes consultas SQL no devuelve la cantidad de aviones por compañía?",
    opciones: [
      "a. SELECT a.idempresa, COUNT(*)\nFROM aviones a\nGROUP BY a.idempresa",
      "b. SELECT e.idempresa, COUNT(*)\nFROM aviones a INNER JOIN empresas e ON (a.idempresa = e.idempresa)\nGROUP BY e.idempresa",
      "c. SELECT e.nombre, COUNT(*)\nFROM aviones a INNER JOIN empresas e ON (a.idempresa = e.idempresa)\nGROUP BY e.nombre",
      "d. SELECT e.nombre, COUNT(*)\nFROM aviones a INNER JOIN empresas e ON (a.idempresa = e.idempresa)\nGROUP BY e.idempresa",
    ],
    correcta: 3,
    explicacion:
      "La d proyecta e.nombre pero agrupa por e.idempresa: todo atributo del SELECT que no sea una agregación debe estar en el GROUP BY. En a, b y c el atributo proyectado coincide con el del agrupamiento.",
  },
  {
    id: 773,
    categoria: "sql",
    pregunta:
      "Dadas las siguientes tablas\nAviones (idavion, nroserie, idmodelo, idempresa, cantidad_asientos)\nEmpresas (idempresa, nombre, idpais)\nMarcas (idmarca, nombre, idpais)\nModelos (idmodelo, nombre, idmarca)\nPaises (idpais, nombre)\n¿Cuál de las siguientes consultas SQL devuelve la cantidad de asientos que tiene la empresa LATAM en aviones Boeing?",
    opciones: [
      "a. SELECT SUM(asientos)\nFROM aviones a INNER JOIN empresas e ON (a.idempresa = e.idempresa)\nINNER JOIN marcas ma ON (ma.idmarca = mo.idmarca)\nINNER JOIN modelos mo ON (mo.idmodelo = a.idmodelo)\nWHERE e.nombre = 'LATAM' AND ma.nombre = 'Boeing'",
      "b. SELECT SUM(asientos)\nFROM aviones a INNER JOIN modelos mo ON (mo.idmodelo = a.idmodelo)\nINNER JOIN marcas ma ON (ma.idmarca = mo.idmarca)\nWHERE ma.nombre = 'Boeing' AND a.idempresa IN (SELECT idempresa FROM empresas WHERE nombre = 'LATAM')",
      "c. SELECT SUM(asientos)\nFROM aviones a INNER JOIN modelos mo ON (mo.idmodelo = a.idmodelo)\nWHERE mo.idmarca IN (SELECT nombre FROM marcas WHERE nombre = 'Boeing')\nAND a.idempresa IN (SELECT idempresa FROM empresas WHERE nombre = 'LATAM')",
      "d. SELECT COUNT(asientos)\nFROM aviones a INNER JOIN modelos mo ON (mo.idmodelo = a.idmodelo)\nINNER JOIN marcas ma ON (ma.idmarca = mo.idmarca)\nWHERE ma.nombre = 'Boeing' AND a.idempresa IN (SELECT idempresa FROM empresas WHERE nombre = 'LATAM')",
    ],
    correcta: 1,
    explicacion:
      "La b suma los asientos de los aviones Boeing de LATAM. La a usa el alias mo antes de definirlo, la c compara idmarca contra nombres y la d cuenta en lugar de sumar.",
  },
  {
    id: 774,
    categoria: "sql",
    pregunta:
      "Dadas las siguientes tablas\nAviones (idavion, nroserie, idmodelo, idempresa, cantidad_asientos)\nEmpresas (idempresa, nombre, idpais)\nMarcas (idmarca, nombre, idpais)\nModelos (idmodelo, nombre, idmarca)\nPaises (idpais, nombre)\n¿Cuál de las siguientes consultas SQL devuelve la cantidad de asientos total de cada compañía en aviones brasileros?",
    opciones: [
      "a. SELECT e.idempresa, SUM(a.cantidad_asientos)\nFROM aviones a INNER JOIN empresas e ON (a.idempresa = e.idempresa)\nINNER JOIN paises p ON (p.idpais = e.idpais)\nWHERE p.nombre = 'BRASIL'\nGROUP BY e.idempresa",
      "b. SELECT e.idempresa, SUM(a.cantidad_asientos)\nFROM aviones a, empresas e, paises p\nWHERE p.nombre = 'BRASIL' AND (a.idempresa = e.idempresa) AND (p.idpais = e.idpais)\nGROUP BY e.idempresa",
      "c. SELECT e.idempresa, SUM(a.cantidad_asientos)\nFROM aviones a INNER JOIN empresas e ON (a.idempresa = e.idempresa)\nINNER JOIN modelo mo ON (mo.idmodelo = a.idmodelo)\nINNER JOIN marca ma ON (ma.idmarca = mo.idmarca)\nINNER JOIN paises p ON (p.idpais = e.idpais)\nWHERE p.nombre = 'BRASIL'\nGROUP BY e.idempresa",
      "d. SELECT e.idempresa, SUM(a.cantidad_asientos)\nFROM aviones a INNER JOIN empresas e ON (a.idempresa = e.idempresa)\nINNER JOIN modelo mo ON (mo.idmodelo = a.idmodelo)\nINNER JOIN marca ma ON (ma.idmarca = mo.idmarca)\nINNER JOIN paises p ON (p.idpais = ma.idpais)\nWHERE p.nombre = 'BRASIL'\nGROUP BY e.idempresa",
    ],
    correcta: 3,
    explicacion:
      "Un avión es brasilero por el país de su marca: hay que llegar a Paises a través de modelo y marca, con p.idpais = ma.idpais (d). Las demás (a, b y c) filtran por el país de la empresa.",
  },
  {
    id: 775,
    categoria: "sql",
    pregunta:
      "Dadas las siguientes tablas\nAviones (idavion, nroserie, idmodelo, idempresa, cantidad_asientos)\nEmpresas (idempresa, nombre, idpais)\nMarcas (idmarca, nombre, idpais)\nModelos (idmodelo, nombre, idmarca)\nPaises (idpais, nombre)\n¿Qué devuelve la siguiente consulta?\nSELECT p.nombre, a.nroserie\nFROM paises p LEFT JOIN marcas ma ON (ma.idpais = p.idpais)\nLEFT JOIN modelos mo ON (mo.idmarca = ma.idmarca)\nLEFT JOIN aviones a ON (a.idmodelo = mo.idmodelo)\nWHERE mo.nombre = 'AB319' AND p.nombre LIKE '%nia'",
    opciones: [
      "a. Los países que terminan en nia más el número de serie de los aviones AB319",
      "b. Los países que terminan en nia, más el número de serie de sus aviones",
      "c. Los países que incluyen nia, más el número de serie de sus aviones AB319",
      "d. Los países que incluyen nia, mostrando además el número de serie de sus aviones AB319",
      "e. Todos los países que terminan en nia, mostrando además el número de serie de sus aviones AB319 si los tuviera",
    ],
    correcta: 4,
    explicacion:
      "'%nia' filtra los países que terminan en 'nia', no los que lo incluyen (c y d), y los LEFT JOIN permiten que el país aparezca aunque no tenga aviones de ese modelo (e).\n\nSegún la clave de respuestas.",
  },
  {
    id: 776,
    categoria: "sql",
    pregunta:
      "Dadas las siguientes tablas\nAviones (idavion, nroserie, idmodelo, idempresa, cantidad_asientos)\nEmpresas (idempresa, nombre, idpais)\nModelos (idmodelo, nombre, idmarca)\n¿Qué devuelve la siguiente consulta?\nSELECT e.nombre\nFROM empresa e\nWHERE NOT EXIST (SELECT * FROM modelo\n    WHERE NOT EXIST (SELECT * FROM aviones\n        WHERE aviones.idmodelo = modelo.idmodelo AND aviones.idempresa = e.idempresa))",
    opciones: [
      "a. Mostrar las empresas que tienen aviones de todas las marcas",
      "b. Mostrar las empresas que tienen modelos de todos los aviones",
      "c. Mostrar las empresas que tienen aviones de todos los modelos",
      "d. Mostrar las empresas cuyos modelos de aviones están en la base de datos",
    ],
    correcta: 2,
    explicacion:
      "El doble NOT EXISTS expresa una división: empresas para las que no existe un modelo del cual no tengan ningún avión, es decir, que tienen aviones de todos los modelos (c). La consulta no involucra marcas (a).",
  },

  // SEGURIDAD E INTEGRIDAD DE DATOS
  {
    id: 801,
    categoria: "seguridad",
    pregunta: "El concepto de transacciones está ligado con",
    opciones: [
      "a. Asegurar integridad de los datos de una BD",
      "b. Evitar el acceso indebido de usuarios no autorizados al sistema",
      "c. Garantizar la posibilidad de ejecución de cualquier operación",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
    ],
    correcta: 0,
    explicacion:
      "Las transacciones existen para preservar la integridad (consistencia) de los datos (a). Evitar accesos indebidos es un tema de seguridad (b), y no garantizan que cualquier operación pueda ejecutarse (c).",
  },
  {
    id: 802,
    categoria: "seguridad",
    pregunta:
      "¿Cuál de las siguientes afirmaciones es verdadera sobre las transacciones?",
    opciones: [
      "a. Son un conjunto de operaciones que deben ejecutarse como una unidad atómica",
      "b. Pueden dejar los datos en estado inconsistente si se interrumpen",
      "c. No se ven afectadas por el aislamiento",
      "d. Una transacción no puede ser revertida una vez realizada",
      "e. Todas las anteriores",
    ],
    correcta: 0,
    explicacion:
      "Una transacción es una unidad lógica de trabajo: se ejecutan todas sus instrucciones o ninguna (a). Si se interrumpe se deshace, así que no deja la BD inconsistente (b) y sí puede revertirse (d). Además está sujeta al aislamiento (c).",
  },
  {
    id: 803,
    categoria: "seguridad",
    pregunta: "¿Qué se entiende por transacción ACID?",
    opciones: [
      "a. Un conjunto de operaciones que no afectan la integridad de la base de datos",
      "b. Un modelo que asegura que las operaciones sean atómicas, consistentes, aisladas y duraderas",
      "c. Un conjunto de propiedades que garantiza la seguridad y consistencia de las transacciones",
      "d. Un sistema de almacenamiento que elimina registros antiguos",
      "e. Ninguna de las anteriores",
    ],
    correcta: 2,
    explicacion:
      "ACID no es un modelo (b) sino el conjunto de propiedades que debe cumplir una transacción: atomicidad, consistencia, aislamiento y durabilidad (c).\n\nRespuesta de un teórico corregido.",
  },
  {
    id: 804,
    categoria: "seguridad",
    pregunta: "¿Cuál de las siguientes es parte del modelo ACID?",
    opciones: [
      "a. Atomicidad",
      "b. Consistencia",
      "c. Integridad",
      "d. Aislamiento",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Son correctas a, b y d. La cuarta propiedad es la durabilidad; 'integridad' (c) no forma parte de la sigla.",
  },
  {
    id: 805,
    categoria: "seguridad",
    pregunta:
      "'La ejecución aislada de la transacción conserva el estado consistente de la BD' corresponde con la propiedad de:",
    opciones: [
      "a. Atomicidad",
      "b. Concurrencia",
      "c. Aislamiento",
      "d. Durabilidad",
      "e. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Ninguna: es la definición de consistencia, que no figura entre las opciones. Ojo con la palabra 'aislada' del enunciado, que empuja a marcar aislamiento (c).",
  },
  {
    id: 807,
    categoria: "seguridad",
    pregunta: "Una transacción que alcanzó el estado de cometida",
    opciones: [
      "a. Cumple la propiedad de atomicidad",
      "b. Cumple la propiedad de durabilidad",
      "c. Cumple la propiedad de aislamiento",
      "d. Cumple la propiedad de consistencia",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Todas: si la transacción cometió es porque se ejecutó completa (a), aislada (c), dejó la BD consistente (d) y sus cambios son permanentes (b).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 808,
    categoria: "seguridad",
    pregunta: "Atomicidad",
    opciones: [
      "a. Asegura que una transacción se ejecute completamente si no hay errores",
      "b. Asegura que una transacción no interfiera con otra",
      "c. Asegura que una transacción finalizada no pueda volver a ejecutarse",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: la atomicidad asegura que se ejecuten todas las instrucciones de la transacción o ninguna, no solo que se complete cuando no hay errores (a). La b corresponde al aislamiento, y la c no describe ninguna propiedad.",
  },
  {
    id: 809,
    categoria: "seguridad",
    pregunta: "Consistencia",
    opciones: [
      "a. Asegura que una transacción se ejecute completamente si no hay errores",
      "b. Asegura que una transacción no interfiera con otra",
      "c. Asegura que una transacción finalizada no pueda volver a ejecutarse",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: la consistencia asegura que la transacción lleva la BD de un estado consistente a otro. La a se acerca a la atomicidad, la b describe al aislamiento y la c no es ninguna propiedad.",
  },
  {
    id: 810,
    categoria: "seguridad",
    pregunta: "La propiedad de aislamiento",
    opciones: [
      "a. Asegura que una transacción finalizada no puede volver a ejecutarse",
      "b. Asegura que una transacción interfiera con otra durante su ejecución",
      "c. Asegura que una transacción se ejecutó completamente si no hubo errores",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: el aislamiento asegura que una transacción no interfiera con otra, y la b dice justo lo contrario. La a y la c no lo describen.\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 811,
    categoria: "seguridad",
    pregunta: "La propiedad de durabilidad",
    opciones: [
      "a. Asegura que una transacción finalizada no puede volver a ejecutarse",
      "b. Asegura que una transacción no interfiera con otra durante su ejecución",
      "c. Asegura que una transacción se ejecutó completamente si no hubo errores",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: la durabilidad asegura que los cambios de una transacción cometida persisten aunque luego haya fallos. La b es el aislamiento, y la a y la c no la describen.",
  },
  {
    id: 812,
    categoria: "seguridad",
    pregunta: "La Propiedad de Durabilidad",
    opciones: [
      "a. Asegura que la ejecución de una transacción deja la BD consistente",
      "b. Garantiza la ejecución correcta de una transacción",
      "c. Asegura que los datos modificados quedarán persistentes sobre el dispositivo de memoria secundaria",
      "d. Hay más de una respuesta correcta",
      "e. Ninguna respuesta es correcta",
    ],
    correcta: 2,
    explicacion:
      "Es la definición de durabilidad (c): una vez que la transacción comete, sus cambios permanecen. La a corresponde a la consistencia, y no garantiza una ejecución correcta (b).",
  },
  {
    id: 813,
    categoria: "seguridad",
    pregunta: "La propiedad de durabilidad",
    opciones: [
      "a. Solo tiene sentido de aplicarse en entornos concurrentes",
      "b. Puede generar graves inconvenientes en un entorno monousuario si no es tenida en cuenta",
      "c. Es la propiedad más importante cuando se manipulan transacciones",
      "d. Ninguna de las anteriores es correcta",
    ],
    correcta: 1,
    explicacion:
      "La durabilidad importa también en entornos monousuario: sin ella se perderían cambios ya cometidos (b), así que no es exclusiva de los concurrentes (a). Ninguna propiedad ACID es 'la más importante' (c).\n\nSin corrección oficial. Una recopilación de alumnos marca la a, pero contradice la definición de las diapositivas: los cambios cometidos persisten 'incluso si hay fallos en el sistema', también con un solo usuario.",
    dudosa: true,
  },
  {
    id: 814,
    categoria: "seguridad",
    pregunta: "Atomicidad",
    opciones: [
      "a. Aplica en entornos monousuario",
      "b. Aplica en entornos concurrentes",
      "c. No aplica en entornos monousuario",
      "d. No aplica en entornos concurrentes",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Son correctas a y b: en cualquier entorno una transacción debe ejecutarse completa o no ejecutarse. Por eso fallan c y d.",
  },
  {
    id: 815,
    categoria: "seguridad",
    pregunta: "La propiedad de aislamiento",
    opciones: [
      "a. Se aplica en un ambiente monousuario",
      "b. Se aplica a veces en un ambiente concurrente",
      "c. No se aplica en un ambiente monousuario",
      "d. No se aplica en un ambiente concurrente",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 2,
    explicacion:
      "En un ambiente monousuario las transacciones se ejecutan de a una, así que no hay nada que aislar: vale la c y falla la a. En uno concurrente se aplica siempre, no 'a veces' (b y d).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 816,
    categoria: "seguridad",
    pregunta: "La propiedad de consistencia",
    opciones: [
      "a. Garantiza que una transacción no puede fallar",
      "b. Solo se aplica en ambientes concurrentes",
      "c. Garantiza el cometido de una transacción",
      "d. Solo se aplica en ambientes monousuario",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 6,
    explicacion:
      "Ninguna: la consistencia no evita fallos (a) ni garantiza que la transacción cometa (c), y se aplica en cualquier ambiente (b y d).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 817,
    categoria: "seguridad",
    pregunta: "La propiedad de consistencia",
    opciones: [
      "a. Garantiza que una transacción no puede fallar",
      "b. Garantiza que una transacción no va a abortar",
      "c. Garantiza el cometido de una transacción",
      "d. Garantiza que una transacción activa no fallará",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 6,
    explicacion:
      "Ninguna: la consistencia solo dice que la transacción, ejecutada completa y aislada, deja la BD en un estado consistente. No impide fallos (a y d) ni abortos (b), ni garantiza que cometa (c).",
  },
  {
    id: 818,
    categoria: "seguridad",
    pregunta: "La propiedad de consistencia",
    opciones: [
      "a. Se puede asegurar con el uso de una bitácora",
      "b. Se puede asegurar con el uso del método de doble paginación",
      "c. Se puede asegurar con el protocolo de HDE",
      "d. Se puede asegurar con el protocolo de dos fases",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 6,
    explicacion:
      "Ninguna: la bitácora y la doble paginación aseguran atomicidad (a y b); HDE y dos fases, aislamiento (c y d). La consistencia es responsabilidad de quien programa la transacción.",
  },
  {
    id: 819,
    categoria: "seguridad",
    pregunta: "Una transacción que alcanza el estado de parcialmente cometida",
    opciones: [
      "a. Puede volver a activa",
      "b. Debe cometer",
      "c. Debe fallar y abortar",
      "d. Más de una es correcta",
      "e. Ninguna es correcta",
    ],
    correcta: 4,
    explicacion:
      "Ninguna: desde parcialmente cometida puede cometer o fallar, pero ninguna de las dos cosas es obligatoria (b y c), y no puede volver a activa (a).",
  },
  {
    id: 820,
    categoria: "seguridad",
    pregunta: "Una transacción que alcanza el estado de Parcialmente Cometida",
    opciones: [
      "a. Puede Cometer",
      "b. Debe Cometer",
      "c. Puede Abortar",
      "d. Debe Fallar",
      "e. Hay más de una opción correcta",
    ],
    correcta: 4,
    explicacion:
      "Son correctas a y c: puede cometer, o fallar y terminar abortada. Ninguna de las dos cosas es obligatoria (b y d).\n\nRespuesta de un apunte de alumnos.",
  },
  {
    id: 821,
    categoria: "seguridad",
    pregunta: "Una transacción que alcanza el estado de fallada",
    opciones: [
      "a. Puede volver a activarse",
      "b. Puede alcanzar el estado Abortada",
      "c. Puede alcanzar el estado Cometido",
      "d. Todas las anteriores",
      "e. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Ninguna: una transacción fallada siempre termina abortada, así que la b falla por el 'puede' (es 'debe'). Nunca vuelve a activa (a) ni comete (c).",
  },
  {
    id: 822,
    categoria: "seguridad",
    pregunta: "Una transacción que alcanza el estado de abortada",
    opciones: [
      "a. Alcanzó el estado de parcialmente cometida",
      "b. Estuvo activa y desde ese estado abortó",
      "c. Nunca alcanzó el estado de cometida",
      "d. Puede haber fallado",
    ],
    correcta: 2,
    explicacion:
      "Cometida y abortada son estados finales excluyentes (c). No necesariamente pasó por parcialmente cometida (a), desde activa no se aborta directamente (b) y siempre pasa por fallada, no 'puede' (d).",
  },
  {
    id: 823,
    categoria: "seguridad",
    pregunta: "Una transacción que alcanza el estado de abortada",
    opciones: [
      "a. Puede volver a activa, si el protocolo de HDE lo permite",
      "b. Alcanzó el estado de parcialmente abortada y abortó por un fallo en el sistema",
      "c. Alcanzó el estado de fallada, posteriormente a haberse ejecutado total o parcialmente en memoria RAM",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 2,
    explicacion:
      "Para abortar siempre se pasa por el estado de fallada, desde activa o desde parcialmente cometida (c). Una transacción abortada no vuelve a activa (a), y el estado 'parcialmente abortada' no existe (b).",
  },
  {
    id: 824,
    categoria: "seguridad",
    pregunta: "Una transacción que alcanza el estado de abortada",
    opciones: [
      "a. Puede volver a activa",
      "b. Alcanzó el estado de parcialmente abortada",
      "c. Puede haber alcanzado el estado de fallada",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: no vuelve a activa (a), 'parcialmente abortada' no existe (b) y la c falla por el 'puede': necesariamente pasó por fallada.",
  },
  {
    id: 825,
    categoria: "seguridad",
    pregunta: "Una transacción que alcanza el estado de abortada",
    opciones: [
      "a. Puede volver a activa",
      "b. Puede haber alcanzado el estado de parcialmente cometida",
      "c. Puede haber alcanzado el estado de fallada",
      "d. Todas son correctas",
      "e. Más de una es correcta",
      "f. Ninguna es correcta",
    ],
    correcta: 1,
    explicacion:
      "Pudo fallar estando activa o ya parcialmente cometida (b). No vuelve a activa (a), y la c falla por el 'puede': para abortar debe haber pasado por fallada.",
  },
  {
    id: 826,
    categoria: "seguridad",
    pregunta: "Una transacción que alcanza el estado de cometida",
    opciones: [
      "a. Puede volver a activa",
      "b. Puede haber alcanzado el estado parcialmente cometido",
      "c. Puede haber fallado",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: cometida es un estado final, no vuelve a activa (a) ni pudo haber fallado (c). Y la b falla por el 'puede': necesariamente pasó por parcialmente cometida.",
  },
  {
    id: 830,
    categoria: "seguridad",
    pregunta: "¿Qué acción realiza el comando COMMIT?",
    opciones: [
      "a. Deshace los cambios de la transacción",
      "b. Guarda permanentemente los cambios de la transacción",
      "c. Bloquea la tabla",
      "d. Cierra la conexión con la base de datos",
      "e. Ninguna de las anteriores",
    ],
    correcta: 1,
    explicacion:
      "COMMIT confirma la transacción: sus cambios quedan persistentes (b). Deshacer los cambios es abortar la transacción (a), y no bloquea tablas (c) ni cierra la conexión (d).",
  },
  {
    id: 831,
    categoria: "seguridad",
    pregunta: "La condición de idempotencia",
    opciones: [
      "a. Asegura que una transacción puede ejecutarse indefinidas veces con el mismo resultado",
      "b. Asegura que una transacción que falla puede ejecutarse indefinidas veces con el mismo resultado",
      "c. Asegura que una transacción que se encuentra en bitácora puede ejecutarse indefinidas veces con el mismo resultado",
      "d. Todas las anteriores son correctas",
      "e. Algunas de las anteriores son correctas",
      "f. Ninguna de las anteriores es correcta",
    ],
    correcta: 4,
    explicacion:
      "Valen b y c: la idempotencia se da al rehacer o deshacer desde la bitácora, que es lo que pasa con una transacción que falla (b) o que está en la bitácora (c). Una transacción cualquiera ejecutada de nuevo no da el mismo resultado (a).\n\nSegún una recopilación de alumnos. Ambigua: la b también dice 'ejecutarse', así que leída al pie de la letra solo la c describe la idempotencia.",
    dudosa: true,
  },
  {
    id: 833,
    categoria: "seguridad",
    pregunta: "La propiedad de idempotencia",
    opciones: [
      "a. Se aplica sólo en entornos concurrentes",
      "b. Evita errores en la ejecución de transacciones",
      "c. Asegura la durabilidad de transacciones",
      "d. Restringe la consistencia de transacciones",
      "e. Asegura el aislamiento de transacciones",
      "f. Todas las anteriores",
      "g. Algunas de las anteriores",
      "h. Ninguna de las anteriores",
    ],
    correcta: 7,
    explicacion:
      "Ninguna: la idempotencia solo dice que rehacer o deshacer varias veces da el mismo resultado que hacerlo una vez. No depende del entorno (a), no evita errores (b) ni asegura o restringe propiedades ACID (c, d y e).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 834,
    categoria: "seguridad",
    pregunta: "La propiedad de idempotencia",
    opciones: [
      "a. Se puede aplicar cuando se utiliza el protocolo de Hora de Entrada",
      "b. Se puede aplicar cuando se utiliza el protocolo de bloqueo de dos fases",
      "c. Se puede aplicar en entornos monousuarios",
      "d. Se puede aplicar en el protocolo de doble paginación",
      "e. Todas las anteriores son válidas",
      "f. Algunas de las anteriores son válidas",
      "g. Ninguna de las anteriores es válida",
    ],
    correcta: 5,
    explicacion:
      "Valen a, b y c: se aplica con bitácora, en entornos monousuario o concurrentes (con HDE o dos fases). No en doble paginación (d), que no rehace ni deshace.\n\nSegún la clave de respuestas.",
  },
  {
    id: 835,
    categoria: "seguridad",
    pregunta: "El protocolo de bitácora",
    opciones: [
      "a. Asegura aislamiento de la transacción",
      "b. Asegura consistencia de la transacción",
      "c. Asegura durabilidad de la transacción",
      "d. Asegura atomicidad de la transacción",
      "e. Todas las anteriores",
    ],
    correcta: 3,
    explicacion:
      "La bitácora es un método de recuperación ante fallos: permite deshacer o rehacer transacciones para garantizar la atomicidad (d). El aislamiento (a) lo dan los protocolos de concurrencia, y la consistencia (b) depende de quien programa la transacción. La cátedra no toma la durabilidad (c): la trata en entornos concurrentes, resuelta por los protocolos de concurrencia (dos fases conservando los bloqueos exclusivos, o HDE con un bit en el dato). En teoría general el REDO de la bitácora sí aporta durabilidad, pero como no hay opción 'algunas', la cátedra espera solo la d.\n\nRespuesta de una recopilación de alumnos, coherente con las diapositivas 8.1 y 8.2.",
  },
  {
    id: 838,
    categoria: "seguridad",
    pregunta: "La modificación inmediata",
    opciones: [
      "a. Es más eficiente que la modificación diferida",
      "b. Es menos eficiente que la modificación diferida",
      "c. Es mejor que la doble paginación",
      "d. No tengo datos suficientes para responder",
    ],
    correcta: 3,
    explicacion:
      "Ninguna variante es mejor en general: depende de cuántas transacciones fallan, de la cantidad de escrituras, etc. (d). Por eso no se puede afirmar a, b ni c.",
  },
  {
    id: 839,
    categoria: "seguridad",
    pregunta: "Modificación inmediata",
    opciones: [
      "a. Genera una bitácora con más información que diferida",
      "b. Requiere de más procedimientos",
      "c. Es una variante de registro histórico",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 3,
    explicacion:
      "Todas: guarda también el valor viejo de cada dato (a), necesita UNDO además de REDO (b) y es una de las dos variantes de la bitácora o registro histórico (c).",
  },
  {
    id: 840,
    categoria: "seguridad",
    pregunta: "El protocolo de modificación inmediata de la BD",
    opciones: [
      "a. Genera una bitácora con menos información que el protocolo de modificación diferida",
      "b. Requiere de menos procedimientos para la recuperación que el protocolo de modificación diferida",
      "c. Es la peor variante del protocolo basado en registro histórico",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna, es al revés: la inmediata guarda más información, valor viejo y nuevo (a), y necesita más procedimientos, UNDO y REDO (b). Ninguna variante es 'la peor' (c).",
  },
  {
    id: 841,
    categoria: "seguridad",
    pregunta: "El protocolo de modificación diferida de la BD",
    opciones: [
      "a. Genera una bitácora con más información que el protocolo de modificación inmediata",
      "b. Requiere de más procedimientos para la recuperación que el protocolo de modificación inmediata",
      "c. Es la mejor variante del protocolo basado en registro histórico",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: la diferida guarda menos información, solo el valor nuevo (a), y solo necesita REDO (b). Que sea mejor o peor depende del caso (c).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 842,
    categoria: "seguridad",
    pregunta: "El protocolo de modificación diferida de la BD",
    opciones: [
      "a. Garantiza aislamiento en la ejecución de transacciones, utilizando para ello una bitácora",
      "b. Utiliza la operación UNDO en caso de fallo y luego de recuperarse, cuando en bitácora encuentra una transacción con COMMIT",
      "c. Se utiliza con el protocolo de HDE",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: la bitácora garantiza atomicidad, no aislamiento (a). En diferida no existe UNDO: a las transacciones con COMMIT se les aplica REDO (b). Y es un método de recuperación, que no está atado a HDE (c).",
  },
  {
    id: 844,
    categoria: "seguridad",
    pregunta:
      "Si una entrada en el registro de bitácora tiene el siguiente formato: '<T1, dato, valor anterior, valor nuevo>', entonces",
    opciones: [
      "a. Utiliza bitácora con modificación diferida",
      "b. Utiliza el protocolo de hora de entrada",
      "c. Utiliza bitácora con modificación inmediata",
      "d. Utiliza el protocolo de página en la sombra",
      "e. Hay más de una opción válida",
      "f. Todas las opciones anteriores son válidas",
      "g. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 2,
    explicacion:
      "La modificación inmediata guarda el valor anterior para poder deshacer (UNDO) los cambios ya escritos en la BD si la transacción falla (c). La diferida solo guarda el valor nuevo (a), y HDE y página en la sombra no usan estos registros (b y d).\n\nSegún las diapositivas (Clase 8.1), la modificación diferida no necesita el valor viejo y la inmediata sí. En un final de marzo 2023 un alumno marcó la a, sin corrección.",
  },
  {
    id: 845,
    categoria: "seguridad",
    pregunta:
      "Si una entrada en el registro de bitácora tiene el siguiente formato: '<T1, dato, valor nuevo>', entonces:",
    opciones: [
      "a. Utiliza bitácora con modificación diferida",
      "b. Utiliza el protocolo de hora de entrada",
      "c. Utiliza el protocolo de modificación inmediata",
      "d. Utiliza el protocolo de página en la sombra",
      "e. Hay más de una opción válida",
      "f. Todas las opciones anteriores son válidas",
      "g. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 0,
    explicacion:
      "En la modificación diferida no hay nada que deshacer, así que alcanza con guardar el valor nuevo (a). La inmediata guarda además el valor anterior (c).\n\nConfirmado en un final corregido.",
  },
  {
    id: 846,
    categoria: "seguridad",
    pregunta: "Un checkpoint",
    opciones: [
      "a. Se agrega en la técnica de doble paginación para indicar que todas las transacciones finalizaron correctamente",
      "b. Se agrega entre transacciones activas en un entorno monousuario",
      "c. Tiene asociada una lista de transacciones activas",
      "d. Todas las anteriores",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: los checkpoints son de la bitácora, no de la doble paginación (a). En monousuario se ponen cuando no hay transacción activa (b), y la lista de activas solo existe en entornos concurrentes (c).",
  },
  {
    id: 847,
    categoria: "seguridad",
    pregunta: "Un checkpoint",
    opciones: [
      "a. Puede ubicarse en cualquier lugar de la bitácora",
      "b. Debe contener una lista de transacciones activas",
      "c. Permite conservar la condición de idempotencia del esquema",
      "d. Asegura el tratamiento de deadlock en caso de que existiera",
    ],
    correcta: 0,
    explicacion:
      "Un checkpoint puede ubicarse en cualquier lugar de la bitácora (a). La lista de transacciones activas solo se necesita en entornos concurrentes, por eso no 'debe' contenerla (b). No tiene que ver con la idempotencia (c) ni con el deadlock (d).\n\nRespuesta confirmada por la cátedra en un ensayo de examen.",
  },
  {
    id: 848,
    categoria: "seguridad",
    pregunta: "Un checkpoint en ambientes concurrentes",
    opciones: [
      "a. Solo se genera si se utiliza el protocolo de HDE",
      "b. Solo se genera si se utiliza el protocolo de dos fases",
      "c. Se aplica en el protocolo de doble paginación",
      "d. Se coloca siempre entre dos transacciones, cuando ninguna está activa",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 6,
    explicacion:
      "Ninguna: el checkpoint pertenece a la bitácora (c) y no depende del protocolo de concurrencia (a y b). En un entorno concurrente puede haber transacciones activas, que se listan en el checkpoint (d).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 849,
    categoria: "seguridad",
    pregunta: "Un checkpoint en ambientes concurrentes",
    opciones: [
      "a. Solo se genera si no hay transacciones activas",
      "b. Solo se genera si hay a lo sumo 2 transacciones activas",
      "c. Se aplica en el protocolo de doble paginación",
      "d. No requiere el uso de bitácora",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 6,
    explicacion:
      "Ninguna: se puede generar con cualquier cantidad de transacciones activas, que quedan listadas (a y b). Es un registro de la bitácora (d) y no existe en doble paginación (c).",
  },
  {
    id: 850,
    categoria: "seguridad",
    pregunta: "La sentencia <CHECKPOINT Ti, Tj, Tk>",
    opciones: [
      "a. Indica que las instrucciones de bitácora anteriores a ella están persistidas en la BD",
      "b. Es correcta en un ambiente concurrente",
      "c. Es una sentencia incorrecta en un ambiente concurrente",
      "d. Hay más de una opción correcta",
      "e. Ninguna opción es válida",
    ],
    correcta: 1,
    explicacion:
      "En un ambiente concurrente el checkpoint lleva la lista de transacciones activas en ese momento, así que la sentencia es correcta (b) y falla la c. Lo de esas transacciones todavía no está necesariamente persistido (a).",
  },
  {
    id: 851,
    categoria: "seguridad",
    pregunta: "Utilizando el protocolo de doble paginación con checkpoint",
    opciones: [
      "a. En un entorno monousuario se pone luego de que termina una transacción",
      "b. En un entorno concurrente se tiene una lista de transacciones activas",
      "c. Indica desde dónde se debe revisar la bitácora",
      "d. Todas las anteriores",
      "e. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Ninguna: en doble paginación no existen los checkpoints, son un concepto de la bitácora. Las opciones a, b y c describen su uso con bitácora.",
  },
  {
    id: 853,
    categoria: "seguridad",
    pregunta: "El protocolo de doble paginación",
    opciones: [
      "a. Evita la pérdida de consistencia de la BD",
      "b. Asegura la atomicidad de una transacción",
      "c. Garantiza el aislamiento de una transacción",
      "d. Asegura la durabilidad de una transacción",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "La doble paginación (página en la sombra) es un método de recuperación: asegura que la transacción se refleje completa o no se refleje, es decir, la atomicidad (b).\n\nSegún la clave de respuestas, que no aclara cuáles opciones da por válidas.",
  },
  {
    id: 854,
    categoria: "seguridad",
    pregunta: "El protocolo de doble paginación",
    opciones: [
      "a. Puede utilizar el protocolo de Hora de Entrada",
      "b. Puede utilizar el protocolo dos fases",
      "c. Garantiza el aislamiento de una transacción",
      "d. Todas las anteriores son válidas",
      "e. Algunas de las anteriores son válidas",
      "f. Ninguna de las anteriores es válida",
    ],
    correcta: 3,
    explicacion:
      "Todas: la doble paginación puede combinarse con HDE (a) o con dos fases (b) para la concurrencia. La corrección da por válida también la c, que por teoría es discutible: el aislamiento lo dan los protocolos de concurrencia.\n\nRespuesta oficial de la cátedra (Moodle).",
  },
  {
    id: 855,
    categoria: "seguridad",
    pregunta: "El protocolo de doble paginación",
    opciones: [
      "a. Sólo admite bloqueos compartidos",
      "b. Sólo admite bloqueos exclusivos",
      "c. Permite resolver situaciones de deadlock",
      "d. No permite resolver situaciones de inanición",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 6,
    explicacion:
      "Ninguna: la doble paginación es un método de recuperación ante fallos. No trabaja con bloqueos (a y b) ni se ocupa del deadlock o de la inanición (c y d).",
  },
  {
    id: 857,
    categoria: "seguridad",
    pregunta:
      "El protocolo de aseguramiento de atomicidad en transacciones conocido como doble dispersión",
    opciones: [
      "a. Es más eficiente en la recuperación de datos en caso de error que el protocolo de bitácora",
      "b. Manipula dos tablas, una actual y una a la sombra",
      "c. Requiere dividir la BD en sectores o bloques lógicos y físicos",
      "d. Ninguna de las anteriores es correcta",
    ],
    correcta: 3,
    explicacion:
      "Ninguna, es una trampa del enunciado: el protocolo se llama doble paginación (página en la sombra), y 'doble dispersión' es una técnica de hashing. Por eso a, b y c no aplican.",
  },
  {
    id: 858,
    categoria: "seguridad",
    pregunta: "El protocolo de Hora de Entrada",
    opciones: [
      "a. Se aplica en casos de deadlock",
      "b. Se aplica en casos de inanición",
      "c. Solo admite bloqueos compartidos",
      "d. Admite bloqueos exclusivos",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 6,
    explicacion:
      "Ninguna: el protocolo de hora de entrada no usa bloqueos, ni compartidos ni exclusivos (c y d), por lo que no hay deadlock ni inanición que tratar (a y b).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 859,
    categoria: "seguridad",
    pregunta: "El protocolo de Hora de Entrada",
    opciones: [
      "a. Se aplica en ambientes monousuarios para tratar errores",
      "b. Asegura que una transacción no falle",
      "c. Garantiza el aislamiento de una transacción monousuaria",
      "d. Asegura la durabilidad de una transacción fallada",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 6,
    explicacion:
      "Ninguna: HDE es un protocolo de control de concurrencia. Solo tiene sentido en ambientes concurrentes (a y c), no evita que una transacción falle (b) ni se ocupa de la durabilidad (d).",
  },
  {
    id: 860,
    categoria: "seguridad",
    pregunta:
      "Una transacción que se ejecuta utilizando el protocolo de hora de entrada",
    opciones: [
      "a. Puede tener Commits y aborts en la bitácora",
      "b. Puede utilizar el protocolo de dos fases para controlar aislamiento",
      "c. Puede tener checkpoints en la bitácora",
      "d. Todas las anteriores son válidas",
      "e. Algunas de las anteriores son válidas",
      "f. La pregunta es incompatible con las opciones a, b y c",
    ],
    correcta: 4,
    explicacion:
      "Son válidas a y c: HDE controla el aislamiento y se combina con una bitácora para la atomicidad, con sus commits, aborts y checkpoints. No se combina con dos fases (b), que es el otro protocolo de aislamiento.\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 861,
    categoria: "seguridad",
    pregunta:
      "Sea una transacción cuya HDE es 14. Suponga que la transacción quiere escribir el dato Q, ¿en cuál de los siguientes casos la operación da éxito?",
    opciones: [
      "a. HR(Q) = 10, HW(Q) = 13",
      "b. HR(Q) = 15, HW(Q) = 13",
      "c. HR(Q) = 13, HW(Q) = 15",
      "d. Todas las anteriores son válidas",
      "e. Ninguna de las anteriores es válida",
    ],
    correcta: 0,
    explicacion:
      "Para escribir, la HDE debe ser mayor o igual que HR(Q) y que HW(Q), como pasa en la a. En la b falla HR (15 > 14) y en la c falla HW (15 > 14).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 862,
    categoria: "seguridad",
    pregunta:
      "Sea una transacción cuya HDE es 14. Suponga que la transacción quiere escribir el dato Q, ¿en cuál de los siguientes casos la operación da éxito?",
    opciones: [
      "a. HR(Q) = 15, HW(Q) = 13",
      "b. HR(Q) = 15, HW(Q) = 15",
      "c. HR(Q) = 13, HW(Q) = 15",
      "d. Todas las anteriores son válidas",
      "e. Ninguna de las anteriores es válida",
    ],
    correcta: 4,
    explicacion:
      "Ninguna: en los tres casos (a, b y c) HR(Q) o HW(Q) es mayor que 14, es decir, una transacción posterior ya leyó o escribió el dato, y la escritura se rechaza.",
  },
  {
    id: 863,
    categoria: "seguridad",
    pregunta:
      "Sea una Transacción con Hora de Entrada = 7. ¿Cuándo puede escribir el dato Q?",
    opciones: [
      "a. HR = 6, HW = 6",
      "b. HR = 5, HW = 6",
      "c. HR = 4, HW = 4",
      "d. Todos los anteriores",
      "e. Ninguno",
    ],
    correcta: 3,
    explicacion:
      "Todos: en los tres casos (a, b y c) la última lectura y la última escritura de Q son anteriores a la hora de entrada (7), así que la escritura procede.",
  },
  {
    id: 865,
    categoria: "seguridad",
    pregunta:
      "Dada la transacción T con hora de entrada 20 que intenta escribir el dato Q",
    opciones: [
      "a. Si HR(Q) = 19 y HW(Q) = 19 no se puede escribir",
      "b. Si HR(Q) = 21 y HW(Q) = 15 no se puede escribir",
      "c. Si HR(Q) = 19 y HW(Q) = 21 no se puede escribir",
      "d. Si HR(Q) = 22 y HW(Q) = 23 no se puede escribir",
      "e. Hay más de una respuesta correcta",
      "f. Ninguna respuesta es correcta",
    ],
    correcta: 4,
    explicacion:
      "Son correctas b, c y d: alcanza con que HR(Q) o HW(Q) sea mayor que la hora de entrada para que la escritura se rechace. En la a ambas son menores, así que sí se puede escribir.",
  },
  {
    id: 866,
    categoria: "seguridad",
    pregunta:
      "Sea una transacción cuya HDE es 14. Suponga que la transacción quiere leer el dato Q, ¿en cuál de los siguientes casos la operación da éxito?",
    opciones: [
      "a. HR(Q) = 10, HW(Q) = 13",
      "b. HR(Q) = 15, HW(Q) = 13",
      "c. HR(Q) = 13, HW(Q) = 13",
      "d. Todas las anteriores son válidas",
      "e. Algunas de las anteriores son válidas",
    ],
    correcta: 4,
    explicacion:
      "Por el algoritmo, la lectura solo compara contra HW(Q), que en los tres casos (a, b y c) es 13 < 14, por lo que todas deberían tener éxito. La respuesta oficial, sin embargo, es 'algunas'.\n\nRespuesta oficial de la cátedra (Moodle), aunque discutible.",
    dudosa: true,
  },
  {
    id: 867,
    categoria: "seguridad",
    pregunta: "El protocolo de dos fases",
    opciones: [
      "a. Sólo admite bloqueos compartidos",
      "b. Sólo admite bloqueos exclusivos",
      "c. Evita situaciones de deadlock",
      "d. Evita situaciones de inanición",
      "e. Todas las anteriores",
      "f. Algunas de las anteriores",
      "g. Ninguna de las anteriores",
    ],
    correcta: 6,
    explicacion:
      "Ninguna: el protocolo de dos fases admite bloqueos de ambos tipos (a y b) y garantiza seriabilidad, pero no evita el deadlock (c) ni la inanición (d).\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 868,
    categoria: "seguridad",
    pregunta: "El protocolo de concurrencia de dos fases",
    opciones: [
      "a. Asegura que la ejecución de una transacción mantendrá íntegra la BD sin que se produzca deadlock",
      "b. Podría mantener la integridad pero con existencia de deadlock",
      "c. Si genera deadlock se pierde la integridad de la BD",
      "d. Si genera deadlock la integridad de los datos se mantiene pero se genera inanición",
      "e. Ninguna es correcta",
    ],
    correcta: 1,
    explicacion:
      "Dos fases asegura la integridad, pero no evita el deadlock (b), por eso falla la a. Un deadlock no rompe la integridad (c) ni implica inanición (d): solo deja transacciones esperando entre sí.",
  },
  {
    id: 869,
    categoria: "seguridad",
    pregunta:
      "Dada una transacción T1 que obtiene un bloqueo exclusivo sobre el dato D1 y otra transacción T2 que obtiene un bloqueo exclusivo sobre el dato D2, entonces:",
    opciones: [
      "a. T1 no deberá esperar a que T2 libere el dato si desea leer D2",
      "b. T2 no deberá esperar a que T1 libere el dato si desea leer D1",
      "c. T1 no deberá esperar a que T2 libere el dato para poder escribir D2",
      "d. T2 no deberá esperar a que T1 libere el dato para poder escribir D1",
      "e. T1 deberá esperar a que T2 libere el dato si desea leer D2",
      "f. T2 deberá esperar a que T1 libere el dato si desea leer D1",
      "g. Hay más de una opción válida",
      "h. Todas las opciones anteriores son válidas",
      "i. Ninguna de las opciones anteriores es válida",
    ],
    correcta: 6,
    explicacion:
      "Son válidas e y f: un bloqueo exclusivo impide a las demás transacciones tanto leer como escribir el dato. Por eso fallan a, b, c y d.\n\nConfirmado en un final corregido.",
  },
  {
    id: 875,
    categoria: "seguridad",
    pregunta:
      "Ante dos transacciones concurrentes que generan un problema de integridad contra la BD",
    opciones: [
      "a. Es preferible que haya un deadlock a tener inconsistencia",
      "b. Es preferible que haya inconsistencia si el deadlock produce inanición",
      "c. Es preferible que haya inconsistencia antes que tener deadlock",
      "d. Todas las anteriores",
      "e. Ninguna de las anteriores",
    ],
    correcta: 0,
    explicacion:
      "La consistencia de la BD es lo primero (a): un deadlock se resuelve abortando una transacción, mientras que una inconsistencia deja datos incorrectos. Por eso nunca es preferible la inconsistencia (b y c).",
  },
  {
    id: 876,
    categoria: "seguridad",
    pregunta: "Si se produce deadlock con una transacción",
    opciones: [
      "a. Se puede producir inanición",
      "b. No se puede producir inanición",
      "c. Se debe abortar la ejecución de dicha transacción",
      "d. No se debe abortar la ejecución de dicha transacción",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: el planteo no se sostiene, porque un deadlock involucra al menos dos transacciones. Además se resuelve abortando alguna de ellas, no necesariamente 'dicha' transacción (c y d).\n\nRespuesta oficial de la cátedra (Moodle).",
  },
  {
    id: 877,
    categoria: "seguridad",
    pregunta: "Si se produce deadlock",
    opciones: [
      "a. Previamente se produjo inanición",
      "b. Previamente no se produjo inanición",
      "c. Se debe limitar el uso de bloqueos",
      "d. Se debe limitar el uso de bloqueos exclusivos",
      "e. Se debe limitar el uso de bloqueos compartidos",
      "f. Todas las anteriores",
      "g. Algunas de las anteriores",
      "h. Ninguna de las anteriores",
    ],
    correcta: 7,
    explicacion:
      "Ninguna: deadlock e inanición son problemas independientes, uno no implica ni excluye al otro (a y b). El deadlock se resuelve abortando una transacción, no limitando bloqueos (c, d y e).",
  },
  {
    id: 878,
    categoria: "seguridad",
    pregunta: "Si se produce inanición",
    opciones: [
      "a. Previamente se produjo deadlock",
      "b. Previamente no se produjo deadlock",
      "c. Se debe limitar el uso de bloqueos",
      "d. Se debe limitar el uso de bloqueos exclusivos",
      "e. Se debe limitar el uso de bloqueos compartidos",
      "f. Todas las anteriores",
      "g. Algunas de las anteriores",
      "h. Ninguna de las anteriores",
    ],
    correcta: 7,
    explicacion:
      "Ninguna: la inanición (una transacción que nunca consigue el dato) no depende de que haya habido o no deadlock (a y b), ni se resuelve limitando bloqueos (c, d y e).",
  },
  {
    id: 879,
    categoria: "seguridad",
    pregunta:
      "Si se produce inanición de una transacción en un ambiente monousuario",
    opciones: [
      "a. Se puede producir deadlock",
      "b. No se puede producir deadlock",
      "c. Se debe abortar la ejecución de dicha transacción",
      "d. No se debe abortar la ejecución de dicha transacción",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: en un ambiente monousuario no hay concurrencia, así que no puede haber inanición ni deadlock. El planteo no aplica y ninguna opción (a, b, c y d) vale.\n\nRespuesta oficial de la cátedra.",
  },
  {
    id: 881,
    categoria: "seguridad",
    pregunta: "Si se genera deadlock en un ambiente monousuario",
    opciones: [
      "a. Se puede producir inanición",
      "b. No puede producir inanición",
      "c. Se debe abortar la ejecución",
      "d. No se debe abortar la ejecución",
      "e. Algunas de las anteriores",
      "f. Ninguna de las anteriores",
    ],
    correcta: 5,
    explicacion:
      "Ninguna: en un ambiente monousuario las transacciones se ejecutan de a una, así que no puede generarse deadlock y las opciones a, b, c y d no aplican.",
  },
  {
    id: 882,
    categoria: "seguridad",
    pregunta: "La ocurrencia de deadlock no depende",
    opciones: [
      "a. De la cantidad de instrucciones de las transacciones",
      "b. Del uso de bitácora para recuperación de información",
      "c. Del uso del protocolo de la hora de entrada para recuperación de información",
      "d. Del uso de alguna técnica de recuperación de información cuando hay error en una transacción",
      "e. Todas las anteriores son válidas",
      "f. Ninguna de las anteriores",
    ],
    correcta: 4,
    explicacion:
      "Todas son válidas: el deadlock surge de cómo las transacciones piden bloqueos sobre los datos. No tiene que ver con su cantidad de instrucciones (a) ni con las técnicas de recuperación (b, c y d).",
  },
  {
    id: 883,
    categoria: "seguridad",
    pregunta: "La ocurrencia de deadlock depende:",
    opciones: [
      "a. De la lógica de las transacciones",
      "b. Exclusivamente del mal uso de protocolos de bloqueo",
      "c. Del uso de bitácora para recuperación de información",
      "d. Del uso de protocolo de la hora de entrada para recuperación de la información",
      "e. Del uso de alguna técnica de recuperación de información cuando hay error en una transacción",
    ],
    correcta: 0,
    explicacion:
      "Depende del orden en que las transacciones acceden a los datos, es decir, de su lógica (a). Puede ocurrir aun usando bien los protocolos de bloqueo (b), y no tiene que ver con las técnicas de recuperación (c, d y e).",
  },
  {
    id: 884,
    categoria: "seguridad",
    pregunta:
      "Una situación en la que dos o más transacciones se encuentran en estado simultáneo de espera, se define como:",
    opciones: [
      "a. Inanición",
      "b. Seriabilidad",
      "c. Deadlock",
      "d. Secuencialidad",
      "e. No corresponde",
    ],
    correcta: 4,
    explicacion:
      "Que varias transacciones esperen a la vez no alcanza para hablar de deadlock (c): para eso tienen que estar esperándose mutuamente. Tampoco es inanición (a), que es una transacción que nunca consigue el dato.\n\nRespuesta marcada en una recopilación de alumnos.",
    dudosa: true,
  },
  {
    id: 885,
    categoria: "seguridad",
    pregunta: "El retroceso en cascada",
    opciones: [
      "a. Ocurre en entornos monousuario",
      "b. Provoca deshacer trabajo",
      "c. Requiere que la transacción a retroceder no esté cometida",
      "d. Algunas de las anteriores",
      "e. Ninguna de las anteriores",
    ],
    correcta: 3,
    explicacion:
      "Son correctas b y c: al abortar una transacción hay que retroceder otras que usaron sus datos, lo que deshace trabajo, y solo se pueden retroceder las que no cometieron. La a falla porque solo ocurre en entornos concurrentes.",
  },
  {
    id: 886,
    categoria: "seguridad",
    pregunta:
      "La ejecución de un conjunto de transacciones es correcta cuando es seriable. Esto implica:",
    opciones: [
      "a. Producir el mismo resultado que una ejecución serial de las mismas transacciones, ejecutando una a la vez",
      "b. Producir el mismo resultado que una ejecución serial de las mismas transacciones, ejecutando más de una a la vez",
      "c. Producir distinto resultado que una ejecución serial de las mismas transacciones, ejecutando una a la vez",
      "d. Producir distinto resultado que una ejecución serial de las mismas transacciones, ejecutando más de una a la vez",
      "e. No corresponde",
    ],
    correcta: 0,
    explicacion:
      "Una planificación concurrente es seriable si produce el mismo resultado que alguna planificación en serie, es decir, que ejecutar las transacciones de a una (a). En serie no se ejecuta más de una a la vez (b y d), y el resultado no puede ser distinto (c).",
  },
];

// Grupos de preguntas similares: variantes de un mismo enunciado. Con "Incluir similares"
// desactivado aparece una sola pregunta de cada grupo, elegida al azar.
const gruposSimilares = [
  // CONCEPTOS FUNDAMENTALES
  [102, 103], // El diseño conceptual de una BD (sin importar su tamaño / solo para grandes BD)
  [106, 107], // Quiénes son / no son usuarios de una BD
  // MODELO CONCEPTUAL
  [204, 205, 206], // Cuando un modelo conceptual es legible / autoexplicativo / mínimo
  [213, 214], // Un identificador (modelo conceptual)
  [216, 217], // Una clave candidata / primaria en el modelo conceptual
  [218, 219, 220, 221], // Un atributo polivalente / compuesto / derivado: cardinalidades posibles
  [222, 223], // Un atributo polivalente / compuesto: debe aparecer en..., debe tener cardinalidad...
  [229, 230, 231], // Un atributo derivado: atenta contra la minimalidad
  [235, 236], // Definición de atributo derivado
  [237, 239], // Una relación entre dos entidades en un modelo conceptual
  [247, 248, 249, 250], // Ciclo entre tres entidades con tres relaciones muchos a muchos
  // MODELO LÓGICO
  [309, 311], // Identificadores compuestos / externos al pasar al modelo lógico
  [312, 313, 314, 315], // Una jerarquía se elimina al pasar al lógico relacional (sin importar la cobertura)
  [318, 319], // Jerarquía con cobertura (P,E) al pasar al lógico
  [320, 322], // Jerarquía con cobertura (P,S) al pasar al lógico
  [323, 324], // Jerarquía total y superpuesta al pasar al lógico
  [327, 328, 329], // Atributo derivado al pasar al modelo lógico
  [331, 333], // Atributo compuesto al pasar al modelo lógico
  [334, 335, 336], // Atributo polivalente al pasar al modelo lógico
  [337, 341], // Una relación recursiva en el modelo lógico relacional
  // MODELO FÍSICO
  [403, 404], // Una tabla en el modelo físico: es el resultado de...
  [405, 406], // Las tablas tienen una clave primaria
  [408, 409], // Una entidad en el esquema físico (el concepto no existe)
  [410, 412], // Identificadores en el modelo físico (el concepto no existe)
  [413, 414, 416, 417], // Atributos polivalentes / derivados / jerarquías en el modelo físico
  [421, 422, 423, 424], // Clave primaria / candidata / secundaria / foránea: 'fue identificador...'
  [434, 435, 436], // Una clave foránea: ¿secundaria, candidata o unívoca?
  [437, 438, 439, 440], // Una clave foránea en el modelo físico (finales 2023-2025)
  [448, 449, 450], // Relación uno a muchos al pasar al físico
  [453, 454], // Relación recursiva al pasar al modelo físico
  [456, 458, 459, 460], // Integridad referencial
  // NORMALIZACIÓN
  [501, 502], // Qué es / qué asegura la normalización
  [504, 505], // Definición de dependencia parcial / transitiva
  [510, 511, 512], // Un esquema físico / tabla sin dependencias parciales o transitivas
  [513, 514], // Una tabla que no está en 2FN / 5FN
  [516, 518, 520], // Un modelo / tabla en 3FN, BCNF o 4FN
  [524, 525], // Tabla ejemplo (atr1..atr5): ¿en qué forma normal está?
  // ÁLGEBRA RELACIONAL
  [601, 602], // Qué es el álgebra relacional
  [606, 609, 610], // Operadores del AR: unario/binario y equivalencias con SQL
  [617, 618, 619], // A |x| B da el mismo resultado que...
  [620, 621], // A U B / A – B: qué requieren
  [624, 625, 626, 627], // Unión / intersección / diferencia / SELECT entre dos tablas A y B
  [629, 630], // B – (A – B), A – (A – B) y A ∩ B
  [633, 634, 635, 636], // AR sobre Alumnos / Materias / Inscribe
  // SQL
  [701, 702], // Cláusulas obligatorias de una consulta SQL
  [704, 705, 706, 707, 709], // DDL: qué sentencias incluye
  [710, 711, 712, 713], // DML: qué puede o debe contener
  [715, 716, 717], // Comandos básicos de SQL
  [718, 719], // La cláusula DELETE
  [722, 723], // Funciones de agregación: sobre qué operan
  [724, 726, 727], // Funciones de agregación: dónde pueden aparecer
  [731, 732, 734], // SUM / AVG / MAX: GROUP BY y HAVING
  [740, 741], // LEFT JOIN vs INNER JOIN: cantidad de tuplas
  [742, 743, 744, 745, 746], // SELECT * FROM ... JOIN ... ON (A.id = B.id)
  [750, 751], // Orden más eficiente de un INNER JOIN (FK → PK)
  [754, 755, 756, 757, 758, 759], // La cláusula EXIST
  [761, 762, 763], // La cláusula IN
  [766, 767], // UNION / EXCEPT en SQL
  [769, 770], // Consultas sobre Naves / Compañías / Países
  [771, 772, 773, 774, 775, 776], // Consultas sobre Aviones / Empresas / Marcas / Modelos / Países
  // SEGURIDAD E INTEGRIDAD DE DATOS
  [802, 803, 804, 805, 807], // Transacciones y propiedades ACID
  [808, 809, 810, 811], // Atomicidad / consistencia / aislamiento / durabilidad: 'asegura que...'
  [812, 813], // La propiedad de durabilidad
  [814, 815, 816, 817], // Atomicidad / aislamiento / consistencia: en qué entornos aplican
  [819, 820, 821, 822, 823, 824, 825, 826], // Estados de una transacción
  [831, 833, 834], // La condición de idempotencia
  [839, 840, 841, 842], // Modificación inmediata vs diferida
  [844, 845], // Formato de las entradas de la bitácora
  [846, 847, 848, 849, 850, 851], // Checkpoints
  [853, 854, 855, 857], // El protocolo de doble paginación
  [858, 859, 860], // El protocolo de hora de entrada
  [861, 862, 863, 865, 866], // HDE: cuándo puede leer o escribir el dato Q
  [867, 868], // El protocolo de dos fases
  [875, 876, 877, 878], // Deadlock e inanición
  [879, 881], // Inanición / deadlock en ambiente monousuario
  [882, 883], // De qué depende la ocurrencia de deadlock
];
