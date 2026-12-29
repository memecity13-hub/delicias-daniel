const foodGroups = [
  {
    title: ['Tacos', 'Tacos', 'Տակոներ'],
    note: [
      'We bring our cooking table to your event for a Mexican taquiza with your favorite fillings.',
      'Llevamos nuestra mesa de cocina a tu evento para una taquiza mexicana con tus ingredientes favoritos.',
      'Մեր խոհանոցային սեղանը բերում ենք ձեզ մոտ ու տեղում պատրաստում մեքսիկական տակոներ՝ ձեր ընտրած միջուկներով։'
    ],
    items: [
      ['Carne asada tacos', 'Tacos de asada', 'Խորոված տավարի մսով տակոներ'],
      ['Al pastor tacos', 'Tacos al pastor', 'Ալ պաստոր տակոներ'],
      ['Chicken tacos', 'Tacos de pollo', 'Հավով տակոներ'],
      ['Chorizo tacos', 'Tacos de chorizo', 'Չորիզոյով տակոներ'],
      ['Carnitas tacos', 'Tacos de carnitas', 'Կարնիտասով տակոներ'],
      ['Grilled veggie tacos', 'Tacos de verduras asadas', 'Խորոված բանջարեղենով տակոներ'],
      ['Soy chorizo tacos', 'Tacos de chorizo de soya', 'Սոյայի չորիզոյով տակոներ'],
      ['Shrimp tacos', 'Tacos de camarón', 'Ծովախեցգետնով տակոներ'],
      ['Mahi-mahi tacos', 'Tacos de dorado', 'Մահի-մահի ձկով տակոներ'],
      ['Tofu fajita tacos', 'Tacos de fajitas de tofu', 'Տոֆուով ֆախիտասի տակոներ']
    ]
  },
  {
    title: ['Pupusas', 'Pupusas', 'Պուպուսաներ'],
    note: [
      'We cook Salvadoran pupusas on site and serve them with curtido and salsa roja. Ask about all-night service.',
      'Preparamos pupusas salvadoreñas al momento con curtido y salsa roja. Pregunta por el servicio de toda la noche.',
      'Տեղում պատրաստում ենք սալվադորական պուպուսաներ՝ կուրտիդոյով ու կարմիր սալսայով։ Կարող ենք սպասարկել ամբողջ գիշեր։'
    ],
    items: [
      ['Chicharrón pupusas', 'Pupusas de chicharrón', 'Չիչարոնով պուպուսաներ'],
      ['Revueltas pupusas', 'Pupusas revueltas', 'Խառը միջուկով պուպուսաներ'],
      ['Cheese pupusas', 'Pupusas de queso', 'Պանրով պուպուսաներ'],
      ['Bean & cheese pupusas', 'Pupusas de frijol con queso', 'Լոբով ու պանրով պուպուսաներ'],
      ['Bean pupusas', 'Pupusas de frijol', 'Լոբով պուպուսաներ']
    ]
  },
  {
    title: ['Drinks', 'Bebidas', 'Ըմպելիքներ'],
    note: [
      'Start with a cool agua fresca and serve warm champurrado or café de olla later in the evening.',
      'Recibe a tus invitados con agua fresca y ofrece champurrado o café de olla al caer la noche.',
      'Հյուրերին դիմավորեք զովացուցիչ ըմպելիքով, իսկ երեկոյան մատուցեք տաք չամպուրադո կամ մեքսիկական սուրճ։'
    ],
    items: [
      ['Horchata', 'Horchata', 'Օրչատա'],
      ['Jamaica (hibiscus)', 'Agua de jamaica', 'Հիբիսկուսի ըմպելիք'],
      ['Tamarind agua fresca', 'Agua de tamarindo', 'Թամարինդի ըմպելիք'],
      ['Lemonade', 'Limonada', 'Լիմոնադ'],
      ['Seasonal fruit agua fresca', 'Agua de fruta de temporada', 'Սեզոնային մրգերի ըմպելիք'],
      ['Coffee', 'Café', 'Սուրճ'],
      ['Café de olla', 'Café de olla', 'Կաֆե դե օյա'],
      ['Mexican hot chocolate', 'Chocolate caliente mexicano', 'Մեքսիկական տաք շոկոլադ'],
      ['Champurrado', 'Champurrado', 'Չամպուրադո']
    ]
  },
  {
    title: ['Desserts', 'Postres', 'Աղանդեր'],
    note: [
      'Pair cinnamon-sugar churros with café de olla, or finish with creamy flan and fresh fruit.',
      'Prueba los churros de azúcar y canela con café de olla o cierra la noche con flan y fruta fresca.',
      'Դարչինով ու շաքարով չուրոների հետ փորձեք մեքսիկական սուրճ կամ երեկոն ավարտեք ֆլանով ու թարմ մրգերով։'
    ],
    items: [
      ['Cinnamon-sugar churros', 'Churros con azúcar y canela', 'Դարչինով ու շաքարով չուրոներ'],
      ['Flan', 'Flan', 'Ֆլան'],
      ['Fruit platter', 'Charola de fruta', 'Մրգերի տեսականի սկուտեղով'],
      ['Fruit cups', 'Vasitos de fruta', 'Մրգեր առանձին բաժակներով']
    ]
  },
  {
    title: ['Sides & salsas', 'Guarniciones y salsas', 'Խավարտներ և սալսաներ'],
    note: [
      'Add rice and beans to your taquiza. Pick salsas from mild tomato to fiery salsa roja.',
      'Acompaña tus tacos con arroz y frijoles. Elige desde una salsa de tomate suave hasta una roja bien picante.',
      'Տակոների հետ ընտրեք բրինձ, լոբի ու սալսաներ՝ լոլիկի մեղմ սալսայից մինչև կծու կարմիրը։'
    ],
    items: [
      ['Mexican rice', 'Arroz mexicano', 'Մեքսիկական բրինձ'],
      ['Whole beans', 'Frijoles de la olla', 'Եփած լոբի'],
      ['Refried beans', 'Frijoles refritos', 'Տապակած լոբու խյուս'],
      ['Whole black beans', 'Frijoles negros de la olla', 'Եփած սև լոբի'],
      ['Refried black beans', 'Frijoles negros refritos', 'Տապակած սև լոբու խյուս'],
      ['Chips & salsa', 'Totopos con salsa', 'Եգիպտացորենի չիպսեր ու սալսա'],
      ['Pico de gallo', 'Pico de gallo', 'Պիկո դե գայո'],
      ['Mild tomato salsa', 'Salsa de tomate suave', 'Լոլիկի ոչ կծու սալսա'],
      ['Medium salsa verde', 'Salsa verde de picor medio', 'Միջին կծվության կանաչ սալսա'],
      ['Hot salsa roja', 'Salsa roja picante', 'Կծու կարմիր սալսա'],
      ['Guacamole', 'Guacamole', 'Գուակամոլե'],
      ['Esquites (Mexican street corn)', 'Esquites', 'Էսկիտես (մեքսիկական եգիպտացորեն)'],
      ['Elotes on the cob', 'Elotes enteros', 'Ամբողջական եգիպտացորենի կողրեր'],
      ['French fries', 'Papas fritas', 'Կարտոֆիլ ֆրի']
    ]
  },
  {
    title: ['More entrées', 'Más platillos', 'Այլ ուտեստներ'],
    note: [
      'Mix Mexican enchiladas and Salvadoran tamales with American favorites like burgers and hot dogs.',
      'Combina enchiladas mexicanas y tamales salvadoreños con clásicos estadounidenses como hamburguesas y hot dogs.',
      'Մեքսիկական էնչիլադաների ու սալվադորական տամալների հետ ընտրեք նաև ամերիկյան բուրգերներ ու հոթ դոգեր։'
    ],
    items: [
      ['Salvadoran tamales', 'Tamales salvadoreños', 'Սալվադորական տամալներ'],
      ['Mexican tamales', 'Tamales mexicanos', 'Մեքսիկական տամալներ'],
      ['Pan con pollo', 'Panes con pollo', 'Հավով սենդվիչներ'],
      ['Fish ceviche', 'Ceviche de pescado', 'Ձկան սևիչե'],
      ['Shrimp ceviche', 'Ceviche de camarón', 'Ծովախեցգետնի սևիչե'],
      ['Garlic shrimp skewers', 'Brochetas de camarón al ajo', 'Սխտորով ծովախեցգետնի շամփուրներ'],
      ['Beef skewers', 'Brochetas de res', 'Տավարի մսով շամփուրներ'],
      ['Cheese enchiladas', 'Enchiladas de queso', 'Պանրով էնչիլադաներ'],
      ['Chicken enchiladas', 'Enchiladas de pollo', 'Հավով էնչիլադաներ'],
      ['Cheese quesadillas', 'Quesadillas de queso', 'Պանրով կեսադիլիաներ'],
      ['Chicken quesadillas', 'Quesadillas de pollo', 'Հավով կեսադիլիաներ'],
      ['Chiles rellenos', 'Chiles rellenos', 'Լցոնած պղպեղներ'],
      ['Rolled taquitos', 'Taquitos enrollados', 'Փաթաթած տակիտոներ'],
      ['Flautas', 'Flautas', 'Ֆլաուտաներ'],
      ['Crispy tacos dorados', 'Tacos dorados', 'Խրթխրթան տակոներ'],
      ['Hamburgers', 'Hamburguesas', 'Համբուրգերներ'],
      ['Cheeseburgers', 'Hamburguesas con queso', 'Չիզբուրգերներ'],
      ['Hot dogs', 'Hot dogs', 'Հոթ դոգեր']
    ]
  },
  {
    title: ['Salads & vegetables', 'Ensaladas y verduras', 'Աղցաններ ու բանջարեղեն'],
    note: [
      'Pair a salad with your grilled meats. Tell us your preferred dressing when you call or text.',
      'Elige una ensalada para la parrillada. Dinos qué aderezo prefieres al llamarnos o enviarnos un mensaje.',
      'Խորովածի հետ ընտրեք աղցան։ Զանգելիս կամ գրելիս նշեք, թե ինչ սոուս եք նախընտրում։'
    ],
    items: [
      ['Lettuce salad', 'Ensalada de lechuga', 'Հազարով աղցան'],
      ['Caesar salad', 'Ensalada César', 'Կեսար աղցան'],
      ['Mexican Caesar salad', 'Ensalada César mexicana', 'Մեքսիկական Կեսար աղցան'],
      ['Garden salad', 'Ensalada de la huerta', 'Թարմ բանջարեղենով աղցան'],
      ['Southwest salad', 'Ensalada estilo suroeste', 'Հարավարևմտյան ոճի աղցան'],
      ['Fresh vegetables', 'Verduras frescas', 'Թարմ բանջարեղեն']
    ]
  },
  {
    title: ['Preparation requests', 'Opciones de preparación', 'Պատրաստման տարբերակներ'],
    note: [
      'We quote a flat rate based on your guest count, service hours, choice of meats and the rest of your menu.',
      'La tarifa fija depende del número de invitados, las horas de servicio, las carnes y el resto del menú.',
      'Ֆիքսված գինը կախված է հյուրերի թվից, սպասարկման տևողությունից, մսի տեսակներից ու մյուս ուտեստներից։'
    ],
    items: [
      ['Beef', 'Carne de res', 'Տավարի միս'],
      ['Chicken', 'Pollo', 'Հավի միս'],
      ['Pork', 'Carne de cerdo', 'Խոզի միս'],
      ['Ranchera beef', 'Carne ranchera de res', 'Տավարի միս՝ ռանչերա'],
      ['Beef filet', 'Filete de res', 'Տավարի փափկամիս'],
      ['Chicken breast', 'Pechuga de pollo', 'Հավի կրծքամիս'],
      ['Corn tortillas', 'Tortillas de maíz', 'Եգիպտացորենի տորտիլյաներ'],
      ['Flour tortillas', 'Tortillas de harina de trigo', 'Ցորենի ալյուրով տորտիլյաներ'],
      ['Discuss kosher requirements', 'Consultar sobre comida kosher', 'Քննարկել կոշեր սննդի պահանջները'],
      ['Ask about organic ingredients', 'Consultar sobre ingredientes orgánicos', 'Հարցնել օրգանական բաղադրիչների մասին']
    ]
  },
  {
    title: ['Toppings & condiments', 'Extras y condimentos', 'Հավելումներ ու համեմունքներ'],
    note: [
      'Pick toppings for tacos, elotes, burgers or hot dogs. Tell us what to serve on the side.',
      'Elige extras para tacos, elotes, hamburguesas o hot dogs. Dinos qué prefieres que sirvamos aparte.',
      'Ընտրեք հավելումներ տակոների, եգիպտացորենի, բուրգերների կամ հոթ դոգերի համար։ Նշեք, թե ինչ մատուցենք առանձին։'
    ],
    items: [
      ['Onion', 'Cebolla', 'Սոխ'],
      ['Cilantro', 'Cilantro', 'Համեմ'],
      ['Jalapeños', 'Jalapeños', 'Խալապենյո պղպեղ'],
      ['Lettuce', 'Lechuga', 'Հազար'],
      ['Tomato', 'Jitomate', 'Լոլիկ'],
      ['Pickles', 'Pepinillos en vinagre', 'Մարինացված վարունգ'],
      ['Bell peppers', 'Pimientos morrones', 'Քաղցր պղպեղ'],
      ['Grilled vegetables as a topping', 'Verduras asadas como extra', 'Խորոված բանջարեղեն՝ որպես հավելում'],
      ['Cheese', 'Queso', 'Պանիր'],
      ['Sour cream', 'Crema agria', 'Թթվասեր'],
      ['Parmesan cheese', 'Queso parmesano', 'Պարմեզան պանիր'],
      ['Butter', 'Mantequilla', 'Կարագ'],
      ['Mayonnaise', 'Mayonesa', 'Մայոնեզ'],
      ['Chile', 'Chile', 'Չիլի պղպեղ'],
      ['Mustard', 'Mostaza', 'Մանանեխ'],
      ['Ketchup', 'Cátsup', 'Կետչուպ'],
      ['Relish', 'Relish de pepinillos', 'Մարինացված վարունգով ռելիշ'],
      ['Chicken topping', 'Pollo como extra', 'Հավի միս՝ որպես հավելում'],
      ['Potato topping', 'Papa como extra', 'Կարտոֆիլ՝ որպես հավելում'],
      ['Bacon', 'Tocino', 'Բեկոն']
    ]
  }
];
