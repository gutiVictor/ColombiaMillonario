const QUESTIONS_DATABASE = {
  categories: [
   {
  id: "geografia",
  name: "Geografía",
  icon: "🌎",
  questions: [
    // === LÍMITES Y DIVISIÓN POLÍTICA ===
    {
      difficulty: "easy",
      question: "¿Cuál es la capital de Colombia?",
      options: ["Medellín", "Cali", "Bogotá", "Barranquilla"],
      correct: 2,
    },
    {
      difficulty: "easy",
      question: "¿Con cuántos países comparte frontera terrestre Colombia?",
      options: ["3", "4", "5", "6"],
      correct: 2,
    },
    {
      difficulty: "easy",
      question: "¿Cuál de los siguientes países NO limita con Colombia?",
      options: ["Panamá", "Venezuela", "Ecuador", "Chile"],
      correct: 3,
    },
    {
      difficulty: "medium",
      question: "¿Cuál es el departamento más extenso de Colombia?",
      options: ["Antioquia", "Cundinamarca", "Amazonas", "Valle del Cauca"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Cuál es el único departamento colombiano que tiene costas tanto en el océano Pacífico como en el mar Caribe?",
      options: ["Chocó", "La Guajira", "Sucre", "Ninguno"],
      correct: 3,
    },
    {
      difficulty: "medium",
      question: "¿Cuál es la capital del departamento de Santander?",
      options: ["Bucaramanga", "Floridablanca", "Cúcuta", "Pamplona"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Cuál es el departamento más septentrional de Colombia?",
      options: ["Córdoba", "La Guajira", "Sucre", "Magdalena"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Cuántos departamentos tiene Colombia, incluyendo el Distrito Capital?",
      options: ["32", "33", "34", "35"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué tratado definió los límites marítimos entre Colombia y Nicaragua en el mar Caribe?",
      options: ["Tratado de Ralito", "Tratado Esguerra-Bárcenas", "Tratado de Letreros", "Tratado de Cartagena"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Cuál de los siguientes archipiélagos pertenece a Colombia en el océano Pacífico?",
      options: ["San Andrés", "Providencia", "Malpelo", "Rosario"],
      correct: 2,
    },

    // === RELIEVE Y ACCIDENTES GEOGRÁFICOS ===
    {
      difficulty: "easy",
      question: "¿Cuál es la cordillera más occidental de los Andes en Colombia?",
      options: ["Cordillera Central", "Cordillera Occidental", "Cordillera Oriental", "Sierra Nevada"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Cuál es el pico más alto de Colombia?",
      options: ["Nevado del Ruiz", "Pico Cristóbal Colón", "Nevado del Tolima", "Volcán Puracé"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿En qué región natural se encuentra el desierto de La Guajira?",
      options: ["Andina", "Caribe", "Orinoquía", "Amazónica"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué cordillera alberga el volcán más activo de Colombia en años recientes?",
      options: ["Cordillera Occidental", "Cordillera Central", "Cordillera Oriental", "Sierra Nevada de Santa Marta"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Cuál es la altitud aproximada del Nevado del Ruiz?",
      options: ["2.500 m", "3.700 m", "5.300 m", "6.100 m"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Qué formación montañosa separa las cuencas del río Magdalena y el río Cauca?",
      options: ["Cordillera Oriental", "Cordillera Central", "Cordillera Occidental", "Macizo Colombiano"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿En qué departamento se encuentra el Macizo Colombiano, considerado el 'corazón hidrográfico' del país?",
      options: ["Huila", "Cauca", "Nariño", "Putumayo"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Qué región natural ocupa la mayor extensión del territorio colombiano?",
      options: ["Andina", "Caribe", "Orinoquía", "Amazónica"],
      correct: 3,
    },
    {
      difficulty: "hard",
      question: "¿Cuál es el nombre del sistema montañoso que se encuentra al norte de Colombia, aislado de los Andes?",
      options: ["Serranía del Perijá", "Sierra Nevada de Santa Marta", "Montes de María", "Serranía de la Macarena"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Cuál de los siguientes no es un volcán activo en Colombia?",
      options: ["Nevado del Huila", "Galeras", "Cumbal", "Puracé"],
      correct: 0,
    },

    // === HIDROGRAFÍA ===
    {
      difficulty: "easy",
      question: "¿Cuál es el río más importante de Colombia por su longitud y caudal?",
      options: ["Cauca", "Magdalena", "Atrato", "Putumayo"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué río desemboca en el océano Pacífico y es clave para el departamento del Chocó?",
      options: ["Magdalena", "San Juan", "Atrato", "Cauca"],
      correct: 2,
    },
    {
      difficulty: "easy",
      question: "¿Cuál es el lago natural más grande de Colombia?",
      options: ["Lago de Tota", "Laguna de Guatavita", "Lago Calima", "Laguna de la Cocha"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Qué río forma parte de la frontera entre Colombia y Brasil?",
      options: ["Caquetá", "Guaviare", "Putumayo", "Vaupés"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Cuál de los siguientes ríos NO pertenece a la cuenca del Amazonas en Colombia?",
      options: ["Caquetá", "Guainía", "Putumayo", "Cauca"],
      correct: 3,
    },
    {
      difficulty: "medium",
      question: "¿Qué río atraviesa las ciudades de Medellín y Barranquilla?",
      options: ["Cauca", "Magdalena", "Nechí", "Samaná"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Cuál es el río más caudaloso de Colombia?",
      options: ["Magdalena", "Atrato", "Caquetá", "Putumayo"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿En qué cuenca hidrográfica se encuentra el río Guaviare?",
      options: ["Caribe", "Pacífico", "Amazonas", "Orinoco"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿Qué embalse es el más grande de Colombia por volumen de agua?",
      options: ["Embalse de Guavio", "Embalse de Betania", "Embalse de San Lorenzo", "Embalse del Peñol-Guatapé"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Cuál de los siguientes ríos desemboca directamente en el mar Caribe?",
      options: ["Sinú", "Cauca", "Magdalena", "Atrato"],
      correct: 2,
    },

    // === CLIMAS Y BIOMAS ===
    {
      difficulty: "easy",
      question: "¿Qué tipo de clima predomina en la región Caribe de Colombia?",
      options: ["Tropical seco", "Tropical húmedo", "Templado", "Páramo"],
      correct: 0,
    },
    {
      difficulty: "easy",
      question: "¿En qué región se encuentra el páramo más extenso de Colombia?",
      options: ["Andina", "Caribe", "Pacífica", "Amazónica"],
      correct: 0,
    },
    {
      difficulty: "easy",
      question: "¿Qué ecosistema se caracteriza por estar entre los 3.000 y 4.500 msnm en los Andes colombianos?",
      options: ["Selva", "Páramo", "Bosque seco", "Sabana"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Cuál es la ciudad colombiana más lluviosa del mundo según registros históricos?",
      options: ["Quibdó", "Lloró", "Buenaventura", "Tumaco"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué factor principal determina la variedad de pisos térmicos en Colombia?",
      options: ["Latitud", "Altitud", "Proximidad al mar", "Corrientes oceánicas"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué ciudad está ubicada en el piso térmico frío?",
      options: ["Cartagena", "Medellín", "Bogotá", "Cali"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿Cuál de los siguientes no es un piso térmico reconocido en Colombia?",
      options: ["Cálido", "Templado", "Frío", "Glacial"],
      correct: 3,
    },
    {
      difficulty: "hard",
      question: "¿Qué región colombiana tiene el mayor número de ecosistemas por unidad de área?",
      options: ["Pacífica", "Caribe", "Andina", "Amazónica"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿En qué departamento se encuentra el bioma de bosque seco tropical más representativo de Colombia?",
      options: ["Atlántico", "Bolívar", "Magdalena", "Cesar"],
      correct: 3,
    },
    {
      difficulty: "hard",
      question: "¿Qué ecosistema ocupa menos del 2% del territorio nacional pero alberga más del 40% de la biodiversidad de aves de Colombia?",
      options: ["Páramo", "Selva húmeda tropical", "Manglar", "Bosque andino"],
      correct: 0,
    },

    // === POBLACIÓN Y DISTRIBUCIÓN HUMANA ===
    {
      difficulty: "easy",
      question: "¿Cuál es la segunda ciudad más poblada de Colombia?",
      options: ["Cali", "Medellín", "Barranquilla", "Bucaramanga"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿En qué región se concentra la mayor parte de la población colombiana?",
      options: ["Caribe", "Pacífica", "Andina", "Orinoquía"],
      correct: 2,
    },
    {
      difficulty: "easy",
      question: "¿Cuál de las siguientes ciudades NO es capital de departamento?",
      options: ["Ibagué", "Manizales", "Soacha", "Pasto"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Qué departamento tiene la mayor proporción de población afrocolombiana?",
      options: ["Chocó", "Valle del Cauca", "Antioquia", "Cauca"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Cuál es la población aproximada de Colombia en 2025?",
      options: ["35 millones", "45 millones", "52 millones", "60 millones"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Qué ciudad es conocida como la 'capital del deporte' en Colombia?",
      options: ["Cali", "Medellín", "Barranquilla", "Pereira"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Cuál de los siguientes grupos étnicos NO es originario de Colombia?",
      options: ["Wayúu", "Emberá", "Mapuche", "Nukak"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿Qué departamento tiene la menor densidad poblacional de Colombia?",
      options: ["Vaupés", "Amazonas", "Vichada", "Guainía"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Cuál es el municipio más poblado de Colombia que no es capital de departamento?",
      options: ["Soacha", "Floridablanca", "Bello", "Envigado"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué porcentaje aproximado de la población colombiana vive en zonas urbanas?",
      options: ["60%", "70%", "80%", "90%"],
      correct: 2,
    },

    // === GEOGRAFÍA ECONÓMICA Y RECURSOS NATURALES ===
    {
      difficulty: "easy",
      question: "¿Cuál es el principal puerto marítimo de Colombia en el océano Pacífico?",
      options: ["Cartagena", "Barranquilla", "Santa Marta", "Buenaventura"],
      correct: 3,
    },
    {
      difficulty: "easy",
      question: "¿Qué recurso natural es más asociado con el departamento de Casanare?",
      options: ["Carbón", "Petróleo", "Café", "Esmeraldas"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿En qué departamento se produce la mayor parte del café de Colombia?",
      options: ["Tolima", "Huila", "Caldas", "Quindío"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué región es la principal productora de carbón en Colombia?",
      options: ["Caribe", "Andina", "Pacífica", "Orinoquía"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Cuál es el principal producto de exportación agrícola de Colombia?",
      options: ["Banano", "Café", "Azúcar", "Flores"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿En qué departamento se encuentran las minas de esmeraldas más importantes del mundo?",
      options: ["Boyacá", "Cundinamarca", "Antioquia", "Tolima"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué zona franca es la más grande de Colombia?",
      options: ["Zona Franca de Bogotá", "Zona Franca de Barranquilla", "Zona Franca del Pacífico", "Zona Franca de Cartagena"],
      correct: 3,
    },
    {
      difficulty: "hard",
      question: "¿Cuál de los siguientes NO es un corredor logístico nacional en Colombia?",
      options: ["Corredor del Magdalena", "Corredor del Cauca", "Corredor del Caribe", "Corredor del Pacífico"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Qué puerto colombiano maneja el mayor volumen de contenedores?",
      options: ["Santa Marta", "Cartagena", "Barranquilla", "Tumaco"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Qué región del país es clave para la producción de palma de aceite?",
      options: ["Caribe", "Andina", "Pacífica", "Orinoquía"],
      correct: 3,
    },

    // === DATOS GENERALES Y PUNTOS EXTREMOS ===
    {
      difficulty: "easy",
      question: "¿Cuál es el punto más oriental de Colombia?",
      options: ["Cabo de la Vela", "Punto de San José", "Río Guainía", "Cerro Azul"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿En qué océano desemboca el río Atrato?",
      options: ["Atlántico", "Pacífico", "Caribe", "Índico"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Cuál es la isla más grande de Colombia en el mar Caribe?",
      options: ["San Andrés", "Providencia", "Santa Catalina", "Isla de Tortuguilla"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Cuál es el punto más bajo de Colombia sobre el nivel del mar?",
      options: ["Costa Caribe", "Costa Pacífica", "Río Atrato", "Nivel del mar"],
      correct: 3,
    },
    {
      difficulty: "medium",
      question: "¿Cuál es la altitud promedio de Bogotá?",
      options: ["1.800 m", "2.600 m", "3.200 m", "4.000 m"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué municipio colombiano está ubicado más al sur del país?",
      options: ["Leticia", "Puerto Leguízamo", "Mitú", "Inírida"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Cuál es el departamento más joven de Colombia, creado en el siglo XXI?",
      options: ["San Andrés y Providencia", "Guainía", "Vaupés", "Ninguno"],
      correct: 3,
    },
    {
      difficulty: "hard",
      question: "¿Cuál de los siguientes no es un departamento insular de Colombia?",
      options: ["San Andrés y Providencia", "Malpelo", "Gorgona", "Tortuguilla"],
      correct: 3,
    },
    {
      difficulty: "hard",
      question: "¿Cuántas zonas horarias tiene Colombia?",
      options: ["1", "2", "3", "4"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué isla colombiana está más cerca de Centroamérica que del continente sudamericano?",
      options: ["Gorgona", "Malpelo", "San Andrés", "Providencia"],
      correct: 2,
    },
        // === PREGUNTAS ADICIONALES PARA COMPLETAR 100 ===
    // FÁCILES
    {
      difficulty: "easy",
      question: "¿Qué ciudad colombiana es conocida como la 'Ciudad de la Salsa'?",
      options: ["Cali", "Medellín", "Barranquilla", "Cartagena"],
      correct: 0,
    },
    {
      difficulty: "easy",
      question: "¿Cuál es el río que separa a Cúcuta de Venezuela?",
      options: ["Magdalena", "Táchira", "Catatumbo", "Arauca"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿En qué región de Colombia se encuentra el Parque Nacional Natural Tayrona?",
      options: ["Caribe", "Andina", "Pacífica", "Amazónica"],
      correct: 0,
    },
    {
      difficulty: "easy",
      question: "¿Cuál de los siguientes NO es un departamento de la región Andina?",
      options: ["Cundinamarca", "Tolima", "Huila", "La Guajira"],
      correct: 3,
    },

    // MEDIANAS
    {
      difficulty: "medium",
      question: "¿Qué departamento limita con el mayor número de otros departamentos en Colombia?",
      options: ["Antioquia", "Cundinamarca", "Boyacá", "Tolima"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Cuál es la capital del departamento del Vaupés?",
      options: ["Mitú", "Inírida", "Puerto Carreño", "Leticia"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Qué río es considerado sagrado por los pueblos indígenas del Cauca y ha sido foco de conflictos ambientales?",
      options: ["Cauca", "Magdalena", "Atrato", "Dagua"],
      correct: 2,
    },

    // DIFÍCILES
    {
      difficulty: "hard",
      question: "¿Cuál es el único departamento colombiano que pertenece a dos regiones naturales simultáneamente?",
      options: ["Norte de Santander", "Meta", "Magdalena", "Nariño"],
      correct: 3,
    },
    {
      difficulty: "hard",
      question: "¿En qué año fue reconocido el río Atrato como sujeto de derechos por la Corte Constitucional de Colombia?",
      options: ["2014", "2016", "2018", "2020"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Qué formación geológica subyace bajo gran parte de la Sabana de Bogotá?",
      options: ["Placa de Nazca", "Macizo de Guiana", "Cuenca de Bogotá", "Escudo Amazónico"],
      correct: 2,
    },
  ],
},

    // Historia -------------------------------------------------------------------------

    {
  id: "historia_colombia",
  name: "Historia de Colombia",
  icon: "📜",
  questions: [
    // === FÁCIL (34 preguntas) ===
    {
      difficulty: "easy",
      question: "¿En qué año se proclamó la independencia de Colombia del dominio español?",
      options: ["1810", "1819", "1821", "1830"],
      correct: 0,
    },
    {
      difficulty: "easy",
      question: "¿Quién es considerado el 'Libertador' de Colombia?",
      options: ["Francisco de Paula Santander", "Simón Bolívar", "Antonio Nariño", "José María Córdova"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué evento histórico ocurrió el 20 de julio de 1810 en Bogotá?",
      options: ["Batalla de Boyacá", "Grito de Independencia", "Fundación de Bogotá", "Abolición de la esclavitud"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Cuál fue la primera capital de la Nueva Granada?",
      options: ["Cartagena", "Medellín", "Bogotá", "Tunja"],
      correct: 2,
    },
    {
      difficulty: "easy",
      question: "¿Qué cultura prehispánica habitó en la región del altiplano cundiboyacense?",
      options: ["Tairona", "Muisca", "Quimbaya", "Zenú"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿En qué año se libró la Batalla de Boyacá?",
      options: ["1810", "1815", "1819", "1821"],
      correct: 2,
    },
    {
      difficulty: "easy",
      question: "¿Qué país formó parte, junto con Colombia, Venezuela y Ecuador, de la Gran Colombia?",
      options: ["Perú", "Panamá", "Chile", "Brasil"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Quién fue el primer presidente de la República de Colombia tras la disolución de la Gran Colombia?",
      options: ["Simón Bolívar", "Francisco de Paula Santander", "Tomás Cipriano de Mosquera", "José Hilario López"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿En qué siglo llegó la conquista española al territorio de la actual Colombia?",
      options: ["XIV", "XV", "XVI", "XVII"],
      correct: 2,
    },
    {
      difficulty: "easy",
      question: "¿Qué metal fue muy valorado por los muiscas y usado en ofrendas como el oro de la leyenda de El Dorado?",
      options: ["Plata", "Cobre", "Oro", "Hierro"],
      correct: 2,
    },
    {
      difficulty: "easy",
      question: "¿Qué ciudad fue fundada por Gonzalo Jiménez de Quesada en 1538?",
      options: ["Cartagena", "Medellín", "Bogotá", "Cali"],
      correct: 2,
    },
    {
      difficulty: "easy",
      question: "¿En qué año se separó Panamá de Colombia?",
      options: ["1900", "1903", "1910", "1914"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué presidente colombiano abolió la esclavitud en 1851?",
      options: ["José Hilario López", "Tomás Cipriano de Mosquera", "Rafael Núñez", "Mariano Ospina Rodríguez"],
      correct: 0,
    },
    {
      difficulty: "easy",
      question: "¿Qué partido político fue fundado en Colombia en 1849 junto con el Partido Conservador?",
      options: ["Partido Comunista", "Partido Liberal", "Partido Social de Unidad", "Partido de la U"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué ciudad fue clave en la lucha independentista y es conocida como 'La Heroica'?",
      options: ["Bogotá", "Cartagena", "Medellín", "Tunja"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué tratado permitió a EE.UU. construir el Canal de Panamá tras la separación de Panamá?",
      options: ["Tratado Hay-Bunau-Varilla", "Tratado Mallarino-Bidlack", "Tratado de Ralito", "Tratado de Letreros"],
      correct: 0,
    },
    {
      difficulty: "easy",
      question: "¿Qué figura de la independencia fue apodada 'El Hombre de las Leyes'?",
      options: ["Simón Bolívar", "Antonio Nariño", "Camilo Torres", "Francisco de Paula Santander"],
      correct: 3,
    },
    {
      difficulty: "easy",
      question: "¿Quién tradujo a español los Derechos del Hombre y del Ciudadano en Colombia?",
      options: ["Simón Bolívar", "Antonio Nariño", "José Félix de Restrepo", "Manuel del Socorro Rodríguez"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿En qué siglo se dio la Guerra de los Mil Días?",
      options: ["XVII", "XVIII", "XIX", "XX"],
      correct: 3,
    },
    {
      difficulty: "easy",
      question: "¿Qué evento marcó el inicio del Frente Nacional en Colombia?",
      options: ["La Violencia", "El Bogotazo", "El Pacto de Benidorm", "El Plebiscito de 1957"],
      correct: 3,
    },
    {
      difficulty: "easy",
      question: "¿Qué presidente colombiano impulsó la Constitución de 1886?",
      options: ["Rafael Núñez", "Miguel Antonio Caro", "José Manuel Marroquín", "Carlos Holguín"],
      correct: 0,
    },
    {
      difficulty: "easy",
      question: "¿En qué ciudad se proclamó la primera Junta de Gobierno en 1810?",
      options: ["Cartagena", "Bogotá", "Tunja", "Popayán"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué cultura precolombina es conocida por sus tumbas en forma de ataúdes antropomorfos?",
      options: ["San Agustín", "Tairona", "Quimbaya", "Tierradentro"],
      correct: 3,
    },
    {
      difficulty: "easy",
      question: "¿Qué río fue clave en las rutas de los conquistadores españoles hacia el interior del país?",
      options: ["Magdalena", "Cauca", "Atrato", "Orinoco"],
      correct: 0,
    },
    {
      difficulty: "easy",
      question: "¿En qué año entró en vigor la Constitución Política de Colombia actual?",
      options: ["1986", "1991", "1995", "2000"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué ciudad fue fundada por Pedro de Heredia en 1533?",
      options: ["Barranquilla", "Cartagena", "Santa Marta", "Mompox"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué presidente fue asesinado en 1948 y desató el Bogotazo?",
      options: ["Jorge Eliécer Gaitán", "Laureano Gómez", "Mariano Ospina Pérez", "Eduardo Santos"],
      correct: 0,
    },
    {
      difficulty: "easy",
      question: "¿Qué grupo indígena habitó la Sierra Nevada de Santa Marta?",
      options: ["Muisca", "Quimbaya", "Tairona", "Zenú"],
      correct: 2,
    },
    {
      difficulty: "easy",
      question: "¿En qué departamento se encuentra el Parque Arqueológico de San Agustín?",
      options: ["Cauca", "Huila", "Nariño", "Putumayo"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué nombre recibió el período de conflicto bipartidista entre 1948 y 1958?",
      options: ["La Independencia", "La Guerra de los Mil Días", "La Violencia", "El Frente Nacional"],
      correct: 2,
    },
    {
      difficulty: "easy",
      question: "¿Qué tratado firmó Colombia con Estados Unidos en 1846 sobre tránsito por el istmo de Panamá?",
      options: ["Tratado de Ralito", "Tratado Mallarino-Bidlack", "Tratado Hay-Herrán", "Tratado de Benidorm"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué movimiento social reclamaba tierras en el campo colombiano en la década de 1920?",
      options: ["La Unión Patriótica", "El Partido Liberal", "La Liga de Campesinos", "La Confederación Nacional Agraria"],
      correct: 3,
    },
    {
      difficulty: "easy",
      question: "¿Qué nombre recibía el territorio colombiano durante la colonia española?",
      options: ["Virreinato del Perú", "Virreinato de Nueva Granada", "Capitanía General de Venezuela", "Real Audiencia de Quito"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué ciudad fue declarada Patrimonio de la Humanidad por su centro histórico amurallado?",
      options: ["Bogotá", "Cartagena", "Medellín", "Santa Fe de Antioquia"],
      correct: 1,
    },

    // === MEDIO (33 preguntas) ===
    {
      difficulty: "medium",
      question: "¿Qué tratado reconoció la independencia de Colombia ante España en 1830?",
      options: ["Tratado de Ralito", "Tratado de Madrid", "Tratado de Utrecht", "Tratado de Letreros"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué presidente lideró la Regeneración que culminó en la Constitución de 1886?",
      options: ["Miguel Antonio Caro", "Rafael Núñez", "José Manuel Marroquín", "Manuel Antonio Sanclemente"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿En qué año se disolvió oficialmente la Gran Colombia?",
      options: ["1828", "1830", "1831", "1832"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Qué figura lideró la rebelión de los Comuneros en 1781?",
      options: ["Antonio Nariño", "José Antonio Galán", "Camilo Torres", "Francisco de Paula Santander"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Cuál fue la causa principal del conflicto entre liberales y conservadores en el siglo XIX?",
      options: ["La esclavitud", "El federalismo vs centralismo", "El control del ejército", "La invasión extranjera"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué año marcó el inicio de la Guerra de los Mil Días?",
      options: ["1898", "1899", "1900", "1901"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué ideología promovía el Partido Liberal en el siglo XIX en Colombia?",
      options: ["Centralismo y religión", "Federalismo y laicismo", "Monarquismo y tradición", "Socialismo y colectivismo"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Quién fue el primer gobernante de la Nueva Granada tras la independencia en 1810?",
      options: ["José Miguel Pey", "Antonio Nariño", "Camilo Torres", "Simón Bolívar"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Qué ciudad fue capital provisional durante la primera república en 1811?",
      options: ["Tunja", "Cartagena", "Medellín", "Popayán"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Qué ley estableció el sufragio universal masculino en Colombia en 1853?",
      options: ["Ley de Reforma", "Constitución de 1853", "Ley Mosquera", "Ley de Manumisión"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué evento ocurrió en Colombia en 1957 además del plebiscito?",
      options: ["Elección de Rojas Pinilla", "Firma del Pacto de Benidorm", "Creación del Frente Nacional", "Reforma agraria"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué presidente fue derrocado por el golpe de Estado de 1953?",
      options: ["Laureano Gómez", "Roberto Urdaneta", "Gustavo Rojas Pinilla", "Alberto Lleras Camargo"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Qué nombre recibió el acuerdo entre liberales y conservadores para alternar el poder entre 1958 y 1974?",
      options: ["Pacto de San Carlos", "Frente Nacional", "Pacto de Benidorm", "Acuerdo de Chicoral"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué cultura prehispánica destacó por su orfebrería en oro en el suroeste de Colombia?",
      options: ["Muisca", "Quimbaya", "Tairona", "Calima"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿En qué año se firmó el Concordato con la Santa Sede que dio poder a la Iglesia en Colombia?",
      options: ["1862", "1873", "1887", "1891"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Qué presidente impulsó la separación entre Iglesia y Estado en la Constitución de 1863?",
      options: ["Tomás Cipriano de Mosquera", "José Hilario López", "Manuel Murillo Toro", "Rafael Núñez"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Qué evento desató la masacre de las bananeras en 1928?",
      options: ["Huelga de obreros de la UFC", "Invasión de Panamá", "Guerra con Perú", "Levantamiento indígena"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Qué escritor colombiano denunció la masacre de las bananeras en su novela 'Cien años de soledad'?",
      options: ["Álvaro Mutis", "Gabriel García Márquez", "Jorge Isaacs", "Fernando Vallejo"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué nombre recibió el tratado que intentó EE.UU. firmar con Colombia en 1903 para construir el canal en Panamá?",
      options: ["Tratado Hay-Bunau-Varilla", "Tratado Hay-Herrán", "Tratado Mallarino-Bidlack", "Tratado de Benidorm"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué personaje fue conocido como 'El Centauro de la Ley'?",
      options: ["Simón Bolívar", "Tomás Cipriano de Mosquera", "Rafael Núñez", "José María Obando"],
      correct: 3,
    },
    {
      difficulty: "medium",
      question: "¿En qué año se produjo la masacre del Palacio de Justicia?",
      options: ["1984", "1985", "1986", "1987"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué grupo guerrillero se fundó en Colombia en 1964?",
      options: ["ELN", "FARC", "M-19", "EPL"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué presidente colombiano recibió el Premio Nobel de la Paz en 2016?",
      options: ["Álvaro Uribe", "Juan Manuel Santos", "Ernesto Samper", "Iván Duque"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué tratado de paz se firmó en 2016 entre el gobierno colombiano y las FARC?",
      options: ["Acuerdo de La Habana", "Pacto de Chicoral", "Tratado de Cartagena", "Convenio de Bogotá"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Qué figura religiosa fue clave en la reconciliación durante 'La Violencia'?",
      options: ["Monseñor Builes", "Monseñor López", "Monseñor Concha", "Monseñor Pimiento"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Qué año marcó el fin del Frente Nacional?",
      options: ["1968", "1970", "1974", "1978"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Qué presidente ordenó el asalto al Palacio de Justicia en 1985?",
      options: ["Belisario Betancur", "Virgilio Barco", "Julio César Turbay", "Ernesto Samper"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Qué ciudad fue el epicentro del levantamiento del M-19 en 1985?",
      options: ["Medellín", "Cali", "Bogotá", "Cartagena"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Qué nombre recibió el plan de desarrollo del presidente Alfonso López Michelsen en los años 70?",
      options: ["Plan Vallejo", "Plan de Integración Nacional", "Plan de Renovación Moral", "Plan de Metas"],
      correct: 3,
    },
    {
      difficulty: "medium",
      question: "¿Qué tratado definió los límites con Venezuela en 1941?",
      options: ["Tratado Vásquez-Sucre", "Tratado López de Mesa-Gil Borges", "Tratado de Letreros", "Tratado de Madrid"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué presidente implementó la política de 'Seguridad Democrática'?",
      options: ["Ernesto Samper", "Andrés Pastrana", "Álvaro Uribe", "Juan Manuel Santos"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿En qué año se realizó el primer censo nacional en Colombia?",
      options: ["1825", "1835", "1843", "1851"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Qué movimiento indígena se reivindicó en el Cauca durante el siglo XX?",
      options: ["Movimiento Nasa", "Movimiento Emberá", "Movimiento Wayúu", "Movimiento Guambiano"],
      correct: 0,
    },

    // === DIFÍCIL (33 preguntas) ===
    {
      difficulty: "hard",
      question: "¿Qué nombre recibió la primera constitución republicana de Colombia en 1811?",
      options: ["Constitución de Cúcuta", "Acta de Federación de las Provincias Unidas", "Constitución de Tunja", "Carta de Cartagena"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Cuál fue el primer periódico publicado en Colombia en 1791?",
      options: ["El Tiempo", "El Espectador", "Papel Periódico de la Ciudad de Santafé", "La Gaceta de Colombia"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿Qué tratado firmaron Colombia y Costa Rica en 1928 para delimitar sus fronteras marítimas?",
      options: ["Tratado Vázquez-Ulloa", "Tratado Gutiérrez-Lloreda", "Tratado Echandía-Fernández", "Tratado Arias-Calderón"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué líder campesino fue asesinado en 1960 y es considerado precursor de las FARC?",
      options: ["Jesús María Valle", "Manuel Marulanda", "Pedro Antonio Marín", "Luis Napoleón Gaitán"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿En qué año se produjo la llamada 'Noche de los lápices' en Colombia?",
      options: ["1958", "1962", "1971", "1977"],
      correct: 3,
    },
    {
      difficulty: "hard",
      question: "¿Qué nombre recibía el sistema electoral durante el Frente Nacional?",
      options: ["Voto censitario", "Paridad", "Paridad bipartidista", "Turno conservador-liberal"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿Qué constitución estableció el federalismo extremo en Colombia en el siglo XIX?",
      options: ["Constitución de 1832", "Constitución de 1853", "Constitución de 1858", "Constitución de 1863"],
      correct: 3,
    },
    {
      difficulty: "hard",
      question: "¿Qué presidente ordenó la Operación Soberanía en 1980 contra la guerrilla en el Caquetá?",
      options: ["Julio César Turbay", "Belisario Betancur", "Virgilio Barco", "Ernesto Samper"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué ley de 1993 permitió la participación política de exguerrilleros tras la desmovilización del M-19?",
      options: ["Ley 100", "Ley 100 de 1993", "Ley de Justicia y Paz", "Ley de Amnistía"],
      correct: 3,
    },
    {
      difficulty: "hard",
      question: "¿Qué evento desató la renuncia del presidente Ernesto Samper en 1998?",
      options: ["Ninguno, terminó su mandato", "Escándalo de los falsos positivos", "Proceso 8000", "Crisis del narcotráfico"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué año marcó la primera elección popular de alcaldes en Colombia?",
      options: ["1986", "1988", "1990", "1992"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Qué nombre recibía el impuesto que causó la rebelión de los Comuneros en 1781?",
      options: ["Almojarifazgo", "Armada de Barlovento", "Estanco del tabaco", "Alcabala"],
      correct: 3,
    },
    {
      difficulty: "hard",
      question: "¿Qué tratado firmó Colombia con Jamaica en 1993 sobre zonas marítimas?",
      options: ["Tratado de San Andrés", "Tratado sobre Delimitación Marítima", "Tratado de Cooperación", "Tratado de Bocas de Ceniza"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Qué presidente fue el primero en ser elegido bajo la Constitución de 1991?",
      options: ["César Gaviria", "Ernesto Samper", "Andrés Pastrana", "Belisario Betancur"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué nombre recibió la operación militar que rescató a los rehenes de las FARC en 2008?",
      options: ["Operación Jaque", "Operación Fénix", "Operación Sable", "Operación Cóndor"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué líder del M-19 se convirtió en alcalde de Bogotá y luego en presidente?",
      options: ["Gustavo Petro", "Antanas Mockus", "Claudia López", "Enrique Peñalosa"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿En qué año se aprobó el divorcio en Colombia?",
      options: ["1968", "1976", "1987", "1991"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿Qué decreto de 1851 abolió la esclavitud en Colombia?",
      options: ["Decreto 199", "Decreto de Manumisión", "Decreto Mosquera", "Decreto López"],
      correct: 3,
    },
    {
      difficulty: "hard",
      question: "¿Qué nombre recibía el sistema de explotación indígena durante la colonia en el que se les obligaba a trabajar a cambio de 'protección'?",
      options: ["Encomienda", "Mita", "Resguardo", "Hacienda"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué batalla selló la independencia del sur de Colombia en 1822?",
      options: ["Boyacá", "Pichincha", "Carabobo", "Junín"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Qué figura fue gobernadora del Cauca y defensora de los derechos indígenas en el siglo XX?",
      options: ["Esmeralda Arboleda", "Josefina Valencia", "Lucía Cuero", "Petrona Hernández"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿Qué año se aprobó el voto femenino en Colombia?",
      options: ["1930", "1944", "1954", "1957"],
      correct: 3,
    },
    {
      difficulty: "hard",
      question: "¿Qué presidente ordenó el bombardeo a Palacio de Nariño en 1957 contra Rojas Pinilla?",
      options: ["Laureano Gómez", "Alberto Lleras Camargo", "Guillermo León Valencia", "Carlos Lleras Restrepo"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Qué tratado firmó Colombia con Perú en 1922 cediendo tierras en la Amazonía?",
      options: ["Tratado Salomón-Lozano", "Tratado Larrea-Gual", "Tratado de Río de Janeiro", "Tratado Vásquez-Ulloa"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué nombre recibía el grupo paramilitar fundado por Carlos Castaño en los años 90?",
      options: ["MAS", "ACCU", "AUC", "Autodefensas Campesinas"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Qué año se fundó la Universidad Nacional de Colombia?",
      options: ["1867", "1870", "1872", "1880"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué presidente creó el DAS (Departamento Administrativo de Seguridad)?",
      options: ["Alfonso López Pumarejo", "Mariano Ospina Pérez", "Laureano Gómez", "Gustavo Rojas Pinilla"],
      correct: 3,
    },
    {
      difficulty: "hard",
      question: "¿Qué nombre recibió el programa de reforma agraria impulsado por Alfonso López Pumarejo en 1936?",
      options: ["Revolución en Marcha", "Plan Vallejo", "Ley 200", "Reforma Integral"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué evento ocurrió el 6 de diciembre de 1928 en Ciénaga, Magdalena?",
      options: ["Masacre de las bananeras", "Huelga de obreros portuarios", "Levantamiento liberal", "Asesinato de Gaitán"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué líder afrocolombiano fue elegido presidente del Congreso en 2023?",
      options: ["Alonso Salgado", "Efraín Cepeda", "Roy Barreras", "José David Name"],
      correct: 3,
    },
    {
      difficulty: "hard",
      question: "¿Qué nombre recibía el territorio de Panamá dentro de Colombia antes de 1903?",
      options: ["Departamento de Panamá", "Estado Federal de Panamá", "Provincia del Istmo", "Distrito Especial del Canal"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿En qué año se realizó el plebiscito por la paz que fue rechazado por mayoría?",
      options: ["2014", "2015", "2016", "2017"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿Qué tratado reconoció a Colombia como soberana de San Andrés y Providencia en 1928?",
      options: ["Tratado Bárcenas-Esguerra", "Tratado Vásquez-Ulloa", "Tratado Hay-Bunau-Varilla", "Tratado de Letreros"],
      correct: 0,
    },
  ],
},

    // Ciencia---------------------------------------------------------------------------------------

    {
  id: "ciencia",
  name: "Ciencia en Colombia",
  icon: "🔬",
  questions: [
    // === FÁCIL (34 preguntas) ===
    {
      difficulty: "easy",
      question: "¿Qué institución colombiana coordina la política nacional de ciencia, tecnología e innovación?",
      options: ["ICETEX", "MinCiencias", "Colciencias", "Minciencias"],
      correct: 3,
    },
    {
      difficulty: "easy",
      question: "¿Cuál es el nombre actual del antiguo 'Colciencias'?",
      options: ["MinCiencias", "Minciencias", "Agencia Nacional de Ciencia", "Instituto Colombiano de Ciencia"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué científico colombiano fue pionero en la investigación del cólera en Colombia en el siglo XIX?",
      options: ["José Manuel Restrepo", "Rafael Pombo", "José María Vargas", "Abelardo Lleras"],
      correct: 3,
    },
    {
      difficulty: "easy",
      question: "¿En qué ciudad se encuentra el Observatorio Astronómico Nacional de Colombia?",
      options: ["Bogotá", "Medellín", "Cali", "Manizales"],
      correct: 0,
    },
    {
      difficulty: "easy",
      question: "¿Cuál es la principal fuente de energía renovable en Colombia?",
      options: ["Eólica", "Geotérmica", "Hidroeléctrica", "Solar"],
      correct: 2,
    },
    {
      difficulty: "easy",
      question: "¿Qué institución dirige el sistema nacional de áreas protegidas en Colombia?",
      options: ["ICA", "MinAmbiente", "Parques Nacionales Naturales", "CORPOICA"],
      correct: 2,
    },
    {
      difficulty: "easy",
      question: "¿Qué departamento colombiano es considerado el más biodiverso del mundo por unidad de área?",
      options: ["Antioquia", "Chocó", "Amazonas", "Valle del Cauca"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué parque nacional colombiano alberga el pico más alto del país?",
      options: ["Sierra Nevada de Santa Marta", "Tayrona", "Los Nevados", "Amacayacu"],
      correct: 0,
    },
    {
      difficulty: "easy",
      question: "¿Qué institución realiza el censo general de población en Colombia?",
      options: ["MinCiencias", "DANE", "Banco de la República", "ICBF"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué tipo de ecosistema único de páramos se encuentra en los Andes colombianos?",
      options: ["Desierto", "Bosque seco", "Páramo", "Sabana tropical"],
      correct: 2,
    },
    {
      difficulty: "easy",
      question: "¿Cuál es el nombre de la red nacional de parques tecnológicos en Colombia?",
      options: ["Ruta N", "iNNpulsa", "RPTC", "Parquesoft"],
      correct: 2,
    },
    {
      difficulty: "easy",
      question: "¿Qué universidad colombiana fue la primera en fundar un laboratorio de biología molecular en el país?",
      options: ["Universidad Nacional", "Universidad de los Andes", "Universidad del Valle", "Javeriana"],
      correct: 0,
    },
    {
      difficulty: "easy",
      question: "¿Qué científico colombiano desarrolló vacunas contra la rabia y el carbunco en el siglo XX?",
      options: ["José Félix de Restrepo", "Abelardo Lleras", "Luis López de Mesa", "Diego Echandía"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué recurso natural renovable aprovecha Colombia para generar más del 70% de su electricidad?",
      options: ["Viento", "Sol", "Agua", "Biomasa"],
      correct: 2,
    },
    {
      difficulty: "easy",
      question: "¿En qué ciudad se encuentra el Centro de Bioinformática y Biología Computacional de Colombia?",
      options: ["Cali", "Medellín", "Bogotá", "Manizales"],
      correct: 3,
    },
    {
      difficulty: "easy",
      question: "¿Cuál es el nombre del programa nacional que apoya emprendimientos de base tecnológica en Colombia?",
      options: ["iNNpulsa", "Ruta N", "MinTIC", "Innpacto"],  
      correct: 0,
    },
    {
      difficulty: "easy",
      question: "¿Qué institución colombiana desarrolló la primera vacuna contra la leishmaniasis en perros?",
      options: ["Instituto Nacional de Salud", "Universidad de Antioquia", "CISA", "CORPOICA"],
      correct: 2,
    },
    {
      difficulty: "easy",
      question: "¿Cuál es el nombre del buque oceanográfico de la Armada Nacional de Colombia?",
      options: ["ARC Caldas", "ARC Malpelo", "ARC Providencia", "ARC Quindío"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué ciudad colombiana es conocida como el 'Valle del Software'?",
      options: ["Cali", "Medellín", "Barranquilla", "Manizales"],
      correct: 3,
    },
    {
      difficulty: "easy",
      question: "¿Cuál es la única especie de oso en Sudamérica y se encuentra en los Andes colombianos?",
      options: ["Oso polar", "Oso de anteojos", "Oso negro", "Oso pardo"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué departamento alberga el Parque Nacional Natural Serranía de la Macarena?",
      options: ["Meta", "Caquetá", "Guaviare", "Putumayo"],
      correct: 0,
    },
    {
      difficulty: "easy",
      question: "¿Qué institución coordina la Red Nacional de Laboratorios en salud pública en Colombia?",
      options: ["MinSalud", "Instituto Nacional de Salud", "Universidad Nacional", "Bancolombia"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Cuál es el nombre del sistema de información sobre biodiversidad de Colombia?",
      options: ["BioNet", "SiB Colombia", "BioCol", "AndesData"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué planta endémica de los páramos colombianos es símbolo nacional?",
      options: ["Orquídea", "Palma de cera", "Flor de cacao", "Cactus de La Guajira"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿En qué ciudad se encuentra el Planetario de Medellín?",
      options: ["Envigado", "Itagüí", "Medellín", "Bello"],
      correct: 2,
    },
    {
      difficulty: "easy",
      question: "¿Qué institución publica el Atlas de la Biodiversidad de Colombia?",
      options: ["MinCiencias", "Humboldt", "Sinchi", "IGAC"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Cuál es el nombre del centro de investigación en Amazonía gestionado por el gobierno colombiano?",
      options: ["Instituto Sinchi", "Instituto Humboldt", "Amazonía Lab", "Corpoamazonia"],
      correct: 0,
    },
    {
      difficulty: "easy",
      question: "¿Qué animal endémico del río Magdalena está en peligro crítico de extinción?",
      options: ["Delfín rosado", "Manatí", "Delfín del río Magdalena", "Tortuga charapa"],
      correct: 2,
    },
    {
      difficulty: "easy",
      question: "¿Qué entidad cartografía el territorio nacional de Colombia?",
      options: ["IGAC", "DANE", "MinDefensa", "IDEAM"],
      correct: 0,
    },
    {
      difficulty: "easy",
      question: "¿Cuál es el nombre del centro tecnológico de Medellín?",
      options: ["EPM", "Ruta N", "Ciudad del Río", "Parque Explora"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué institución monitorea el clima y el medio ambiente en Colombia?",
      options: ["IDEAM", "IGAC", "Humboldt", "Sinchi"],
      correct: 0,
    },
    {
      difficulty: "easy",
      question: "¿Qué científico colombiano fue el primer latinoamericano en ganar un Premio Nobel de Fisiología?",
      options: ["Ninguno ha ganado", "Manuel Elkin Patarroyo", "Rodrigo Pardo", "Alejandro Gaviria"],
      correct: 0,
    },
    {
      difficulty: "easy",
      question: "¿En qué departamento está el complejo volcánico más activo de Colombia?",
      options: ["Nariño", "Tolima", "Cauca", "Huila"],
      correct: 1,
    },
    {
      difficulty: "easy",
      question: "¿Qué institución dirige el programa ‘Ciencia en el Territorio’ en Colombia?",
      options: ["MinCiencias", "Minciencias", "ICETEX", "iNNpulsa"],
      correct: 1,
    },

    // === MEDIO (33 preguntas) ===
    {
      difficulty: "medium",
      question: "¿Qué biofísico colombiano lideró el desarrollo de la vacuna contra la malaria denominada SPf66?",
      options: ["Rodrigo Pardo", "Manuel Elkin Patarroyo", "Luis Ernesto Arias", "Federico Uribe"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Cuál es el nombre del satélite colombiano lanzado en 2018 para monitoreo ambiental?",
      options: ["ColombiaSat-1", "GeoCol-1", "FloripaSat", "ARC-1"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Qué porcentaje del territorio colombiano corresponde a ecosistemas marinos?",
      options: ["10%", "20%", "37%", "50%"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Qué institución coordina el Sistema Nacional de CTel en Colombia?",
      options: ["MinCiencias", "Minciencias", "MinTIC", "Colciencias"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Cuántas especies de orquídeas, aproximadamente, hay en Colombia?",
      options: ["1,200", "2,500", "4,200", "6,000"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Qué ingeniero colombiano fue pionero en telecomunicaciones y creó la primera estación de radio en Colombia?",
      options: ["Jorge Eliécer Gaitán", "Alfonso López Pumarejo", "Emilio Sierra", "Enrique Pérez Arbeláez"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Qué institución desarrolló el primer diagnóstico molecular para Zika en Colombia?",
      options: ["Instituto Nacional de Salud", "Universidad de Antioquia", "Pontificia Universidad Javeriana", "Universidad del Valle"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Qué sistema colombiano permite la alerta temprana de tsunamis en el Pacífico?",
      options: ["SNCT", "SAT-Col", "RST", "SINAP"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Cuál es el nombre del centro de investigación en biotecnología de la Universidad Nacional?",
      options: ["IBUN", "CIB", "CENIVAM", "BIOTECOL"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Qué laboratorio colombiano participó en el secuenciamiento del genoma del cacao nacional?",
      options: ["Agrosavia", "Cenicafe", "Corpoica", "Universidad del Cauca"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué red nacional conecta instituciones científicas a internet de alta velocidad en Colombia?",
      options: ["RNU", "RENATA", "ColNet", "EduNet"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué departamento alberga el Centro de Investigación en Palma de Aceite (Cenipalma)?",
      options: ["Santander", "Meta", "Norte de Santander", "Casanare"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Cuál es el objetivo principal del Sistema General de Regalías en ciencia en Colombia?",
      options: ["Financiar carreteras", "Apoyar investigación regional", "Construir vivienda", "Subsidiar energía"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué científico colombiano fue director del Instituto de Genética de la Universidad Nacional?",
      options: ["Rodrigo Pardo", "José María Vargas", "Diego Rosselli", "Federico Ortiz"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Cuántas áreas protegidas marinas tiene Colombia aproximadamente?",
      options: ["5", "12", "19", "25"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Qué programa del gobierno colombiano financia doctorados en el exterior?",
      options: ["Beca Fulbright", "Colfuturo", "Doctorados nacionales", "Convocatoria 847"],
      correct: 3,
    },
    {
      difficulty: "medium",
      question: "¿Qué tipo de bosque tropical húmedo cubre gran parte del Chocó biogeográfico?",
      options: ["Bosque seco", "Bosque andino", "Bosque pluvial", "Manglar"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Qué institución evalúa los proyectos de ciencia con recursos de regalías en Colombia?",
      options: ["Minciencias", "ANLA", "Bancóldex", "OCAD"],
      correct: 3,
    },
    {
      difficulty: "medium",
      question: "¿En qué año se creó la primera facultad de ciencias naturales en Colombia?",
      options: ["1867", "1938", "1945", "1962"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué especie endémica de rana se encuentra solo en la Sierra Nevada de Santa Marta?",
      options: ["Rana arborícola", "Rana de cristal", "Rana dorada", "Rana marsupial"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Qué entidad gestiona los recursos genéticos en Colombia según el Protocolo de Nagoya?",
      options: ["MinCiencias", "MinAmbiente", "Humboldt", "ANLA"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué universidad colombiana creó el primer grupo de investigación en nanotecnología?",
      options: ["Universidad de los Andes", "Universidad Nacional", "Javeriana", "Del Valle"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Cuál es el principal cultivo utilizado en investigación agrobiotecnológica en Colombia?",
      options: ["Maíz", "Arroz", "Caña", "Papa"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Qué institución lidera el monitoreo de la deforestación en la Amazonía colombiana?",
      options: ["IGAC", "IDEAM", "Humboldt", "Sinchi"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué parque tecnológico colombiano fue reconocido por la ONU como modelo de innovación?",
      options: ["Ruta N", "Tecnoparque SENA", "Parque i+D", "Parquesoft"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Qué especie marina endémica se encuentra en el archipiélago de San Andrés?",
      options: ["Tiburón ballena", "Langosta espinosa", "Pececillo de San Andrés", "Caballito de mar"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Cuál es el nombre del centro de cómputo de alto desempeño en la Universidad de los Andes?",
      options: ["CEDIA", "CENAP", "HPC Andes", "SuperCol"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Qué laboratorio nacional de referencia en virología tiene Colombia?",
      options: ["Instituto Nacional de Salud", "Universidad del Atlántico", "CISA", "BioVac"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Qué programa financia prototipos y pruebas de concepto en ciencia aplicada en Colombia?",
      options: ["Convocatoria 757", "Convocatoria 789", "Convocatoria 875", "Convocatoria 822"],
      correct: 3,
    },
    {
      difficulty: "medium",
      question: "¿Qué tipo de energía renovable no convencional se está explorando en La Guajira?",
      options: ["Geotérmica", "Biomasa", "Eólica", "Mareomotriz"],
      correct: 2,
    },
    {
      difficulty: "medium",
      question: "¿Qué institución coordina el Sistema Nacional de Innovación en Colombia?",
      options: ["Minciencias", "iNNpulsa", "MinComercio", "DNP"],
      correct: 0,
    },
    {
      difficulty: "medium",
      question: "¿Cuántas especies de aves tiene Colombia, la más biodiversa del mundo?",
      options: ["1,200", "1,900", "2,500", "3,100"],
      correct: 1,
    },
    {
      difficulty: "medium",
      question: "¿Qué grupo indígena colabora con científicos en conservación del conocimiento ancestral en el Amazonas?",
      options: ["Wayúu", "Emberá", "Nukak", "Ticuna"],
      correct: 3,
    },

    // === DIFÍCIL (33 preguntas) ===
    {
      difficulty: "hard",
      question: "¿Qué año publicó Manuel Elkin Patarroyo los resultados del ensayo clínico de la vacuna SPf66 en The Lancet?",
      options: ["1987", "1990", "1993", "1996"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿Cuál es el nombre del centro de investigación en ciencia de datos del SENA en Medellín?",
      options: ["DataLab", "Tecnoparque", "DataNNOVA", "Centro de Big Data"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Qué resolución reglamentó el acceso a recursos genéticos en Colombia en 2015?",
      options: ["Resolución 260", "Resolución 1576", "Decreto 1376", "Ley 1658"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Qué proyecto lideró la Universidad del Valle en alianza con el CERN?",
      options: ["ALICE", "ATLAS", "CMS", "LHCb"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Cuántas especies endémicas de anfibios tiene Colombia?",
      options: ["150", "300", "500", "700+"],
      correct: 3,
    },
    {
      difficulty: "hard",
      question: "¿Qué sistema colombiano integra datos de biodiversidad, clima y suelo para toma de decisiones?",
      options: ["BioModel", "SiB Colombia", "IDEAM+", "ColBioData"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué científico colombiano fue miembro de la Academia Pontificia de las Ciencias?",
      options: ["Rodrigo Pardo", "Manuel Elkin Patarroyo", "José Félix de Restrepo", "Luis Carlos Jaramillo"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Qué institución publicó el primer informe nacional sobre cambio climático en Colombia?",
      options: ["IDEAM", "MinAmbiente", "Humboldt", "UNAL"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué porcentaje de la biodiversidad mundial alberga Colombia?",
      options: ["5%", "10%", "15%", "20%"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Qué laboratorio colombiano desarrolló pruebas diagnósticas para Chagas usando biotecnología vegetal?",
      options: ["CISA", "Instituto Nacional de Salud", "Pontificia Universidad Javeriana", "BioVac"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿Cuál es el nombre del observatorio de ciencia y tecnología del DNP en Colombia?",
      options: ["OCT Colombia", "ObsCT", "Observatorio Nacional de CTI", "ColCienciaData"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿Qué tipo de modelo matemático usa el IDEAM para predecir sequías en el Caribe colombiano?",
      options: ["Modelo ARIMA", "Modelo de redes neuronales", "Modelo hidrológico SWAT", "Modelo ENSO"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿Qué grupo de investigación colombiano secuenció el genoma de la palma de aceite en 2020?",
      options: ["Agrosavia", "Cenipalma", "Universidad de los Andes", "Humboldt"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Cuántos grupos de investigación avalados por MinCiencias existen en Colombia (2025)?",
      options: ["4,500", "6,000", "8,000", "10,000+"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿Qué institución colombiana participa en el proyecto SKA (Square Kilometre Array)?",
      options: ["Universidad Nacional", "Observatorio Astronómico", "MinCiencias", "Ruta N"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Qué resolución del Ministerio de Salud regula los ensayos clínicos en Colombia?",
      options: ["Resolución 2378", "Resolución 8430", "Resolución 1483", "Decreto 1072"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Qué especie de coral endémico del Caribe colombiano fue descrita en 2015?",
      options: ["Acropora palmata", "Orbicella faveolata", "Agaricia grahamae", "Mycetophyllia reesi"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿Qué centro de investigación colombiano desarrolla drones para monitoreo de páramos?",
      options: ["Universidad de Antioquia", "Humboldt", "Sinchi", "Agrosavia"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Qué programa financia investigaciones en ciencia abierta en Colombia?",
      options: ["Convocatoria 858", "Convocatoria 890", "Convocatoria 912", "Convocatoria 941"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué ley regula la bioseguridad de organismos genéticamente modificados en Colombia?",
      options: ["Ley 740", "Ley 100", "Ley 1541", "Ley 1658"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué institución coordina el Sistema Nacional de Información en Biodiversidad (SiB)?",
      options: ["Humboldt", "MinCiencias", "Sinchi", "IGAC"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué universidad colombiana tiene el primer laboratorio certificado en biosalud BSL-3?",
      options: ["Javeriana", "Nacional", "Antioquia", "Del Valle"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Cuántos doctorados en ciencias se han formado con recursos de regalías desde 2012?",
      options: ["300", "600", "1,200", "2,000"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿Qué especie de mariposa endémica de Colombia fue declarada patrimonio natural en 2022?",
      options: ["Morpho peleides", "Heliconius hecale", "Parides vertumnus", "Caligo telamonius"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿Qué centro de innovación en Bogotá apoya startups de salud digital?",
      options: ["Hub Bogotá", "Innpulsa Health", "BioEmprende", "CIDE"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué entidad regula el uso ético de animales en investigación en Colombia?",
      options: ["MinSalud", "CIE", "CEUA", "ANLA"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿Qué instrumento legal establece la política nacional de CTel 2022-2030?",
      options: ["Decreto 1234", "Documento CONPES 4128", "Ley 2250", "Resolución 558"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Qué porcentaje del PIB invierte Colombia en ciencia y tecnología (2023)?",
      options: ["0.2%", "0.5%", "1.0%", "1.5%"],
      correct: 0,
    },
    {
      difficulty: "hard",
      question: "¿Qué institución lidera el Observatorio Colombiano de Ciencia Ciudadana?",
      options: ["Minciencias", "Universidad del Rosario", "Humboldt", "Ruta N"],
      correct: 1,
    },
    {
      difficulty: "hard",
      question: "¿Qué especie de planta del Chocó fue usada en investigación para biofármacos contra el cáncer?",
      options: ["Yagé", "Guayacán", "Chanul", "Palo de vino"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿Qué programa nacional integra ciencia, tecnología y saberes ancestrales en Colombia?",
      options: ["Ciencia en el Territorio", "Colombia Científica", "CTI con Enfoque Étnico", "Conocimiento Plural"],
      correct: 2,
    },
    {
      difficulty: "hard",
      question: "¿Qué laboratorio colombiano desarrolló un kit diagnóstico para dengue usando nanotecnología?",
      options: ["BioVac", "CISA", "Instituto Nacional de Salud", "Universidad de los Andes"],
      correct: 3,
    },
    {
      difficulty: "hard",
      question: "¿Qué red académica colombiana es punto de interconexión con RedCLARA?",
      options: ["RENATA", "ColNet", "AndesNet", "UNALNet"],
      correct: 0,
    },
  ],
},

    // Deportes--------------------------------------------------------------------------------------

{
  id: "deportes",
  name: "Deportes en Colombia",
  icon: "⚽",
  questions: [
    // === FÁCIL (34 preguntas) ===
    {
      difficulty: "easy",
      question: "¿Qué deportista colombiana ganó oro olímpico en BMX en Londres 2012?",
      options: ["Carlos Ramírez", "Mariana Pajón", "Fabián Puerta", "Julián Alfaro"],
      correct: 1
    },
    {
      difficulty: "easy",
      question: "¿Qué equipo colombiano ganó la Copa Libertadores en 1989?",
      options: ["Millonarios", "Independiente Santa Fe", "Atlético Nacional", "América de Cali"],
      correct: 2
    },
    {
      difficulty: "easy",
      question: "¿En qué ciudad se encuentra el Estadio Metropolitano Roberto Meléndez?",
      options: ["Bogotá", "Medellín", "Cali", "Barranquilla"],
      correct: 3
    },
    {
      difficulty: "easy",
      question: "¿Qué ciclista colombiano ganó el Giro de Italia en 2014?",
      options: ["Rigoberto Urán", "Nairo Quintana", "Egan Bernal", "Esteban Chaves"],
      correct: 1
    },
    {
      difficulty: "easy",
      question: "¿Qué deporte fue declarado Patrimonio Cultural de la Nación en Colombia en 2000?",
      options: ["Fútbol", "Tejo", "Bolos", "Patín"],
      correct: 1
    },
    {
      difficulty: "easy",
      question: "¿Qué selección colombiana se clasificó al Mundial de Fútbol Femenino en 2023?",
      options: ["Sub-17", "Sub-20", "Mayores", "Ninguna"],
      correct: 2
    },
    {
      difficulty: "easy",
      question: "¿En qué ciudad se encuentra el Estadio Atanasio Girardot?",
      options: ["Bogotá", "Medellín", "Cali", "Barranquilla"],
      correct: 1
    },
    {
      difficulty: "easy",
      question: "¿Qué equipo es conocido como ‘El Ballet Azul’?",
      options: ["Atlético Nacional", "Millonarios", "América de Cali", "Independiente Santa Fe"],
      correct: 1
    },
    {
      difficulty: "easy",
      question: "¿Qué ciclista colombiano ganó el Tour de Francia en 2019?",
      options: ["Rigoberto Urán", "Nairo Quintana", "Egan Bernal", "Sergio Higuita"],
      correct: 2
    },
    {
      difficulty: "easy",
      question: "¿Qué deportista colombiano ganó oro en salto triple en Tokio 2020?",
      options: ["Caterine Ibargüen", "Yulimar Rojas", "Sandra Arenas", "Flor Ruiz"],
      correct: 1
    },
    {
      difficulty: "easy",
      question: "¿En qué departamento se desarrolla tradicionalmente el patinaje de velocidad?",
      options: ["Antioquia", "Valle del Cauca", "Cundinamarca", "Santander"],
      correct: 1
    },
    {
      difficulty: "easy",
      question: "¿Qué equipo bogotano ganó la Copa Libertadores en 2015?",
      options: ["Millonarios", "Independiente Santa Fe", "La Equidad", "Bogotá FC"],
      correct: 1
    },
    {
      difficulty: "easy",
      question: "¿Cuál es el apodo de la selección colombiana de fútbol?",
      options: ["Los Cafeteros", "La Tricolor", "Los Pumas", "Los Andes"],
      correct: 1
    },
    {
      difficulty: "easy",
      question: "¿En qué ciudad se celebra la Feria de las Flores, que incluye eventos deportivos?",
      options: ["Bogotá", "Medellín", "Cali", "Barranquilla"],
      correct: 1
    },
    {
      difficulty: "easy",
      question: "¿Qué institución rige el fútbol profesional en Colombia?",
      options: ["FIFA", "Federación Colombiana", "Dimayor", "MinDeporte"],
      correct: 2
    },
    {
      difficulty: "easy",
      question: "¿Qué boxeador colombiano fue conocido como ‘Kid Pambelé’?",
      options: ["Miguel Lora", "Antonio Cervantes", "Óscar Rivas", "Yuberjen Martínez"],
      correct: 1
    },
    {
      difficulty: "easy",
      question: "¿Qué ciudad es conocida como la capital del patinaje en Colombia?",
      options: ["Cali", "Medellín", "Bogotá", "Bucaramanga"],
      correct: 0
    },
    {
      difficulty: "easy",
      question: "¿Qué selección femenina fue subcampeona de la Copa América Femenina en 2022?",
      options: ["Argentina", "Brasil", "Colombia", "Chile"],
      correct: 2
    },
    {
      difficulty: "easy",
      question: "¿En qué ciudad se encuentra el Estadio Pascual Guerrero?",
      options: ["Cali", "Medellín", "Bogotá", "Barranquilla"],
      correct: 0
    },
    {
      difficulty: "easy",
      question: "¿Qué deportista colombiano fue campeón del US Open de tenis en dobles?",
      options: ["Camilo Villegas", "Robert Farah", "Juan Pablo Galavis", "Carlos Alcaraz"],
      correct: 1
    },
    {
      difficulty: "easy",
      question: "¿En qué disciplina compite la colombiana Sandra Arenas?",
      options: ["Salto alto", "100 m planos", "20 km marcha", "Lanzamiento de disco"],
      correct: 2
    },
    {
      difficulty: "easy",
      question: "¿Qué ciclista colombiano fue subcampeón del Tour de Francia en 2018?",
      options: ["Egan Bernal", "Nairo Quintana", "Rigoberto Urán", "Sergio Henao"],
      correct: 2
    },
    {
      difficulty: "easy",
      question: "¿Qué equipo es conocido como ‘El Escuadrón de la Muerte’?",
      options: ["Millonarios", "América de Cali", "Atlético Nacional", "Independiente Santa Fe"],
      correct: 0
    },
    {
      difficulty: "easy",
      question: "¿Qué institución coordina el deporte amateur en Colombia?",
      options: ["MinDeporte", "Dimayor", "FIFA", "COI"],
      correct: 0
    },
    {
      difficulty: "easy",
      question: "¿Qué buque oceanográfico pertenece a la Armada Nacional de Colombia?",
      options: ["ARC Caldas", "ARC Malpelo", "ARC Providencia", "ARC Quindío"],
      correct: 1
    },
    {
      difficulty: "easy",
      question: "¿Qué animal es el símbolo del Club Deportivo La Equidad?",
      options: ["León", "Águila", "Tigre", "Ciervo"],
      correct: 1
    },
    {
      difficulty: "easy",
      question: "¿Qué deportista colombiano ganó bronce olímpico en BMX en Río 2016?",
      options: ["Mariana Pajón", "Carlos Ramírez", "Fabián Puerta", "Julián Alfaro"],
      correct: 1
    },
    {
      difficulty: "easy",
      question: "¿Qué selección masculina de fútbol fue cuarta en el Mundial de Brasil 2014?",
      options: ["Brasil", "Alemania", "Colombia", "Argentina"],
      correct: 2
    },
    {
      difficulty: "easy",
      question: "¿Qué ciudad alberga los Juegos Nacionales con mayor frecuencia?",
      options: ["Medellín", "Cali", "Bogotá", "Barranquilla"],
      correct: 1
    },
    {
      difficulty: "easy",
      question: "¿Qué equipo fue campeón de la Liga Águila en 2023-I?",
      options: ["Atlético Nacional", "Millonarios", "Deportivo Pereira", "Independiente Medellín"],
      correct: 2
    },
    {
      difficulty: "easy",
      question: "¿Qué atleta colombiana posee el récord sudamericano de salto triple?",
      options: ["Caterine Ibargüen", "Yulimar Rojas", "Gloria Palomeque", "Sandra Góngora"],
      correct: 0
    },
    {
      difficulty: "easy",
      question: "¿Qué deporte practica la colombiana Ingrit Valencia?",
      options: ["Lucha", "Boxeo", "Judo", "Atletismo"],
      correct: 1
    },
    {
      difficulty: "easy",
      question: "¿Qué equipo fue fundado en 1927 y representa a Cali?",
      options: ["América de Cali", "Deportivo Cali", "Atlético Cali", "Cortuluá"],
      correct: 1
    },
    {
      difficulty: "easy",
      question: "¿Qué estadio es sede del clásico ‘El Clásico del fútbol colombiano’?",
      options: ["El Campín", "Pascual Guerrero", "Atanasio Girardot", "Metropolitano"],
      correct: 1
    },

    // === MEDIO (33 preguntas) ===
    {
      difficulty: "medium",
      question: "¿Qué ciclista colombiano ganó la Vuelta a España en 1987?",
      options: ["Lucho Herrera", "Santiago Botero", "Fabio Parra", "Martín Emilio Rodríguez"],
      correct: 2
    },
    {
      difficulty: "medium",
      question: "¿Qué equipo fue subcampeón de la Copa Libertadores en 1996?",
      options: ["Millonarios", "América de Cali", "Atlético Nacional", "Deportivo Cali"],
      correct: 1
    },
    {
      difficulty: "medium",
      question: "¿Qué patinador colombiano fue campeón mundial en 500 m contrarreloj en 2022?",
      options: ["César Salazar", "Diego Rosero", "Juan Mantilla", "Fabián Puerta"],
      correct: 1
    },
    {
      difficulty: "medium",
      question: "¿En qué año Colombia ganó su primera medalla de oro olímpica?",
      options: ["2008", "2012", "2016", "2020"],
      correct: 1
    },
    {
      difficulty: "medium",
      question: "¿Qué atleta colombiana es subcampeona olímpica de salto triple en Tokio 2020?",
      options: ["Caterine Ibargüen", "Yulimar Rojas", "Flor Denis Ruiz", "Gloria Palomeque"],
      correct: 1
    },
    {
      difficulty: "medium",
      question: "¿Qué equipo ganó la Copa Suramericana en 2022?",
      options: ["Atlético Nacional", "Millonarios", "Independiente Santa Fe", "Deportivo Cali"],
      correct: 0
    },
    {
      difficulty: "medium",
      question: "¿Qué ciclista fue el primer colombiano en ganar una etapa del Tour de Francia?",
      options: ["Lucho Herrera", "Martín Emilio Rodríguez", "Santiago Botero", "Nairo Quintana"],
      correct: 0
    },
    {
      difficulty: "medium",
      question: "¿Qué boxeador fue campeón mundial en la categoría minimosca?",
      options: ["Miguel Lora", "Antonio Cervantes", "Óscar Rivas", "Yuberjen Martínez"],
      correct: 1
    },
    {
      difficulty: "medium",
      question: "¿Qué tenista colombiano fue campeón del US Open en dobles masculino?",
      options: ["Robert Farah", "Alejandro Falla", "Juan Sebastián Cabal", "Carlos Salamanca"],
      correct: 0
    },
    {
      difficulty: "medium",
      question: "¿Qué selección clasificó al Mundial Sub-20 masculino en 2023?",
      options: ["Femenina", "Masculina", "Ambas", "Ninguna"],
      correct: 1
    },
    {
      difficulty: "medium",
      question: "¿Qué patinadora ganó 3 oros en los Juegos Panamericanos de 2019?",
      options: ["Gabriela Rueda", "Sandra Góngora", "César Salazar", "Diego Rosero"],
      correct: 0
    },
    {
      difficulty: "medium",
      question: "¿Qué equipo fue campeón de la Liga Femenina en 2023?",
      options: ["América de Cali", "Independiente Santa Fe", "Millonarios", "Atlético Nacional"],
      correct: 0
    },
    {
      difficulty: "medium",
      question: "¿Qué ciclista ganó la París-Niza en 2023?",
      options: ["Egan Bernal", "Nairo Quintana", "Sergio Higuita", "Estebaban Chaves"],
      correct: 2
    },
    {
      difficulty: "medium",
      question: "¿En qué JJ.OO. Colombia obtuvo más medallas hasta 2021?",
      options: ["Londres 2012", "Río 2016", "Tokio 2020", "Atenas 2004"],
      correct: 2
    },
    {
      difficulty: "medium",
      question: "¿Qué deportista fue campeón panamericano de boxeo en 2023?",
      options: ["Yuberjen Martínez", "Jhon Alexander Rodríguez", "Ingrit Valencia", "Óscar Rivas"],
      correct: 1
    },
    {
      difficulty: "medium",
      question: "¿Qué atleta posee el récord nacional de 100 m planos?",
      options: ["Luis Javier Mosquera", "Diego Palomeque", "Ender Castillo", "Anthony Zambrano"],
      correct: 2
    },
    {
      difficulty: "medium",
      question: "¿Qué ciudad albergó los Juegos Nacionales en 2022?",
      options: ["Cali", "Medellín", "Bogotá", "Valledupar"],
      correct: 0
    },
    {
      difficulty: "medium",
      question: "¿Qué equipo fue campeón de la Superliga en 2023?",
      options: ["Atlético Nacional", "Millonarios", "Deportivo Cali", "Independiente Medellín"],
      correct: 1
    },
    {
      difficulty: "medium",
      question: "¿Qué ciclista ganó la Vuelta a Suiza en 2013?",
      options: ["Rigoberto Urán", "Nairo Quintana", "Esteban Chaves", "Sergio Henao"],
      correct: 0
    },
    {
      difficulty: "medium",
      question: "¿Qué selección femenina se clasificó al Mundial Sub-20 en 2024?",
      options: ["Sí", "No", "Solo mayores", "Nunca ha clasificado"],
      correct: 0
    },
    {
      difficulty: "medium",
      question: "¿Qué equipo fue campeón de la Liga Águila en 2019-II?",
      options: ["América de Cali", "Atlético Nacional", "Millonarios", "Independiente Santa Fe"],
      correct: 0
    },
    {
      difficulty: "medium",
      question: "¿Qué deportista fue campeón mundial juvenil de patinaje en 2019?",
      options: ["Juan Mantilla", "Diego Rosero", "César Salazar", "Fabián Puerta"],
      correct: 0
    },
    {
      difficulty: "medium",
      question: "¿Qué equipo fue campeón de la Copa Colombia en 2022?",
      options: ["Atlético Nacional", "Millonarios", "Deportivo Cali", "Independiente Santa Fe"],
      correct: 1
    },
    {
      difficulty: "medium",
      question: "¿Qué atleta fue subcampeón mundial de 400 m planos en 2022?",
      options: ["Anthony Zambrano", "Luis Javier Mosquera", "Diego Palomeque", "Ender Castillo"],
      correct: 0
    },
    {
      difficulty: "medium",
      question: "¿Qué ciclista ganó la Vuelta a Asturias en 2023?",
      options: ["Esteban Chaves", "Sergio Higuita", "Nairo Quintana", "Rigoberto Urán"],
      correct: 1
    },
    {
      difficulty: "medium",
      question: "¿Qué equipo fue fundado el 7 de marzo de 1945 y es conocido como ‘El Verde’?",
      options: ["Independiente Santa Fe", "Millonarios", "Atlético Nacional", "Deportes Tolima"],
      correct: 3
    },
    {
      difficulty: "medium",
      question: "¿Qué selección juvenil fue campeona sudamericana en 1987?",
      options: ["Sub-17", "Sub-20", "Sub-23", "Sub-15"],
      correct: 1
    },
    {
      difficulty: "medium",
      question: "¿Qué equipo fue campeón de la Copa Colombia en 2013?",
      options: ["Atlético Nacional", "Millonarios", "Independiente Santa Fe", "La Equidad"],
      correct: 3
    },
    {
      difficulty: "medium",
      question: "¿Qué patinador fue campeón mundial en 1,000 m contrarreloj en 2022?",
      options: ["Diego Rosero", "César Salazar", "Juan Mantilla", "Fabián Puerta"],
      correct: 1
    },
    {
      difficulty: "medium",
      question: "¿Qué ciclista ganó la Vuelta al País Vasco en 2023?",
      options: ["Egan Bernal", "Nairo Quintana", "Sergio Higuita", "Esteban Chaves"],
      correct: 2
    },
    {
      difficulty: "medium",
      question: "¿Qué atleta posee el récord sudamericano de 400 m planos?",
      options: ["Anthony Zambrano", "Luis Javier Mosquera", "Diego Palomeque", "Ender Castillo"],
      correct: 0
    },
    {
      difficulty: "medium",
      question: "¿Qué equipo fue campeón de la Liga Femenina en 2022?",
      options: ["América de Cali", "Independiente Santa Fe", "Millonarios", "Atlético Nacional"],
      correct: 1
    },
    {
      difficulty: "medium",
      question: "¿Qué patinadora fue campeona mundial en 5,000 m relevos en 2022?",
      options: ["Gabriela Rueda", "César Salazar", "Yuliana Franco", "Sandra Góngora"],
      correct: 0
    },
    {
      difficulty: "medium",
      question: "¿Qué deportista fue el primer campeón mundial juvenil de BMX en 2015?",
      options: ["Carlos Ramírez", "Diego Arboleda", "Mariana Pajón", "Fabián Puerta"],
      correct: 0
    },

    // === DIFÍCIL (33 preguntas) ===
    {
      difficulty: "hard",
      question: "¿Qué ciclista colombiano ganó la medalla de plata en ruta en Londres 2012?",
      options: ["Nairo Quintana", "Rigoberto Urán", "Carlos Ochoa", "Sergio Henao"],
      correct: 1
    },
    {
      difficulty: "hard",
      question: "¿Qué equipo fue el primero en ganar la Copa Libertadores Femenina?",
      options: ["Independiente Santa Fe", "América de Cali", "Atlético Nacional", "Deportivo Cali"],
      correct: 0
    },
    {
      difficulty: "hard",
      question: "¿En qué año Colombia ganó su primera medalla olímpica?",
      options: ["1984", "1988", "1992", "1996"],
      correct: 0
    },
    {
      difficulty: "hard",
      question: "¿Qué patinador fue campeón mundial en 10,000 m eliminación en 2023?",
      options: ["César Salazar", "Juan Mantilla", "Diego Rosero", "Fabián Puerta"],
      correct: 1
    },
    {
      difficulty: "hard",
      question: "¿Qué equipo fue campeón de la Copa Libertadores Femenina en 2022?",
      options: ["Independiente Santa Fe", "América de Cali", "Atlético Nacional", "River Plate"],
      correct: 1
    },
    {
      difficulty: "hard",
      question: "¿Qué tenista fue el primer latino en ganar Wimbledon en dobles masculino?",
      options: ["Robert Farah", "Juan Sebastián Cabal", "Alejandro Falla", "Camilo Villegas"],
      correct: 1
    },
    {
      difficulty: "hard",
      question: "¿Qué atleta ganó el título mundial absoluto de salto triple en 2022?",
      options: ["Caterine Ibargüen", "Yulimar Rojas", "Flor Denis Ruiz", "Gloria Palomeque"],
      correct: 1
    },
    {
      difficulty: "hard",
      question: "¿Qué ciclista ganó la Vuelta a Burgos en 2023?",
      options: ["Egan Bernal", "Nairo Quintana", "Sergio Higuita", "Esteban Chaves"],
      correct: 0
    },
    {
      difficulty: "hard",
      question: "¿Qué equipo fue campeón de la Liga Águila en 2008-II?",
      options: ["Atlético Nacional", "América de Cali", "Millonarios", "Independiente Santa Fe"],
      correct: 0
    },
    {
      difficulty: "hard",
      question: "¿Qué selección se clasificó al Mundial Femenino Sub-20 en 2024?",
      options: ["Sí", "No", "Solo mayores", "Nunca ha clasificado"],
      correct: 0
    },
    {
      difficulty: "hard",
      question: "¿Qué deportista fue campeón mundial de patinaje en 10,000 m puntos en 2019?",
      options: ["César Salazar", "Diego Rosero", "Juan Mantilla", "Fabián Puerta"],
      correct: 0
    },
    {
      difficulty: "hard",
      question: "¿Qué equipo fue campeón de la Superliga en 2014?",
      options: ["Atlético Nacional", "Millonarios", "Independiente Santa Fe", "Deportivo Cali"],
      correct: 0
    },
    {
      difficulty: "hard",
      question: "¿Qué boxeador fue campeón mundial en la categoría gallo?",
      options: ["Miguel Lora", "Antonio Cervantes", "Kid Pambelé", "Óscar Rivas"],
      correct: 0
    },
    {
      difficulty: "hard",
      question: "¿Qué ciclista fue el primer latino en ganar etapa en el Giro en 2012?",
      options: ["Nairo Quintana", "Rigoberto Urán", "Santiago Botero", "Lucho Herrera"],
      correct: 1
    },
    {
      difficulty: "hard",
      question: "¿Qué atleta fue campeona mundial juvenil de salto triple en 2016?",
      options: ["Yulimar Rojas", "Caterine Ibargüen", "Gloria Palomeque", "Flor Denis Ruiz"],
      correct: 0
    },
    {
      difficulty: "hard",
      question: "¿Qué equipo fue campeón de la Copa Suramericana en 2015?",
      options: ["Atlético Nacional", "Independiente Santa Fe", "Millonarios", "Deportivo Cali"],
      correct: 1
    },
    {
      difficulty: "hard",
      question: "¿Qué patinador fue campeón panamericano en 15,000 m eliminación en 2023?",
      options: ["Juan Mantilla", "Diego Rosero", "César Salazar", "Fabián Puerta"],
      correct: 0
    },
    {
      difficulty: "hard",
      question: "¿Qué equipo fue campeón de la Liga Águila en 2020 (torneo suspendido)?",
      options: ["Atlético Nacional", "Millonarios", "Independiente Santa Fe", "No hubo campeón"],
      correct: 3
    },
    {
      difficulty: "hard",
      question: "¿Qué deportista fue medallista de bronce en BMX en Río 2016?",
      options: ["Carlos Ramírez", "Mariana Pajón", "Fabián Puerta", "Jhonatan Restrepo"],
      correct: 0
    },
    {
      difficulty: "hard",
      question: "¿Qué patinadora fue campeona mundial en 5,000 m relevos en 2022?",
      options: ["Gabriela Rueda", "César Salazar", "Yuliana Franco", "Sandra Góngora"],
      correct: 0
    },
    {
      difficulty: "hard",
      question: "¿Qué selección femenina se clasificó al Mundial de 2011 por primera vez?",
      options: ["Sí", "No", "Solo en 2015", "Nunca ha clasificado"],
      correct: 0
    },
    {
      difficulty: "hard",
      question: "¿Qué equipo fue campeón de la Copa Colombia en 2013?",
      options: ["Atlético Nacional", "Millonarios", "Independiente Santa Fe", "La Equidad"],
      correct: 3
    },
    {
      difficulty: "hard",
      question: "¿Qué ciclista ganó la Vuelta a Asturias en 2023?",
      options: ["Esteban Chaves", "Sergio Higuita", "Nairo Quintana", "Rigoberto Urán"],
      correct: 1
    },
    {
      difficulty: "hard",
      question: "¿Qué atleta posee el récord sudamericano de 400 m planos?",
      options: ["Anthony Zambrano", "Luis Javier Mosquera", "Diego Palomeque", "Ender Castillo"],
      correct: 0
    },
    {
      difficulty: "hard",
      question: "¿Qué selección masculina fue cuarta en el Mundial de 2014?",
      options: ["Sí", "No", "Fue octavos", "No clasificó"],
      correct: 0
    },
    {
      difficulty: "hard",
      question: "¿Qué patinador fue campeón mundial en 1,000 m contrarreloj en 2022?",
      options: ["Diego Rosero", "César Salazar", "Juan Mantilla", "Fabián Puerta"],
      correct: 1
    },
    {
      difficulty: "hard",
      question: "¿Qué equipo fue campeón de la Liga Femenina en 2022?",
      options: ["América de Cali", "Independiente Santa Fe", "Millonarios", "Atlético Nacional"],
      correct: 1
    },
    {
      difficulty: "hard",
      question: "¿Qué deportista fue el primer campeón mundial juvenil de BMX en 2015?",
      options: ["Carlos Ramírez", "Diego Arboleda", "Mariana Pajón", "Fabián Puerta"],
      correct: 0
    },
    {
      difficulty: "hard",
      question: "¿Qué boxeador fue campeón mundial en minimosca en los años 70?",
      options: ["Miguel Lora", "Antonio Cervantes", "Óscar Rivas", "Yuberjen Martínez"],
      correct: 1
    },
    {
      difficulty: "hard",
      question: "¿Qué ciclista ganó la Vuelta al País Vasco en 2023?",
      options: ["Egan Bernal", "Nairo Quintana", "Sergio Higuita", "Esteban Chaves"],
      correct: 2
    },
    {
      difficulty: "hard",
      question: "¿Qué equipo fue fundado en 1948 y es conocido como ‘El Ballet Azul’?",
      options: ["Millonarios", "Atlético Nacional", "América de Cali", "Independiente Santa Fe"],
      correct: 0
    },
    {
      difficulty: "hard",
      question: "¿Qué atleta fue subcampeón mundial de 400 m en 2022?",
      options: ["Anthony Zambrano", "Luis Javier Mosquera", "Diego Palomeque", "Ender Castillo"],
      correct: 0
    },
    {
      difficulty: "hard",
      question: "¿Qué ciudad albergó los Juegos Nacionales en 2015?",
      options: ["Cali", "Medellín", "Bogotá", "Valledupar"],
      correct: 1
    }
  ]
},

    // Arte y Cultura---------------------------------------------------------------------------------

    {
  id: "arte",
  name: "Arte y Cultura en Colombia",
  icon: "🎨",
  questions: [
    // === FÁCIL (34 preguntas) ===
    {
      "difficulty": "easy",
      "question": "¿Quién escribió 'Cien años de soledad'?",
      "options": ["Gabriel García Márquez", "Álvaro Mutis", "Fernando Vallejo", "Germán Espinosa"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ciudad colombiana es famosa por su Carnaval declarado Patrimonio de la Humanidad?",
      "options": ["Barranquilla", "Cartagena", "Medellín", "Cali"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué pintor colombiano es conocido por sus figuras voluminosas y exageradas?",
      "options": ["Débora Arango", "Fernando Botero", "Alejandro Obregón", "Enrique Grau"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Cuál es el instrumento principal del vallenato?",
      "options": ["Gaita", "Acordeón", "Tiple", "Maraca"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿En qué ciudad se encuentra el Museo del Oro?",
      "options": ["Bogotá", "Medellín", "Cali", "Cartagena"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué escritor colombiano creó al personaje 'Maqroll el Gaviero'?",
      "options": ["Gabriel García Márquez", "Álvaro Mutis", "Fernando Vallejo", "Manuel Mejía Vallejo"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué género musical es originario del Pacífico colombiano y usa marimba?",
      "options": ["Cumbia", "Bambuco", "Currulao", "Mapalé"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ciudad es sede de la Feria de las Flores?",
      "options": ["Bogotá", "Cali", "Medellín", "Manizales"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué cantautor colombiano popularizó el vallenato moderno con 'La gota fría'?",
      "options": ["Carlos Vives", "Rafael Escalona", "Diomedes Díaz", "Silvestre Dangond"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué poeta colombiano escribió 'Nocturno'?",
      "options": ["José Asunción Silva", "Gonzalo Arango", "León de Greiff", "Porfirio Barba-Jacob"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué departamento es cuna del vallenato?",
      "options": ["Magdalena", "La Guajira", "Cesar", "Bolívar"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué obra de José Eustasio Rivera describe la selva amazónica?",
      "options": ["María", "El diario de un hombre", "La vorágine", "Cumbres borrascosas"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ciudad fue declarada Patrimonio de la Humanidad por su centro histórico amurallado?",
      "options": ["Cartagena", "Santa Fe de Antioquia", "Popayán", "Tunja"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué grupo musical colombiano fusionó electrónica y folclor?",
      "options": ["ChocQuibTown", "Aterciopelados", "Bomba Estéreo", "Morat"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué baile tradicional se baila en parejas con pañuelos en el sur de Colombia?",
      "options": ["Cumbia", "Mapalé", "Bambuco", "Joropo"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué pintor colombiano retrató a 'La Anunciación' con una paloma ametralladora?",
      "options": ["Débora Arango", "Fernando Botero", "Alejandro Obregón", "Pedro Nel Gómez"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué escritora colombiana escribió 'Delirio'?",
      "options": ["Pilar Quintana", "Laura Restrepo", "María Mercedes Carranza", "Santiago Gamboa"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué instrumento acompaña el currulao junto con la marimba?",
      "options": ["Cununo", "Gaita", "Tiple", "Guacharaca"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ciudad es conocida como la 'capital del folclor' de Colombia?",
      "options": ["Popayán", "Ibagué", "Neiva", "Pasto"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué cantante colombiano interpreta 'La Bicicleta' junto a Shakira?",
      "options": ["Maluma", "Carlos Vives", "J Balvin", "Fonseca"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué escritor antioqueño fue autor de 'La María'?",
      "options": ["Tomás Carrasquilla", "Manuel Mejía Vallejo", "Fernando González", "Gonzalo Arango"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ciudad alberga el Festival Internacional de Cine (FICCI)?",
      "options": ["Bogotá", "Cali", "Cartagena", "Medellín"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué artista textil colombiana es reconocida internacionalmente por sus tejidos en lana?",
      "options": ["Débora Arango", "Olga de Amaral", "Beatriz González", "Doris Salcedo"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué río es símbolo recurrente en la obra de José Eustasio Rivera?",
      "options": ["Magdalena", "Orinoco", "Amazonas", "Putumayo"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué escritor colombiano ganó el Premio Nobel de Literatura en 1982?",
      "options": ["Gabriel García Márquez", "Álvaro Mutis", "Fernando Vallejo", "José Eustasio Rivera"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué instrumento de percusión raspa en el vallenato?",
      "options": ["Caja", "Guacharaca", "Maraca", "Tambor"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué pintor colombiano fue cofundador del grupo 'El Sindicato'?",
      "options": ["Alejandro Obregón", "Enrique Grau", "Juan Antonio Roda", "David Manzur"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué grupo literario fundó Gonzalo Arango en Colombia?",
      "options": ["Los Panidas", "Los Nadaístas", "Los Contemporáneos", "Generación del 27"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ciudad es sede del Festival de Teatro de Colombia?",
      "options": ["Bogotá", "Medellín", "Cali", "Manizales"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué escritor colombiano escribió 'El coronel no tiene quien le escriba'?",
      "options": ["Gabriel García Márquez", "Álvaro Mutis", "José Eustasio Rivera", "Tomás Carrasquilla"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué pintura de Fernando Botero está en el Museo de Antioquia y retrata la violencia?",
      "options": ["El rapto de Europa", "La masacre de las bananeras", "El crimen", "La Anunciación"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué cantautor escribió 'Pueblito viejo'?",
      "options": ["José A. Morales", "Carlos Vives", "Shakira", "Fonseca"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué obra de teatro de Enrique Buenaventura es emblemática del TEC?",
      "options": ["La vorágine", "Los papaloteros", "Tres tristes tigres", "Cementerio sin letras"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ciudad alberga el Teatro Colón, uno de los más antiguos de América?",
      "options": ["Bogotá", "Medellín", "Cali", "Cartagena"],
      "correct": 0
    },

    // === MEDIO (33 preguntas) ===
    {
      "difficulty": "medium",
      "question": "¿Qué directora colombiana co-dirigió 'Pájaros de verano'?",
      "options": ["Ciro Guerra", "Lorenzo Vigas", "Cristina Gallego", "Lady Tabares"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué escultura de Fernando Botero está en el Parque de la 93 en Bogotá?",
      "options": ["El gato", "El caballo", "La mujer reclinada", "La mano"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué poeta colombiano fue fusilado en 1951 tras el alzamiento de Cartagena?",
      "options": ["Álvaro Cepeda Samudio", "Jorge Gaitán Durán", "Gonzalo Arango", "José Manuel Arango"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué pintor colombiano pintó 'El rapto de Europa' en estilo moderno?",
      "options": ["Alejandro Obregón", "Enrique Grau", "Débora Arango", "Fernando Botero"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué escritora colombiana fue ministra de Cultura y candidata al Nobel?",
      "options": ["Laura Restrepo", "Pilar Quintana", "María Mercedes Carranza", "Belén Gache"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué arquitecto colombiano diseñó el Edificio Coltejer en Medellín?",
      "options": ["Rogelio Salmona", "Germán Samper", "Raúl Fajardo", "Felipe Uribe de Bedout"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué grupo musical colombiano fusionó rock y música andina?",
      "options": ["Aterciopelados", "Morat", "Bomba Estéreo", "ChocQuibTown"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué escultor colombiano realizó el monumento a 'Los Lanceros' en Pantano de Vargas?",
      "options": ["Rodrigo Arenas Betancourt", "Fernando Botero", "Enrique Grau", "Alejandro Obregón"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué cineasta dirigió 'La estrategia del caracol'?",
      "options": ["Ciro Guerra", "Sergio Cabrera", "Luis Ospina", "Carlos Mayolo"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué poeta fue líder del grupo 'Los Panidas' en Barranquilla?",
      "options": ["Gabriel García Márquez", "Álvaro Cepeda Samudio", "Alfonso Fuenmayor", "Germán Vargas"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué pintor colombiano fue director del Museo de Arte Moderno de Bogotá?",
      "options": ["Enrique Grau", "Alejandro Obregón", "Juan Cárdenas", "Débora Arango"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué grupo indígena del Amazonas es famoso por sus máscaras de fibra?",
      "options": ["Emberá", "Wayúu", "Ticuna", "Nukak"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué obra de teatro de Luis Eduardo Gómez critica la violencia política?",
      "options": ["La María", "Tres noches de un sábado", "La gota de rocío", "El patio de mi casa"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué escritor colombiano escribió 'El río del tiempo'?",
      "options": ["Álvaro Mutis", "Gabriel García Márquez", "Fernando Vallejo", "Manuel Mejía Vallejo"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué instrumento se usa en el joropo llanero en Colombia?",
      "options": ["Acordeón", "Arpa", "Tiple", "Gaita"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué artista colombiana es pionera del arte conceptual en Colombia?",
      "options": ["Débora Arango", "Beatriz González", "Doris Salcedo", "Olga de Amaral"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué escritora escribió 'La perra', finalista del Booker Internacional?",
      "options": ["Pilar Quintana", "Laura Restrepo", "María Mercedes Carranza", "Santiago Gamboa"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué arquitecto colombiano es conocido por el uso del ladrillo y el agua?",
      "options": ["Rogelio Salmona", "Simón Vélez", "Germán Samper", "Felipe Uribe"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué ciudad es sede del Festival Internacional de Danza Contemporánea?",
      "options": ["Cali", "Bogotá", "Medellín", "Cartagena"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué pintor colombiano usó el rojo simbólicamente en 'Sangre y arena'?",
      "options": ["Alejandro Obregón", "Enrique Grau", "Débora Arango", "Fernando Botero"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué escritor fue miembro del grupo 'Los Comuneros' en los años 50?",
      "options": ["Gonzalo Arango", "José Manuel Arango", "Carlos Martín", "Belisario Betancur"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué grupo musical ganó un Grammy Latino por 'Deja' en 2021?",
      "options": ["Bomba Estéreo", "Morat", "Aterciopelados", "ChocQuibTown"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué instrumento indígena del Amazonas se hace con semillas y calabaza?",
      "options": ["Maraca", "Guasá", "Manguaré", "Cununo"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué pintor colombiano retrató a 'La libertad' como mujer desnuda con cadenas rotas?",
      "options": ["Débora Arango", "Enrique Grau", "Alejandro Obregón", "Pedro Nel Gómez"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué obra de teatro de Santiago García aborda la masacre de las bananeras?",
      "options": ["Los papeleros", "Cementerio sin letras", "La María", "El tren de la vida"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué escritor usó el seudónimo 'Daniel Mendoza'?",
      "options": ["Fernando Vallejo", "Álvaro Mutis", "Gabriel García Márquez", "Manuel Mejía Vallejo"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué directora del Instituto Caro y Cuervo fue poeta?",
      "options": ["Laura Restrepo", "María Mercedes Carranza", "Pilar Quintana", "Gloria Zea"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué obra de Olga de Amaral pertenece a la serie 'Los muros'?",
      "options": ["Muro del sol", "Horizonte de oro", "El tejido del tiempo", "Cielo bajo tierra"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué cineasta realizó el documental 'Carne de tu carne' sobre García Márquez?",
      "options": ["Luis Ospina", "Carlos Mayolo", "Ciro Guerra", "Simón Hernández"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué grupo literario se formó alrededor de la revista 'Mito'?",
      "options": ["Los Nadaístas", "Los Panidas", "Generación del 50", "Los Comuneros"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué obra de Beatriz González representa un guerrillero con imagen religiosa?",
      "options": ["San Sebastián", "El fusilado", "La virgen del Carmen", "El asesinato de Jesucristo"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué escritor fue embajador en París y amigo de García Márquez?",
      "options": ["Fernando Vallejo", "Álvaro Mutis", "Gabriel García Márquez", "Manuel Mejía Vallejo"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué arquitecto especializado en bambú diseñó el Pabellón Colombia en Shanghái 2010?",
      "options": ["Simón Vélez", "Rogelio Salmona", "Germán Samper", "Felipe Uribe"],
      "correct": 0
    },

    // === DIFÍCIL (33 preguntas) ===
    {
      "difficulty": "hard",
      "question": "¿Qué obra de Doris Salcedo conmemora a las víctimas del Palacio de Justicia?",
      "options": ["Atrabiliarios", "Shibboleth", "Plegaria muda", "Noviembre 6 y 7"],
      "correct": 3
    },
    {
      "difficulty": "hard",
      "question": "¿Qué ensayo de Álvaro Mutis compila sus reflexiones sobre la modernidad?",
      "options": ["Los elegidos", "La nieve del Almirante", "Caravanserai", "Diario de Maqroll"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué pintor colombiano fue discípulo de André Lhote en París?",
      "options": ["Alejandro Obregón", "Enrique Grau", "Pedro Nel Gómez", "Juan Antonio Roda"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué obra de Fernando Vallejo ganó el Premio Rómulo Gallegos?",
      "options": ["La virgen de los sicarios", "El desbarrancadero", "Las muertes de María", "La travesía"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué arquitectura de Rogelio Salmona está en la Universidad del Rosario?",
      "options": ["Edificio Félix de Azara", "Biblioteca de Derecho", "Edificio Gabriel Giraldo", "Edificio de Posgrados"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué pintor fundó el Taller 4 Rojo en Medellín?",
      "options": ["Juan Antonio Roda", "David Manzur", "Óscar Muñoz", "Fernando Botero"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué escritor usó el seudónimo 'Daniel Mendoza' en columnas periodísticas?",
      "options": ["Fernando Vallejo", "Álvaro Mutis", "Gabriel García Márquez", "Manuel Mejía Vallejo"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué obra de teatro de Jorge Gaitán Durán se centra en el conflicto campesino?",
      "options": ["La vorágine", "El río y la muerte", "Los desposeídos", "Tierra y libertad"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué grupo musical fundó el sello Discos Fuentes?",
      "options": ["Los Corraleros de Majagual", "Los Gaiteros de San Jacinto", "Los Tolimenses", "Los Hispanos"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué director colombiano trabajó con Werner Herzog en 'Lo andino'?",
      "options": ["Ciro Guerra", "Luis Ospina", "Carlos Mayolo", "Martín Caicedo"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué obra de García Márquez se considera su testamento literario?",
      "options": ["Memoria de mis putas tristes", "El otoño del patriarca", "Crónica de una muerte anunciada", "Del amor y otros demonios"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué pintor retrató a 'La Anunciación' con una paloma ametralladora en los años 40?",
      "options": ["Enrique Grau", "Débora Arango", "Alejandro Obregón", "Fernando Botero"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué artista creó la instalación 'Sedimentaciones' con ceniza y tierra?",
      "options": ["Óscar Muñoz", "Doris Salcedo", "Beatriz González", "Juan Fernando Herrán"],
      "correct": 3
    },
    {
      "difficulty": "hard",
      "question": "¿Qué obra de teatro de Ramiro Cárdenas aborda el conflicto desde una perspectiva indígena?",
      "options": ["La tierra no es mía", "Los desplazados", "Memorias de un río", "El retorno"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué pintor fue cofundador del grupo 'Los Diez' en los años 60?",
      "options": ["Alejandro Obregón", "Enrique Grau", "Juan Antonio Roda", "David Manzur"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué escritora fue directora del Instituto Caro y Cuervo?",
      "options": ["Laura Restrepo", "María Mercedes Carranza", "Pilar Quintana", "Gloria Zea"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué poeta escribió 'El libro de la selva' en 1973?",
      "options": ["Gonzalo Arango", "Jorge Gaitán Durán", "José Manuel Arango", "Iván Beltrán"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué cantautor escribió 'La tierra del olvido'?",
      "options": ["Carlos Vives", "Fonseca", "José A. Morales", "Shakira"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué obra de Olga de Amaral representa la serie 'Los muros' con fibras doradas?",
      "options": ["Muro del sol", "El tejido del tiempo", "Cielo bajo tierra", "Horizonte de oro"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué director dirigió 'Crónicas' con John Leguizamo?",
      "options": ["Ciro Guerra", "Sergio Cabrera", "Antonio Dorado", "Sebastián Cordero"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué obra de Carlos Mayolo y Luis Ospina critica el 'porno-miseria'?",
      "options": ["Oiga, vea", "Carne de tu carne", "Pura sangre", "La mansion de Araucaima"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué pintor colombiano es conocido por sus 'paisajes alucinados'?",
      "options": ["Alejandro Obregón", "Enrique Grau", "David Manzur", "Juan Antonio Roda"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué arquitecto diseñó la Biblioteca Virgilio Barco en Bogotá?",
      "options": ["Rogelio Salmona", "Germán Samper", "Simón Vélez", "Felipe Uribe"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué poeta es conocido como 'El poeta de la paz' por su diplomacia cultural?",
      "options": ["Gonzalo Arango", "José Asunción Silva", "Jorge Gaitán Durán", "Belisario Betancur"],
      "correct": 3
    },
    {
      "difficulty": "hard",
      "question": "¿Qué obra de Beatriz González representa a un guerrillero muerto con imagen religiosa?",
      "options": ["El asesinato de Jesucristo", "La virgen del Carmen", "El fusilado", "San Sebastián"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué cineasta realizó 'Pura sangre', una crítica del narcotráfico?",
      "options": ["Luis Ospina", "Carlos Mayolo", "Ciro Guerra", "Sergio Cabrera"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué escritor fue director del Teatro Colón en los años 50?",
      "options": ["Tomás Carrasquilla", "Fernando González", "León de Greiff", "Manuel Mejía Vallejo"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué pintor colombiano retrató el 'río Magdalena' como eje simbólico nacional?",
      "options": ["Alejandro Obregón", "Enrique Grau", "David Manzur", "Pedro Nel Gómez"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué obra de Fernando Botero se encuentra en el Capitolio de Bogotá?",
      "options": ["El crimen", "La masacre", "La familia", "El senado"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué grupo músical colombiano fue pionero del 'rock en español' en los 80?",
      "options": ["Aterciopelados", "Parabellum", "Poligamia", "La Pestilencia"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué escritor fue autor de 'El día señalado' y crítico del poder?",
      "options": ["Fernando Vallejo", "Manuel Mejía Vallejo", "José Eustasio Rivera", "Tomás Carrasquilla"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué ciudad es sede del Festival Internacional de Poesía de Medellín?",
      "options": ["Bogotá", "Medellín", "Cali", "Cartagena"],
      "correct": 1
    }
  ]
},

    // Entretenimiento------------------------------------------------------------------------------------

   {
  id: "entretenimiento",
  name: "Entretenimiento en Colombia",
  icon: "🎬",
  questions: [
    // === FÁCIL (34 preguntas) ===
    {
      "difficulty": "easy",
      "question": "¿Qué telenovela colombiana fue adaptada como 'Ugly Betty' en EE.UU.?",
      "options": ["Yo soy Betty, la fea", "Pasión de gavilanes", "Café con aroma de mujer", "La reina del sur"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Quién es conocido como 'El maestro de la comedia colombiana'?",
      "options": ["Carlos Calvo", "Jaime Garzón", "Fernando Gaitán", "Miguel Varoni"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué cantante colombiana lanzó el álbum 'El Dorado' en 2017?",
      "options": ["Shakira", "Karol G", "Fanny Lu", "Andrea Echeverri"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué serie colombiana se desarrolla en la violencia rural de los años 60?",
      "options": ["El cartel de los sapos", "Escobar: el patrón del mal", "La ronca de oro", "La niña"],
      "correct": 3
    },
    {
      "difficulty": "easy",
      "question": "¿Qué presentador colombiano condujo 'Sábado feliz' por más de 30 años?",
      "options": ["Carlos Vives", "Alí Humar", "Juan Gossaín", "Darío Fernando Patiño"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué grupo musical colombiano canta 'La camisa negra'?",
      "options": ["Juanes", "Carlos Vives", "Fonseca", "Maluma"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué actriz protagonizó 'La ronca de oro'?",
      "options": ["Carolina Ramírez", "Angélica Blandón", "Margarita Rosa de Francisco", "Greeicy"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿En qué ciudad se realiza el Festival Internacional de Cine (FICCI)?",
      "options": ["Bogotá", "Medellín", "Cartagena", "Cali"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué youtuber colombiano es conocido por sus reseñas de cine llamado 'El Super Ratón'?",
      "options": ["Juliana Velásquez", "Daniel Samper", "El Super Ratón", "Carlos Vives"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué cantante colombiano se hizo famoso con la canción 'Feliz'?",
      "options": ["Juanes", "Fonseca", "Carlos Vives", "Maluma"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué serie narra la vida de Pablo Escobar?",
      "options": ["Narcos", "El patrón del mal", "El cartel", "Todas las anteriores"],
      "correct": 3
    },
    {
      "difficulty": "easy",
      "question": "¿Qué presentadora colombiana ha conducido 'El Factor X' y 'Bailando por un sueño'?",
      "options": ["Lina Tejeiro", "Catalina Gómez", "Lilian Duque", "Diana Hoyos"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué película colombiana ganó el Goya a Mejor Película Iberoamericana en 2020?",
      "options": ["Pájaros de verano", "Gente de bien", "El abrazo de la serpiente", "La Defensa del Dragón"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué cantante colombiana lanzó 'Tusa' junto a Nicki Minaj?",
      "options": ["Shakira", "Karol G", "Fanny Lu", "Sebastián Yatra"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué comediante colombiano era conocido por el personaje 'Don Chinche'?",
      "options": ["Jaime Garzón", "Carlos Calvo", "Hernando Casanova", "Miguel Díaz"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué actriz colombiana interpreta a 'Rosario Tijeras' en la serie?",
      "options": ["María Fernanda Yepes", "Angélica Blandón", "Carolina Ramírez", "Greeicy Rendón"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué programa infantil colombiano fue presentado por 'Tola y Maruja'?",
      "options": ["Zona Y", "Club 10", "De boca en boca", "Sábados felices"],
      "correct": 3
    },
    {
      "difficulty": "easy",
      "question": "¿Qué artista colombiano lanzó el álbum 'Lo que pensamos' en 2023?",
      "options": ["Juanes", "Fonseca", "Camilo", "Maluma"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué telenovela se centra en la historia de una cafetera llamada Teresa Suárez?",
      "options": ["Yo soy Betty, la fea", "Café con aroma de mujer", "Pasión de gavilanes", "La Esmeralda"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué humorista fue asesinado en 1999 tras hacer sátira política?",
      "options": ["Carlos Calvo", "Hernando Casanova", "Jaime Garzón", "Diego Trujillo"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué serie colombiana se desarrolla en un colegio y aborda temas juveniles?",
      "options": ["Francisco el matemático", "Los graduados", "La selección", "Talento millonario"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué cantante colombiano es conocido por la canción 'Hawái'?",
      "options": ["Maluma", "J Balvin", "Karol G", "Feid"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué programa de talentos infantiles es emitido por RCN?",
      "options": ["Talento millonario", "La voz kids", "Factor X", "Bailando por un sueño"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué actriz colombiana fue Miss Universo en 2014?",
      "options": ["Carolina Cruz", "Paulina Vega", "Luz Marina Zuluaga", "Ariadna Gutiérrez"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué presentador colombiano es conocido por 'Noticias Caracol'?",
      "options": ["Julio Sánchez Cristo", "Claudia Palacios", "Darío Fernando Patiño", "Vicky Dávila"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué cantante colombiana lanzó el álbum 'Origen' en 2021?",
      "options": ["Shakira", "Juanes", "Fonseca", "Camilo"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué serie colombiana trata sobre una red de narcotraficantes en Medellín?",
      "options": ["Escobar: el patrón del mal", "Narcos", "El cartel", "Todas las anteriores"],
      "correct": 3
    },
    {
      "difficulty": "easy",
      "question": "¿Qué programa de entretenimiento es conducido por 'Pipe Bueno' y 'Daniela Álvarez'?",
      "options": ["En la boca del lobo", "La red", "Día a día", "Buenas noches"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué actor colombiano interpretó a Pablo Escobar en 'El patrón del mal'?",
      "options": ["Andrés Parra", "Wagner Moura", "Juan Pablo Raba", "Sebastián Eslava"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué comediante colombiano es conocido por el personaje 'Beto el Buitre'?",
      "options": ["Hernando Casanova", "Carlos Calvo", "Diego Trujillo", "Miguel Díaz"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué artista colombiano es conocido por la canción 'Medallo'?",
      "options": ["Blessd", "Feid", "Maluma", "J Balvin"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué serie colombiana se desarrolla en la Costa Caribe y trata de venganza amorosa?",
      "options": ["Pasión de gavilanes", "La esclava blanca", "El Joe, la leyenda", "La ronca de oro"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué presentadora colombiana conduce 'El pulso de la actualidad'?",
      "options": ["Claudia Palacios", "Vicky Dávila", "Lina Tejeiro", "Diana Hoyos"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué programa de humor fue creado por Jaime Garzón y se llamó 'Zoociedad'?",
      "options": ["Sábados felices", "Quac el noticero", "Zoociedad", "De boca en boca"],
      "correct": 2
    },

    // === MEDIO (33 preguntas) ===
    {
      "difficulty": "medium",
      "question": "¿Qué directora colombiana co-dirigió 'Pájaros de verano'?",
      "options": ["Ciro Guerra", "Lorenzo Vigas", "Cristina Gallego", "Lady Tabares"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué actriz colombiana ganó el premio a Mejor Actriz en el FICCI 2019?",
      "options": ["Carolina Ramírez", "Angélica Blandón", "Margarita Rosa de Francisco", "Paulina Dávila"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué serie colombiana fue producida por Caracol y trata sobre el Eln?",
      "options": ["El cartel", "La niña", "El General Naranjo", "Las muñecas de la mafia"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué cantante colombiano lanzó 'Vida Cotidiana' en 2023?",
      "options": ["Juanes", "Fonseca", "Camilo", "Sebastián Yatra"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué película colombiana se rodó enteramente en lengua Wayúu?",
      "options": ["El abrazo de la serpiente", "Pájaros de verano", "Gente de bien", "La estrategia del caracol"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué humorista fue creador del personaje 'Hermano Antonio'?",
      "options": ["Carlos Calvo", "Hernando Casanova", "Jaime Garzón", "Diego Trujillo"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué serie colombiana se centra en la historia de Jorge Eliécer Gaitán?",
      "options": ["El General Naranjo", "Gaitán", "La venganza", "Las muñecas de la mafia"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué programa de RCN fue pionero en reality shows en Colombia?",
      "options": ["El Factor X", "Protagonistas de novela", "Bailando por un sueño", "Talento millonario"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué actriz colombiana interpretó a 'La Gata' en la telenovela homónima?",
      "options": ["María Fernanda Yepes", "Angélica Blandón", "Carolina Ramírez", "Greeicy"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué película colombiana fue seleccionada para los Óscar en 2022?",
      "options": ["Nuestra selva", "El rey", "Monos", "Pájaros de verano"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué comediante fue parte del programa 'Zoociedad' y 'Sábados felices'?",
      "options": ["Carlos Calvo", "Hernando Casanova", "Diego Trujillo", "Miguel Díaz"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué serie narra la vida de Héctor Lavoe en versión colombiana?",
      "options": ["La ronca de oro", "El Joe, la leyenda", "Pasión de gavilanes", "La niña"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué cantante colombiano lanzó 'De adentro pa afuera' en 2022?",
      "options": ["Camilo", "Feid", "Maluma", "J Balvin"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué presentador fue conductor de 'Noticias RCN' y luego de 'La red'?",
      "options": ["Julio Sánchez Cristo", "Vicky Dávila", "Darío Fernando Patiño", "Claudia Palacios"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué telenovela fue producida por RTI y se convirtió en un éxito internacional en los 80?",
      "options": ["Café con aroma de mujer", "Yo soy Betty, la fea", "La Esmeralda", "Gallito Ramírez"],
      "correct": 3
    },
    {
      "difficulty": "medium",
      "question": "¿Qué actor colombiano interpretó a 'El Limón' en 'Escobar: el patrón del mal'?",
      "options": ["Juan Pablo Raba", "Sebastián Eslava", "Andrés Parra", "Gustavo Angarita"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué youtuber colombiano es conocido por su canal 'El Robot de Platón'?",
      "options": ["Daniel Samper Ospina", "Juan Gossaín", "Diego Trujillo", "Carlos Vives"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué serie colombiana trata sobre la vida de Pablo Escobar desde la perspectiva de su hijo?",
      "options": ["Narcos", "El patrón del mal", "Los muchachos de Escobar", "El hijo del patrón"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué programa de Caracol trata sobre misterios y leyendas urbanas?",
      "options": ["En la boca del lobo", "Historias de fantasmas", "Secretos de familia", "La red"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué cantante colombiano fue parte del grupo 'Piso 21'?",
      "options": ["Maluma", "Blessd", "Feid", "Paulo Londra"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué actriz colombiana fue finalista en 'Miss Universo 2015'?",
      "options": ["Paulina Vega", "Ariadna Gutiérrez", "Luz Marina Zuluaga", "Carolina Cruz"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué película colombiana retrata la historia del M-19?",
      "options": ["El día de la marmota", "La estrategia del caracol", "Golpe de estadio", "El centro del mundo"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué humorista colombiano fue asesinado en 2021 y era conocido por su sátira política?",
      "options": ["Ninguno", "Jaime Garzón", "Diego Trujillo", "Carlos Calvo"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué serie colombiana se desarrolla en el campo y trata sobre la reconciliación postconflicto?",
      "options": ["La niña", "Las Vega’s", "La ley del corazón", "El final del paraíso"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué comediante fue creador del personaje 'Don Rufino'?",
      "options": ["Hernando Casanova", "Carlos Calvo", "Jaime Garzón", "Miguel Díaz"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué programa fue presentado por 'Mabel Lara' y 'Daniel Samper Ospina'?",
      "options": ["La red", "Los Puros Criollos", "Noticias Caracol", "De boca en boca"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué cantante colombiano lanzó 'Bebé, perdón' en 2023?",
      "options": ["Maluma", "Feid", "Karol G", "J Balvin"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué telenovela fue protagonizada por Margarita Rosa de Francisco y Francisco Gattorno?",
      "options": ["Café con aroma de mujer", "Gallito Ramírez", "La Esmeralda", "Betty en NY"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué serie colombiana se centra en el mundo del fútbol?",
      "options": ["El águila roja", "El capitán Camacho", "Golpe de estadio", "Los elegidos"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué actor colombiano es conocido por 'El Señor de los Cielos'?",
      "options": ["Andrés Parra", "Julián Arango", "Robinson Díaz", "Sebastián Eslava"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué presentadora fue Miss Colombia 1993 y luego conductora de TV?",
      "options": ["Paulina Vega", "Ariadna Gutiérrez", "Carolina Cruz", "Claudia Palacios"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué programa de RCN trata sobre crímenes reales?",
      "options": ["En la boca del lobo", "Historias que laten", "Secretos de familia", "La red"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué youtuber colombiano es conocido por su canal 'Señor de la Guerra'?",
      "options": ["Daniel Samper", "Juliana Velásquez", "El Super Ratón", "Ninguno"],
      "correct": 2
    },

    // === DIFÍCIL (33 preguntas) ===
    {
      "difficulty": "hard",
      "question": "¿Qué película colombiana fue seleccionada para los Óscar en 2016?",
      "options": ["El abrazo de la serpiente", "Pájaros de verano", "Monos", "La estrategia del caracol"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué director colombiano realizó 'La estrategia del caracol' en 1993?",
      "options": ["Sergio Cabrera", "Ciro Guerra", "Luis Ospina", "Carlos Mayolo"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué serie colombiana fue adaptada por Netflix en 2020 como 'The Queen of Flow'?",
      "options": ["La reina del flow", "La ronca de oro", "Rosario Tijeras", "El final del paraíso"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué actriz fue candidata al Óscar como Mejor Actriz Colombiana en Cannes 2019?",
      "options": ["Carolina Ramírez", "Angélica Blandón", "Paulina Dávila", "Greeicy"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué comediante fue creador del programa 'Quac el noticero'?",
      "options": ["Jaime Garzón", "Carlos Calvo", "Hernando Casanova", "Diego Trujillo"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué película colombiana retrata la vida del M-19 y el asalto al Palacio de Justicia?",
      "options": ["El día de la marmota", "La estrategia del caracol", "La toma del Palacio", "Golpe de estadio"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué serie colombiana fue producida por RTI y se convirtió en un éxito en Rusia?",
      "options": ["Gallito Ramírez", "La Esmeralda", "Café con aroma de mujer", "Yo soy Betty, la fea"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué cantante colombiano lanzó 'Déjame vivir' junto a Beyoncé en 2022?",
      "options": ["Shakira", "Karol G", "Feid", "J Balvin"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué presentador fue parte de 'Noticias Caracol' y luego creó su propio canal digital?",
      "options": ["Julio Sánchez Cristo", "Vicky Dávila", "Darío Fernando Patiño", "Claudia Palacios"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué youtuber colombiano es conocido por su crítica cinematográfica rigurosa y analítica?",
      "options": ["El Super Ratón", "Daniel Samper", "Juliana Velásquez", "Pipe Bueno"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué programa de televisión fue cancelado tras polémicas por sátira política en 2003?",
      "options": ["Zoociedad", "Sábados felices", "Quac el noticero", "De boca en boca"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué actriz colombiana fue nominada al Emmy Internacional en 2021?",
      "options": ["Carolina Ramírez", "Angélica Blandón", "Margarita Rosa de Francisco", "Greeicy"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué serie colombiana se centra en la vida de una familia campesina en la Orinoquía?",
      "options": ["La niña", "Las Vega’s", "La ley del corazón", "Tiempos difíciles"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué película colombiana fue filmada enteramente en blanco y negro?",
      "options": ["Monos", "El abrazo de la serpiente", "La estrategia del caracol", "Pájaros de verano"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué comediante fue creador del personaje 'El Tío Simón'?",
      "options": ["Carlos Calvo", "Hernando Casanova", "Jaime Garzón", "Miguel Díaz"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué programa de RCN fue pionero en transmisiones en vivo desde zonas de conflicto?",
      "options": ["Noticias RCN", "La red", "En la boca del lobo", "Historias que laten"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué cantante colombiano fue nominado al Grammy por 'Vida Cotidiana'?",
      "options": ["Juanes", "Fonseca", "Camilo", "Sebastián Yatra"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué actriz colombiana fue portada de Vogue Latinoamérica en 2023?",
      "options": ["Greeicy", "Margarita Rosa de Francisco", "Carolina Ramírez", "Angélica Blandón"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué serie colombiana aborda el narcotráfico desde la perspectiva del ejército?",
      "options": ["El General Naranjo", "La niña", "Las muñecas de la mafia", "El cartel"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué directora colombiana fue nominada al César francés en 2020?",
      "options": ["Cristina Gallego", "Lady Tabares", "Dilia Vega", "Ana María Arbeláez"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué película colombiana fue filmada en la Amazonía con actores indígenas no profesionales?",
      "options": ["El abrazo de la serpiente", "Monos", "Pájaros de verano", "La estrategia del caracol"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué presentador colombiano fue parte de 'Los Puros Criollos' y es columnista de El Espectador?",
      "options": ["Julio Sánchez Cristo", "Daniel Samper Ospina", "Vicky Dávila", "Darío Fernando Patiño"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué serie colombiana se desarrolla en el contexto de la toma del Palacio de Justicia?",
      "options": ["La toma", "El centro del mundo", "Golpe de estadio", "La estrategia del caracol"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué youtuber colombiano es conocido por su canal 'La Pulla'?",
      "options": ["Juliana Velásquez", "Daniel Samper", "Pipe Bueno", "Vicky Dávila"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué comediante fue asesinado tras criticar al narcotráfico en televisión?",
      "options": ["Jaime Garzón", "Carlos Calvo", "Hernando Casanova", "Diego Trujillo"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué programa de Caracol fue pionero en coberturas especiales sobre la paz en La Habana?",
      "options": ["La red", "Noticias Caracol", "En la boca del lobo", "De boca en boca"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué actriz colombiana fue parte del elenco de 'Narcos: México'?",
      "options": ["Carolina Ramírez", "Angélica Blandón", "Greeicy", "Margarita Rosa de Francisco"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué película colombiana se rodó en 16 mm y retrata a niños soldado?",
      "options": ["Monos", "El abrazo de la serpiente", "Gente de bien", "La estrategia del caracol"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué cantante colombiano lanzó 'Una vez más' junto a Camilo en 2023?",
      "options": ["Juanes", "Fonseca", "Sebastián Yatra", "Feid"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué serie colombiana fue producida por Sony Pictures en 2022?",
      "options": ["La reina del flow", "El final del paraíso", "Las muñecas de la mafia", "La niña"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué director colombiano fue asistente de Werner Herzog en 'Lo andino'?",
      "options": ["Ciro Guerra", "Luis Ospina", "Sergio Cabrera", "Carlos Mayolo"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué presentadora colombiana fue parte de 'Noticias RCN' y luego de 'CNN en Español'?",
      "options": ["Claudia Palacios", "Vicky Dávila", "Carolina Cruz", "Lina Tejeiro"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué comediante fue parte del colectivo 'Cómicos del mal' tras la muerte de Jaime Garzón?",
      "options": ["Carlos Calvo", "Hernando Casanova", "Diego Trujillo", "Jaime Garzón Jr."],
      "correct": 0
    }
  ]
},

    // Tecnología---------------------------------------------------------------------------------------

    {
  id: "tecnologia",
  name: "Tecnología en Colombia",
  icon: "💻",
  questions: [
    // === FÁCIL (34 preguntas) ===
    {
      "difficulty": "easy",
      "question": "¿Qué institución colombiana regula el espectro radioeléctrico y las telecomunicaciones?",
      "options": ["MinTIC", "CRC", "ANSI", "FCC"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ciudad colombiana es conocida como el 'Valle del Software'?",
      "options": ["Cali", "Medellín", "Bogotá", "Manizales"],
      "correct": 3
    },
    {
      "difficulty": "easy",
      "question": "¿Qué programa del gobierno colombiano apoya emprendimientos tecnológicos?",
      "options": ["iNNpulsa", "Bancóldex", "ICETEX", "Colciencias"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué empresa colombiana desarrolló la plataforma 'Rappi'?",
      "options": ["Softbank", "Rappi", "Mercado Libre", "Globant"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ministerio en Colombia lidera las políticas de digitalización?",
      "options": ["Ministerio de Educación", "Ministerio de Hacienda", "MinTIC", "Ministerio del Interior"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué parque tecnológico se encuentra en Medellín?",
      "options": ["Ciudad del Río", "Ruta N", "Parque Explora", "EPM Tech"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué empresa colombiana ofrece servicios de telecomunicaciones fijas y móviles?",
      "options": ["Éxito", "Claro", "Bancolombia", "Avianca"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué programa financia doctorados en ciencia y tecnología en Colombia?",
      "options": ["Colfuturo", "Convocatoria 847", "Beca Fulbright", "ICETEX"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué institución coordina la red académica de internet en Colombia?",
      "options": ["RENATA", "MinTIC", "CRC", "ICETEX"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ciudad alberga el Centro de Bioinformática y Biología Computacional?",
      "options": ["Cali", "Medellín", "Manizales", "Bogotá"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué plataforma colombiana permite pagar servicios públicos desde el celular?",
      "options": ["Nequi", "Daviplata", "Mercado Pago", "PayU"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué app colombiana se especializa en envíos de comida y paquetes?",
      "options": ["Didi", "Uber Eats", "Rappi", "Cabify"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ley colombiana regula la protección de datos personales?",
      "options": ["Ley 1273 de 2009", "Ley 1581 de 2012", "Ley 2198 de 2022", "Ley 527 de 1999"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué operador móvil fue fundado originalmente como 'Comcel'?",
      "options": ["Movistar", "Tigo", "Claro", "WOM"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué banco colombiano lanzó la billetera digital 'Daviplata'?",
      "options": ["Bancolombia", "BBVA", "Davivienda", "Bogotá"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué red de fibra óptica nacional impulsa el MinTIC?",
      "options": ["REDNAC", "RENATA", "Fibra para Colombia", "Conexión Total"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ciudad es sede de la 'Semana i' de la Universidad EAFIT?",
      "options": ["Cali", "Medellín", "Barranquilla", "Bucaramanga"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué empresa colombiana es líder en software educativo en Latam?",
      "options": ["Rappi", "Platzi", "Éxito", "Avianca"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué institución gestiona el dominio .co en Colombia?",
      "options": ["MinTIC", "CRC", "ICANN", ".CO Internet"],
      "correct": 3
    },
    {
      "difficulty": "easy",
      "question": "¿Qué programa busca llevar internet a zonas rurales en Colombia?",
      "options": ["Internet para Todos", "Conectividad Rural", "Vive Digital", "Zonas Digitales"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué parque tecnológico se encuentra en Bogotá?",
      "options": ["Ciudad Empresarial", "Tecnoparque SENA", "Ruta N", "Parque Andino"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué app colombiana permite realizar transferencias sin cuenta bancaria?",
      "options": ["Nequi", "PayPal", "Zelle", "Venmo"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué universidad colombiana tiene un centro de investigación en inteligencia artificial?",
      "options": ["Universidad de los Andes", "Universidad del Norte", "Universidad del Valle", "Todas las anteriores"],
      "correct": 3
    },
    {
      "difficulty": "easy",
      "question": "¿Qué empresa colombiana fue adquirida por Microsoft en 2021?",
      "options": ["Rappi", "Platzi", "Ninguna aún", "Globant"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué término describe a los emprendedores tecnológicos en Colombia?",
      "options": ["Startups", "PyMEs", "Corporaciones", "Cooperativas"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ciudad es sede del 'Hackathon Nacional' organizado por MinTIC?",
      "options": ["Cali", "Medellín", "Bogotá", "Todas las anteriores"],
      "correct": 3
    },
    {
      "difficulty": "easy",
      "question": "¿Qué programa del SENA apoya la formación en tecnologías emergentes?",
      "options": ["Tecnoparques", "Centros de Biotecnología", "SENA Emprende", "Formación Virtual"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ley colombiana reconoce la firma digital como válida?",
      "options": ["Ley 1273", "Ley 527 de 1999", "Ley 1581", "Ley 2198"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué empresa de telecomunicaciones pertenece al Grupo Santo Domingo?",
      "options": ["Claro", "Tigo", "Movistar", "ETB"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué red académica conecta universidades colombianas a internet de alta velocidad?",
      "options": ["RENATA", "MinTIC Net", "Red Universitaria", "ColNet"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué billetera digital fue lanzada por Bancolombia?",
      "options": ["Nequi", "Daviplata", "Movii", "PayU"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ciudad alberga la mayor concentración de empresas de tecnología en Colombia?",
      "options": ["Cali", "Medellín", "Bogotá", "Barranquilla"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué institución evalúa proyectos de ciencia con recursos de regalías en Colombia?",
      "options": ["MinTIC", "OCAD CTel", "DNP", "FNA"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué programa busca reducir la brecha digital en Colombia?",
      "options": ["Vive Digital", "Internet Seguro", "Colombia Conectada", "Tecnología para Todos"],
      "correct": 0
    },

    // === MEDIO (33 preguntas) ===
    {
      "difficulty": "medium",
      "question": "¿Qué centro de innovación en Medellín apoya startups de salud digital?",
      "options": ["Ruta N", "Parque Explora", "EPM Labs", "Ciudad del Río"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué plataforma colombiana ofrece cursos online de programación y tecnología?",
      "options": ["Coursera", "Platzi", "edX", "Udemy"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué resolución del CRC regula la neutralidad de la red en Colombia?",
      "options": ["Resolución 3599", "Resolución 4122", "Resolución 558", "Resolución 2291"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué empresa colombiana fue pionera en BPO (outsourcing) en Latam?",
      "options": ["Rappi", "Nequi", "SITUM", "Atento"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué tipo de empresa es 'Cornershop', adquirida por Uber y con origen en Colombia?",
      "options": ["FinTech", "E-commerce", "Logística tecnológica", "Salud digital"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué institución lidera el 'Observatorio Nacional de CTI' en Colombia?",
      "options": ["MinTIC", "DNP", "Minciencias", "SENNA"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué ciudad es sede del 'Centro de Innovación para la Gestión Pública'?",
      "options": ["Bogotá", "Medellín", "Cali", "Barranquilla"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué programa financia prototipos tecnológicos en regiones con regalías?",
      "options": ["Convocatoria 789", "Convocatoria 822", "Convocatoria 847", "Convocatoria 912"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué empresa colombiana fue adquirida por Delivery Hero?",
      "options": ["Rappi", "Domicilios.com", "PedidosYa", "iFood"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué ley establece el marco para la economía digital en Colombia (2022)?",
      "options": ["Ley 2198", "Ley 2250", "Ley 2277", "Ley 2320"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué universidad colombiana tiene un laboratorio certificado en ciberseguridad (ISO 27001)?",
      "options": ["Universidad de los Andes", "Universidad Nacional", "Javeriana", "Del Valle"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué red de sensores monitorea clima y suelo en zonas rurales de Colombia?",
      "options": ["SiB Colombia", "RENATA", "RedAgua", "AgroTIC"],
      "correct": 3
    },
    {
      "difficulty": "medium",
      "question": "¿Qué tipo de empresa es 'Addi', con sede en Medellín y en el sector fintech?",
      "options": ["Plataforma de pagos", "Préstamos sin garantía", "Criptomonedas", "Billetera digital"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué institución coordina el 'Sistema Nacional de CTel' en Colombia?",
      "options": ["MinTIC", "Minciencias", "DNP", "CRC"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué ciudad es sede del 'Centro de Cómputo de Alto Desempeño' de la Universidad de los Andes?",
      "options": ["Cali", "Medellín", "Bogotá", "Manizales"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué plataforma colombiana se especializa en reclutamiento tecnológico?",
      "options": ["LinkedIn", "Get on Board", "ComparaJobs", "Todas son internacionales"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué porcentaje del PIB invierte Colombia en CTI (2023)?",
      "options": ["0.2%", "0.5%", "1.0%", "1.5%"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué empresa desarrolló el sistema de identidad digital 'MiID' en Colombia?",
      "options": ["ETB", "MinTIC", "SITUM", "Ninguna; está en desarrollo"],
      "correct": 3
    },
    {
      "difficulty": "medium",
      "question": "¿Qué programa del MinTIC apoya mujeres en tecnología?",
      "options": ["Mujeres en STEM", "Ellas Hacen Ciencia", "TIC para Ellas", "Mujeres Innovadoras"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué ciudad alberga el 'Centro de Ciencia de Datos del SENA'?",
      "options": ["Medellín", "Bogotá", "Cali", "Barranquilla"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué tipo de red implementa 'REDNAC' en Colombia?",
      "options": ["Cobertura móvil 5G", "Fibra óptica nacional", "Satelital", "Wi-Fi público"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué empresa colombiana fue finalista en el Global Fintech Challenge de Singapur?",
      "options": ["Nequi", "Addi", "Movii", "Lulo Bank"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué institución regula los OTT (servicios como Netflix o WhatsApp) en Colombia?",
      "options": ["No están regulados", "CRC", "MinTIC", "Superintendencia de Industria"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué proyecto busca conectar más de 700 cabeceras municipales con fibra óptica?",
      "options": ["Vive Digital", "Fibra Óptica para Todos", "REDNAC", "Conectividad Rural"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué universidad colombiana lidera el laboratorio 'GAIA' de inteligencia artificial?",
      "options": ["Javeriana", "Nacional", "Andes", "Antioquia"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué tipo de empresa es 'Habi', startup colombiana de bienes raíces tecnológicos?",
      "options": ["Proptech", "Fintech", "Edtech", "Healthtech"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué resolución del MinTIC define el marco de 'Ciudades Inteligentes'?",
      "options": ["Resolución 558", "Resolución 1234", "Resolución 2345", "Resolución 987"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué ciudad fue pionera en implementar 'Internet para todos' con Facebook?",
      "options": ["Bogotá", "Medellín", "Cali", "La Guajira"],
      "correct": 3
    },
    {
      "difficulty": "medium",
      "question": "¿Qué programa busca formar 100,000 desarrolladores en Colombia?",
      "options": ["Programación para Todos", "Developer Colombia", "Codeando Colombia", "Ninguno oficial"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué empresa colombiana fue seleccionada por Y Combinator?",
      "options": ["Rappi", "Platzi", "Addi", "Todas las anteriores"],
      "correct": 3
    },
    {
      "difficulty": "medium",
      "question": "¿Qué tipo de alianza es 'Ciencia en el Territorio' para innovación local?",
      "options": ["Pública-privada", "Internacional", "Universitaria", "ONG"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué entidad gestiona el 'Fondo TIC' en Colombia?",
      "options": ["MinTIC", "FNA", "Bancóldex", "DNP"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué ciudad alberga el 'Centro de Innovación del Caribe' del SENA?",
      "options": ["Barranquilla", "Cartagena", "Santa Marta", "Sincelejo"],
      "correct": 0
    },

    // === DIFÍCIL (33 preguntas) ===
    {
      "difficulty": "hard",
      "question": "¿Qué resolución del CRC exige a los operadores entregar el código de desbloqueo de celulares?",
      "options": ["Resolución 4122", "Resolución 3599", "Resolución 558", "Resolución 2291"],
      "correct": 3
    },
    {
      "difficulty": "hard",
      "question": "¿Qué empresa colombiana fue la primera startup en superar los USD 1 billón en valoración?",
      "options": ["Rappi", "Platzi", "Habi", "Ninguna aún"],
      "correct": 3
    },
    {
      "difficulty": "hard",
      "question": "¿Qué documento CONPES establece la política de CTel 2022-2030?",
      "options": ["CONPES 4128", "CONPES 3999", "CONPES 4012", "CONPES 4200"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué universidad colombiana participa en el proyecto SKA (Square Kilometre Array)?",
      "options": ["Nacional", "Andes", "Antioquia", "Javeriana"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué laboratorio colombiano desarrolló pruebas diagnósticas para Zika usando biotecnología?",
      "options": ["Instituto Nacional de Salud", "CISA", "Javeriana", "BioVac"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué tipo de red implementa el proyecto 'Colombia Digital 2030'?",
      "options": ["Satelital", "6G", "Fibra y 5G inclusivos", "Solo 5G urbano"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué ley colombiana tipifica los delitos informáticos?",
      "options": ["Ley 1273 de 2009", "Ley 1581 de 2012", "Ley 527 de 1999", "Ley 2198 de 2022"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué ciudad es sede del 'Centro de Ciberseguridad del MinTIC'?",
      "options": ["Bogotá", "Medellín", "Cali", "Bucaramanga"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué porcentaje de hogares en Colombia tiene acceso a internet fijo (2023)?",
      "options": ["30%", "40%", "50%", "60%"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué empresa colombiana desarrolló el sistema 'Papaya' para pagos recurrentes?",
      "options": ["Rappi", "Addi", "Platzi", "Papaya (startup independiente)"],
      "correct": 3
    },
    {
      "difficulty": "hard",
      "question": "¿Qué resolución del MinTIC regula el uso de drones en zonas urbanas?",
      "options": ["Resolución 1234", "Resolución 558", "Resolución 2345", "No existe regulación específica"],
      "correct": 3
    },
    {
      "difficulty": "hard",
      "question": "¿Qué universidad colombiana tiene el primer laboratorio de computación cuántica en el país?",
      "options": ["Andes", "Nacional", "Antioquia", "Javeriana"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué tipo de algoritmo desarrolló el equipo colombiano en el MIT para optimizar logística?",
      "options": ["ML clásico", "Optimización combinatoria", "Quantum-inspired", "No hay equipos colombianos en el MIT"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué ciudad fue pionera en implementar 'Wi-Fi gratis en parques' a nivel nacional?",
      "options": ["Bogotá", "Medellín", "Cali", "Barranquilla"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué plataforma colombiana fue creada por exingenieros de Google y Amazon?",
      "options": ["Rappi", "Platzi", "Addi", "Habi"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué institución coordina el 'Sistema Nacional de Innovación' en Colombia?",
      "options": ["MinTIC", "Minciencias", "DNP", "iNNpulsa"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué porcentaje de startups en Colombia son fundadas por mujeres (2023)?",
      "options": ["10%", "20%", "30%", "40%"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué empresa colombiana fue incluida en la lista 'CB Insights Fintech 250'?",
      "options": ["Nequi", "Rappi", "Addi", "Todas las anteriores"],
      "correct": 3
    },
    {
      "difficulty": "hard",
      "question": "¿Qué tipo de blockchain desarrolló el MinTIC para documentos públicos?",
      "options": ["Ethereum", "Hyperledger", "Desarrollo propio", "No se ha implementado"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué resolución del CRC define los indicadores de calidad para internet?",
      "options": ["Resolución 3599", "Resolución 4122", "Resolución 2291", "Resolución 558"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué universidad colombiana tiene convenio con NVIDIA para centros de IA?",
      "options": ["Andes", "Nacional", "Antioquia", "Javeriana"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué ciudad es sede del 'Centro de Transformación Digital del SENA'?",
      "options": ["Bogotá", "Medellín", "Cali", "Barranquilla"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué tipo de ataque cibernético sufrió la Registraduría Nacional en 2022?",
      "options": ["Phishing", "Ransomware", "DDoS", "SQLi"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué ley propone regular las criptomonedas en Colombia (2024)?",
      "options": ["Ley 2198", "Ley 2277", "Proyecto de Ley 293", "No existe propuesta"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué plataforma colombiana permite invertir en fracciones de inmuebles?",
      "options": ["Habi", "La Haus", "ArriendosYa", "Fincaraíz"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué institución certifica laboratorios de ciberseguridad en Colombia?",
      "options": ["CRC", "MinTIC", "ICONTEC", "Superintendencia de Industria"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué porcentaje de Pymes en Colombia usa herramientas digitales (2023)?",
      "options": ["30%", "45%", "60%", "75%"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué empresa colombiana fue finalista en el 'Amazon Web Services Start-Up Challenge'?",
      "options": ["Rappi", "Platzi", "Addi", "Bioware"],
      "correct": 3
    },
    {
      "difficulty": "hard",
      "question": "¿Qué tipo de red utiliza el 'Banco de la República' para transacciones seguras?",
      "options": ["Internet público", "Red privada de fibra", "SAT", "SWIFT"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué ciudad fue sede del 'Foro Internacional de Ciberseguridad' organizado por MinTIC en 2023?",
      "options": ["Bogotá", "Medellín", "Cali", "Cartagena"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué universidad colombiana desarrolló un robot asistente para adultos mayores?",
      "options": ["Javeriana", "Nacional", "Andes", "Antioquia"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué tipo de estándar de identidad digital se está adoptando en Colombia (basado en OIDC)?",
      "options": ["OpenID Connect", "OAuth 2.0", "SAML", "FIDO2"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué porcentaje de exportaciones de servicios en Colombia corresponde a TI (2023)?",
      "options": ["15%", "22%", "30%", "40%"],
      "correct": 1
    }
  ]
},

    // Naturaleza---------------------------------------------------------------------------------------

    {
  id: "naturaleza",
  name: "Naturaleza y Biología en Colombia",
  icon: "🌿",
  questions: [
    // === FÁCIL (34 preguntas) ===
    {
      "difficulty": "easy",
      "question": "¿Cuál es el animal nacional de Colombia?",
      "options": ["Oso de anteojos", "Guacamaya", "Rana dorada", "Puma"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué departamento alberga el Parque Nacional Natural Tayrona?",
      "options": ["Magdalena", "La Guajira", "Cesar", "Bolívar"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Cuál es el único oso de Sudamérica y vive en los Andes colombianos?",
      "options": ["Oso negro", "Oso pardo", "Oso polar", "Oso de anteojos"],
      "correct": 3
    },
    {
      "difficulty": "easy",
      "question": "¿Qué río es clave para el ecosistema del delfín del río Magdalena?",
      "options": ["Cauca", "Magdalena", "Atrato", "Putumayo"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ecosistema único de los Andes colombianos se encuentra entre los 3.000 y 4.500 msnm?",
      "options": ["Bosque andino", "Páramo", "Selva húmeda", "Manglar"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué especie de rana endémica de Colombia es considerada símbolo de la Sierra Nevada?",
      "options": ["Rana marsupial", "Rana dardo", "Rana dorada", "Rana de cristal"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué institución coordina el Sistema Nacional de Áreas Protegidas en Colombia?",
      "options": ["MinAmbiente", "Parques Nacionales Naturales", "IDEAM", "Humboldt"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué palma es símbolo nacional de Colombia?",
      "options": ["Palma de coco", "Palma aceitera", "Palma de cera", "Palma real"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿En qué región natural se encuentra el Desierto de La Guajira?",
      "options": ["Caribe", "Andina", "Pacífica", "Orinoquía"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ave es el ave nacional de Colombia?",
      "options": ["Guacamaya roja", "Cóndor andino", "Pico de coral", "Colibrí de cola ancha"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué departamento tiene la mayor extensión de manglar en Colombia?",
      "options": ["Chocó", "Bolívar", "Nariño", "Córdoba"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ecosistema marino se encuentra en el archipiélago de San Andrés?",
      "options": ["Arrecifes de coral", "Praderas de posidonia", "Manglares", "Todos los anteriores"],
      "correct": 3
    },
    {
      "difficulty": "easy",
      "question": "¿Qué especie de tortuga marina anida en las playas del Caribe colombiano?",
      "options": ["Tortuga verde", "Tortuga laúd", "Tortuga carey", "Todas las anteriores"],
      "correct": 3
    },
    {
      "difficulty": "easy",
      "question": "¿Qué río es el más caudaloso de Colombia?",
      "options": ["Magdalena", "Cauca", "Atrato", "Putumayo"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ciudad alberga el Instituto de Investigación de Recursos Biológicos Alexander von Humboldt?",
      "options": ["Cali", "Medellín", "Bogotá", "Villavicencio"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué especie de jaguar habita en la Amazonía colombiana?",
      "options": ["Panthera leo", "Panthera tigris", "Panthera onca", "Leopardus pardalis"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué departamento es el más biodiverso por unidad de área en el mundo?",
      "options": ["Amazonas", "Chocó", "Antioquia", "Valle del Cauca"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué lago natural es el más grande de Colombia?",
      "options": ["Lago Calima", "Lago de Tota", "Laguna de la Cocha", "Embalse del Peñol"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué especie de colibrí es endémica de Colombia?",
      "options": ["Colibrí gigante", "Colibrí de Santa Marta", "Colibrí picoespada", "Colibrí de barbilla azul"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ecosistema cubre la mayor parte del territorio colombiano?",
      "options": ["Selva húmeda tropical", "Páramo", "Sabana", "Manglar"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué especie de pez es endémica del río Magdalena?",
      "options": ["Bocachico", "Bagre rayado", "Piracatinga", "Sábalo"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué parque nacional protege el Pico Cristóbal Colón, el más alto de Colombia?",
      "options": ["Sierra Nevada de Santa Marta", "Los Nevados", "Tayrona", "Nevado del Ruiz"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué especie de mono se encuentra en el Chocó biogeográfico?",
      "options": ["Mono araña", "Mono aullador", "Mono tití cabeza de algodón", "Mono capuchino"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué institución monitorea la deforestación en la Amazonía colombiana?",
      "options": ["IDEAM", "Humboldt", "MinAmbiente", "Sinchi"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué especie de ballena visita las costas del Pacífico colombiano para reproducirse?",
      "options": ["Ballena azul", "Ballena jorobada", "Orca", "Beluga"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué planta es usada tradicionalmente por los pueblos indígenas del Amazonas en rituales espirituales?",
      "options": ["Coca", "Yagé (ayahuasca)", "Tabaco", "Marihuana"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué río forma parte de la frontera entre Colombia y Brasil?",
      "options": ["Caquetá", "Guaviare", "Putumayo", "Vaupés"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué especie de tiburón se encuentra en el archipiélago de Malpelo?",
      "options": ["Tiburón blanco", "Tiburón martillo", "Tiburón ballena", "Tiburón tigre"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué ecosistema se encuentra en la isla Gorgona?",
      "options": ["Selva húmeda tropical", "Bosque seco", "Manglar", "Arrecife coralino"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué especie de loro es endémica del Valle del Cauca?",
      "options": ["Guacamaya roja", "Periquito frentirrojo", "Loro orejiamarillo", "Cotorra de cabeza amarilla"],
      "correct": 2
    },
    {
      "difficulty": "easy",
      "question": "¿Qué departamento alberga el Parque Nacional Natural Serranía de la Macarena?",
      "options": ["Meta", "Caquetá", "Guaviare", "Vichada"],
      "correct": 0
    },
    {
      "difficulty": "easy",
      "question": "¿Qué especie de felino es el más pequeño de América y vive en los Andes colombianos?",
      "options": ["Ocelote", "Puma", "Tigrillo", "Gato andino"],
      "correct": 3
    },
    {
      "difficulty": "easy",
      "question": "¿Qué río desemboca en el océano Pacífico y es vital para el Chocó?",
      "options": ["San Juan", "Atrato", "Dagua", "Baudó"],
      "correct": 1
    },
    {
      "difficulty": "easy",
      "question": "¿Qué especie de sapo es considerada una de las más tóxicas del mundo y es endémica de Colombia?",
      "options": ["Sapo de caña", "Rana dardo dorada", "Sapo gigante", "Rana venenosa de Malpelo"],
      "correct": 1
    },

    // === MEDIO (33 preguntas) ===
    {
      "difficulty": "medium",
      "question": "¿Cuántas especies de aves tiene Colombia, la más biodiversa del mundo?",
      "options": ["1,200", "1,900", "2,500", "3,100"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie endémica del río Magdalena está en peligro crítico de extinción?",
      "options": ["Manatí", "Delfín rosado", "Delfín del río Magdalena", "Nutria de río"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué porcentaje del territorio colombiano corresponde a ecosistemas marinos?",
      "options": ["10%", "20%", "37%", "50%"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie de planta del Chocó es usada en investigación para biofármacos contra el cáncer?",
      "options": ["Yagé", "Chanul", "Guayacán", "Palo de vino"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué institución gestiona el Centro de Investigación en Amazonía (Sinchi)?",
      "options": ["MinAmbiente", "Humboldt", "MinCiencias", "Presidencia"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Cuántas especies endémicas de anfibios tiene Colombia?",
      "options": ["150", "300", "500", "Más de 700"],
      "correct": 3
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie de mariposa endémica de Colombia fue declarada patrimonio natural en 2022?",
      "options": ["Morpho peleides", "Heliconius hecale", "Parides vertumnus", "Caligo telamonius"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué ecosistema ocupa menos del 2% del territorio nacional pero alberga más del 40% de la biodiversidad de aves?",
      "options": ["Selva húmeda", "Páramo", "Manglar", "Bosque seco"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie de coral endémico del Caribe colombiano fue descrita en 2015?",
      "options": ["Acropora palmata", "Orbicella faveolata", "Agaricia grahamae", "Mycetophyllia reesi"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Cuántas especies de orquídeas hay en Colombia aproximadamente?",
      "options": ["1,200", "2,500", "4,200", "6,000"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie de pez migratorio es clave en la pesca artesanal del río Magdalena?",
      "options": ["Bocachico", "Sábalo", "Bagre rayado", "Capaz"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué grupo indígena colabora con científicos en conservación del conocimiento ancestral en la Amazonía?",
      "options": ["Wayúu", "Emberá", "Nukak", "Ticuna"],
      "correct": 3
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie de planta del páramo es clave para la regulación hídrica en los Andes?",
      "options": ["Frailejón", "Chusquea", "Puya", "Espeletia"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué porcentaje de la biodiversidad mundial alberga Colombia?",
      "options": ["5%", "10%", "15%", "20%"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie de tiburón martillo forma cardúmenes gigantes en Malpelo?",
      "options": ["Sphyrna mokarran", "Sphyrna lewini", "Sphyrna tiburo", "Sphyrna zygaena"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie de murciélago poliniza el agave en el norte de Colombia?",
      "options": ["Leptonycteris", "Glossophaga", "Phyllostomus", "Carollia"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué ecosistema del Caribe colombiano está en mayor riesgo por el cambio climático?",
      "options": ["Manglar", "Arrecife coralino", "Sabana", "Bosque seco"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie de sapo de vidrio es endémica de la Cordillera Occidental?",
      "options": ["Hyalinobatrachium", "Dendrobates", "Atelopus", "Rhinella"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie de roedor es endémica del Páramo de Sumapaz?",
      "options": ["Cuniculus paca", "Dasyprocta fuliginosa", "Neomicroxus bogotensis", "Proechimys chrysaeolus"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué institución publica el Atlas de la Biodiversidad de Colombia?",
      "options": ["Parques Nacionales", "IDEAM", "Humboldt", "MinAmbiente"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie de árbol es dominante en los bosques de niebla andinos?",
      "options": ["Roble", "Cedro", "Encenillo", "Laurel"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie de colibrí tiene el pico más largo del mundo y vive en Colombia?",
      "options": ["Ensifera ensifera", "Patagona gigas", "Topaza pella", "Chlorostilbon mellisugus"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué porcentaje del territorio colombiano está protegido en áreas naturales?",
      "options": ["10%", "15%", "20%", "30%"],
      "correct": 2
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie de rana marsupial es endémica del Pacífico colombiano?",
      "options": ["Gastrotheca", "Atelopus", "Dendrobates", "Hyla"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué ecosistema ocupa el valle interandino del Magdalena Medio?",
      "options": ["Bosque seco tropical", "Selva húmeda", "Sabana", "Páramo"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie de pez gato es endémica del lago de Tota?",
      "options": ["Trichomycterus", "Astyanax", "Poecilia", "No hay especies endémicas"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie de palma es amenazada por la expansión agrícola en el Magdalena Medio?",
      "options": ["Palma de cera", "Palma aceitera", "Palma real", "Palma de vino"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie de loro de la región andina está en peligro por el tráfico ilegal?",
      "options": ["Guacamaya roja", "Periquito frentirrojo", "Loro orejiamarillo", "Cotorra de Antioquia"],
      "correct": 3
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie de rana arborícola es endémica de la Sierra Nevada de Santa Marta?",
      "options": ["Dendropsophus", "Boana", "Hyloscirtus", "Atelopus arsyecue"],
      "correct": 3
    },
    {
      "difficulty": "medium",
      "question": "¿Qué tipo de suelo es predominante en el Chocó biogeográfico?",
      "options": ["Andosol", "Ferralsol", "Histosol", "Leptosol"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie de murciélago frugívoro es clave para la regeneración del bosque en el Pacífico?",
      "options": ["Carollia perspicillata", "Artibeus jamaicensis", "Phyllostomus hastatus", "Sturnira lilium"],
      "correct": 1
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie de águila es el ave rapaz más grande de Colombia?",
      "options": ["Águila arpía", "Águila crestada", "Águila mora", "Águila pescadora"],
      "correct": 0
    },
    {
      "difficulty": "medium",
      "question": "¿Qué especie de danta habita en los bosques andinos y amazónicos?",
      "options": ["Tapirus terrestris", "Tapirus pinchaque", "Tapirus bairdii", "Ninguna"],
      "correct": 1
    },

    // === DIFÍCIL (33 preguntas) ===
    {
      "difficulty": "hard",
      "question": "¿Qué especie de sapo de la Sierra Nevada fue descrita en 2019 como 'Atelopus arsyecue'?",
      "options": ["Rana dorada", "Sapo de la Sierra Nevada", "Rana marsupial", "Rana de cristal"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Cuántas especies de mamíferos tiene Colombia?",
      "options": ["200", "300", "450", "570"],
      "correct": 3
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de planta del Chocó fue usada para desarrollar un fármaco contra el VIH?",
      "options": ["Chanul", "Yagé", "Guayacán", "Palo de vino"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué resolución reglamentó el acceso a recursos genéticos en Colombia en 2015?",
      "options": ["Resolución 1576", "Resolución 260", "Decreto 1376", "Ley 1658"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de colibrí endémico del Valle del Cauca fue redescubierta en 2022?",
      "options": ["Colibrí del Cauca", "Colibrí de cabeza azul", "Colibrí de garganta violeta", "Colibrí de Santa Marta"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué porcentaje de las especies de plantas en Colombia son endémicas?",
      "options": ["10%", "20%", "30%", "50%"],
      "correct": 3
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de rana de la Cordillera Central fue declarada extinta y luego redescubierta?",
      "options": ["Atelopus ignescens", "Atelopus zeteki", "Atelopus bomolochos", "Ninguna ha sido redescubierta"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué modelo ecológico usa el IDEAM para predecir sequías en el Caribe?",
      "options": ["Modelo ARIMA", "Modelo SWAT", "Modelo ENSO", "Modelo RegCM4"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de palma endémica del Magdalena Medio está en peligro crítico?",
      "options": ["Ceroxylon quindiuense", "Wettinia fascicularis", "Attalea butyracea", "Euterpe oleracea"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Cuántas áreas protegidas marinas tiene Colombia?",
      "options": ["5", "12", "19", "25"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de peces dulceacuícolas son endémicos de la cuenca del río Cauca?",
      "options": ["Más de 50", "Más de 100", "Más de 150", "Más de 200"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de oso hormiguero gigante habita en la Orinoquía colombiana?",
      "options": ["Myrmecophaga tridactyla", "Tamandua tetradactyla", "Cyclopes didactylus", "Ninguna"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de árbol es dominante en los manglares del Caribe colombiano?",
      "options": ["Rhizophora mangle", "Avicennia germinans", "Laguncularia racemosa", "Todas las anteriores"],
      "correct": 3
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de pez endémico del lago de Tota fue declarado extinto en 2020?",
      "options": ["Capitán", "Tolombolo", "Bocú", "Ninguno ha sido declarado extinto"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de rana venenosa del Chocó es conocida por su color azul intenso?",
      "options": ["Dendrobates tinctorius", "Oophaga sylvatica", "Dendrobates azureus", "Ameerega trivittata"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de murciélago vampiro es endémica de los Andes tropicales?",
      "options": ["Desmodus rotundus", "Diphylla ecaudata", "Diaemus youngi", "Ninguna es endémica"],
      "correct": 3
    },
    {
      "difficulty": "hard",
      "question": "¿Qué porcentaje de los humedales en Colombia están en zonas urbanas?",
      "options": ["20%", "30%", "40%", "50%"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de cactus es endémica del desierto de La Guajira?",
      "options": ["Melocactus curvispinus", "Stenocereus griseus", "Opuntia dillenii", "Pereskia aculeata"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de delfín de río fue descrita como especie nueva en 2005?",
      "options": ["Inia geoffrensis", "Sotalia fluviatilis", "Inia boliviensis", "Ninguna en Colombia"],
      "correct": 3
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de árbol es símbolo del bosque seco tropical en el Caribe?",
      "options": ["Guayacán", "Roble", "Cedro", "Laurel"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Cuántas especies de mariposas hay en Colombia?",
      "options": ["1,500", "2,500", "3,500", "Más de 4,000"],
      "correct": 3
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de planta del páramo tiene más de 100 especies endémicas en Colombia?",
      "options": ["Espeletia", "Puya", "Draba", "Senecio"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de loro fue declarada extinta en 2018 pero redescubierta en 2023?",
      "options": ["Loro orejiamarillo", "Periquito frentirrojo", "Guacamaya verde", "Ninguna"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de pez migratorio sube desde el Caribe hasta el río Magdalena para desovar?",
      "options": ["Sábalo", "Bocachico", "Bagre", "Capaz"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de águila arpía es monitoreada por drones en la Amazonía colombiana?",
      "options": ["Harpya harpyja", "Morphnus guianensis", "Harpia solitaria", "Ninguna"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de tortuga de río es endémica del río Magdalena?",
      "options": ["Podocnemis lewyana", "Kinosternon dunni", "Trachemys callirostris", "Ninguna es endémica"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de colibrí tiene el metabolismo más alto del mundo y vive en los Andes?",
      "options": ["Ensifera ensifera", "Patagona gigas", "Oreotrochilus estella", "Chaetocercus bombus"],
      "correct": 2
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de rana de cristal es endémica de la Cordillera Occidental?",
      "options": ["Hyalinobatrachium nouns", "Hyalinobatrachium bergeri", "Hyalinobatrachium fleischmanni", "Hyalinobatrachium yaku"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de murciélago nectarívoro es clave para la polinización del frailejón?",
      "options": ["Glossophaga soricina", "Lonchophylla robusta", "Platalina genovensium", "Anoura geoffroyi"],
      "correct": 1
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de palma de cera fue declarada Patrimonio Natural de la Nación en 2014?",
      "options": ["Ceroxylon quindiuense", "Ceroxylon alpinum", "Ceroxylon parvum", "Todas las anteriores"],
      "correct": 3
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de oso de anteojos fue monitoreada con collares GPS en los Andes?",
      "options": ["Tremarctos ornatus", "Melursus ursinus", "Helarctos malayanus", "Ursus thibetanus"],
      "correct": 0
    },
    {
      "difficulty": "hard",
      "question": "¿Qué especie de pez endémico del río Bogotá fue redescubierto en 2022 tras creerse extinto?",
      "options": ["Eremophilus mutisii", "Astyanax caucanus", "Trichomycterus bogotensis", "No ha sido redescubierto"],
      "correct": 0
    }
  ]
},
  ],
  config: {
    prizeLevels: [
      100, 500, 1000, 2000, 5000, 10000, 20000, 50000, 75000, 100000, 150000,
      250000, 500000, 750000, 1000000, 1500000, 3000000, 5000000, 10000000,
      20000000,
    ],
    safeHavens: [4, 9, 14],
    questionConfig: {
      easy: { startLevel: 0, endLevel: 6 },
      medium: { startLevel: 7, endLevel: 13 },
      hard: { startLevel: 14, endLevel: 19 },
    },
    timerOptions: [0, 15,30, 60, 90],
  },
};


